import { describe, expect, it } from "vitest";
import { runPseudocode } from "./index";

/**
 * The edges a student can reach from the editor. Each expected result is the
 * behaviour the page needs to stay usable: an empty editor is not a successful
 * run, and a runaway program reports itself before it can freeze the tab.
 */
describe("pseudocode lab edge cases", () => {
  it("refuses an empty program instead of reporting a successful no-op", () => {
    const result = runPseudocode("   \n");
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("no program");
    expect(result.output).toEqual([]);
  });

  it("runs a large but valid array", () => {
    const result = runPseudocode(`DECLARE a : ARRAY[1:100000] OF INTEGER
a[100000] <- 7
OUTPUT a[100000]`);
    expect(result.error).toBeNull();
    expect(result.output).toEqual(["7"]);
  });

  it("refuses an array too large for the browser", () => {
    const result = runPseudocode("DECLARE a : ARRAY[1:1000001] OF INTEGER");
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("1,000,001 elements");
    expect(result.error?.hint).toContain("1,000,000");
  });

  it("stops an output flood at the cap and keeps what was printed so far", () => {
    const result = runPseudocode(`FOR i <- 1 TO 5001
  OUTPUT i
NEXT i`);
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("5,000 output lines");
    expect(result.output).toHaveLength(5_000);
    expect(result.output[0]).toBe("1");
  });

  it("stops a string that doubles until it would exhaust memory", () => {
    const result = runPseudocode(`DECLARE s : STRING
s <- "x"
FOR i <- 1 TO 25
  s <- s & s
NEXT i
OUTPUT LENGTH(s)`);
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("string is too long");
  });

  it("rejects a REAL input outside the numeric range instead of storing Infinity", () => {
    const result = runPseudocode("DECLARE x : REAL\nINPUT x\nOUTPUT x + 1", {
      inputs: ["1e999"],
    });
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("REAL");
    expect(result.error?.message).toContain("1e999");
  });

  it("reports arithmetic overflow rather than printing Infinity", () => {
    const result = runPseudocode("OUTPUT 10 ^ 10000");
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("too large");
  });

  it("still stops an endless loop through the step budget", () => {
    const result = runPseudocode('WHILE 1 = 1 DO\n OUTPUT "spin"\nENDWHILE', {
      stepLimit: 500,
    });
    expect(result.ok).toBe(false);
    expect(result.error?.message).toContain("500 steps");
  });

  it("still reports a syntax error with a line and a hint", () => {
    const result = runPseudocode("IF TRUE\nOUTPUT 1");
    expect(result.ok).toBe(false);
    expect(result.error?.line).toBeGreaterThan(0);
    expect(result.error?.hint).toContain("THEN");
  });
});
