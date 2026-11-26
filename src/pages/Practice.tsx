// Practice hub — one page, three tabs:
//   • Topic questions: the full question bank by topic/difficulty, with
//     saved-progress mastery panel (merged from the old QuestionBank page)
//   • Review: every question you got wrong or bookmarked
//   • Drills: timed 10-question sessions on your weakest topics
import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/lib/auth";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { ManuscriptQuestion } from "@/components/StudyManuscript";
import { MathText } from "@/lib/mathText";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Skeleton } from "@/components/ui/skeleton";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { SEOHead } from "@/components/SEOHead";
import { BookmarkButton } from "@/components/BookmarkButton";
import { LEVEL_LABELS, type SubjectLevelCode } from "@/lib/subjects";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useToast } from "@/hooks/useToast";
import { loadFailureMessage } from "@/lib/net";
import { SubjectPicker } from "@/components/SubjectPicker";
import { SubjectGate } from "@/components/SubjectGate";
import { FeedbackNudge } from "@/components/FeedbackNudge";
import { FREE_PREVIEW_LIMIT, PreviewLimit, usePlanAccess } from "@/components/PreviewLimit";
import { QuestionList, SavedProgressPanel, type Attempt, type TopicSummary } from "@/components/practice/QuestionBankParts";
import { cn } from "@/lib/utils";
import {
  Sparkles, Brain, CheckCircle2, XCircle, X, RotateCcw, Layers, Search,
  Bookmark, AlertCircle, Target, Database,
} from "lucide-react";

interface DrillQuestion {
  id: string;
  question_text: string;
  options: string[];
  topic_name: string;
  correct_option?: number;
  explanation?: string | null;
}

// Shape of the check_practice_answer RPC result (returned as Json by the generated types).
interface PracticeVerdict {
  correct_option: number;
  explanation: string | null;
  correct: boolean;
  corrected_mistake?: boolean | null;
}

interface ReviewQuestion {
  id: string;
  quiz_id: string;
  quiz_title: string;
  question_text: string;
  options: string[];
  difficulty: string;
  topic_id: string | null;
  topic_name: string | null;
  bookmarked: boolean;
  last_correct: boolean | null;
  attempts_count: number;
}

interface BankQuestion {
  id: string;
  quiz_id: string;
  quiz_title: string;
  question_text: string;
  options: string[];
  difficulty: string;
  exam_type: string;
  is_ai_generated: boolean;
  topic_id: string | null;
  topic_name: string | null;
  bookmarked: boolean;
}

interface LevelOption { id: string; label: string }

