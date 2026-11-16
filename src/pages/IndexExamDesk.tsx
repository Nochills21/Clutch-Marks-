// Exam Desk home — the front door for the Exam Desk interface.
//
// Paper is content; the screen is a desk. The hero is a real exam question with
// a mark scheme you can reveal, not a product screenshot. The subject list is an
// exam index, not three identical cards. Counts are floors from the live
// estate, and every link is a real route.
import { useState } from "react";
import { Link } from "react-router-dom";
import { BrandLockup } from "@/components/BrandMark";
import { SEOHead } from "@/components/SEOHead";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { POPULAR_TOPICS } from "@/lib/popularTopics";
import { SITE } from "@/lib/site";
import { PUBLISHED_SUBJECTS } from "@/lib/subjectCatalogue";
import { SUBJECT_HUBS } from "@/lib/subjectHubs";
import {
  Archive,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  Brain,
  ChevronRight,
  Timer,
} from "lucide-react";

const LEVEL_WORD: Record<string, string> = {
  OL: "IGCSE",
  IGCSE: "IGCSE",
  AS: "AS",
  A2: "A2",
};

/**
 * One row per subject family, with a real hub for every level the catalogue
 * carries. The hubs are the same objects `/subjects` renders, so the front door
 * cannot link to a level nobody can open.
 */
const SUBJECT_ROWS = PUBLISHED_SUBJECTS.map((subject) => {
  const hubs = SUBJECT_HUBS.filter((hub) => subject.slugs.includes(hub.subjectSlug));
  const levels = [...new Set(subject.levels.map((level) => LEVEL_WORD[level] ?? level))];
  return {
    ...subject,
    path: hubs[0]?.path ?? "/subjects",
    levels: levels.map((level) => ({
      label: level,
      path:
        hubs.find((hub) => (LEVEL_WORD[hub.level] ?? hub.level) === level)?.path ??
        hubs[0]?.path ??
        "/subjects",
    })),
  };
});

const LEDGER = [
  { value: "06", label: "subjects", detail: "Maths to English" },
  { value: "227", label: "topics", detail: "IGCSE to A2" },
  { value: "6,600+", label: "questions", detail: "Marked against the scheme" },
  { value: "1,400+", label: "past papers", detail: "Board papers and mark schemes" },
];

const TOOLS = [
  {
    index: "01",
    icon: BookOpen,
    title: "Read the topic",
    body: "Syllabus-matched notes that stop where the specification stops. Part of the full plan.",
    link: "Open the notes library",
    to: "/notes",
    wide: true,
  },
  {
    index: "02",
    icon: Timer,
    title: "Answer under time",
    body: "Topic questions and practice sets, marked instantly with the working shown.",
    link: "Start practising",
    to: "/practice",
    wide: false,
  },
  {
    index: "03",
    icon: Archive,
    title: "Check the scheme",
    body: "Past papers from 2015 onwards, linked to the board's own paper and mark scheme.",
    link: "Browse past papers",
    to: "/past-papers",
    wide: false,
  },
  {
    index: "04",
    icon: Brain,
    title: "Know what is weak",
    body: "Progress follows the topics you actually attempted, so the next revision hour starts in the right place.",
    link: "See your progress",
    to: "/progress",
    wide: true,
  },
];

function MarkSchemeQuestion() {
  const [open, setOpen] = useState(false);

  return (
    <aside className="exam-question" aria-labelledby="hero-question">
      <div className="exam-question-head">
        <span>Question 01</span>
        <span>0580 · Paper 4</span>
      </div>
      <p className="exam-question-topic">Kinematics</p>
      <p id="hero-question" className="exam-question-stem">
        A car accelerates uniformly from rest to <strong>24 m/s</strong> in{" "}
        <strong>8.0 s</strong>. Calculate the distance travelled.
      </p>
      <div className="exam-question-marks">
        <span>2 marks</span>
        <span>Show your working</span>
      </div>

      <button
        type="button"
        className="exam-reveal"
        aria-expanded={open}
        aria-controls="hero-mark-scheme"
        onClick={() => setOpen((value) => !value)}
      >
        <span>{open ? "Hide mark scheme" : "Show mark scheme"}</span>
        <ChevronRight aria-hidden="true" />
      </button>

      {open && (
        <div id="hero-mark-scheme" className="exam-mark-scheme" aria-live="polite">
          <p className="exam-mark-scheme-title">Mark scheme</p>
          <p>
            <span>1</span> Average velocity = (0 + 24) ÷ 2 = 12 m/s
          </p>
          <p>
            <span>1</span> Distance = 12 × 8.0 = 96 m
          </p>
        </div>
      )}

      <p className="exam-question-foot">
        <span>Examiner's note</span> Average velocity is enough here; no SUVAT
        rearrangement needed.
      </p>
    </aside>
  );
}

