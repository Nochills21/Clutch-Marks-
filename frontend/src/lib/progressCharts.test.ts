import { describe, expect, it } from "vitest";

import {
  examDaysRemaining,
  quizTrajectory,
  reviewLadder,
  summariseMarkedScript,
  summariseMarkedScripts,
} from "./progressCharts";

describe("quizTrajectory", () => {
  const at = (day: number) => `2026-10-${String(day).padStart(2, "0")}T12:00:00Z`;

  it("orders attempts oldest first and converts to percentages", () => {
    const points = quizTrajectory([
      { score: 6, total_questions: 10, completed_at: at(3) },
      { score: 18, total_questions: 20, completed_at: at(1) },
    ]);
    expect(points.map((p) => p.value)).toEqual([90, 60]);
  });

  it("drops incomplete attempts instead of scoring them zero", () => {
    const points = quizTrajectory([
      { score: 0, total_questions: 10, completed_at: null },
      { score: 4, total_questions: 8, completed_at: at(2) },
    ]);
    expect(points).toHaveLength(1);
    expect(points[0].value).toBe(50);
  });

  it("keeps only the most recent N", () => {
    const rows = Array.from({ length: 5 }, (_, i) => ({
      score: i + 1,
      total_questions: 10,
      completed_at: at(i + 1),
    }));
    expect(quizTrajectory(rows, 3).map((p) => p.value)).toEqual([30, 40, 50]);
  });
});

describe("summariseMarkedScript", () => {
  it("splits point-marked scripts by their scheme labels", () => {
    const split = summariseMarkedScript({
      corrected_papers: [
        {
          mark_points: [
            { point: "M1", verdict: "PASS" },
            { point: "M2", verdict: "MISS" },
            { point: "A1", verdict: "PASS" },
            { point: "B1", verdict: "PASS" },
          ],
        },
      ],
      total_earned: 3,
      total_possible: 4,
    });
    expect(split).toEqual({ method: 1, accuracy: 1, b: 1, other: 0, total: 4 });
  });

  it("counts a multi-mark scheme point by its weight", () => {
    const split = summariseMarkedScript({
      corrected_papers: [
        {
          mark_points: [
            { point: "B1 — all factors of 18", verdict: "PASS", marks: 2 },
          ],
        },
      ],
      total_earned: 2,
      total_possible: 2,
    });
    expect(split).toEqual({ method: 0, accuracy: 0, b: 2, other: 0, total: 2 });
  });

  it("does not invent a method/accuracy split for banded criteria", () => {
    const split = summariseMarkedScript({
      corrected_papers: [
        {
          criteria: [
            { marks_awarded: 6, marks_available: 6 },
            { marks_awarded: 5, marks_available: 6 },
          ],
        },
      ],
      total_earned: 11,
      total_possible: 12,
    });
    expect(split).toEqual({ method: 0, accuracy: 0, b: 0, other: 11, total: 12 });
  });

  it("falls back to the row totals when the JSON carries no marks", () => {
    const split = summariseMarkedScript({
      corrected_papers: [{ feedback: "no marks here" }],
      total_earned: 7,
      total_possible: 10,
    });
    expect(split).toEqual({ method: 0, accuracy: 0, b: 0, other: 7, total: 10 });
  });

  it("returns null rather than rendering an empty chart", () => {
    expect(
      summariseMarkedScript({ corrected_papers: null, total_earned: null, total_possible: null }),
    ).toBeNull();
    expect(summariseMarkedScript(null)).toBeNull();
  });

  it("aggregates every marked script by weight", () => {
    const summary = summariseMarkedScripts([
      {
        corrected_papers: [{ mark_points: [{ point: "B1 — factors", verdict: "PASS", marks: 2 }] }],
        total_earned: 2,
        total_possible: 2,
      },
      {
        corrected_papers: [
          { mark_points: [
            { point: "M1", verdict: "PASS" },
            { point: "A1", verdict: "PASS" },
          ] },
        ],
        total_earned: 2,
        total_possible: 2,
      },
    ]);
    expect(summary).toEqual({
      scripts: 2,
      method: 1,
      accuracy: 1,
      b: 2,
      other: 0,
      total: 4,
      earned: 4,
    });
  });

  it("skips rows that carry no usable marks", () => {
    expect(summariseMarkedScripts([
      { corrected_papers: null, total_earned: null, total_possible: null },
    ])).toBeNull();
  });
});

describe("reviewLadder", () => {
  it("walks the five rungs from the first study", () => {
    const ladder = reviewLadder(0);
    expect(ladder.reviews.map((r) => r.day)).toEqual([1, 4, 11, 27, 62]);
    expect(ladder.stabilityDays).toBe(1);
    expect(ladder.horizonDays).toBe(62);
  });

  it("starts from the student's own rung, 1-based like the SQL", () => {
    const ladder = reviewLadder(2);
    expect(ladder.reviews.map((r) => r.day)).toEqual([3, 10, 26, 61]);
    expect(ladder.stabilityDays).toBe(3);
  });

  it("keeps a marker on the curve it is drawn on", () => {
    const ladder = reviewLadder(1);
    for (const review of ladder.reviews) {
      const expected = Math.round(100 * Math.pow(2, -review.day / ladder.stabilityDays));
      expect(review.retention).toBe(expected);
    }
  });

  it("clamps a stage beyond the ladder", () => {
    expect(reviewLadder(99).reviews.map((r) => r.day)).toEqual([35]);
  });
});

describe("examDaysRemaining", () => {
  it("rounds a partial day up, because that day is still available", () => {
    const now = new Date("2026-11-07T09:00:00Z");
    expect(examDaysRemaining("2026-11-09T10:00:00Z", now)).toBe(3);
  });

  it("never goes negative for a sitting in the past", () => {
    const now = new Date("2026-11-07T09:00:00Z");
    expect(examDaysRemaining("2026-11-01T09:00:00Z", now)).toBe(0);
  });
});
