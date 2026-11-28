// Past-paper file helpers.
//
// The archive rows carry the board's own paper code in two places — the title
// ("… Computer Science 0478 — Paper 1: Computer Systems (0478/12)") and the
// trailing digits of `paper_number` ("Paper 1 (12)") — while the PDFs an admin
// downloads from the boards are named by convention:
//
//   Cambridge: 0478_s24_qp_12.pdf      (qp = question paper, ms = mark scheme)
//   Cambridge: 0625_w23_ms_42.pdf
//   Edexcel:   WMA12_01_que_20240118.pdf
//   Edexcel:   WMA12_01_msc_20240307.pdf
//
// Both sides are parsed here so a folder of papers can be attached in bulk
// without the admin hand-picking a row per file.

export type PaperKind = "paper" | "mark_scheme" | "unknown";

export interface ArchivePaper {
  id: string;
  title: string;
  year: number | null;
  session: string | null;
  paper_number: string | null;
}

export interface ParsedPaperFileName {
  fileName: string;
  /** Board paper/syllabus code, uppercase: "0478", "WMA12", "9709". */
  code: string | null;
  /** Paper identifier as used by the board: "12", "41", "01". */
  paperToken: string | null;
  year: number | null;
  session: string | null;
  kind: PaperKind;
}

export interface PaperFileMatch {
  file: ParsedPaperFileName;
  /** Chosen row, or the only candidate when the match is exact. */
  row: ArchivePaper | null;
  status: "ready" | "ambiguous" | "unmatched";
  /** Rows the file could belong to when `status` is "ambiguous". */
  candidates: ArchivePaper[];
  /** Short, human-readable explanation of the decision. */
  reason: string;
}

/**
 * The sittings the archive files papers into.
 *
 * `January` is its own series, not a variant of Cambridge's February/March one:
 * OxfordAQA International A-level runs it, and its resource pages are titled
 * "January 2026 past papers". Measured 2026-11-24, 130 archive rows carry it and
 * every one is OxfordAQA AS/A2 (biology, chemistry, physics, mathematics). It
 * was missing from this list, so `sortSessions` ranked those papers after the
 * specimen papers — the year's first sitting listed last.
 */
const SESSIONS = ["January", "Feb/Mar", "May/June", "Oct/Nov"];

/** `(0478/12)` or `(WMA12/01)` — the board's code + paper number. */
const TITLE_CODE_RE = /\(([A-Z]{2,4}\d{2,4}|\d{4})\s*\/\s*(\d{1,3})\)/i;
/** Fallback: any 4-digit syllabus code that appears in the title. */
const TITLE_BARE_CODE_RE = /\b(\d{4})\b/;
/** `Paper 1 (12)` / `Paper 2 (21)` — trailing digits are the paper token. */
const PAPER_NUMBER_RE = /\((\d{1,3})\)\s*$/;

/** Tokens that identify what a file is. */
const KIND_TOKENS: Record<string, PaperKind> = {
  qp: "paper",
  q: "paper",
  que: "paper",
  question: "paper",
  ms: "mark_scheme",
  msc: "mark_scheme",
  msd: "mark_scheme",
  rms: "mark_scheme",
  mrk: "mark_scheme",
  mark: "mark_scheme",
};

/**
 * Scan the filename into meaningful pieces, in order.
 *
 * Scanning (rather than splitting on separators) keeps `s24` whole — splitting
 * on the letter/digit boundary turned it into `s` + `24`, which then read `24`
 * as the paper number and lost the session and year entirely. It also copes
 * with names that have no separators at all, like `0580S24QP22v2`.
 */
const PIECE_RE = /([smw]\d{2})|(20\d{6})|([a-z]{2,4}\d{2,4})|(\d{4})|([a-z]+)|(\d{1,3})/gi;

function scanPieces(fileName: string): string[] {
  const base = fileName.replace(/\.[a-z0-9]+$/i, "").toLowerCase();
  return [...base.matchAll(PIECE_RE)].map((m) => m[0]);
}

