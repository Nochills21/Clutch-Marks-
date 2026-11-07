import { describe, expect, it } from "vitest";
import { runPseudocode } from "./index";
import type { Level } from "./types";

/**
 * Accuracy tests, written from measured differences rather than from memory.
 *
 * Each case here was wrong (or refused) when the lab was probed program by
 * program, and the expected value is what the boards' own guide produces.
 */

const run = (source: string, level: Level = "igcse", files?: Record<string, string[]>) =>
  runPseudocode(source, { level, files });

describe("FOR loop counter after the loop", () => {
  /**
   * Cambridge increments the counter after every iteration and then tests it, so
   * when the loop ends the counter holds the value that FAILED the test — the end
   * value plus one step. "What is i after this loop?" is a standard exam question
   * and the answer is 4, not 3.
   */
  it("holds end + 1 after a normal run upwards", () => {
    const result = run("FOR i <- 1 TO 3\n  OUTPUT i\nNEXT i\nOUTPUT i");
    expect(result.error).toBeNull();
    expect(result.output).toEqual(["1", "2", "3", "4"]);
  });

  it("holds end + step after a negative STEP", () => {
    const result = run("FOR i <- 5 TO 1 STEP -2\n  OUTPUT i\nNEXT i\nOUTPUT i");
    expect(result.output).toEqual(["5", "3", "1", "-1"]);
  });

  it("holds end + step when STEP is larger than the range", () => {
    const result = run("FOR i <- 0 TO 4 STEP 3\n  OUTPUT i\nNEXT i\nOUTPUT i");
    expect(result.output).toEqual(["0", "3", "6"]);
  });

  it("leaves the counter at the start value when the body never runs", () => {
    // Nothing was incremented, so the honest trace value is the start value.
    const result = run("FOR i <- 5 TO 1\n  OUTPUT i\nNEXT i\nOUTPUT i");
    expect(result.output).toEqual(["5"]);
  });

  it("puts the final counter in the variable table, not just on screen", () => {
    const result = run("FOR i <- 1 TO 3\n  OUTPUT i\nNEXT i");
    const counter = result.variables.find((variable) => variable.name === "i");
    expect(counter?.value).toBe("4");
  });
});

describe("LENGTH of an array", () => {
  it("counts the elements of a one-dimensional array", () => {
    // Both 0478 and 9618 use LENGTH on arrays; refusing it sent students looking
    // for a mistake in their own program.
    const result = run("DECLARE a : ARRAY[1:5] OF INTEGER\nOUTPUT LENGTH(a)");
    expect(result.error).toBeNull();
    expect(result.output).toEqual(["5"]);
  });

  it("counts the total elements of a two-dimensional array", () => {
    const result = run("DECLARE g : ARRAY[1:2, 1:3] OF INTEGER\nOUTPUT LENGTH(g)", "as");
    expect(result.error).toBeNull();
    expect(result.output).toEqual(["6"]);
  });

  it("respects a lower bound other than 1", () => {
    const result = run("DECLARE a : ARRAY[0:4] OF INTEGER\nOUTPUT LENGTH(a)");
    expect(result.output).toEqual(["5"]);
  });

  it("still counts characters of a string", () => {
    expect(run('OUTPUT LENGTH("hello")').output).toEqual(["5"]);
  });

  it("counts an empty string as zero", () => {
    expect(run('OUTPUT LENGTH("")').output).toEqual(["0"]);
  });
});

describe("values that were already right, kept right", () => {
  it("divides with / as a real and DIV as an integer", () => {
    expect(run("OUTPUT 7 / 2").output).toEqual(["3.5"]);
    expect(run("OUTPUT 7 DIV 2").output).toEqual(["3"]);
  });

  it("keeps the dividend's sign for MOD", () => {
    expect(run("OUTPUT -7 MOD 3").output).toEqual(["-1"]);
    expect(run("OUTPUT 7 MOD -3").output).toEqual(["1"]);
  });

  it("rounds half away from zero", () => {
    expect(run("OUTPUT ROUND(2.5)").output).toEqual(["3"]);
    expect(run("OUTPUT ROUND(-2.5)").output).toEqual(["-3"]);
  });

  it("clamps MID past the end of the string", () => {
    expect(run('OUTPUT MID("abcdef", 4, 5)').output).toEqual(["def"]);
  });

  it("refuses to index a string like an array", () => {
    const result = run('OUTPUT "abc"[2]');
    expect(result.error?.message).toMatch(/not an array/i);
    expect(result.error?.hint).toMatch(/LEFT|MID|RIGHT|LENGTH/);
  });
});
