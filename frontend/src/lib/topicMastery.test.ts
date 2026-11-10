import { describe, expect, it } from "vitest";
import { bandForPercent, topicMasterySummary } from "./topicMastery";

describe("bandForPercent", () => {
  it("is green at 80% and above", () => {
    expect(bandForPercent(80)).toBe("green");
    expect(bandForPercent(100)).toBe("green");
  });
  it("is amber for any progress below 80%", () => {
    expect(bandForPercent(1)).toBe("amber");
    expect(bandForPercent(79)).toBe("amber");
  });
  it("is red at zero", () => {
    expect(bandForPercent(0)).toBe("red");
  });
});

describe("topicMasterySummary", () => {
  it("calls a fully-mastered, evidence-backed topic retained", () => {
    const s = topicMasterySummary([
      { state: "mastered", confidence: "medium" },
      { state: "mastered", confidence: "high" },
    ]);
    expect(s).toMatchObject({
      total: 2,
      mastered: 2,
      percent: 100,
      band: "green",
      retained: true,
      label: "Retained",
    });
  });

  it("does not call mastered-on-thin-evidence retained", () => {
    const s = topicMasterySummary([
      { state: "mastered", confidence: "low" },
      { state: "mastered", confidence: "medium" },
    ]);
    expect(s).toMatchObject({ mastered: 2, percent: 100, band: "green", retained: false, label: "Working on it" });
  });

  it("does not call mastery without confidence retained", () => {
    const s = topicMasterySummary([{ state: "mastered" }]);
    expect(s).toMatchObject({ retained: false, label: "Working on it" });
  });

  it("reports working state with partial progress", () => {
    const s = topicMasterySummary([
      { state: "mastered", confidence: "high" },
      { state: "working", confidence: "low" },
      { state: "not_started", confidence: "none" },
      { state: "not_started", confidence: "none" },
    ]);
    expect(s).toMatchObject({
      total: 4,
      mastered: 1,
      working: 1,
      notStarted: 2,
      percent: 25,
      band: "amber",
      retained: false,
      label: "Working on it",
    });
  });

  it("handles an empty topic without claiming readiness", () => {
    const s = topicMasterySummary([]);
    expect(s).toMatchObject({ total: 0, percent: 0, band: "red", retained: false, label: "Not started" });
  });
});
