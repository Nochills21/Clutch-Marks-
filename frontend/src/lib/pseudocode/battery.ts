// A small, pure battery runner for the lab. The page owns the editable cases;
// this module owns the verdict so the same behaviour can be tested without a
// browser. A case passes only when the program ran and its output matches the
// expected lines exactly (trailing spaces and trailing blank lines ignored).
import { runPseudocode } from "./index";
import type { Level } from "./types";

export interface BatteryCase {
  id: string;
  name: string;
  /** One input per line; blank lines are ignored. */
  inputs: string;
  /** One expected output line per line. */
  expected: string;
}

export interface BatteryCaseError {
  message: string;
  line: number;
  column?: number;
  hint?: string;
}

export interface BatteryCaseResult {
  id: string;
  name: string;
  ok: boolean;
  expected: string[];
  actual: string[];
  error: BatteryCaseError | null;
}

export interface BatteryResult {
  ok: boolean;
  passed: number;
  failed: number;
  results: BatteryCaseResult[];
  /** A whole-battery problem, such as no cases or an empty program. */
  message?: string;
}

function outputLines(value: string): string[] {
  const lines = value
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.replace(/[ \t]+$/g, ""));
  while (lines.length > 0 && lines[lines.length - 1] === "") lines.pop();
  return lines;
}

function inputLines(value: string): string[] {
  return value
    .replace(/\r\n?/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);
}

function sameOutput(actual: string[], expected: string[]): boolean {
  return actual.length === expected.length && actual.every((line, index) => line === expected[index]);
}

/**
 * Run every case, without stopping at the first failure. This is deliberately
 * not a quiz that hides the rest of the cases: the case that failed is the one
 * the student needs to see, and the expected and actual output sit beside it.
 */
export function runBattery(
  source: string,
  level: Level,
  cases: BatteryCase[],
  files: Record<string, string[]> = {},
): BatteryResult {
  if (cases.length === 0) {
    return {
      ok: false,
      passed: 0,
      failed: 0,
      results: [],
      message: "Add at least one test case before running the battery.",
    };
  }

  const named = (item: BatteryCase) => item.name.trim() || "Untitled case";

  if (!source.trim()) {
    const results = cases.map((item) => ({
      id: item.id,
      name: named(item),
      ok: false,
      expected: outputLines(item.expected),
      actual: [],
      error: {
        message: "There is no program to run.",
        line: 1,
        column: 1,
        hint: "Write a program in the editor before running the test cases.",
      },
    }));
    return {
      ok: false,
      passed: 0,
      failed: results.length,
      results,
      message: "There is no program to run. Write a program first.",
    };
  }

  const results = cases.map((item): BatteryCaseResult => {
    const expected = outputLines(item.expected);
    const run = runPseudocode(source, {
      level,
      inputs: inputLines(item.inputs),
      files,
      // Match the page's single-run limits so a case cannot pass here when the
      // same program would be stopped from the Run tab.
      stepLimit: 200_000,
      callDepthLimit: 200,
    });
    const error = run.error
      ? {
          message: run.error.message,
          line: run.error.line,
          column: run.error.column,
          hint: run.error.hint,
        }
      : null;
    return {
      id: item.id,
      name: named(item),
      ok: run.ok && sameOutput(run.output, expected),
      expected,
      actual: run.output,
      error,
    };
  });

  const passed = results.filter((item) => item.ok).length;
  const failed = results.length - passed;
  return { ok: failed === 0, passed, failed, results };
}
