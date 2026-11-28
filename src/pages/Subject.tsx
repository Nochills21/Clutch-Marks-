// Subject-level hub: materials, questions, exams, question-bank tabs.
import { useEffect, useMemo, useState } from "react";
import { Link, Navigate, useParams, useLocation } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { MathText } from "@/lib/mathText";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SEOHead } from "@/components/SEOHead";
import { BookmarkButton } from "@/components/BookmarkButton";
import { BrandBars } from "@/components/BrandBars";
import { subjectIcon, subjectAccent, LEVEL_LABELS, type SubjectLevelCode } from "@/lib/subjects";
import { levelHead } from "@/lib/levelSeo";
import { canonicalLevelSlug, levelAliasCodes, levelNeedsRedirect, pickLevelRow } from "@/lib/levelSlug";
import { topicNotesPath, topicQuizPath, topicSlugOf } from "@/lib/topicUrls";
import { specPaperPath } from "@/lib/specPaperUrls";
import { usePreviewSlice, PreviewLimit, usePlanAccess } from "@/components/PreviewLimit";
import { openableNoteIds, isLockedNote } from "@/lib/noteAccess";
import { openableLessonIds, isLockedLesson, courseOrder, rankTopics } from "@/lib/lessonAccess";
import { orderTopicNotes } from "@/lib/noteOrder";
import { PreviewBanner } from "@/components/PreviewBanner";
import { TeacherScopeNotice } from "@/components/TeacherScopeNotice";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { SubjectGate } from "@/components/SubjectGate";
import { NotInYourSubjects, useSubjectUnpicked } from "@/components/NotInYourSubjects";
import { StudyLoadError } from "@/components/StudyLoadError";
import { BookOpen, FileText, Brain, Database, ArrowLeft, ArrowRight, Search, Sparkles, Lock } from "lucide-react";
import { loadFailureMessage } from "@/lib/net";
import type { Tables } from "@/integrations/supabase/types";

interface BankQuestion {
  id: string;
  quiz_title: string;
  question_text: string;
  difficulty: string;
  exam_type: string;
  is_ai_generated: boolean;
  topic_id: string | null;
  topic_name: string | null;
  bookmarked: boolean;
  last_correct: boolean | null;
}

const ALL = "all";
const DIFFICULTY_LABELS: Record<string, string> = { all: "Any difficulty", easy: "Easy", medium: "Medium", hard: "Hard" };
const EXAM_TYPE_LABELS: Record<string, string> = { all: "Any exam type", quiz: "Quiz", exam: "Exam", mock: "Mock", ai_bank: "Question bank" };

