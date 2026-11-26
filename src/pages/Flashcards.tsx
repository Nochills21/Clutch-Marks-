// Spaced-repetition flashcard study.
import { useEffect, useState, useCallback, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { OfflineStrip } from "@/components/OfflineStrip";
import { enqueue } from "@/lib/offline/outbox";
import { readDeckMap, writeDeckMap, type DeckRow } from "@/lib/offline/deckMapCache";
import { adjustDueCards, clearDueCards, publishDueCards } from "@/lib/dueCards";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Layers, RotateCcw, ArrowLeft, CheckCircle2, Clock, Download, Loader2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { SEOHead } from "@/components/SEOHead";
import { ManuscriptFlashcard, ManuscriptHead } from "@/components/StudyManuscript";
import { usePlanAccess, FREE_PREVIEW_LIMIT, PreviewLimit } from "@/components/PreviewLimit";
import { useMySubjects } from "@/hooks/useMySubjects";
import { SubjectGate } from "@/components/SubjectGate";
import { QueryError } from "@/components/QueryError";
import { useLoadFailure } from "@/hooks/useLoadFailure";
import { useToast } from "@/hooks/useToast";
import { loadFailureMessage } from "@/lib/net";
import { levelLabel } from "@/lib/levels";
import type { Tables } from "@/integrations/supabase/types";

/** Decks a free plan may open the catalogue for, per subject-level. */
const FREE_FLASHCARD_PREVIEW = 1;

type FlashcardSetRow = Tables<"flashcard_sets"> & {
  topics?: { name: string } | null;
  flashcards?: { id: string }[];
  /** Only a signed-out reader sees this: the public catalogue view carries the
   *  count instead of the card rows. */
  card_count?: number;
};
type ProgressRow = Pick<Tables<"flashcard_progress">, "ease_factor" | "interval_days" | "repetitions" | "next_review_at">;

// SM-2 Algorithm
function sm2(quality: number, prev: { ease_factor: number; interval_days: number; repetitions: number }) {
  let { ease_factor, interval_days, repetitions } = prev;
  if (quality < 3) {
    repetitions = 0;
    interval_days = 1;
  } else {
    if (repetitions === 0) interval_days = 1;
    else if (repetitions === 1) interval_days = 6;
    else interval_days = Math.round(interval_days * ease_factor);
    repetitions += 1;
  }
  ease_factor = Math.max(1.3, ease_factor + (0.1 - (5 - quality) * (0.08 + (5 - quality) * 0.02)));
  const next_review_at = new Date(Date.now() + interval_days * 86400000).toISOString();
  return { ease_factor, interval_days, repetitions, next_review_at, last_reviewed_at: new Date().toISOString() };
}

const qualityMap = [
  { label: "Again", quality: 1, color: "bg-destructive text-destructive-foreground" },
  { label: "Hard", quality: 2, color: "bg-warning text-warning-foreground" },
  { label: "Good", quality: 4, color: "bg-primary text-primary-foreground" },
  { label: "Easy", quality: 5, color: "bg-success text-success-foreground" },
];

export default function Flashcards() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { failure, report } = useLoadFailure("your flashcard sets");
  const [sets, setSets] = useState<FlashcardSetRow[]>([]);
  const [topics, setTopics] = useState<Tables<"topics">[]>([]);
  const [levelById, setLevelById] = useState<Record<string, string>>({});
  // A topic page links here with ?topic=<id> so "Flashcards for this topic"
  // lands on that topic's sets instead of the whole catalogue. The tabs below
  // still work: the initial value is just the topic tab pre-selected.
  const [params] = useSearchParams();
  const [filter, setFilter] = useState(params.get("topic") ?? "all");
  const [studySetId, setStudySetId] = useState<string | null>(null);
  const [studyCards, setStudyCards] = useState<Tables<"flashcards">[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [progressMap, setProgressMap] = useState<Record<string, ProgressRow>>({});
  const [dueCount, setDueCount] = useState<Record<string, number>>({});
  const [dueCountsLoaded, setDueCountsLoaded] = useState(false);
  const [setsLoaded, setSetsLoaded] = useState(false);
  const [studyComplete, setStudyComplete] = useState(false);

  const loadSets = useCallback(async () => {
    // Signed-out readers get the catalogue view: deck titles, their topic and a
    // card count. The tables themselves are authenticated-only (a deck's cards
    // are the study material), and an empty list here is what shipped "No
    // flashcard sets available" on a page Google is now offered.
    const setsQuery = user
      ? supabase.from("flashcard_sets").select("*, topics(name), flashcards(id)").order("created_at", { ascending: false })
      : supabase
          .from("flashcard_catalogue")
          .select("id, topic_id, title, description, created_at, updated_at, topic_name, card_count")
          .order("created_at", { ascending: false });
    const [setsRes, topicsRes, levelsRes] = await Promise.all([
      setsQuery,
      supabase.from("topics").select("*").order("sort_order"),
      supabase.from("subject_levels").select("id, level"),
    ]);
    if (setsRes.error || topicsRes.error || levelsRes.error) {
      report(setsRes.error ?? topicsRes.error ?? levelsRes.error);
      return;
    }
    setSets(
      (setsRes.data ?? []).map((row) => {
        // The catalogue view flattens the topic join, so put it back in the shape
        // the rest of the page reads.
        const catalogue = row as Tables<"flashcard_sets"> & {
          topic_name?: string | null;
          card_count?: number;
        };
        if (!("topic_name" in catalogue)) return catalogue as FlashcardSetRow;
        return {
          ...catalogue,
          topics: catalogue.topic_name ? { name: catalogue.topic_name } : null,
        } as FlashcardSetRow;
      }),
    );
    setTopics(topicsRes.data ?? []);
    setSetsLoaded(true);
    const lv: Record<string, string> = {};
    (levelsRes.data ?? []).forEach((l) => { lv[l.id] = l.level; });
    setLevelById(lv);
  }, [user, report]);

  // Load due counts per set
  const loadDueCounts = useCallback(async () => {
    if (!user) {
      setDueCountsLoaded(false);
      clearDueCards();
      return;
    }
    setDueCountsLoaded(false);
    const { data: progress, error: progressError } = await supabase.from("flashcard_progress").select("flashcard_id, next_review_at").eq("user_id", user.id);
    if (progressError) { report(progressError); return; }
    const now = new Date();
    const dueMap: Record<string, boolean> = {};
    (progress ?? []).forEach((p) => {
      if (new Date(p.next_review_at) <= now) dueMap[p.flashcard_id] = true;
    });

    // The card → set map is cached for a week. This is the 7,481-row query that
    // used to run on every visit just to render a due badge; the student's own
    // progress is still fetched fresh, because that is the part that changes.
    const cachedCards = await readDeckMap();
    let allCards: DeckRow[] = cachedCards ?? [];
    if (!cachedCards) {
      const { data: freshCards, error: allCardsError } = await supabase.from("flashcards").select("id, set_id");
      if (allCardsError) { report(allCardsError); return; }
      allCards = (freshCards ?? []) as DeckRow[];
      void writeDeckMap(allCards);
    }
    const reviewed = new Set((progress ?? []).map((p) => p.flashcard_id));
    const counts: Record<string, number> = {};
    (allCards ?? []).forEach((c) => {
      // Due if never reviewed OR next_review_at is past
      if (!reviewed.has(c.id) || dueMap[c.id]) {
        counts[c.set_id] = (counts[c.set_id] || 0) + 1;
      }
    });
    setDueCount(counts);
    setDueCountsLoaded(true);
  }, [user, report]);

  useEffect(() => { loadSets(); loadDueCounts(); }, [loadSets, loadDueCounts]);

  const startStudy = async (setId: string) => {
    // The catalogue is public (2026-11-25) so a signed-out reader can open a deck
    // card. Saying nothing made the tap look broken; the schedule is the account's,
    // so a review is exactly where an account starts.
    if (!user) {
      toast({
        title: "Sign in to review these cards",
        description: "The deck list is public. Spaced repetition keeps a schedule per account.",
      });
      return;
    }
    const { data: cards, error: cardsError } = await supabase.from("flashcards").select("*").eq("set_id", setId).order("sort_order");
    const { data: prog, error: progError } = await supabase.from("flashcard_progress").select("*").eq("user_id", user.id);
    // Without this the deck came back empty and tapping a set did nothing.
    if (cardsError || progError) {
      toast({
        title: "Couldn't open that set",
        description: loadFailureMessage("these flashcards", cardsError ?? progError),
        variant: "destructive",
      });
      return;
    }
    const pMap: Record<string, Tables<"flashcard_progress">> = {};
    (prog ?? []).forEach((p) => { pMap[p.flashcard_id] = p; });
    setProgressMap(pMap);

    // Filter to due cards (unreviewed or next_review_at <= now)
    const now = new Date();
    const dueCards = (cards ?? []).filter((c) => {
      const p = pMap[c.id];
      return !p || new Date(p.next_review_at) <= now;
    });

    setStudyCards(dueCards.length > 0 ? dueCards : cards ?? []);
    setStudySetId(setId);
    setCurrentIdx(0);
    setFlipped(false);
    setStudyComplete(false);
  };

  const handleRate = async (quality: number) => {
    if (!user) return;
    const card = studyCards[currentIdx];
    const currentProgress = progressMap[card.id];
    const wasDue = !currentProgress || new Date(currentProgress.next_review_at) <= new Date();
    const prev = currentProgress || { ease_factor: 2.5, interval_days: 1, repetitions: 0 };
    const updated = sm2(quality, prev);

    // The write used to be fire-and-forget: a dropped request still advanced the
    // session, so the student saw a clean finish while the SM-2 schedule never
    // moved and the card was never scheduled again. Report the failure and keep
    // `progressMap` untouched, so the card stays due and can be rated next time.
    // Offline, or a save that fails as if it were: keep the review on this phone
    // and send it when the connection returns. `flashcard_progress` is UNIQUE
    // (user_id, flashcard_id), so the flush is an upsert — a replayed queue
    // cannot double-count a review. The schedule itself is the same SM-2 result
    // the online path would have written; nothing is recomputed later.
    const queueReview = async () => {
      await enqueue("flashcard_progress", user.id, card.id, {
        user_id: user.id,
        flashcard_id: card.id,
        ...updated,
      });
      setProgressMap((m) => ({ ...m, [card.id]: { ...prev, ...updated } }));
      toast({
        title: "Saved on this phone",
        description: "This review syncs when you're back online.",
      });
    };

    if (typeof navigator !== "undefined" && navigator.onLine === false) {
      await queueReview();
    } else {
      const { error: saveError } = progressMap[card.id]
        ? await supabase
            .from("flashcard_progress")
            .update(updated)
            .eq("user_id", user.id)
            .eq("flashcard_id", card.id)
        : await supabase
            .from("flashcard_progress")
            .insert({ user_id: user.id, flashcard_id: card.id, ...updated });
      if (saveError) {
        await queueReview();
      } else {
        setProgressMap((m) => ({ ...m, [card.id]: { ...prev, ...updated } }));
      }
    }

    if (wasDue) adjustDueCards(user.id, -1);

    if (currentIdx + 1 < studyCards.length) {
      setCurrentIdx(currentIdx + 1);
      setFlipped(false);
    } else {
      setStudyComplete(true);
      loadDueCounts();
    }
  };

  const { isPreview, hasPaid, loading: planLoading } = usePlanAccess();
  const { pickedIds, loaded: prefsLoaded, isAdmin: isAdminRole, needsSubjectPick } = useMySubjects();

  // Topic ids belonging to the subject-levels the student picked. Admins and
  // unauthenticated previews see everything; students only see their picked
  // subjects' topics (and therefore their flashcard sets).
  const pickedTopicIds = useMemo(() => {
    if (isAdminRole || !prefsLoaded) return new Set<string>();
    return new Set(topics.filter((t) => pickedIds.has(t.subject_level_id)).map((t) => t.id));
  }, [topics, pickedIds, isAdminRole, prefsLoaded]);

  // Topics sharing a name across levels ("Thermal Physics" exists at OL and
  // AS) get the level appended so duplicate tabs and badges stay distinct.
  const topicLevelOf = (topicId: string) => {
    const lv = levelById[topics.find((x) => x.id === topicId)?.subject_level_id];
    return lv ? levelLabel(lv) : "";
  };
  const dupTopicNames = useMemo(() => {
    const counts: Record<string, number> = {};
    topics.forEach((t) => { counts[t.name] = (counts[t.name] ?? 0) + 1; });
    return new Set(Object.keys(counts).filter((n) => counts[n] > 1));
  }, [topics]);
  const topicTabLabel = (t) => {
    const lv = topicLevelOf(t.id);
    return dupTopicNames.has(t.name) && lv ? `${t.name} · ${lv}` : t.name;
  };
  const setTopicBadge = (s) => {
    const t = topics.find((x) => x.id === s.topic_id);
    const name = s.topics?.name ?? t?.name;
    if (!name) return null;
    const lv = t ? topicLevelOf(t.id) : "";
    const label = t && dupTopicNames.has(name) && lv ? `${name} · ${lv}` : name;
    return <Badge variant="secondary" className="text-[11px] md:text-[10px] shrink-0 max-w-full">{label}</Badge>;
  };

  //_visibleTopicIds picks the topic ids used for the per-topic tab triggers.
  const visibleTopicIds = useMemo(() => {
    if (isAdminRole || !prefsLoaded) return topics.map((t) => t.id);
    return topics.filter((t) => pickedIds.has(t.subject_level_id)).map((t) => t.id);
  }, [topics, pickedIds, isAdminRole, prefsLoaded]);

  // Everything the student is entitled to see, scoped to their picked subjects.
  // Kept separate from the active tab so the dock's total does not change when
  // the student switches to "Due for Review".
  const subjectScopedSets = useMemo(() => sets.filter((s) => {
    // Subject/level gate: only show sets whose topic belongs to a picked
    // subject-level. Admins and the loading/preview states bypass this.
    if (!isAdminRole && prefsLoaded && pickedTopicIds.size > 0) {
      return pickedTopicIds.has(s.topic_id);
    }
    return true;
  }), [sets, isAdminRole, prefsLoaded, pickedTopicIds]);

  // The dock's count is published only after both the sets and the due pass have
  // loaded; the free-plan preview and the active tab do not change it.
  const dueTotal = useMemo(() => {
    if (!setsLoaded || !dueCountsLoaded) return null;
    return subjectScopedSets.reduce((total, s) => total + (dueCount[s.id] ?? 0), 0);
  }, [setsLoaded, dueCountsLoaded, subjectScopedSets, dueCount]);

  useEffect(() => {
    if (!user || needsSubjectPick) {
      clearDueCards();
      return;
    }
    if (dueTotal === null || (!isAdminRole && !prefsLoaded)) return;
    publishDueCards(user.id, dueTotal);
  }, [user, dueTotal, isAdminRole, prefsLoaded, needsSubjectPick]);

  const scopedSets = useMemo(() => subjectScopedSets.filter((s) => {
    if (filter === "all") return true;
    if (filter === "due") return (dueCount[s.id] ?? 0) > 0;
    return s.topic_id === filter;
  }), [subjectScopedSets, filter, dueCount]);

  const filteredSets = useMemo(() => {
    // Free-plan preview: mirror Lessons — show at most FREE_PREVIEW_LIMIT
    // flashcard sets per subject-level, so a free student picking "Ol Math"
    // never sees Physics/CS sets and only gets a small slice of Ol Math.
    if (!(isPreview && !hasPaid) || scopedSets.length === 0) return scopedSets;
    const byLevel = new Map<string, FlashcardSetRow[]>();
    for (const s of scopedSets) {
      const tid = s.topic_id;
      const sl = topics.find((t) => t.id === tid)?.subject_level_id;
      if (sl) byLevel.set(sl, (byLevel.get(sl) || []).concat(s));
    }
    const limited = new Set<string>();
    for (const [, items] of byLevel) {
      // One deck per subject-level is the free preview. `FREE_PREVIEW_LIMIT` is 0,
      // which is why this page used to show "No flashcard sets available" to a
      // signed-out reader — the catalogue exists to be looked at.
      items.slice(0, FREE_FLASHCARD_PREVIEW).forEach((s) => limited.add(s.id));
    }
    return scopedSets.filter((s) => limited.has(s.id));
  }, [scopedSets, isPreview, hasPaid, topics]);

  // A zero-item plan slice still needs the upgrade card, not an empty catalogue
  // message. Past papers are the only free surface.
  // A free plan used to get the upgrade card and nothing else, so the one page
  // that lists what exists showed none of it — and a signed-out reader (the
  // indexed version of this page) saw "Unlock 445 flashcard sets" instead of the
  // catalogue. `filteredSets` already slices to FREE_PREVIEW_LIMIT per level and
  // the upgrade card follows the grid, so the list renders and the wall sits
  // where the preview ends.

  // Subject & level gate: students must pick at least one subject (and its
  // level) before any flashcard content is shown. While preferences are still
  // loading we render nothing — never the content itself. Placed after every
  // hook so the early returns never change hook order.
  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
      </div>
    );
  }
  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SEOHead path="/flashcards" />
        <SubjectGate />
      </div>
    );
  }

  // Study mode
  if (studySetId && studyCards.length > 0) {
    const card = studyCards[currentIdx];
    const setInfo = sets.find((s) => s.id === studySetId);

    if (studyComplete) {
      return (
        <div className="cm-study flex flex-col items-center justify-center min-h-[60vh] gap-6">
          <SEOHead path="/flashcards" />
          <CheckCircle2 className="h-16 w-16 text-success" />
          <h2 className="text-2xl font-bold text-foreground">Session Complete!</h2>
          <p className="text-muted-foreground">You reviewed all {studyCards.length} cards in this session.</p>
          <Button onClick={() => { setStudySetId(null); setStudyCards([]); }}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back to Sets
          </Button>
        </div>
      );
    }

    return (
      <div className="cm-study max-w-xl mx-auto space-y-6">
        <SEOHead path="/flashcards" />
        <OfflineStrip userId={user?.id ?? null} />
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => { setStudySetId(null); setStudyCards([]); }}>
            <ArrowLeft className="h-4 w-4 mr-2" /> Back
          </Button>
          <p className="text-sm text-muted-foreground">{currentIdx + 1} / {studyCards.length}</p>
        </div>

        <h2 className="text-lg font-semibold text-foreground">{setInfo?.title}</h2>

        <ManuscriptFlashcard
          eyebrow={flipped ? `Answer · card ${currentIdx + 1} of ${studyCards.length}` : `Question · card ${currentIdx + 1} of ${studyCards.length}`}
          face={flipped ? card.back : card.front}
          hint="Tap to reveal answer"
          flipped={flipped}
          onFlip={() => setFlipped(!flipped)}
          cardId={card.id}
        />

        {flipped && (
          <div className="grid grid-cols-4 gap-2">
            {qualityMap.map((q) => (
              <Button
                key={q.label}
                aria-label={`Rate this card ${q.label}`}
                className={cn("h-11 text-sm font-medium", q.color)}
                onClick={() => handleRate(q.quality)}
              >
                {q.label}
              </Button>
            ))}
          </div>
        )}

        {/* Progress bar */}
        <div className="cm-m-progress">
          <div style={{ width: `${((currentIdx + 1) / studyCards.length) * 100}%` }} />
        </div>
      </div>
    );
  }

  // Browse mode
  return (
    <div className="cm-study space-y-6">
      <SEOHead path="/flashcards" />
      <ManuscriptHead
        eyebrow="Spaced repetition"
        title="Flashcards"
        lede="Study with spaced repetition to remember key concepts."
      />

      {failure && <QueryError message={failure} onRetry={() => { window.location.reload(); }} />}

      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <Tabs value={filter === "all" || filter === "due" ? filter : ""} onValueChange={setFilter}>
          <TabsList className="grid w-full grid-cols-2 sm:inline-flex sm:w-auto">
            <TabsTrigger value="all">All Sets</TabsTrigger>
            <TabsTrigger value="due" className="gap-1">
              <Clock className="h-3 w-3" /> Due for Review
            </TabsTrigger>
          </TabsList>
        </Tabs>
        <Select
          value={filter === "all" || filter === "due" ? "any" : filter}
          onValueChange={(value) => setFilter(value === "any" ? "all" : value)}
        >
          <SelectTrigger aria-label="Filter flashcard sets by topic" className="w-full sm:w-72">
            <SelectValue placeholder="Any topic" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="any">Any topic</SelectItem>
            {visibleTopicIds.map((tid) => {
              const t = topics.find((x) => x.id === tid);
              return t ? <SelectItem key={t.id} value={t.id}>{topicTabLabel(t)}</SelectItem> : null;
            })}
          </SelectContent>
        </Select>
      </div>
      {filteredSets.length === 0 ? (
        (
          <Card className="border-dashed"><CardContent className="py-12 text-center text-muted-foreground"><Layers className="mx-auto h-10 w-10 mb-3 opacity-40" />{filter === "due"
            ? "No cards due for review. Great job!"
            : filter === "all"
              ? "No flashcard sets available."
              : "No flashcard sets for this topic yet."}</CardContent></Card>
        )
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {filteredSets.map((s) => (
              <Card key={s.id} className="hover:shadow-md transition-shadow group">
                <CardHeader className="pb-2 cursor-pointer" onClick={() => startStudy(s.id)}>
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <CardTitle className="text-base group-hover:text-primary transition-colors">{s.title}</CardTitle>
                    {setTopicBadge(s)}
                  </div>
                  {s.description && <p className="text-xs text-muted-foreground">{s.description}</p>}
                </CardHeader>
                <CardContent className="space-y-2">
                  <div className="flex items-center justify-between text-sm">
                    <span className="text-muted-foreground">{s.flashcards?.length ?? s.card_count ?? 0} cards</span>
                    {(dueCount[s.id] ?? 0) > 0 && (
                      <Badge className="bg-warning text-warning-foreground text-[11px] md:text-[10px] gap-1">
                        <RotateCcw className="h-3 w-3" /> {dueCount[s.id]} due
                      </Badge>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="sm"
                    className="w-full gap-2 text-xs h-11 md:h-8"
                    onClick={async (e) => {
                      e.stopPropagation();
                      const { data: cards, error: exportError } = await supabase.from("flashcards").select("front, back").eq("set_id", s.id).order("sort_order");
                      if (exportError) {
                        toast({
                          title: "Couldn't export this set",
                          description: loadFailureMessage("these flashcards", exportError),
                          variant: "destructive",
                        });
                        return;
                      }
                      if (!cards || cards.length === 0) {
                        toast({ title: "Nothing to export", description: "This set has no cards yet." });
                        return;
                      }
                      try {
                        // Branded, watermarked export: the set title, every card,
                        // and the signed-in account burned into the frame.
                        // Loaded on click: the exporter carries jsPDF and the
                        // maths typesetter, which must stay off this route's
                        // first paint.
                        const { exportFlashcardsToPdf } = await import("@/lib/pdfExport");
                        await exportFlashcardsToPdf(s.title, cards, {
                          owner: user?.email ?? user?.id ?? null,
                        });
                        toast({ title: "Saved", description: "Your flashcard PDF is downloading." });
                      } catch (e) {
                        toast({
                          title: "Couldn't build the PDF",
                          description: e?.message ?? "Please try again.",
                          variant: "destructive",
                        });
                      }
                    }}
                  >
                    <Download className="h-3 w-3" /> Export PDF
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
          {isPreview && !hasPaid && filteredSets.length < scopedSets.length && (
            <PreviewLimit
              hiddenCount={scopedSets.length - filteredSets.length}
              what="flashcard sets"
            />
          )}
        </>
      )}
    </div>
  );
}
