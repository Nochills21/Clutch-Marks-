// Progress: one page, two URL-backed tabs — the subject/topic overview and the
// objective-level mastery loop (formerly /mastery, which now redirects here).
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useXP } from "@/hooks/useXP";
import { summariseMarkedScripts, type MarkedScriptRow } from "@/lib/progressCharts";
import {
  activityByLevel,
  buildStudyActivity,
  emptyStudyActivity,
  hasStudyActivity,
  paperAverage,
  type StudyActivity,
} from "@/lib/progressActivity";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Progress } from "@/components/ui/progress";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Skeleton } from "@/components/ui/skeleton";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { SEOHead } from "@/components/SEOHead";
import { MasteryPanel } from "@/components/MasteryPanel";
import { aggregatePracticeByTopic } from "@/lib/progressPractice";
import { SubjectGate } from "@/components/SubjectGate";
import { QuestionTimeTrend } from "@/components/QuestionTimeTrend";
import {
  subjectIcon, subjectAccent, LEVEL_LABELS, LEVEL_FILTER_LABELS, levelLabel, type SubjectLevelCode,
} from "@/lib/subjects";
import {
  BookOpen, Brain, ClipboardList, Sparkles, FileText, Bookmark, AlertCircle,
  ArrowRight, BarChart3, RotateCcw, Activity, TrendingUp, TrendingDown, Minus, GraduationCap,
  ShieldCheck, CalendarCheck, Layers,
} from "lucide-react";

interface Row {
  subject_id: string;
  subject_name: string;
  subject_slug: string;
  subject_icon: string;
  subject_color: string;
  subject_level_id: string;
  level: SubjectLevelCode;
  topics_count: number;
  lessons_total: number;
  lessons_completed: number;
  materials_total: number;
  materials_bookmarked: number;
  quiz_attempts: number;
  quiz_avg_score: number;
  ai_questions_total: number;
  ai_questions_answered: number;
  ai_questions_correct: number;
  bookmarked_questions: number;
  incorrect_questions: number;
}

interface TopicStat {
  id: string;
  name: string;
  attempts: number;
  avgPercent: number;
  mastered: boolean;
  totalQuizzes: number;
  completedLessons: number;
  totalLessons: number;
  practiceIncorrect: number;
  practiceTotal: number;
  bookmarked: number;
  papers: number;
  cards: number;
  notes: number;
}

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

function bandColor(pctVal: number, attempts: number): string {
  if (attempts === 0) return "bg-muted text-muted-foreground";
  if (pctVal >= 80) return "bg-success/90 text-success-foreground";
  if (pctVal >= 60) return "bg-primary/80 text-primary-foreground";
  if (pctVal >= 40) return "bg-warning text-warning-foreground";
  return "bg-destructive/90 text-destructive-foreground";
}

function bandLabel(pctVal: number, attempts: number) {
  if (attempts === 0) return { label: "Untried", icon: Minus };
  if (pctVal >= 80) return { label: "Mastered", icon: TrendingUp };
  if (pctVal >= 60) return { label: "On track", icon: TrendingUp };
  if (pctVal >= 40) return { label: "Practising", icon: Activity };
  return { label: "Needs work", icon: TrendingDown };
}