/** Turn a 2-digit board year ("24") into 2024. */
function toFullYear(twoDigits: string): number | null {
  const n = Number(twoDigits);
  if (!Number.isFinite(n)) return null;
  return n >= 90 ? 1900 + n : 2000 + n;
}

/** Session letter used by Cambridge: s = May/June, w = Oct/Nov, m = Feb/Mar. */
function sessionFromLetter(letter: string): string | null {
  if (letter === "s") return "May/June";
  if (letter === "w") return "Oct/Nov";
  if (letter === "m") return "Feb/Mar";
  return null;
}

/**
 * Month of an Edexcel-style yyyymmdd date → the session the archive uses.
 *
 * A January *date* stays `Feb/Mar` here on purpose: Edexcel's January IAL
 * sitting is filed under Feb/Mar across the archive (docs/past-papers.md, the
 * 2026-10-31 calendar pass), so a `…_20240118` file must keep matching those
 * rows. The `January` series label belongs to the OxfordAQA rows and to the
 * month-name filenames the harvester reads, not to this date form.
 */
function sessionFromMonth(month: number): string | null {
  if (month >= 1 && month <= 3) return "Feb/Mar";
  if (month >= 5 && month <= 6) return "May/June";
  if (month >= 9 && month <= 11) return "Oct/Nov";
  return null;
}

export function parsePaperFileName(fileName: string): ParsedPaperFileName {
  const tokens = scanPieces(fileName);
  let code: string | null = null;
  let paperToken: string | null = null;
  let year: number | null = null;
  let session: string | null = null;
  let kind: PaperKind = "unknown";

  for (const token of tokens) {
    // 4-digit syllabus code (Cambridge) — skip the 4-digit year range.
    if (/^\d{4}$/.test(token) && !code) {
      const asYear = Number(token);
      if (asYear >= 2015 && asYear <= 2035) { year ??= asYear; continue; }
      code = token;
      continue;
    }
    // Letter-led board code: WMA12, YPH11, XMA01.
    const boardCode = token.match(/^([a-z]{2,4})(\d{2})$/);
    if (boardCode && !code) { code = (boardCode[1] + boardCode[2]).toUpperCase(); continue; }
    // Cambridge session token: s24 / w23 / m21.
    const sessionToken = token.match(/^([smw])(\d{2})$/);
    if (sessionToken) {
      session ??= sessionFromLetter(sessionToken[1]);
      year ??= toFullYear(sessionToken[2]);
      continue;
    }
    // Edexcel exam date: 20240118.
    const dateToken = token.match(/^(20\d{2})(0[1-9]|1[0-2])([0-3]\d)$/);
    if (dateToken) {
      year ??= Number(dateToken[1]);
      session ??= sessionFromMonth(Number(dateToken[2]));
      continue;
    }
    if (KIND_TOKENS[token]) { kind = KIND_TOKENS[token]; continue; }
    if (/^\d{1,3}$/.test(token) && !paperToken) {
      const n = Number(token);
      // Plausible paper numbers only: 1–99 but not a year fragment.
      if (n >= 1 && n <= 99) { paperToken = String(n).padStart(2, "0"); continue; }
    }
  }

  return { fileName, code, paperToken, year, session, kind };
}

export function archivePaperKeys(row: ArchivePaper): { code: string | null; paperToken: string | null } {
  const title = row.title ?? "";
  const codeMatch = title.match(TITLE_CODE_RE);
  let code: string | null = null;
  let paperToken: string | null = null;

  if (codeMatch) {
    code = codeMatch[1].toUpperCase();
    paperToken = codeMatch[2].padStart(2, "0");
  } else {
    const bare = title.match(TITLE_BARE_CODE_RE);
    if (bare) code = bare[1];
  }
  if (!paperToken) {
    const num = (row.paper_number ?? "").match(PAPER_NUMBER_RE);
    if (num) paperToken = num[1].padStart(2, "0");
  }
  return { code, paperToken };
}

