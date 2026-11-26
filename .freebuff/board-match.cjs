/**
 * Which exam board a subject belongs to, and which board a piece of content
 * says it is about.
 *
 * The subject is the authority: `computer-science` is Cambridge, `computer-
 * science-edexcel` is Edexcel, `biology-ial` is OxfordAQA International A-level.
 * Content carries its own claim — "Edexcel IAL Chemistry WCH12", "Pearson
 * Edexcel…", "Cambridge IGCSE 0625" — and when the two disagree the row is in
 * the wrong subject, which is how Edexcel IAL notes ended up on Cambridge AS
 * Computer Science (2026-11-25).
 *
 * `firstBoard`, not "any board named", is deliberate: a Cambridge note may
 * close a paragraph with "the AS notes begin with Edexcel IAL Unit 1" and still
 * be Cambridge content, so the *first* board the note claims is the one it is
 * about. `cambridge` does not match a bare "cie" without word boundaries,
 * because that substring appears inside ordinary words.
 */

const BOARD_PATTERNS = [
  { board: "edexcel", re: /edexcel|pearson/gi },
  { board: "oxfordaqa", re: /oxford\s*aqa|oxfordaqa|oxford international aqa/gi },
  { board: "cambridge", re: /cambridge|\bcaie\b|\bcie\b/gi },
];

const BOARDS = BOARD_PATTERNS.map((entry) => entry.board);

/**
 * The board a subject level belongs to.
 *
 * `subject_levels.board` is authoritative — Biology and Chemistry mix a
 * Cambridge OL level with Edexcel AS/A2 levels in one subject, and those Edexcel
 * levels carry Edexcel content legitimately. The slug is only a fallback for
 * rows that predate the column.
 */
function ownBoard(slugOrBoard, board) {
  const explicit = String(board || "").toLowerCase().trim();
  if (BOARDS.includes(explicit)) return explicit;
  const s = String(slugOrBoard || "").toLowerCase();
  if (s.includes("edexcel")) return "edexcel";
  if (s.includes("oxfordaqa") || s.endsWith("-ial") || /(^|-)oxford$/.test(s)) return "oxfordaqa";
  return "cambridge";
}

/** The first board a passage claims, or null when it claims none. */
function firstBoard(text) {
  const haystack = String(text || "");
  let best = null;
  for (const { board, re } of BOARD_PATTERNS) {
    re.lastIndex = 0;
    const match = re.exec(haystack);
    if (match && (best === null || match.index < best.index)) {
      best = { board, index: match.index };
    }
  }
  return best ? best.board : null;
}

/**
 * The verdict for one row.
 *
 * `title` is checked on its own and wins: a title that names another board is a
 * mis-filed row even when the body is vague. Otherwise the declared board comes
 * from the lead of the body (`lead`), which is where a note states its
 * qualification.
 */
function checkRow({ subjectSlug, board, title, lead }) {
  const own = ownBoard(subjectSlug, board);
  const inTitle = firstBoard(title);
  if (inTitle && inTitle !== own) {
    return { ok: false, own, declared: inTitle, where: "title" };
  }
  const inLead = firstBoard(lead);
  if (inLead && inLead !== own) {
    return { ok: false, own, declared: inLead, where: "lead" };
  }
  return { ok: true, own, declared: inTitle || inLead, where: null };
}

/** Plain text from stored HTML, for reading the lead of a note. */
function htmlToText(html, limit = 1200) {
  return String(html || "")
    .slice(0, limit * 4)
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;|&#\d+;/gi, " ")
    .replace(/\s+/g, " ")
    .slice(0, limit);
}

module.exports = { BOARDS, ownBoard, firstBoard, checkRow, htmlToText };
