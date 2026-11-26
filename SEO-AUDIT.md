# SEO audit — 10 November 2026

## What Search Console actually said

Property: `https://clutchmarks.study/` (siteOwner). Data pulled through the
Search Console connector, not estimated.

| Signal | Value |
|---|---|
| Sitemap | submitted, **885 URLs**, 0 errors, 0 warnings, last read 2026-11-08 |
| `/study/physics/a2/nuclear-physics/notes` | Submitted and indexed · PASS · self-canonical · breadcrumbs rich result |
| `/study/biology/ol/biological-molecules/quiz` | Submitted and indexed · PASS · same |
| Impressions, 1 Aug – 9 Nov | **45** |
| Clicks, same period | **30**, of which 24 on `/` at position 1.4 (brand searches) |
| Study-page positions | 35–53 |

So the framing "our pages aren't indexed, fix the sitemap" was half wrong, and the
half that was wrong matters: robots.txt, canonicals, the sitemap, the 12
`noindex` exclusions and the fallback document were all already correct. The
pages were indexed. They simply had nothing to rank for.

## Root cause

`plugins/prerender-seo.ts` writes each page with

```ts
writeRoute(target, shell, meta, body = "")
```

and `body` was passed for exactly one route — the `/subjects` hub index. The 855
study pages therefore shipped a complete head (title, description, canonical,
Open Graph, JSON-LD breadcrumbs) and **an empty `<div id="root">`: 0 characters
of body text.** Measured across the build:

```
dist/study/physics/a2/nuclear-physics/notes/index.html   body after #root: 0
dist/study/biology/ol/biological-molecules/quiz/…        body after #root: 0
dist/subjects/index.html                                 body after #root: 622
```

A crawler that runs no JavaScript saw a title and nothing else. A crawler that
does run JavaScript got a second problem: note and lesson bodies are gated in
SQL — `note_bodies()` / `lesson_bodies()` return *no row* to an unentitled caller
([migration 20261103130000](supabase/migrations)) — so the render for a
signed-out Googlebot is a paywall card. The content that could be published was
never in the HTML.

Nothing detected this for months because `plugins/seoIndexDirectives.ts` audited
crawl *directives* (index/noindex, canonical, X-Robots-Tag, robots.txt, the
fallback rewrite) and never the body. Every check passed on a page with no text.

## Fix

1. **The manifest carries content.** `scripts/generate-topic-manifest.cjs` now
   also selects the topic description, its `syllabus_statements` titles in
   syllabus order, `topics.updated_at` and counts of materials, lessons, papers
   and questions. Regenerated: **322 topics, 285 with statements, 119,727
   characters of unique copy.**
2. **The pages have bodies.** `topicBodyHtml()` (in `topicSeo.ts`) writes a
   breadcrumb, `<h1>`, the topic's own description, the specification points it
   covers, the counts, links to all three page kinds, and links to every other
   topic in that subject+level. `levelBodyHtml()` (in `levelSeo.ts`) writes each
   hub's topic list. Both use only public metadata, so nothing gated leaks.
3. **The collection pages too.** `staticPageBodies.ts` writes the homepage,
   `/lessons`, `/notes`, `/quizzes` and `/past-papers` with an intro, all 28
   subject+level hubs and 18 topics, so the link graph no longer runs only
   through `sitemap.xml` (Search Console showed study pages whose sole referring
   URL was the sitemap).
4. **The body is invisible to students.** It is written after `<div id="root">`
   because React clears that node on mount; `src/main.tsx` removes
   `[data-prerender-body]` before the first render, so there is no duplicate
   page, no flash and no layout shift.
5. **`lastmod` stops lying.** Every sitemap entry used to be stamped with the
   build date, so all 855 URLs claimed to have changed on every deploy. Each URL
   now carries its own `topics.updated_at` (hubs take the newest topic under
   them), which is what makes a recrawl request mean something.
6. **The sitemap is checked against the pages.** `sitemapProblems()` fails the
   build if an indexable page is missing from `sitemap.xml`, or if a `noindex`
   page is listed in it.
7. **`llms.txt` covers every hub.** It was missing OxfordAQA Biology IAL AS/A2;
   the existing test caught it.

## Measured after

| | Before | After |
|---|---|---|
| Study pages with body text | 0 of 855 | **994 of 994** |
| Body text per study page | 0 chars | **459 – 6,387, median 963** |
| Sitemap URLs | 885 | **1,007** |
| Build pages audited | 897 | **1,019** (1,007 indexable, 12 noindex) |
| `lastmod` | build date on all 855 | each page's own update date |
| Internal links per topic page | 0 | 4 required + every sibling topic |
| Indexable collection pages with a body | 1 of 13 (`/subjects`) | **6 of 13** — `/` 2,203 · `/lessons` 2,125 · `/notes` 2,112 · `/quizzes` 2,121 · `/past-papers` 2,126 chars |
| tsc / tests / build | — | 0 / **864 passed** / 0 |

The variant check that found those: the build could emit a page, and the audit only
measured study pages, so nobody had asked which *other* indexable page was empty.
Twelve were. Five are fixed here. The seven left — `/terms`, `/privacy`,
`/refunds`, `/data-rights`, `/downloads`, `/pseudocode`, `/pricing` — keep their
text inside React components rather than data, so they stay indexable and
unclaimed: inventing a refund-policy summary to satisfy a word count is worse
than the empty div, and `/pricing` needs the real plan copy rather than a
paraphrase of it.

## What this does and does not do

Search Console rewrites its coverage report on its own schedule: a resubmitted
sitemap is usually reprocessed within a day, and ranking movement for 994 pages
follows over weeks, not hours. The sitemap was resubmitted on 2026-11-10. Nothing
here can force a recrawl, and impression counts will not move until Google does.

Deliberately **not** done: publishing note bodies to crawlers (they are gated by
design — the public metadata is the crawlable surface), and any hidden text. The
prerendered copy is real, visible, unstyled-but-readable HTML, removed only once
the app has rendered its own version.
