/**
 * Crawlable bodies for the collection pages that are not study pages.
 *
 * Same defect as the study pages, measured 2026-11-10: 12 of the 13 indexable
 * literal routes shipped an empty `<div id="root">` — the homepage, `/lessons`,
 * `/notes`, `/quizzes`, `/past-papers`, `/pricing` and the legal pages all had a
 * correct head and 0 characters of body. `/subjects` was the only one with real
 * markup, because it was the one page somebody had already fixed by hand.
 *
 * These five are the pages a search result lands on, and the pages whose job is
 * to link everything else: each one lists every subject+level hub and a sample of
 * topics, so the link graph no longer runs *only* through sitemap.xml (Search
 * Console showed study pages whose sole referring URL was the sitemap). The copy
 * is derived from the catalogue and the topic manifest, so a new qualification
 * appears here without anyone editing this file.
 *
 * Legal pages are deliberately not in the map: their text lives in the app's
 * components, and inventing a summary of a refund policy to satisfy a word count
 * is worse than the empty div. They stay indexable — they just are not claimed
 * here.
 */
import { LEVEL_MANIFEST, levelPath } from "./levelSeo";
import { levelLabel, LEVELS } from "./levels";
import { TOPIC_MANIFEST } from "./topicManifest.generated";

interface PageCopy {
  h1: string;
  intro: string;
  /** Heading over the topic sample. */
  topicsHeading: string;
}

const COPY: Record<string, PageCopy> = {
  "/": {
    h1: "Clutch Marks",
    intro:
      "Revision for Cambridge IGCSE, AS and A2 and OxfordAQA International qualifications: notes for every topic, exam-style questions marked instantly, past papers with mark schemes, flashcards and an AI marker. Start with any subject below — every topic page is open to read.",
    topicsHeading: "Start with a topic",
  },
  "/lessons": {
    h1: "Lessons by subject and level",
    intro:
      "Structured lessons that follow the specification in order, topic by topic, with the revision notes and questions for each one beside them. Pick a subject and level to see its lessons.",
    topicsHeading: "Topics with lessons",
  },
  "/notes": {
    h1: "Revision notes library",
    intro:
      "Revision notes for every topic in the catalogue, written to the syllabus and arranged by subject, level and topic. The newest note in each subject and level is free to read in full.",
    topicsHeading: "Browse notes by topic",
  },
  "/quizzes": {
    h1: "Topic quizzes and question banks",
    intro:
      "Auto-marked questions for every topic, with worked answers and explanations. Practise a topic, then review what you got wrong — the questions map to the syllabus points they test.",
    topicsHeading: "Topics with questions",
  },
  "/past-papers": {
    h1: "Past papers and mark schemes",
    intro:
      "Past papers organised by subject, level and topic, with mark schemes beside them. Where a board publishes the paper we link to their copy; we never redistribute a paper we do not host.",
    topicsHeading: "Topics with past papers",
  },
};

/** The paths this module writes a body for — the build audit holds these to it. */
export const STATIC_BODY_PATHS: string[] = Object.keys(COPY);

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
  ["/subjects", "All subjects"],
];

/** A page's body, or "" for a path this module has no copy for. */
export function staticBodyHtml(path: string): string {
  const copy = COPY[path];
  if (!copy) return "";

  const hubs = [...LEVEL_MANIFEST].sort(
    (a, b) =>
      a.subjectName.localeCompare(b.subjectName) ||
      LEVELS.indexOf(a.level as (typeof LEVELS)[number]) - LEVELS.indexOf(b.level as (typeof LEVELS)[number]),
  );

  // The 18 best-populated topics, so the sample is stable between builds and
  // links somewhere worth a crawler's next request.
  const sample = [...TOPIC_MANIFEST]
    .sort((a, b) => b.questions - a.questions || a.topicName.localeCompare(b.topicName))
    .slice(0, 18);

  const nav = SIBLINGS.filter(([href]) => href !== path)
    .map(([href, label]) => `<li style="margin:0 0 .25rem"><a href="${href}" style="color:inherit">${escapeHtml(label)}</a></li>`)
    .join("\n");

  return `  <main data-prerender-body="static" id="prerender-static" style="max-width:44rem;margin:0 auto;padding:2.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#1b1b1b">
    <h1 style="margin:0 0 .75rem;font-size:1.7rem;line-height:1.25">${escapeHtml(copy.h1)}</h1>
    <p style="margin:0 0 1.5rem">${escapeHtml(copy.intro)}</p>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">Subjects and levels</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${hubs
  .map(
    (level) =>
      `      <li style="margin:0 0 .3rem"><a href="${escapeHtml(levelPath(level))}" style="color:inherit">${escapeHtml(`${level.subjectName} ${levelLabel(level.level)}`)}</a></li>`,
  )
  .join("\n")}
    </ul>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">${escapeHtml(copy.topicsHeading)}</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${sample
  .map(
    (topic) =>
      `      <li style="margin:0 0 .3rem"><a href="/study/${escapeHtml(topic.subjectSlug)}/${topic.level.toLowerCase()}/${escapeHtml(topic.topicSlug)}/notes" style="color:inherit">${escapeHtml(topic.topicName)}</a> <span style="opacity:.65">— ${escapeHtml(`${topic.subjectName} ${levelLabel(topic.level)}`)}</span></li>`,
  )
  .join("\n")}
    </ul>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">More</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${nav}
    </ul>
  </main>`;
}
