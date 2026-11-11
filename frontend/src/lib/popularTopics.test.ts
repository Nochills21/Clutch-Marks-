/**
 * The popular-topic lists the collection pages hand to crawlers.
 *
 * The defect these cover: study pages whose only referring URL was
 * `sitemap.xml`. The five collection pages did link 18 topics, but from their own
 * copy, ranked by question count on every page — so `/past-papers` advertised
 * topics with no past papers and the same 18 URLs did all the work.
 *
 * The assertions run over the whole manifest, not one hand-picked topic, so a
 * topic with an empty count cannot slip into a list, and a build picks up new
 * material without anyone editing a link.
 */
import { describe, expect, it } from "vitest";
import { TOPIC_MANIFEST } from "./topicManifest.generated";
import { COLLECTION_BODY_PATHS, staticBodyHtml } from "./staticPageBodies";
import {
  POPULAR_TOPICS,
  POPULAR_TOPIC_LIMIT,
  popularTopics,
  popularTopicsHtml,
  renderPopularTopicList,
  type PopularTopicSurface,
} from "./popularTopics";

const SURFACES: PopularTopicSurface[] = ["home", "notes", "lessons", "quizzes", "past-papers"];

/** The surface each collection page must rank by, keyed by its route. */
const PAGE_SURFACE: Record<string, PopularTopicSurface> = {
  "/": "home",
  "/notes": "notes",
  "/lessons": "lessons",
  "/quizzes": "quizzes",
  "/past-papers": "past-papers",
};

const linksOf = (html: string) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1]);

describe("popular topics", () => {
  it("returns a full list for every surface", () => {
    for (const surface of SURFACES) {
      const list = popularTopics(surface);
      expect(list.length, `${surface} only listed ${list.length} topics`).toBe(POPULAR_TOPIC_LIMIT);
    }
  });

  it("ranks by the resource the page is about, then deterministically", () => {
    for (const surface of SURFACES) {
      const list = popularTopics(surface);
      const scores = list.map((topic) => topic.score);
      expect(scores, `${surface} is not sorted by its own count`).toEqual(
        [...scores].sort((a, b) => b - a),
      );
      // Same manifest, same list: a ranking with an unstable tie-break would put
      // a different 18 URLs in the prerendered HTML on each build.
      expect(popularTopics(surface).map((topic) => topic.path)).toEqual(list.map((topic) => topic.path));
    }
  });

  it("only lists topics that have the resource, and counts it honestly", () => {
    const expected = {
      home: () => true,
      notes: (t: (typeof TOPIC_MANIFEST)[number]) => t.materials > 0,
      lessons: (t: (typeof TOPIC_MANIFEST)[number]) => t.lessons > 0,
      quizzes: (t: (typeof TOPIC_MANIFEST)[number]) => t.questions > 0,
      "past-papers": (t: (typeof TOPIC_MANIFEST)[number]) => t.papers > 0,
    } as const;

    for (const surface of SURFACES) {
      for (const entry of popularTopics(surface)) {
        const topic = TOPIC_MANIFEST.find(
          (t) => t.subjectSlug === entry.subjectSlug && t.level === entry.level && t.topicName === entry.topicName,
        );
        expect(topic, `${entry.path} is not in the manifest`).toBeDefined();
        expect(expected[surface](topic!), `${entry.path} has none of ${surface}`).toBe(true);
      }
    }
  });

  it("links a unique, real topic page per entry", () => {
    for (const surface of SURFACES) {
      const paths = popularTopics(surface).map((topic) => topic.path);
      expect(new Set(paths).size, `${surface} repeats a URL`).toBe(paths.length);
      for (const path of paths) {
        expect(path).toMatch(/^\/study\/[a-z0-9-]+\/(ol|igcse|as|a2)\/[a-z0-9-]+\/notes$/);
        const [, subjectSlug, level, topicSlug] = path.split("/").filter(Boolean);
        const inManifest = TOPIC_MANIFEST.some(
          (topic) =>
            topic.subjectSlug === subjectSlug &&
            topic.level.toLowerCase() === level &&
            topic.topicSlug === topicSlug,
        );
        expect(inManifest, `${path} is not a topic the build prerenders`).toBe(true);
      }
    }
  });

  it("escapes a topic name instead of writing it as markup", () => {
    const html = renderPopularTopicList([
      {
        path: '/study/biology/ol/x/notes" onmouseover="alert(1)',
        topicName: "<script>alert(1)</script>",
        subjectName: 'Ampersand & "quote"',
        subjectSlug: "biology",
        level: "OL",
        levelLabel: "IGCSE",
        score: 1,
      },
    ]);
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).not.toContain('onmouseover="alert(1)"');
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("Ampersand &amp; &quot;quote&quot;");
  });

  it("puts each collection page's list into its prerendered body", () => {
    expect(COLLECTION_BODY_PATHS.sort()).toEqual(Object.keys(PAGE_SURFACE).sort());
    for (const [path, surface] of Object.entries(PAGE_SURFACE)) {
      const links = linksOf(staticBodyHtml(path));
      const missing = popularTopics(surface)
        .map((topic) => topic.path)
        .filter((topicPath) => !links.includes(topicPath));
      expect(missing, `${path} does not link ${missing.join(", ")}`).toEqual([]);
    }
  });

  it("keeps the homepage's rendered list and its static copy identical", () => {
    // The homepage renders POPULAR_TOPICS in React and ships the prerendered copy
    // for crawlers; two orderings would mean a visitor and a crawler read
    // different pages.
    expect(linksOf(popularTopicsHtml("home"))).toEqual(POPULAR_TOPICS.map((topic) => topic.path));
  });
});
