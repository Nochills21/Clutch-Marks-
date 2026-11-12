import { describe, expect, it } from "vitest";
import { ialPaperUnitForTopic } from "./ialPaperUnits";

describe("ialPaperUnitForTopic", () => {
  it("maps Biology 9610 units to their papers", () => {
    expect(ialPaperUnitForTopic("biology-ial", "AS", "3-1-10")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("biology-ial", "AS", "3-2-1")?.paperNumber).toBe("Paper 2");
    expect(ialPaperUnitForTopic("biology-ial", "A2", "3-3-4")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("biology-ial", "A2", "3-4-10")?.paperNumber).toBe("Paper 2");
  });

  it("maps Chemistry 9620 units to the physical/inorganic and organic papers", () => {
    expect(ialPaperUnitForTopic("chemistry-ial", "AS", "3-1-1")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("chemistry-ial", "AS", "3-2-3")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("chemistry-ial", "AS", "3-3-6")?.paperNumber).toBe("Paper 2");
    expect(ialPaperUnitForTopic("chemistry-ial", "A2", "3-1-12")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("chemistry-ial", "A2", "3-2-6")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("chemistry-ial", "A2", "3-3-16")?.paperNumber).toBe("Paper 2");
  });

  it("maps Mathematics 9660 units, keeping the S2/M2 options apart", () => {
    expect(ialPaperUnitForTopic("mathematics-ial", "AS", "3-1-7")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("mathematics-ial", "AS", "3-2-9")?.paperNumber).toBe("Paper 2");
    expect(ialPaperUnitForTopic("mathematics-ial", "A2", "3-3-12")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("mathematics-ial", "A2", "3-4-1")).toEqual({
      paperNumber: "Paper 2 (Option A)",
      label: "Paper 2 (Option A)",
    });
    expect(ialPaperUnitForTopic("mathematics-ial", "A2", "3-5-5")?.paperNumber).toBe(
      "Paper 2 (Option B)",
    );
  });

  it("maps Physics 9630 topics by content, not by section", () => {
    expect(ialPaperUnitForTopic("physics-ial", "AS", "4-1-1")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("physics-ial", "AS", "4-3-1")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("physics-ial", "AS", "4-1-4")?.paperNumber).toBe("Paper 2");
    expect(ialPaperUnitForTopic("physics-ial", "AS", "4-4-1")?.paperNumber).toBe("Paper 2");
    expect(ialPaperUnitForTopic("physics-ial", "A2", "5-2-2")?.paperNumber).toBe("Paper 1");
    expect(ialPaperUnitForTopic("physics-ial", "A2", "5-3-2")?.paperNumber).toBe("Paper 2");
  });

  it("leaves qualifications without a unit map alone", () => {
    expect(ialPaperUnitForTopic("physics", "AS", "4-1-1")).toBeNull();
    expect(ialPaperUnitForTopic("biology", "OL", "3-1-1")).toBeNull();
    expect(ialPaperUnitForTopic("biology-ial", "OL", "3-1-1")).toBeNull();
    expect(ialPaperUnitForTopic("biology-ial", "AS", null)).toBeNull();
    expect(ialPaperUnitForTopic(null, "AS", "3-1-1")).toBeNull();
  });

  it("does not fall back to a section prefix when the topic is unknown", () => {
    expect(ialPaperUnitForTopic("physics-ial", "AS", "4-9-1")).toBeNull();
  });
});
