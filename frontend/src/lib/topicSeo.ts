/**
 * One source of truth for a topic page's crawlable fields.
 *
 * The three topic pages (/study/:slug/:level/:topic/notes|quiz|papers) are the
 * site's main body of content — 100 topics x 3 pages — and until now each page
 * built its own <title>, description and JSON-LD inline. Those literals cannot
 * be checked against the routes table, and the prerenderer had no way to know
 * what they would be, so every one of those URLs served the generic SPA shell to
 * a crawler that does not run JavaScript: same title as the homepage, no
 * canonical, no breadcrumb, and no sitemap entry at all.
 *
 * Every topic value now comes from here, and both callers use it:
 *   - plugins/prerender-seo.ts writes it into static HTML per topic page, and
 *     into sitemap.xml
 *   - the page components pass it straight to <SEOHead />
 * so the static and runtime heads for a topic URL cannot drift apart.
 *
 * The /<topic> URL also carries the level code ("ol", "as", "a2") because that
 * is what the routes use; the readable label ("IGCSE") is what a student sees
 * in the breadcrumb and what goes into the structured data.
 */
import { SITE_NAME, SITE_URL, breadcrumbJsonLd } from "./seoRoutes";
import { levelLabel } from "./levels";
import { TOPIC_MANIFEST, type TopicManifestEntry } from "./topicManifest.generated";

export type TopicPageKind = "notes" | "quiz" | "papers";

/** Order used when writing prerendered files and sitemap entries. */
export const TOPIC_PAGE_KINDS: readonly TopicPageKind[] = ["notes", "quiz", "papers"];

export interface TopicSeoInput {
  subjectSlug: string;
  subjectName: string;
  /** Level code as stored in subject_levels and used in the URL: OL | AS | A2. */
  level: string;
  topicSlug: string;
  topicName: string;
}

interface KindCopy {
  /**
   * Label in <title>. Kept short on purpose: a topic name can run to 44
   * characters, and the earlier wording ("Past Papers & Mark Schemes") pushed
   * 248 of these 300 titles past the ~70 characters a result can show, so the
   * part that matched the search was the part that got cut off.
   */
  titleLabel: string;
  /** Label the page shows in the breadcrumb, mirrored by the BreadcrumbList. */
  trailLabel: string;
  description: (ctx: CopyContext) => string;
  resourceDescription: (ctx: CopyContext) => string;
}

interface CopyContext {
  topic: string;
  subject: string;
  level: string;
}

const KIND_COPY: Record<TopicPageKind, KindCopy> = {
  notes: {
    titleLabel: "Notes",
    trailLabel: "Revision Notes",
    description: ({ topic, subject, level }) =>
      `Revision notes, topic questions and past papers for ${topic} in ${subject} ${level}.`,
    resourceDescription: ({ topic, subject, level }) =>
      `Revision notes and study materials for ${topic} in ${subject} ${level} at Clutch Marks.`,
  },
  quiz: {
    titleLabel: "Quiz",
    trailLabel: "Topic Questions",
    description: ({ topic, subject, level }) =>
      `Exam-style topic questions for ${topic} in ${subject} ${level}. Instant marking, worked answers and AI feedback.`,
    resourceDescription: ({ topic, subject, level }) =>
      `Exam-style questions for ${topic} in ${subject} ${level}, with instant marking and explanations.`,
  },
  papers: {
    titleLabel: "Papers",
    trailLabel: "Past Papers & Mark Schemes",
    description: ({ topic, subject, level }) =>
      `Past papers and mark schemes for ${topic} in ${subject} ${level}. Practise under real exam conditions with papers sorted by year.`,
    resourceDescription: ({ topic, subject, level }) =>
      `Past papers and mark schemes for ${topic} in ${subject} ${level}, organised by year and session.`,
  },
};

/**
 * The topic name to show, and to put in the head: the stored name verbatim.
 *
 * The quiz page used to title-case whatever it had, which re-cased the stored
 * name too ("Arithmetic and Place Value" became "Arithmetic And Place Value")
 * while the notes and papers pages, and the prerendered HTML for all three,
 * used the stored name as-is — so one URL shipped two different titles depending
 * on whether the crawler ran JavaScript. Only the slug fallback, for a URL
 * minted before topics had slugs, is cased up here.
 */
