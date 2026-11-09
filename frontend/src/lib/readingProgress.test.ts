import { describe, it, expect } from "vitest";
import { readingProgress } from "./readingProgress";

describe("readingProgress", () => {
  it("is 0 at the top and 100 at the end", () => {
    expect(readingProgress(0, 3000, 1000)).toBe(0);
    expect(readingProgress(2000, 3000, 1000)).toBe(100);
  });

  it("reads the halfway point as 50", () => {
    expect(readingProgress(1000, 3000, 1000)).toBe(50);
    expect(readingProgress(500, 3000, 1000)).toBe(25);
  });

  it("clamps overscroll and negative positions", () => {
    expect(readingProgress(2500, 3000, 1000)).toBe(100);
    expect(readingProgress(-40, 3000, 1000)).toBe(0);
  });

  it("reports no progress when the page does not scroll", () => {
    expect(readingProgress(0, 800, 800)).toBe(0);
    expect(readingProgress(120, 600, 800)).toBe(0);
  });

  it("survives non-finite measurements", () => {
    expect(readingProgress(Number.NaN, 3000, 1000)).toBe(0);
    expect(readingProgress(100, Number.POSITIVE_INFINITY, 1000)).toBe(0);
  });
});
