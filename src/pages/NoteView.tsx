// Reader page for a single study material. Notes are stored as HTML, so they
// must render as a page (with the same manuscript design as the topic and
// lesson notes), not as a file download or a dialog.
import { useEffect, useRef, useState } from "react";
import { useParams, Link, useSearchParams } from "react-router-dom";
import DOMPurify from "dompurify";
import { supabase } from "@/integrations/supabase/client";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Progress } from "@/components/ui/progress";
import { SEOHead } from "@/components/SEOHead";
import { PreviewBanner } from "@/components/PreviewBanner";
import { OfflineStrip } from "@/components/OfflineStrip";
import { stackTablesIn } from "@/lib/stackTables";
import { NoteProgressBar } from "@/components/NoteProgressBar";
import { WatermarkOverlay } from "@/components/WatermarkOverlay";
import { ManuscriptHead, ManuscriptSection } from "@/components/StudyManuscript";
import { KeywordExplainer } from "@/components/KeywordExplainer";
import { NoteContents } from "@/components/NoteContents";
import { buildCramSheet, describeCramSheet } from "@/lib/cramSheet";
import { StudyLoadError } from "@/components/StudyLoadError";
import { useLoadFailure } from "@/hooks/useLoadFailure";
import { useToast } from "@/hooks/useToast";
import { useAuth } from "@/lib/auth";
import { LEVEL_LABELS } from "@/lib/subjects";
import { materialContentToHtml } from "@/lib/objectiveTeach";
import { applyMathHtml } from "@/lib/mathText";
import { topicNotesPath, topicQuizPath, topicSlugOf } from "@/lib/topicUrls";
import { fetchOpenableNoteIdsForLevel, isLockedNote } from "@/lib/noteAccess";
import { fetchNoteBodies } from "@/lib/contentBodies";
import { nextNote, orderLevelNotes, type LevelNote } from "@/lib/noteNavigation";
import { usePlanAccess } from "@/hooks/useSubscription";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { ArrowLeft, ArrowRight, BookOpen, Bookmark, Brain, CheckCircle2, Download, Lock, RotateCcw, Sparkles, Timer } from "lucide-react";

const CRAM_SECONDS = 5 * 60;
const cramClock = (seconds: number) =>
  `${String(Math.floor(seconds / 60)).padStart(2, "0")}:${String(seconds % 60).padStart(2, "0")}`;

// The five minutes are wall-clock, and they have to outlive the tab: the
// deadline used to live only in React state, so a reload during a cram pass
// restarted the clock at 05:00 and the student could read the same sheet for
// as long as they liked. Stored per account and per note, like the timed
// paper's draft, and dropped once the pass is over or the student leaves it.
const CRAM_KEY_PREFIX = "cm-cram:";
const cramKey = (userId: string | undefined, materialId: string | undefined) =>
  userId && materialId ? `${CRAM_KEY_PREFIX}${userId}:${materialId}` : null;
const readCramDeadline = (key: string | null): number | null => {
  if (!key) return null;
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return null;
    const endsAt = Number(JSON.parse(raw)?.endsAt);
    return Number.isFinite(endsAt) ? endsAt : null;
  } catch {
    return null;
  }
};
const writeCramDeadline = (key: string | null, endsAt: number) => {
  if (!key) return;
  try {
    window.localStorage.setItem(key, JSON.stringify({ endsAt }));
  } catch {
    // Private mode or a full store: the pass still runs, it just cannot be
    // resumed after a reload.
  }
};
const clearCramDeadline = (key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Nothing to clean up if storage is unavailable.
  }
};

// A finished pass is a fact about the note, not about this tab: without this
// marker a reload after finishing handed out a fresh five minutes and the same
// sheet could be read as often as the student liked. "Start again" clears it.
const CRAM_DONE_PREFIX = "cm-cram-done:";
const cramDoneKey = (userId: string | undefined, materialId: string | undefined) =>
  userId && materialId ? `${CRAM_DONE_PREFIX}${userId}:${materialId}` : null;
