// Revision-notes library (uploaded study materials) — presented as an
// editorial reading surface: numbered entries, display-serif titles and a
// measure-limited reader, rather than a wall of identical cards.
import { Fragment, useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SEOHead } from "@/components/SEOHead";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { SubjectGate } from "@/components/SubjectGate";
import { openProtectedFile } from "@/lib/contentFiles";
import { LEVEL_FILTER_LABELS, LEVEL_LABELS, levelLabel } from "@/lib/subjects";
import { toast } from "sonner";
import { loadFailureMessage } from "@/lib/net";
import {
  FileText, Search, Download, CheckCircle2, Circle, AlertCircle, RotateCcw, ExternalLink, Eye, Loader2, Lock,
} from "lucide-react";
import { ContentEditor } from "@/components/admin/ContentEditor";
import { usePlanAccess } from "@/components/PreviewLimit";
import { PreviewBanner } from "@/components/PreviewBanner";
import { isLockedNote, openableIdsAcrossLevels } from "@/lib/noteAccess";
import { fetchNoteBodies } from "@/lib/contentBodies";
import {
  ALL_PAPERS,
  filterNotesByPaperChoice,
  paperChoiceCounts,
  paperChoicesFor,
  papersForNotesAcrossLevels,
} from "@/lib/paperFilter";
import { PAPER_MANIFEST } from "@/lib/paperManifest.generated";

export interface NoteRow {
  id: string;
  title: string;
  file_url: string | null;
  content: string | null;
  material_type: string;
  topic_id: string | null;
  topic_name: string;
  subject_name: string;
  subject_id: string;
  subject_level_id: string;
  level: string;
  /** Used to order notes; see `lib/noteAccess`. */
  created_at?: string | null;
}

/** Material types this library surfaces, in the order the filter offers them. */
export const LIBRARY_TYPES = ["notes", "summary"] as const;

// A ceiling so the library cannot silently grow into an unbounded query.
const LIBRARY_LIMIT = 1000;

/**
 * The library's shelf. Scoped server-side to the student's picked levels, and
 * without note *bodies*.
 *
 * Both halves matter. The query used to read every note and summary in the
 * estate and filter them in the browser, so a student with one level picked
 * downloaded all 340 rows — 4.4 MB of HTML bodies, 6.6 s warm and 45 s cold —
 * to render 40. `topics!inner` plus the level filter makes Postgres do the
 * narrowing (measured: 40 rows, 20 KB, 0.7 s), and dropping `content` is what
 * takes the other 4.3 MB out of the response; the reader fetches its own body
 * when a note is opened, so the list never needed it.
 *
 * Admins keep the bodies: the inline editor on each row opens with them.
 */
export async function fetchNotes(opts: { levelIds?: string[]; withContent?: boolean } = {}): Promise<NoteRow[]> {
  // Two literal selects rather than one built from a variable: the typed client
  // parses the select string at compile time, and a `columns` variable comes
  // back as a ParserError.
  const lean = () => supabase
    .from("study_materials")
    .select("id, title, file_url, material_type, topic_id, created_at, topics!inner(id, name, subject_levels(id, level, subjects(id, name)))")
    // Previously pinned to "notes", which hid every "summary" material from the
    // library — half the content was only reachable from a topic page.
    .in("material_type", LIBRARY_TYPES as unknown as string[])
    // The shelf is the topics' own notes. A paper note carries a `paper_id`
    // because it was written for one paper, not for the topic, and listing it
    // here would put a second entry beside the topic note it was split from.
    .is("paper_id", null)
    .order("title")
    .limit(LIBRARY_LIMIT);
  const levels = opts.levelIds ?? [];
  type Row = {
    id: string; title: string; file_url: string | null; content?: string | null;
    material_type: string | null; topic_id: string | null; created_at: string | null;
    topics: { name: string | null; subject_levels: { id: string; level: string; subjects: { id: string; name: string } | null } | null } | null;
  };
  const q = lean();
  const { data, error } = await (levels.length ? q.in("topics.subject_level_id", levels) : q);
  if (error) throw error;
  const rows = (data ?? []) as unknown as Row[];
  // Bodies are a separate, entitlement-checked read (`20261103130000` revoked the
  // column grant); only the admin shelf asks for them, for its inline editor.
  const bodies = opts.withContent ? await fetchNoteBodies(rows.map((m) => m.id)) : null;
  return rows.map((m) => ({
    id: m.id,
    title: m.title,
    file_url: m.file_url,
    content: bodies?.get(m.id) ?? null,
    material_type: m.material_type ?? "notes",
    topic_id: m.topic_id,
    topic_name: m.topics?.name ?? "Unassigned",
    subject_name: m.topics?.subject_levels?.subjects?.name ?? "General",
    subject_id: m.topics?.subject_levels?.subjects?.id ?? "none",
    subject_level_id: m.topics?.subject_levels?.id ?? "",
    level: m.topics?.subject_levels?.level ?? "",
    created_at: m.created_at ?? null,
  }));
}

