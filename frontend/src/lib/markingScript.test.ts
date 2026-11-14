import { describe, expect, it } from "vitest";
import { markScriptToItems } from "./markingScript";

const dialogScript = [
  "Question 3 (a)",
  "Solve 2x + 3 = 11, showing your working.",
  "",
  "Answer:",
  "2x + 3 = 11",
  "2x = 11 - 3",
  "2x = 8",
  "x = 8 / 2",
  "x = 4",
].join("\n");

describe("markScriptToItems", () => {
  it("drops the question label and keeps the working as the answer", () => {
    const items = markScriptToItems(dialogScript);
    expect(items).toHaveLength(1);
    expect(items![0].question).toBe("Solve 2x + 3 = 11, showing your working.");
    expect(items![0].question).not.toMatch(/question\s*3/i);
    expect(items![0].answer).toContain("x = 4");
    expect(items![0].answer).toContain("2x = 11 - 3");
  });

  it("reads an inline label and an inline answer", () => {
    const items = markScriptToItems(
      "Question 1: Solve 2x + 3 = 11\nAnswer: 2x = 8, so x = 4.",
    );
    expect(items).toEqual([{ question: "Solve 2x + 3 = 11", answer: "2x = 8, so x = 4." }]);
  });

  it("keeps one item per question on a multi-question script", () => {
    const items = markScriptToItems(
      [
        "Question 3 (a)",
        "Solve 2x + 3 = 11, showing your working.",
        "Answer:",
        "2x = 8",
        "x = 4",
        "",
        "Question 4",
        "A curve has equation y = x^3 - 4x. Find dy/dx.",
        "Answer:",
        "dy/dx = 3x^2 - 4",
      ].join("\n"),
    );
    expect(items).toHaveLength(2);
    expect(items![0].question).toBe("Solve 2x + 3 = 11, showing your working.");
    expect(items![1].question).toBe("A curve has equation y = x^3 - 4x. Find dy/dx.");
    expect(items![1].answer).toBe("dy/dx = 3x^2 - 4");
  });

  it("reads the dot, bracket and explicit label forms", () => {
    expect(markScriptToItems("3. Find x.\nAnswer: 4")).toEqual([
      { question: "Find x.", answer: "4" },
    ]);
    expect(markScriptToItems("3) Find x.\nAnswer: 4")).toEqual([
      { question: "Find x.", answer: "4" },
    ]);
    expect(markScriptToItems("Q4 (a) Find x.\nAnswer: 4")).toEqual([
      { question: "Find x.", answer: "4" },
    ]);
  });

  it("splits a one-line paste at its arrow", () => {
    expect(markScriptToItems("Question 3 (a): Solve 2x + 3 = 11 -> x = 4")).toEqual([
      { question: "Solve 2x + 3 = 11", answer: "x = 4" },
    ]);
    expect(markScriptToItems("Question 2: Find y\n⇒ y = 9")).toEqual([
      { question: "Find y", answer: "y = 9" },
    ]);
  });

  it("leaves an arrow with nothing on one side alone", () => {
    expect(markScriptToItems("Question 1: Solve -> ")).toBeNull();
  });

  it("does not mistake arithmetic for a question number", () => {
    const items = markScriptToItems(
      ["Solve 11 - 3 and 8 / 2.", "Answer:", "11 - 3 = 8", "8 / 2 = 4"].join("\n"),
    );
    expect(items).toHaveLength(1);
    expect(items![0].question).toBe("Solve 11 - 3 and 8 / 2.");
    expect(items![0].answer).toBe("11 - 3 = 8\n8 / 2 = 4");
  });

  it("does not mistake a decimal for question 0", () => {
    const items = markScriptToItems("Convert 0.5 m to cm.\nAnswer: 0.5 m = 50 cm");
    expect(items).toHaveLength(1);
    expect(items![0].question).toBe("Convert 0.5 m to cm.");
  });

  it("leaves text it cannot split alone", () => {
    // A bare answer carries no question, so the label was its only identity and
    // sending it without one would be inventing a question.
    expect(markScriptToItems("2x = 8, so x = 4.")).toBeNull();
    expect(markScriptToItems("Question 3 (a)\n2x = 8")).toBeNull();
    expect(markScriptToItems("I only attempted questions 1-6.")).toBeNull();
    expect(markScriptToItems("   ")).toBeNull();
  });

  it("returns null when one question in the script has no answer", () => {
    const items = markScriptToItems(
      ["Question 1", "Solve x + 1 = 2.", "Answer:", "x = 1", "Question 2", "Find y."].join("\n"),
    );
    expect(items).toBeNull();
  });

  it("handles CRLF line endings", () => {
    const items = markScriptToItems("Question 1\r\nSolve x = 1.\r\nAnswer:\r\nx = 1");
    expect(items).toEqual([{ question: "Solve x = 1.", answer: "x = 1" }]);
  });
});