/** Score a candidate: higher is better; -1 means "cannot be this row". */
function scoreCandidate(file: ParsedPaperFileName, row: ArchivePaper): number {
  const keys = archivePaperKeys(row);
  // The code is the strongest signal — without it, a match is a guess.
  if (!file.code || !keys.code || file.code !== keys.code) return -1;
  let score = 10;
  if (file.paperToken && keys.paperToken && file.paperToken === keys.paperToken) score += 10;
  else if (file.paperToken && keys.paperToken) return -1; // both known, they disagree
  if (file.year) {
    if (!row.year || row.year !== file.year) return -1;
    score += 5;
  }
  if (file.session) {
    if (row.session === file.session) score += 3;
  }
  return score;
}

/**
 * Match a folder of board PDFs to archive rows.
 *
 * `status` is "ready" when one row stands clearly above the rest, "ambiguous"
 * when several rows tie (the archive keeps one row per year/session, so a file
 * with no year token cannot choose between them), and "unmatched" when no row
 * carries the same board code.
 */
export function matchPaperFiles(fileNames: string[], rows: ArchivePaper[]): PaperFileMatch[] {
  return fileNames.map((fileName) => {
    const file = parsePaperFileName(fileName);
    if (!file.code) {
      return { file, row: null, status: "unmatched" as const, candidates: [], reason: "No board paper code in the filename" };
    }
    const scored = rows
      .map((row) => ({ row, score: scoreCandidate(file, row) }))
      .filter((s) => s.score >= 0)
      .sort((a, b) => b.score - a.score);

    if (scored.length === 0) {
      return { file, row: null, status: "unmatched" as const, candidates: [], reason: `No archive row for ${file.code}` };
    }
    const best = scored[0];
    const tied = scored.filter((s) => s.score === best.score);
    if (tied.length > 1) {
      return {
        file,
        row: null,
        status: "ambiguous" as const,
        candidates: tied.map((t) => t.row),
        reason: `Same code and paper in ${tied.length} years — pick one`,
      };
    }
    const missing = !file.year && !file.session && !file.paperToken;
    if (missing) {
      return { file, row: null, status: "ambiguous" as const, candidates: scored.map((s) => s.row), reason: "Filename carries no year, session or paper number" };
    }
    return {
      file,
      row: best.row,
      status: "ready" as const,
      candidates: [best.row],
      reason: file.year && file.session ? `${file.code}/${file.paperToken ?? "—"} · ${file.session} ${file.year}` : `${file.code}/${file.paperToken ?? "—"}`,
    };
  });
}

/**
 * Where each qualification publishes its own past papers.
 *
 * A paper opens from the first of four places: a Google Drive file
 * (`drive_file_id`), a copy hosted in this site's own `/papers/` folder
 * (`hosted_paper_key`), the board's own file for that paper, then the board's
 * page for the qualification. A third-party mirror is never a destination —
 * when none of those exists the card offers no outbound link at all.
 *
 * Drive files are the owner's choice (2026-11-26): the account has the space,
 * and one file per paper gives each row an exact, stable URL. Hosted copies
 * and Drive files are both a copyright decision rather than a technical one —
 * read `docs/past-papers-licensing.md` before adding more.
 *
 * Keyed `subject_slug/LEVEL/board`, because Physics AS is Cambridge 9702 for
 * some rows and Edexcel IAL for others, and Maths AS likewise. Every URL was
 * checked live (HTTP 200) when written; check a replacement the same way, since
 * a dead board link is worse than no link at all.
 */