/**
 * Notes whose *body* contains the term — the half of search the shelf can no
 * longer answer, because it no longer holds the bodies. Postgres matches them
 * and returns ids only, so a search costs a few hundred bytes instead of 4 MB.
 *
 * PostgREST's `or` syntax splits on commas and parens, so those are stripped
 * from the term rather than escaped: a note search for a bracket is not a
 * search worth sending.
 */
export async function searchNoteIds(term: string, levelIds: string[] = []): Promise<Set<string>> {
  const safe = term.trim().toLowerCase().replace(/[,()*]/g, " ").trim();
  if (safe.length < 2) return new Set();
  // The `content` column is not granted to a browser role, so the match has to
  // run where the rows live: `search_note_ids` reads bodies and returns only ids,
  // and only for notes this caller may actually open.
  const { data, error } = await supabase.rpc("search_note_ids", {
    _term: safe,
    _level_ids: levelIds,
  });
  if (error) throw error;
  return new Set((data ?? []) as string[]);
}

export function useNoteProgress() {
  const { user } = useAuth();
  const [done, setDone] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!user) return;
    (async () => {
      try {
        const { data, error } = await supabase
          .from("material_progress")
          .select("material_id, completed")
          .eq("user_id", user.id);
        // PostgREST resolves with `{ error }` rather than rejecting, so the
        // old `catch` below never fired for a failed query: the tick marks just
        // silently vanished. Say so instead.
        if (error) {
          toast.error(loadFailureMessage("your study progress", error));
          return;
        }
        const map: Record<string, boolean> = {};
        (data ?? []).forEach((r) => { map[r.material_id] = r.completed; });
        setDone(map);
      } catch (e) {
        // A failed progress read must not surface as an unhandled rejection;
        // the list still works, it just shows nothing as studied yet.
        console.error("Could not load note progress:", e);
      }
    })();
  }, [user]);

  const toggle = async (materialId: string) => {
    if (!user) return;
    const next = !done[materialId];
    setDone((d) => ({ ...d, [materialId]: next }));
    const { error } = await supabase.from("material_progress").upsert(
      {
        user_id: user.id,
        material_id: materialId,
        completed: next,
        completed_at: next ? new Date().toISOString() : null,
      },
      { onConflict: "user_id,material_id" },
    );
    if (error) {
      setDone((d) => ({ ...d, [materialId]: !next }));
      toast.error("Could not save progress");
    }
  };

  return { done, toggle };
}

export async function downloadNote(note: NoteRow) {
  if (!note.file_url) return;
  // Protected download: same watermarked bytes via serve-material.
  await openProtectedFile("study-materials", note.file_url, note.title);
}

