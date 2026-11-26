// Cross-checks the crawler-facing pieces against each other.
//
// The audit that produced this file found three defects that no single file
// looked wrong on its own:
//   1. the SPA shell (index.html) hard-coded a canonical to "/", so every URL
//      without its own prerendered file claimed to be a copy of the homepage;
//   2. robots.txt disallowed /auth, which blocked the crawl and therefore hid
//      the noindex on that page — the two rules fought, and the wrong one won;
//   3. nothing tied public/sitemap.xml to the routes that are actually
//      indexable, so the sitemap and the route list could drift apart silently.
//
// Each test below encodes one of the rules so the same class of bug cannot come
// back without failing the suite.
import { existsSync, readFileSync, readdirSync } from "fs";
import { readFile } from "fs/promises";
import { describe, it, expect } from "vitest";
import { FAQ_ITEMS, ROUTE_META, ROBOTS_INDEX, SITE_URL, getRouteMeta, headFor } from "./seoRoutes";
import { liveSocials } from "./socials";
import {
  PUBLISHED_SUBJECTS,
  levelPhrase,
  subjectCoverage,
  subjectList,
} from "./subjectCatalogue";
import { SPA_FALLBACK_PATH, SPA_FALLBACK_ROBOTS } from "./spaRoutes";
import { LEVELS, levelLabel } from "./levels";
import { TOPIC_MANIFEST } from "./topicManifest.generated";
import { TOPIC_PAGE_KINDS, topicDisplayName, topicHead } from "./topicSeo";
import { LEVEL_MANIFEST, levelHead, levelPath } from "./levelSeo";
import { PAST_PAPER_PAGE_MANIFEST } from "./pastPaperPageManifest.generated";
import { paperHead } from "./paperSeo";
import { STATIC_HUB_INDEX_ID, SUBJECT_HUB_GROUPS, subjectHubIndexHtml } from "./subjectHubs";

const root = process.cwd();
const read = (p: string) => readFileSync(root + p, "utf8");

