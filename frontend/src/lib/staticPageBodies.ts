/**
 * Crawlable bodies for the collection pages and the legal pages.
 *
 * Same defect as the study pages, measured 2026-11-10: 12 of the 13 indexable
 * literal routes shipped an empty `<div id="root">` — the homepage, `/lessons`,
 * `/notes`, `/quizzes`, `/past-papers`, `/pricing` and the legal pages all had a
 * correct head and 0 characters of body. `/subjects` was the only one with real
 * markup, because it was the one page somebody had already fixed by hand.
 *
 * Two shapes live here:
 *   - the collection pages, whose job is to link everything else: every
 *     subject+level hub and the topics worth opening (see `popularTopics.ts`),
 *     so the link graph no longer runs *only* through sitemap.xml;
 *   - the pages whose job is to be read before anyone trusts the site: pricing
 *     from the plan snapshot (`pricingCopy.ts`) and the legal documents from
 *     their own sections (`legalPageBodies.ts`). Neither is summarised here —
 *     a second version of a price or a refund term is how the two disagree.
 *
 * The copy is derived from the catalogue and the topic manifest, so a new
 * qualification appears here without anyone editing this file.
 */
import { downloadsBodyHtml } from "./downloadsStaticBody";
import { SUPPORT_INTRO, SUPPORT_LAST_UPDATED } from "./supportPage";
import { supportBodyHtml } from "./supportStaticBody";
import { LEVEL_MANIFEST, levelPath } from "./levelSeo";
import { levelLabel, LEVELS } from "./levels";
import { LEGAL_PAGE_PATHS, legalPageContent } from "./legalPageBodies";
import { popularTopicsHtml, type PopularTopicSurface } from "./popularTopics";
import { publicFooterLinksHtml } from "./publicNav";
import { PRICING_INTRO, pricingBodyHtml } from "./pricingCopy";

interface PageCopy {
  h1: string;
  intro: string;
  /** Heading over the popular-topic list. */
  topicsHeading: string;
  /** The page's own ranking: `/quizzes` lists topics that have questions, and so on. */
  surface: PopularTopicSurface;
}

const COPY: Record<string, PageCopy> = {
  "/": {
    h1: "Clutch Marks",
    intro:
      "Revision for Cambridge IGCSE, AS and A2 and OxfordAQA International qualifications: notes for every topic, exam-style questions marked instantly, past papers with mark schemes, flashcards and an AI marker. Start with any subject below — every topic page is open to read.",
    topicsHeading: "Start with a topic",
    surface: "home",
  },
  "/lessons": {
    h1: "Lessons by subject and level",
    intro:
      "Structured lessons that follow the specification in order, topic by topic, with the revision notes and questions for each one beside them. Pick a subject and level to see its lessons.",
    topicsHeading: "Topics with lessons",
    surface: "lessons",
  },
  "/notes": {
    h1: "Revision notes library",
    intro:
      "Revision notes for every topic in the catalogue, written to the syllabus and arranged by subject, level and topic. The newest note in each subject and level is free to read in full.",
    topicsHeading: "Browse notes by topic",
    surface: "notes",
  },
  "/quizzes": {
    h1: "Topic quizzes and question banks",
    intro:
      "Auto-marked questions for every topic, with worked answers and explanations. Practise a topic, then review what you got wrong — the questions map to the syllabus points they test.",
    topicsHeading: "Topics with questions",
    surface: "quizzes",
  },
  "/past-papers": {
    h1: "Past papers and mark schemes",
    intro:
      "Past papers organised by subject, level and topic, with mark schemes beside them. Every paper has its own permanent page and links to the board's own copy; we never redistribute a paper we do not host.",
    topicsHeading: "Topics with past papers",
    surface: "past-papers",
  },
};

/** The five collection pages: every hub, then the topics worth a first click. */
export const COLLECTION_BODY_PATHS: string[] = Object.keys(COPY);

