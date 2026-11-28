// Past-paper archive grouped by year.
//
// Reading a past paper costs nothing: the archive is open to everyone and every
// card links out to the board's own page for that qualification. We do not host,
// mirror or distribute board question papers — that is a copyright decision, not
// a paywall — so there is deliberately no view or download button for the paper
// itself.
//
// The mark scheme is the one board file we do serve, and it is free: a card whose
// `has_mark_scheme` is true carries a "Mark scheme" button that streams the
// stored PDF through `serve-material` (unwatermarked, unmodified, audit-logged).
// No plan check. What is paid is the AI marker ("Submit for marking").
//
// Nothing here filters by the student's picked subjects. The archive is a
// catalogue, not a personal dashboard: anonymous, free, student, teacher, parent
// and admin visitors all see every row. Each card also links to the paper's own
// permanent page (`/past-papers/:id`) so individual papers can be found and
// shared without hunting through the filters.
import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { useQuery, useQueryClient } from "@tanstack/react-query";
import { PaperPractice, type PracticePaper } from "@/components/PaperPractice";
import { SEOHead } from "@/components/SEOHead";
import { Link } from "react-router-dom";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import {
  archiveBoard,
  archivePaperGroup,
  boardPaperAccess,
  paperAccessNote,
  paperLinkLabel,
  paperSortKey,
  EXACT_PAPER_LABEL,
  paperDestination,
  sessionOptionsFor,
  filterArchivePapers,
} from "@/lib/pastPaperFiles";
import { levelLabel } from "@/lib/levels";
import {
  SCHEME_ABSENT_BADGE,
  SCHEME_ABSENT_NOTE,
  SCHEME_OPEN_LABEL,
  SCHEME_OPEN_TITLE,
  schemeButtonTitle,
  schemePresence,
} from "@/lib/markSchemeState";
import { openProtectedFile } from "@/lib/contentFiles";
import { useToast } from "@/hooks/useToast";
import { filterPapersBySearch } from "@/lib/pastPaperSearch";
import { relatedTopicPapers } from "@/lib/topicPapers";
import { ialPaperUnitForTopic } from "@/lib/ialPaperUnits";
import { Highlight } from "@/components/Highlight";
import { AlertCircle, Loader2, FileText, Search, ExternalLink, Clock, Trophy, Wand2 } from "lucide-react";
import { SolvedPaperMarker } from "@/components/SolvedPaperMarker";
import { MarkPaperDialog, type MarkablePaper } from "@/components/MarkPaperDialog";
import { QueryError } from "@/components/QueryError";
import { loadFailureMessage } from "@/lib/net";

interface PastPaper {
  id: string;
  year: number;
  session: string | null;
  paper_number: string | null;
  title: string;
  topic_id: string | null;
  paper_url: string | null;
  /** Google Drive file for this paper, when one is linked. */
  drive_file_id: string | null;
  /** Same-origin copy in the site's /papers/ folder, when one is staged. */
  hosted_paper_key: string | null;
  /** Board's own URL for this exact paper, when it publishes one. */
  official_paper_url: string | null;
  mark_scheme_url: string | null;
  has_mark_scheme: boolean;
  topic_name: string | null;
  subject_slug: string | null;
  level: "OL" | "AS" | "A2" | "IGCSE" | null;
}

/**
 * `past_papers.level` has four codes but three names: "OL" (0580/0610/0620/0625/
 * 0478) and "IGCSE" (the two English subjects) both read "IGCSE".
 *
 * One option per *code* therefore put the same word in the picker twice, and
 * each of those options hid the other code's papers. A filter choice names the
 * qualification and covers every code that goes by that name.
 */
interface ArchiveLevelFilter {
  label: string;
  codes: string[] | null;
}

const LEVEL_FILTERS: ArchiveLevelFilter[] = [
  { label: "All levels", codes: null },
  { label: "IGCSE", codes: ["OL", "IGCSE"] },
  { label: "AS Level", codes: ["AS"] },
  { label: "A2 Level", codes: ["A2"] },
];

/**
 * A `?level=` value as a filter label. Accepts a code — older links, and the
 * topic pages, which pass the stored code — as well as a label, so an English
 * topic's `?level=IGCSE` link keeps its level instead of silently widening to
 * every level.
 */
