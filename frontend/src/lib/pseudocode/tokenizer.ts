// Tokenizer for Cambridge pseudocode (0478 IGCSE and 9618 AS/A2).
//
// The lexical rules are the boring half of fidelity, but they are where a
// student's paper notation differs from a programming language's: the assignment
// arrow is U+2190 in the guide and `<-` on most keyboards; keywords are written
// in capitals by the board but nobody types them that way consistently; `//`
// introduces a comment. All three are accepted here, and the parser then treats
// keywords case-insensitively, which is what the exam does too.
//
// Newlines are significant tokens. Cambridge pseudocode is line-structured —
// `OUTPUT x` ends at the end of its line — and keeping the newline tokens lets
// the parser decide where a statement ends without guessing from the next token.
import { PseudocodeError } from "./types";

export type TokenKind = "number" | "string" | "ident" | "keyword" | "op" | "punct" | "newline" | "eof";

export interface Token {
  kind: TokenKind;
  /** Keywords are upper-cased; everything else is the source text as written. */
  value: string;
  line: number;
  column: number;
  /** Present on `number` tokens only. */
  number?: number;
}

/**
 * Every reserved word the parser recognises.
 *
 * `DIV` and `MOD` appear twice in the board's own guide — as operators (`a DIV b`)
 * and as functions (`DIV(a, b)`) — so they are keywords the expression parser
 * accepts in both positions. `READ`, `WRITE` and `APPEND` are only meaningful
 * after `OPENFILE … FOR`, but reserving them keeps a variable called `read` from
 * silently changing the meaning of a line.
 */
export const KEYWORDS = new Set([
  // declarations and types
  "DECLARE", "CONSTANT", "TYPE", "ENDTYPE", "ARRAY", "OF",
  "INTEGER", "REAL", "STRING", "CHAR", "BOOLEAN", "DATE",
  // input/output
  "INPUT", "OUTPUT",
  // selection
  "IF", "THEN", "ELSE", "ENDIF", "CASE", "OTHERWISE", "ENDCASE",
  // iteration
  "FOR", "TO", "STEP", "NEXT", "WHILE", "DO", "ENDWHILE", "REPEAT", "UNTIL",
  // subroutines
  "PROCEDURE", "ENDPROCEDURE", "FUNCTION", "ENDFUNCTION", "RETURNS", "RETURN",
  "CALL", "BYREF", "BYVAL",
  // operators that are words
  "AND", "OR", "NOT", "DIV", "MOD",
  // literals
  "TRUE", "FALSE",
  // files (A2)
  "OPENFILE", "READFILE", "WRITEFILE", "CLOSEFILE", "EOF", "READ", "WRITE", "APPEND",
]);

/** Operators, longest first so `<-` and `<>` win over `<`. */
const OPERATORS: string[] = ["←", "<-", "<>", "<=", ">=", "=", "<", ">", "+", "-", "*", "/", "&", "^"];

const PUNCTUATION = new Set(["(", ")", "[", "]", ",", ":", ".", ";"]);

/**
 * Split a program into tokens.
 *
 * Throws a PseudocodeError on an unterminated string or an unknown character,
 * because both are mistakes a student can fix and both deserve the line and
 * column rather than a generic "syntax error".
 */
export function tokenize(source: string): Token[] {
  const text = source.replace(/\r\n/g, "\n").replace(/\r/g, "\n");
  const tokens: Token[] = [];
  let i = 0;
  let line = 1;
  let column = 1;

  const advance = (count = 1) => {
    for (let n = 0; n < count; n += 1) {
      if (text[i] === "\n") {
        line += 1;
        column = 1;
      } else {
        column += 1;
      }
      i += 1;
    }
  };

  while (i < text.length) {
    const ch = text[i];

    // Whitespace that is not a line break.
    if (ch === " " || ch === "\t" || ch === "\f" || ch === "\u00a0") {
      advance();
      continue;
    }

    if (ch === "\n") {
      tokens.push({ kind: "newline", value: "\n", line, column });
      advance();
      continue;
    }

    // Comments run to the end of the line and leave the newline behind, so a
    // fully commented line still separates the statements around it.
    if (ch === "/" && text[i + 1] === "/") {
      while (i < text.length && text[i] !== "\n") advance();
      continue;
    }

    if (ch === '"' || ch === "'") {
      const startLine = line;
      const startColumn = column;
      const quote = ch;
      advance();
      let value = "";
      let closed = false;
      while (i < text.length) {
        const c = text[i];
        if (c === quote) {
          // `""` inside a double-quoted string is the board's way of writing a
          // quotation mark; treat it as one and keep reading.
          if (text[i + 1] === quote) {
            value += quote;
            advance(2);
            continue;
          }
          advance();
          closed = true;
          break;
        }
        if (c === "\n") break;
        if (c === "\\" && text[i + 1] === "n") {
          value += "\n";
          advance(2);
          continue;
        }
        value += c;
        advance();
      }
      if (!closed) {
        throw new PseudocodeError("This string is never closed", startLine, startColumn, 'Add the closing quote: OUTPUT "text".');
      }
      tokens.push({ kind: "string", value, line: startLine, column: startColumn });
      continue;
    }

    if (/[0-9]/.test(ch)) {
      const startLine = line;
      const startColumn = column;
      let raw = "";
      while (i < text.length && /[0-9]/.test(text[i])) {
        raw += text[i];
        advance();
      }
      // A decimal point only belongs to the number when a digit follows it, so
      // `array[1..5]`-style text or a field access cannot swallow the dot.
      if (text[i] === "." && /[0-9]/.test(text[i + 1] ?? "")) {
        raw += ".";
        advance();
        while (i < text.length && /[0-9]/.test(text[i])) {
          raw += text[i];
          advance();
        }
      }
      tokens.push({ kind: "number", value: raw, number: Number(raw), line: startLine, column: startColumn });
      continue;
    }

    if (/[A-Za-z_]/.test(ch)) {
      const startLine = line;
      const startColumn = column;
      let raw = "";
      while (i < text.length && /[A-Za-z0-9_]/.test(text[i])) {
        raw += text[i];
        advance();
      }
      const upper = raw.toUpperCase();
      tokens.push({
        kind: KEYWORDS.has(upper) ? "keyword" : "ident",
        value: KEYWORDS.has(upper) ? upper : raw,
        line: startLine,
        column: startColumn,
      });
      continue;
    }

    const operator = OPERATORS.find((candidate) => text.startsWith(candidate, i));
    if (operator) {
      tokens.push({
        kind: "op",
        // Both arrow spellings normalise to the one the guide prints, so the
        // parser (and its error messages) only ever deal with `←`.
        value: operator === "<-" ? "←" : operator,
        line,
        column,
      });
      advance(operator.length);
      continue;
    }

    if (PUNCTUATION.has(ch)) {
      tokens.push({ kind: "punct", value: ch, line, column });
      advance();
      continue;
    }

    throw new PseudocodeError(
      `Unexpected character "${ch}"`,
      line,
      column,
      ch === "->" ? "Assignment is written with ← (or <-), not an arrow made of two keys." : undefined,
    );
  }

  tokens.push({ kind: "eof", value: "", line, column });
  return tokens;
}
