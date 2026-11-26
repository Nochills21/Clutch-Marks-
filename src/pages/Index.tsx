// Public landing page — the brand's front door. Ink canvas, gold used as a
// precision accent, display serif for the headline, hairline rules instead of
// glows, and content grounded in real counts from the platform.
import { Suspense, lazy, useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SEOHead } from "@/components/SEOHead";
import { BrandLockup } from "@/components/BrandMark";
import { BrandBars } from "@/components/BrandBars";
import { SITE } from "@/lib/site";
import { cn } from "@/lib/utils";
import { PUBLISHED_SUBJECTS } from "@/lib/subjectCatalogue";
import { POPULAR_TOPICS } from "@/lib/popularTopics";
import {
  BookOpen, Brain, Archive, ArrowRight, Check,
  FileText, Settings2, Target, TrendingUp,
} from "lucide-react";

// The subject picker reads the signed-in student's saved picks, which means the
// Supabase client. Imported statically it was in the landing page's module graph
// — 173 kB of vendor code plus the picker's dialog, checkbox and toast chunks —
// for a control that sits below the fold. It now loads when this section comes
// into view (300px early, so in practice it is there before anyone can click);
// until then the same-looking button points at /subjects, which owns the picker
// anyway.
const SubjectPicker = lazy(() =>
  import("@/components/SubjectPicker").then((m) => ({ default: m.SubjectPicker })),
);

function SubjectPickerButton() {
  return (
    // `md:h-11` as well as `h-11`: the `sm` size variant carries `md:h-9`, and a
            // plain `h-11` override leaves that media query winning at desktop, which
            // shipped a 36 px marketing control (sloplint 39b).
    <Button asChild variant="outline" size="sm" className="h-11 md:h-11 gap-2">
      <Link to="/subjects">
        <Settings2 className="h-4 w-4" /> My subjects
      </Link>
    </Button>
  );
}

function DeferredSubjectPicker() {
  const ref = useRef<HTMLDivElement>(null);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node || ready) return;
    // A browser without IntersectionObserver (or a test harness without it) gets
    // the picker directly: the deferral is an optimisation, not a requirement.
    if (typeof IntersectionObserver === "undefined") {
      setReady(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setReady(true);
          observer.disconnect();
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, [ready]);

  return (
    // Not `display: contents`: an element with no layout box never reports as
    // intersecting, so the observer below would never fire and the picker would
    // never mount. A plain wrapper is one flex item in the row either way.
    <div ref={ref}>
      {ready ? (
        <Suspense fallback={<SubjectPickerButton />}>
          <SubjectPicker />
        </Suspense>
      ) : (
        <SubjectPickerButton />
      )}
    </div>
  );
}

/**
 * The homepage's four numbers.
 *
 * The subject tile is generated from the catalogue, because a typed pair went
 * wrong exactly once: it read "7" over six names. English ships as two
 * `subjects` rows (First Language, Second Language) and counts once, so seven
 * was the row count with six labels under it. The paper figure is a floor
 * rather than a total — the archive only grows, so "1,000+" stays true, while
 * a precise count is wrong the next time an ingest runs (it stood at "700+"
 * with 1,095 rows in the table). "12 exams" is the qualification count from
 * `syllabus_statements`: 0580, 0625, 0620, 0610, 0478, 0500 and OxfordAQA 9280
 * at IGCSE, plus 9709, 9702, 9618 and the Edexcel IAL Biology (9BI0) and
 * Chemistry (9CH0) courses at AS/A2.
 */
const SUBJECT_TRACK = PUBLISHED_SUBJECTS.map((subject) =>
  // The tile is a single line; the two-word subject is abbreviated there only.
  subject.label === "Computer Science" ? "CS" : subject.label,
).join(" · ");

const TRACKS = [
  { label: "Subjects", value: String(PUBLISHED_SUBJECTS.length), detail: SUBJECT_TRACK },
  { label: "Levels", value: "IGCSE · AS · A2", detail: "IGCSE to A Level" },
  { label: "Questions marked", value: "instant", detail: "With working for every step" },
  { label: "Exams covered", value: "12 exams", detail: "Cambridge · Edexcel · Oxford" },
];