export default function Notes() {
  const { role } = useAuth();
  const [notes, setNotes] = useState<NoteRow[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [q, setQ] = useState("");
  const [subject, setSubject] = useState("all");
  const [level, setLevel] = useState("all");
  const [type, setType] = useState("all");
  const [paper, setPaper] = useState(ALL_PAPERS);
  // Topic pages link here with ?topic=<id> so a student lands on that topic's
  // notes in one click; the chip below clears it back to the whole library.
  const [params, setParams] = useSearchParams();
  const topicFilter = params.get("topic");
  const { done, toggle } = useNoteProgress();
  // The library is scoped to the student's picked subject-levels, the same way
  // the dashboard tiles are. Without this a Mathematics + Physics student read
  // Computer Science A2 notes under a "Showing only your subjects" banner.
  const { user } = useAuth();
  const {
    pickedIds,
    loaded: prefsLoaded,
    isAdmin: isAdminRole,
    needsSubjectPick,
    filtering,
  } = useMySubjects();

  // The shelf is narrowed in the query itself, so the picks have to be known
  // first — fetching before they resolve is what made every student download
  // the whole estate. An admin (who has no picks) fetches the library unfiltered.
  // A signed-out visitor never gets here: `/notes` sits behind AppLayout's
  // redirect, which is also what makes `fetchNotes` free to filter on
  // `paper_id` — that column is granted to `authenticated` only.
  const scopeLevelIds = useMemo(
    () => (!isAdminRole && pickedIds.size > 0 ? [...pickedIds] : []),
    [isAdminRole, pickedIds],
  );
  // A stable string for dependency arrays: the array is rebuilt on every pick
  // change, and comparing arrays by identity would refetch on every render.
  const scopeKey = scopeLevelIds.join(",");

  const load = async () => {
    setLoading(true);
    setError(null);
    try {
      setNotes(await fetchNotes({ levelIds: scopeLevelIds, withContent: isAdminRole }));
    } catch (e) {
      setError(e.message ?? "Failed to load notes");
    }
    setLoading(false);
  };

  useEffect(() => {
    if (!prefsLoaded) return;
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps -- scopeKey encodes the picks
  }, [prefsLoaded, scopeKey, isAdminRole]);

  // Bodies live on the server now, so "search inside the note" is a query, not a
  // substring test. Local title/topic matches still render instantly; the ids
  // that only the body matches arrive a moment later.
  const [bodyMatches, setBodyMatches] = useState<Set<string> | null>(null);
  useEffect(() => {
    const term = q.trim();
    if (term.length < 2) { setBodyMatches(null); return; }
    let cancelled = false;
    const timer = window.setTimeout(() => {
      searchNoteIds(term, scopeLevelIds)
        .then((ids) => { if (!cancelled) setBodyMatches(ids); })
        // A failed body search must not break the library: titles still filter.
        .catch(() => { if (!cancelled) setBodyMatches(null); });
    }, 250);
    return () => { cancelled = true; window.clearTimeout(timer); };
    // eslint-disable-next-line react-hooks/exhaustive-deps -- scopeKey encodes the picks
  }, [q, scopeKey]);

  const subjects = useMemo(() => {
    const seen = new Map<string, string>();
    notes.forEach((n) => {
      // A material with no topic carries the "General" fallback from
      // fetchNotes. That is the absence of a subject, not a subject, so it was
      // a filter option that promised a shelf which does not exist.
      if (n.subject_id === "none") return;
      seen.set(n.subject_id, n.subject_name);
    });
    return [...seen.entries()];
  }, [notes]);

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    return notes.filter((n) => {
      if (filtering && !pickedIds.has(n.subject_level_id)) return false;
      if (topicFilter && n.topic_id !== topicFilter) return false;
      if (subject !== "all" && n.subject_id !== subject) return false;
      // Matched on the label, because two level codes are both shown as
      // "IGCSE": filtering on the raw code made the filter show two identical
      // entries and each one hide the other code's notes.
      if (level !== "all" && levelLabel(n.level) !== level) return false;
      if (type !== "all" && n.material_type !== type) return false;
      if (!term) return true;
      // Search the body too, not just the title: students look for a term they
      // remember reading, not the note's heading. The body half is answered by
      // Postgres (`bodyMatches`); title and topic match locally and instantly.
      return (
        n.title.toLowerCase().includes(term) ||
        n.topic_name.toLowerCase().includes(term) ||
        Boolean(bodyMatches?.has(n.id))
      );
    });
  }, [notes, q, subject, level, type, filtering, pickedIds, topicFilter, bodyMatches]);
  const topicFilterName = topicFilter ? notes.find((n) => n.topic_id === topicFilter)?.topic_name : null;

  // ---- paper filter --------------------------------------------------------
  // A paper label is level-specific — "Paper 1" is a different examination in
  // Physics than in Maths — so every option names its level: "Mathematics AS ·
  // Paper 1". The selector no longer waits for the shelf to be narrowed to one
  // subject+level; it offers the papers of every level currently on screen,
  // which is what the default (all picked subjects) view shows. Membership is
  // derived from `past_papers`: a note belongs to a paper when its topic has one
  // for it (see lib/paperFilter and the generated paperManifest). Nothing is
  // tagged by hand.
  const paperLevels = useMemo(() => {
    const visibleLevels = new Set(visible.map((n) => n.subject_level_id).filter(Boolean));
    return PAPER_MANIFEST.filter((entry) => visibleLevels.has(entry.levelId));
  }, [visible]);
  const paperChoices = useMemo(() => paperChoicesFor(paperLevels), [paperLevels]);
  const selectedPaper = useMemo(
    () => (paper === ALL_PAPERS ? null : paperChoices.find((choice) => choice.value === paper) ?? null),
    [paper, paperChoices],
  );
  // Levels on screen with no papers at all — every Edexcel level today. The
  // selector cannot offer anything for them, but it must not stay silent: a
  // mixed shelf would otherwise filter only half of what the student can see.
  const levelsWithoutPapers = useMemo(() => {
    const named = new Map<string, string>();
    for (const n of visible) {
      if (!n.subject_level_id || n.subject_id === "none") continue;
      if (paperLevels.some((entry) => entry.levelId === n.subject_level_id)) continue;
      named.set(n.subject_level_id, `${n.subject_name} ${levelLabel(n.level)}`);
    }
    return [...named.values()];
  }, [visible, paperLevels]);
  const countsByPaper = useMemo(
    () => paperChoiceCounts(visible, paperLevels),
    [visible, paperLevels],
  );
  // The filter's inverse: which papers each row is examined in. Shown only on an
  // unfiltered shelf — once a paper is selected every row carries the same label,
  // which is noise, and the shelf is already narrowed to it.
  const showPaperTags = paperChoices.length > 0 && paper === ALL_PAPERS;
  const notePapers = useMemo(
    // Skipped while a paper is selected: every row would carry the same label.
    () =>
      showPaperTags
        ? papersForNotesAcrossLevels(visible, paperLevels)
        : new Map<string, string[]>(),
    [visible, paperLevels, showPaperTags],
  );
  // Changing subject, level or search can leave a paper selected that is no
  // longer offered; clearing it beats filtering by an option that is not there
  // (which would show an empty shelf with no explanation).
  useEffect(() => {
    if (paper !== ALL_PAPERS && !paperChoices.some((choice) => choice.value === paper)) {
      setPaper(ALL_PAPERS);
    }
  }, [paper, paperChoices]);
  const paperFiltered = useMemo(
    () => filterNotesByPaperChoice(visible, paperLevels, selectedPaper),
    [visible, paperLevels, selectedPaper],
  );

  // Notes are paid content. Computed from the whole library, not the filtered
  // view, so the lock set cannot change with a search.
  const { hasPaid } = usePlanAccess();
  // A teacher reads all of one subject and none of the rest, so the grant is
  // handed to the same per-level picker a free account uses.
  const teacher = useTeacherScope();
  const teacherLevels = useMemo(
    () => new Set(teacher.scope?.levelIds ?? []),
    [teacher.scope],
  );
  const openableNotes = useMemo(
    () => openableIdsAcrossLevels(notes, hasPaid || isAdminRole, teacherLevels),
    [notes, hasPaid, isAdminRole, teacherLevels],
  );

  const completedCount = paperFiltered.filter((n) => done[n.id]).length;
  // Subject → level → topic → title, so the library reads as a shelf of topics
  // rather than one alphabetical pile. Headers are drawn where the group changes.
  const ordered = useMemo(
    () => [...paperFiltered].sort((a, b) =>
      a.subject_name.localeCompare(b.subject_name) ||
      a.level.localeCompare(b.level) ||
      a.topic_name.localeCompare(b.topic_name) ||
      a.title.localeCompare(b.title)),
    [paperFiltered],
  );
  const progressPct = paperFiltered.length ? Math.round((completedCount / paperFiltered.length) * 100) : 0;

  // Subject & level gate: students must pick at least one subject (and its
  // level) before any notes are shown. While preferences are still loading we
  // render nothing — never the content itself. Sits after every hook so the
  // early returns never change hook order.
  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    );
  }
  if (needsSubjectPick) {
    return (
      <div className="cm-study mx-auto max-w-4xl space-y-8">
        <SEOHead path="/notes" />
        <SubjectGate />
      </div>
    );
  }

  return (
    <div className="cm-study mx-auto max-w-4xl space-y-8">
      <SEOHead path="/notes" />
      <PreviewBanner />

      {/* ---------- masthead ---------- */}
      <header>
        <p className="eyebrow mb-3 flex items-center gap-2">
          <FileText className="h-3.5 w-3.5 text-primary" /> The library
        </p>
        <h1 className="display-xl text-3xl lg:text-4xl">Revision notes</h1>
        <p className="mt-3 text-sm text-muted-foreground">
          {loading
            ? "Loading notes…"
                          : paperFiltered.length === 0
                ? paper === ALL_PAPERS
                  ? "No notes in this view"
                  : `No notes for ${selectedPaper?.label ?? "this paper"} in this view`
              : // Study ticks are per-account: promising a progress figure to a
                // visitor who has no account to record it against was a number
                // that could never move.
                !user
                ? "Sign in to track which notes you've studied"
                : `${completedCount} of ${paperFiltered.length} marked as studied — ${progressPct}% of this set`}
        </p>
        <hr className="rule-gold mt-6" />
      </header>

      {/* ---------- filters ---------- */}
      <div className="flex flex-col gap-3 sm:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search notes or topic keywords…"
            className="pl-9"
            aria-label="Search notes"
          />
        </div>
        <Select value={subject} onValueChange={setSubject}>
          <SelectTrigger className="w-full sm:w-[180px]" aria-label={`Subject: ${subject === "all" ? "All subjects" : subjects.find(([id]) => id === subject)?.[1] ?? "All subjects"}`}><SelectValue placeholder="Subject" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All subjects</SelectItem>
            {subjects.map(([id, name]) => <SelectItem key={id} value={id}>{name}</SelectItem>)}
          </SelectContent>
        </Select>
        <Select value={level} onValueChange={setLevel}>
          <SelectTrigger className="w-full sm:w-[160px]" aria-label={`Level: ${level === "all" ? "All levels" : level}`}><SelectValue placeholder="Level" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All levels</SelectItem>
            {LEVEL_FILTER_LABELS.map((label) => (
              <SelectItem key={label} value={label}>{label}</SelectItem>
            ))}
          </SelectContent>
        </Select>
        <Select value={type} onValueChange={setType}>
          <SelectTrigger className="w-full sm:w-[150px]" aria-label={`Material type: ${type === "all" ? "All types" : type === "notes" ? "Notes" : "Summaries"}`}><SelectValue placeholder="Type" /></SelectTrigger>
          <SelectContent>
            <SelectItem value="all">All types</SelectItem>
            <SelectItem value="notes">Notes</SelectItem>
            <SelectItem value="summary">Summaries</SelectItem>
          </SelectContent>
        </Select>
        {paperChoices.length > 0 && (
          <Select value={paper} onValueChange={setPaper}>
            <SelectTrigger
              className="w-full sm:w-[300px]"
              aria-label={`Exam paper: ${selectedPaper ? selectedPaper.label : "All papers"}`}
              title="Filter by paper — every subject and level on screen is offered"
            >
              <SelectValue placeholder="Paper" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL_PAPERS}>All papers</SelectItem>
              {paperChoices.map((choice) => (
                <SelectItem key={choice.value} value={choice.value}>
                  {choice.label}
                  {countsByPaper[choice.value] ? ` · ${countsByPaper[choice.value]}` : ""}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        )}
      </div>

      {paperChoices.length === 0 && visible.length > 0 ? (
        <p className="text-xs text-muted-foreground">
          {levelsWithoutPapers.length > 0
            ? `No past papers are on file for ${
                levelsWithoutPapers.length === 1 ? levelsWithoutPapers[0] : "these levels"
              } yet, so these notes can't be filtered by paper.`
            : "No past papers are on file for this view yet, so these notes can't be filtered by paper."}
        </p>
      ) : null}
      {topicFilter && (
        <div className="flex items-center justify-between gap-3 rounded-lg border border-primary/25 bg-primary/5 px-4 py-2.5 text-sm">
          <span>Showing notes for <span className="font-medium">{topicFilterName ?? "this topic"}</span></span>
          <Button size="sm" variant="ghost" onClick={() => setParams({})}>Show all notes</Button>
        </div>
      )}

      {error && (
        <Card className="border-destructive/40">
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <p className="text-sm text-destructive flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</p>
            <Button size="sm" variant="outline" onClick={load} className="gap-1"><RotateCcw className="h-3.5 w-3.5" /> Try again</Button>
          </CardContent>
        </Card>
      )}

      {/* ---------- entries ---------- */}
      {loading ? (
        <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : paperFiltered.length === 0 ? (
        <Card>
          <CardContent className="flex flex-col items-center py-14">
            <FileText className="h-9 w-9 text-muted-foreground/30 mb-3" />
            <p className="text-sm text-muted-foreground">
              {paper !== ALL_PAPERS
                ? `No notes in ${selectedPaper?.label ?? "this paper"} for this view — this level's notes sit on other papers.`
                : "No notes match your search."}
            </p>
          </CardContent>
        </Card>
      ) : (
        <ol className="space-y-3">
          {ordered.map((n, i) => {
            const studied = !!done[n.id];
            const locked = isLockedNote(n.id, openableNotes);
            const prev = ordered[i - 1];
            const newSubject = prev?.subject_id !== n.subject_id || prev?.level !== n.level;
            const newTopic = newSubject || prev?.topic_id !== n.topic_id;
            return (
              <Fragment key={n.id}>
              {newSubject && (
                <li className="pt-4 first:pt-0">
                  <p className="eyebrow">
                    {n.subject_name} · {LEVEL_LABELS[n.level as "OL"] ?? n.level}
                  </p>
                </li>
              )}
              {newTopic && (
                <li>
                  <h2 className="font-display text-base font-semibold tracking-tight">{n.topic_name}</h2>
                </li>
              )}
              <li>
                <Card
                  className={`group relative overflow-hidden transition-colors ${studied ? "border-primary/25" : ""}`}
                >
                  {/* gold rail marks the entry as studied */}
                  <span
                    aria-hidden
                    className={`absolute left-0 top-0 h-full w-[2px] transition-opacity ${studied ? "bg-primary opacity-100" : "opacity-0"}`}
                  />
                  <CardContent className="flex flex-wrap items-center gap-4 p-5">
                    <span className="num hidden w-7 shrink-0 font-mono text-xs text-muted-foreground sm:block">
                      {String(i + 1).padStart(2, "0")}
                    </span>

                    {/* Per-account control: hidden when signed out instead of
                        rendering a toggle whose only outcome is "nothing". */}
                    {user && (
                      <button
                        onClick={() => toggle(n.id)}
                        aria-label={studied ? "Mark as not studied" : "Mark as studied"}
                        className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-md transition-transform hover:bg-muted md:h-8 md:w-8"
                      >
                        {studied
                          ? <CheckCircle2 className="h-5 w-5 text-primary" />
                          : <Circle className="h-5 w-5 text-muted-foreground/40" />}
                      </button>
                    )}

                    <div className="min-w-0 flex-1">
                      <p className="font-display text-[15px] font-semibold leading-snug tracking-tight">
                        {n.title}
                      </p>
                      <div className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1">
                        <span className="eyebrow">{n.subject_name}</span>
                        {n.level && (
                          <>
                            <span className="text-muted-foreground/30">·</span>
                            <span className="eyebrow">{LEVEL_LABELS[n.level as "OL"] ?? n.level}</span>
                          </>
                        )}
                        {/* The topic is already the group heading above the entry;
                            repeating it beside a title that is usually the topic
                            name printed the same words twice in one row. */}
                        {n.topic_name !== n.title && (
                          <>
                            <span className="text-muted-foreground/30">·</span>
                            <span className="min-w-0 text-xs text-muted-foreground truncate">{n.topic_name}</span>
                          </>
                        )}
                        {n.material_type === "summary" && (
                          <Badge variant="outline" className="text-[11px] md:text-[10px] capitalize">Summary</Badge>
                        )}
                        {/* Which paper examines this note's topic. Every row carries it
                            on an unfiltered shelf, so "what do I revise for Paper 2?"
                            is answerable without switching the filter on first. */}
                        {showPaperTags && (
                          <span data-paper-tags className="flex flex-wrap items-center gap-1">
                            {(notePapers.get(n.id) ?? []).map((label) => (
                              <Badge key={label} variant="secondary" className="text-[11px] md:text-[10px]">{label}</Badge>
                            ))}
                          </span>
                        )}
                        {/* Locked entries stay listed: the rows a free account
                            cannot open are what the plan is selling. */}
                        {locked && (
                          <Badge variant="outline" className="gap-1 border-dashed text-[11px] md:text-[10px] text-muted-foreground">
                            <Lock className="h-3 w-3" /> Full plan
                          </Badge>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-1.5">
                      {role === "admin" && (
                        <ContentEditor
                          entityType="material"
                          entityId={n.id}
                          initialTitle={n.title}
                          initialContent={n.content ?? null}
                          onSaved={load}
                        />
                      )}
                      {locked ? (
                        <Button size="sm" variant="outline" className="gap-1" asChild>
                          <Link to="/pricing" title="Notes are part of the full plan — unlock the library">
                            <Lock className="h-3.5 w-3.5" /> Unlock
                          </Link>
                        </Button>
                      ) : (
                        // Every library row is an HTML note — the shelf no longer
                        // carries `content`, so its presence cannot decide this.
                        <Button size="sm" variant="secondary" className="gap-1" asChild>
                          <Link to={`/notes/${n.id}`}><Eye className="h-3.5 w-3.5" /> Read</Link>
                        </Button>
                      )}
                      {/* File-backed controls only appear when there is a file. Every
                          material in the library is HTML-only today, so these used to
                          render as 60 dead, unlabelled buttons per page. */}
                      {/* A locked entry offers nothing to open or download: the
                          file is the same note the card is gating. */}
                      {n.file_url && !locked && (
                        <>
                          <Button size="sm" variant="ghost" className="gap-1"
                            onClick={async () => {
                              try {
                                await openProtectedFile("study-materials", n.file_url!);
                              } catch (e) {
                                toast.error(e?.message ?? "Could not open this file");
                              }
                            }}>
                            <ExternalLink className="h-3.5 w-3.5" /> Open
                          </Button>
                          <Button size="sm" variant="ghost"
                            aria-label={`Download ${n.title}`}
                            title={`Download ${n.title}`}
                            onClick={() => downloadNote(n).catch((e) => toast.error(e?.message ?? "Could not download this file"))}>
                            <Download className="h-3.5 w-3.5" />
                          </Button>
                        </>
                      )}
                    </div>
                  </CardContent>
                </Card>
              </li>
              </Fragment>
            );
          })}
        </ol>
      )}

      <p className="text-xs text-muted-foreground">
        Looking for a specific lesson? Open it from <Link to="/lessons" className="text-primary underline">Lessons</Link> to view its notes.
      </p>
    </div>
  );
}