const readCramDone = (key: string | null): boolean => {
  if (!key) return false;
  try {
    return window.localStorage.getItem(key) === "1";
  } catch {
    return false;
  }
};
const writeCramDone = (key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.setItem(key, "1");
  } catch {
    // Storage unavailable: the completion still lives in the database.
  }
};
const clearCramDone = (key: string | null) => {
  if (!key) return;
  try {
    window.localStorage.removeItem(key);
  } catch {
    // Nothing to clean up.
  }
};

interface MaterialPage {
  id: string;
  title: string;
  content: string | null;
  topics: {
    id: string;
    name: string;
    slug: string | null;
    subject_levels: {
      id: string;
      level: string;
      subjects: { name: string; slug: string } | null;
    } | null;
  } | null;
}

export default function NoteView() {
  const { materialId } = useParams();
  const { failure, report, clear } = useLoadFailure("this note");
  const { user, role } = useAuth();
  const isAdmin = role === "admin";
  const { toast } = useToast();
  const [material, setMaterial] = useState<MaterialPage | null>(null);
  const [loading, setLoading] = useState(true);
  // Bumped by the error card's Try again: the reader reloads this note in place
  // rather than reloading the whole document.
  const [reloadKey, setReloadKey] = useState(0);
  // Notes are part of the paid plan; this page is also reachable by direct URL,
  // so the lock has to be decided here too. `null` means "not resolved" and
  // locks nothing.
  const { hasPaid } = usePlanAccess();
  const teacher = useTeacherScope();
  const [searchParams, setSearchParams] = useSearchParams();
  const cramRequested = searchParams.get("mode") === "cram";
  // Cram is a timed pass, not just a second view of the note. The deadline is
  // wall-clock so a backgrounded tab does not drift, and the state resets when
  // the reader moves to another note.
  const [cramEndsAt, setCramEndsAt] = useState<number | null>(null);
  const [cramRemaining, setCramRemaining] = useState(CRAM_SECONDS);
  const [cramComplete, setCramComplete] = useState(false);
  const cramSavedRef = useRef(false);
  const setMode = (mode: "learn" | "cram") => {
    const next = new URLSearchParams(searchParams);
    if (mode === "cram") next.set("mode", "cram");
    else next.delete("mode");
    // `replace`: flipping between the two views is not a navigation step the
    // back button should have to walk through.
    setSearchParams(next, { replace: true });
  };
  useEffect(() => {
    setCramEndsAt(null);
    setCramRemaining(CRAM_SECONDS);
    setCramComplete(false);
    cramSavedRef.current = false;
  }, [materialId]);

  // Entering the cram view starts the five minutes. Leaving it clears the
  // session so coming back is a fresh pass rather than a stale countdown.
  useEffect(() => {
    if (!cramRequested) {
      setCramEndsAt(null);
      setCramRemaining(CRAM_SECONDS);
      setCramComplete(false);
      clearCramDeadline(cramKey(user?.id, materialId));
      return;
    }
    if (cramEndsAt !== null) return;
    // A pass finished on this note stays finished across a reload.
    if (readCramDone(cramDoneKey(user?.id, materialId))) {
      cramSavedRef.current = true;
      setCramEndsAt(null);
      setCramRemaining(0);
      setCramComplete(true);
      return;
    }
    const key = cramKey(user?.id, materialId);
    const stored = readCramDeadline(key);
    // A stored deadline in the future is the pass the student was in the middle
    // of: keep counting from it instead of handing out five more minutes. One
    // that has already run out means the time went by while they were away, so
    // it is dropped rather than credited as a finished pass.
    if (stored !== null && stored > Date.now()) {
      setCramEndsAt(stored);
      setCramRemaining(Math.max(1, Math.ceil((stored - Date.now()) / 1000)));
      setCramComplete(false);
      return;
    }
    if (stored !== null) clearCramDeadline(key);
    const endsAt = Date.now() + CRAM_SECONDS * 1000;
    writeCramDeadline(key, endsAt);
    setCramEndsAt(endsAt);
    setCramRemaining(CRAM_SECONDS);
    setCramComplete(false);
  }, [cramRequested, cramEndsAt, user?.id, materialId]);

  useEffect(() => {
    if (!cramRequested || cramEndsAt === null || cramComplete) return;
    const tick = () => {
      const left = Math.max(0, Math.ceil((cramEndsAt - Date.now()) / 1000));
      setCramRemaining(left);
      if (left <= 0) setCramComplete(true);
    };
    tick();
    const id = window.setInterval(tick, 500);
    return () => window.clearInterval(id);
  }, [cramRequested, cramEndsAt, cramComplete]);

  // A finished five-minute pass is real study, not just a local animation. It
  // writes the same completion flag the Notes library already uses, which also
  // means the XP trigger and Progress count it. The ref makes the write
  // idempotent when the timer and the button both reach completion.
  useEffect(() => {
    if (!cramComplete || !user || !material || cramSavedRef.current) return;
    cramSavedRef.current = true;
    let cancelled = false;
    void (async () => {
      const { error } = await supabase.from("material_progress").upsert(
        {
          user_id: user.id,
          material_id: material.id,
          completed: true,
          completed_at: new Date().toISOString(),
        },
        { onConflict: "user_id,material_id" },
      );
      if (error) {
        cramSavedRef.current = false;
        if (!cancelled) {
          toast({
            title: "Could not save this pass",
            description: "Your cram sheet is still here; refresh and try again to save it.",
            variant: "destructive",
          });
        }
      } else {
        // Saved: the pass is over, so a reload must not resume a finished
        // clock and its deadline is not needed any more.
        clearCramDeadline(cramKey(user.id, material.id));
        writeCramDone(cramDoneKey(user.id, material.id));
      }
    })();
    return () => {
      cancelled = true;
    };
  }, [cramComplete, user, material, toast]);

  const [openableNotes, setOpenableNotes] = useState<Set<string> | null>(null);
  // `openableNotes === null` means both "not asked" and "nothing is locked", so
  // the page needs its own flag to know the lock decision has landed.
  const [lockResolved, setLockResolved] = useState(false);
  // Every note in this subject level, in reading order: topic order first, then
  // the order the topic page lists a topic's notes in. Half the topics hold a
  // single material, so the reader continues into the next topic instead of
  // dead-ending on the first "Next note".
  const [levelNotes, setLevelNotes] = useState<LevelNote[]>([]);
  // Per-account "Review later" flag, stored on this note's material_progress row.
  const [reviewLater, setReviewLater] = useState(false);
  const [reviewSaving, setReviewSaving] = useState(false);

  useEffect(() => {
    if (!materialId) return;
    let cancelled = false;
    const load = async () => {
      setLoading(true);
      const { data, error } = await supabase
        .from("study_materials")
        .select("id, title, topics(id, name, slug, subject_levels(id, level, subjects(name, slug)))")
        .eq("id", materialId)
        .maybeSingle();
      // The body is not a readable column any more (`20261103130000`); it comes
      // from the entitlement-checked reader, which answers with no row when this
      // caller may not have it — a locked note, not a failed request.
      // Cache under the entitlement that produced this body, so a body read on a
      // paid plan can be dropped when the plan ends. A teacher's level is its own
      // scope for the same reason.
      const levelIdOfMaterial = data?.topics?.subject_levels?.id ?? null;
      const scope = hasPaid || isAdmin
        ? "paid"
        : levelIdOfMaterial && teacher.coversLevel(levelIdOfMaterial)
          ? `teacher:${levelIdOfMaterial}`
          : "free";
      const body = data
        ? (await fetchNoteBodies([materialId], { userId: user?.id ?? null, scope })).get(materialId) ?? null
        : null;
      if (cancelled) return;
      // A retry that succeeds must clear the old failure, or the card would sit
      // there over a note that is now loaded.
      if (error) report(error);
      else clear();
      setMaterial(data ? { ...(data as unknown as MaterialPage), content: body } : null);
      setLoading(false);
    };
    load();
    return () => {
      cancelled = true;
    };
  }, [materialId, report, clear, reloadKey]);

  // A teacher of this note's subject owns every note in it; `/notes/:id` is a
  // shareable URL, so it must apply the same rule as the hub rather than trust
  // that the reader arrived from an unlocked page.
  const teacherUnlocksLevel = teacher.coversLevel(material?.topics?.subject_levels?.id);
  useEffect(() => {
    const levelId = material?.topics?.subject_levels?.id;
    if (hasPaid || isAdmin || teacherUnlocksLevel || !levelId) { setOpenableNotes(null); setLockResolved(true); return; }
    let cancelled = false;
    fetchOpenableNoteIdsForLevel(levelId, false).then((ids) => {
      if (cancelled) return;
      setOpenableNotes(ids);
      setLockResolved(true);
    });
    return () => { cancelled = true; };
  }, [hasPaid, isAdmin, teacherUnlocksLevel, material?.id, material?.topics?.subject_levels?.id]);

  // The same note order the topic page shows (summary, note, exam technique),
  // plus the topic's own sort_order so `orderLevelNotes` can group across topics.
  const levelId = material?.topics?.subject_levels?.id ?? null;
  useEffect(() => {
    if (!levelId) { setLevelNotes([]); return; }
    let cancelled = false;
    supabase
      .from("study_materials")
      .select("id, title, topic_id, material_type, topics!inner(subject_level_id, sort_order)")
      .eq("topics.subject_level_id", levelId)
      // Next/previous walks the topic notes a student can reach from the library;
      // a paper note would be a stop the library never offers.
      .is("paper_id", null)
      .order("created_at", { ascending: false })
      // Notes seeded in one statement share a timestamp; the id tie-break is
      // what makes "next" stable (and it is the same tie-break noteAccess uses).
      .order("id", { ascending: true })
      .then(({ data }) => {
        if (!cancelled) setLevelNotes((data ?? []) as unknown as LevelNote[]);
      });
    return () => { cancelled = true; };
  }, [levelId]);

  // The flag lives on the student's own material_progress row, so it follows the
  // account and survives a reload on any device.
  useEffect(() => {
    if (!user || !materialId) { setReviewLater(false); return; }
    let cancelled = false;
    supabase
      .from("material_progress")
      .select("review_later")
      .eq("user_id", user.id)
      .eq("material_id", materialId)
      .maybeSingle()
      .then(({ data }) => {
        if (!cancelled) setReviewLater(Boolean(data?.review_later));
      });
    return () => { cancelled = true; };
  }, [user, materialId]);

  const unavailableCard = (
    <div className="space-y-4">
      <SEOHead title="Notes — Clutch Marks" description="Revision notes on Clutch Marks." path={`/notes/${materialId}`} />
      <StudyLoadError
        failure={failure}
        loadTitle="Couldn't load this note"
        missingTitle="Note not found"
        missingDetail="This note is no longer available."
        onRetry={() => setReloadKey((k) => k + 1)}
        backTo="/notes"
        backLabel="Back to Notes"
      />
    </div>
  );

  // A locked note's body is refused by the server, so "no body" cannot be read as
  // "no note": wait for the lock decision and let it answer, or a paid note would
  // report itself missing.
  // A background re-read keeps the note on screen: replacing a loaded note with
  // a skeleton also tears down the cram pass, so a slow refresh used to take the
  // clock and its controls away mid-session.
  if ((!material && loading) || (material && !material.content && !lockResolved)) {
    return <div className="space-y-3"><Skeleton className="h-10 w-48" /><Skeleton className="h-40 rounded-xl" /></div>;
  }

  // A failed request and a missing row are different answers, and this page is
  // reachable by a shared link, so both go through the card the topic pages use:
  // it tells a dropped connection apart from a note that is not there, and keeps
  // the same two ways out.
  if (failure || !material) {
    return unavailableCard;
  }

  const topic = material.topics;
  const subject = topic?.subject_levels?.subjects ?? null;
  const level = topic?.subject_levels?.level ?? "";
  const levelLabel = level ? (LEVEL_LABELS[level as "OL"] ?? level) : "";
  const topicHref = topic && subject && level ? topicNotesPath(subject.slug, level, topicSlugOf(topic)) : null;
  // Reading ends at next/previous note, which is a dead end for revision: the
  // quiz on this topic is the next thing to do, so it is offered as an action
  // rather than left to be found from the subject page.
  const quizHref = topic && subject && level ? topicQuizPath(subject.slug, level, topicSlugOf(topic)) : null;

  // Reaching a locked note by direct URL lands here, so the page offers the
  // upgrade rather than the body the listing page refused to open.
  if (isLockedNote(material.id, openableNotes)) {
    return (
      <div className="cm-study space-y-5">
        <SEOHead
          title={`${material.title} — Notes | Clutch Marks`}
          description={`Revision notes on ${topic?.name ?? "this topic"} for Cambridge IGCSE and A Level study.`}
          path={`/notes/${material.id}`}
        />
        <Button variant="ghost" asChild className="gap-2">
          <Link to="/notes"><ArrowLeft className="h-4 w-4" /> Back to Notes</Link>
        </Button>
        <ManuscriptHead
          eyebrow={subject ? `${subject.name}${levelLabel ? ` · ${levelLabel}` : ""}` : "Notes"}
          title={material.title}
          lede={topic?.name ? `Topic · ${topic.name}` : null}
        />
        <Card className="neon-border border-dashed">
          <CardContent className="flex flex-col items-center py-12 text-center">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
              <Lock className="h-6 w-6 text-primary" />
            </div>
            <h3 className="mb-1 font-semibold">This note is part of the full plan</h3>
            <p className="mb-5 max-w-md text-sm text-muted-foreground">
              Unlock every note and summary for{" "}
              {subject?.name ?? "this subject"}{levelLabel ? ` · ${levelLabel}` : ""} — plus
              lessons, quizzes and flashcards.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Button asChild size="sm" className="gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground">
                <Link to="/pricing"><Sparkles className="h-4 w-4" /> View plans</Link>
              </Button>
              {topicHref && (
                <Button asChild size="sm" variant="outline" className="gap-2">
                  <Link to={topicHref}>Back to this topic</Link>
                </Button>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  // The row exists and the reader is entitled to it, but it carries no body at
  // all — a note that is genuinely empty is still not a note to read.
  if (!material.content) return unavailableCard;

  // Sanitise first, then typeset: the notes store maths as `\( ... \)` in the
  // same corpus the questions use, and KaTeX's output is generated locally from
  // that TeX, so it must not be run through the sanitizer.
  const html = applyMathHtml(DOMPurify.sanitize(materialContentToHtml(material.content)));

  // The five-minute pass is *selected from* this same note, never written: see
  // `lib/cramSheet`. A note with nothing extractable has no toggle at all.
  const cram = buildCramSheet(material.content ?? "");
  const cramHtml = cram ? applyMathHtml(DOMPurify.sanitize(cram.html)) : "";
  const cramMode = searchParams.get("mode") === "cram" && Boolean(cram);
  const cramProgress = Math.min(
    100,
    Math.round(((CRAM_SECONDS - cramRemaining) / CRAM_SECONDS) * 100),
  );
  const finishCram = () => {
    setCramRemaining(0);
    setCramComplete(true);
  };
  const restartCram = () => {
    clearCramDone(cramDoneKey(user?.id, materialId));
    const endsAt = Date.now() + CRAM_SECONDS * 1000;
    writeCramDeadline(cramKey(user?.id, materialId), endsAt);
    setCramEndsAt(endsAt);
    setCramRemaining(CRAM_SECONDS);
    setCramComplete(false);
  };
  const next = material ? nextNote(orderLevelNotes(levelNotes), material.id) : null;

  // Same branded PDF as a lesson: the export stamps the account watermark on
  // every page, so a downloaded copy always names who took it.
  const toggleReviewLater = async () => {
    if (!user || !material) return;
    const nextValue = !reviewLater;
    setReviewLater(nextValue);
    setReviewSaving(true);
    const { error } = await supabase.from("material_progress").upsert(
      { user_id: user.id, material_id: material.id, review_later: nextValue },
      { onConflict: "user_id,material_id" },
    );
    setReviewSaving(false);
    if (error) {
      setReviewLater(!nextValue);
      toast({ title: "Could not save", description: "Please try again.", variant: "destructive" });
      return;
    }
    toast({ title: nextValue ? "Saved for review later" : "Removed from review later" });
  };

  const saveNotePdf = async () => {
    try {
      const { exportLessonToPdf } = await import("@/lib/pdfExport");
      await exportLessonToPdf(
        {
          title: material.title,
          content: materialContentToHtml(material.content ?? ""),
          subject: subject?.name ?? null,
          level: levelLabel || null,
        },
        { owner: user?.email ?? user?.id ?? null },
      );
      toast({ title: "Saved", description: "Your PDF is downloading." });
    } catch (e) {
      toast({
        title: "Couldn't build the PDF",
        description: e instanceof Error ? e.message : "Please try again.",
        variant: "destructive",
      });
    }
  };

  // Labelling a note's table cells is what lets `index.css` stack a 5-column
  // comparison into label/value pairs at phone widths instead of a sideways
  // scroll. A callback ref re-runs on each render of new HTML, and is a no-op
  // once every cell already carries its label.
  const attachStacking = (el: HTMLDivElement | null) => {
    if (el) stackTablesIn(el);
  };

  return (
    <div className="cm-study space-y-5">
      <NoteProgressBar />
      <PreviewBanner />
      <OfflineStrip userId={user?.id ?? null} />
      <WatermarkOverlay />
      <SEOHead
        title={`${material.title} — Notes | Clutch Marks`}
        description={`Revision notes on ${topic?.name ?? "this topic"} for Cambridge IGCSE and A Level study.`}
        path={`/notes/${material.id}`}
      />

      <Button variant="ghost" asChild className="gap-2">
        <Link to="/notes"><ArrowLeft className="h-4 w-4" /> Back to Notes</Link>
      </Button>

      <ManuscriptHead
        eyebrow={subject ? `${subject.name}${levelLabel ? ` · ${levelLabel}` : ""}` : "Notes"}
        title={material.title}
        lede={topic?.name ? `Topic · ${topic.name}` : null}
        actions={
          <>
            {quizHref && (
              <Button asChild className="gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground">
                <Link to={quizHref} title="Test yourself on this topic with marked exam-style questions">
                  <Brain className="h-4 w-4" /> Test yourself
                </Link>
              </Button>
            )}
            {topicHref && (
              <Button variant="outline" asChild className="gap-2">
                <Link to={topicHref}>Open topic</Link>
              </Button>
            )}
            {cram && (
              <div className="flex items-center gap-1 rounded-lg border border-border/60 p-0.5" role="group" aria-label="How to read this note">
                <Button
                  size="sm"
                  variant={cramMode ? "ghost" : "secondary"}
                  className="h-7 gap-1.5 px-2 text-xs"
                  aria-pressed={!cramMode}
                  onClick={() => setMode("learn")}
                >
                  <BookOpen className="h-3.5 w-3.5" /> Learn
                </Button>
                <Button
                  size="sm"
                  variant={cramMode ? "secondary" : "ghost"}
                  className="h-7 gap-1.5 px-2 text-xs"
                  aria-pressed={cramMode}
                  onClick={() => setMode("cram")}
                >
                  <Timer className="h-3.5 w-3.5" /> Cram 5 min
                </Button>
              </div>
            )}
            <Button variant="outline" className="gap-2" onClick={saveNotePdf}>
              <Download className="h-4 w-4" /> Save as PDF
            </Button>
          </>
        }
      />

      {cramMode && cram ? (
        <>
        <section className="cm-m-section" aria-label="Five-minute cram session">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0">
              <p className="cm-m-eyebrow">Timed pass</p>
              <p className="mt-1 text-sm text-muted-foreground">
                {cramComplete
                  ? "Session complete."
                  : "Read the sheet. The five-minute clock starts as soon as you open this view."}
              </p>
            </div>
            <p
              className="font-mono text-2xl tabular-nums text-foreground"
              role="timer"
              aria-label={`${cramClock(cramRemaining)} remaining`}
            >
              {cramClock(cramRemaining)}
            </p>
          </div>
          <Progress
            value={cramProgress}
            className="mt-4 h-1.5"
            aria-label="Cram progress"
            aria-valuenow={cramProgress}
            aria-valuetext={`${cramProgress}% complete`}
          />
          <div className="mt-2 flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs text-muted-foreground">{cramProgress}% complete</span>
            {cramComplete ? (
              <Button size="sm" variant="outline" className="gap-1.5" onClick={restartCram}>
                <RotateCcw className="h-3.5 w-3.5" /> Start again
              </Button>
            ) : (
              <Button size="sm" variant="ghost" onClick={finishCram}>
                Finish cram
              </Button>
            )}
          </div>
          {cramComplete && (
            <div
              role="status"
              className="mt-4 flex items-start gap-2 rounded-lg border border-primary/25 bg-primary/5 px-3 py-2.5 text-sm"
            >
              <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
              <span>
                You made the five-minute pass. The sheet stays here for another look.
              </span>
            </div>
          )}
        </section>
        <ManuscriptSection
          eyebrow="Cram sheet · five minutes"
          title={cram ? describeCramSheet(cram) : undefined}
        >
          {/* Note bodies are stored as HTML and render on a student's page, so
              they go through DOMPurify like every other content surface. This
              one used to inject the string raw — a stored script in a note
              pasted from elsewhere would have run with the reader's session. */}
          <div
            ref={attachStacking}
            className="cm-notes"
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(cramHtml) }}
          />
          <p className="mt-6 text-sm text-muted-foreground">
            Selected from the note's own equations, definitions and section headings — nothing here
            is written separately, so it cannot disagree with the full note.{" "}
            <button
              type="button"
              className="underline underline-offset-2 hover:text-foreground"
              onClick={() => setMode("learn")}
            >
              Read the full note
            </button>{" "}
            for the explanations, worked examples and figures.
          </p>
        </ManuscriptSection>
        </>
      ) : (
        <ManuscriptSection eyebrow="Notes">
          {/* Built from the body's own section headings after it renders. */}
          <NoteContents selector="[data-note-body]" contentKey={html} />
          <div
            ref={attachStacking}
            className="cm-notes"
            data-note-body
            dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(html) }}
          />
          {/* Hover, click or keyboard-focus a highlighted keyword and the note's
              own sentence defining it opens over the term. */}
          <KeywordExplainer selector="[data-note-body]" contentKey={html} />
          <div className="mt-8 flex flex-col gap-3 border-t border-border/60 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-muted-foreground">
              {next ? (
                <>Next: <span className="font-medium text-foreground">{next.title}</span></>
              ) : (
                "That is the last note in this subject."
              )}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {quizHref && (
                <Button size="sm" className="gap-2 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] text-primary-foreground" asChild>
                  <Link to={quizHref}>
                    <Brain className="h-4 w-4" /> Test yourself on this topic
                  </Link>
                </Button>
              )}
              {user ? (
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  aria-pressed={reviewLater}
                  disabled={reviewSaving}
                  onClick={toggleReviewLater}
                >
                  <Bookmark className={`h-4 w-4 ${reviewLater ? "fill-current" : ""}`} />
                  {reviewLater ? "Review later · saved" : "Review later"}
                </Button>
              ) : (
                <Button variant="outline" size="sm" className="gap-2" asChild>
                  <Link to="/auth"><Bookmark className="h-4 w-4" /> Sign in to save for review</Link>
                </Button>
              )}
              {next ? (
                <Button size="sm" className="gap-2" asChild>
                  <Link to={`/notes/${next.id}`} title={next.title}>Next note <ArrowRight className="h-4 w-4" /></Link>
                </Button>
              ) : topicHref ? (
                <Button size="sm" variant="outline" className="gap-2" asChild>
                  <Link to={topicHref}>Back to this topic</Link>
                </Button>
              ) : null}
            </div>
          </div>
        </ManuscriptSection>
      )}
    </div>
  );
}