export default function Practice() {
  const { user } = useAuth();
  const { toast } = useToast();
  const { loading: planLoading, isPreview, hasPaid } = usePlanAccess();
  const { pickedIds, loaded: prefsLoaded, isAdmin, needsSubjectPick, filtering } = useMySubjects();
  const [params, setParams] = useSearchParams();
  const requestedMode = params.get("mode") ?? "incorrect";
  const mode = requestedMode === "bookmarked" ? "bookmarked" : requestedMode === "all" ? "all" : "incorrect";
  // A `mode` in the URL can only mean the review queue (it is the review tab's
  // own filter), so every "Practise mistakes" link lands on the review tab
  // instead of the question bank. No `mode`, no tab: the bank stays the default.
  const tab = params.get("tab") ?? (params.get("mode") ? "review" : "topics");
  const levelId = params.get("level") ?? "all";
  // Default the review-level filter to the first subject-level the student
  // picked, so a student who chooses "Ol Math" immediately sees only Ol Math
  // review questions instead of every subject's wrong/bookmarked questions.
  const defaultedLevelId = useMemo(() => {
    if (isAdmin || !prefsLoaded) return levelId;
    if (levelId !== "all" && levelId !== "") return levelId;
    const picked = [...pickedIds];
    if (picked.length === 0) return "all";
    return picked[0];
  }, [levelId, isAdmin, prefsLoaded, pickedIds]);
  const topicFilter = params.get("topic") ?? "";

  const setParam = (key: string, value: string) => {
    const next = new URLSearchParams(params);
    if (value === "all" || value === "") next.delete(key); else next.set(key, value);
    setParams(next, { replace: true });
  };

  // ---------- Weak-topic drills ----------
  const [weakTopics, setWeakTopics] = useState<{ id: string; name: string; avg: number }[]>([]);
  const [drill, setDrill] = useState<DrillQuestion[]>([]);
  const [drillIdx, setDrillIdx] = useState(0);
  const [drillSelected, setDrillSelected] = useState<number | null>(null);
  const [drillCorrect, setDrillCorrect] = useState(0);
  const [drillCorrected, setDrillCorrected] = useState(false);
  const [drillDone, setDrillDone] = useState(false);
  const [drillTopic, setDrillTopic] = useState("");
  const [loadingWeak, setLoadingWeak] = useState(true);
  // Which topic's drill is being fetched, so the button can show progress
  // instead of looking dead between the click and the request landing.
  const [drillLoadingId, setDrillLoadingId] = useState<string | null>(null);

  // ---------- Review list (incorrect/bookmarked) ----------
  const [levelOptions, setLevelOptions] = useState<LevelOption[]>([]);
  const [questions, setQuestions] = useState<ReviewQuestion[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState("");
  const [difficulty, setDifficulty] = useState("all");
  const [active, setActive] = useState<ReviewQuestion | null>(null);
  const [selected, setSelected] = useState<number | null>(null);
  // `corrected` marks the case that matters most: this question was answered
  // wrongly before, and now it isn't. The server pays extra XP for it, and it is
  // the one piece of feedback worth calling out by name.
  const [reveal, setReveal] = useState<{ correct_option: number; explanation: string | null; correct: boolean; corrected?: boolean } | null>(null);
  const [topicSL, setTopicSL] = useState<Map<string, string>>(new Map()); // topic_id -> subject_level_id
  const pickedSlByTopic = useMemo(
    () => new Map([...topicSL.entries()].filter(([, sl]) => pickedIds.has(sl))),
    [topicSL, pickedIds],
  );

  // ---------- Topic questions (merged from QuestionBank) ----------
  const [bankTopics, setBankTopics] = useState<{ id: string; name: string }[]>([]);
  const [bankTopicId, setBankTopicId] = useState("");
  const [bankQuestions, setBankQuestions] = useState<BankQuestion[]>([]);
  const [bankSearch, setBankSearch] = useState("");
  const [bankDifficulty, setBankDifficulty] = useState("all");
  const [bankExamType, setBankExamType] = useState("all");
  const [bankAttempts, setBankAttempts] = useState<Record<string, Attempt>>({});
  const [bankSummary, setBankSummary] = useState<TopicSummary[]>([]);
  const [summaryLoading, setSummaryLoading] = useState(false);
  const [bankActive, setBankActive] = useState<BankQuestion | null>(null);
  const [bankSelected, setBankSelected] = useState<number | null>(null);
  const [bankReveal, setBankReveal] = useState<{ correct_option: number; explanation: string | null; correct: boolean; corrected?: boolean } | null>(null);

  useEffect(() => {
    if (!user) return;
    (async () => {
      const [topicsRes, quizzesRes, attemptsRes] = await Promise.all([
        supabase.from("topics").select("id, name, subject_level_id").order("sort_order"),
        supabase.from("quizzes").select("id, topic_id").eq("is_published", true),
        supabase.from("quiz_attempts").select("quiz_id, score, total_questions").eq("user_id", user.id).not("completed_at", "is", null),
      ]);
      const topics = topicsRes.data ?? [];
      setTopicSL(new Map(topics.map((t) => [t.id, t.subject_level_id])));
      setBankTopics(topics.map((t) => ({ id: t.id, name: t.name })));
      const quizTopic = new Map((quizzesRes.data ?? []).map((q) => [q.id, q.topic_id]));
      const tally: Record<string, { sum: number; n: number }> = {};
      (attemptsRes.data ?? []).forEach((a) => {
        const tid = quizTopic.get(a.quiz_id);
        if (!tid) return;
        const pct = ((a.score ?? 0) / (a.total_questions || 1)) * 100;
        tally[tid] = tally[tid] || { sum: 0, n: 0 };
        tally[tid].sum += pct;
        tally[tid].n += 1;
      });
      const ranked = topics
        .map((t) => ({ id: t.id, name: t.name, avg: tally[t.id] ? Math.round(tally[t.id].sum / tally[t.id].n) : -1 }))
        .filter((t) => t.avg >= 0)
        .sort((a, b) => a.avg - b.avg);
      setWeakTopics(ranked.length > 0 ? ranked : topics.map((t) => ({ id: t.id, name: t.name, avg: 0 })));
      setLoadingWeak(false);
    })();
  }, [user]);

  const loadReviewQuestions = async () => {
    setLoading(true);
    setError(null);
    const { data, error } = await supabase.rpc("get_review_questions", {
      _subject_level_id: levelId === "all" ? null : levelId,
      _mode: mode,
      _limit: 200,
    });
    if (error) setError(error.message);
    setQuestions(((data ?? []) as unknown as ReviewQuestion[]));
    setLoading(false);
  };

  useEffect(() => {
    (async () => {
      const { data, error: levelsError } = await supabase
        .from("subject_levels")
        .select("id, level, subjects(name)")
        .eq("is_active", true)
        .order("sort_order");
      if (levelsError) { setError(loadFailureMessage("your subjects", levelsError)); return; }
      setLevelOptions(
        (data ?? []).map((l) => ({
          id: l.id,
          label: `${l.subjects?.name ?? "Subject"} — ${LEVEL_LABELS[l.level as SubjectLevelCode]}`,
        })),
      );
    })();
  }, []);

  useEffect(() => { loadReviewQuestions(); }, [mode, defaultedLevelId]);

  const loadBankAttempts = async () => {
    if (!user) return;
    const { data, error: attemptsError } = await supabase
      .from("practice_attempts")
      .select("question_id, last_correct, attempts_count, last_attempt_at")
      .eq("user_id", user.id);
    if (attemptsError) {
      // Decorative (the "tried N times" marks), so it stays a toast rather
      // than blanking the whole question list.
      toast({
        title: "Couldn't load your practice history",
        description: loadFailureMessage("your practice history", attemptsError),
        variant: "destructive",
      });
      return;
    }
    const map: Record<string, Attempt> = {};
    (data ?? []).forEach((a) => { map[a.question_id] = a; });
    setBankAttempts(map);
  };

  const loadBankSummary = async () => {
    setSummaryLoading(true);
    try {
      const { data, error } = await supabase.rpc("get_practice_summary");
      if (error) throw error;
      setBankSummary(((data ?? []) as TopicSummary[]).filter((s) => s.total_questions > 0));
    } catch {
      setBankSummary([]);
    } finally {
      setSummaryLoading(false);
    }
  };

  // Load bank data lazily when its tab is first opened.
  useEffect(() => {
    if (tab !== "topics" || !user || bankTopics.length === 0) return;
    if (!bankTopicId) {
      // A `?topic=` deep link opens that topic's bank (Subject's "Topic
      // questions" link); otherwise the first topic in the level.
      const deepLinked = bankTopics.find((t) => t.id === topicFilter);
      setBankTopicId(deepLinked ? deepLinked.id : bankTopics[0].id);
    }
    (async () => { await Promise.all([loadBankAttempts(), loadBankSummary()]); })();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tab, user, bankTopics]);

  useEffect(() => {
    if (tab !== "topics" || !bankTopicId) return;
    (async () => {
      const { data, error } = await supabase.rpc("browse_questions", {
        _topic_id: bankTopicId,
        _difficulty: bankDifficulty === "all" ? null : bankDifficulty,
        _exam_type: bankExamType === "all" ? null : bankExamType,
        _limit: 200,
        _offset: 0,
      });
      if (error) {
        // An empty panel is not the same as "no questions here".
        toast({ title: "Could not load questions", description: error.message, variant: "destructive" });
        setBankQuestions([]);
        return;
      }
      setBankQuestions(((data ?? []) as unknown as BankQuestion[]));
    })();
  }, [tab, bankTopicId, bankDifficulty, bankExamType]);

  const filteredReview = useMemo(() => {
    const q = search.trim().toLowerCase();
    return questions.filter((x) =>
      (difficulty === "all" || x.difficulty === difficulty) &&
      (!topicFilter || x.topic_id === topicFilter) &&
      (!q || x.question_text.toLowerCase().includes(q) || (x.topic_name ?? "").toLowerCase().includes(q) || x.quiz_title.toLowerCase().includes(q)));
  }, [questions, search, difficulty, topicFilter]);

  const filteredBank = useMemo(() => {
    const q = bankSearch.trim().toLowerCase();
    return q ? bankQuestions.filter((x) => x.question_text.toLowerCase().includes(q) || x.quiz_title.toLowerCase().includes(q)) : bankQuestions;
  }, [bankQuestions, bankSearch]);

  // ---------- Drill flow ----------
  const buildSession = async (topicId: string, topicName: string) => {
    // `if (pool.length === 0) return;` used to end this function with no state
    // change and no message, so clicking Drill on a topic without published
    // questions looked like a dead button. Errors were discarded too (the RPC
    // result's `error` was never read), which hid real failures the same way.
    if (drillLoadingId) return;
    setDrillLoadingId(topicId);
    try {
      const { data: qs, error } = await supabase.rpc("get_practice_questions", {
        _topic_id: topicId,
        _limit: 10,
      });
      if (error) {
        toast({
          title: "Could not start the drill",
          description: error.message,
          variant: "destructive",
        });
        return;
      }
      const pool: DrillQuestion[] = (qs ?? []).map((q) => ({
        id: q.id,
        question_text: q.question_text,
        options: Array.isArray(q.options) ? (q.options as string[]) : [],
        topic_name: topicName,
      }));
      if (pool.length === 0) {
        toast({
          title: "No questions to drill yet",
          description: `Nothing published for ${topicName} yet — try another topic or the Topic questions tab.`,
        });
        return;
      }
      setDrill(pool);
      setDrillTopic(topicName);
      setDrillIdx(0);
      setDrillSelected(null);
      setDrillCorrect(0);
      setDrillDone(false);
    } catch (e) {
      toast({
        title: "Could not start the drill",
        description: e?.message ?? "Unexpected error",
        variant: "destructive",
      });
    } finally {
      setDrillLoadingId(null);
    }
  };

  const handleDrillAnswer = async (i: number) => {
    if (drillSelected !== null) return;
    setDrillSelected(i);
    const { data, error } = await supabase.rpc("check_practice_answer", {
      _question_id: drill[drillIdx].id,
      _selected: i,
    });
    // Without this, a failed marking call left the option highlighted with no
    // verdict and no explanation — indistinguishable from a broken answer.
    if (error || !data) {
      setDrillSelected(null);
      toast({
        title: "Could not check that answer",
        description: error?.message ?? "Please try again.",
        variant: "destructive",
      });
      return;
    }
    const result = (data ?? {}) as { correct?: boolean; correct_option?: number; explanation?: string | null; corrected_mistake?: boolean };
    setDrill((prev) => prev.map((q, k) => k === drillIdx ? { ...q, correct_option: result.correct_option, explanation: result.explanation ?? null } : q));
    if (result.correct) setDrillCorrect((c) => c + 1);
    setDrillCorrected(Boolean(result.corrected_mistake));
  };

  const drillNext = () => {
    if (drillIdx + 1 < drill.length) { setDrillIdx(drillIdx + 1); setDrillSelected(null); setDrillCorrected(false); }
    else setDrillDone(true);
  };
  const drillReset = () => { setDrill([]); setDrillDone(false); setDrillIdx(0); setDrillSelected(null); setDrillCorrect(0); setDrillCorrected(false); };

  // ---------- Review flow ----------
  const startReview = (q: ReviewQuestion) => { setActive(q); setSelected(null); setReveal(null); };

  const submitReview = async () => {
    if (!active || selected === null) return;
    const { data, error } = await supabase.rpc("check_practice_answer", {
      _question_id: active.id,
      _selected: selected,
    });
    if (error) { setError(error.message); return; }
    const res = data as unknown as PracticeVerdict;
    setReveal({
      correct_option: res.correct_option,
      explanation: res.explanation,
      correct: res.correct,
      corrected: Boolean(res.corrected_mistake),
    });
    setQuestions((prev) => prev.map((q) => q.id === active.id
      ? { ...q, last_correct: res.correct, attempts_count: q.attempts_count + 1 } : q));
  };

  // ---------- Topic-question flow ----------
  const startBankQuestion = (q: BankQuestion) => { setBankActive(q); setBankSelected(null); setBankReveal(null); };

  const submitBankQuestion = async (i: number) => {
    if (!bankActive || bankSelected !== null) return;
    setBankSelected(i);
    const { data, error } = await supabase.rpc("check_practice_answer", { _question_id: bankActive.id, _selected: i });
    // `if (!data) return;` used to leave the chosen option highlighted forever
    // with no verdict: the student clicks an answer and nothing happens.
    if (error || !data) {
      setBankSelected(null);
      toast({
        title: "Could not check that answer",
        description: error?.message ?? "Please try again.",
        variant: "destructive",
      });
      return;
    }
    const r = data as unknown as PracticeVerdict;
    setBankReveal({
      correct_option: r.correct_option,
      explanation: r.explanation,
      correct: r.correct,
      corrected: Boolean(r.corrected_mistake),
    });
    loadBankAttempts();
    loadBankSummary();
  };

  const visibleLevelOptions = useMemo(() => {
    if (isAdmin || !prefsLoaded) return levelOptions;
    return levelOptions.filter((l) => pickedIds.has(l.id));
  }, [levelOptions, pickedIds, prefsLoaded, isAdmin]);

  const visibleWeakTopics = useMemo(() => {
    if (isAdmin || !prefsLoaded) return weakTopics;
    return weakTopics.filter((t) => pickedSlByTopic.get(t.id));
  }, [weakTopics, pickedIds, prefsLoaded, isAdmin, pickedSlByTopic]);

  const visibleBankTopics = useMemo(() => {
    if (isAdmin || !prefsLoaded) return bankTopics;
    return bankTopics.filter((t) => pickedSlByTopic.get(t.id));
  }, [bankTopics, pickedIds, prefsLoaded, isAdmin, pickedSlByTopic]);

  // The summary RPC is platform-wide, so its totals used to read "2 / 1940" and
  // its topic list named subjects the student never picked. Scope it the same
  // way as every other list on this page.
  const visibleBankSummary = useMemo(() => {
    if (!filtering) return bankSummary;
    return bankSummary.filter((s) => pickedSlByTopic.has(s.topic_id));
  }, [bankSummary, pickedIds, prefsLoaded, isAdmin, pickedSlByTopic]);

  // Practice is paid content, like notes and flashcards. The question count is
  // the scoped bank total; use the loaded lists as a fallback so the upgrade
  // card still has real copy while the summary request is in flight.
  // A free plan used to hit an upgrade card and nothing else, which made Practise
  // the one nav item that opened onto no content at all. It now behaves like the
  // rest of the app: the first questions are open (the same FREE_PREVIEW_LIMIT a
  // note or a deck gives), and the upgrade card sits after them.
  // `FREE_PREVIEW_LIMIT` is 0 — the plan's global preview is "none", which is why
  // a free account reached this page and found nothing at all. Five questions is
  // the same allowance the free five-question diagnostic on /quizzes gives, and it
  // is what makes "Practise" do something for a plan that has not paid yet.
  const FREE_PRACTISE_QUESTIONS = 5;
  const previewOnly = !planLoading && isPreview && !hasPaid;
  const bankShown = previewOnly ? filteredBank.slice(0, FREE_PRACTISE_QUESTIONS) : filteredBank;
  const hiddenBank = filteredBank.length - bankShown.length;
  const reviewShown = previewOnly ? filteredReview.slice(0, FREE_PRACTISE_QUESTIONS) : filteredReview;
  const hiddenReview = filteredReview.length - reviewShown.length;

  // Keep the topic picker showing something real. It defaults to the first
  // topic in the whole bank, which for a student is usually NOT one of their
  // picked subject-levels — a Radix Select with a value that has no matching
  // item renders blank, so the control looked empty (and broken) while it was
  // silently filtering the question list.
  useEffect(() => {
    if (tab !== "topics" || visibleBankTopics.length === 0) return;
    if (!visibleBankTopics.some((t) => t.id === bankTopicId)) {
      setBankTopicId(visibleBankTopics[0].id);
    }
  }, [tab, visibleBankTopics, bankTopicId]);

  // Subject & level gate: students must pick at least one subject (and its
  // level) before any practice content renders — nothing is shown while prefs
  // are loading or when nothing is picked. Early returns sit after every hook.
  if (planLoading) {
    return (
      <div className="flex justify-center py-24">
        <Skeleton className="h-8 w-8 rounded-full" />
      </div>
    );
  }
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
        <SEOHead path="/practice" />
        <SubjectGate />
      </div>
    );
  }

  // ---------- Render: active drill ----------
  if (drill.length > 0 && !drillDone) {
    const q = drill[drillIdx];
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <SEOHead path="/practice" />
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={drillReset}>← Exit</Button>
          <Badge variant="outline">{drillIdx + 1} / {drill.length}</Badge>
        </div>
        <ManuscriptQuestion
          eyebrow={`Drill · ${drillIdx + 1} of ${drill.length} · ${q.topic_name}`}
          question={q.question_text}
          options={q.options}
          selected={drillSelected}
          correctOption={drillSelected !== null ? q.correct_option : null}
          disabled={drillSelected !== null}
          onSelect={handleDrillAnswer}
          explanation={drillSelected !== null ? q.explanation : null}
          footer={
            <>
              {drillCorrected && drillSelected !== null && (
                <p className="text-xs text-primary/90 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> That one had you before — it doesn't now.
                </p>
              )}
              {drillSelected !== null && (
                <Button className="w-full mt-2" onClick={drillNext}>
                  {drillIdx + 1 < drill.length ? "Next question →" : "Finish session"}
                </Button>
              )}
            </>
          }
        />
      </div>
    );
  }

  if (drillDone) {
    const pct = Math.round((drillCorrect / drill.length) * 100);
    return (
      <div className="max-w-md mx-auto text-center space-y-4 py-10">
        <SEOHead path="/practice" />
        <Sparkles className="h-12 w-12 text-primary mx-auto" />
        <h2 className="text-2xl font-bold">Session complete</h2>
        <p className="text-4xl font-bold neon-text">{drillCorrect}/{drill.length}</p>
        <p className="text-muted-foreground">{pct}% on {drillTopic}</p>
        <FeedbackNudge tool="question" toolLabel={`${drillTopic} drill`} />
        <Button onClick={drillReset} className="gap-2"><RotateCcw className="h-4 w-4" /> Try another topic</Button>
      </div>
    );
  }

  // ---------- Render: topic-question focus view ----------
  if (bankActive) {
    return (
      <div className="max-w-2xl mx-auto space-y-5">
        <SEOHead path="/practice" />
        <div className="flex items-center justify-between">
          <Button variant="ghost" onClick={() => setBankActive(null)}>← Back to questions</Button>
          <Badge variant="outline">{bankActive.quiz_title}</Badge>
        </div>
        <ManuscriptQuestion
          eyebrow={`Question bank · ${bankActive.quiz_title}`}
          question={bankActive.question_text}
          options={bankActive.options}
          selected={bankSelected}
          correctOption={bankReveal ? bankReveal.correct_option : null}
          disabled={bankSelected !== null}
          onSelect={submitBankQuestion}
          explanation={bankReveal?.explanation ?? null}
          footer={
            <>
              {bankReveal?.corrected && (
                <p className="text-xs text-primary/90 flex items-center gap-1.5">
                  <Sparkles className="h-3.5 w-3.5" /> That one had you before — it doesn't now.
                </p>
              )}
              {bankReveal && (
                <Button className="w-full mt-2" onClick={() => setBankActive(null)}><RotateCcw className="h-4 w-4 mr-2" /> Pick another</Button>
              )}
            </>
          }
        />
      </div>
    );
  }

  // ---------- Render: hub ----------
  return (
    <div className="space-y-6">
      <SEOHead path="/practice" />
      <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div className="min-w-0">
          <h1 className="text-2xl font-bold tracking-tight flex items-center gap-2">
            <Target className="h-6 w-6 text-primary" /> Practise
          </h1>
          <p className="text-muted-foreground">Every question in one place: browse by topic, revisit the ones you're less sure of, and fix mistakes.</p>
        </div>
        <div className="flex flex-wrap items-center gap-2 sm:justify-end">
          <Button
            variant={mode === "bookmarked" ? "secondary" : "outline"}
            size="sm"
            className="gap-1.5"
            aria-pressed={mode === "bookmarked"}
            onClick={() => {
              const next = new URLSearchParams(params);
              next.set("tab", "review");
              if (mode === "bookmarked") next.delete("mode");
              else next.set("mode", "bookmarked");
              setParams(next, { replace: true });
            }}
          >
            <Bookmark className="h-3.5 w-3.5" /> Bookmarked
          </Button>
          <SubjectPicker />
        </div>
      </div>

      <Tabs value={tab} onValueChange={(v) => setParam("tab", v)}>
        <TabsList className="flex-wrap h-auto justify-start gap-1">
          <TabsTrigger value="topics" className="gap-1.5"><Database className="h-3.5 w-3.5" /> Topic questions</TabsTrigger>
          <TabsTrigger value="review" className="gap-1.5"><RotateCcw className="h-3.5 w-3.5" /> Review</TabsTrigger>
          <TabsTrigger value="drills" className="gap-1.5"><Sparkles className="h-3.5 w-3.5" /> Smart drills</TabsTrigger>
        </TabsList>

        {/* Topic questions (old QuestionBank) */}
        <TabsContent value="topics" className="mt-4 space-y-4">
          <SavedProgressPanel
            summary={visibleBankSummary}
            loading={summaryLoading}
            error={null}
            onRetry={loadBankSummary}
            onJump={(id) => setBankTopicId(id)}
          />
          <Card>
            <CardContent className="flex flex-col sm:flex-row flex-wrap gap-3 p-4">
              <Select value={bankTopicId} onValueChange={setBankTopicId}>
                <SelectTrigger className="sm:w-60"><SelectValue placeholder="Pick a topic" /></SelectTrigger>
                <SelectContent>{visibleBankTopics.map((t) => <SelectItem key={t.id} value={t.id}>{t.name}</SelectItem>)}</SelectContent>
              </Select>
              <Select value={bankDifficulty} onValueChange={setBankDifficulty}>
                <SelectTrigger className="sm:w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any difficulty</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
              <Select value={bankExamType} onValueChange={setBankExamType}>
                <SelectTrigger className="sm:w-40"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any exam type</SelectItem>
                  <SelectItem value="quiz">Quiz</SelectItem>
                  <SelectItem value="exam">Exam</SelectItem>
                  <SelectItem value="mock">Mock</SelectItem>
                  <SelectItem value="ai_bank">Question bank</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative flex-1 min-w-[180px]">
                <Search className="h-4 w-4 absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground" />
                <Input className="pl-9" aria-label="Search topic questions" placeholder="Search questions…" value={bankSearch} onChange={(e) => setBankSearch(e.target.value)} />
              </div>
            </CardContent>
          </Card>
          <QuestionList
            items={bankShown}
            attempts={bankAttempts}
            onStart={startBankQuestion}
            onBookmark={(id, next) => setBankQuestions((prev) => prev.map((q) => q.id === id ? { ...q, bookmarked: next } : q))}
            loading={false}
          />
          {hiddenBank > 0 && <PreviewLimit hiddenCount={hiddenBank} what="questions" />}
        </TabsContent>

        {/* Review (incorrect/bookmarked) */}
        <TabsContent value="review" className="mt-4 space-y-4">
          <Card>
            <CardContent className="flex flex-wrap items-center gap-3 p-4">
              {mode === "bookmarked" ? (
                <Badge variant="secondary" className="gap-1.5">
                  <Bookmark className="h-3.5 w-3.5" /> Bookmarked questions
                </Badge>
              ) : (                  <Tabs value={mode} onValueChange={(v) => setParam("mode", v)}>
                    <TabsList>
                      <TabsTrigger value="incorrect">Incorrect</TabsTrigger>
                      <TabsTrigger value="all">Both</TabsTrigger>
                    </TabsList>
                  </Tabs>
              )}
              {topicFilter && (
                <Badge variant="outline" className="gap-1.5 pr-1">
                  <span className="max-w-[180px] truncate">
                    {bankTopics.find((t) => t.id === topicFilter)?.name ?? "This topic"}
                  </span>
                  <button
                    type="button"
                    aria-label="Clear topic filter"
                    onClick={() => setParam("topic", "")}
                    className="ml-0.5 rounded-full p-0.5 hover:bg-muted"
                  >
                    <X className="h-3 w-3" />
                  </button>
                </Badge>
              )}
              <Select value={defaultedLevelId} onValueChange={(v) => setParam("level", v)}>
                <SelectTrigger className="w-[230px]"><SelectValue placeholder="Subject & level" /></SelectTrigger>
                <SelectContent>
                  {isAdmin ? (
                    <SelectItem value="all">All subjects & levels</SelectItem>
                  ) : null}
                  {visibleLevelOptions.map((l) => <SelectItem key={l.id} value={l.id}>{l.label}</SelectItem>)}
                </SelectContent>
              </Select>
              <Select value={difficulty} onValueChange={setDifficulty}>
                <SelectTrigger className="w-[140px]"><SelectValue /></SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">Any difficulty</SelectItem>
                  <SelectItem value="easy">Easy</SelectItem>
                  <SelectItem value="medium">Medium</SelectItem>
                  <SelectItem value="hard">Hard</SelectItem>
                </SelectContent>
              </Select>
              <div className="relative flex-1 min-w-[180px]">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search questions or topics" aria-label="Search review questions" className="pl-9" />
              </div>
            </CardContent>
          </Card>

          {error && (
            <Card className="border-destructive/40">
              <CardContent className="flex items-center justify-between gap-3 p-4">
                <p className="text-sm text-destructive flex items-center gap-2"><AlertCircle className="h-4 w-4" /> {error}</p>
                <Button size="sm" variant="outline" onClick={loadReviewQuestions}>Try again</Button>
              </CardContent>
            </Card>
          )}

          {active && (
            <ManuscriptQuestion
              eyebrow={`Review · ${active.topic_name ?? "General"} · ${active.quiz_title}`}
              question={active.question_text}
              options={active.options}
              selected={selected}
              correctOption={reveal ? reveal.correct_option : null}
              disabled={Boolean(reveal)}
              onSelect={(i) => !reveal && setSelected(i)}
              explanation={reveal?.explanation ?? null}
              actions={
                <BookmarkButton questionId={active.id} bookmarked={active.bookmarked}
                  onChange={(next) => setQuestions((p) => p.map((q) => q.id === active.id ? { ...q, bookmarked: next } : q))} />
              }
              footer={
                reveal ? (
                  <div className="space-y-3">
                    <p className={cn("text-sm font-semibold flex items-center gap-2", reveal.correct ? "text-emerald-600" : "text-destructive")}>
                      {reveal.correct ? <CheckCircle2 className="h-4 w-4" /> : <XCircle className="h-4 w-4" />}
                      {reveal.correct ? "Correct" : "Not quite"}
                    </p>
                    {reveal.corrected && (
                      <p className="text-sm text-primary/90 flex items-center gap-1.5">
                        <Sparkles className="h-4 w-4" /> That one had you before — it doesn't now.
                      </p>
                    )}
                    <div className="flex gap-2">
                      <Button size="sm" variant="outline" onClick={() => setActive(null)}>Close</Button>
                      <Button size="sm" onClick={() => startReview(active)}>Try again</Button>
                    </div>
                  </div>
                ) : (
                  <div className="flex gap-2">
                    <Button size="sm" onClick={submitReview} disabled={selected === null}>Check answer</Button>
                    <Button size="sm" variant="ghost" onClick={() => setActive(null)}>Cancel</Button>
                  </div>
                )
              }
            />
          )}

          {loading ? (
            <div className="space-y-3">{[0, 1, 2].map((i) => <Skeleton key={i} className="h-20 rounded-2xl" />)}</div>
          ) : filteredReview.length === 0 ? (
            <Card>
              <CardContent className="p-8 text-center space-y-2">
                <Bookmark className="h-8 w-8 mx-auto text-muted-foreground/50" />
                <p className="text-sm text-muted-foreground">
                  {mode === "bookmarked"
                    ? "You haven't bookmarked any questions yet."
                    : topicFilter
                      ? "Nothing to review in this topic — great work!"
                      : "Nothing to review — great work!"}
                </p>
                {topicFilter && (
                  <Button size="sm" variant="outline" onClick={() => setParam("topic", "")}>Show all topics</Button>
                )}
              </CardContent>
            </Card>
          ) : (
            <div className="space-y-3">
              {reviewShown.map((q) => (
                <Card key={q.id}>
                  <CardContent className="flex items-center justify-between gap-3 p-4">
                    <div className="min-w-0">
                      <p className="text-sm font-medium line-clamp-2"><MathText text={q.question_text} /></p>
                      <div className="flex flex-wrap gap-1.5 mt-2">
                        <Badge variant="secondary">{q.topic_name ?? "General"}</Badge>
                        <Badge variant="outline" className="capitalize">{q.difficulty}</Badge>
                        {q.last_correct === false && <Badge variant="outline" className="text-destructive border-destructive/40">Incorrect</Badge>}
                        {q.bookmarked && <Badge variant="outline" className="text-primary border-primary/40">Bookmarked</Badge>}
                        {q.attempts_count > 0 && <Badge variant="outline">{q.attempts_count} attempts</Badge>}
                      </div>
                    </div>
                    <div className="flex items-center gap-1 shrink-0">
                      <BookmarkButton questionId={q.id} bookmarked={q.bookmarked}
                        onChange={(next) => setQuestions((p) => p.map((x) => x.id === q.id ? { ...x, bookmarked: next } : x))} />
                      <Button size="sm" onClick={() => startReview(q)}>Practise</Button>
                    </div>
                  </CardContent>
                </Card>
              ))}
              {hiddenReview > 0 && <PreviewLimit hiddenCount={hiddenReview} what="questions" />}
            </div>
          )}
        </TabsContent>

        {/* Smart drills */}
        <TabsContent value="drills" className="mt-4">
          <section className="space-y-3">
            {loadingWeak ? (
              <p className="text-sm text-muted-foreground">Loading…</p>
            ) : (
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {visibleWeakTopics.slice(0, 9).map((t, i) => (
                  <Card key={t.id} className={cn("transition-all hover:border-primary/40", i === 0 && "neon-border")}>
                    <CardContent className="p-4 flex items-center justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          {i === 0 && <Badge className="text-[11px] md:text-[10px] bg-primary/15 text-primary border-primary/30">Top priority</Badge>}
                          <span className="text-xs text-muted-foreground">Avg {t.avg}%</span>
                        </div>
                        <p className="font-semibold text-sm truncate">{t.name}</p>
                      </div>
                      <Button
                        size="sm"
                        onClick={() => buildSession(t.id, t.name)}
                        disabled={drillLoadingId !== null}
                        className="gap-1 shrink-0"
                      >
                        <Brain className="h-4 w-4" />
                        {drillLoadingId === t.id ? "Starting…" : "Drill"}
                      </Button>
                    </CardContent>
                  </Card>
                ))}
                {visibleWeakTopics.length === 0 && (
                  <Card className="sm:col-span-2 lg:col-span-3"><CardContent className="py-6 text-center text-sm text-muted-foreground">
                    <Layers className="h-8 w-8 mx-auto mb-2 opacity-40" />
                    Complete a quiz and we'll point you at the topics worth revisiting.
                  </CardContent></Card>
                )}
              </div>
            )}
          </section>
        </TabsContent>
      </Tabs>
    </div>
  );
}
