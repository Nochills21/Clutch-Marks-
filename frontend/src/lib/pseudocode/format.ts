// Pretty-print for the pseudocode lab.
//
// "Format" has to be safe to press: a student who has just written a working
// program must not get a different program back. So this function changes
// whitespace and nothing else — no re-casing, no re-wrapping, no comment
// removal, no token rewriting. Every line keeps its own text; only the indent
// in front of it is recomputed from the block structure.
//
// The block vocabulary is the boards', not a general language's: a block closes
// with its own keyword (ENDIF, NEXT, ENDWHILE, ENDCASE, ENDPROCEDURE,
// ENDFUNCTION, ENDTYPE) and a few keywords sit in the middle of one (ELSE,
// OTHERWISE, UNTIL, ELSE IF). Those middle keywords are why this cannot be a
// simple "indent one more after a keyword" pass: ELSE and OTHERWISE must come
// out one level *less* than the body above them, and then the body below them
// goes back in.
//
// It is deliberately line-based rather than token-based: the parser already
// owns "what is a statement", and a formatter that disagreed with it would
// produce text that no longer parses.

/** Opens a block: the body after this line is one level deeper. */
const OPENERS = new Set([
  "IF",
  "FOR",
  "WHILE",
  "REPEAT",
  "PROCEDURE",
  "FUNCTION",
  "TYPE",
]);

/** Closes a block: this line sits one level less than the body above it. */
const CLOSERS = new Set([
  "ENDIF",
  "NEXT",
  "ENDWHILE",
  "UNTIL",
  "ENDCASE",
  "ENDPROCEDURE",
  "ENDFUNCTION",
  "ENDTYPE",
]);

/** Outdents this line, then indents the body below it again. */
const MIDDLE = new Set(["ELSE", "OTHERWISE"]);

const INDENT = "  ";

/** FIRST keyword of a line, upper-cased, ignoring a leading comment or label. */
function firstKeyword(line: string): string | null {
  const withoutComment = line.replace(/\/\/.*$/, "");
  const trimmed = withoutComment.trimStart();
  if (!trimmed) return null;
  const match = trimmed.match(/^[A-Za-z_][A-Za-z0-9_]*/);
  return match ? match[0].toUpperCase() : null;
}

/**
 * Reindent a program. Returns the source unchanged when it is already tidy, so
 * pressing Format twice is not an event — and so a test can assert idempotence.
 */
export function formatPseudocode(source: string): string {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  let depth = 0;
  const out: string[] = [];

  for (const raw of lines) {
    const keyword = firstKeyword(raw);
    const body = raw.trim();

    // A blank line stays blank: it is a separator the student chose.
    if (!body) {
      out.push("");
      continue;
    }

    const closes = keyword !== null && CLOSERS.has(keyword);
    const middle = keyword !== null && MIDDLE.has(keyword);
    // CASE OF is the opener for a CASE block; bare CASE alone is not written.
    const opensCase = keyword === "CASE";

    if (closes || middle) depth = Math.max(0, depth - 1);

    out.push(INDENT.repeat(depth) + body);

    if (middle) {
      depth += 1;
    } else if (keyword !== null && (OPENERS.has(keyword) || opensCase)) {
      // `ELSE IF ... THEN` opens a nested IF inside the ELSE it just outdented:
      // the board prints the chain with every ELSE IF at the same level, so the
      // IF after ELSE counts as a middle keyword, not an opener. Handling it as
      // an opener here would walking the rest of the chain to the right on each
      // step, which is exactly the shape this formatter exists to fix.
      const isElseIf = /^ELSE\s+IF\b/i.test(body);
      if (!isElseIf) depth += 1;
    }
  }

  // A trailing newline in, a trailing newline out.
  return out.join("\n");
}

/**
 * A compact description of what the formatter would change, used to tell the
 * reader whether pressing it is worth anything.
 */
export function formatWouldChange(source: string): boolean {
  return formatPseudocode(source) !== source.replace(/\r\n/g, "\n");
}
