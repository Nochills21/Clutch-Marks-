// Per-paper page metadata and crawler-facing body.
//
// Main export reasons:
//   - `paperHead` is shared by the prerenderer and the detail page, so the
//     static and React heads cannot describe the same paper differently.
//   - `paperBodyHtml` gives a crawler that runs no JavaScript a real page:
//     heading, paper details, the board link, and links back into the archive,
//     the subject hub and the topic's paper list.
//
// Everything here is discovery-only. The stored board file paths are private
// and are never read or rendered; the link is to the board's own page.
import { levelLabel } from "./levels";
import {
  archiveBoard,
  boardPaperAccess,
  EXACT_PAPER_LABEL,
  officialPaperPage,
  paperAccessNote,
  paperDestination,
  paperLinkLabel,
  type PaperDestination,
} from "./pastPaperFiles";
import { SITE_NAME, SITE_URL, breadcrumbJsonLd, type RouteMeta } from "./seoRoutes";

export interface PaperSeoInput {
  id: string;
  title: string;
  year: number | null;
  session: string | null;
  paperNumber: string | null;
  subjectSlug: string | null;
  subjectName: string | null;
  level: string | null;
  topicName: string | null;
  topicSlug: string | null;
  sourceUrl: string | null;
  /** The paper's Google Drive file, when one is linked. */
  driveFileId?: string | null;
  /** A same-origin copy staged in the site's /papers/ folder. */
  hostedPaperKey?: string | null;
  /** The board's own file for this exact paper, when the archive has one. */
  officialPaperUrl?: string | null;
  updated?: string | null;
}

export function paperPath(id: string): string {
  return `/past-papers/${id}`;
}

/** The board's own page for this paper's qualification, or null when none is known. */
export function paperBoardPage(input: PaperSeoInput): string | null {
  return officialPaperPage({
    title: input.title,
    year: input.year,
    session: input.session,
    paper_number: input.paperNumber,
    level: input.level,
    subject_slug: input.subjectSlug,
    source_url: input.sourceUrl,
  });
}

/**
 * Where this paper opens: the board's own file when one is stored, else its
 * qualification page. The crawler body and the page button both use this, so a
 * static page cannot promise a different destination from the React one.
 */
export function paperDestinationFor(input: PaperSeoInput): PaperDestination | null {
  return paperDestination({
    title: input.title,
    year: input.year,
    session: input.session,
    paper_number: input.paperNumber,
    level: input.level,
    subject_slug: input.subjectSlug,
    source_url: input.sourceUrl,
    drive_file_id: input.driveFileId ?? null,
    hosted_paper_key: input.hostedPaperKey ?? null,
    official_paper_url: input.officialPaperUrl ?? null,
  });
}

export function paperSubjectPath(input: PaperSeoInput): string | null {
  if (!input.subjectSlug || !input.level) return null;
  return `/study/${input.subjectSlug}/${input.level.toLowerCase()}`;
}

export function paperTopicPath(input: PaperSeoInput): string | null {
  if (!input.subjectSlug || !input.level || !input.topicSlug) return null;
  return `/study/${input.subjectSlug}/${input.level.toLowerCase()}/${input.topicSlug}/papers`;
}

function sittingOf(input: PaperSeoInput): string {
  return [input.session, input.year].filter(Boolean).join(" ");
}

function descriptionOf(input: PaperSeoInput): string {
  const board = archiveBoard({
    title: input.title,
    session: input.session,
    year: input.year,
    source_url: input.sourceUrl,
  });
  const qualification = [input.subjectName ?? input.subjectSlug, input.level ? levelLabel(input.level) : null]
    .filter(Boolean)
    .join(" ");
  const sitting = sittingOf(input);
  const where = qualification ? ` for ${qualification}` : "";
  const when = sitting ? `, ${sitting}` : "";
  if (input.driveFileId) {
    return `${input.title}${when}${where}. Read the paper and its mark scheme free on Clutch Marks — the paper opens in Google Drive.`;
  }
  if (input.hostedPaperKey) {
    return `${input.title}${when}${where}. Read the paper and its mark scheme free on Clutch Marks — every paper in the archive is free to browse.`;
  }
  return `${input.title}${when}${where}. Find this paper and its mark scheme on the ${board}'s own site — every paper is free to browse on Clutch Marks.`;
}

/**
 * Head for a paper page. `updated` is emitted only when it is a real ISO date;
 * a fabricated date is worse than no date at all.
 */
export function paperHead(input: PaperSeoInput): RouteMeta {
  const path = paperPath(input.id);
  const sitting = sittingOf(input);
  const title = `${input.title} — Past paper${sitting ? ` (${sitting})` : ""} | ${SITE_NAME}`;
  const description = descriptionOf(input);
  const board = archiveBoard({
    title: input.title,
    session: input.session,
    year: input.year,
    source_url: input.sourceUrl,
  });
  const updated = String(input.updated ?? "");
  const dateModified = /^\d{4}-\d{2}-\d{2}$/.test(updated) ? updated : null;

  const breadcrumbs = [{ name: "Past papers", path: "/past-papers" }];
  // One indexable page per paper (2026-11-28). It used to be noindex with the
  // archive, and the archive was behind the sign-in wall — a page cannot be
  // indexed and also bounce its human visitors to /auth, because the crawler
  // renders the same redirect. So the paper reads publicly (title, board,
  // session, topic, scheme state, the board's own link) and only the actions
  // need an account: sitting it, having it marked, keeping progress.
  const subjectPath = paperSubjectPath(input);
  if (subjectPath) {
    breadcrumbs.push({ name: input.subjectName ?? input.subjectSlug ?? "Subject", path: subjectPath });
  }
  breadcrumbs.push({ name: input.title, path });

  const resource: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LearningResource",
    name: input.title,
    description,
    url: `${SITE_URL}${path}`,
    learningResourceType: "Past paper",
    about: { "@type": "Thing", name: board },
    isPartOf: {
      "@type": "CollectionPage",
      name: "Past papers",
      url: `${SITE_URL}/past-papers`,
    },
  };
  if (input.level) resource.educationalLevel = levelLabel(input.level);
  if (dateModified) resource.dateModified = dateModified;

  return {
    path,
    noindex: false,
    title,
    description,
    jsonLd: [resource, breadcrumbJsonLd(breadcrumbs)],
  };
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");
}

