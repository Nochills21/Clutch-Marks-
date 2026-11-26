// Student home: progress stats, today's tasks, quick links.
import { useEffect, useState } from "react";
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { useAuth } from "@/lib/auth";
import { Card, CardContent } from "@/components/ui/card";
import { YourWeekCard } from "@/components/YourWeekCard";
import { BookOpen, Brain, ClipboardList, Megaphone, TrendingUp, Target, ArrowRight } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";
import { TodaysTasks } from "@/components/dashboards/TodaysTasks";
import { MasteryNextCard } from "@/components/MasteryNextCard";
import { BrandHero } from "@/components/BrandHero";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { LEVEL_LABELS, type SubjectLevelCode } from "@/lib/subjects";
import { Button } from "@/components/ui/button";
import { useMySubjects } from "@/hooks/useMySubjects";
import { useSubscription } from "@/hooks/useSubscription";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { planById, totalOf } from "@/lib/plans";
import { format } from "date-fns";
import { CheckCircle2, GraduationCap, Lock } from "lucide-react";

interface SubjectRow {
  subject_id: string;
  subject_name: string;
  subject_slug: string;
  subject_level_id: string;
  level: SubjectLevelCode;
  lessons_total: number;
  lessons_completed: number;
  materials_total: number;
  quiz_attempts: number;
  quiz_avg_score: number;
  ai_questions_total: number;
  ai_questions_answered: number;
  ai_questions_correct: number;
}

const pct = (a: number, b: number) => (b > 0 ? Math.round((a / b) * 100) : 0);

function greetingFor(hour: number) {
  if (hour < 12) return "Good morning";
  if (hour < 18) return "Good afternoon";
  return "Good evening";
}

/** Thin gold measure used for every progress rail on this page. */
function GoldRail({ value, className = "" }: { value: number; className?: string }) {
  return (
    <div className={`h-1 w-full overflow-hidden rounded-full bg-border/70 ${className}`}>
      <div
        className="h-full rounded-full bg-gradient-to-r from-[hsl(var(--gold-deep))] to-[hsl(var(--gold-bright))] transition-[width] duration-700 ease-out"
        style={{ width: `${Math.max(0, Math.min(100, value))}%` }}
      />
    </div>
  );
}

/**
 * The account's plan, on the home screen.
 *
 * The dashboard used to read no plan state at all, so a student who had just
 * paid saw exactly the same page as a free account and only found out on
 * /settings — after a checkout confirmation that redirects here. This strip is
 * that answer where they land: what they hold, when it ends or renews, and the
 * one action that fits the state.
 *
 * It renders nothing while the row is loading (a flash of "Free preview" under a
 * paid account is worse than a moment of nothing) and nothing for admins, who
 * have full access on every plan and are not billed.
 */
