// The public face of the pseudocode interpreter.
//
// One function is what the page and the tests both use: give it source, a level
// and (optionally) inputs, and get back output, final variable values, any files
// the program wrote, and — when it failed — an error with a line and a hint.
//
// Parse errors are returned rather than thrown. A student's typo is the normal
// case here, so the caller should not need a try/catch to render it.
import { parsePseudocode } from "./parser";
import { execute, type RunOptions, type RunResult } from "./runtime";
import { PseudocodeError, type Level } from "./types";

export { LEVELS, LEVEL_INFO, PseudocodeError, formatLiteral } from "./types";
export type { Level, LevelInfo } from "./types";
export { BUILTIN_NAMES } from "./runtime";
export type { RunOptions, RunResult, VariableSnapshot } from "./runtime";
export { SAMPLES, samplesForLevel } from "./samples";
export { formatPseudocode, formatWouldChange } from "./format";
export type { Sample } from "./samples";

/** Options with a sensible default level, so a caller can omit it. */
export type PseudocodeRunOptions = Partial<Omit<RunOptions, "level">> & { level?: Level };

function emptyResult(level: Level, error: PseudocodeError | null): RunResult {
  return {
    ok: error === null,
    output: [],
    error,
    warnings: [],
    variables: [],
    files: {},
    steps: 0,
    inputsUsed: 0,
  };
  void level;
}

/**
 * Parse and run a program.
 *
 * The level decides which constructs are allowed: TYPE records need AS, file
 * handling needs A2, and asking for one too early produces an error that names
 * the level it belongs to rather than a syntax complaint.
 */
export function runPseudocode(source: string, options: PseudocodeRunOptions = {}): RunResult {
  const level = options.level ?? "igcse";

  if (!source.trim()) {
    return emptyResult(
      level,
      new PseudocodeError(
        "There is no program to run",
        1,
        1,
        "Write a program first, or load one of the examples above the editor.",
      ),
    );
  }

  try {
    const program = parsePseudocode(source, level);
    return execute(program, { ...options, level });
  } catch (error) {
    if (error instanceof PseudocodeError) return emptyResult(level, error);
    return emptyResult(
      level,
      new PseudocodeError(
        error instanceof Error ? error.message : String(error),
        1,
        1,
        "This is an interpreter limitation rather than a mistake in your program — try simplifying the statement.",
      ),
    );
  }
}

/** Does this source parse at this level, without running it? Used by the editor's status line. */
export function checkPseudocode(source: string, level: Level): PseudocodeError | null {
  if (!source.trim()) return null;
  try {
    parsePseudocode(source, level);
    return null;
  } catch (error) {
    if (error instanceof PseudocodeError) return error;
    return new PseudocodeError(error instanceof Error ? error.message : String(error), 1, 1);
  }
}