const BOARD_PAPER_PAGES: Record<string, string> = {
  // Cambridge International — the /past-papers/ page of the qualification.
  "mathematics/OL/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-mathematics-0580/past-papers/",
  "mathematics/AS/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/",
  "mathematics/A2/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-mathematics-9709/past-papers/",
  "physics/OL/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-physics-0625/past-papers/",
  "physics/AS/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-physics-9702/past-papers/",
  "physics/A2/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-physics-9702/past-papers/",
  "computer-science/OL/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-computer-science-0478/past-papers/",
  "computer-science/AS/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/past-papers/",
  "computer-science/A2/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-computer-science-9618/past-papers/",
  "biology/OL/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-biology-0610/past-papers/",
  "chemistry/OL/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-chemistry-0620/past-papers/",
  "english-first-language-cambridge/IGCSE/cambridge": "https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-igcse-english-first-language-0500/past-papers/",
  // Pearson Edexcel IAL — the qualification's course-materials page.
  // Pearson IAL — its past-paper **search**, not the course-materials page.
  // Measured in a real browser: the course-materials page renders zero paper
  // links, while this page is the library students actually download from.
  "mathematics/AS/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Mathematics%20(2018)",
  "mathematics/A2/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Mathematics%20(2018)",
  "physics/AS/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Physics%20(2018)",
  "physics/A2/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Physics%20(2018)",
  "biology/AS/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Biology%20(2018)",
  "biology/A2/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Biology%20(2018)",
  "chemistry/AS/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Chemistry%20(2018)",
  "chemistry/A2/edexcel": "https://qualifications.pearson.com/en/support/support-topics/exams/past-papers.html?Qualification-Family=International-Advanced-Level&Qualification-Subject=Chemistry%20(2018)",
  // OxfordAQA — the qualification page itself.
  "english-as-a-second-language-oxford/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-english-as-a-second-language-9280/",
  "chemistry-ial/AS/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-as-and-a-level-chemistry-9620/",
  "chemistry-ial/A2/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-as-and-a-level-chemistry-9620/",
  // The five International GCSE qualifications. Each URL was opened and
  // answered 200 before it was written here — a paper desk that links a board
  // 404 is worse than one that links nothing.
  "biology-oxfordaqa/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-biology-9201/",
  "chemistry-oxfordaqa/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-chemistry-9202/",
  "physics-oxfordaqa/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-physics-9203/",
  "mathematics-oxfordaqa/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-mathematics-9260/",
  "computer-science-oxfordaqa/IGCSE/oxfordaqa": "https://www.oxfordaqa.com/qualification/international-gcse-computer-science-9210/",
  // UK AQA — the qualification's assessment-resources page, which lists the
  // papers themselves. Added 2026-11-27; every row carries its own
  // `official_paper_url`, so this page is only the fallback.
  "mathematics-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/mathematics/gcse/mathematics-8300/assessment-resources",
  "physics-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/physics/gcse/physics-8463/assessment-resources",
  "chemistry-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/chemistry/gcse/chemistry-8462/assessment-resources",
  "biology-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/biology/gcse/biology-8461/assessment-resources",
  "computer-science-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/computer-science/gcse/computer-science-8525/assessment-resources",
  "english-language-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/english/gcse/english-8700/assessment-resources",
  "english-literature-aqa/GCSE/aqa": "https://www.aqa.org.uk/subjects/english/gcse/english-literature-8702/assessment-resources",
};

/** Map `archiveBoard`'s label onto the key used above. */
const BOARD_KEY: Record<string, string> = {
  "Cambridge International": "cambridge",
  "Pearson Edexcel": "edexcel",
  "OxfordAQA": "oxfordaqa",
};

/**
 * True when a URL is on a board's own domain.
 *
 * `cdn.sanity.io` is a special case: AQA stopped publishing 2024+ papers on
 * `filestore.aqa.org.uk` (that host 404s for them) and serves them from its
 * CMS's asset CDN instead. A bare Sanity URL is not a board, so only AQA's own
 * project id counts — `p28bar15`, which is the project every aqa.org.uk
 * assessment-resources page references.
 */
export function isOfficialBoardUrl(url: string | null | undefined): boolean {
  if (!url) return false;
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.toLowerCase();
    if (host === "cdn.sanity.io") return parsed.pathname.startsWith("/files/p28bar15/");
    return ["cambridgeinternational.org", "pearson.com", "edexcel.com", "oxfordaqa.com", "aqa.org.uk"]
      .some((domain) => host === domain || host.endsWith(`.${domain}`));
  } catch {
    return false;
  }
}

