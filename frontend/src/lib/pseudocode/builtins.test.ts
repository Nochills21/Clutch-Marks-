import { describe, expect, it } from "vitest";
import { runPseudocode } from "./index";

const run = (code: string) => runPseudocode(code, { level: "a2" });
const output = (code: string) => run(code).output;

/**
 * The rest of the board's built-ins and its two-dimensional arrays. These were the gaps
 * left after the 48 original tests: strings were covered only for MID, and arrays only in
 * one dimension, so a regression in LENGTH or in a second subscript had nothing to fail.
 */
describe("string built-ins", () => {
  it("counts and slices from 1", () => {
    expect(output('OUTPUT LENGTH("")')).toEqual(["0"]);
    expect(output('OUTPUT LENGTH("computing")')).toEqual(["9"]);
    expect(output('OUTPUT LEFT("computing", 4)')).toEqual(["comp"]);
    expect(output('OUTPUT RIGHT("computing", 3)')).toEqual(["ing"]);
    expect(output('OUTPUT MID("computing", 4, 3)')).toEqual(["put"]);
    // Asking for more characters than exist returns what is there, not an error.
    expect(output('OUTPUT LEFT("abc", 10)')).toEqual(["abc"]);
    expect(output('OUTPUT MID("computing", 8, 10)')).toEqual(["ng"]);
  });

  it("changes case and converts to and from character codes", () => {
    expect(output('OUTPUT UCASE("abc")')).toEqual(["ABC"]);
    expect(output('OUTPUT LCASE("ABC")')).toEqual(["abc"]);
    expect(output('OUTPUT ASC("A")')).toEqual(["65"]);
    expect(output('OUTPUT CHR(65)')).toEqual(["A"]);
  });

  it("converts a number to text", () => {
    expect(output("OUTPUT NUM_TO_STR(42)")).toEqual(["42"]);
    expect(output("OUTPUT NUM_TO_STR(-7)")).toEqual(["-7"]);
  });

  it("refuses a MID start below 1 and says why", () => {
    const error = run('OUTPUT MID("computing", 0, 2)').error;
    expect(run('OUTPUT MID("computing", 0, 2)').ok).toBe(false);
    expect(`${error?.message} ${error?.hint ?? ""}`).toMatch(/1-based/i);
  });
});

describe("two-dimensional arrays", () => {
  it("indexes both subscripts from their declared lower bound", () => {
    const program = `
      DECLARE grid : ARRAY[1:2, 1:3] OF INTEGER
      grid[2, 3] <- 7
      grid[1, 1] <- 4
      OUTPUT grid[2, 3] + grid[1, 1]`;
    expect(output(program)).toEqual(["11"]);
  });

  it("reports the real bounds when a subscript is outside them", () => {
    const program = `
      DECLARE grid : ARRAY[1:2, 1:3] OF INTEGER
      grid[0, 1] <- 5`;
    const result = run(program);
    expect(result.ok).toBe(false);
    expect(`${result.error?.message} ${result.error?.hint ?? ""}`).toMatch(/\b1\b/);
  });

  it("accepts a lower bound other than 1 on both dimensions", () => {
    const program = `
      DECLARE scores : ARRAY[0:2, 5:6] OF INTEGER
      scores[0, 5] <- 10
      scores[2, 6] <- 3
      OUTPUT scores[0, 5] - scores[2, 6]`;
    expect(output(program)).toEqual(["7"]);
  });
});
