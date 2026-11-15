// How a teacher reads a submitted program, rather than how many of the
// student's own test cases happened to pass.
//
// The lab runs code and reports its own test battery. That tells a student
// whether their expected outputs were produced; it does not tell them what the
// work is worth. This module turns the same run into an exam-style verdict, and
// it is deliberately conservative in the two ways a paper is:
//
//   * a program that does not run earns nothing, however close its logic looks;
//   * a program that prints fixed text earns almost nothing, because it answers
//     the one input it was written for and no other.
//
// The verdict is pure so the gate can judge the four submissions a teacher
// would set without a browser.
import { runBattery, type BatteryCase, type BatteryResult } from "./battery";
import type { Level } from "./types";

/** The lab's programmes are short; six marks is one per test case plus room. */
export const EXAM_TOTAL = 6;
/** A fixed-output program can show it produces the right shape, and no more. */
const LITERAL_CAP = 2;

export type ExamGrade = "blank" | "error" | "none" | "hardcoded" | "partial" | "full";

export interface ExamVerdict {
  mark: number;
  total: number;
  grade: ExamGrade;
  /** One line a student reads first. */
  headline: string;
  /** The reason, quoting the case or error that decided it. */
  detail: string;
  battery: BatteryResult | null;
}

const stripComment = (line: string) => line.replace(/\/\/.*$/, "").trim();

/**
 * True when every statement is an OUTPUT of literal text or numbers.
 *
 * The point is not to police style: it is that `OUTPUT "3.0"` cannot answer the
 * same question with a different input, so it cannot be worth the marks a real
 * calculation is worth. Anything that reads INPUT, assigns a computed value,
 * branches, loops or calls a subroutine is not fixed output.
 */
export function printsOnlyLiterals(source: string): boolean {
  const statements = source
    .split("\n")
    .map(stripComment)
    .filter((line) => line.length > 0);
  if (statements.length === 0) return false;

  const literal = String.raw`(?:-?\d+(?:\.\d+)?|"[^"]*"|'[^']*')`;
  const outputOfLiterals = new RegExp(`^OUTPUT\\s+${literal}(\\s*,\\s*${literal})*$`, "i");
  return statements.every((line) => outputOfLiterals.test(line));
}

export function judgeScript(
  source: string,
  level: Level,
  cases: BatteryCase[],
  files: Record<string, string[]> = {},
): ExamVerdict {
  if (source.trim().length === 0) {
    return {
      mark: 0,
      total: EXAM_TOTAL,
      grade: "blank",
      headline: `0 of ${EXAM_TOTAL}`,
      detail: "No program was submitted, so there is nothing to credit.",
      battery: null,
    };
  }

  const battery = runBattery(source, level, cases, files);
  const total = battery.results.length;
  const firstError = battery.results.find((result) => result.error)?.error;

  if (total === 0) {
    return {
      mark: 0,
      total: EXAM_TOTAL,
      grade: "none",
      headline: `0 of ${EXAM_TOTAL}`,
      detail: battery.message ?? "No test case was set, so the program could not be exercised.",
      battery,
    };
  }

  // Nothing ran at all: syntax or a runtime fault the student has to fix before
  // the logic can be credited. A program that runs for some cases does not hit
  // this branch, because the part that ran is real work.
  if (battery.results.every((result) => result.error !== null)) {
    return {
      mark: 0,
      total: EXAM_TOTAL,
      grade: "error",
      headline: `0 of ${EXAM_TOTAL}`,
      detail: `The program did not run${firstError ? `: ${firstError.message} (line ${firstError.line})` : "."} Logic that cannot execute is not credited.`,
      battery,
    };
  }

  if (printsOnlyLiterals(source)) {
    return {
      mark: LITERAL_CAP,
      total: EXAM_TOTAL,
      grade: "hardcoded",
      headline: `${LITERAL_CAP} of ${EXAM_TOTAL}`,
      detail:
        "The program only prints fixed text. It would produce this output for any input, so it answers one case rather than the question; only the output evidence is credited.",
      battery,
    };
  }

  if (battery.passed === total) {
    return {
      mark: EXAM_TOTAL,
      total: EXAM_TOTAL,
      grade: "full",
      headline: `${EXAM_TOTAL} of ${EXAM_TOTAL}`,
      detail: `Every one of the ${total} case${total === 1 ? "" : "s"} produced the expected output.`,
      battery,
    };
  }

  if (battery.passed === 0) {
    const failed = battery.results[0];
    return {
      mark: 0,
      total: EXAM_TOTAL,
      grade: "none",
      headline: `0 of ${EXAM_TOTAL}`,
      detail: `No case produced the expected output. ${failed?.name ?? "The first case"} expected ${
        failed && failed.expected.length ? failed.expected.join(" / ") : "no output"
      } and got ${failed && failed.actual.length ? failed.actual.join(" / ") : "nothing"}.`,
      battery,
    };
  }

  // Part marks for the cases that hold, capped below full: a program that fails
  // any case has not met the question, and rounding it up to six would say it had.
  const mark = Math.min(EXAM_TOTAL - 1, Math.max(1, Math.round((EXAM_TOTAL * battery.passed) / total)));
  const failed = battery.results.find((result) => !result.ok);
  return {
    mark,
    total: EXAM_TOTAL,
    grade: "partial",
    headline: `${mark} of ${EXAM_TOTAL}`,
    detail: `${battery.passed} of ${total} cases passed. ${failed?.name ?? "A case"} failed: expected ${
      failed && failed.expected.length ? failed.expected.join(" / ") : "no output"
    }, got ${failed && failed.actual.length ? failed.actual.join(" / ") : "nothing"}.`,
    battery,
  };
}

/** The last verdict, as the page stores it for the student who comes back. */
export const EXAM_STORAGE_KEY = "cm-pseudo-result";

export interface StoredExamVerdict {
  mark: number;
  total: number;
  grade: ExamGrade;
  headline: string;
  detail: string;
  level: Level;
  /** The program the verdict belongs to; restored only while it is unchanged. */
  source: string;
  at: string;
}
