/**
 * The study pages' crawlable bodies.
 *
 * Regression cover for the defect measured on 2026-11-10: every one of the 855
 * prerendered study pages shipped an empty `<div id="root">` and 0 characters of
 * body text. Heads were correct and Search Console called the URLs "Submitted and
 * indexed", but the property earned 45 impressions in three months because a
 * page with no text of its own has nothing to rank for.
 *
 * These assertions run over the whole manifest rather than one hand-picked topic,
 * so a single empty row cannot slip through: a topic with no description and no
 * statements still has to produce a page with real copy and real links.
 */
import { describe, expect, it } from "vitest";
import { TOPIC_MANIFEST } from "./topicManifest.generated";
import { TOPIC_PAGE_KINDS, topicBodyHtml, topicHead } from "./topicSeo";
import { LEVEL_MANIFEST, levelBodyHtml, levelPath } from "./levelSeo";
import { COLLECTION_BODY_PATHS, STATIC_BODY_PATHS, staticBodyHtml } from "./staticPageBodies";

const textOf = (html: string) =>
  html
    .replace(/<script[\s\S]*?<\/script>/gi, " ")
    .replace(/<style[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/\s+/g, " ")
    .trim();

const linksOf = (html: string) => [...html.matchAll(/<a\s[^>]*href="([^"]+)"/g)].map((m) => m[1]);

describe("topic page bodies", () => {
  it("gives every topic page at least 400 characters of text", () => {
    const thin = TOPIC_MANIFEST.flatMap((topic) =>
      TOPIC_PAGE_KINDS.flatMap((kind) => {
        const text = textOf(topicBodyHtml(topic, kind, topic));
        return text.length < 400 ? [`${topicHead(topic, kind).path} → ${text.length} chars`] : [];
      }),
    );
    expect(thin).toEqual([]);
  });

  it("links every topic page to its siblings, its hub and the other two page kinds", () => {
    const missing = TOPIC_MANIFEST.flatMap((topic) =>
      TOPIC_PAGE_KINDS.flatMap((kind) => {
        const head = topicHead(topic, kind);
        const links = linksOf(topicBodyHtml(topic, kind, topic));
        const required = [
          "/subjects",
          `/study/${topic.subjectSlug}/${topic.level.toLowerCase()}`,
          ...TOPIC_PAGE_KINDS.filter((other) => other !== kind).map((other) => topicHead(topic, other).path),
        ];
        const absent = required.filter((path) => !links.includes(path));
        return absent.length ? [`${head.path} is missing ${absent.join(", ")}`] : [];
      }),
    );
    expect(missing).toEqual([]);
  });

  it("publishes the topic's syllabus statement titles", () => {
    const withStatements = TOPIC_MANIFEST.filter((topic) => topic.statements.length > 0);
    expect(withStatements.length).toBeGreaterThan(200);

    for (const topic of withStatements.slice(0, 25)) {
      const html = topicBodyHtml(topic, "notes", topic);
      for (const statement of topic.statements.slice(0, 3)) {
        expect(textOf(html)).toContain(statement.replace(/\s+/g, " ").trim());
      }
    }
  });

  it("escapes stored copy instead of injecting it as markup", () => {
    const hostile = {
      subjectSlug: "biology",
      subjectName: "Biology",
      level: "OL",
      topicSlug: "x",
      topicName: "<script>alert(1)</script>",
      description: 'Ampersand & a "quote" <b>tag</b>',
      statements: ["<img src=x onerror=alert(1)>"],
      updated: "2026-11-10",
      materials: 1,
      lessons: 2,
      papers: 3,
      questions: 4,
    };

    const html = topicBodyHtml(hostile, "notes", hostile);
    expect(html).not.toContain("<script>alert(1)</script>");
    expect(html).not.toContain("<img src=x");
    expect(html).toContain("&lt;script&gt;alert(1)&lt;/script&gt;");
    expect(html).toContain("&amp;");
  });

  it("counts resources without inventing them", () => {
    const bare = {
      subjectSlug: "biology",
      subjectName: "Biology",
      level: "OL",
      topicSlug: "y",
      topicName: "Cell Structure",
      description: "",
      statements: [],
      updated: "2026-11-10",
      materials: 0,
      lessons: 0,
      papers: 0,
      questions: 0,
    };
    const text = textOf(topicBodyHtml(bare, "quiz", bare));
    expect(text).toContain("Cell Structure is a topic in Biology IGCSE");
    expect(text).not.toMatch(/\b0 revision notes\b/);
    expect(text).not.toContain("What this topic covers");
  });
});

describe("subject+level hub bodies", () => {
  it("gives every hub real text and a link to every one of its topics", () => {
    const broken = LEVEL_MANIFEST.flatMap((level) => {
      const html = levelBodyHtml(level);
      const links = linksOf(html);
      const text = textOf(html);
      const problems: string[] = [];
      if (text.length < 400) problems.push(`${levelPath(level)} → ${text.length} chars`);
      const topics = TOPIC_MANIFEST.filter(
        (topic) => topic.subjectSlug === level.subjectSlug && topic.level === level.level,
      );
      const unlinked = topics.filter(
        (topic) => !links.includes(`/study/${topic.subjectSlug}/${topic.level.toLowerCase()}/${topic.topicSlug}/notes`),
      );
      if (unlinked.length) {
        problems.push(`${levelPath(level)} does not link ${unlinked.length} of its ${topics.length} topics`);
      }
      return problems;
    });
    expect(broken).toEqual([]);
  });

  it("gives every collection page text and a link to every hub", () => {
    // Measured 2026-11-10: the homepage, /lessons, /notes, /quizzes and
    // /past-papers all shipped an empty body despite being indexable.
    expect(COLLECTION_BODY_PATHS).toContain("/");
    const broken = COLLECTION_BODY_PATHS.flatMap((path) => {
      const html = staticBodyHtml(path);
      const text = textOf(html);
      const links = linksOf(html);
      const problems: string[] = [];
      if (text.length < 400) problems.push(`${path} → ${text.length} chars`);
      if (!links.includes("/subjects")) problems.push(`${path} does not link /subjects`);
      for (const level of LEVEL_MANIFEST) {
        if (!links.includes(levelPath(level))) problems.push(`${path} does not link ${levelPath(level)}`);
      }
      return problems;
    });
    expect(broken).toEqual([]);
  });

  it("returns no body for a path it has no copy for", () => {
    expect(staticBodyHtml("/settings")).toBe("");
    expect(staticBodyHtml("/notes/abc")).toBe("");
  });

  it("lists every topic the manifest holds for that level", () => {
    const level = LEVEL_MANIFEST[0];
    const topics = TOPIC_MANIFEST.filter(
      (topic) => topic.subjectSlug === level.subjectSlug && topic.level === level.level,
    );
    expect(levelBodyHtml(level)).toContain(`Topics`);
    expect(linksOf(levelBodyHtml(level)).length).toBeGreaterThanOrEqual(topics.length);
  });
});
