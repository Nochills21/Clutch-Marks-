// Shared vocabulary for the Cambridge pseudocode interpreter.
//
// The point of this module is the exam, not a general-purpose language: a
// student writes the pseudocode they would write on Paper 2 (0478) or in the
// 9618 practical paper, presses Run, and finds out what the algorithm actually
// does. That means the runtime has to be strict about the things the board is
// strict about (a 1-based array index, DIV vs /, a FOR loop's inclusive end)
// and forgiving about the things a student writing by hand gets loose
// (screen-case keywords, the arrow character, comments).

/**
 * The three qualifications whose pseudocode this understands.
 *
 * The levels are not cosmetic. Cambridge introduces constructs in stages, and a
 * student revising for IGCSE should be told that `TYPE … ENDTYPE` is not part
 * of their paper rather than watching it silently work — so the parser rejects
 * a construct that belongs to a level above the one selected, and says which
 * level it does belong to.
 */
export type Level = "igcse" | "as" | "a2";

export const LEVELS: Level[] = ["igcse", "as", "a2"];

export interface LevelInfo {
  id: Level;
  /** Qualification names as a student would recognise them. */
  label: string;
  /** Codes, for the paper-reference line. */
  codes: string;
  /** One sentence on what this level adds over the one below. */
  adds: string;
}

export const LEVEL_INFO: Record<Level, LevelInfo> = {
  igcse: {
    id: "igcse",
    label: "IGCSE",
    codes: "0478",
    adds: "Variables, selection, all three loops, arrays, procedures and functions.",
  },
  as: {
    id: "as",
    label: "AS",
    codes: "9618",
    adds: "Adds records (TYPE … ENDTYPE) and BYREF parameters.",
  },
  a2: {
    id: "a2",
    label: "A2",
    codes: "9618",
    adds: "Adds file handling — OPENFILE, READFILE, WRITEFILE, CLOSEFILE and EOF.",
  },
};

/** A construct's minimum level, used to write the error a wrong level gets. */
export type Feature = "record" | "byref" | "file";

export const FEATURE_LEVEL: Record<Feature, Level> = {
  record: "as",
  byref: "as",
  file: "a2",
};

export const FEATURE_NAME: Record<Feature, string> = {
  record: "Records (TYPE … ENDTYPE)",
  byref: "BYREF parameters",
  file: "File handling",
};

/**
 * A problem the student can act on: where it is, what is wrong, and — when the
 * mistake has a predictable shape — how to fix it. The `hint` is what turns a
 * stack trace into teaching, so it is filled in wherever the cause is knowable.
 */
export class PseudocodeError extends Error {
  readonly line: number;
  readonly column: number;
  readonly hint?: string;

  constructor(message: string, line = 1, column = 1, hint?: string) {
    super(message);
    this.name = "PseudocodeError";
    this.line = line;
    this.column = column;
    this.hint = hint;
  }
}

/** `5`, `2.5`, `TRUE`, `"text"` — the single formatter OUTPUT and the UI share. */
export function formatLiteral(value: unknown): string {
  if (typeof value === "boolean") return value ? "TRUE" : "FALSE";
  if (typeof value === "number") {
    if (Number.isNaN(value)) return "NaN";
    if (!Number.isFinite(value)) return value > 0 ? "Infinity" : "-Infinity";
    return String(value);
  }
  if (value === null || value === undefined) return "";
  return String(value);
}