export interface BoardLinkablePaper extends ArchiveFilterablePaper {
  subject_slug?: string | null;
  level?: string | null;
  /** The Drive file for this exact paper, when one is linked. */
  drive_file_id?: string | null;
  /** A same-origin copy in the site's /papers/ folder, when one is staged. */
  hosted_paper_key?: string | null;
  /** The board's own file for this exact paper, when it publishes one. */
  official_paper_url?: string | null;
}

/** Button text when the destination is the paper itself, not the board's page. */
export const EXACT_PAPER_LABEL = "Open the paper";

/** A card's outbound destination and whether it is the paper itself. */
export interface PaperDestination {
  url: string;
  /**
   * `true` only when `url` is the paper itself (ours or the board's), not the
   * qualification page. The copy depends on it: a qualification page cannot
   * promise a paper, and a paper link should not warn about a sign-in it does
   * not need.
   */
  exact: boolean;
  /** `true` when the paper opens in Google Drive. */
  drive?: boolean;
  /** `true` when the file is served from this site's own /papers/ folder. */
  hosted?: boolean;
}

/**
 * Where a paper card opens.
 *
 * `official_paper_url` is the board's file for that paper — harvested from the
 * board and stored only after it answered PDF bytes
 * (`.freebuff/harvest-official-paper-urls.cjs`). It wins over the
 * qualification page whenever it is present and on a board domain. Everything
 * else keeps the page the archive already used: a paper the board does not
 * publish publicly has no exact URL, and pointing at a mirror instead is the
 * one thing this module must never do.
 */
export function paperDestination(paper: BoardLinkablePaper): PaperDestination | null {
  // A staged copy is the paper itself, so it outranks the board's link: it is
  // the one destination that cannot rot, be moved behind a centre login or
  // disappear when a board retires a qualification.
  // Drive first: the owner's chosen home for the files, and the destination
  // that is already populated.
  const drive = drivePaperUrl(paper.drive_file_id);
  if (drive) return { url: drive, exact: true, drive: true };
  const hosted = hostedPaperUrl(paper.hosted_paper_key);
  if (hosted) return { url: hosted, exact: true, hosted: true };
  const exact = typeof paper.official_paper_url === "string" ? paper.official_paper_url : null;
  if (exact && isOfficialBoardUrl(exact)) return { url: exact, exact: true };
  const page = officialPaperPage(paper);
  return page ? { url: page, exact: false } : null;
}

/** Drive ids are URL-safe; a URL pasted into this column is refused. */
const DRIVE_FILE_ID_RE = /^[A-Za-z0-9_-]{10,}$/;

/**
 * The Drive file for a paper, or null when the stored id is malformed.
 *
 * `drive_file_id` is a column value, so it is untrusted: only an id shape is
 * accepted, never a URL. `/view` is Drive's viewer, which is the destination
 * that works for a signed-out reader without a download token; a `uc?export=`
 * link forces a download and is the one that hits Drive's per-file quota.
 */
export function drivePaperUrl(id: string | null | undefined): string | null {
  const value = String(id ?? "").trim();
  if (!DRIVE_FILE_ID_RE.test(value)) return null;
  return `https://drive.google.com/file/d/${value}/view`;
}

/**
 * The same-origin URL for a staged paper, or null when the stored key is not a
 * plain file under `papers/`.
 *
 * The key is a column value, so it is untrusted input: a scheme
 * (`https://…`), a `..` segment or a nested path is refused rather than
 * turned into a link, and only a `.pdf` is accepted. `scripts/stage-past-papers.ts`
 * writes `papers/<uuid>-<hash>.pdf`, one flat file per paper.
 */
