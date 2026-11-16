import { mkdirSync, readFileSync, writeFileSync } from "fs";
import { resolve, dirname } from "path";
import type { Plugin, ResolvedConfig } from "vite";
import {
  ROUTE_META,
  SITE_URL,
  SITE_NAME,
  ROBOTS_INDEX,
  ROBOTS_NOINDEX,
  ROBOTS_NOINDEX_NOFOLLOW,
  ogImageUrl,
  type RouteMeta,
} from "../frontend/src/lib/seoRoutes";
import { TOPIC_MANIFEST } from "../frontend/src/lib/topicManifest.generated";
import { TOPIC_PAGE_KINDS, topicHead, topicBodyHtml } from "../frontend/src/lib/topicSeo";
import { LEVEL_MANIFEST, levelHead, levelBodyHtml, levelPath } from "../frontend/src/lib/levelSeo";
import { PAST_PAPER_PAGE_MANIFEST } from "../frontend/src/lib/pastPaperPageManifest.generated";
import { paperHead, paperBodyHtml } from "../frontend/src/lib/paperSeo";
import { subjectHubIndexHtml } from "../frontend/src/lib/subjectHubs";
import { staticBodyHtml } from "../frontend/src/lib/staticPageBodies";
import {
  SPA_FALLBACK_FILE,
  SPA_FALLBACK_PATH,
  SPA_FALLBACK_ROBOTS,
} from "../frontend/src/lib/spaRoutes";
import { verifyIndexDirectives } from "./seoIndexDirectives";
import { criticalCssFor } from "./criticalCss";
import { deploymentEnvironment } from "../frontend/src/lib/deploymentEnv";

/**
 * Emits a static HTML file per public route with route-specific
 * title/description/canonical/OpenGraph/Twitter/JSON-LD baked into the
 * markup. Crawlers that do not execute JavaScript (Facebook, LinkedIn,
 * Slack, WhatsApp, X) read these tags directly instead of the generic
 * homepage head.
 *
 * The React app still boots normally from the same HTML shell.
 *
 * It also writes the fallback document (`SPA_FALLBACK_FILE`) that the host's
 * catch-all rewrite serves for every URL it wrote no page for — see
 * frontend/src/lib/spaRoutes.ts. That document is noindex, so a route the build
 * cannot prerender does not reach a crawler wearing the homepage's indexable
 * head; before it existed, `dist/index.html` (the indexable homepage) answered
 * those URLs too.
 *
 * Having written every page, it then reads them all back and audits their
 * crawler directives (see ./seoIndexDirectives.ts): a public page without an
 * index directive, a private page that is indexable, an indexable fallback, or
 * an indexable preview deployment fails the build here instead of surfacing in
 * search results.
 */

/**
 * Vercel exposes VERCEL_ENV ("production" | "preview" | "development") to the
 * build, and Cloudflare Pages exposes CF_PAGES_BRANCH. Preview/branch
 * deployments are public, so a crawler that reaches one must not index it.
 * `deploymentEnvironment()` is the one place that answers which target this is;
 * such a build never emits an indexable robots tag.
 */
function isPreviewBuild() {
  const env = deploymentEnvironment();
  return env === "preview" || env === "development";
}

function robotsFor(meta: RouteMeta) {
  if (isPreviewBuild()) return ROBOTS_NOINDEX_NOFOLLOW;
  return meta.noindex ? ROBOTS_NOINDEX : ROBOTS_INDEX;
}

/**
 * Tag the prerendered head elements so the app can recognise and remove them.
 *
 * These static tags are what a crawler that does not run JavaScript reads. But
 * react-helmet-async does not adopt tags it did not create — it appends its own —
 * so without a marker every page ended up with two `robots` tags, two canonicals
 * and two *different* `description` tags in the DOM once React had rendered.
 * <SEOHead /> strips anything carrying this attribute before its own tags land,
 * leaving exactly one of each. Do not emit a head tag here without it.
 */
function mark(tag: string) {
  // <title> is left alone: react-helmet-async already removes any title it did
  // not create, and deleting it here would blank the tab for a frame.
  if (tag.startsWith("<title")) return tag;
  return tag.replace(/^(<[a-z]+)/, `$1 data-seo="prerender"`);
}