/** Every literal route this module writes a body for — the build audit holds these to it. */
export const STATIC_BODY_PATHS: string[] = [
  ...COLLECTION_BODY_PATHS,
  "/pricing",
  "/downloads",
  "/support",
  ...LEGAL_PAGE_PATHS,
];

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

/** The other collection pages, so each one can be reached from the others. */
const SIBLINGS: [string, string][] = [
  ["/lessons", "Lessons"],
  ["/notes", "Revision notes"],
  ["/quizzes", "Topic quizzes"],
  ["/past-papers", "Past papers"],
  ["/pricing", "Plans & pricing"],
  ["/subjects", "All subjects"],
  ["/support", "Customer support"],
];

/**
 * The shared document shell: heading, optional version line, opening paragraph,
 * the page's own content, then the sibling links.
 *
 * The marker matters twice: `data-prerender-body` tells `src/main.tsx` to remove
 * the copy before React renders (it sits outside `<div id="root">`, which React
 * clears), and it is how the build audit finds what was written.
 */
function shell({ h1, intro, inner, meta, path }: { h1: string; intro: string; inner: string; meta?: string; path: string }): string {
  const nav = SIBLINGS.filter(([href]) => href !== path)
    .map(([href, label]) => `<li style="margin:0 0 .25rem"><a href="${href}" style="color:inherit">${escapeHtml(label)}</a></li>`)
    .join("\n");

  return `  <main data-prerender-body="static" id="prerender-static" style="max-width:44rem;margin:0 auto;padding:2.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#1b1b1b">
    <h1 style="margin:0 0 .75rem;font-size:1.7rem;line-height:1.25">${escapeHtml(h1)}</h1>
    ${meta ? `<p style="margin:0 0 .75rem;font-size:.9rem;opacity:.7">${escapeHtml(meta)}</p>` : ""}
    <p style="margin:0 0 1.5rem">${escapeHtml(intro)}</p>
${inner}
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">More</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${nav}
    </ul>
${publicFooterLinksHtml()}
  </main>`;
}

/** A page's body, or "" for a path this module has no copy for. */
export function staticBodyHtml(path: string): string {
  if (path === "/downloads") return downloadsBodyHtml();

  // The customer support page: a Store reviewer and a crawler must reach the
  // contact details without running the app, so the body is written from the
  // same copy the React page renders.
  if (path === "/support") {
    return shell({
      h1: "Customer support",
      intro: SUPPORT_INTRO,
      meta: `Last updated: ${SUPPORT_LAST_UPDATED}`,
      inner: supportBodyHtml(),
      path,
    });
  }

  const legal = legalPageContent(path);
  if (legal) {
    return shell({ h1: legal.h1, intro: legal.intro, meta: legal.meta, inner: legal.html, path });
  }

  if (path === "/pricing") {
    return shell({ h1: "Plans & Pricing", intro: PRICING_INTRO, inner: pricingBodyHtml(), path });
  }

  const copy = COPY[path];
  if (!copy) return "";

  const hubs = [...LEVEL_MANIFEST].sort(
    (a, b) =>
      a.subjectName.localeCompare(b.subjectName) ||
      LEVELS.indexOf(a.level as (typeof LEVELS)[number]) - LEVELS.indexOf(b.level as (typeof LEVELS)[number]),
  );

  const inner = `    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">Subjects and levels</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${hubs
  .map(
    (level) =>
      `      <li style="margin:0 0 .3rem"><a href="${escapeHtml(levelPath(level))}" style="color:inherit">${escapeHtml(`${level.subjectName} ${levelLabel(level.level)}`)}</a></li>`,
  )
  .join("\n")}
    </ul>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">${escapeHtml(copy.topicsHeading)}</h2>
${popularTopicsHtml(copy.surface)}`;

  return shell({ h1: copy.h1, intro: copy.intro, inner, path });
}
