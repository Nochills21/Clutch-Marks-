import { describe, expect, it } from "vitest";
import { runBattery, type BatteryCase } from "./battery";

const DOUBLE = `DECLARE n : INTEGER
INPUT n
OUTPUT n * 2`;

const cases = (items: Array<Omit<BatteryCase, "id">>): BatteryCase[] =>
  items.map((item, index) => ({ id: `case-${index + 1}`, ...item }));

describe("pseudocode battery", () => {
  it("passes a clean multi-case run", () => {
    const result = runBattery(DOUBLE, "igcse", cases([
      { name: "Four", inputs: "4", expected: "8" },
      { name: "Five", inputs: "5", expected: "10" },
    ]));

    expect(result.ok).toBe(true);
    expect(result.passed).toBe(2);
    expect(result.failed).toBe(0);
    expect(result.results.map((item) => item.actual)).toEqual([["8"], ["10"]]);
  });

  it("reports a wrong answer with the case name and both outputs", () => {
    const result = runBattery(DOUBLE, "igcse", cases([
      { name: "Four", inputs: "4", expected: "8" },
      { name: "Five", inputs: "5", expected: "11" },
      { name: "Six", inputs: "6", expected: "12" },
    ]));

    expect(result.ok).toBe(false);
    expect(result.passed).toBe(2);
    expect(result.failed).toBe(1);
    const failed = result.results.find((item) => !item.ok);
    expect(failed?.name).toBe("Five");
    expect(failed?.expected).toEqual(["11"]);
    expect(failed?.actual).toEqual(["10"]);
    expect(failed?.error).toBeNull();
  });

  it("fails every case on a syntax error instead of silently passing", () => {
    const result = runBattery(`IF TRUE
OUTPUT "yes"`, "igcse", cases([
      { name: "Missing THEN", inputs: "", expected: "yes" },
    ]));

    expect(result.ok).toBe(false);
    expect(result.passed).toBe(0);
    expect(result.failed).toBe(1);
    expect(result.results[0].error?.line).toBeGreaterThan(0);
    expect(result.results[0].actual).toEqual([]);
  });

  it("treats an empty program as a failing case, not an empty pass", () => {
    const result = runBattery("   \n", "igcse", cases([
      { name: "Nothing to run", inputs: "", expected: "" },
    ]));

    expect(result.ok).toBe(false);
    expect(result.passed).toBe(0);
    expect(result.failed).toBe(1);
    expect(result.message).toContain("no program");
    expect(result.results[0].error?.message).toContain("no program");
  });

  it("reports missing INPUT values as a case error", () => {
    const result = runBattery(`DECLARE n : INTEGER
INPUT n
OUTPUT n`, "igcse", cases([
      { name: "No input", inputs: "", expected: "0" },
    ]));

    expect(result.ok).toBe(false);
    expect(result.passed).toBe(0);
    expect(result.results[0].error).not.toBeNull();
    expect(result.results[0].actual).toEqual([]);
  });

  it("returns a clear message when there are no cases", () => {
    const result = runBattery(DOUBLE, "igcse", []);

    expect(result.ok).toBe(false);
    expect(result.results).toEqual([]);
    expect(result.message).toContain("at least one");
  });
});