function escapeAttr(value: string) {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function stripTags(html: string, patterns: RegExp[]) {
  return patterns.reduce((acc, pattern) => acc.replace(pattern, ""), html);
}

function buildHead(meta: RouteMeta) {
  const url = `${SITE_URL}${meta.path === "/" ? "/" : meta.path}`;
  const title = escapeAttr(meta.title);
  const description = escapeAttr(meta.description);
  // Per-route social card, so each shared link previews with its own artwork.
  const image = ogImageUrl(meta);

  const tags = [
    `<title>${title}</title>`,
    `<meta name="robots" content="${robotsFor(meta)}" />`,
    `<meta name="description" content="${description}" />`,
    `<link rel="canonical" href="${url}" />`,
    `<meta property="og:site_name" content="${SITE_NAME}" />`,
    `<meta property="og:type" content="website" />`,
    `<meta property="og:title" content="${title}" />`,
    `<meta property="og:description" content="${description}" />`,
    `<meta property="og:url" content="${url}" />`,
    `<meta property="og:image" content="${image}" />`,
    `<meta property="og:image:type" content="image/png" />`,
    `<meta property="og:image:width" content="1200" />`,
    `<meta property="og:image:height" content="630" />`,
    `<meta property="og:image:alt" content="${title}" />`,
    `<meta name="twitter:card" content="summary_large_image" />`,
    `<meta name="twitter:title" content="${title}" />`,
    `<meta name="twitter:description" content="${description}" />`,
    `<meta name="twitter:image" content="${image}" />`,
    `<meta name="twitter:image:alt" content="${title}" />`,
  ].map((tag) => mark(tag));

  if (meta.jsonLd) {
    const payload = JSON.stringify(meta.jsonLd).replace(/</g, "\\u003c");
    tags.push(mark(`<script type="application/ld+json">${payload}</script>`));
  }

  return tags.join("\n    ");
}

/** The shell's default robots tag, which every rendering below replaces. */
const ROBOTS_META_TAG = /\s*<meta\s+name="robots"[^>]*>/gi;

function renderRoute(shell: string, meta: RouteMeta) {
  // Drop the generic homepage tags this route replaces, keeping the shared
  // ones (charset, viewport, verification, og:image, twitter:image).
  const cleaned = stripTags(shell, [
    /\s*<title>[\s\S]*?<\/title>/i,
    // Replaced per route below — the shell's default must not survive next to it.
    ROBOTS_META_TAG,
    /\s*<meta\s+name="description"[^>]*>/gi,
    /\s*<link\s+rel="canonical"[^>]*>/gi,
    /\s*<meta\s+property="og:(type|title|description|url|site_name|image|image:type|image:width|image:height|image:alt)"[^>]*>/gi,
    /\s*<meta\s+name="twitter:(card|title|description|image|image:alt)"[^>]*>/gi,
    /\s*<script\s+type="application\/ld\+json"[\s\S]*?<\/script>/gi,
  ]);

  return cleaned.replace(/<\/head>/i, `  ${buildHead(meta)}\n  </head>`);
}

/**
 * The document the host's catch-all rewrite serves every URL that has no page of
 * its own: an unknown route, `/lessons/<id>/notes`, the admin console, a typo a
 * crawler followed. One document answers all of them, so it must not be
 * indexable and must not claim to be some other page.
 *
 * Built from the pristine shell read before `/`'s page replaced it: the shell's
 * head stays (title, description, icons, social tags — the brand is the right
 * thing to show for a URL we cannot describe), the shell's indexable default is
 * swapped for the fallback directive, and any canonical or og:url is dropped. A
 * canonical pointing at `/` is what once told Google that every URL without a
 * page of its own was a copy of the homepage.
 */
function renderFallback(shell: string) {
  // A preview host must be noindex *and* nofollow on every URL, including the
  // fallback that answers URLs with no prerendered file.
  const robots = isPreviewBuild() ? ROBOTS_NOINDEX_NOFOLLOW : SPA_FALLBACK_ROBOTS;
  const cleaned = stripTags(shell, [
    ROBOTS_META_TAG,
    /\s*<link\s+rel="canonical"[^>]*>/gi,
    /\s*<meta\s+property="og:url"[^>]*>/gi,
  ]);
  return cleaned.replace(
    /<\/head>/i,
    `  ${mark(`<meta name="robots" content="${robots}" />`)}\n  </head>`,
  );
}

/** Sentinel for the generated topic block, so a re-run cannot duplicate it. */
const TOPIC_MARKER = "<!-- topic pages: generated by plugins/prerender-seo.ts -->";

/** The app's mount point, exactly as `index.html` writes it. */
const ROOT_DIV = /<div id="root"><\/div>/i;

/**
 * Write one route's document.
 *
 * `body` is the one piece of body content this build emits: the subject+level
 * hub index on `/subjects`. It goes after `<div id="root">`, not inside it,
 * because React clears that element on mount — the page renders the same list
 * and removes this copy, so a visitor never sees both, and a crawler that runs
 * no JavaScript still gets 17 real anchors instead of an empty shell.
 */
function writeRoute(
  target: string,
  shell: string,
  meta: RouteMeta,
  body = "",
  hydrateBody = false,
  appCss?: { href: string; css: string },
) {
  mkdirSync(dirname(target), { recursive: true });
  let html = renderRoute(shell, meta);
  if (!body) {
    writeFileSync(target, html);
    return;
  }

  // `/downloads` needs the first paint out before the full app stylesheet has
  // parsed. Keep only the classes that body uses inline, and let the complete
  // stylesheet apply after load. Other routes keep the single inlined bundle.
  if (hydrateBody && appCss) {
    const safe = criticalCssFor(appCss.css, body).replace(/<\/style/gi, "<\\/style");
    const deferred = [
      `<style data-inlined="downloads-critical">${safe}</style>`,
      `<link rel="preload" href="${appCss.href}" as="style" id="app-css-preload" />`,
      `<script src="/css-boot.js" defer></script>`,
      `<noscript><link rel="stylesheet" href="${appCss.href}" /></noscript>`,
    ].join("\n    ");
    html = html.replace(/<style data-inlined="app-css">[\s\S]*?<\/style>/, () => deferred);
    // The entry module is what pulls React and the whole app into the main
    // thread. Keep it off the first paint: boot it after load, when the static
    // body and critical CSS have already been painted. Modulepreloads are for
    // that same bundle, so drop them here too; the loader fetches it later.
    html = html
      .replace(/\s*<link rel="modulepreload"[^>]*>/g, "")
      .replace(
        /<script type="module"[^>]*src="([^"]+)"[^>]*><\/script>/,
        (_match, src: string) => `<script src="/downloads-boot.js" data-app-src="${src}" defer></script>`,
      );
  }
  // `/downloads` hydrates this body in place (src/downloadsHydrate.tsx), so it
  // must live inside #root. The marker moves to the root element, where React
  // ignores container attributes and the page's own top-level div can match.
  const markedRoot = hydrateBody
    ? `<div id="root" data-prerender-body="downloads">${body}</div>`
    : null;
  // Always use a replacer function: the body can contain `$` sequences, which a
  // replacement string would interpret as capture references.
  writeFileSync(target, html.replace(ROOT_DIV, () => markedRoot ?? `<div id="root"></div>\n${body}`));
}