function PlanStrip() {
  const { role } = useAuth();
  const teacher = useTeacherScope();
  const {
    loading, planId, hasPaid, status, trialEndsAt, endsAt, cancelAtPeriodEnd,
    comped, lapsed, hasStripeCustomer, liveStripeSubscription,
  } = useSubscription();
  if (loading || role === "admin") return null;

  // "You're on the free preview" is true of a teacher and useless to them: the
  // subject they teach is wide open. Say what the account actually covers, and
  // keep the upgrade one click away for everything else.
  if (teacher.isTeacher && !hasPaid) {
    return (
      <section
        className="flex flex-col gap-4 rounded-xl border border-primary/30 bg-primary/[0.04] p-4 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Your access"
      >
        <div className="flex min-w-0 items-start gap-3">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <p className="eyebrow">Access</p>
              <Badge variant="secondary">Teacher</Badge>
              {teacher.subjectName && <Badge variant="outline">{teacher.subjectName}</Badge>}
            </div>
            <p className="mt-1 font-display text-lg tracking-tight">
              {teacher.subjectName ? `All of ${teacher.subjectName} is unlocked` : "No subject assigned yet"}
            </p>
            <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">
              {teacher.subjectName
                ? "Every level and every note, lesson and quiz of it. Any other subject shows the plan upgrade."
                : "Ask the site owner to assign the subject this account teaches."}
            </p>
          </div>
        </div>
        <Button asChild variant="outline" className="shrink-0 gap-2">
          <Link to="/pricing">
            Unlock other subjects <ArrowRight className="h-4 w-4" />
          </Link>
        </Button>
      </section>
    );
  }

  const plan = planById(planId);
  const isTrialing = status === "trialing";
  const end = isTrialing ? trialEndsAt ?? endsAt : endsAt;
  const endLabel = end ? format(new Date(end), "d MMM yyyy") : null;
  const price = plan
    ? `${totalOf(plan)}${plan.months === 1 ? "/month" : plan.months === 12 ? "/year" : ` every ${plan.months} months`}`
    : null;
  // The customer portal needs a Stripe customer; a plan granted by hand has none.
  const canManage = hasStripeCustomer && liveStripeSubscription;

  const detail = !hasPaid
    ? lapsed
      ? "Your previous plan has ended — you're back on the free plan."
      : "Past papers are free; notes, lessons, quizzes and flashcards are part of the plan."
    : comped
      ? `Access was granted to this account, so there is no card on file and nothing will be charged${
          endLabel ? ` — it runs until ${endLabel}` : ""
        }.`
      : isTrialing
        ? `Your free trial ends ${endLabel ?? "in 3 days"}. We'll take ${price ?? "the plan price"} after that unless you cancel first.`
        : cancelAtPeriodEnd
          ? `Full access until ${endLabel ?? "the end of this period"} — it will not renew.`
          : `Renews ${endLabel ?? "automatically"}${price ? ` at ${price}` : ""}.`;

  return (
    <section
      className={`flex flex-col gap-4 rounded-xl border p-4 sm:flex-row sm:items-center sm:justify-between ${
        hasPaid ? "border-primary/30 bg-primary/[0.04]" : "border-dashed"
      }`}
      aria-label="Your plan"
    >
      <div className="flex min-w-0 items-start gap-3">
        {hasPaid
          ? <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
          : <Lock className="mt-0.5 h-5 w-5 shrink-0 text-muted-foreground" />}
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <p className="eyebrow">Plan</p>
            <Badge variant={hasPaid ? "secondary" : "outline"}>
              {hasPaid ? plan?.name ?? "Paid" : "Free plan"}
            </Badge>
            {hasPaid && isTrialing && <Badge variant="outline">Free trial</Badge>}
            {hasPaid && comped && <Badge variant="outline">Granted</Badge>}
            {hasPaid && cancelAtPeriodEnd && !isTrialing && <Badge variant="outline">Will not renew</Badge>}
          </div>
          <p className="mt-1 font-display text-lg tracking-tight">
            {hasPaid ? "Everything is unlocked" : "Past papers are free"}
          </p>
          <p className="mt-0.5 text-sm leading-relaxed text-muted-foreground">{detail}</p>
        </div>
      </div>
      <Button asChild variant={hasPaid ? "outline" : "default"} className="shrink-0 gap-2">
        <Link to={hasPaid && canManage ? "/settings" : "/pricing"}>
          {hasPaid && !canManage ? "Add a payment method" : hasPaid ? "Manage billing" : "See plans"}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Button>
    </section>
  );
}