export function hostedPaperUrl(key: string | null | undefined): string | null {
  if (!key) return null;
  const trimmed = String(key).trim().replace(/^\/+/, "");
  const file = trimmed.replace(/^papers\//i, "");
  if (!file || file.includes("/") || file.includes("\\") || file.includes("..")) return null;
  if (!/^[A-Za-z0-9._-]+\.pdf$/i.test(file)) return null;
  return `/papers/${encodeURIComponent(file)}`;
}

/**
 * The board's own page for a paper's qualification — the only place a paper is
 * ever opened from now on.
 *
 * `source_url` is used only when it is already an official board URL: most
 * hosted rows carry a third-party mirror there, and linking that would defeat
 * the point of the change.
 */
export function officialPaperPage(paper: BoardLinkablePaper): string | null {
  const source = isOfficialBoardUrl(paper.source_url) ? (paper.source_url as string) : null;
  // `paperDestination` starts here, so this stays the one place that decides
  // which board page a qualification maps to.
  // OxfordAQA's per-series resource page is deeper than the qualification
  // page. Once a row has been linked to its own sitting, that link is the one
  // that lists the papers for that sitting, so keep it.
  if (source && /^https:\/\/www\.oxfordaqa\.com\/resources\//i.test(source)) return source;
  const board = BOARD_KEY[archiveBoard(paper)] ?? "cambridge";
  const key = `${String(paper.subject_slug ?? "").toLowerCase()}/${String(paper.level ?? "").toUpperCase()}/${board}`;
  const mapped = BOARD_PAPER_PAGES[key];
  if (mapped) return mapped;
  return source;
}

/**
 * What a student actually gets at the destination.
 *
 * Only Cambridge publishes every paper openly. Pearson's papers sit behind its
 * past-paper search — free, but recent sessions need a centre login — and
 * OxfordAQA releases past papers to schools, with only specimen papers public.
 * The archive's cards said "Get the paper" for all three, which promised a
 * download those two boards do not give; the label and note now match reality.
 */
export type PaperAccess = "open" | "sign-in" | "schools";

export function boardPaperAccess(paper: BoardLinkablePaper): PaperAccess {
  const board = archiveBoard(paper);
  // AQA publishes every past paper and mark scheme openly, like Cambridge.
  if (board === "Cambridge International" || board === "AQA") return "open";
  if (board === "Pearson Edexcel") return "sign-in";
  return "schools";
}

/** A one-line expectation, or null when the paper opens with no account. */
export function paperAccessNote(access: PaperAccess): string | null {
  if (access === "open") return null;
  if (access === "sign-in") return "Free for students — Pearson asks you to sign in for the most recent sittings";
  return "OxfordAQA releases past papers to schools; its specimen papers are public";
}

/** Button text: a promise only where the board keeps it. */
export function paperLinkLabel(access: PaperAccess): string {
  if (access === "open") return "Get the paper";
  if (access === "sign-in") return "Past papers on Pearson";
  return "Past papers on OxfordAQA";
}

/** Human name for the exam board behind a source URL. */
export function boardLabel(sourceUrl: string | null | undefined): string | null {
  if (!sourceUrl) return null;
  let host: string;
  try {
    host = new URL(sourceUrl).hostname.toLowerCase();
  } catch {
    return null;
  }
  if (host.endsWith("cambridgeinternational.org")) return "Cambridge International";
  if (host.endsWith("pearson.com") || host.endsWith("edexcel.com")) return "Pearson Edexcel";
  // OxfordAQA rows carry no board prefix ("OxfordAQA International GCSE …"), so
  // this map is what keeps the board filter reading "OxfordAQA" instead of the
  // bare host.
  if (host.endsWith("oxfordaqa.com")) return "OxfordAQA";
  if (host.endsWith("ocr.org.uk")) return "OCR";
  if (host.endsWith("aqa.org.uk")) return "AQA";
  if (host.endsWith("wjec.co.uk")) return "WJEC";
  if (host.endsWith("ccea.org.uk")) return "CCEA";
  return host.replace(/^www\./, "");
}

/**
 * A safe filename for a downloaded paper or mark scheme.
 *
 * Titles carry the board code in parentheses ("… (0478/12)"), and a `/` in the
 * `download` attribute is read as a path separator, so the browser would keep
 * only the tail. Strip the characters filesystems and the attribute dislike and
 * append the slot so a paper and its mark scheme don't collide in Downloads.
 */
export function paperFileName(title: string, slot: "paper" | "mark-scheme"): string {
  const safe = String(title ?? "")
    .replace(/[\\/:*?"<>|]+/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, 120)
    .trim();
  return `${safe || "past paper"}${slot === "mark-scheme" ? " (mark scheme)" : ""}.pdf`;
}

export const ALL_SESSIONS = SESSIONS;

/** Sessions the boards run, in calendar order. `Specimen` is included so the
 *  sample papers (which carry their own session) are always reachable. */
export const SESSION_ORDER = ["January", "Feb/Mar", "May/June", "Oct/Nov", "Specimen"];

/** Order sessions by the board calendar, extras last. */
export function sortSessions(a: string, b: string): number {
  const ia = SESSION_ORDER.indexOf(a);
  const ib = SESSION_ORDER.indexOf(b);
  if (ia !== -1 || ib !== -1) return (ia === -1 ? 99 : ia) - (ib === -1 ? 99 : ib);
  return a.localeCompare(b);
}

/**
 * The sessions the given papers actually use, in board-calendar order.
 *
 * The archive filter used to seed its option list with the whole calendar, which
 * was harmless while every session existed somewhere and became wrong once
 * `January` was added: it is OxfordAQA's series, so a Cambridge or IGCSE student
 * was offered an option whose every selection empties the list. Rows with no
 * session contribute nothing, and an empty list means "no choice to offer".
 */
export function sessionOptionsFor(papers: readonly ArchiveFilterablePaper[]): string[] {
  const set = new Set<string>();
  for (const paper of papers) if (paper?.session) set.add(paper.session);
  return [...set].sort(sortSessions);
}

/** Anything the archive filter needs from a row. The row may carry more. */
export interface ArchiveFilterablePaper {
  title: string;
  year?: number | null;
  session?: string | null;
  paper_number?: string | null;
  level?: string | null;
  source_url?: string | null;
}

export interface ArchiveFilters {
  /** Free-text query; matches title/paper/session/board/year. */
  search?: string;
  /** `subject_level` id. `null`/"all" = any. */
  level?: string | null;
  /** Board label, e.g. "Pearson Edexcel". `null`/"all" = any. */
  board?: string | null;
  /** Paper-group label, e.g. "Paper 1". `null`/"all" = any. */
  paper?: string | null;
  /** e.g. "May/June", "Specimen". `null`/"all" = any. */
  session?: string | null;
  /** Exact year. `null`/"all" = any. */
  year?: number | null;
}

/**
 * Exam board behind an archive row. The title leads with the board for most
 * rows ("Cambridge IGCSE …", "Edexcel IAL …"); the 9600-series AS/A Level rows
 * carry no board prefix, so fall back to the source link, then to Cambridge.
 */
export function archiveBoard(p: ArchiveFilterablePaper): string {
  const title = String(p?.title ?? "");
  if (/^edexcel\b/i.test(title)) return "Pearson Edexcel";
  if (/^cambridge\b/i.test(title)) return "Cambridge International";
  // AQA rows lead with the board ("AQA GCSE …"); without this they would fall
  // through to the source link and then to Cambridge, filing every UK AQA paper
  // under another board's filter.
  if (/^aqa\b/i.test(title)) return "AQA";
  return boardLabel(p?.source_url) ?? "Cambridge International";
}

/**
 * The part of the title after the em dash is the paper's own name
 * ("Paper 1: Core (0580/12)", "Unit 3: …", "Mechanics M1 (WME01/01)"). Strip
 * the board code in parentheses and collapse numbered papers to "Paper 1" /
 * "Unit 3" so the filter stays short.
 */
export function archivePaperGroup(p: ArchiveFilterablePaper): string {
  const title = String(p?.title ?? "");
  const after = title.includes("—") ? title.slice(title.indexOf("—") + 1).trim() : "";
  const base = (after || String(p?.paper_number ?? "")).replace(/\s*\([^)]*\)\s*$/, "").trim();
  const numbered = base.match(/^(paper|unit)\s+(\d+)/i);
  if (numbered) return `${numbered[1][0].toUpperCase()}${numbered[1].slice(1).toLowerCase()} ${numbered[2]}`;
  return base || String(p?.paper_number ?? "") || "—";
}

/** Papers first, then units, then the named Edexcel modules. */
export function paperSortKey(label: string): string {
  const numbered = label.match(/^(paper|unit)\s+(\d+)/i);
  if (numbered) return `${numbered[1].toLowerCase() === "paper" ? "0" : "1"}-${String(Number(numbered[2])).padStart(2, "0")}`;
  return `2-${label.toLowerCase()}`;
}

/** True when a row survives every non-`null` filter in `filters`. */
export function matchesArchiveFilters(p: ArchiveFilterablePaper, filters: ArchiveFilters): boolean {
  if (filters.level && filters.level !== "all" && p.level !== filters.level) return false;
  if (filters.board && filters.board !== "all" && archiveBoard(p) !== filters.board) return false;
  if (filters.paper && filters.paper !== "all" && archivePaperGroup(p) !== filters.paper) return false;
  if (filters.session && filters.session !== "all" && (p.session ?? "") !== filters.session) return false;
  if (filters.year != null && p.year !== filters.year) return false;
  const q = (filters.search ?? "").trim().toLowerCase();
  if (q) {
    const hay = [p.title, p.paper_number, p.session, archiveBoard(p), archivePaperGroup(p), String(p.year ?? "")]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    if (!hay.includes(q)) return false;
  }
  return true;
}

/**
 * Apply the archive filters to a list of rows.
 *
 * Deliberately pure and, crucially, applied to the *whole* list — callers must
 * run this before any free-preview slice, otherwise a search only ever sees the
 * first few rows and older papers / specimens look missing.
 */
export function filterArchivePapers<T extends ArchiveFilterablePaper>(papers: T[], filters: ArchiveFilters): T[] {
  return papers.filter((p) => matchesArchiveFilters(p, filters));
}

export interface SubjectScopedPaper extends ArchiveFilterablePaper {
  topic_id?: string | null;
  subject_slug?: string | null;
  level?: string | null;
}

export interface ArchiveSubjectScope {
  isAdmin: boolean;
  loaded: boolean;
  signedIn: boolean;
  pickedSubjectLevels: ReadonlySet<string>;
  topicSubjectLevels: ReadonlyMap<string, string>;
  /** Keyed as `${subject_slug}/${level}`, e.g. `mathematics/AS`. */
  subjectLevelByCode: ReadonlyMap<string, string>;
}

/**
 * Scope archive rows to a student's selected subject-levels. Topic-linked rows
 * use their topic relation; metadata-only past-paper rows use their persisted
 * subject_slug/level pair so archive records with no topic assignment are not
 * hidden from students.
 */
export function filterPapersForSubjects<T extends SubjectScopedPaper>(
  papers: T[],
  scope: ArchiveSubjectScope,
): T[] {
  if (scope.isAdmin || !scope.loaded) return papers;

  return papers.filter((paper) => {
    const topicLevel = paper.topic_id ? scope.topicSubjectLevels.get(paper.topic_id) : undefined;
    const code = paper.subject_slug && paper.level
      ? `${paper.subject_slug.toLowerCase()}/${paper.level.toUpperCase()}`
      : "";
    const levelId = topicLevel ?? scope.subjectLevelByCode.get(code);
    if (!levelId) return false;
    return !scope.signedIn || scope.pickedSubjectLevels.has(levelId);
  });
}
