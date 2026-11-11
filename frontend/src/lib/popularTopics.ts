/**
 * The popular topic pages, as data and as static markup.
 *
 * Why it exists. The five collection pages (`/`, `/lessons`, `/notes`,
 * `/quizzes`, `/past-papers`) each listed a sample of 18 topics inside their own
 * copy, sorted by question count alone. That meant the same 18 links on all five
 * pages, including, on `/past-papers`, topics with no past papers at all — and
 * four hand-written link lists that nobody had a reason to keep honest. Meanwhile
 * Search Console showed study pages whose only referring URL was `sitemap.xml`,
 * which is the shape of a site a crawler has to be told about rather than one it
 * can walk.
 *
 * So the ranking lives here once, derived from `TOPIC_MANIFEST` at build time:
 * no database call, no hand-kept list, and a topic that gains material or
 * questions moves up on the next build. Each page ranks by the resource it is
 * about, so `/quizzes` links topics that have questions and `/past-papers` links
 * topics that have papers — a link that leads somewhere useful, which is also
 * what makes it worth following.
 *
 * No React and no Supabase: `plugins/prerender-seo.ts` imports this module
 * through `staticPageBodies.ts`.
 */
import { levelLabel } from "./levels";
import { TOPIC_MANIFEST, type TopicManifestEntry } from "./topicManifest.generated";
import { topicPath } from "./topicSeo";

/** Which collection page a list is for. */
export type PopularTopicSurface = "home" | "notes" | "lessons" | "quizzes" | "past-papers";

/** How many links a list carries. One number, so the copy cannot drift per page. */
export const POPULAR_TOPIC_LIMIT = 18;

export interface PopularTopic {
  /** Canonical notes URL — the topic's landing page. */
  path: string;
  topicName: string;
  subjectName: string;
  subjectSlug: string;
  level: string;
  /** "IGCSE", "AS Level", "A2 Level" — what a reader sees, not the URL code. */
  levelLabel: string;
  /** The count this surface ranks by, kept so the pages and tests can explain the order. */
  score: number;
}

/**
 * How many of the resource this surface is about a topic has.
 *
 * `/` is unsorted by nature, so it counts everything: a topic with notes and
 * questions and papers is the one worth a stranger's first click.
 */
function scoreOf(topic: TopicManifestEntry, surface: PopularTopicSurface): number {
  switch (surface) {
    case "notes":
      return topic.materials;
    case "lessons":
      return topic.lessons;
    case "quizzes":
      return topic.questions;
    case "past-papers":
      return topic.papers;
    default:
      return topic.materials + topic.lessons + topic.questions + topic.papers;
  }
}

/**
 * The surface's topics, best first.
 *
 * A topic with none of the surface's resource is left out rather than listed at
 * the bottom: "Past papers for a topic that has none" is a dead end, and on a
 * page whose job is to hand a crawler its next request, a dead end is worse than
 * a shorter list. Ties fall back to the counts in a fixed order and finally to
 * the slugs, so two builds of the same manifest cannot disagree about the list.
 */
export function popularTopics(
  surface: PopularTopicSurface,
  limit: number = POPULAR_TOPIC_LIMIT,
): PopularTopic[] {
  return TOPIC_MANIFEST.map((topic) => ({ topic, score: scoreOf(topic, surface) }))
    .filter(({ score }) => score > 0)
    .sort(
      (a, b) =>
        b.score - a.score ||
        b.topic.questions - a.topic.questions ||
        b.topic.materials - a.topic.materials ||
        b.topic.papers - a.topic.papers ||
        b.topic.lessons - a.topic.lessons ||
        a.topic.topicName.localeCompare(b.topic.topicName) ||
        a.topic.subjectSlug.localeCompare(b.topic.subjectSlug) ||
        a.topic.level.localeCompare(b.topic.level) ||
        a.topic.topicSlug.localeCompare(b.topic.topicSlug),
    )
    .slice(0, limit)
    .map(({ topic, score }) => ({
      path: topicPath(topic, "notes"),
      topicName: topic.topicName,
      subjectName: topic.subjectName,
      subjectSlug: topic.subjectSlug,
      level: topic.level,
      levelLabel: levelLabel(topic.level),
      score,
    }));
}

/** The homepage's list — the same ranking the prerendered homepage uses. */
export const POPULAR_TOPICS: PopularTopic[] = popularTopics("home");

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/**
 * A list of topic links as plain HTML.
 *
 * Takes the list rather than a surface so it can be rendered from anything —
 * including a test with names full of markup, which is the only way to prove the
 * escaping holds. Inline styles only: this is read before any script or
 * stylesheet has necessarily loaded.
 */
export function renderPopularTopicList(topics: PopularTopic[]): string {
  return `    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${topics
  .map(
    (topic) =>
      `      <li style="margin:0 0 .3rem"><a href="${escapeHtml(topic.path)}" style="color:inherit">${escapeHtml(topic.topicName)}</a> <span style="opacity:.65">— ${escapeHtml(`${topic.subjectName} ${topic.levelLabel}`)}</span></li>`,
  )
  .join("\n")}
    </ul>`;
}

/** The surface's list as HTML, ready to sit under its heading. */
export function popularTopicsHtml(
  surface: PopularTopicSurface,
  limit: number = POPULAR_TOPIC_LIMIT,
): string {
  return renderPopularTopicList(popularTopics(surface, limit));
}