export function StudentDashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [counts, setCounts] = useState({
    topics: 0,
    lessons: 0,
    lessonsDone: 0,
    quizzes: 0,
    questions: 0,
    notes: 0,
    notesDone: 0,
    materials: 0,
  });
  const [announcements, setAnnouncements] = useState<Tables<"announcements">[]>([]);
  const [subjectRows, setSubjectRows] = useState<SubjectRow[]>([]);
  const [loading, setLoading] = useState(true);

  // Every instrument on this page follows the same subject filter as the rest
  // of the app. It used to count the whole catalogue, so a student narrowed to
  // Mathematics — IGCSE read "0 of 100 lessons" beside "7 hidden".
  // `filtering` comes from useMySubjects — the one place that decides whether a
  // reader's picks are narrowing the catalogue. This page used to restate the
  // condition, which is how it could count the whole platform for a student who
  // had narrowed the app to one subject.
  const { pickedIds, loaded: picksLoaded, filtering, needsSubjectPick } = useMySubjects();
  const pickedKey = [...pickedIds].sort().join(",");

  useEffect(() => {
    if (!user) return;
    // Wait for the picks: counting before they land paints platform-wide totals
    // for a student who has narrowed the app down to one subject.
    if (!picksLoaded) return;
    const levelIds = filtering ? [...pickedIds] : null;
    let cancelled = false;

    const load = async () => {
      const [countsRes, announcementsRes, subjectRes] = await Promise.all([
        // One RPC returns every dashboard figure for the chosen scope, so the
        // tiles can never disagree with each other or with the ledger below.
        supabase.rpc("get_dashboard_counts", { _level_ids: levelIds }),
        supabase.from("announcements").select("*").order("published_at", { ascending: false }).limit(3),
        supabase.rpc("get_subject_progress"),
      ]);
      if (cancelled) return;
      const c = (countsRes.data ?? [])[0];
      if (c) {
        setCounts({
          topics: Number(c.topics_total ?? 0),
          lessons: Number(c.lessons_total ?? 0),
          lessonsDone: Number(c.lessons_done ?? 0),
          quizzes: Number(c.quizzes_total ?? 0),
          questions: Number(c.questions_total ?? 0),
          notes: Number(c.notes_total ?? 0),
          notesDone: Number(c.notes_done ?? 0),
          materials: Number(c.materials_total ?? 0),
        });
      }
      setAnnouncements(announcementsRes.data ?? []);
      const rows = ((subjectRes.data ?? []) as unknown as SubjectRow[]);
      setSubjectRows(levelIds ? rows.filter((r) => levelIds.includes(r.subject_level_id)) : rows);
      setLoading(false);
    };
    load();
    return () => { cancelled = true; };
    // `pickedKey` stands in for the picked set: the Set identity changes on
    // every write, the key only changes when the selection actually does.
  }, [user, picksLoaded, filtering, pickedKey]);

  const completionPct = counts.lessons > 0 ? Math.round((counts.lessonsDone / counts.lessons) * 100) : 0;
  const scopeLabel = filtering
    ? `Across your ${pickedIds.size} chosen subject${pickedIds.size > 1 ? "s" : ""}`
    : "Across every subject";

  const now = new Date();
  const firstName = (user?.user_metadata?.full_name as string | undefined)?.split(" ")[0]
    ?? user?.email?.split("@")[0]
    ?? "there";
  const todayLabel = now.toLocaleDateString(undefined, { weekday: "long", day: "numeric", month: "long" });

  // Every instrument card navigates to the page that explains its number.
  const statCards = [
    { label: "Lessons done", value: `${counts.lessonsDone}/${counts.lessons}`, icon: BookOpen, to: "/lessons" },
    { label: "Overall progress", value: `${completionPct}%`, icon: TrendingUp, to: "/progress" },
    { label: "Quizzes available", value: String(counts.quizzes), icon: Brain, to: "/quizzes" },
    { label: "Questions in bank", value: String(counts.questions), icon: ClipboardList, to: "/practice" },
    { label: "Notes studied", value: `${counts.notesDone}/${counts.notes}`, icon: ClipboardList, to: "/notes" },
  ];

  // A blank announcement row rendered an empty card on the dashboard — the
  // table's guards stop replacement characters, not an empty title and body.
  const showableAnnouncements = announcements.filter(
    (a) => (a.title ?? "").trim() || (a.content ?? "").trim(),
  );

  const quickActions = [
    { label: "Continue Lessons", icon: BookOpen, to: "/lessons", desc: "Pick up where you left off" },
    { label: "Practise quiz", icon: Brain, to: "/quizzes", desc: "Test your knowledge" },
    { label: "Revision Materials", icon: Target, to: "/revision", desc: "Review key concepts" },
    { label: "Topic Notes", icon: BookOpen, to: "/notes", desc: "Search notes by subject and level" },
  ];

  return (
    <div className="exam-dashboard space-y-10">
      {/* Masthead */}
      <header className="space-y-6">
        <div className="flex items-center gap-4">
          <p className="eyebrow">Overview</p>
          <hr className="rule-gold hidden flex-1 sm:block" />
          <p className="num text-[12px] md:text-[11px] uppercase tracking-[0.14em] text-muted-foreground">{todayLabel}</p>
        </div>
        <div>
          <h1 className="display-xl text-4xl sm:text-5xl">
            {greetingFor(now.getHours())},{" "}
            <span className="gradient-text">{firstName}</span>.
          </h1>
          <p className="lede mt-4">
            Everything you have worked through so far, and the shortest path to the next mark.
          </p>
        </div>
      </header>

      {/* What the account actually holds, where checkout returns to. */}
      <PlanStrip />

      {/* First run. The dashboard is where every way into the platform lands —
          signup, login, the Google callback, the emailed link, a password reset
          — so this is the one screen a brand-new student is guaranteed to see.
          It used to show "across every subject" figures and nothing to click:
          the flow ended here. The per-subject ledger below cannot carry this
          prompt, because a new account still gets a row per subject with zeros
          in it, so the "no activity yet" branch never renders for them. */}
      {needsSubjectPick && (
        <section className="surface-raised relative overflow-hidden">
          <div className="bloom pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex flex-col gap-5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-8">
            <div className="space-y-2">
              <p className="eyebrow">First step</p>
              <h2 className="font-display text-2xl font-normal tracking-tight">
                Start with your subjects
              </h2>
              <p className="max-w-xl text-sm leading-relaxed text-muted-foreground">
                Every figure here — and lessons, quizzes, notes and past papers — follows one
                selection. Pick what you study and the platform narrows to it. Nothing is deleted,
                and you can change it any time with “My subjects”.
              </p>
            </div>
            <Button asChild className="shrink-0 gap-2">
              <Link to="/subjects">
                Choose your subjects
                <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      )}

      {/* Notices sit at the top so new announcements are seen before anything else. */}
      {showableAnnouncements.length > 0 && (
        <section className="space-y-4">
          <div className="space-y-2">
            <p className="eyebrow flex items-center gap-2">
              <Megaphone className="h-3 w-3 text-primary" /> Notices
            </p>
            <h2 className="font-display text-2xl font-normal tracking-tight">Announcements</h2>
          </div>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {showableAnnouncements.map((a) => (
              <Card key={a.id} className="surface">
                <CardContent className="p-5">
                  <p className="font-display text-base tracking-tight">{a.title}</p>
                  <p className="mt-2 text-xs leading-relaxed text-muted-foreground line-clamp-3">{a.content}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      )}

      {/* Course progress — the console's master gauge */}
      <section className="surface-raised relative overflow-hidden">
        <div className="bloom pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative grid gap-8 p-6 sm:p-8 lg:grid-cols-[1fr_auto] lg:items-center">
          <div className="space-y-5">
            <p className="eyebrow">Course progress</p>
            <div className="flex items-baseline gap-3">
              <span className="num font-display text-5xl font-semibold tracking-tight sm:text-6xl">
                {completionPct}
              </span>
              <span className="num font-display text-2xl text-muted-foreground">%</span>
            </div>
            <GoldRail value={completionPct} className="max-w-xl" />
            <p className="num text-xs text-muted-foreground">
              {counts.lessonsDone} of {counts.lessons} lessons completed · {scopeLabel.toLowerCase()}
            </p>
          </div>
          <div className="hidden w-72 shrink-0 lg:block" aria-hidden="true">
            <BrandHero className="w-full" title="Study progress overview" />
          </div>
        </div>
      </section>

      {/* Instrument strip — every figure here is scoped to the same subjects as
          the rest of the app, and the caption says so. */}
      <section className="space-y-3">
        
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {statCards.map((s) => (
          <button
            key={s.label}
            type="button"
            onClick={() => navigate(s.to)}
            className="stat-card cursor-pointer p-5 text-left transition-colors duration-200 hover:bg-secondary/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/50"
            aria-label={`${s.label} — open ${s.to.replace("/", "")}`}
          >
            <div className="flex items-start justify-between gap-3">
              <p className="eyebrow">{s.label}</p>
              <s.icon className="h-4 w-4 shrink-0 text-primary/70" />
            </div>
            <p className="num mt-4 font-display text-3xl font-semibold tracking-tight">{s.value}</p>
          </button>
        ))}
        </div>
      </section>

      {/* The student's own week: days studied, goals, focus session, wins. */}
      <YourWeekCard />

      {/* Weakest objective + overdue refresh count, from the mastery loop. */}
      <MasteryNextCard />

      {/* Per subject & level ledger */}
      <section className="space-y-4">
        <div className="flex items-end justify-between gap-4">
          <div className="space-y-2">
            <p className="eyebrow">By subject &amp; level</p>
            <h2 className="font-display text-2xl font-normal tracking-tight">Where your marks are coming from</h2>
          </div>
          <Link
            to="/progress"
            className="num shrink-0 text-[12px] md:text-[11px] uppercase tracking-[0.14em] text-primary/90 transition-colors hover:text-primary"
          >
            View details
          </Link>
        </div>

        {loading ? (
          <div className="grid gap-3 sm:grid-cols-2">{[0, 1].map((i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>
        ) : subjectRows.length === 0 ? (
          <Card className="surface">
            <CardContent className="flex flex-col items-center gap-4 py-10 text-center">
              {/* A brand-new student's first screen. This used to be one grey
                  sentence with nothing to click, which is where the signup flow
                  ended: the account existed and the page offered no next step. */}
              <p className="max-w-sm text-sm text-muted-foreground">
                {needsSubjectPick
                  ? "Choose your subjects and every figure on this page is scoped to them — lessons, quizzes, notes and past papers all follow the same selection."
                  : "No subject activity yet. Open a subject to see its lessons, notes and past papers."}
              </p>
              <Button asChild size="sm" className="gap-2">
                <Link to="/subjects">
                  {needsSubjectPick ? "Choose your subjects" : "Browse subjects"}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
            </CardContent>
          </Card>
        ) : (
          <ul className="divide-y divide-border/60 overflow-hidden rounded-2xl border border-border bg-card shadow-[var(--shadow-card)]">
            {subjectRows.map((r, i) => {
              const lessonsPct = pct(Number(r.lessons_completed), Number(r.lessons_total));
              return (
                <li key={`${r.subject_id}-${r.subject_level_id}`} className="p-5 transition-colors duration-300 hover:bg-secondary/40">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-2">
                    <span className="num text-[12px] md:text-[11px] text-muted-foreground/70">{String(i + 1).padStart(2, "0")}</span>
                    <Link
                      to={`/study/${r.subject_slug}/${r.level}`}
                      className="font-display text-lg tracking-tight transition-colors hover:text-primary"
                    >
                      {r.subject_name}
                    </Link>
                    <Badge variant="outline" className="border-border/70 text-[11px] md:text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
                      {LEVEL_LABELS[r.level] ?? r.level}
                    </Badge>
                    <span className="num ml-auto text-xs text-muted-foreground">
                      {Number(r.lessons_completed)}/{Number(r.lessons_total)} lessons · {lessonsPct}%
                    </span>
                  </div>

                  <GoldRail value={lessonsPct} className="mt-4 max-w-md" />

                  <dl className="mt-4 flex flex-wrap gap-x-10 gap-y-3">
                    <div>
                      <dt className="eyebrow">Quiz average</dt>
                      <dd className="num mt-1 text-base font-semibold">
                        <Link
                          to={`/study/${r.subject_slug}/${(r.level as SubjectLevelCode).toLowerCase()}#${r.quiz_attempts > 0 ? "quizzes" : "exams"}`}
                          replace
                        >
                          {Number(r.quiz_attempts) ? `${Math.round(Number(r.quiz_avg_score))}%` : "—"}
                        </Link>
                      </dd>
                    </div>
                    <div>
                      <dt className="eyebrow">Bank used</dt>
                      <dd className="num mt-1 text-base font-semibold">
                        {/* "Bank used" counts AI-generated practice questions, of
                            which there are none yet: printing 0/0 read as a broken
                            figure, so say when there is nothing to count. */}
                        <Link
                          to={`/study/${r.subject_slug}/${(r.level as SubjectLevelCode).toLowerCase()}#bank`}
                          replace
                          title={
                            Number(r.ai_questions_total) > 0
                              ? "Practise questions answered"
                              : "No generated practice questions for this subject yet"
                          }
                        >
                          {Number(r.ai_questions_total) > 0
                            ? `${Number(r.ai_questions_answered)}/${Number(r.ai_questions_total)}`
                            : "—"}
                        </Link>
                      </dd>
                    </div>
                  </dl>
                </li>
              );
            })}
          </ul>
        )}
      </section>

      <div className="space-y-4">
        <div className="space-y-2">
          <p className="eyebrow">Jump to</p>
          <h2 className="font-display text-2xl font-normal tracking-tight">Quick actions</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {quickActions.map((a, i) => (
            <Link key={a.label} to={a.to} className="group">
              <div className="glass-card h-full p-5">
                <div className="flex items-start justify-between gap-3">
                  <span className="num text-[12px] md:text-[11px] text-muted-foreground/70">{String(i + 1).padStart(2, "0")}</span>
                  <a.icon className="h-4 w-4 shrink-0 text-primary/70 transition-colors group-hover:text-primary" />
                </div>
                <p className="font-display mt-4 flex items-center gap-2 text-base tracking-tight">
                  {a.label}
                  <ArrowRight className="h-3.5 w-3.5 -translate-x-1 text-primary opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{a.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>


      <TodaysTasks />
    </div>
  );
}