function levelFilterFromParam(raw: string | null): string {
  const value = (raw ?? "").trim();
  if (!value) return "All levels";
  const upper = value.toUpperCase();
  const byCode = LEVEL_FILTERS.find((f) => f.codes?.includes(upper));
  if (byCode) return byCode.label;
  const byLabel = LEVEL_FILTERS.find((f) => f.label.toLowerCase() === value.toLowerCase());
  return byLabel?.label ?? "All levels";
}

/**
 * One page of the archive, selected with its topic so the card can name it —
 * and typed from the select itself, so the embed's shape cannot drift from the
 * interface above.
 */
const archivePapersPage = (from: number) =>
  supabase
    .from("past_papers")
    // `paper_url` is not granted to an anonymous caller (`20261103130000`) and is
    // not needed: `official_paper_url` is the public per-paper link. `mark_scheme_url` is
    // granted to a signed-in reader and is what the "Mark scheme" button opens;
    // `has_mark_scheme` stays the table's own yes/no about it.
    .select("id, title, year, session, paper_number, topic_id, subject_slug, level, source_url, has_mark_scheme, mark_scheme_url, drive_file_id, hosted_paper_key, official_paper_url, topics(name, subject_levels(level, subjects(name, slug)))")
    // Quarantined rows name a paper or board their level does not serve; see
    // `20261128120000_quarantine_misfiled_papers.sql`.
    .is("quarantined_at", null)
    .order("year", { ascending: false })
    .order("id")
    .range(from, from + 999);

type ArchivePaper = NonNullable<Awaited<ReturnType<typeof archivePapersPage>>["data"]>[number];

// `paper_number` rows already read "Paper 1 (12)" — prefixing another "Paper"
// rendered "Paper Paper 1 (12)".
// Cambridge rows store "Paper 2 (22)" and Edexcel IAL rows "Unit 3 (WBI13/01)", so
// the prefix is only added when the value carries neither word.
const paperLabel = (n: string | null) => (!n ? "—" : /^(paper|unit)\b/i.test(n) ? n : `Paper ${n}`);

// Rendering the whole archive at once put 1,600+ cards in the first paint. The
// data is still complete (filters and search see every row); only the rendered
// list is capped until the reader asks for more.
const INITIAL_VISIBLE = 60;

