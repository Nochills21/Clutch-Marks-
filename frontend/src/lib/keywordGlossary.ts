/**
 * Explaining a note's highlighted keywords.
 *
 * Notes bold their key terms — `LAN`, `client–server`, `peer-to-peer` — and the
 * reader styles those in the brand gold, so they look like links. Until now they
 * did nothing. This module decides which bolded runs are terms and what the note
 * itself says about them.
 *
 * The definition is always the note's own sentence, never a second glossary:
 * a hand-written dictionary would eventually disagree with the note the student
 * is reading, and there would be one per subject to keep in step. The heuristics
 * are deliberately shallow — a defining cue ("X is/are/means/refers to/covers…",
 * "X — …", "… called X") first, otherwise the sentence the term first appears in
 * — because the fallback still tells a reader where the term is introduced.
 */

/** A bolded run longer than this is emphasis inside prose, not a term. */
export const KEYWORD_MAX_WORDS = 4;
export const KEYWORD_MAX_CHARS = 42;

/** Definition sentences are quoted whole, up to this length. */
const DEFINITION_MAX_CHARS = 340;

const escapeRegExp = (value: string) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

/**
 * One regex for the term as written.
 *
 * Notes mix hyphens and dashes in the same phrase (`client–server` is an en
 * dash, `peer-to-peer` a hyphen), and a term's emphasis can be a plural or a
 * possessive of the sentence's form, so the dash class is normalized and the
 * match is whole-word but not case-sensitive.
 */
function termPattern(term: string): RegExp {
  const body = escapeRegExp(term.trim()).replace(/[–—-]+/g, "[–—-]");
  return new RegExp(`(?<![\\w–—-])${body}(?![\\w–—-])`, "i");
}

/** True when a bolded run is a term worth explaining rather than emphasis. */
export function isKeywordText(text: string): boolean {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length < 2 || clean.length > KEYWORD_MAX_CHARS) return false;
  if (clean.split(" ").length > KEYWORD_MAX_WORDS) return false;
  // A bolded number, formula or sentence fragment is emphasis, not a term.
  if (!/[a-z]/i.test(clean)) return false;
  if (/[.!?]$/.test(clean)) return false;
  // A part label such as "(a)" or "(iii)" numbers a question; it is not a term.
  if (/^\(?[a-z0-9]{1,4}\)$/i.test(clean)) return false;
  return true;
}

/**
 * The clauses and sentences of a note, longest context kept.
 *
 * Splitting on `;` and `:` as well as `.` matters for the notes' style: a
 * definition is often one item in a semicolon list ("a LAN covers one site …
 * a WLAN is a LAN using radio links"), and quoting the list would explain three
 * terms at once.
 */
/**
 * Units are split on `;` and `:` unconditionally, and on `.`/`?`/`!` only before
 * a capital, digit, quote or bracket.
 *
 * The looser rule on `;` is what keeps a list from becoming one long sentence:
 * notes write "a LAN covers one site …; a WLAN is a LAN using radio links", and
 * the second clause starts lower-case. Splitting on every period instead would
 * cut `e.g.` and `3.5` in half, which is why the full-stop branch is stricter.
 *
 * The last body seen is cached: `markKeywordTerms` asks for a definition once
 * per bolded term, and re-splitting a 20,000-character note for each one is the
 * only work here that would scale with the note rather than the term.
 */
let unitsCache: { body: string; units: string[] } | null = null;