const TOOLS = [
  {
    index: "01",
    icon: FileText,
    title: "Revision material",
    desc: "Syllabus-matched notes and material for every topic.",
    accent: "text-primary",
  },
  {
    index: "02",
    icon: Brain,
    title: "Exam-style questions",
    desc: "Topic questions marked instantly, with every step worked.",
    accent: "text-[hsl(var(--gold-soft))]",
  },
  {
    index: "03",
    icon: Archive,
    title: "Past papers",
    desc: "Past papers and mark schemes from 2015 to 2025.",
    accent: "text-[hsl(var(--gold-deep))]",
  },
];

const PILLARS = [
  { icon: FileText, text: "Notes for every topic and level" },
  { icon: Brain, text: "Instant marking with worked steps" },
  { icon: Archive, text: "Past papers and mark schemes" },
  { icon: TrendingUp, text: "Progress that targets weak topics" },
  { icon: Target, text: "A planner built around your exams" },
  { icon: BookOpen, text: "Flashcards that resurface what you forget" },
];

export default function Index() {
  // The front door has one design: Studio. The account's Classic design still
  // applies everywhere inside the product, but a marketing page that changed
  // typography and layout with a signed-out visitor's saved preference did not
  // look like one brand. `dark` is repeated on this scope because Studio's dark
  // palette is selected by the pair, not by inherited `html.class` alone.
  const { resolvedTheme } = useTheme();
  const dark = resolvedTheme !== "light";

  return (
    <div data-skin="studio" className={cn("min-h-screen bg-background", dark && "dark")}>
      {/* Title, description and JSON-LD come from ROUTE_META["/"] — the same
          source the prerenderer writes into the static HTML. Duplicating them
          here is how the homepage ended up with one title for crawlers that run
          JavaScript and a different one for crawlers that don't. */}
      <SEOHead path="/" />

      <header className="sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="container flex h-16 items-center justify-between gap-3 px-4">
          {/* shrink-0 on the link, not only inside BrandLockup: the link kept
              `min-w-0`, so the header squeezed it to 113 px while its nowrap
              wordmark painted 105 px from 64 to 169 — past the link's own box. */}
          <Link to="/" className="min-w-0 shrink-0">
            <BrandLockup size={36} subtitle="Study platform" />
          </Link>
          <div className="flex items-center gap-1.5 shrink-0">
            <ThemeToggle />
            {/* Same destination as "Start revising"; on a 360–412 px header
                both plus the toggle needed ~448 px, which is what squeezed the
                wordmark. It returns from `sm` up. */}
            <Button asChild variant="ghost" size="sm" className="hidden h-11 md:h-11 text-muted-foreground hover:text-foreground sm:inline-flex">
              <Link to="/auth">Log in</Link>
            </Button>
            <Button asChild size="sm" className="sheen h-11 gap-1.5">
              <Link to="/auth">
                Start revising <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main>
        {/* ---------- hero ---------- */}
        <section className="band relative overflow-hidden bloom">
          {/* Full-height hero from `lg` up: the first screen is the promise and the
              product, and the stats band starts below the fold instead of poking
              into it (sloplint 58 counted the band's labels as hero copy). */}
          <div className="container relative px-4 py-16 lg:flex lg:min-h-[calc(100vh-4rem)] lg:items-center lg:py-10">
            <div className="grid w-full gap-12 lg:grid-cols-[minmax(0,1.02fr)_minmax(0,0.98fr)] lg:items-center lg:gap-16">
              <div>
            <p className="eyebrow-bar mb-6">
              <BrandBars className="h-2.5 w-auto" />
              IGCSE &middot; AS &middot; A Level — Cambridge, Edexcel &amp; Oxford
            </p>

            {/* `display-hero` reads both skins: Fraunces in sentence case for
                classic, a tightened uppercase grotesque for studio. The accent
                span is gold in classic and signal red in studio, which is the
                one place the reference's red word appears. */}
            <h1 className="display-hero max-w-4xl">
              Revise smarter. <span className="headline-accent">Score higher.</span>
            </h1>

            <p className="lede mt-7">
              Notes for every topic, exam-style questions marked instantly, a full past-paper
              archive, flashcards and AI marking — for Maths, Physics, Chemistry, Biology,
              Computer Science and English.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3">
              <Button asChild size="lg" className="sheen gap-2 h-12 px-7 text-[15px]">
                <Link to="/auth">
                  Start revising — IGCSE, AS and A2 <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              {/* A real route, not an in-page anchor: past papers are readable
                  without an account, and the anchor only led to the subject
                  picker, which needs one. */}
              <Button asChild size="lg" variant="outline" className="h-12 px-6 text-[15px]">
                <Link to="/subjects">Browse subjects</Link>
              </Button>
            </div>

            <Link
              to="/downloads#apps"
              className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
            >
              Download the Android &amp; Windows apps <ArrowRight className="h-3.5 w-3.5" />
            </Link>

            <p className="mt-5 text-[13px] text-muted-foreground">
              No card required &middot; Past papers are free — browse every level
            </p>
              </div>
              <figure className="relative mx-auto w-full max-w-[660px] lg:max-w-none">
                {/* WebP first: 21 kB against the PNG's 51 kB, and this image is the
                    page's LCP element on mobile. `fetchPriority` starts it early
                    because the markup is hydrated rather than in the static HTML. */}
                <picture>
                  <source srcSet="/hero/subject-hub.webp" type="image/webp" />
                  <img
                    src="/hero/subject-hub.png"
                    alt="The Clutch Marks Mathematics IGCSE subject hub with topic filters, progress and lesson rows"
                    width={1000}
                    height={470}
                    loading="eager"
                    fetchPriority="high"
                    decoding="async"
                    className="w-full rounded-2xl border border-border/70 object-cover shadow-2xl"
                  />
                </picture>
              </figure>
            </div>
          </div>
        </section>

        {/* ---------- grounded numbers ---------- */}
        <section className="border-y border-border/60 bg-card/40">
          <div className="container grid grid-cols-2 gap-y-8 px-4 py-10 lg:grid-cols-4">
            {TRACKS.map((t, i) => (
              <div
                key={t.label}
                className={`px-2 lg:px-6 ${i > 0 ? "lg:border-l lg:border-border/60" : ""}`}
              >
                <p className="eyebrow">{t.label}</p>
                <p className="num mt-2 font-mono text-2xl font-semibold tracking-tight text-foreground">
                  {t.value}
                </p>
                <p className="mt-1 text-[12px] text-muted-foreground">{t.detail}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- the three tools ---------- */}
        <section className="container px-4 py-24 lg:py-32">
          <div className="mb-12 max-w-2xl">
            <p className="eyebrow mb-3">The toolkit</p>
            <h2 className="display-xl text-balance text-3xl lg:text-[3.25rem]">
              Three instruments, one way of working.
            </h2>
            <hr className="rule-gold mt-6 w-24" />
          </div>

          <div className="grid gap-5 lg:grid-cols-3">
            {TOOLS.map((t) => (
              <div key={t.title} className="group surface flex flex-col p-7 transition-colors hover:border-primary/30">
                <div className="flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <t.icon className={`h-5 w-5 shrink-0 ${t.accent}`} />
                    <h3 className="font-display text-xl font-semibold tracking-tight">{t.title}</h3>
                  </div>
                  {/* Full-strength muted: the /50 variant failed the WCAG
                      contrast audit (PageSpeed Accessibility). */}
                  <span className="num font-mono text-[12px] md:text-[11px] tracking-widest text-muted-foreground">
                    {t.index}
                  </span>
                </div>
                <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ---------- subject picker ---------- */}
        <section id="subjects" className="scroll-mt-20 border-t border-border/60 bg-card/30">
          <div className="container px-4 py-24 lg:py-32">
            <div className="mb-10 text-center">
              <p className="eyebrow mb-3">Where to begin</p>
              <h2 className="display-xl text-balance text-3xl lg:text-[3.25rem]">Choose your subject</h2>
              <p className="mx-auto mt-4 max-w-xl text-sm text-muted-foreground">
                Pick a subject and level to open its notes, questions, papers and practice.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-4">
              <DeferredSubjectPicker />
              <Button asChild variant="ghost" size="sm" className="h-11 md:h-11 gap-1 text-muted-foreground hover:text-foreground">
                <Link to="/subjects">
                  Browse every subject and level <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </Button>
            </div>
          </div>
        </section>

        {/* ---------- popular topics ---------- */}
        {/* The prerendered homepage carries the same list as plain anchors (see
            popularTopics.ts), which is how a crawler that runs no JavaScript
            finds the study pages. This section gives a visitor the same links:
            main.tsx removes the static copy before the first render, so without
            it the front door would point at topic pages only through /subjects. */}
        <section className="border-t border-border/60 bg-card/30">
          <div className="container px-4 py-24 lg:py-32">
            <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
              <div>
                <p className="eyebrow mb-3">Most studied</p>
                <h2 className="display-xl text-balance text-3xl lg:text-[3.25rem]">Popular topics</h2>
              </div>
              <Link
                to="/subjects"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
              >
                Every subject and level <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>

            <ul className="grid gap-x-10 gap-y-1 sm:grid-cols-2 lg:grid-cols-3">
              {POPULAR_TOPICS.map((topic) => (
                <li key={topic.path}>
                  <Link
                    to={topic.path}
                    className="flex items-baseline justify-between gap-4 border-b border-border/60 py-3 transition-colors hover:text-primary"
                  >
                    <span className="text-sm font-medium leading-snug text-foreground">
                      {topic.topicName}
                    </span>
                    <span className="shrink-0 text-right text-[11px] uppercase tracking-[0.08em] text-muted-foreground">
                      {topic.subjectName} {topic.levelLabel}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- what's inside ---------- */}
        <section className="container px-4 py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <p className="eyebrow mb-3">Everything included</p>
              <h2 className="display-xl text-balance text-3xl lg:text-[3.25rem]">
                Built for the whole exam season.
              </h2>
              <hr className="rule-gold mt-6 w-24" />
              <p className="mt-6 text-sm leading-relaxed text-muted-foreground">
                Notes, questions, papers and progress tracking, from the first lesson to the
                final revision.
              </p>
            </div>

            <ul className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {PILLARS.map((p) => (
                <li key={p.text} className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-primary/30 bg-primary/10">
                    <Check className="h-3 w-3 text-primary" />
                  </span>
                  <span className="text-sm leading-relaxed text-muted-foreground">{p.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ---------- closing call to action ---------- */}
        <section className="container px-4 py-24 lg:py-32">
          <div className="surface-raised relative overflow-hidden px-8 py-14 text-center lg:px-16">
            <div className="bloom pointer-events-none absolute inset-0" />
            <div className="relative">
              <h2 className="display-xl mx-auto max-w-2xl text-balance text-3xl lg:text-[3.25rem]">
                Your next exam has a date. Start today.
              </h2>
              <p className="mx-auto mt-4 max-w-lg text-sm text-muted-foreground">
                Create an account and pick your subjects — you'll be revising within a minute.
              </p>
              <div className="mt-8 flex justify-center">
                <Button asChild size="lg" className="sheen gap-2 h-12 px-7 text-[15px]">
                  <Link to="/auth">
                    Create your account <ArrowRight className="h-4 w-4" />
                  </Link>
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer className="border-t border-border/60">
        <div className="container flex flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row">
          <BrandLockup size={32} />
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
            <Link to="/pricing" className="transition-colors hover:text-foreground">Pricing</Link>
            <Link to="/downloads#apps" className="transition-colors hover:text-foreground">Download apps</Link>
            <Link to="/privacy" className="transition-colors hover:text-foreground">Privacy</Link>
            <Link to="/terms" className="transition-colors hover:text-foreground">Terms</Link>
            {/* The page, not a mailto: a visitor who wants to read what support
                covers (or who has no mail client) gets somewhere. */}
            <Link to="/support" className="transition-colors hover:text-foreground">
              Support
            </Link>
          </div>
        </div>

        <div className="container px-4 pb-12">
          <div className="mx-auto max-w-2xl">              <p className="inline text-sm text-muted-foreground sm:text-left">
              <span className="font-medium text-foreground">Contact</span>
              <span className="mx-2 text-muted-foreground/60">·</span>
              <a
                href="https://wa.me/966547388010?text=Hi,%20I%20reached%20you%20from%20Clutch%20Marks"
                className="font-medium text-foreground underline-offset-4 hover:text-primary"
              >
                WhatsApp: +966 54 738 8010
              </a>
              <span className="mx-2 text-muted-foreground/60">·</span>
              <a
                href={`mailto:${SITE.supportEmail}?subject=Clutch%20Marks%20feedback`}
                className="font-medium text-foreground underline-offset-4 hover:text-primary"
              >
                Email: {SITE.supportEmail}
              </a>
            </p>
          </div>
        </div>

        <div className="container px-4 pb-8">
          {/* Full-strength muted: the /70 variant failed the WCAG contrast audit. */}
          <p className="text-center text-xs text-muted-foreground sm:text-left">
            &copy; {new Date().getFullYear()} {SITE.legalName}. All rights reserved. Past paper links
            point to the official exam board sites.
          </p>
        </div>
      </footer>
    </div>
  );
}
