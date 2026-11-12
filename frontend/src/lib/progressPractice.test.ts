import { describe, expect, it } from "vitest";
import { aggregatePracticeByTopic } from "./progressPractice";

describe("aggregatePracticeByTopic", () => {
  it("attributes practice attempts and bookmarks through the question's quiz", () => {
    const questions = [
      { id: "q1", quiz_id: "quiz-a" },
      { id: "q2", quiz_id: "quiz-a" },
      { id: "q3", quiz_id: "quiz-b" },
    ];
    const quizToTopic = new Map([
      ["quiz-a", "topic-a"],
      ["quiz-b", "topic-b"],
    ]);
    const attempts = new Map([
      ["q1", { last_correct: false, attempts: 3 }],
      ["q2", { last_correct: true, attempts: 1 }],
      ["q3", { last_correct: true, attempts: 2 }],
    ]);

    const result = aggregatePracticeByTopic(
      questions,
      quizToTopic,
      attempts,
      new Set(["q2", "q3"]),
    );

    expect(result.get("topic-a")).toEqual({ practiceIncorrect: 1, practiceTotal: 4, bookmarked: 1 });
    expect(result.get("topic-b")).toEqual({ practiceIncorrect: 0, practiceTotal: 2, bookmarked: 1 });
  });

  it("ignores questions whose quiz has no topic and never treats a zero-attempt row as incorrect", () => {
    const result = aggregatePracticeByTopic(
      [
        { id: "orphan", quiz_id: "unmapped-quiz" },
        { id: "unattempted", quiz_id: "quiz-a" },
      ],
      new Map([["quiz-a", "topic-a"]]),
      new Map([["unattempted", { last_correct: false, attempts: 0 }]]),
      new Set(["orphan"]),
    );

    expect(result.get("topic-a")).toEqual({ practiceIncorrect: 0, practiceTotal: 0, bookmarked: 0 });
    expect(result.has("orphan")).toBe(false);
  });
});