function units(text: string): string[] {
  if (unitsCache?.body === text) return unitsCache.units;
  const out: string[] = [];
  let current = "";
  let depth = 0;

  // A hand-written splitter, not a regex: a `;` inside parentheses belongs to
  // the parenthetical list it is in. Splitting there cut "peer-to-peer (equal
  // machines sharing resources; cheap and simple …)" in half and opened the
  // card on the tail of the previous term's definition.
  for (let i = 0; i < text.length; i += 1) {
    const char = text[i];
    if (char === "(") depth += 1;
    if (char === ")") depth = Math.max(0, depth - 1);
    current += char;
    if (depth > 0) continue;

    const next = text[i + 1];
    const isBreak = char === ";" || char === ":" || char === "\n";
    const isSentenceEnd =
      (char === "." || char === "?" || char === "!") &&
      /\s/.test(next ?? " ") &&
      /[A-Z0-9(“"']/.test(text[i + 2] ?? "");
    if (isBreak || isSentenceEnd) {
      out.push(current.trim());
      current = "";
    }
  }
  if (current.trim()) out.push(current.trim());

  const cleaned = out.filter(Boolean);
  unitsCache = { body: text, units: cleaned };
  return cleaned;
}

/**
 * The note as plain text, with block boundaries kept.
 *
 * `innerText` (when the browser gives us one) separates paragraphs, list items
 * and table cells with newlines and tabs, and those boundaries are what make a
 * definition readable: `textContent` ran a table row together into "no cabling
 * Interference, obstacles, security risk, shared medium Serial transmission…".
 * Both separators become `;`, which the splitter already treats as a clause
 * break.
 */
export function noteBodyText(container: HTMLElement): string {
  // `textContent` (the fallback, used by jsdom) keeps the HTML source's own line
  // breaks, which are not clause boundaries — only innerText's newlines are.
  const inner = (container as HTMLElement & { innerText?: string }).innerText;
  if (typeof inner === "string") {
    return inner
      .replace(/[\t]+/g, " ; ")
      .replace(/[\r\n]+/g, " ; ")
      .replace(/\s+/g, " ")
      .trim();
  }
  return (container.textContent ?? "").replace(/\s+/g, " ").trim();
}

/**
 * The part of a long clause that belongs to this term.
 *
 * A term can sit late in a clause that compares two things ("client–server (…)
 * versus peer-to-peer (…)"), so when the term is more than a sentence-fragment
 * into the clause, the clause is cut back to the nearest contrast marker, list
 * dash or opening bracket before it.
 */
function clauseAround(unit: string, term: string): string {
  // The term's own pattern, so a hyphen in the caller's term matches an en dash
  // in the note.
  const idx = termPattern(term).exec(unit)?.index ?? -1;
  let start = 0;
  if (idx > 120) {
    const before = unit.slice(0, idx);
    let cut = -1;
    for (const marker of [" versus ", " vs ", " — ", " – ", "; ", "("]) {
      cut = Math.max(cut, before.lastIndexOf(marker));
    }
    if (cut > 0) start = cut + 1;
  }

  const tail = unit.slice(start).trim();
  // Cut the far side too: a comparison clause that starts with this term would
  // otherwise explain the term it is being contrasted with as well.
  const end = tail.search(/\s(?:versus|vs)\s/i);
  const text = end > 40 ? tail.slice(0, end) : tail;

  return text
    .trim()
    .replace(/^[;:(—–\-\s]+/, "")
    .replace(/^(?:versus|vs)\s+/i, "");
}

const cuePatterns = (term: string): RegExp[] => {
  const body = escapeRegExp(term.trim()).replace(/[–—-]+/g, "[–—-]");
  return [
    // "a LAN covers", "encapsulation means", "a protocol is defined as"
    new RegExp(
      `(?<![\\w–—-])${body}\\s+(?:is|are|was|were|means|refers to|covers|describes|denotes|stands for|is defined as|is called|are called)\\b`,
      "i",
    ),
    // "encapsulation — the wrapping of data"
    new RegExp(`(?<![\\w–—-])${body}\\s*[–—:-]\\s`, "i"),
    // "the process, called encapsulation,"
    new RegExp(`\\b(?:is|are|was|were)\\s+called\\s+${body}\\b`, "i"),
  ];
};

function trimToSentence(unit: string): string {
  if (unit.length <= DEFINITION_MAX_CHARS) return unit;
  const cut = unit.slice(0, DEFINITION_MAX_CHARS);
  const lastSpace = cut.lastIndexOf(" ");
  return `${(lastSpace > 80 ? cut.slice(0, lastSpace) : cut).replace(/[,;:]$/, "")}…`;
}

export interface KeywordDefinition {
  /** The note's own sentence, trimmed to one readable line. */
  definition: string;
}

/**
 * What the note says about `term`, or null when the term is not in the body.
 *
 * `body` is the note's whole text, so the first defining cue wins over a later
 * passing mention: a term can be bolded on its third appearance while the note
 * defined it once, in the paragraph above.
 */
export function definitionFor(term: string, body: string): KeywordDefinition | null {
  const clean = term.replace(/\s+/g, " ").trim();
  if (!clean) return null;
  const pattern = termPattern(clean);
  if (!pattern.test(body)) return null;

  const all = units(body);
  const mentioning = all.filter((unit) => pattern.test(unit));
  if (!mentioning.length) return null;

  for (const cue of cuePatterns(clean)) {
    const match = mentioning.find((unit) => cue.test(unit));
    if (match) return { definition: trimToSentence(clauseAround(match, clean)) };
  }
  return { definition: trimToSentence(clauseAround(mentioning[0], clean)) };
}

/** Longest explicit definition shown on the card. */
export const EXPLICIT_DEFINITION_MAX_CHARS = 400;

/**
 * The author's own definition for a term, written into the note as
 * `<strong data-def="…">term</strong>`.
 *
 * Rebuilt notes define their key terms explicitly, so the card can say exactly
 * what the term means instead of quoting whichever sentence mentions it first.
 * Older notes have no `data-def` and keep the sentence heuristics above.
 */
export function explicitDefinition(element: Element): string | null {
  const raw = element.getAttribute("data-def");
  if (!raw) return null;
  const clean = raw.replace(/\s+/g, " ").trim();
  if (!clean) return null;
  return trimTo(clean, EXPLICIT_DEFINITION_MAX_CHARS);
}

function trimTo(text: string, max: number): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const lastSpace = cut.lastIndexOf(" ");
  return `${lastSpace > 80 ? cut.slice(0, lastSpace) : cut}…`;
}

/**
 * The heading a keyword sits under, for the popover's context line.
 *
 * Walks back through the note's own heading elements rather than tracking a
 * section map, because the reader injects the note as one HTML string.
 */
export function headingFor(element: Element, root: ParentNode): string | null {
  const headings = [...root.querySelectorAll("h2, h3, h4")];
  let found: string | null = null;
  for (const heading of headings) {
    if (heading.compareDocumentPosition(element) & Node.DOCUMENT_POSITION_FOLLOWING) {
      found = heading.textContent?.replace(/\s+/g, " ").trim() || null;
    } else {
      break;
    }
  }
  return found;
}

/**
 * Mark the explainable terms in a rendered note.
 *
 * Only bolded runs that (a) look like a term and (b) have a sentence the note
 * can quote are decorated, so a bold phrase with no explanation is left as
 * emphasis instead of opening an empty card. Runs inside links and headings are
 * skipped: those already go somewhere, and a heading is a title rather than a
 * term in prose.
 */
export function markKeywordTerms(root: ParentNode, bodyText: string): Element[] {
  const marked: Element[] = [];
  for (const strong of root.querySelectorAll("strong")) {
    if (strong.closest("a, h1, h2, h3, h4, button, [data-no-keyword]")) continue;
    const text = strong.textContent?.replace(/\s+/g, " ").trim() ?? "";
    // A term the author defined explicitly is always explainable: the
    // definition is written for it, so the shape heuristics do not apply.
    if (!explicitDefinition(strong)) {
      if (!isKeywordText(text)) continue;
      if (!definitionFor(text, bodyText)) continue;
    }
    strong.classList.add("cm-keyword");
    strong.setAttribute("tabindex", "0");
    strong.setAttribute("role", "button");
    strong.setAttribute("data-keyword", text);
    strong.setAttribute("aria-expanded", "false");
    marked.push(strong);
  }
  return marked;
}
