/**
 * Crawlable fields for a subject+level page (/study/:subject/:level).
 *
 * These nine pages are the hub a student (and a crawler) reaches from
 * /subjects, and every topic page links back up to one. They were the last
 * public pages with no prerendered HTML: the app set their title at runtime, so
 * a crawler that does not run JavaScript read the homepage's head — and none of
 * the nine were in sitemap.xml, while all 300 of their child topic pages were.
 *
 * Same arrangement as topicSeo.ts: one source of truth, read by the page
 * component and by the build-time prerenderer, so the static and runtime heads
 * cannot drift. The set of pages comes from the topic manifest rather than a
 * second hand-maintained list, so a new subject+level cannot ship with topics
 * but without a hub page.
 */
import { SITE_NAME, SITE_URL, breadcrumbJsonLd } from "./seoRoutes";
import { levelLabel } from "./levels";
import { TOPIC_MANIFEST } from "./topicManifest.generated";
import { topicPath } from "./topicSeo";

export interface LevelSeoInput {
  subjectSlug: string;
  subjectName: string;
  /** Level code as used in the URL and stored in subject_levels: OL | AS | A2. */
  level: string;
}

/** Every subject+level pair that has topics, i.e. that has a page. */
export const LEVEL_MANIFEST: LevelSeoInput[] = [
  ...new Map(
    TOPIC_MANIFEST.map((topic) => [
      `${topic.subjectSlug}/${topic.level.toLowerCase()}`,
      { subjectSlug: topic.subjectSlug, subjectName: topic.subjectName, level: topic.level },
    ]),
  ).values(),
].sort(
  (a, b) => a.subjectSlug.localeCompare(b.subjectSlug) || a.level.localeCompare(b.level),
);

/** Canonical path of the level page. */
export function levelPath(input: LevelSeoInput): string {
  return `/study/${input.subjectSlug}/${input.level.toLowerCase()}`;
}

/** <title>, description and JSON-LD for a level page. */
export function levelHead(input: LevelSeoInput): {
  path: string;
  title: string;
  description: string;
  jsonLd: Record<string, unknown>[];
  /** Public since 2026-11-25 — the hub renders for a signed-out reader. */
  noindex: boolean;
} {
  const label = levelLabel(input.level);
  const name = `${input.subjectName} ${label}`;
  const path = levelPath(input);

  return {
    path,
    // A hub is a list of topics that anyone can open: index it. Its children's
    // notes and quiz pages are indexable too; only the paper lists are not.
    noindex: false,
    title: `${name} — ${SITE_NAME}`,
    description: `Lessons, revision materials, exams and a question bank for ${name}.`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "Course",
        name,
        description: `Lessons, revision materials, exams and a question bank for ${name}.`,
        url: `${SITE_URL}${path}`,
        inLanguage: "en",
        educationalLevel: label,
        provider: { "@type": "EducationalOrganization", name: SITE_NAME, url: `${SITE_URL}/` },
      },
      // Same trail that /subjects links through, and the same breadcrumb
      // treatment as the level's topic pages — otherwise a crawler would render
      // the subject page without the level above it.
      breadcrumbJsonLd([
        { name: "Subjects", path: "/subjects" },
        { name, path },
      ]),
    ],
  };
}

/**
 * The body of a subject+level hub, as static HTML for the prerendered document.
 *
 * Same reason as `topicBodyHtml`: the nine hubs shipped an empty `<div
 * id="root">`, so the only route to them was sitemap.xml — which is exactly what
 * Search Console reported (one hub indexed, eleven "Discovered - currently not
 * indexed", five never fetched). A hub whose only content is what JavaScript
 * draws later is not a page a crawler can rank, whatever its head says.
 *
 * The topics come from the same manifest that writes the topic pages, so this
 * list cannot drift from the site: every link here is a URL the build emitted.
 */
export function levelBodyHtml(input: LevelSeoInput): string {
  const label = levelLabel(input.level);
  const name = `${input.subjectName} ${label}`;
  const topics = TOPIC_MANIFEST.filter(
    (topic) => topic.subjectSlug === input.subjectSlug && topic.level === input.level,
  );
  const statements = topics.reduce((n, topic) => n + topic.statements.length, 0);

  const intro = `${name} at Clutch Marks: ${topics.length} topics, each with its own revision notes, exam-style questions and past papers.`;

  return `  <main data-prerender-body="level" id="prerender-level" style="max-width:44rem;margin:0 auto;padding:2.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#1b1b1b">
    <nav aria-label="Breadcrumb" style="font-size:.85rem;opacity:.75;margin:0 0 1rem">
      <a href="/subjects" style="color:inherit">Subjects</a> › <span>${escapeHtml(name)}</span>
    </nav>
    <h1 style="margin:0 0 .75rem;font-size:1.6rem;line-height:1.25">${escapeHtml(name)}</h1>
    <p style="margin:0 0 1rem">${escapeHtml(intro)}</p>
    ${statements ? `<p style="margin:0 0 1.5rem;opacity:.8">The specification splits this course into ${statements} syllabus points, each mapped to the questions that test it.</p>` : ""}
    <h2 style="font-size:1.1rem;margin:1.5rem 0 .5rem">Topics</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${topics
  .map(
    (topic) =>
      `      <li style="margin:0 0 .35rem"><a href="${escapeHtml(topicPath(topic, "notes"))}" style="color:inherit">${escapeHtml(topic.topicName)}</a>${topic.description ? ` <span style="opacity:.75">— ${escapeHtml(topic.description.slice(0, 180))}</span>` : ""}${topic.questions ? ` <span style="opacity:.65">— ${topic.questions} questions</span>` : ""}</li>`,
  )
  .join("\n")}
    </ul>
    <p style="margin:1.5rem 0 0;font-size:.9rem;opacity:.75"><a href="/subjects" style="color:inherit">All subjects and levels</a></p>
  </main>`;
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}