function escapeAttr(value: string): string {
  return escapeHtml(value).replace(/'/g, "&#39;");
}

/**
 * The static body a crawler sees before (or instead of) React. It deliberately
 * contains no private path and no download control: the only paper destination
 * is the board's own page.
 */
export function paperBodyHtml(input: PaperSeoInput, related: PaperSeoInput[] = []): string {
  const board = archiveBoard({
    title: input.title,
    session: input.session,
    year: input.year,
    source_url: input.sourceUrl,
  });
  const destination = paperDestinationFor(input);
  const access = boardPaperAccess({
    title: input.title,
    session: input.session,
    year: input.year,
    source_url: input.sourceUrl,
  });
  const accessNote = destination?.drive
    ? "The paper opens in Google Drive, free, without an account."
    : destination?.hosted
      ? "The paper is hosted on Clutch Marks and opens here, free, without an account."
      : destination?.exact
      ? `The board publishes this paper itself on the ${board} site.`
      : paperAccessNote(access) ?? `Free to open on the ${board} site.`;
  const subjectPath = paperSubjectPath(input);
  const topicPath = paperTopicPath(input);
  const sitting = sittingOf(input);
  const qualification = [input.subjectName ?? input.subjectSlug, input.level ? levelLabel(input.level) : null]
    .filter(Boolean)
    .join(" · ");

  const crumbs = [
    `<a href="/past-papers" style="color:inherit">Past papers</a>`,
    ...(subjectPath ? [`<a href="${escapeAttr(subjectPath)}" style="color:inherit">${escapeHtml(input.subjectName ?? "Subject")}</a>`] : []),
    `<span aria-current="page">${escapeHtml(input.title)}</span>`,
  ].join(" / ");

  const relatedLinks = related
    .filter((paper) => paper.id !== input.id)
    .slice(0, 8)
    .map(
      (paper) =>
        `<li style="margin:0 0 .3rem"><a href="${escapeAttr(paperPath(paper.id))}" style="color:inherit">${escapeHtml(paper.title)}</a></li>`,
    )
    .join("\n");

  const siblings = [
    ["/lessons", "Lessons"],
    ["/notes", "Revision notes"],
    ["/quizzes", "Topic quizzes"],
    ["/past-papers", "Past papers"],
    ["/subjects", "All subjects"],
  ]
    .map(([href, label]) => `<li style="margin:0 0 .25rem"><a href="${href}" style="color:inherit">${escapeHtml(label)}</a></li>`)
    .join("\n");

  return `  <main data-prerender-body="static" id="prerender-static" style="max-width:44rem;margin:0 auto;padding:2.5rem 1rem;font-family:system-ui,-apple-system,'Segoe UI',sans-serif;line-height:1.7;color:#1b1b1b">
    <nav aria-label="Breadcrumb" style="font-size:.9rem;opacity:.75;margin:0 0 1rem">${crumbs}</nav>
    <h1 style="margin:0 0 .75rem;font-size:1.7rem;line-height:1.25">${escapeHtml(input.title)}</h1>
    <p style="margin:0 0 .75rem;font-size:.9rem;opacity:.7">${escapeHtml([sitting, qualification].filter(Boolean).join(" · "))}</p>
    <p style="margin:0 0 1rem">${escapeHtml(input.title)} is a past exam paper${qualification ? ` for ${qualification}` : ""}${sitting ? `, sat in ${sitting}` : ""}. ${input.driveFileId ? "This paper opens in Google Drive, free, without an account." : input.hostedPaperKey ? "This paper is hosted on Clutch Marks and opens here." : "The paper and its mark scheme are published by the exam board, and this page sends you to the board's own copy rather than mirroring it."}</p>
    <p style="margin:0 0 1rem">${escapeHtml(accessNote)} Clutch Marks does not charge for reading past papers or for finding them: the archive is open to everyone, and this paper has its own permanent page here.</p>
    <p style="margin:0 0 1.5rem">${destination ? `<a href="${escapeAttr(destination.url)}" target="_blank" rel="noopener noreferrer" style="color:#0b5cad">${escapeHtml(destination.exact ? EXACT_PAPER_LABEL : paperLinkLabel(access))}${destination.drive ? " on Google Drive" : destination.hosted ? " on Clutch Marks" : ` on the ${escapeHtml(board)} site`}</a>` : `<a href="/past-papers" style="color:#0b5cad">Find this paper in the archive</a>`}</p>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">Read more</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
      <li style="margin:0 0 .3rem"><a href="/past-papers" style="color:inherit">Every past paper in the archive</a></li>
      ${subjectPath ? `<li style="margin:0 0 .3rem"><a href="${escapeAttr(subjectPath)}" style="color:inherit">${escapeHtml(input.subjectName ?? "Subject")} revision hub</a></li>` : ""}
      ${topicPath ? `<li style="margin:0 0 .3rem"><a href="${escapeAttr(topicPath)}" style="color:inherit">${escapeHtml(input.topicName ?? "Topic")} papers</a></li>` : ""}
      ${relatedLinks}
    </ul>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">More from Clutch Marks</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${siblings}
    </ul>
  </main>`;
}