function countSitemapEntries(path: string): number {
  try {
    return (readFileSync(path, "utf8").match(/<loc>/g) ?? []).length;
  } catch {
    return 0;
  }
}

export function prerenderSeo(): Plugin {
  let config: ResolvedConfig;
  let appCss: { href: string; css: string } | undefined;

  return {
    name: "clutch-marks-prerender-seo",
    apply: "build",
    configResolved(resolved) {
      config = resolved;
    },
    closeBundle() {
      const outDir = resolve(config.root, config.build.outDir);
      const indexPath = resolve(outDir, "index.html");

      let shell: string;
      try {
        shell = readFileSync(indexPath, "utf8");
      } catch {
        // A prerender that quietly does nothing is how every route came to serve
        // the homepage shell to crawlers. A missing shell is a broken build, not
        // a reason to skip the step silently.
        throw new Error(
          `prerender-seo: ${indexPath} does not exist, so no route page could be written`,
        );
      }

      // Inline the app stylesheet into the shell's <head>, so first paint needs
      // no second network round trip. On a throttled connection the old shape —
      // HTML, then a render-blocking /assets/index-*.css discovered inside it —
      // was most of PageSpeed's "render-blocking requests, est. savings of
      // 1,210 ms" on every one of these pages. Inlined, the bytes ride along
      // with the HTML the host was sending anyway (gzip keeps the transfer size
      // about the same) and there is no CSS request to block on. Every page
      // written below inherits it from this shell, so the change is one place.
      // Dev is untouched: this plugin runs on `build` only.
      const cssLink = shell.match(/<link\s+rel="stylesheet"[^>]*href="(\/[^"]+\.css)"[^>]*>/);
      if (cssLink) {
        const cssPath = resolve(outDir, cssLink[1].replace(/^\//, ""));
        try {
          const css = readFileSync(cssPath, "utf8");
          // A literal "</style" inside the CSS would close the element early;
          // CSS-escaping the slash keeps the sequence inert in both places.
          const safe = css.replace(/<\/style/gi, "<\\/style");
          appCss = { href: cssLink[1], css };
          shell = shell.replace(cssLink[0], () => `<style data-inlined="app-css">${safe}</style>`);
          console.log(
            `prerender-seo: inlined app CSS (${(css.length / 1024).toFixed(0)} KiB raw) — no render-blocking stylesheet request`,
          );
        } catch (e) {
          // Pages still work with a linked stylesheet; say so rather than
          // failing the build over a performance nicety.
          // eslint-disable-next-line @typescript-eslint/no-explicit-any
        console.warn(`prerender-seo: could not inline ${cssLink[1]} (${(e as any).message}) — stylesheet stays linked`);
        }
      } else {
        console.warn("prerender-seo: no local stylesheet link in the shell — nothing to inline");
      }

      // Same list the runtime routes live in, minus the parameterised ones:
      // those are written below, one real file per topic instead of one
      // placeholder (a colon path is not a directory name on Windows either).
      let prerendered = 0;
      for (const meta of ROUTE_META) {
        if (meta.path.includes(":")) continue;
        const target =
          meta.path === "/"
            ? indexPath
            : resolve(outDir, `${meta.path.replace(/^\//, "")}/index.html`);
        writeRoute(
          target,
          shell,
          meta,
          meta.path === "/subjects" ? subjectHubIndexHtml() : staticBodyHtml(meta.path),
          meta.path === "/downloads",
          meta.path === "/downloads" ? appCss : undefined,
        );
        prerendered += 1;
      }

      // The fallback document. Written from `shell`, which still holds the
      // pristine build output because the loop above overwrote the file at
      // indexPath with `/`'s own page.
      writeFileSync(resolve(outDir, SPA_FALLBACK_FILE), renderFallback(shell));

      // Every subject+level hub page (9) and topic page (100 x notes|quiz|papers)
      // as real static HTML. These are the site's content pages, and without this
      // they were served the generic SPA shell: the homepage's title, no
      // canonical, no breadcrumb — to every crawler that does not execute
      // JavaScript, while the sitemap listed none of them.
      // Each of these also carries a real body now. Measured 2026-11-10: all
      // 855 study pages shipped an empty `<div id="root">` — 0 characters of
      // body text — so Search Console could index them but Google had nothing
      // to rank; the text lived only in a React render that a signed-out crawler
      // sees as a sign-in wall. The body comes from the topic's own description,
      // syllabus statement titles and resource counts (see topicBodyHtml).
      let contentPages = 0;
      let paperPages = 0;
      for (const level of LEVEL_MANIFEST) {
        const meta = levelHead(level);
        writeRoute(
          resolve(outDir, `${meta.path.replace(/^\//, "")}/index.html`),
          shell,
          meta,
          levelBodyHtml(level),
        );
        contentPages += 1;
      }
      for (const topic of TOPIC_MANIFEST) {
        for (const kind of TOPIC_PAGE_KINDS) {
          const meta = topicHead(topic, kind);
          writeRoute(
            resolve(outDir, `${meta.path.replace(/^\//, "")}/index.html`),
            shell,
            meta,
            topicBodyHtml(topic, kind, topic),
          );
          contentPages += 1;
        }
      }

      // One page per paper, with the same treatment: its own head, a real body
      // and a permanent URL. The manifest is the build's source of truth, so a
      // paper added to the database is not discoverable until this file is
      // regenerated (scripts/generate-paper-manifest.cjs).
      for (const paper of PAST_PAPER_PAGE_MANIFEST) {
        const meta = paperHead(paper);
        const related = PAST_PAPER_PAGE_MANIFEST.filter(
          (other) =>
            other.id !== paper.id &&
            other.subjectSlug === paper.subjectSlug &&
            other.level === paper.level,
        ).slice(0, 8);
        writeRoute(
          resolve(outDir, `${meta.path.replace(/^\//, "")}/index.html`),
          shell,
          meta,
          paperBodyHtml(paper, related),
        );
        contentPages += 1;
        paperPages += 1;
      }

      // One sitemap for both kinds of page. The checked-in public/sitemap.xml
      // lists only the literal routes — it cannot know which topics exist — so
      // the topic URLs are appended here from the same manifest that produced
      // the files above. A missing manifest is not a silent trim: it is logged.
      const sitemapPath = resolve(outDir, "sitemap.xml");
      try {
        let sitemap = readFileSync(sitemapPath, "utf8");
        const today = new Date().toISOString().slice(0, 10);

        if (contentPages > 0 && !sitemap.includes(TOPIC_MARKER)) {
          // Per-page `<lastmod>`, from the row's own `updated_at`. Every entry
          // used to be stamped with the build date, which made all 855 URLs claim
          // they had changed on every deploy — a lastmod that is always "today"
          // is one Google learns to ignore, so it stopped being a reason to
          // recrawl a page whose title or copy had actually been fixed.
          const url = (path: string, priority: string, lastmod: string) =>
            `  <url>\n    <loc>${SITE_URL}${path}</loc>\n    <lastmod>${lastmod}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>${priority}</priority>\n  </url>`;
          const latestIn = (subjectSlug: string, level: string) =>
            TOPIC_MANIFEST.filter(
              (topic) => topic.subjectSlug === subjectSlug && topic.level === level,
            ).reduce((newest, topic) => (topic.updated > newest ? topic.updated : newest), today);
          const entries = [
            ...LEVEL_MANIFEST.map((level) =>
              url(levelPath(level), "0.8", latestIn(level.subjectSlug, level.level)),
            ),
            ...TOPIC_MANIFEST.flatMap((topic) =>
              TOPIC_PAGE_KINDS.map((kind) =>
                url(topicHead(topic, kind).path, kind === "notes" ? "0.7" : "0.6", topic.updated),
              ),
            ),
            ...PAST_PAPER_PAGE_MANIFEST.map((paper) =>
              url(paperHead(paper).path, "0.5", paper.updated),
            ),
          ].join("\n");
          sitemap = sitemap.replace(
            /\s*<\/urlset>/,
            `\n  ${TOPIC_MARKER}\n${entries}\n</urlset>`,
          );
        } else if (contentPages === 0) {
          console.warn("prerender-seo: empty manifest — sitemap left without study URLs");
        }

        // The literal routes in public/sitemap.xml keep the date that is checked
        // in for them: rewriting them to the build date was the same lie in a
        // smaller place, and those pages did not change because a deploy ran.
        writeFileSync(sitemapPath, sitemap);
      } catch {
        // No sitemap in this build — nothing to refresh.
      }

      console.log(
        `prerender-seo: wrote ${prerendered} route HTML files + ${contentPages} content pages (${paperPages} paper pages), a noindex fallback at ${SPA_FALLBACK_PATH}, sitemap has ${countSitemapEntries(sitemapPath)} URLs`,
      );

      // Read every page back and audit its crawler directives. This throws — and
      // so fails `npm run build` — if a public page is missing its index
      // directive, a private page is indexable, a page nobody classified was
      // emitted, or a preview/development build would be indexable at all.
      console.log(`prerender-seo: ${verifyIndexDirectives({ root: config.root, outDir })}`);
    },
  };
}