export default function Subject() {
  const { slug = "", level = "" } = useParams();
  const levelCode = level.toUpperCase() as SubjectLevelCode;
  const location = useLocation();

  // If the URL has a hash (e.g. #questions, #bank), scroll to that tab after
  // the page and tabs render.
  useEffect(() => {
    const hash = location.hash.replace("#", "");
    if (!hash) return;

    const el = document.getElementById(hash);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [location.hash]);

  const [loading, setLoading] = useState(true);
  const [subject, setSubject] = useState<Tables<"subjects"> | null>(null);
  const [subjectLevel, setSubjectLevel] = useState<Tables<"subject_levels"> | null>(null);
  const [topics, setTopics] = useState<Tables<"topics">[]>([]);
  const [lessons, setLessons] = useState<Pick<Tables<"lessons">, "id" | "title" | "topic_id" | "sort_order">[]>([]);
  const [materials, setMaterials] = useState<Pick<Tables<"study_materials">, "id" | "title" | "topic_id" | "material_type" | "file_url" | "created_at">[]>([]);
  const [quizzes, setQuizzes] = useState<Pick<Tables<"quizzes">, "id" | "title" | "topic_id" | "description" | "is_published" | "exam_type" | "is_ai_generated">[]>([]);
  const [questions, setQuestions] = useState<BankQuestion[]>([]);
  // Specification papers (one page each) and how many notes each owns. Paper
  // notes are filtered out of the material list above, so without this card a
  // level whose notes were written per paper shows no way to reach them.
  const [papers, setPapers] = useState<Pick<Tables<"spec_papers">, "id" | "code" | "name" | "scope">[]>([]);
  const [paperNoteCounts, setPaperNoteCounts] = useState<Map<string, number>>(new Map());
  // AI-bank questions get their own query: browse_questions caps pages at 200
  // rows ordered by quiz title, so a client-side filter on the first page can
  // never reach the AI rows on large subjects. _ai_only filters server-side.
  const [aiQuestions, setAiQuestions] = useState<BankQuestion[]>([]);
  // The real reason a load failed. Without it a dropped request fell through to
  // the "isn't available yet" card and the student was told the subject does not
  // exist.
  const [loadError, setLoadError] = useState<string | null>(null);
  const [retryKey, setRetryKey] = useState(0);

  const { loaded: prefsLoaded, isAdmin: isAdminRole, needsSubjectPick } = useMySubjects();
  const unpicked = useSubjectUnpicked(subjectLevel?.id);

  // filters
  const [search, setSearch] = useState("");
  const [topicFilter, setTopicFilter] = useState(ALL);
  const [difficulty, setDifficulty] = useState(ALL);
  const [examType, setExamType] = useState(ALL);

  useEffect(() => {
    let active = true;
    (async () => {
      setLoading(true);
      setLoadError(null);
      setSearch(""); setTopicFilter(ALL); setDifficulty(ALL); setExamType(ALL);
      const { data: subj, error: subjError } = await supabase
        .from("subjects").select("*").eq("slug", slug).maybeSingle();
      if (!active) return;
      if (subjError) { setLoadError(loadFailureMessage("this subject", subjError)); setLoading(false); return; }
      setSubject(subj ?? null);
      if (!subj) { setLoading(false); return; }

      // `igcse` and `ol` are the same qualification on a Cambridge subject, so
      // the lookup asks for both codes and the redirect below picks the
      // canonical address. Before this, /study/chemistry/igcse answered
      // "Level not found" for a page that existed.
      const { data: sl, error: slError } = await supabase
        .from("subject_levels").select("*").eq("subject_id", subj.id).in("level", levelAliasCodes(level));
      if (!active) return;
      if (slError) { setLoadError(loadFailureMessage("this subject", slError)); setLoading(false); return; }
      // Both `OL` and `IGCSE` rows can exist on one subject; prefer the one the
      // address spells instead of whichever row the table returns first.
      const levelRow = pickLevelRow(sl, level);
      setSubjectLevel(levelRow);
      if (!levelRow) { setLoading(false); return; }

      const { data: tp, error: tpError } = await supabase
        .from("topics").select("*").eq("subject_level_id", levelRow.id).order("sort_order");
      if (!active) return;
      if (tpError) { setLoadError(loadFailureMessage("this subject", tpError)); setLoading(false); return; }
      const topicList = tp ?? [];
      setTopics(topicList);
      const ids = topicList.map((t) => t.id);

      if (ids.length) {
        const [ls, ms, qz] = await Promise.all([
          supabase.from("lessons").select("id, title, topic_id, sort_order").in("topic_id", ids).order("sort_order"),
          // Topic notes only: a paper note (`paper_id` set) would show this hub a
          // second note for a topic that already has one. See `Notes.fetchNotes`.
          supabase.from("study_materials").select("id, title, topic_id, material_type, file_url, created_at").in("topic_id", ids).is("paper_id", null),
          supabase.from("quizzes").select("id, title, topic_id, description, is_published, exam_type, is_ai_generated").in("topic_id", ids),
        ]);
        if (!active) return;
        if (ls.error || ms.error || qz.error) {
          setLoadError(loadFailureMessage("this subject", ls.error ?? ms.error ?? qz.error));
          setLoading(false);
          return;
        }
        setLessons(ls.data ?? []);
        setMaterials(ms.data ?? []);
        setQuizzes((qz.data ?? []).filter((q) => q.is_published));
      } else {
        setLessons([]); setMaterials([]); setQuizzes([]);
      }

      // A failure here must not take the hub down: the papers card is an extra
      // route into the same content, not the page's reason to exist.
      const { data: paperRows } = await supabase
        .from("spec_papers")
        .select("id, code, name, scope")
        .eq("subject_level_id", levelRow.id)
        .order("sort_order");
      const paperIds = (paperRows ?? []).map((p) => p.id);
      const counts = new Map<string, number>();
      if (paperIds.length) {
        const { data: paperNoteRows } = await supabase
          .from("study_materials")
          .select("paper_id")
          .in("paper_id", paperIds);
        for (const row of paperNoteRows ?? []) {
          if (row.paper_id) counts.set(row.paper_id, (counts.get(row.paper_id) ?? 0) + 1);
        }
      }
      if (!active) return;
      setPapers(paperRows ?? []);
      setPaperNoteCounts(counts);
      setLoading(false);
    })();
    return () => { active = false; };
  }, [slug, levelCode, retryKey]);

  // questions come through the secure RPC (no answers exposed)
  useEffect(() => {
    if (!subjectLevel) { setQuestions([]); return; }
    let active = true;
    (async () => {
      const { data, error: rpcError } = await supabase.rpc("browse_questions", {
        _topic_id: topicFilter === ALL ? null : topicFilter,
        _subject_level_id: subjectLevel.id,
        _difficulty: difficulty === ALL ? null : difficulty,
        _exam_type: examType === ALL ? null : examType,
        _search: search.trim() || null,
        _limit: 200,
        _offset: 0,
      });
      if (!active) return;
      if (rpcError) { setLoadError(loadFailureMessage("the question bank", rpcError)); return; }
      setQuestions(((data ?? []) as unknown as BankQuestion[]));
      const { data: aiData, error: aiError } = await supabase.rpc("browse_questions", {
        _topic_id: topicFilter === ALL ? null : topicFilter,
        _subject_level_id: subjectLevel.id,
        _difficulty: difficulty === ALL ? null : difficulty,
        _exam_type: examType === ALL ? null : examType,
        _search: search.trim() || null,
        _ai_only: true,
        _limit: 200,
        _offset: 0,
      });
      if (!active) return;
      if (!aiError) setAiQuestions(((aiData ?? []) as unknown as BankQuestion[]));
    })();
    return () => { active = false; };
  }, [subjectLevel, topicFilter, difficulty, examType, search]);

  const topicNameMap = useMemo(() => new Map(topics.map((t) => [t.id, t.name])), [topics]);
  // Prefer the stored slug so links survive a topic rename.
  const topicSlugMap = useMemo(() => new Map(topics.map((t) => [t.id, topicSlugOf(t)])), [topics]);

  const matchesText = (...values: (string | null | undefined)[]) => {
    const q = search.trim().toLowerCase();
    if (!q) return true;
    return values.some((v) => (v ?? "").toLowerCase().includes(q));
  };
  const matchesTopic = (topicId: string | null) => topicFilter === ALL || topicId === topicFilter;

  // The level's topics in course order, so the lesson list reads as a sequence
  // (topic, then lesson).
  // Ranked by the shared helper so the hub and the /lessons index order the same
  // course the same way.
  const topicRank = useMemo(() => rankTopics(topics), [topics]);
  const lessonOrder = useMemo(() => courseOrder(lessons, topicRank), [lessons, topicRank]);

  const visibleLessons = lessonOrder.filter((l) => matchesTopic(l.topic_id) && matchesText(l.title, topicNameMap.get(l.topic_id)));
  // The same reading order the topic page uses: the board's topic order, then
  // summary -> note -> exam technique. Filtering after ordering keeps the list
  // a walk through the specification rather than through the import date.
  const visibleMaterials = orderTopicNotes(materials, topicRank).filter((m) => matchesTopic(m.topic_id) && matchesText(m.title, m.material_type, topicNameMap.get(m.topic_id)));
  const visibleQuizzes = quizzes.filter((q) =>
    matchesTopic(q.topic_id) && matchesText(q.title, q.description) &&
    (examType === ALL || q.exam_type === examType));
  // Notes and lessons stay in the list with a lock on every row, so the plan's
  // contents are visible rather than only counted. Questions and quizzes fold
  // into the upgrade card. The access sets come from the unfiltered lists, so
  // typing in search cannot change them.
  const { hasPaid } = usePlanAccess();
  // A teacher owns one subject outright. Folding that into `hasPaid` would give
  // them the whole estate; scoping it to this level is what keeps the other
  // subjects on the normal upgrade path.
  const teacher = useTeacherScope();
  const fullLevel = hasPaid || isAdminRole || teacher.coversLevel(subjectLevel?.id);
  const openableLessons = useMemo(
    // `isAdminRole` is included because `hasPaid` is only the subscription flag:
    // an admin was shown locks over content they own.
    () => openableLessonIds(lessonOrder, fullLevel, topicRank),
    [lessonOrder, fullLevel, topicRank],
  );
  const openableNotes = useMemo(
    // `materials`, not `visibleMaterials`: entitlement is a property of the
    // level, not of the current search.
    () => openableNoteIds(materials, fullLevel),
    [materials, fullLevel],
  );
  // The plan-aware slices, then this level's own unlock on top: a teacher owns
  // every quiz and question set of their subject; a free reader gets none.
  const planQuizzes = usePreviewSlice(visibleQuizzes);
  const planQuestions = usePreviewSlice(questions);
  const previewQuizzes = fullLevel ? visibleQuizzes : planQuizzes;
  const previewQuestions = fullLevel ? questions : planQuestions;
  const visibleAiQuestions = aiQuestions.filter((q) => q.is_ai_generated);
  const planAiQuestions = usePreviewSlice(visibleAiQuestions);
  const previewAiQuestions = fullLevel ? visibleAiQuestions : planAiQuestions;

  // One page per qualification, not one per spelling. `/study/physics/igcse`
  // resolves the OL row and lands here, so it is replaced with `/ol` instead of
  // rendering the hub at a second address a crawler could index.
  if (subjectLevel && levelNeedsRedirect(subjectLevel.level, level)) {
    return (
      <Navigate
        replace
        to={`/study/${slug}/${canonicalLevelSlug(subjectLevel.level)}${location.search}${location.hash}`}
      />
    );
  }

  if (!isAdminRole && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <div className="h-8 w-8 rounded-full border-primary/30 border animate-spin" />
      </div>
    );
  }
  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SEOHead title={`${subject?.name ?? "Subject"} — Clutch Marks`} description="Lessons, revision materials, exams and a question bank." path={`/study/${slug}/${level}`} />
        <SubjectGate />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-6">
        <Skeleton className="h-28 rounded-2xl" />
        <Skeleton className="h-64 rounded-2xl" />
      </div>
    );
  }

  // Students only see subject-levels they picked; admins see everything. The
  // pick test is shared with the topic and lesson pages (`useSubjectUnpicked`);
  // `subjectLevel` must also resolve, or an unknown level reads as "unpicked".
  if (subjectLevel && unpicked) {
    // The subject exists — it is simply not on this student's list, which is
    // what a shared link to another level looks like. The heading used to read
    // "Subject not found" over a line admitting it was only unpicked, and the
    // only way forward was a detour through the catalogue. Joining it here does
    // what the link promised, and every topic page below this one offers the
    // same action through the same component.
    return (
      <NotInYourSubjects
        subjectLevelId={subjectLevel.id}
        subjectName={subject?.name ?? null}
        level={subjectLevel.level ?? levelCode}
      />
    );
  }

  if (loadError || !subject || !subjectLevel) {
    return (
      <StudyLoadError
        failure={loadError}
        loadTitle="Couldn't load this subject"
        missingTitle="Subject not found"
        missingDetail="This subject or level isn't available yet."
        onRetry={() => setRetryKey((k) => k + 1)}
        backTo="/subjects"
        backLabel="Back to subjects"
      />
    );
  }

  const Icon = subjectIcon(subject.icon);
  const accent = subjectAccent(subject.color);

  const empty = (label: string) => (
    <p className="py-10 text-center text-sm text-muted-foreground">No {label} match your filters.</p>
  );

  const setBookmark = (id: string, next: boolean) =>
    setQuestions((prev) => prev.map((q) => (q.id === id ? { ...q, bookmarked: next } : q)));

  const questionCard = (q: BankQuestion) => (
    <Card key={q.id}>
      <CardContent className="flex items-center justify-between gap-3 p-4">
        <div className="min-w-0">
          <p className="text-sm font-medium line-clamp-2"><MathText text={q.question_text} /></p>
          <div className="flex flex-wrap gap-1.5 mt-2">
            <Badge variant="secondary">{q.topic_name ?? "General"}</Badge>
            <Badge variant="outline" className="capitalize">{q.difficulty}</Badge>
            {q.is_ai_generated && <Badge variant="outline" className="gap-1"><Sparkles className="h-3 w-3" /> Gen</Badge>}
            {q.last_correct === false && <Badge variant="outline" className="text-destructive border-destructive/40">Retry</Badge>}
          </div>
        </div>
        <div className="flex items-center gap-1 shrink-0">
          <BookmarkButton questionId={q.id} bookmarked={q.bookmarked} onChange={(next) => setBookmark(q.id, next)} />
          <Button asChild size="sm">
            <Link to={`/practice?tab=topics&topic=${q.topic_id ?? ""}`}>Practise</Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );

  const topicFilterLabel = topicFilter === ALL
    ? "All topics"
    : topics.find((topic) => topic.id === topicFilter)?.name ?? "All topics";

  return (
    <div className="exam-subject-hub space-y-6">
      {/* Title, description, canonical and JSON-LD come from levelSeo, which is
          also what the build-time prerenderer writes into this URL's static HTML
          — so the crawler's head and the browser's head cannot disagree. */}
      <SEOHead {...levelHead({ subjectSlug: slug, subjectName: subject.name, level })} />

      <div className={`cm-m-band p-6 flex flex-wrap items-center gap-4 ${accent.border}`}>
        <div className={`exam-hub-mark flex h-14 w-14 items-center justify-center rounded-2xl border ${accent.border} ${accent.bg} ${accent.text}`}>
          <Icon className="h-7 w-7" />
        </div>
        <div className="exam-hub-copy flex-1 min-w-[200px]">
          <p className="cm-m-eyebrow eyebrow-bar"><BrandBars />{LEVEL_LABELS[levelCode]} · Subject hub</p>
          <div className="exam-hub-title-row flex items-center gap-2">
            <h1 className="cm-m-title">{subject.name}</h1>
            <Badge variant="secondary">{LEVEL_LABELS[levelCode]}</Badge>
          </div>
          <p className="text-sm text-muted-foreground">
            {subjectLevel.description || subject.description || "Everything you need for this level."}
          </p>
        </div>
        <div className="exam-hub-actions flex gap-2">
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link to={`/practice?level=${subjectLevel.id}&mode=incorrect`}>Practise mistakes</Link>
          </Button>
          <Button asChild variant="outline" size="sm" className="gap-2">
            <Link to="/subjects"><ArrowLeft className="h-4 w-4" /> All subjects</Link>
          </Button>
        </div>
      </div>

      <div className="exam-hub-figures grid gap-3 sm:grid-cols-3">
        {[
          { label: "Topics", value: topics.length, icon: BookOpen },
          { label: "Lessons", value: lessons.length, icon: FileText },
          { label: "Exams & Quizzes", value: quizzes.length, icon: Brain },
        ].map((s) => (
          <Card key={s.label}>
            <CardContent className="flex items-center gap-3 p-4">
              <s.icon className={`h-5 w-5 ${accent.text}`} />
              <div>
                <p className="exam-hub-value text-xl font-bold leading-none">{s.value}</p>
                <p className="exam-hub-label text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {papers.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg flex items-center gap-2">
              <FileText className="h-5 w-5 text-primary" /> Specification papers
            </CardTitle>
            <CardDescription>
              One page per paper, listing the notes written for that paper alone.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-2">
            {papers.map((paper) => {
              const count = paperNoteCounts.get(paper.id) ?? 0;
              return (
                <Link
                  key={paper.id}
                  to={specPaperPath(slug, subjectLevel.level, paper.code)}
                  className="flex items-center justify-between gap-3 rounded-lg border p-3 transition-colors hover:border-primary/40"
                >
                  <div className="min-w-0">
                    <p className="font-medium truncate">{paper.code}</p>
                    <p className="text-xs text-muted-foreground truncate">{paper.name}</p>
                  </div>
                  <span className="flex shrink-0 items-center gap-1 text-xs text-muted-foreground">
                    {count} note{count === 1 ? "" : "s"} <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                </Link>
              );
            })}
          </CardContent>
        </Card>
      )}

      <Card>
        <CardContent className="flex flex-wrap items-center gap-3 p-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input value={search} onChange={(e) => setSearch(e.target.value)} className="pl-9" placeholder="Search this subject…" aria-label="Search this subject" />
          </div>
          <Select value={topicFilter} onValueChange={setTopicFilter}>
            <SelectTrigger className="w-[190px]" aria-label={`Topic: ${topicFilterLabel}`}><SelectValue placeholder="Topic" /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>All topics</SelectItem>
              {topics.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={difficulty} onValueChange={setDifficulty}>
            <SelectTrigger className="w-[150px]" aria-label={`Difficulty: ${DIFFICULTY_LABELS[difficulty] ?? difficulty}`}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Any difficulty</SelectItem>
              <SelectItem value="easy">Easy</SelectItem>
              <SelectItem value="medium">Medium</SelectItem>
              <SelectItem value="hard">Hard</SelectItem>
            </SelectContent>
          </Select>
          <Select value={examType} onValueChange={setExamType}>
            <SelectTrigger className="w-[150px]" aria-label={`Exam type: ${EXAM_TYPE_LABELS[examType] ?? examType}`}><SelectValue /></SelectTrigger>
            <SelectContent>
              <SelectItem value={ALL}>Any exam type</SelectItem>
              <SelectItem value="quiz">Quiz</SelectItem>
              <SelectItem value="exam">Exam</SelectItem>
              <SelectItem value="mock">Mock</SelectItem>
              <SelectItem value="ai_bank">Question bank</SelectItem>
            </SelectContent>
          </Select>
        </CardContent>
      </Card>

      <PreviewBanner />
      {/* A teacher's grant is per subject, so this is the page where "what is
          open" and "what needs a plan" actually differ. */}
      <TeacherScopeNotice viewingSlug={slug} />
      <Tabs defaultValue="materials">
        <TabsList className="flex-wrap h-auto" id="tabs">
          <TabsTrigger value="materials">Material ({visibleLessons.length + visibleMaterials.length})</TabsTrigger>
          <TabsTrigger value="questions">Questions ({questions.length})</TabsTrigger>
          <TabsTrigger value="exams">Exams &amp; Quizzes ({visibleQuizzes.length})</TabsTrigger>
          <TabsTrigger value="bank">Question Bank ({visibleAiQuestions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value="materials" className="space-y-3 pt-4">
          {visibleLessons.length === 0 && visibleMaterials.length === 0 ? empty("material") : (
            <>
              {visibleLessons.map((l) => {
                const ts = topicSlugMap.get(l.topic_id);
                const locked = isLockedLesson(l.id, openableLessons);
                return (
                  <Card key={l.id} className={locked ? "border-dashed bg-muted/20" : undefined}>
                    <CardContent className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className={`font-medium truncate ${locked ? "text-muted-foreground" : ""}`}>{l.title}</p>
                        <p className="text-xs text-muted-foreground">
                          Lesson · {topicNameMap.get(l.topic_id) ?? "General"}
                          {locked && " · full plan"}
                        </p>
                      </div>
                      {/* Locked lessons stay listed for the same reason the
                          locked notes do: the row is the advertisement. */}
                      {locked ? (
                        <Button asChild size="sm" variant="outline" className="gap-1">
                          <Link to="/pricing" title="Lessons are part of the full plan — unlock the course">
                            <Lock className="h-3.5 w-3.5" /> Unlock
                          </Link>
                        </Button>
                      ) : (
                        <Button asChild size="sm" variant="ghost" className="gap-1">
                          {ts ? (
                            <Link to={topicNotesPath(subject!.slug!, subjectLevel!.level.toLowerCase(), ts)}>Open <ArrowRight className="h-3.5 w-3.5" /></Link>
                          ) : (
                            <Link to="/lessons">Open <ArrowRight className="h-3.5 w-3.5" /></Link>
                          )}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
              {visibleMaterials.map((m) => {
                const ts = topicSlugMap.get(m.topic_id);
                const locked = isLockedNote(m.id, openableNotes);
                return (
                  <Card key={m.id} className={locked ? "border-dashed bg-muted/20" : undefined}>
                    <CardContent className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className={`font-medium truncate ${locked ? "text-muted-foreground" : ""}`}>{m.title}</p>
                        <p className="text-xs text-muted-foreground capitalize">
                          {m.material_type} · {topicNameMap.get(m.topic_id) ?? "General"}
                          {locked && " · full plan"}
                        </p>
                      </div>
                      {/* Locked notes stay in the list on purpose: every row
                          advertises what the plan opens. */}
                      {locked ? (
                        <Button asChild size="sm" variant="outline" className="gap-1">
                          <Link to="/pricing" title="Notes are part of the full plan — unlock the library">
                            <Lock className="h-3.5 w-3.5" /> Unlock
                          </Link>
                        </Button>
                      ) : (
                        <Button asChild size="sm" variant="ghost" className="gap-1">
                          {ts ? (
                            <Link to={topicNotesPath(subject!.slug!, subjectLevel!.level.toLowerCase(), ts)}>Open <ArrowRight className="h-3.5 w-3.5" /></Link>
                          ) : (
                            <Link to={m.topic_id ? `/notes?topic=${m.topic_id}` : "/notes"}>Open <ArrowRight className="h-3.5 w-3.5" /></Link>
                          )}
                        </Button>
                      )}
                    </CardContent>
                  </Card>
                );
              })}
            </>
          )}
        </TabsContent>

        <TabsContent value="questions" className="space-y-3 pt-4">
          {previewQuestions.length === 0 ? empty("questions") : (
            <>
              {previewQuestions.map(questionCard)}
              <PreviewLimit hiddenCount={questions.length - previewQuestions.length} what="questions" />
            </>
          )}
        </TabsContent>

        <TabsContent value="exams" className="space-y-3 pt-4">
          {visibleQuizzes.length === 0 ? empty("exams") : (
            <>
              {previewQuizzes.map((q) => {
                const ts = topicSlugMap.get(q.topic_id);
                return (
                  <Card key={q.id}>
                    <CardContent className="flex items-center justify-between gap-3 p-4">
                      <div className="min-w-0">
                        <p className="font-medium truncate">{q.title}</p>
                        <p className="text-xs text-muted-foreground truncate">{q.description || topicNameMap.get(q.topic_id) || "Exam"}</p>
                        <Badge variant="outline" className="mt-1.5 capitalize">{String(q.exam_type).replace("_", " ")}</Badge>
                      </div>
                      <Button asChild size="sm" variant="ghost" className="gap-1">
                        {ts ? (
                          <Link to={topicQuizPath(subject!.slug!, subjectLevel!.level.toLowerCase(), ts)}>Start <ArrowRight className="h-3.5 w-3.5" /></Link>
                        ) : (
                          <Link to="/quizzes">Start <ArrowRight className="h-3.5 w-3.5" /></Link>
                        )}
                      </Button>
                    </CardContent>
                  </Card>
                );
              })}
              <PreviewLimit
                hiddenCount={visibleQuizzes.length - previewQuizzes.length}
                what="exams & quizzes"
              />
            </>
          )}
        </TabsContent>

        <TabsContent value="bank" className="space-y-3 pt-4">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2"><Database className="h-5 w-5 text-primary" /> Question Bank</CardTitle>
              <CardDescription>
                AI-written exam questions for {subject.name} {LEVEL_LABELS[levelCode]} with instant marking and explanations.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-3">
              <Button asChild className="gap-2"><Link to="/practice?tab=topics">Open topic questions <ArrowRight className="h-4 w-4" /></Link></Button>
            </CardContent>
          </Card>
          {previewAiQuestions.length === 0 ? empty("AI questions") : (
            <>
              {previewAiQuestions.map(questionCard)}
              <PreviewLimit hiddenCount={visibleAiQuestions.length - previewAiQuestions.length} what="AI questions" />
            </>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
