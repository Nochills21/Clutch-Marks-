import { describe, expect, it } from "vitest";
import { runPseudocode } from "./index";

const run = (code: string) => runPseudocode(code, { level: "a2" });
const output = (code: string) => run(code).output;

/**
 * Two places where the interpreter used to give an answer JavaScript likes and an
 * examiner does not. Both are pinned here because "close enough" arithmetic is the
 * kind of thing that silently costs a student a mark.
 */
describe("numeric conversion matches the board, not JavaScript", () => {
  it("rounds half away from zero on the decimal the student wrote", () => {
    // 2.675 is 2.67499999999999982 as a float, so scaling the binary value gives
    // 267.49999999999997 and rounds down. A mark scheme says 2.68.
    expect(output("OUTPUT ROUND(2.675, 2)")).toEqual(["2.68"]);
    expect(output("OUTPUT ROUND(1.005, 2)")).toEqual(["1.01"]);
    expect(output("OUTPUT ROUND(8.835, 2)")).toEqual(["8.84"]);
  });

  it("keeps ROUND's other cases: negatives, whole numbers, no places given", () => {
    expect(output("OUTPUT ROUND(-2.675, 2)")).toEqual(["-2.68"]);
    expect(output("OUTPUT ROUND(2.5)")).toEqual(["3"]);
    expect(output("OUTPUT ROUND(-2.5)")).toEqual(["-3"]);
    expect(output("OUTPUT ROUND(3.14159, 3)")).toEqual(["3.142"]);
    expect(output("OUTPUT ROUND(7)")).toEqual(["7"]);
  });

  it("accepts only the board's number grammar in STR_TO_NUM", () => {
    expect(output('OUTPUT STR_TO_NUM("42")')).toEqual(["42"]);
    expect(output('OUTPUT STR_TO_NUM("-3.5")')).toEqual(["-3.5"]);
    expect(output('OUTPUT STR_TO_NUM(" 12 ")')).toEqual(["12"]);
    // JavaScript would read these as 16 and 1000.
    expect(run('OUTPUT STR_TO_NUM("0x10")').ok).toBe(false);
    expect(run('OUTPUT STR_TO_NUM("1e3")').ok).toBe(false);
    expect(run('OUTPUT STR_TO_NUM("Infinity")').ok).toBe(false);
    expect(run('OUTPUT STR_TO_NUM("")').ok).toBe(false);
    expect(run('OUTPUT STR_TO_NUM("3,5")').ok).toBe(false);
  });

  it("answers IS_NUM by the same grammar", () => {
    expect(output('OUTPUT IS_NUM("42")')).toEqual(["TRUE"]);
    expect(output('OUTPUT IS_NUM("-0.5")')).toEqual(["TRUE"]);
    expect(output('OUTPUT IS_NUM("0x10")')).toEqual(["FALSE"]);
    expect(output('OUTPUT IS_NUM("1e3")')).toEqual(["FALSE"]);
    expect(output('OUTPUT IS_NUM("abc")')).toEqual(["FALSE"]);
  });
});