export function topicDisplayName(storedName: string | null | undefined, slug: string): string {
  const stored = (storedName ?? "").trim();
  if (stored) return stored;
  return slug
    .replace(/-/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase())
    .trim();
}

/** Canonical path of one of a topic's three pages. */
export function topicPath(input: TopicSeoInput, kind: TopicPageKind): string {
  return `/study/${input.subjectSlug}/${input.level.toLowerCase()}/${input.topicSlug}/${kind}`;
}

/** Path of the level page this topic sits under (its breadcrumb parent). */
export function topicCoursePath(input: TopicSeoInput): string {
  return `/study/${input.subjectSlug}/${input.level.toLowerCase()}`;
}

/** <title>, description and JSON-LD for a topic page — crawler-visible fields. */
export function topicHead(
  input: TopicSeoInput,
  kind: TopicPageKind,
): {
  path: string;
  title: string;
  description: string;
  jsonLd: Record<string, unknown>[];
  /** True for the paper list only — see the note on the returned value. */
  noindex: boolean;
} {
  const copy = KIND_COPY[kind];
  const label = levelLabel(input.level);
  const ctx: CopyContext = { topic: input.topicName, subject: input.subjectName, level: label };
  const path = topicPath(input, kind);

  return {
    // Notes and the topic quiz are public pages (2026-11-25): a signed-out
    // reader gets the topic, its questions and its options through the marketing
    // shell, so they belong in the index. The paper list is the owner's
    // exception — the archive is not a search surface, so it stays noindex.
    noindex: kind === "papers",
    path,
    // "| Clutch Marks" is dropped from neither the brand nor the topic: the topic
    // name leads (that is what a search matched), the level label qualifies it
    // ("IGCSE", not the OL code that lives in the URL), and the brand closes it.
    title: `${input.topicName} — ${copy.titleLabel} | ${input.subjectName} ${label} | ${SITE_NAME}`,
    description: copy.description(ctx),
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "LearningResource",
        name: `${input.topicName} — ${copy.trailLabel}`,
        description: copy.resourceDescription(ctx),
        url: `${SITE_URL}${path}`,
        educationalLevel: label,
        about: { "@type": "Thing", name: input.topicName },
        isPartOf: {
          "@type": "Course",
          name: `${input.subjectName} ${label}`,
          url: `${SITE_URL}${topicCoursePath(input)}`,
        },
        provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: `${SITE_URL}/` },
      },
      // Mirrors <TopicBreadcrumb>. A crumb that is not a real, reachable URL is
      // ignored (or penalised), so both the parent level page and the topic's
      // own notes page are the app's actual routes.
      breadcrumbJsonLd([
        { name: "Subjects", path: "/subjects" },
        { name: `${input.subjectName} ${label}`, path: topicCoursePath(input) },
        { name: input.topicName, path: topicPath(input, "notes") },
        { name: copy.trailLabel, path },
      ]),
    ],
  };
}

/**
 * The body of a topic page, as static HTML for the prerendered document.
 *
 * Why this exists: measured 2026-11-10, every one of the 855 study pages shipped
 * an empty `<div id="root">` — 0 characters of body text. The head was right
 * (title, description, canonical, breadcrumbs), and Search Console showed the
 * pages as "Submitted and indexed", but Google had to run JavaScript to find a
 * single word, and what it then found was the sign-in wall over a locked note.
 * A page with no text of its own has nothing to rank for.
 *
 * The text here is the topic's own: its description from the database, its
 * syllabus statement titles, and honest resource counts. None of it is gated
 * content — statement titles are public syllabus headings, and the counts are
 * numbers — so publishing it cannot hand a paid note to a crawler.
 *
 * The block sits *after* `<div id="root">`, like the `/subjects` index, because
 * React clears that element on mount. `src/main.tsx` removes it before the app
 * renders, so a visitor never sees it and it costs no layout shift; a crawler
 * that runs no JavaScript reads it as the page.
 */