function ProgressOverview() {
  const { user } = useAuth();
  const { pickedIds, loaded: prefsLoaded, isAdmin, needsSubjectPick } = useMySubjects();
  const { summary: xpSummary } = useXP();
  const [rows, setRows] = useState<Row[]>([]);
  const [topics, setTopics] = useState<TopicStat[]>([]);
  const [marked, setMarked] = useState<MarkedScriptRow[]>([]);
  const [activity, setActivity] = useState<StudyActivity>(() => emptyStudyActivity());
  const [practiceAttempts, setPracticeAttempts] = useState(0);
  const [topicSL, setTopicSL] = useState<Map<string, string>>(new Map());
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [levelFilter, setLevelFilter] = useState<string>("all");
  const [subjectFilter, setSubjectFilter] = useState<string>("all");

  useEffect(() => {
    if (!user) return;
    (async () => {
      setLoading(true);
      setError(null);
      const [
        spRes, topicsRes, quizzesRes, questionsRes, attemptsRes, lessonsRes, progressRes,
        practiceRes, bookmarkRes, markedRes, paperAttemptsRes, cardProgressRes,
        flashcardSetsRes, completedNotesRes, materialsRes,
      ] = await Promise.all([
        supabase.rpc("get_subject_progress"),
        supabase.from("topics").select("id, name, subject_level_id").order("sort_order"),
        supabase.from("quizzes").select("id, topic_id").eq("is_published", true),
        supabase.from("questions").select("id, quiz_id"),
        supabase.from("quiz_attempts").select("quiz_id, score, total_questions").eq("user_id", user.id).not("completed_at", "is", null),
        supabase.from("lessons").select("id, topic_id"),
        supabase.from("lesson_progress").select("lesson_id").eq("user_id", user.id).eq("completed", true),
        supabase.from("practice_attempts").select("question_id, last_correct, attempts_count").eq("user_id", user.id),
        supabase.from("question_bookmarks").select("question_id").eq("user_id", user.id),
        supabase.from("ai_correction")
          .select("corrected_papers, total_earned, total_possible, created_at, mark_scheme_loaded")
          .eq("user_id", user.id)
          .order("created_at", { ascending: false })
          .limit(25),
        supabase.from("past_paper_attempts")
          .select("paper_id, percentage, score, total_marks")
          .eq("user_id", user.id),
        supabase.from("flashcard_progress")
          .select("flashcard_id, last_reviewed_at")
          .eq("user_id", user.id)
          .not("last_reviewed_at", "is", null),
        supabase.from("flashcard_sets").select("id, topic_id"),
        supabase.from("material_progress")
          .select("material_id")
          .eq("user_id", user.id)
          .eq("completed", true),
        supabase.from("study_materials").select("id, topic_id"),
      ]);
      if (spRes.error) setError(spRes.error.message);
      else if (markedRes.error) setError(markedRes.error.message);
      else if (paperAttemptsRes.error) setError(paperAttemptsRes.error.message);
      else if (cardProgressRes.error) setError(cardProgressRes.error.message);
      else if (completedNotesRes.error) setError(completedNotesRes.error.message);
      setRows(((spRes.data ?? []) as unknown as Row[]));
      setMarked((markedRes.data ?? []) as unknown as MarkedScriptRow[]);

      // Ask only for the papers and cards this student actually touched. A
      // plain `select` on the 7,834-card table is capped by PostgREST's row
      // limit, which silently dropped five reviewed cards from the subject
      // roll-up while the top-level total still counted them.
      const paperIds = [...new Set((paperAttemptsRes.data ?? []).map((row) => row.paper_id).filter(Boolean))];
      const cardIds = [...new Set((cardProgressRes.data ?? []).map((row) => row.flashcard_id).filter(Boolean))];
      let paperRows: { id: string; topic_id: string | null }[] = [];
      let flashcardRows: { id: string; set_id: string }[] = [];
      if (paperIds.length > 0) {
        const { data, error } = await supabase.from("past_papers").select("id, topic_id").in("id", paperIds);
        if (error) setError(error.message);
        paperRows = data ?? [];
      }
      if (cardIds.length > 0) {
        const { data, error } = await supabase.from("flashcards").select("id, set_id").in("id", cardIds);
        if (error) setError(error.message);
        flashcardRows = data ?? [];
      }

      const activityNow = buildStudyActivity({
        paperAttempts: paperAttemptsRes.data ?? [],
        paperTopics: paperRows,
        reviewedCards: cardProgressRes.data ?? [],
        flashcards: flashcardRows,
        flashcardSets: flashcardSetsRes.data ?? [],
        completedNotes: completedNotesRes.data ?? [],
        materials: materialsRes.data ?? [],
      });
      setActivity(activityNow);

      // Map topic_id -> subject_level_id so we can scope the heatmap to
      // the subjects the student actually picked.
      const slMap = new Map((topicsRes.data ?? []).map((t) => [t.id, t.subject_level_id]));
      setTopicSL(slMap);

      // Per-topic mastery (topic heatmap): quiz performance + practice
      // incorrect/bookmark signals + lesson completion.
      const quizTopic = new Map((quizzesRes.data ?? []).map((q) => [q.id, q.topic_id]));
      const practiceQ = new Map<string, { last_correct: boolean; attempts: number }>();
      const practiceRows = practiceRes.data ?? [];
      setPracticeAttempts(practiceRows.length);
      practiceRows.forEach((a) => {
        practiceQ.set(a.question_id, { last_correct: a.last_correct, attempts: a.attempts_count });
      });
      const bookmarkedIds = new Set((bookmarkRes.data ?? []).map((b) => b.question_id));

      // Map quiz -> topic, then question -> quiz -> topic. Practice and
      // bookmarks are stored by question, so without the second hop their
      // signals land on the wrong topic (or nowhere at all).
      const questionTopic = new Map<string, string>();
      (quizzesRes.data ?? []).forEach((q) => {
        if (q.topic_id) questionTopic.set(q.id, q.topic_id);
      });
      const practiceSignals = aggregatePracticeByTopic(
        questionsRes.data ?? [],
        questionTopic,
        practiceQ,
        bookmarkedIds,
      );

      const attempts = attemptsRes.data ?? [];
      const lessons = lessonsRes.data ?? [];
      const completed = new Set((progressRes.data ?? []).map((p) => p.lesson_id));
      setTopics((topicsRes.data ?? []).map((t) => {
        const topicAttempts = attempts.filter((a) => quizTopic.get(a.quiz_id) === t.id);
        const totalPct = topicAttempts.reduce((s: number, a) => s + ((a.score ?? 0) / (a.total_questions || 1)) * 100, 0);
        const topicLessons = lessons.filter((l) => l.topic_id === t.id);

        // Practice + bookmark weak signals attributed to this topic.
        const signals = practiceSignals.get(t.id) ?? {
          practiceIncorrect: 0,
          practiceTotal: 0,
          bookmarked: 0,
        };

        const extra = activityNow.byTopic.get(t.id);
        return {
          id: t.id,
          name: t.name,
          attempts: topicAttempts.length,
          avgPercent: topicAttempts.length > 0 ? Math.round(totalPct / topicAttempts.length) : 0,
          mastered: topicAttempts.length > 0 && topicAttempts.every((a) => (a.score ?? 0) / (a.total_questions || 1) >= 0.8),
          totalQuizzes: (quizzesRes.data ?? []).filter((q) => q.topic_id === t.id).length,
          completedLessons: topicLessons.filter((l) => completed.has(l.id)).length,
          totalLessons: topicLessons.length,
          practiceIncorrect: signals.practiceIncorrect,
          practiceTotal: signals.practiceTotal,
          bookmarked: signals.bookmarked,
          papers: extra?.papers ?? 0,
          cards: extra?.cards ?? 0,
          notes: extra?.notes ?? 0,
        };
      }));
      setLoading(false);
    })();
  }, [user]);

  const subjects = useMemo(() => {
    const seen = new Map<string, string>();
    rows.forEach((r) => {
      if (isAdmin || !prefsLoaded || pickedIds.has(r.subject_level_id)) {
        seen.set(r.subject_id, r.subject_name);
      }
    });
    return [...seen.entries()];
  }, [rows, isAdmin, prefsLoaded, pickedIds]);

  // Only show subject-level rows that belong to a subject-level the student
  // picked (or all for admins). This keeps the subject-summary cards scoped
  // to the student's chosen subjects.
  const visible = useMemo(
    () => rows.filter((r) =>
      (isAdmin || !prefsLoaded || pickedIds.has(r.subject_level_id)) &&
      // The picker offers one row per qualification name, and two codes share
      // "IGCSE" (OL for 0580/0610/0620/0625/0478, IGCSE for English). Comparing
      // the raw code against the chosen label would empty the page for every
      // subject that uses the other code, so compare the label.
      (levelFilter === "all" || levelLabel(r.level) === levelFilter) &&
      (subjectFilter === "all" || r.subject_id === subjectFilter)),
    [rows, levelFilter, subjectFilter, isAdmin, prefsLoaded, pickedIds],
  );

  const visibleLevelIds = useMemo(
    () => new Set(visible.map((r) => r.subject_level_id)),
    [visible],
  );

  const markedSummary = useMemo(() => summariseMarkedScripts(marked), [marked]);
  const latestMarked = marked[0];

  const levelActivity = useMemo(
    () => activityByLevel(activity, topicSL),
    [activity, topicSL],
  );
  const study = activity.totals;
  const daysStudied = xpSummary ? xpSummary.streak : null;

  const totals = useMemo(() => {
    const t = visible.reduce(
      (acc, r) => ({
        lessons: acc.lessons + Number(r.lessons_total),
        done: acc.done + Number(r.lessons_completed),
        attempts: acc.attempts + Number(r.quiz_attempts),
        scoreSum: acc.scoreSum + Number(r.quiz_avg_score) * Number(r.quiz_attempts),
        ai: acc.ai + Number(r.ai_questions_answered),
        aiCorrect: acc.aiCorrect + Number(r.ai_questions_correct),
        saved: acc.saved + Number(r.bookmarked_questions),
        wrong: acc.wrong + Number(r.incorrect_questions),
      }),
      { lessons: 0, done: 0, attempts: 0, scoreSum: 0, ai: 0, aiCorrect: 0, saved: 0, wrong: 0 },
    );
    const mastered = topics.filter(
      (tp) => visibleLevelIds.has(topicSL.get(tp.id) ?? "") && tp.mastered,
    ).length;
    return { ...t, avg: t.attempts ? Math.round(t.scoreSum / t.attempts) : 0, mastered };
  }, [visible, topics, topicSL, visibleLevelIds]);

  // The empty state is about the student, not the catalogue: every active
  // subject level can be present while the account has never studied. XP seeded
  // by a migration or a welcome award must not make an empty account look busy.
  const hasActivity = hasStudyActivity({
    papers: study.papers,
    cards: study.cards,
    notes: study.notes,
    markedScripts: markedSummary?.scripts ?? 0,
    quizAttempts: totals.attempts,
    lessonsCompleted: totals.done,
    savedQuestions: totals.saved,
    questionsToReview: totals.wrong,
    practiceAttempts,
  });

  // Topic heatmap scoped to the subjects the student picked. A student who
  // picks "Math AS" never sees Physics/CS topics here.
  const pickedTopicIds = useMemo(() => {
    if (!prefsLoaded) return new Set<string>();
    if (isAdmin) return new Set(topicSL.keys());
    return new Set([...topicSL.entries()].filter(([, sl]) => pickedIds.has(sl)).map(([tid]) => tid));
  }, [topicSL, pickedIds, isAdmin, prefsLoaded]);

  const weakest = useMemo(
    () => [...topics]
      .filter(
        (s) => pickedTopicIds.has(s.id) &&
          visibleLevelIds.has(topicSL.get(s.id) ?? "") &&
          s.attempts > 0,
      )
      .sort((a, b) => {
        // Weakness = low quiz avg, weighted by practice incorrect + bookmarked.
        const wa = a.avgPercent - (a.practiceIncorrect * 5) - (a.bookmarked * 2);
        const wb = b.avgPercent - (b.practiceIncorrect * 5) - (b.bookmarked * 2);
        return wa - wb;
      })
      .slice(0, 3),
    [topics, pickedTopicIds, topicSL, visibleLevelIds],
  );

  const topicVisible = useMemo(
    () => topics.filter(
      (s) => pickedTopicIds.has(s.id) && visibleLevelIds.has(topicSL.get(s.id) ?? ""),
    ),
    [topics, pickedTopicIds, topicSL, visibleLevelIds],
  );

  if (!isAdmin && !prefsLoaded) {
    return (
      <div className="flex justify-center py-24">
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    );
  }
  if (needsSubjectPick) {
    return (
      <div className="space-y-6">
        <SubjectGate />
      </div>
    );
  }

  if (loading) {
    return (
      <div className="space-y-4">
        <Skeleton className="h-24 rounded-2xl" />
        {[0, 1, 2].map((i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold tracking-tight flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-primary" /> Overview
          </h2>
          <p className="text-sm text-muted-foreground">Subject summaries and where to focus next.</p>
        </div>
        <div className="flex gap-2">
          <Select value={subjectFilter} onValueChange={setSubjectFilter}>
            <SelectTrigger className="w-[170px]"><SelectValue placeholder="Subject" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All subjects</SelectItem>
              {subjects.map(([id, name]) => <SelectItem key={id} value={id}>{name}</SelectItem>)}
            </SelectContent>
          </Select>
          <Select value={levelFilter} onValueChange={setLevelFilter}>
            <SelectTrigger className="w-[150px]"><SelectValue placeholder="Level" /></SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All levels</SelectItem>
              {LEVEL_FILTER_LABELS.map((l) => <SelectItem key={l} value={l}>{l}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
      </div>

      {error && (
        <Card className="border-destructive/40">
          <CardContent className="flex items-center justify-between gap-3 p-4">
            <p className="text-sm text-destructive flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</p>
            <Button size="sm" variant="outline" onClick={() => window.location.reload()} className="gap-1"><RotateCcw className="h-3.5 w-3.5" /> Try again</Button>
          </CardContent>
        </Card>
      )}

      {/* Summary cards */}
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
        {[
          { label: "Lessons completed", value: `${totals.done}/${totals.lessons}`, icon: BookOpen },
          { label: "Quiz average", value: `${totals.avg}%`, icon: Brain },
          { label: "Topics mastered", value: `${totals.mastered}`, icon: ClipboardList },
          { label: "Saved / to review", value: `${totals.saved} / ${totals.wrong}`, icon: Bookmark },
          { label: "XP all time", value: xpSummary ? xpSummary.xp_all_time.toLocaleString() : "—", icon: Sparkles },
        ].map((s) => (
          <Card key={s.label} aria-label={`${s.label}: ${s.value}`}>
            <CardContent className="flex items-center gap-3 p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 border border-primary/20">
                <s.icon className="h-5 w-5 text-primary" />
              </div>
              <div>
                <p className="text-xl font-bold leading-none">{s.value}</p>
                <p className="text-xs text-muted-foreground mt-1">{s.label}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card aria-label={"Study activity: " + study.notes + " notes, " + study.cards + " cards, " + study.papers + " papers"}>
        <CardContent className="grid gap-4 p-4 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { key: "days", label: "Days studied this week", value: daysStudied ?? "—", detail: "days this week", icon: CalendarCheck },
            { key: "notes", label: "Notes studied", value: String(study.notes), detail: "note passes completed", icon: BookOpen },
            { key: "cards", label: "Cards reviewed", value: String(study.cards), detail: "unique cards", icon: Layers },
            { key: "papers", label: "Papers practised", value: String(study.papers), detail: study.papers > 0 ? study.paperAverage + "% average" : "no timed papers yet", icon: FileText },
          ].map((item) => (
            // The detail line carries the paper average, so it belongs in the
            // label too: a screen reader that heard only "Papers practised: 2"
            // never got the number the card exists to show.
            <div
              key={item.key}
              data-study-stat={item.key}
              aria-label={item.label + ": " + item.value + (item.detail && item.key !== "days" ? ", " + item.detail : "")}
              className="flex items-center gap-3 rounded-lg border border-border/60 bg-muted/20 p-3"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-primary/20 bg-primary/10">
                <item.icon className="h-4 w-4 text-primary" />
              </div>
              <div>
                <p className="text-lg font-bold leading-none">{item.value}</p>
                <p className="mt-1 text-xs font-medium">{item.label}</p>
                <p className="text-[11px] text-muted-foreground">{item.detail}</p>
              </div>
            </div>
          ))}
        </CardContent>
      </Card>

      {!hasActivity && !error && (
        <Card data-empty-state="progress">
          <CardContent className="space-y-2 p-8 text-center">
            <p className="font-medium">No study activity yet.</p>
            <p className="text-sm text-muted-foreground">
              Finish a cram pass, review a deck, or sit a paper. The figures above fill in from
              those rows, not from a placeholder.
            </p>
            <Button asChild size="sm" variant="outline" className="mt-2 gap-1">
              <Link to="/past-papers">Find a paper <ArrowRight className="h-3.5 w-3.5" /></Link>
            </Button>
          </CardContent>
        </Card>
      )}

      {visible.length === 0 && !error && (
        <Card><CardContent className="p-10 text-center text-muted-foreground">No active subject levels to track yet.</CardContent></Card>
      )}

      {markedSummary && (
        <section className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
              <FileText className="h-4 w-4 text-primary" /> Marked scripts
            </h2>
            <Badge
              variant={latestMarked?.mark_scheme_loaded ? "secondary" : "outline"}
              className="gap-1"
            >
              {latestMarked?.mark_scheme_loaded ? (
                <ShieldCheck className="h-3 w-3" />
              ) : (
                <AlertCircle className="h-3 w-3" />
              )}
              {latestMarked?.mark_scheme_loaded ? "Grounded in the official scheme" : "Indicative marking"}
            </Badge>
          </div>
          <Card aria-label={`AI marking summary: ${markedSummary.earned} of ${markedSummary.total} marks`}>
            <CardContent className="space-y-5 p-5">
              <div className="flex flex-wrap items-end justify-between gap-3">
                <div>
                  <p className="text-[12px] md:text-[11px] font-semibold uppercase tracking-[0.14em] text-primary">
                    AI marking
                  </p>
                  <p className="mt-1 text-3xl font-bold leading-none">
                    {markedSummary.earned}
                    <span className="ml-1 text-base font-semibold text-muted-foreground">
                      / {markedSummary.total} marks
                    </span>
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground">
                    {markedSummary.scripts} marked paper{markedSummary.scripts === 1 ? "" : "s"} ·{" "}
                    {pct(markedSummary.earned, markedSummary.total)}%
                  </p>
                </div>
                <Button asChild variant="outline" size="sm" className="gap-1">
                  <Link to="/ai-marker">Open AI Marker <ArrowRight className="h-3.5 w-3.5" /></Link>
                </Button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                {[
                  { label: "Method (M)", value: markedSummary.method },
                  { label: "Accuracy (A)", value: markedSummary.accuracy },
                  { label: "Independent (B)", value: markedSummary.b },
                  ...(markedSummary.other > 0 ? [{ label: "Other", value: markedSummary.other }] : []),
                ].map((bucket) => (
                  <div
                    key={bucket.label}
                    className="rounded-lg border border-border/60 p-3"
                    role="group"
                    aria-label={`${bucket.label}: ${bucket.value} of ${markedSummary.total} marks`}
                  >
                    <div className="flex items-baseline justify-between gap-2">
                      <p className="text-xs font-medium text-muted-foreground">{bucket.label}</p>
                      <p className="text-lg font-bold leading-none">{bucket.value}</p>
                    </div>
                    <Progress
                      value={markedSummary.total > 0 ? (bucket.value / markedSummary.total) * 100 : 0}
                      className="mt-2 h-1.5"
                    />
                  </div>
                ))}
              </div>

              <p className="text-[12px] md:text-[11px] text-muted-foreground">
                Each scheme point is counted at its own weight: a two-mark point counts twice, not
                as one checklist row.
              </p>
              {markedSummary.method + markedSummary.accuracy + markedSummary.b === 0 &&
                markedSummary.other > 0 && (
                  <p className="text-[12px] md:text-[11px] text-muted-foreground">
                    This marking did not return M/A/B codes for its scheme points, so those marks are
                    counted under Other rather than guessed into a method or accuracy bucket.
                  </p>
                )}
            </CardContent>
          </Card>
        </section>
      )}

      <QuestionTimeTrend />

      {/* Subject-level cards */}
      <div className="grid gap-4 lg:grid-cols-2">
        {visible.map((r) => {
          const Icon = subjectIcon(r.subject_icon);
          const accent = subjectAccent(r.subject_color);
          const lessonPct = pct(Number(r.lessons_completed), Number(r.lessons_total));
          const aiPct = pct(Number(r.ai_questions_answered), Number(r.ai_questions_total));
          const aiAcc = pct(Number(r.ai_questions_correct), Number(r.ai_questions_answered));
          const extra = levelActivity.get(r.subject_level_id);
          const subjectNotes = extra?.notes ?? 0;
          const subjectCards = extra?.cards ?? 0;
          const subjectPapers = extra?.papers ?? 0;
          const subjectPaperAverage = extra ? paperAverage(extra) : 0;
          return (
            <Card key={r.subject_level_id} className={accent.border}>
              <CardHeader className="flex-row items-start gap-3 space-y-0">
                <div className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border ${accent.border} ${accent.bg} ${accent.text}`}>
                  <Icon className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <CardTitle className="flex items-center gap-2 text-base">
                    {r.subject_name} <Badge variant="secondary">{LEVEL_LABELS[r.level]}</Badge>
                  </CardTitle>
                  <CardDescription>{r.topics_count} topics · {r.materials_total} materials</CardDescription>
                </div>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground flex items-center gap-1"><FileText className="h-3.5 w-3.5" /> Lessons completed</span>
                    <span className="font-semibold">{r.lessons_completed}/{r.lessons_total} · {lessonPct}%</span>
                  </div>
                  <Progress value={lessonPct} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground flex items-center gap-1"><Brain className="h-3.5 w-3.5" /> Quiz average ({r.quiz_attempts} {Number(r.quiz_attempts) === 1 ? "attempt" : "attempts"})</span>
                    <span className="font-semibold">{Math.round(Number(r.quiz_avg_score))}%</span>
                  </div>
                  <Progress value={Number(r.quiz_avg_score)} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-muted-foreground flex items-center gap-1"><Sparkles className="h-3.5 w-3.5" /> Question bank used</span>
                    {/* Only generated (AI) questions land in this bank; with none
                        published yet, "0/0 · 0% correct" looked like a fault. */}
                    <span className="font-semibold">
                      {Number(r.ai_questions_total) > 0
                        ? `${Number(r.ai_questions_answered)}/${Number(r.ai_questions_total)} · ${aiAcc}% correct`
                        : "—"}
                    </span>
                  </div>
                  <Progress value={aiPct} className="h-2" />
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  <Badge variant="outline" className="gap-1"><Bookmark className="h-3 w-3" /> {r.bookmarked_questions} saved</Badge>
                  <Badge variant="outline" className="gap-1"><AlertCircle className="h-3 w-3" /> {r.incorrect_questions} to review</Badge>
                </div>

                <div className="grid grid-cols-3 gap-2 rounded-lg border border-border/60 bg-muted/20 p-2 text-center">
                  <div
                    data-study-stat="subject-notes"
                    aria-label={r.subject_name + " notes studied: " + subjectNotes}
                  >
                    <p className="text-base font-bold leading-none">{subjectNotes}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Notes</p>
                  </div>
                  <div
                    data-study-stat="subject-cards"
                    aria-label={r.subject_name + " cards reviewed: " + subjectCards}
                  >
                    <p className="text-base font-bold leading-none">{subjectCards}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Cards</p>
                  </div>
                  <div
                    data-study-stat="subject-papers"
                    aria-label={r.subject_name + " papers practised: " + subjectPapers + (subjectPapers > 0 ? ", " + subjectPaperAverage + "% average" : "")}
                  >
                    <p className="text-base font-bold leading-none">{subjectPapers}</p>
                    <p className="mt-1 text-[11px] text-muted-foreground">Papers{subjectPapers > 0 ? " · " + subjectPaperAverage + "%" : ""}</p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-2">
                  <Button asChild size="sm" variant="outline" className="gap-1">
                    <Link to={`/study/${r.subject_slug}/${r.level.toLowerCase()}`}>Open hub <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </Button>
                  <Button asChild size="sm" className="gap-1">
                    <Link to={`/practice?level=${r.subject_level_id}&mode=incorrect`}>Practise <ArrowRight className="h-3.5 w-3.5" /></Link>
                  </Button>
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Topic heatmap — weak points from quizzes, practice and bookmarks,
          scoped to the subjects the student picked. */}
      <section className="space-y-3">
        <h2 className="text-sm font-semibold text-muted-foreground flex items-center gap-2">
          <Activity className="h-4 w-4 text-primary" /> Topic heatmap
        </h2>
        {weakest.length > 0 && (
          <Card className="neon-border">
            <CardHeader className="pb-3">
              <CardTitle className="text-base">Recommended focus</CardTitle>
              <CardDescription>Topics worth revisiting, gathered from quizzes, practice and your saved questions. A short drill on one of these moves your mark fastest.</CardDescription>
            </CardHeader>
            <CardContent className="flex flex-wrap gap-2">
              {weakest.map((w) => (
                <Button key={w.id} asChild variant="outline" size="sm" className="gap-2">
                  <Link to={`/practice?topic=${w.id}`}>{w.name} · {w.avgPercent}%</Link>
                </Button>
              ))}
            </CardContent>
          </Card>
        )}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {topicVisible.map((s) => {
            const band = bandLabel(s.avgPercent, s.attempts);
            const Icon = band.icon;
            return (
              <Card key={s.id} className="overflow-hidden">
                <div className={`h-1.5 ${bandColor(s.avgPercent, s.attempts)}`} />
                <CardContent className="p-4 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <p className="font-semibold text-sm leading-tight">{s.name}</p>
                    <Badge variant="outline" className="gap-1 text-[11px] md:text-[10px]">
                      <Icon className="h-3 w-3" /> {band.label}
                    </Badge>
                  </div>
                  <div className="flex items-baseline gap-2">
                    <span className="text-2xl font-bold">{s.attempts > 0 ? `${s.avgPercent}%` : "—"}</span>
                    <span className="text-xs text-muted-foreground">{s.attempts} attempt{s.attempts === 1 ? "" : "s"}</span>
                  </div>
                  <p className="text-xs text-muted-foreground">
                    {s.completedLessons}/{s.totalLessons} lessons · {s.totalQuizzes} quiz{s.totalQuizzes === 1 ? "" : "zes"}
                  </p>
                  {(s.notes > 0 || s.cards > 0 || s.papers > 0) && (
                    <p
                      data-topic-stats={s.id}
                      className="text-xs text-muted-foreground"
                    >
                      {[s.notes > 0 ? s.notes + (s.notes === 1 ? " note" : " notes") : null,
                        s.cards > 0 ? s.cards + (s.cards === 1 ? " card" : " cards") : null,
                        s.papers > 0 ? s.papers + (s.papers === 1 ? " paper" : " papers") : null]
                        .filter(Boolean)
                        .join(" · ")}
                    </p>
                  )}
                  {(s.practiceIncorrect > 0 || s.bookmarked > 0) && (
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {s.practiceIncorrect > 0 && (
                        <Badge variant="outline" className="gap-1 text-muted-foreground text-[11px] md:text-[10px]">
                          <RotateCcw className="h-3 w-3" /> {s.practiceIncorrect} to revisit
                        </Badge>
                      )}
                      {s.bookmarked > 0 && (
                        <Badge variant="outline" className="gap-1 text-primary border-primary/40 text-[11px] md:text-[10px]">
                          <Bookmark className="h-3 w-3" /> {s.bookmarked} saved
                        </Badge>
                      )}
                    </div>
                  )}
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>
    </div>
  );
}

/**
 * The page shell. The URL owns the tab (`?tab=mastery`), so /mastery can
 * redirect here, a deep link survives a reload, and the sidebar carries one
 * entry instead of two. Radix unmounts the inactive panel, so the overview's
 * eight reads and the mastery RPCs do not run until their tab is open.
 */
export default function ProgressPage() {
  const [params, setParams] = useSearchParams();
  const tab = params.get("tab") === "mastery" ? "mastery" : "overview";

  const changeTab = (value: string) => {
    const next = new URLSearchParams(params);
    if (value === "mastery") next.set("tab", "mastery");
    else next.delete("tab");
    setParams(next, { replace: true });
  };

  return (
    <div className="space-y-6">
      <SEOHead path="/progress" />

      <div>
        <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
          <BarChart3 className="h-6 w-6 text-primary" /> Progress
        </h1>
        <p className="text-muted-foreground">
          Subject summaries, topic mastery, and the objective-level review loop in one place.
        </p>
      </div>

      <Tabs value={tab} onValueChange={changeTab}>
        <TabsList className="grid w-full max-w-xs grid-cols-2">
          <TabsTrigger value="overview" className="gap-1.5">
            <BarChart3 className="h-3.5 w-3.5" /> Overview
          </TabsTrigger>
          <TabsTrigger value="mastery" className="gap-1.5">
            <GraduationCap className="h-3.5 w-3.5" /> Mastery
          </TabsTrigger>
        </TabsList>
        <TabsContent value="overview" className="mt-4">
          <ProgressOverview />
        </TabsContent>
        <TabsContent value="mastery" className="mt-4">
          <MasteryPanel />
        </TabsContent>
      </Tabs>
    </div>
  );
}