export default function IndexExamDesk() {
  return (
    <div className="exam-home">
      <SEOHead path="/" />

      <header className="exam-topbar" data-exam-chrome>
        <div className="exam-wrap exam-topbar-inner">
          <Link to="/" className="min-w-0 shrink-0">
            <BrandLockup size={34} subtitle="Study platform" />
          </Link>
          <nav className="exam-nav" aria-label="Primary">
            <Link to="/subjects" className="exam-nav-link">
              Subjects
            </Link>
            <Link to="/past-papers" className="exam-nav-link">
              Past papers
            </Link>
            <Link to="/pricing" className="exam-nav-link">
              Pricing
            </Link>
          </nav>
          <div className="exam-topbar-actions">
            <ThemeToggle />
            <Button asChild variant="ghost" size="sm" className="exam-topbar-login">
              <Link to="/auth">Log in</Link>
            </Button>
            <Button asChild size="sm" className="exam-action gap-1.5">
              <Link to="/auth">
                <span className="exam-start-long">Start free</span>
                <span className="exam-start-short">Start</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </header>

      <main className="exam-desk">
        <section className="exam-wrap exam-hero">
          <div className="exam-hero-copy">
            <p className="exam-kicker">IGCSE · AS · A2 — exams 2026</p>
            <h1>
              Know what the <em>examiner</em> wants.
            </h1>
            <p className="exam-hero-lede">
              Notes, exam-style questions and past papers for Cambridge, Edexcel
              and OxfordAQA — marked against the scheme, not a feeling.
            </p>
            <div className="exam-hero-actions">
              <Button asChild size="lg" className="exam-action h-12 gap-2 px-6">
                <Link to="/auth">
                  Start revising <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild size="lg" variant="outline" className="h-12 px-6">
                <Link to="/subjects">Browse the subject index</Link>
              </Button>
            </div>
            <Link to="/downloads#apps" className="exam-inline-link mt-4">
              Download the Android &amp; Windows apps <ArrowRight aria-hidden="true" />
            </Link>
            <p className="exam-fineprint">
              <span>Past papers free</span> Notes, lessons and quizzes are part of
              the full plan. No card required to browse.
            </p>
          </div>
          <MarkSchemeQuestion />
        </section>

        <section className="exam-ledger" aria-label="What the desk covers">
          <div className="exam-wrap exam-ledger-inner">
            {LEDGER.map((item) => (
              <div key={item.label} className="exam-ledger-item">
                <span className="exam-ledger-value">{item.value}</span>
                <span className="exam-ledger-label">{item.label}</span>
                <span className="exam-ledger-detail">{item.detail}</span>
              </div>
            ))}
          </div>
        </section>

        <section
          id="subjects"
          className="exam-wrap exam-section"
          aria-labelledby="subject-index-title"
        >
          <div className="exam-section-head">
            <div>
              <p className="exam-kicker">Subject index</p>
              <h2 id="subject-index-title" className="exam-title">
                Start with your subject.
              </h2>
            </div>
            <p className="exam-section-note">
              Every level has its own topic list, notes, question bank and paper
              archive. Pick the one you are sitting.
            </p>
          </div>

          <div className="exam-subject-list">
            <div className="exam-subject-list-head" aria-hidden="true">
              <span>No.</span>
              <span>Subject</span>
              <span>Levels</span>
              <span />
            </div>
            {SUBJECT_ROWS.map((subject, index) => (
              <div key={subject.family} className="exam-subject-row">
                <span className="exam-row-index">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <Link to={subject.path} className="exam-row-name">
                  {subject.label}
                </Link>
                <div className="exam-row-levels">
                  {subject.levels.map((level) => (
                    <Link
                      key={level.label}
                      to={level.path}
                      className="exam-level-chip"
                    >
                      {level.label}
                    </Link>
                  ))}
                </div>
                <Link
                  to={subject.path}
                  className="exam-row-arrow"
                  aria-label={`Open ${subject.label}`}
                >
                  <ArrowUpRight aria-hidden="true" />
                </Link>
              </div>
            ))}
          </div>
        </section>

        <section className="exam-wrap exam-section" aria-labelledby="desk-title">
          <div className="exam-section-head">
            <div>
              <p className="exam-kicker">On the desk</p>
              <h2 id="desk-title" className="exam-title">
                Not a dashboard. A working desk.
              </h2>
            </div>
            <p className="exam-section-note">
              Four instruments, in the order you actually use them.
            </p>
          </div>

          <div className="exam-tools">
            {TOOLS.map((tool) => (
              <article
                key={tool.title}
                className={`exam-tool ${tool.wide ? "exam-tool-wide" : "exam-tool-narrow"}`}
              >
                <div className="exam-tool-head">
                  <span className="exam-tool-index">{tool.index}</span>
                  <tool.icon aria-hidden="true" />
                </div>
                <h3>{tool.title}</h3>
                <p>{tool.body}</p>
                <Link to={tool.to} className="exam-tool-link">
                  {tool.link} <ArrowRight aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>
        </section>

        <section className="exam-band">
          <div className="exam-wrap exam-section">
            <div className="exam-section-head">
              <div>
                <p className="exam-kicker">Most studied</p>
                <h2 className="exam-title">The pages students open first.</h2>
              </div>
              <Link to="/subjects" className="exam-inline-link">
                Every subject and level <ArrowRight aria-hidden="true" />
              </Link>
            </div>

            <ol className="exam-topic-list">
              {POPULAR_TOPICS.slice(0, 8).map((topic, index) => (
                <li key={topic.path}>
                  <Link to={topic.path} className="exam-topic-link">
                    <span className="exam-topic-index">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <span className="exam-topic-name">{topic.topicName}</span>
                    <span className="exam-topic-meta">
                      {topic.subjectName} · {topic.levelLabel}
                    </span>
                    <ArrowUpRight className="exam-topic-arrow" aria-hidden="true" />
                  </Link>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="exam-wrap exam-close">
          <div className="exam-close-inner">
            <div>
              <p className="exam-kicker">Your next paper</p>
              <h2 className="exam-close-title">
                Sit it knowing exactly what is coming.
              </h2>
              <p className="exam-close-copy">
                Pick your subjects, open a topic and start with the mark scheme
                in view. The rest follows.
              </p>
            </div>
            <Button asChild size="lg" className="exam-close-action h-12 gap-2 px-6">
              <Link to="/auth">
                Create your account <ArrowRight className="h-4 w-4" />
              </Link>
            </Button>
          </div>
        </section>
      </main>

      <footer className="exam-footer">
        <div className="exam-wrap exam-footer-top">
          <BrandLockup size={32} />
          <nav className="exam-footer-links" aria-label="Footer">
            <Link to="/pricing">Pricing</Link>
            <Link to="/downloads#apps">Download apps</Link>
            <Link to="/privacy">Privacy</Link>
            <Link to="/terms">Terms</Link>
            <a href={`mailto:${SITE.supportEmail}`}>Support</a>
          </nav>
        </div>
        <div className="exam-wrap exam-footer-bottom">
          <p>
            © {new Date().getFullYear()} {SITE.legalName}. All rights reserved.
          </p>
          <p>Past paper links point to the official exam board sites.</p>
        </div>
      </footer>
    </div>
  );
}
