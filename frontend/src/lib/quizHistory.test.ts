import { describe, expect, it } from "vitest";
import { attemptDay, attemptPercent, bestAttempt, summariseAttempts } from "./quizHistory";

const row = (score: number, total: number, at: string | null) => ({
  score,
  total_questions: total,
  completed_at: at,
});

describe("topic quiz history", () => {
  it("adds the per-quiz rows of one submission into one result", () => {
    // `grade_quizzes` stamps every row it writes with the transaction time, so
    // two rows sharing `at` are one submission of a two-quiz topic.
    const attempts = summariseAttempts([
      row(6, 8, "2026-11-25T10:00:00.123456+00:00"),
      row(3, 4, "2026-11-25T10:00:00.123456+00:00"),
    ]);
    expect(attempts).toHaveLength(1);
    expect(attempts[0]).toMatchObject({ score: 9, total: 12 });
    expect(attemptPercent(attempts[0])).toBe(75);
  });

  it("keeps separate submissions separate and newest first", () => {
    const attempts = summariseAttempts([
      row(2, 4, "2026-11-20T09:00:00+00:00"),
      row(4, 4, "2026-11-24T09:00:00+00:00"),
      row(3, 4, "2026-11-22T09:00:00+00:00"),
    ]);
    expect(attempts.map((a) => a.at)).toEqual([
      "2026-11-24T09:00:00+00:00",
      "2026-11-22T09:00:00+00:00",
      "2026-11-20T09:00:00+00:00",
    ]);
    expect(attempts[0].score).toBe(4);
  });

  it("reads the best as the highest percentage, not the highest raw score", () => {
    // A 4/4 on a short checkpoint must beat 6/10 on a longer quiz.
    const attempts = summariseAttempts([
      row(6, 10, "2026-11-20T09:00:00+00:00"),
      row(4, 4, "2026-11-19T09:00:00+00:00"),
    ]);
    expect(bestAttempt(attempts)?.at).toBe("2026-11-19T09:00:00+00:00");
    expect(attemptPercent(bestAttempt(attempts)!)).toBe(100);
  });

  it("treats a zero-question attempt as 0%, not a division by zero", () => {
    const attempts = summariseAttempts([row(0, 0, "2026-11-20T09:00:00+00:00")]);
    expect(attemptPercent(attempts[0])).toBe(0);
  });

  it("caps the list and handles an empty history", () => {
    const many = Array.from({ length: 30 }, (_, i) =>
      row(1, 2, `2026-11-${String((i % 28) + 1).padStart(2, "0")}T09:00:00+00:00`),
    );
    expect(summariseAttempts(many)).toHaveLength(20);
    expect(summariseAttempts([])).toEqual([]);
    expect(bestAttempt([])).toBeNull();
  });

  it("gives a readable date, and a fallback for a missing one", () => {
    expect(attemptDay("2026-11-25T10:00:00+00:00")).toContain("2026");
    expect(attemptDay("")).toBe("an earlier date");
    expect(attemptDay("not a date")).toBe("an earlier date");
  });
});