export default function PastPapers() {
  const { user } = useAuth();
  const qc = useQueryClient();
  const { toast } = useToast();
  const { data: subjectLevels } = useQuery({
    queryKey: ["archive_subject_levels"],
    queryFn: async () => {
      const { data, error } = await supabase
        .from("subject_levels")
        .select("id, level, subjects(name, slug)")
        .eq("is_active", true);
      if (error) throw error;
      return data ?? [];
    },
  });
  // The archive can be entered from a topic page (`?subject=…&topic=…`) or from
  // the ⌘K palette, which is what makes "past papers for this topic" a single
  // hop instead of a hunt through the filters. The query is the initial state,
  // and the effect below re-reads it: React Router keeps this component mounted
  // when only the query changes, so without it a jump from one topic's papers to
  // another's left the previous topic's filters — and its papers — on screen.
  const [params] = useSearchParams();
  const [search, setSearch] = useState("");
  const [yearFilter, setYearFilter] = useState(params.get("year") ?? "all");
  const [subjectFilter, setSubjectFilter] = useState(params.get("subject") ?? "all");
  const [topicFilter, setTopicFilter] = useState(params.get("topic") ?? "all");
  const [levelFilter, setLevelFilter] = useState(() => levelFilterFromParam(params.get("level")));
  const [boardFilter, setBoardFilter] = useState("all");
  const [paperFilter, setPaperFilter] = useState("all");
  const [sessionFilter, setSessionFilter] = useState("all");
  // A new set of query params is a new request from the student (topic → papers,
  // palette → papers), so the selects take their values from the URL whenever
  // it changes. Choosing a filter by hand never rewrites the URL, so this cannot
  // undo a manual choice.
  useEffect(() => {
    setYearFilter(params.get("year") ?? "all");
    setSubjectFilter(params.get("subject") ?? "all");
    setTopicFilter(params.get("topic") ?? "all");
    setLevelFilter(levelFilterFromParam(params.get("level")));
  }, [params]);

  const [practicePaper, setPracticePaper] = useState<PracticePaper | null>(null);
  const [visibleCount, setVisibleCount] = useState(INITIAL_VISIBLE);
  // The paper whose row the student tapped “Submit for marking” on — the
  // marking is scoped to that paper's own mark scheme.
  const [markPaper, setMarkPaper] = useState<MarkablePaper | null>(null);

  const { data: topics, error: topicsError } = useQuery({
    queryKey: ["topics"],
    queryFn: async () => {
      // Throw so React Query surfaces the failure; ignoring `error` here meant
      // a broken request looked exactly like "no topics exist".
      const { data, error } = await supabase
        .from("topics")
        .select("id, name, slug, subject_level_id")
        .order("sort_order");
      if (error) throw error;
      return data ?? [];
    },
  });

  const { data: papers, isLoading, error: papersError, refetch: refetchPapers } = useQuery({
    queryKey: ["past_papers"],
    queryFn: async () => {
      // Paged, because PostgREST answers at most `max_rows` rows per request
      // (1000 on this project) no matter what the client asks for. The archive
      // is past that figure, so one request silently dropped its tail — and a
      // topic whose only papers sat in that tail looked unfiled. `order("id")`
      // after the year keeps page boundaries stable.
      const rows: ArchivePaper[] = [];
      for (let from = 0; ; from += 1000) {
        const { data, error } = await archivePapersPage(from);
        if (error) throw error;
        rows.push(...(data ?? []));
        if ((data ?? []).length < 1000) break;
      }
      return rows;
    },
  });

  // Saved sittings for this student, so each card can surface a best score.
  const { data: attempts } = useQuery({
    queryKey: ["past_paper_attempts", user?.id],
    enabled: !!user,
    queryFn: async () => {
      const { data, error } = await supabase
        .from("past_paper_attempts")
        .select("id, paper_id, percentage, created_at")
        .eq("user_id", user!.id)
        .order("created_at", { ascending: false });
      if (error) throw error;
      return data ?? [];
    },
  });

  // Best score + number of sittings per paper (rows arrive newest-first, so the
  // first percentage seen for a paper is its most recent).
  const attemptsByPaper = useMemo(() => {
    const m = new Map<string, { best: number; count: number }>();
    for (const a of attempts ?? []) {
      if (!a.paper_id || a.percentage == null) continue;
      const cur = m.get(a.paper_id);
      if (!cur) m.set(a.paper_id, { best: a.percentage, count: 1 });
      else m.set(a.paper_id, { best: Math.max(cur.best, a.percentage), count: cur.count + 1 });
    }
    return m;
  }, [attempts]);

  // Topic-linked rows use topic ownership; metadata-only rows use their
  // persisted subject_slug + level. The latter matters for archive papers that
  // are correctly classified but intentionally not assigned to a single topic.
  const topicToSl = useMemo(() => {
    const m = new Map<string, string>();
    (topics ?? []).forEach((t) => { if (t.subject_level_id) m.set(t.id, t.subject_level_id); });
    return m;
  }, [topics]);

  // The topic's own qualification and level, so an OxfordAQA IAL topic can be
  // resolved to the unit paper that examines it — the same mapping the topic
  // page uses (`@/lib/ialPaperUnits`).
  const subjectLevelMeta = useMemo(() => {
    const m = new Map<string, { slug: string | null; level: string | null }>();
    (subjectLevels ?? []).forEach((row) => {
      m.set(row.id, { slug: row.subjects?.slug ?? null, level: row.level ?? null });
    });
    return m;
  }, [subjectLevels]);

  const unitPaperByTopic = useMemo(() => {
    const m = new Map<string, string>();
    (topics ?? []).forEach((t) => {
      const level = subjectLevelMeta.get(t.subject_level_id);
      const unit = ialPaperUnitForTopic(level?.slug, level?.level, t.slug);
      if (unit) m.set(t.id, unit.paperNumber);
    });
    return m;
  }, [topics, subjectLevelMeta]);

  // The whole archive, for every visitor. Reading past papers is not a paid
  // feature and not a subject-picker feature; the filters below are a way to
  // narrow the catalogue, not a gate on what may be shown.
  const scopedPapers = useMemo(() => papers ?? [], [papers]);

  // Subject names come from the subject_levels query rather than being
  // title-cased from the slug, so "english-first-language-cambridge" reads as the
  // name the console uses.
  const subjectNameBySlug = useMemo(() => {
    const m = new Map<string, string>();
    (subjectLevels ?? []).forEach((row) => {
      const slug = row.subjects?.slug?.toLowerCase();
      const name = row.subjects?.name;
      if (slug && name) m.set(slug, name);
    });
    return m;
  }, [subjectLevels]);

  const subjectOptions = useMemo(() => {
    const set = new Set<string>();
    (scopedPapers ?? []).forEach((p) => { if (p.subject_slug) set.add(p.subject_slug.toLowerCase()); });
    return [...set]
      .map((slug) => ({ slug, name: subjectNameBySlug.get(slug) ?? slug }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [scopedPapers, subjectNameBySlug]);

  // A topic is a real choice when its own row is filed under it, or — for a
  // unit-mapped qualification — its unit paper has rows. The exact-tag test
  // alone hid every topic whose unit was filed under a neighbouring topic, even
  // though its topic page lists that unit's papers.
  const levelPaperKeys = useMemo(() => {
    const set = new Set<string>();
    (scopedPapers ?? []).forEach((p) => {
      if (!p.topic_id || !p.paper_number) return;
      const sl = topicToSl.get(p.topic_id);
      if (sl) set.add(`${sl}::${p.paper_number}`);
    });
    return set;
  }, [scopedPapers, topicToSl]);

  // Only topics that actually hold papers, so the picker is a short list of real
  // choices rather than every topic in the catalogue.
  const topicOptions = useMemo(() => {
    const withPapers = new Set<string>();
    (scopedPapers ?? []).forEach((p) => { if (p.topic_id) withPapers.add(p.topic_id); });
    const slugByLevel = new Map<string, string>();
    const codeByLevel = new Map<string, string>();
    (subjectLevels ?? []).forEach((row) => {
      const slug = row.subjects?.slug?.toLowerCase();
      if (slug) slugByLevel.set(row.id, slug);
      codeByLevel.set(row.id, row.level);
    });
    // The level filter runs *after* this slice, so a topic from another level
    // could match the topic filter and then be filtered away — an empty list
    // with no banner to explain it. Offer only the levels that filter covers.
    const levelCodes = LEVEL_FILTERS.find((f) => f.label === levelFilter)?.codes ?? null;
    const list = (topics ?? [])
      .filter((t) => {
        if (withPapers.has(t.id)) return true;
        const unit = unitPaperByTopic.get(t.id);
        return !!unit && !!t.subject_level_id && levelPaperKeys.has(`${t.subject_level_id}::${unit}`);
      })
      .filter((t) => subjectFilter === "all" || slugByLevel.get(t.subject_level_id) === subjectFilter)
      .filter((t) => {
        const code = codeByLevel.get(t.subject_level_id);
        return !!code && (levelCodes === null || levelCodes.includes(code));
      })
      .map((t) => ({ id: t.id, name: t.name, code: codeByLevel.get(t.subject_level_id) ?? "" }));
    // Maths AS and A2 both teach "Trigonometry", "Integration" and five more, so
    // a bare name would appear twice and one of the two would silently hide the
    // other's papers. Label the repeats with their level.
    const repeats = new Map<string, number>();
    list.forEach((t) => repeats.set(t.name, (repeats.get(t.name) ?? 0) + 1));
    return list
      .map((t) => ({
        id: t.id,
        name: (repeats.get(t.name) ?? 0) > 1 ? `${t.name} (${levelLabel(t.code)})` : t.name,
      }))
      .sort((a, b) => a.name.localeCompare(b.name));
  }, [scopedPapers, topics, subjectLevels, subjectFilter, levelFilter, unitPaperByTopic, levelPaperKeys]);

  // Board and paper options come from the whole archive, so a student can reach
  // every board and paper on offer. Sessions are the exception — see
  // `sessionOptions` below, which lists only the sittings the scope contains.
  const boardOptions = useMemo(() => {
    const set = new Set<string>();
    (scopedPapers ?? []).forEach((p) => set.add(archiveBoard(p)));
    return [...set].sort((a, b) => a.localeCompare(b));
  }, [scopedPapers]);

  const paperOptions = useMemo(() => {
    const set = new Set<string>();
    (scopedPapers ?? []).forEach((p) => set.add(archivePaperGroup(p)));
    return [...set].sort((a, b) => paperSortKey(a).localeCompare(paperSortKey(b)));
  }, [scopedPapers]);

  // Every filter — search included — runs BEFORE the free-preview slice. It used
  // to be applied to `visiblePapers` (the slice), so a free student searching
  // for an older paper or a specimen only ever searched the first
  // `FREE_PREVIEW_LIMIT` rows and concluded the paper did not exist.
  // Subject and topic first: they are the student's own words ("Physics", "Forces
  // and Motion"), so everything downstream — board, paper, session and the year
  // chips — reflects the slice they asked for instead of the whole archive.
  const topicScoped = useMemo(() => {
    const base = (scopedPapers ?? []).filter(
      (p) => subjectFilter === "all" || (p.subject_slug ?? "").toLowerCase() === subjectFilter,
    );
    if (topicFilter === "all") return base;
    const selected = (topics ?? []).find((t) => t.id === topicFilter);
    if (!selected) return [];
    // Match the topic page rather than the archive's old row tags: take the
    // topic's own rows and every row in its qualification's unit paper (IAL),
    // then let the shared helper decide. For subjects without a unit map it
    // expands to the paper groups the topic is filed under, exactly as the
    // topic page does.
    const own = base.filter((p) => p.topic_id === topicFilter);
    const level = base.filter(
      (p) => p.topic_id && topicToSl.get(p.topic_id) === selected.subject_level_id,
    );
    return relatedTopicPapers(topicFilter, own, level, unitPaperByTopic.get(topicFilter) ?? null).papers;
  }, [scopedPapers, subjectFilter, topicFilter, topics, topicToSl, unitPaperByTopic]);

  // Most archive rows are filed by subject and level but carry no topic, so a
  // topic link from a topic page could land on an empty archive. Widening to the
  // subject keeps the student on the right shelf, and the banner below says why
  // the list is wider than the link they followed.
  const topicUnfiled =
    topicFilter !== "all" && (scopedPapers ?? []).length > 0 && topicScoped.length === 0;
  const subjectScoped = useMemo(
    () => (topicUnfiled
      ? (scopedPapers ?? []).filter(
          (p) => subjectFilter === "all" || (p.subject_slug ?? "").toLowerCase() === subjectFilter,
        )
      : topicScoped),
    [topicUnfiled, scopedPapers, subjectFilter, topicScoped],
  );

  // The level filter runs on the *codes* a label covers, before the shared
  // archive predicate: that predicate compares one raw code, which is why
  // "IGCSE" used to reach only the OL papers.
  const levelScoped = useMemo(() => {
    const codes = LEVEL_FILTERS.find((f) => f.label === levelFilter)?.codes;
    if (!codes) return subjectScoped;
    return subjectScoped.filter((p) => codes.includes(String(p.level ?? "").toUpperCase()));
  }, [subjectScoped, levelFilter]);

  // Sessions the papers in scope actually have. Seeding this with the whole board
  // calendar put `January` — an OxfordAQA series — in front of Cambridge and
  // IGCSE students, where selecting it could only empty the list. `Specimen`
  // still appears wherever the scope holds a specimen paper, because it is a
  // value on the rows like any other.
  const sessionOptions = useMemo(() => sessionOptionsFor(levelScoped), [levelScoped]);

  const matchedPapers = useMemo(() => {
    const base = filterArchivePapers(levelScoped, {
      board: boardFilter,
      paper: paperFilter,
      session: sessionFilter,
    });
    // Free text is tokenised (`pastPaperSearch`): every space-separated word must
    // match somewhere in the row, so "2024 chem" finds the 2024 Chemistry papers
    // the old whole-phrase test could never reach. Topic, subject and level come
    // from the embed — they were never in the old haystack.
    return filterPapersBySearch(
      base.map((p) => ({
        ...p,
        extras: [
          p.topics?.name,
          p.topics?.subject_levels?.subjects?.name,
          levelLabel(p.topics?.subject_levels?.level ?? p.level),
        ],
      })),
      search,
    );
  }, [levelScoped, search, boardFilter, paperFilter, sessionFilter]);

  // Year chips reflect the papers that survive the other filters, so switching
  // board or session never offers a year that would come up empty.
  const years = [...new Set(matchedPapers.map((p) => p.year))].sort((a, b) => b - a);
  const yearScoped = yearFilter === "all" ? matchedPapers : matchedPapers.filter((p) => p.year === Number(yearFilter));
  // Reading papers is free, so every row that survives the filters counts and
  // can be reached. The initial DOM is deliberately smaller than the result
  // set: mounting 1,600 cards before the first paper is readable is the cost we
  // are avoiding, not a content limit.
  const filteredPapers = yearScoped;
  const visiblePapers = filteredPapers.slice(0, visibleCount);
  const remainingPapers = filteredPapers.length - visiblePapers.length;

  // A new search or filter is a new question, so start its answer at the top.
  useEffect(() => {
    setVisibleCount(INITIAL_VISIBLE);
  }, [search, yearFilter, subjectFilter, topicFilter, levelFilter, boardFilter, paperFilter, sessionFilter]);

  // A chosen session that the scope no longer has (switching from an OxfordAQA
  // subject to a Cambridge one) would keep filtering the archive down to nothing
  // while the option itself has gone from the list, so drop back to all.
  useEffect(() => {
    if (sessionFilter !== "all" && !sessionOptions.includes(sessionFilter)) setSessionFilter("all");
  }, [sessionFilter, sessionOptions]);

  return (
    <div className="space-y-8">
      <SEOHead path="/past-papers" />
      <div>
        <h1 className="text-3xl font-bold flex items-center gap-2">
          <FileText className="h-7 w-7 text-primary" /> Past Papers
        </h1>
        <p className="text-muted-foreground text-sm">
          Read past exam papers and mark schemes on the board's own site. Solve one on paper and mark it with the{" "}
          <Link to="/ai-marker" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">AI Marker</Link>.
        </p>
      </div>

      {/* A failed load says so, with a retry, instead of showing a year list. */}
      {(papersError || topicsError) && (
        <QueryError
          message={loadFailureMessage("past papers", papersError ?? topicsError)}
          onRetry={() => refetchPapers()}
        />
      )}


      {/* Filters */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex flex-col gap-4">
            <div className="relative">
              {/* The icon used to sit as a block above the field; every other
                  search box in the app nests it inside on the left. */}
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                className="pl-9"
                aria-label="Search past papers"
                placeholder="Search papers... (e.g. 2024, Paper 1, Chem, Specimen)"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>
            <div className="flex flex-wrap gap-2">
              <Select
                value={subjectFilter}
                onValueChange={(value) => {
                  setSubjectFilter(value);
                  // A topic from another subject can never survive this slice, so
                  // keeping it would silently empty the page.
                  setTopicFilter("all");
                }}
              >
                <SelectTrigger className="w-[200px]" aria-label="Filter by subject">
                  <SelectValue placeholder="Subject" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All subjects</SelectItem>
                  {subjectOptions.map((s) => (
                    <SelectItem key={s.slug} value={s.slug}>{s.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={topicFilter} onValueChange={setTopicFilter}>
                <SelectTrigger className="w-[220px]" aria-label="Filter by topic">
                  <SelectValue placeholder="Topic" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All topics</SelectItem>
                  {topicOptions.map((t) => (
                    <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={levelFilter} onValueChange={setLevelFilter}>
                <SelectTrigger className="w-[170px]" aria-label="Filter by level">
                  <SelectValue placeholder="Level" />
                </SelectTrigger>
                <SelectContent>
                  {LEVEL_FILTERS.map((f) => (
                    <SelectItem key={f.label} value={f.label}>{f.label}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={boardFilter} onValueChange={setBoardFilter}>
                <SelectTrigger className="w-[200px]" aria-label="Filter by exam board">
                  <SelectValue placeholder="Board" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All boards</SelectItem>
                  {boardOptions.map((b) => (
                    <SelectItem key={b} value={b}>{b}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={paperFilter} onValueChange={setPaperFilter}>
                <SelectTrigger className="w-[200px]" aria-label="Filter by paper">
                  <SelectValue placeholder="Paper" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All papers</SelectItem>
                  {paperOptions.map((p) => (
                    <SelectItem key={p} value={p}>{p}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Select value={sessionFilter} onValueChange={setSessionFilter}>
                <SelectTrigger className="w-[160px]" aria-label="Filter by session">
                  <SelectValue placeholder="Session" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All sessions</SelectItem>
                  {sessionOptions.map((s) => (
                    <SelectItem key={s} value={s}>{s}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
            {topicUnfiled && (
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border border-primary/25 bg-primary/5 px-4 py-2.5 text-sm">
                <span>
                  No papers are filed under{" "}
                  <span className="font-medium">
                    {(topics ?? []).find((t) => t.id === topicFilter)?.name ?? "this topic"}
                  </span>{" "}
                  yet — showing every paper for this subject instead.
                </span>
                <Button size="sm" variant="ghost" onClick={() => setTopicFilter("all")}>
                  Clear topic
                </Button>
              </div>
            )}
            <div className="flex flex-wrap gap-2">
              {/* Year chips come from the papers actually in scope. They used to
                  be hard-coded to 2024/2023, which offered two years that did
                  not match the newest papers (2025) and hid the real ones. */}
              <Button variant="outline" onClick={() => setYearFilter("all")} className={yearFilter === "all" ? "bg-primary text-primary-foreground" : ""}>
                All years
              </Button>
              {years.map((y) => (
                <Button
                  key={y}
                  variant="outline"
                  onClick={() => setYearFilter(String(y))}
                  className={yearFilter === String(y) ? "bg-primary text-primary-foreground" : ""}
                >
                  {y}
                </Button>
              ))}
            </div>
          </div>
        </CardContent>
      </Card>

      {/* What the search is currently doing, so a narrow result set reads as a
          match count rather than as a broken archive. */}
      {search.trim() !== "" && !isLoading && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          <span className="text-muted-foreground">
            {filteredPapers.length} paper{filteredPapers.length === 1 ? "" : "s"} match{" "}
            <span className="font-medium text-foreground">“{search.trim()}”</span>
          </span>
          <Button size="sm" variant="ghost" onClick={() => setSearch("")}>
            Clear search
          </Button>
        </div>
      )}

      {/* Paper grid */}
      {isLoading ? (
        <Card>
          <CardContent className="py-12 text-center">
            <Loader2 className="h-8 w-8 animate-spin mx-auto text-primary" />
            <p className="text-sm text-muted-foreground mt-2">Loading past papers…</p>
          </CardContent>
        </Card>
      ) : filteredPapers.length === 0 ? (
        <Card>
          <CardContent className="py-12 text-center">
            <p className="text-sm text-muted-foreground">No past papers match your search.</p>
          </CardContent>
        </Card>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {visiblePapers.map((p) => {
              // The board's own file for this paper when it publishes one, and
              // its qualification page otherwise.
              const destination = paperDestination(p);
              const exact = destination?.exact === true;
              const drive = destination?.drive === true;
              const hosted = destination?.hosted === true;
              const boardName = archiveBoard(p);
              // What the destination really offers: a paper, a sign-in, or a
              // schools-only release. The card used to promise a download for all
              // three, and only Cambridge keeps that promise.
              const access = boardPaperAccess(p);
              const accessNote = paperAccessNote(access);
              const schemePath = p.mark_scheme_url;

              // A mark scheme is free reading, so this is a plain open, not an
              // upgrade prompt. The server does the entitlement (any signed-in
              // account) and the audit row.
              const openScheme = async () => {
                if (!schemePath) return;
                try {
                  await openProtectedFile("past-papers", schemePath);
                } catch (error) {
                  toast({
                    title: "Could not open the mark scheme",
                    description: error instanceof Error ? error.message : "Please try again.",
                    variant: "destructive",
                  });
                }
              };
              return (
              <Card key={p.id} className="hover:shadow-md transition-shadow group">
                <CardHeader className="pb-2">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <CardTitle className="text-base group-hover:text-primary transition-colors">
                      <Link
                        to={`/past-papers/${p.id}`}
                        className="hover:underline focus-visible:underline"
                        title={`Open the page for ${p.title}`}
                      >
                        <Highlight text={p.title} query={search} />
                      </Link>
                    </CardTitle>
                  </div>
                  {/* CardDescription renders a <p>, and the level Badge renders a
                      <div> — invalid nesting, which React warns about. */}
                  <div className="text-sm text-muted-foreground space-y-1">
                    <div className="flex items-center gap-1.5">
                      {p.topics?.subject_levels?.level && (
                        <Badge variant="outline" className="text-[11px] md:text-[10px] uppercase tracking-[0.08em]">
                          {levelLabel(p.topics?.subject_levels?.level)}
                        </Badge>
                      )}
                      {schemePresence(p.has_mark_scheme) === "absent" && (
                        <Badge
                          variant="outline"
                          className="gap-1 border-amber-500/40 text-[11px] md:text-[10px] text-amber-700 dark:text-amber-400"
                          title={SCHEME_ABSENT_NOTE}
                        >
                          <AlertCircle className="h-3 w-3" aria-hidden="true" />
                          {SCHEME_ABSENT_BADGE}
                        </Badge>
                      )}
                      <span>
                        {p.session ? `${p.session} · ` : ""}
                        <Highlight text={`Year ${p.year}`} query={search} />
                        {/* `topic_name` is not a column on past_papers — the topic
                            arrives as the nested `topics` embed. */}
                        {p.topics?.name && (
                          <span className="text-xs text-muted-foreground">
                            {" · "}
                            <Highlight text={p.topics.name} query={search} />
                          </span>
                        )}
                      </span>
                    </div>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">
                    {paperLabel(p.paper_number)} ·{" "}
                    {drive
                      ? "Full paper on Google Drive"
                      : hosted
                        ? "Full paper hosted on Clutch Marks"
                        : exact
                        ? `Full paper on the ${boardName} site`
                        : accessNote ?? `Free to read on the ${boardName} site`}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex flex-wrap items-center gap-2">
                      {destination && (
                        <Button asChild size="sm" className="gap-1.5">
                          <a
                            href={destination.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            title={
                              drive
                                ? `Open ${p.title} on Google Drive`
                                : hosted
                                  ? `Open ${p.title}, hosted on Clutch Marks`
                                  : exact
                                  ? `Open ${p.title} on ${boardName}'s own site`
                                  : `Open ${p.title} on the board's own site`
                            }
                          >
                            {exact ? EXACT_PAPER_LABEL : paperLinkLabel(access)}{" "}
                            <ExternalLink className="h-3.5 w-3.5" />
                          </a>
                        </Button>
                      )}
                      {p.has_mark_scheme && schemePath && (
                        <Button
                          size="sm"
                          variant="outline"
                          className="gap-1.5"
                          title={SCHEME_OPEN_TITLE}
                          onClick={openScheme}
                        >
                          <FileText className="h-3.5 w-3.5" /> {SCHEME_OPEN_LABEL}
                        </Button>
                      )}
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5"
                        onClick={() => setPracticePaper({
                          id: p.id,
                          title: p.title,
                          session: p.session ?? null,
                          year: p.year,
                          paper_number: p.paper_number ?? null,
                        })}
                      >
                        <Clock className="h-3.5 w-3.5" /> Practise
                      </Button>
                      <Button
                        size="sm"
                        variant="outline"
                        className="gap-1.5"
                        title={schemeButtonTitle(p.has_mark_scheme)}
                        onClick={() => setMarkPaper(p)}
                      >
                        <Wand2 className="h-3.5 w-3.5" /> Submit for marking
                      </Button>
                    </div>
                    {(() => {
                      const score = attemptsByPaper.get(p.id);
                      if (!score) return null;
                      return (
                        <Badge variant="outline" className="gap-1 text-[11px] md:text-[10px] text-primary">
                          <Trophy className="h-3 w-3" /> Best {score.best}%
                          {score.count > 1 ? ` · ${score.count} sittings` : ""}
                        </Badge>
                      );
                    })()}
                  </div>
                </CardContent>
              </Card>
              );
          })}
          {remainingPapers > 0 && (
            <div className="flex flex-col items-center gap-2 py-2 sm:col-span-2 lg:col-span-3">
              <p className="text-xs text-muted-foreground">
                Showing {visiblePapers.length.toLocaleString()} of {filteredPapers.length.toLocaleString()} papers
              </p>
              <Button
                variant="outline"
                onClick={() => setVisibleCount((count) => count + INITIAL_VISIBLE)}
              >
                Show {Math.min(INITIAL_VISIBLE, remainingPapers)} more papers
              </Button>
            </div>
          )}
        </div>
      )}

      {/* AI marking of an uploaded solved paper. It sits *below* the archive on
          purpose: the full form (and the upgrade card a free account gets
          instead) is ~700px tall, and above the grid it pushed the first paper
          past the fold — the page read as "no past papers here" (measured
          2026-11-16: first card at y=1041 on a 900px viewport). `compact` keeps
          the locked case to one strip. */}
      <div className="max-w-4xl mx-auto">
        <SolvedPaperMarker title="Mark a solved past paper" compact />
      </div>

      {/* Timed, paper-scoped practice. Saving an attempt awards XP server-side
          and refreshes the per-card best score. */}
      <PaperPractice
        paper={practicePaper}
        open={practicePaper !== null}
        onOpenChange={(o) => { if (!o) setPracticePaper(null); }}
        onSaved={() => qc.invalidateQueries({ queryKey: ["past_paper_attempts"] })}
      />

      {/* Submit-for-marking scoped to the tapped paper's own mark scheme. */}
      <MarkPaperDialog
        paper={markPaper}
        open={markPaper !== null}
        onOpenChange={(o) => { if (!o) setMarkPaper(null); }}
      />

    </div>
  );
}