// Comments stripped, so documenting the rule cannot trip the rule: the note in
// index.html explains why there is no canonical link, and it quotes the tag.
const shell = () => read("/index.html").replace(/<!--[\s\S]*?-->/g, "");
const robots = () => read("/public/robots.txt");
const sitemapUrls = () =>
  [...read("/public/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);

const isPlaceholder = (path: string) => path.includes(":");

/** The tag kinds the app itself writes, and therefore has to be able to remove. */
const REPLACED_BY_APP =
  /<(?:link[^>]+rel="canonical"|meta[^>]+name="(?:description|robots)"|meta[^>]+property="og:|meta[^>]+name="twitter:|script[^>]+application\/ld\+json)/i;

/** HTML-escape the way plugins/prerender-seo.ts does, for head comparisons. */
const attr = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Every topic page the site publishes, from the committed manifest. */
const topicPaths = () =>
  TOPIC_MANIFEST.flatMap((t) => TOPIC_PAGE_KINDS.map((kind) => topicHead(t, kind).path));

/** Every subject+level hub page, derived from the same manifest. */
const levelPaths = () => LEVEL_MANIFEST.map((level) => levelPath(level));

/** Every permanent paper page. */
const paperPaths = () => PAST_PAPER_PAGE_MANIFEST.map((paper) => paperHead(paper).path);

describe("the SPA shell", () => {
  it("does not claim a canonical for every route it is served for", () => {
    // The shell is the fallback for any URL with no page of its own (404s,
    // /study/... paths). A canonical here says "all of those are the homepage",
    // which is a consolidation signal Google acts on.
    expect(shell()).not.toMatch(/<link[^>]+rel="canonical"/i);
    expect(shell()).not.toMatch(/property="og:url"/i);
  });

  it("still ships the shared icons and verification tags", () => {
    expect(shell()).toMatch(/rel="icon"/);
    expect(shell()).toMatch(/rel="manifest"/);
    expect(shell()).toMatch(/google-site-verification/);
  });
});

// The document the host serves for every URL it has no page for — the admin
// console, a lesson's notes, a dead topic slug, a typo. Read from dist, because
// that artifact is what a crawler receives; the shell in index.html is only its
// source. Until this was separated, that document *was* the homepage: indexable,
// with the homepage title and a canonical pointing at `/`.
//
// These need `npm run build` first, like the other dist-reading suites.
describe("the SPA fallback document", () => {
  const fallback = () => read(`/dist${SPA_FALLBACK_PATH}`);

  it("is noindex, so a route with no prerendered file cannot be indexed", () => {
    // Attributable order is not fixed: the prerenderer tags the tags it writes
    // (data-seo="prerender") so the app can drop them, so the marker sits before
    // `name` and a `<meta name="robots"` pattern would miss all of them.
    const tags = fallback().match(/<meta\s[^>]*name="robots"[^>]*>/gi) ?? [];
    expect(tags, "the fallback needs exactly one robots meta").toHaveLength(1);
    expect(tags[0]).toContain(`content="${SPA_FALLBACK_ROBOTS}"`);
  });

  it("claims no canonical and no og:url across the many URLs it answers", () => {
    expect(fallback()).not.toMatch(/<link[^>]+rel="canonical"/i);
    expect(fallback()).not.toMatch(/property="og:url"/i);
  });

  it("keeps the brand's shared head, so a dead link still previews as the site", () => {
    expect(fallback()).toMatch(/rel="icon"/);
    expect(fallback()).toMatch(/name="twitter:card"/);
  });

  it("leaves the homepage itself indexable", () => {
    // The other half of the change: only the document for URLs *without* a page
    // went noindex. If `/` followed it, the whole site would drop out.
    expect(read("/dist/index.html")).toContain(`content="${ROBOTS_INDEX}"`);
  });
});

describe("sitemap", () => {
  it("lists the indexable routes and nothing else", () => {
    const listed = new Set(sitemapUrls().map((u) => new URL(u).pathname));

    for (const path of listed) {
      const meta = ROUTE_META.find((m) => m.path === path);
      expect(meta, `${path} is in the sitemap but not in ROUTE_META`).toBeDefined();
      expect(meta?.noindex, `${path} is noindex but still in the sitemap`).toBeFalsy();
    }
  });

  it("covers every indexable route that has a real page", () => {
    // Parameterised routes are generated per topic/subject by the build, so the
    // checked-in sitemap cannot list them; every literal route must be here.
    const expected = ROUTE_META.filter((m) => !m.noindex && !isPlaceholder(m.path))
      .map((m) => m.path)
      .sort();
    const listed = sitemapUrls()
      .map((u) => new URL(u).pathname)
      .sort();
    expect(listed).toEqual(expected);
  });

  it("gives every entry a real lastmod date", () => {
    const entries = read("/public/sitemap.xml").match(/<url>[\s\S]*?<\/url>/g) ?? [];
    expect(entries.length).toBeGreaterThan(0);
    for (const entry of entries) {
      const lastmod = entry.match(/<lastmod>([^<]+)<\/lastmod>/)?.[1];
      expect(lastmod, `missing lastmod in ${entry.slice(0, 60)}`).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      // A future date reads as a lie to a crawler and gets ignored.
      expect(new Date(lastmod as string).getTime()).toBeLessThanOrEqual(Date.now() + 86_400_000);
    }
  });
});

describe("robots.txt", () => {
  it("never disallows a URL it expects Google to read a noindex from", () => {
    const disallowed = [...robots().matchAll(/^Disallow:\s*(\S+)/gm)].map((m) => m[1].trim());
    const noindexed = ROUTE_META.filter((m) => m.noindex).map((m) => m.path);

    for (const path of noindexed) {
      expect(
        disallowed.includes(path),
        `${path} is noindex but Disallowed in robots.txt — the Disallow wins and the noindex is never read`,
      ).toBe(false);
    }
  });

  it("points at the canonical sitemap and allows the crawl", () => {
    expect(robots()).toContain("Sitemap: https://clutchmarks.study/sitemap.xml");
    expect(robots()).toMatch(/User-agent: \*/);
    expect(robots()).toMatch(/Allow: \//);
  });
});

// These read the build output, like the other suites that inspect dist/. They are
// also the browser-behaviour guard: a prerendered tag with no marker is a tag the
// app cannot remove, and it would survive as a duplicate in the live DOM.
describe("prerendered pages", () => {
  const pages = () => {
    const dirs = [""];
    for (const meta of ROUTE_META) {
      if (meta.path === "/" || isPlaceholder(meta.path)) continue;
      dirs.push(meta.path.replace(/^\//, ""));
    }
    return dirs
      .map((d) => (d ? `dist/${d}/index.html` : "dist/index.html"))
      .filter((p) => existsSync(root + "/" + p))
      .map((p) => ({ path: p, html: read("/" + p) }));
  };

  it("emits exactly one canonical per page", () => {
    const rendered = pages();
    expect(rendered.length).toBeGreaterThan(10);
    for (const { path, html } of rendered) {
      const canonicals = html.match(/<link[^>]+rel="canonical"/gi) ?? [];
      expect(canonicals.length, `${path} should have one canonical`).toBe(1);
    }
  });

  it("marks every head tag it writes so the app can replace it", () => {
    // Only the tag kinds React also writes matter: those are the ones that would
    // end up duplicated in the live DOM. The shell's own tags (author, icons,
    // manifest, Vite's modulepreload/stylesheet links) are not per-route, are not
    // replaced by Helmet, and must NOT carry the marker.
    for (const { path, html } of pages()) {
      const unmarked = perRouteUnmarked(html);
      expect(unmarked, `${path} has per-route tags the app cannot remove`).toEqual([]);
    }
  });
});

/** Per-route head tags in `html` that the app could not remove at runtime. */
function perRouteUnmarked(html: string): string[] {
  const head = html.slice(0, html.indexOf("</head>"));
  return [
    ...head.matchAll(/<(?:meta|link)[^>]*>/gi),
    ...head.matchAll(/<script type="application\/ld\+json"[^>]*>/gi),
  ]
    .map((m) => m[0])
    .filter((tag) => REPLACED_BY_APP.test(tag))
    .filter((tag) => !tag.includes('data-seo="prerender"'));
}

// ---- Study pages (subject+level hubs and their topic pages) ---------------
// The 309 /study/... pages are the site's actual content, and until this work
// the build left every one of them on the generic SPA shell: the homepage's
// title, no canonical, no breadcrumb, and no sitemap entry, for any crawler that
// does not execute JavaScript. These checks tie the four pieces together — the
// committed manifest (which topics exist), the ROUTE_META templates (how the
// wording is shaped), the emitted HTML and the shipped sitemap — so a missing or
// drifted page fails here instead of shipping.
describe("study pages", () => {
  it("lists a well-formed manifest entry per topic", () => {
    expect(TOPIC_MANIFEST.length).toBeGreaterThan(50);
    for (const topic of TOPIC_MANIFEST) {
      expect(topic.subjectSlug, "subject slug").toMatch(/^[a-z0-9-]+$/);
      expect(topic.topicSlug, `${topic.subjectSlug} topic slug`).toMatch(/^[a-z0-9-]+$/);
      expect(LEVELS, `${topic.subjectSlug}/${topic.topicSlug} level`).toContain(topic.level);
      expect(topic.topicName.length, `${topic.topicSlug} name`).toBeGreaterThan(1);
    }

    const paths = topicPaths();
    expect(new Set(paths).size, "two topics share a page path").toBe(paths.length);
  });

  it("gives every subject+level with topics a hub page", () => {
    // The hub list is derived from the topic manifest on purpose: a level that
    // gains topics cannot end up with pages but no hub.
    expect(LEVEL_MANIFEST.length).toBeGreaterThan(5);
    for (const level of LEVEL_MANIFEST) {
      expect(LEVELS, `${level.subjectSlug} level`).toContain(level.level);
      expect(
        TOPIC_MANIFEST.some(
          (t) => t.subjectSlug === level.subjectSlug && t.level === level.level,
        ),
        `${level.subjectSlug}/${level.level} has no topics`,
      ).toBe(true);
    }
    const paths = levelPaths();
    expect(new Set(paths).size, "two levels share a page path").toBe(paths.length);
    // The segment is the level code lowercased, so the allowed set comes from
    // the vocabulary itself (OL, IGCSE, AS, A2) rather than a hardcoded subset
    // that silently goes stale when a level like IGCSE joins.
    const levelSegment = LEVELS.map((l) => l.toLowerCase()).join("|");
    for (const path of paths) {
      expect(path, "level path shape").toMatch(new RegExp(`^/study/[a-z0-9-]+/(${levelSegment})$`));
    }

    // Every topic page must sit under a hub page that is actually emitted:
    // a topic whose level has no hub would be reachable only from the sitemap.
    for (const topic of topicPaths()) {
      expect(
        paths.some((level) => topic.startsWith(`${level}/`)),
        `${topic} has no hub page`,
      ).toBe(true);
    }
  });

  it("shows a stored topic name verbatim, so page and prerendered head agree", () => {
    // The quiz page used to title-case every word of the stored name, so the
    // same URL read "Arithmetic And Place Value" in the browser and
    // "Arithmetic and Place Value" in the static HTML a crawler reads.
    expect(topicDisplayName("Number — Arithmetic and Place Value", "number-arithmetic-and-place-value"))
      .toBe("Number — Arithmetic and Place Value");
    // Only a slug (a URL older than the topic's slug column) gets cased up.
    expect(topicDisplayName(null, "waves-sound")).toBe("Waves Sound");
    expect(topicDisplayName("  ", "waves-sound")).toBe("Waves Sound");
  });

  it("keeps the ROUTE_META templates honest about the real wording", () => {
    // The table cannot hold a topic's real title, so the entries are templates.
    // A template that no longer describes what topicSeo produces is worse than
    // no template: it documents wording the site does not ship.
    const sample = {
      subjectSlug: "mathematics",
      subjectName: "Mathematics",
      level: "OL",
      topicSlug: "sample-topic",
      topicName: "Sample Topic",
    };
    const fill = (template: string) =>
      template
        .replace(/:levelLabel/g, levelLabel(sample.level))
        .replace(/:topic/g, sample.topicName)
        .replace(/:subject/g, sample.subjectName)
        .replace(/:level/g, sample.level);

    for (const kind of TOPIC_PAGE_KINDS) {
      const meta = ROUTE_META.find((m) => m.path === `/study/:slug/:level/:topic/${kind}`);
      expect(meta, `no ROUTE_META template for the ${kind} page`).toBeDefined();
      const head = topicHead(sample, kind);
      expect(fill(meta!.title), `${kind} title template`).toBe(head.title);
      expect(fill(meta!.description), `${kind} description template`).toBe(head.description);
    }

    const levelMeta = ROUTE_META.find((m) => m.path === "/study/:slug/:level");
    expect(levelMeta, "no ROUTE_META template for the level page").toBeDefined();
    const levelSample = {
      subjectSlug: sample.subjectSlug,
      subjectName: sample.subjectName,
      level: sample.level,
    };
    const level = levelHead(levelSample);
    expect(fill(levelMeta!.title), "level title template").toBe(level.title);
    expect(fill(levelMeta!.description), "level description template").toBe(level.description);
  });

  // Reads every prerendered study page (1,233 today, ~260 MB). The reads used
  // to be synchronous, which blocked the worker for the whole loop: when the
  // full suite loaded the disk after a build, this test ran for 79 s while
  // Vitest's 15 s timer waited for the event loop and then reported a timeout.
  // Bounded-concurrency async reads yield between files, so the I/O overlaps and
  // the timer can fire. 30 s is a hang guard, not a budget: cold-cache reads of
  // all 1,233 pages measure under 1 s at this concurrency.
  it("prerenders every study page with its own head", { timeout: 30_000 }, async () => {
    const levels = new Set(levelPaths());
    const heads = [
      ...LEVEL_MANIFEST.map((level) => levelHead(level)),
      ...TOPIC_MANIFEST.flatMap((topic) => TOPIC_PAGE_KINDS.map((kind) => topicHead(topic, kind))),
    ];
    const problemsByPage: string[][] = heads.map(() => []);
    const readConcurrency = 24;
    let next = 0;

    const workers = Array.from({ length: Math.min(readConcurrency, heads.length) }, async () => {
      for (;;) {
        const index = next++;
        const head = heads[index];
        if (!head) return;
        const problems = problemsByPage[index];
        const file = `dist${head.path}/index.html`;

        let html: string;
        try {
          html = await readFile(`${root}/${file}`, "utf8");
        } catch (error) {
          problems.push(`${file} was not prerendered (${(error as Error).message})`);
          continue;
        }

        if (!html.includes(`<title>${attr(head.title)}</title>`)) {
          problems.push(`${head.path} title does not match the manifest`);
        }
        if (!html.includes(`content="${attr(head.description)}"`)) {
          problems.push(`${head.path} description does not match the manifest`);
        }

        const canonicals = html.match(/<link[^>]+rel="canonical"[^>]*>/gi) ?? [];
        if (canonicals.length !== 1) {
          problems.push(`${head.path} should have one canonical, found ${canonicals.length}`);
        } else if (!canonicals[0].includes(`href="${SITE_URL}${head.path}"`)) {
          problems.push(`${head.path} canonical does not point at ${SITE_URL}${head.path}`);
        }

        // Per-route structured data is what differs from the homepage shell; the
        // level page uses a Course node + BreadcrumbList, the topic pages use a
        // LearningResource node + BreadcrumbList, so assert both shapes against
        // the path prefix rather than one node name.
        const structured = /<script[^>]+type="application\/ld\+json"[^>]*>[\s\S]*?<\/script>/gi;
        const jsonld = html.match(structured) ?? [];
        if (jsonld.length < 1) {
          problems.push(`${head.path} has no structured data`);
        } else {
          const json = jsonld.join("\n");
          const expectedType = levels.has(head.path) ? '"Course"' : '"LearningResource"';
          if (!json.includes(expectedType)) {
            problems.push(`${head.path} structured data is missing ${expectedType}`);
          }
          if (!json.includes('"BreadcrumbList"')) {
            problems.push(`${head.path} structured data is missing "BreadcrumbList"`);
          }
        }

        const unmarked = perRouteUnmarked(html);
        if (unmarked.length > 0) {
          problems.push(
            `${head.path} has per-route tags the app cannot remove: ${unmarked.join(", ")}`,
          );
        }
      }
    });

    await Promise.all(workers);
    expect(problemsByPage.flat()).toEqual([]);
  });

  it("gives every paper a unique permanent page and a LearningResource head", () => {
    const paths = paperPaths();
    expect(new Set(paths).size, "two papers share a page path").toBe(paths.length);

    for (const paper of PAST_PAPER_PAGE_MANIFEST) {
      const head = paperHead(paper);
      expect(head.path).toBe(`/past-papers/${paper.id}`);
      expect(head.title, `${paper.id} title`).toContain(paper.title);
      expect(head.description.length, `${paper.id} description`).toBeGreaterThan(40);
      const structured = JSON.stringify(head.jsonLd);
      expect(structured, `${paper.id} resource`).toContain('"LearningResource"');
      expect(structured, `${paper.id} breadcrumb`).toContain('"BreadcrumbList"');
    }
  });

  it("links the brand's structured data to every live social profile", () => {
    const home = ROUTE_META.find((meta) => meta.path === "/");
    const blocks = Array.isArray(home?.jsonLd) ? home.jsonLd : [home?.jsonLd];
    const org = blocks.find((block) =>
      String((block as Record<string, unknown> | undefined)?.["@type"] ?? "").includes("Organization"),
    ) as Record<string, unknown> | undefined;

    expect(org?.sameAs).toEqual(liveSocials().map((social) => social.href));
    expect(org?.sameAs).toContain("https://www.tiktok.com/@clutchmarks");
  });

  it("lists every indexable page in the shipped sitemap, and nothing else", () => {
    // The build writes dist/sitemap.xml from the manifests (2026-11-25), because
    // a checked-in file cannot name the ~850 hub and topic URLs — while it was
    // copied through unchanged the site advertised 8 URLs and told Google not to
    // index the 3,383 pages it had just written. Both directions are asserted:
    // an indexable page that is missing is a page nobody is told about, and a
    // listed page that forbids indexing is a contradiction Google resolves by
    // distrusting the whole file.
    const listed = [...read("/dist/sitemap.xml").matchAll(/<loc>([^<]+)<\/loc>/g)].map(
      (m) => new URL(m[1]).pathname,
    );
    const expected = [
      ...ROUTE_META.filter((m) => !m.noindex && !isPlaceholder(m.path)).map((m) => m.path),
      ...LEVEL_MANIFEST.filter((level) => !levelHead(level).noindex).map((level) => levelPath(level)),
      ...TOPIC_MANIFEST.flatMap((topic) =>
        TOPIC_PAGE_KINDS.filter((kind) => !topicHead(topic, kind).noindex).map((kind) =>
          topicHead(topic, kind).path,
        ),
      ),
      ...PAST_PAPER_PAGE_MANIFEST.filter((paper) => !paperHead(paper).noindex).map(
        (paper) => paperHead(paper).path,
      ),
    ].sort();

    expect([...listed].sort()).toEqual(expected);
    expect(new Set(listed).size, "the sitemap repeats a URL").toBe(listed.length);
  });
});

// ---- Subject coverage in copy --------------------------------------------
// Clutch Marks started as a three-subject site (Maths, Physics, Computer
// Science) and its crawler-facing copy never caught up: Chemistry, Biology and
// English had 73 topics and 40 pages between them while the homepage title, its
// OpenGraph/Twitter card, both JSON-LD blocks, the /subjects and /lessons
// descriptions and llms.txt still sold three subjects. Nothing failed, because
// no test knew what the site taught.
//
// The fix is that the lists are generated (`subjectCatalogue.ts`, from the topic
// manifest) and these checks are what keep a surface from opting out of them.
describe("subject coverage in copy", () => {
  const meta = (path: string) => getRouteMeta(path)!;

  it("names every published subject on every surface that enumerates them", () => {
    // The generated sentence, not a hand-typed list: asserting on the sentence
    // means a subject reaches the copy the moment its first topic page ships.
    const surfaces: [string, string][] = [
      ["FAQ subject answer", FAQ_ITEMS[0].a],
      ["homepage description", meta("/").description],
      ["/subjects description", meta("/subjects").description],
      ["llms.txt", read("/public/llms.txt")],
    ];
    for (const [name, text] of surfaces) {
      expect(text, `${name} does not name every subject (${subjectList()})`).toContain(subjectCoverage());
    }

    // The collection pages a subject-specific search lands on also name the
    // subjects in their snippet: "igcse chemistry notes" is a phrase a student
    // types, and a description that never says "Chemistry" cannot match it.
    for (const [name, text] of [
      ["/lessons description", meta("/lessons").description],
      ["/auth description", meta("/auth").description],
      ["/notes description", meta("/notes").description],
      ["/quizzes description", meta("/quizzes").description],
    ] as [string, string][]) {
      expect(text, `${name} does not name every subject`).toContain(subjectList());
    }
  });

  it("counts the subjects from the catalogue, not from a typed number", () => {
    // The homepage's stats tile read "7" over six names for months: seven was
    // the `subjects` row count (English ships as two rows) with one label per
    // family underneath. A typed pair cannot stay in step, so the tile derives
    // both from the same catalogue the rest of the copy uses.
    const hero = read("/src/pages/Index.tsx");
    expect(hero, "the subject tile should count PUBLISHED_SUBJECTS").toContain(
      "value: String(PUBLISHED_SUBJECTS.length)",
    );
    expect(hero, "the subject tile should list the catalogue's labels").toContain(
      "PUBLISHED_SUBJECTS.map((subject)",
    );
  });

  it("gives every subject+level hub a link in llms.txt", () => {
    // llms.txt is the document AI crawlers read instead of guessing from the
    // marketing copy; a hub page missing from it is a page those engines cannot
    // find. Derived from the same manifest the build prerenders from.
    const llms = read("/public/llms.txt");
    expect(LEVEL_MANIFEST.length).toBeGreaterThan(10);
    for (const level of LEVEL_MANIFEST) {
      expect(llms, `llms.txt does not link ${levelPath(level)}`).toContain(levelPath(level));
    }
  });

  it("links every subject+level hub once from the prerendered /subjects document", () => {
    // /subjects renders its hub list client-side, so before this index the
    // prerendered document was an empty <div id="root"> and a crawler had only
    // sitemap.xml to find the 17 hubs. The index is built from the same manifest
    // as the pages, and each hub must appear exactly once: a duplicated anchor or
    // a hub the list forgot is how this surface would silently rot.
    const html = subjectHubIndexHtml();
    expect(html, "the index carries the id the page removes on mount").toContain(
      `id="${STATIC_HUB_INDEX_ID}"`,
    );
    expect(SUBJECT_HUB_GROUPS.length, "one group per subject with topics").toBeGreaterThan(3);
    for (const level of LEVEL_MANIFEST) {
      const path = levelPath(level);
      const occurrences = html.split(`href="${path}"`).length - 1;
      expect(occurrences, `${path} is linked ${occurrences} times in the hub index`).toBe(1);
    }
  });

  it("keeps the SPA shell's head equal to the homepage route", () => {
    // The shell is what a host serves for any URL it has no page for, and it is
    // the first thing a non-JS crawler can read of the homepage. It shipped a
    // title from the three-subject era until this comparison existed — and a stale
    // shell title is what Google shows when the prerendered file is not served.
    const head = shell();
    const unescape = (value: string) =>
      value
        .replace(/&quot;/g, '"')
        .replace(/&#39;/g, "'")
        .replace(/&lt;/g, "<")
        .replace(/&gt;/g, ">")
        .replace(/&amp;/g, "&");
    const tag = (pattern: RegExp) => {
      const value = head.match(pattern)?.[1];
      expect(value, `index.html is missing ${pattern}`).toBeDefined();
      return unescape(value!);
    };

    const home = meta("/");
    expect(tag(/<title>([^<]*)<\/title>/)).toBe(home.title);
    expect(tag(/<meta name="description" content="([^"]*)"/)).toBe(home.description);
    expect(tag(/<meta property="og:title" content="([^"]*)"/)).toBe(home.title);
    expect(tag(/<meta property="og:description" content="([^"]*)"/)).toBe(home.description);
    expect(tag(/<meta name="twitter:title" content="([^"]*)"/)).toBe(home.title);
    expect(tag(/<meta name="twitter:description" content="([^"]*)"/)).toBe(home.description);
  });

  it("names every subject in the homepage hero, not just the head", () => {
    // The visible lede is the copy Google reads as body text on the one page it
    // crawls most. It carried all six already; the check exists so the next
    // subject cannot land in the meta tags but not on the page.
    const hero = read("/src/pages/Index.tsx");
    for (const subject of PUBLISHED_SUBJECTS) {
      expect(hero, `Index.tsx never says "${subject.label}"`).toContain(subject.label);
    }
  });

  it("claims only the levels each subject is actually taught at", () => {
    // English has no AS or A2 course. "English at IGCSE, AS and A2" is one click
    // from being disproved, and in a FAQ answer Google reads as structured data
    // it is simply false — which is why the sentence groups by level rather than
    // hanging one level list off six subject names.
    const english = PUBLISHED_SUBJECTS.find((s) => s.family === "english");
    expect(english, "English is missing from the published subjects").toBeDefined();
    expect(english!.levels).toEqual(["IGCSE"]);

    const coverage = subjectCoverage();
    expect(coverage).toContain(`English at ${levelPhrase(english!.levels)}`);
    expect(coverage).not.toMatch(/English at IGCSE, AS/);
  });

  it("phrases a level list the way the site writes it", () => {
    // OL and IGCSE are the same qualification and the same word, so a subject
    // carrying both rows must not read "IGCSE, IGCSE, AS and A2".
    expect(levelPhrase(["OL", "AS", "A2"])).toBe("IGCSE, AS and A2");
    expect(levelPhrase(["OL", "IGCSE", "AS", "A2"])).toBe("IGCSE, AS and A2");
    expect(levelPhrase(["IGCSE"])).toBe("IGCSE");
    expect(levelPhrase(["AS", "A2"])).toBe("AS and A2");
  });
});

describe("route metadata", () => {
  it("has no duplicate paths", () => {
    const paths = ROUTE_META.map((m) => m.path);
    expect(new Set(paths).size).toBe(paths.length);
  });

  it("gives every literal route a unique, sensibly sized title and description", () => {
    const literal = ROUTE_META.filter((m) => !isPlaceholder(m.path));
    const titles = literal.map((m) => m.title);
    expect(new Set(titles).size).toBe(titles.length);

    for (const meta of literal) {
      expect(meta.title.length, `${meta.path} title`).toBeGreaterThan(5);
      expect(meta.title, `${meta.path} title should carry the brand`).toContain("Clutch Marks");
      expect(meta.description.length, `${meta.path} needs a description`).toBeGreaterThan(10);

      // Snippet limits only matter where a snippet can be shown: a noindex page
      // is never in a result, so its wording is free.
      if (!meta.noindex) {
        expect(meta.title.length, `${meta.path} title is long enough to be truncated`).toBeLessThanOrEqual(70);
        expect(meta.description.length, `${meta.path} description`).toBeGreaterThanOrEqual(40);
        expect(meta.description.length, `${meta.path} description is long enough to be truncated`).toBeLessThanOrEqual(200);
      }
    }
  });

  it("falls back to the shared table for a literal route", () => {
    // The whole point of headFor: a page that passes only a path gets exactly the
    // title/description the prerenderer wrote into its static HTML.
    for (const meta of ROUTE_META.filter((m) => !isPlaceholder(m.path))) {
      expect(headFor(meta.path).title).toBe(meta.title);
      expect(headFor(meta.path).description).toBe(meta.description);
      expect(headFor(meta.path).noindex).toBe(Boolean(meta.noindex));
    }
    // And a caller's own copy still wins — that is what topic pages rely on.
    expect(headFor("/pricing", { title: "x" }).title).toBe("x");
  });
});

describe("page components", () => {
  it("never hard-code head copy for a literal route", () => {
    // Pages used to carry their own title/description literals next to the ones
    // in ROUTE_META, and the two drifted: /practice shipped four different
    // descriptions, /lessons two, and the homepage's static and runtime titles
    // disagreed outright. A literal route gets its copy from the table only.
    //
    // A variable path is skipped on purpose: Legal.tsx shares one shell between
    // /privacy and /terms, and passing `path` through is fine because the title
    // it renders is the shared table's anyway.
    const dir = `${root}/src/pages`;
    const offenders: string[] = [];

    for (const file of readdirSync(dir).filter((f) => f.endsWith(".tsx"))) {
      const source = readFileSync(`${dir}/${file}`, "utf8");
      for (const element of source.match(/<SEOHead[\s\S]*?\/>/g) ?? []) {
        const path = element.match(/path="([^"]+)"/)?.[1];
        if (!path || !getRouteMeta(path)) continue;
        if (/\btitle=|\bdescription=/.test(element)) offenders.push(`${file} -> ${path}`);
      }
    }

    expect(offenders, "these pages override copy the shared table already owns").toEqual([]);
  });
});