export function topicBodyHtml(
  input: TopicSeoInput,
  kind: TopicPageKind,
  content: Partial<Pick<TopicManifestEntry, "description" | "statements" | "materials" | "lessons" | "papers" | "questions">> = {},
): string {
  const copy = KIND_COPY[kind];
  const label = levelLabel(input.level);
  const course = topicCoursePath(input);

  const statements = (content.statements ?? []).filter(Boolean);
  const counts: string[] = [];
  if (content.materials) counts.push(`${content.materials} revision ${content.materials === 1 ? "note" : "notes"}`);
  if (content.lessons) counts.push(`${content.lessons} ${content.lessons === 1 ? "lesson" : "lessons"}`);
  if (content.questions) counts.push(`${content.questions} exam-style ${content.questions === 1 ? "question" : "questions"}`);
  if (content.papers) counts.push(`${content.papers} past ${content.papers === 1 ? "paper" : "papers"}`);

  const intro =
    content.description?.trim() ||
    `${input.topicName} is a topic in ${input.subjectName} ${label}. This page collects the revision material, questions and past papers for it.`;

  const siblings = TOPIC_MANIFEST.filter(
    (topic) =>
      topic.subjectSlug === input.subjectSlug &&
      topic.level === input.level &&
      topic.topicSlug !== input.topicSlug,
  );

  const link = (path: string, text: string) =>
    `<li style="margin:0 0 .25rem"><a href="${escapeHtml(path)}" style="color:inherit">${escapeHtml(text)}</a></li>`;

  const kindLinks = TOPIC_PAGE_KINDS.map((other) =>
    other === kind
      ? `<li style="margin:0 0 .25rem"><strong>${escapeHtml(KIND_COPY[other].trailLabel)}</strong> (this page)</li>`
      : link(topicPath(input, other), KIND_COPY[other].trailLabel),
  ).join("\n");

  return `  <main data-prerender-body="study" id="prerender-study" style="max-width:44rem;margin:0 auto;padding:2.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#1b1b1b">
    <nav aria-label="Breadcrumb" style="font-size:.85rem;opacity:.75;margin:0 0 1rem">
      <a href="/subjects" style="color:inherit">Subjects</a> ›
      <a href="${escapeHtml(course)}" style="color:inherit">${escapeHtml(`${input.subjectName} ${label}`)}</a> ›
      <a href="${escapeHtml(topicPath(input, "notes"))}" style="color:inherit">${escapeHtml(input.topicName)}</a> ›
      <span>${escapeHtml(copy.trailLabel)}</span>
    </nav>
    <h1 style="margin:0 0 .75rem;font-size:1.6rem;line-height:1.25">${escapeHtml(`${input.topicName} — ${copy.trailLabel}`)}</h1>
    <p style="margin:0 0 1rem">${escapeHtml(intro)}</p>
    ${counts.length ? `<p style="margin:0 0 1.5rem;opacity:.8">${escapeHtml(`${input.subjectName} ${label}: ${counts.join(", ")}.`)}</p>` : ""}
    ${
      statements.length
        ? `<h2 style="font-size:1.1rem;margin:1.5rem 0 .5rem">What this topic covers</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${statements.map((title) => `<li style="margin:0 0 .25rem">${escapeHtml(title)}</li>`).join("\n")}
    </ul>`
        : ""
    }
    <h2 style="font-size:1.1rem;margin:1.5rem 0 .5rem">Study this topic</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${kindLinks}
    </ul>
    ${
      siblings.length
        ? `<h2 style="font-size:1.1rem;margin:1.5rem 0 .5rem">Other ${escapeHtml(`${input.subjectName} ${label}`)} topics</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${siblings.map((topic) => link(topicPath(topic, "notes"), topic.topicName)).join("\n")}
    </ul>`
        : ""
    }
    <p style="margin:1.5rem 0 0;font-size:.9rem;opacity:.75"><a href="/pricing" style="color:inherit">See what a plan unlocks</a> — or start with the free material in every subject.</p>
  </main>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
