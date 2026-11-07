import { describe, expect, it } from "vitest";
import { statementCells, type StatementMasteryRow } from "./statementCoverage";

function row(overrides: Partial<StatementMasteryRow> = {}): StatementMasteryRow {
  return {
    statement_id: "statement-1",
    subject_level_id: "level-1",
    spec_code: "0580",
    code: "2.5",
    title: "Equations",
    questions: 30,
    attempted: 2,
    correct: 2,
    mastery: 2 / 30,
    last_attempt_at: null,
    ...overrides,
  };
}

describe("statementCells", () => {
  it("drops a statement with no linked questions", () => {
    expect(statementCells([row({ questions: 0, attempted: 0, correct: 0, mastery: 0 })])).toEqual([]);
  });

  it("labels with the spec code, statement code and title", () => {
    const [cell] = statementCells([row()]);
    expect(cell.label).toBe("0580 2.5 · Equations");
  });

  it("keeps an attempted-but-zero statement, marked attempted", () => {
    const [cell] = statementCells([row({ attempted: 3, correct: 0, mastery: 0 })]);
    expect(cell.value).toBe(0);
    expect(cell.attempted).toBe(true);
  });

  it("leaves an untouched statement unmarked", () => {
    const [cell] = statementCells([row({ attempted: 0, correct: 0, mastery: 0 })]);
    expect(cell.attempted).toBe(false);
  });

  it("clamps mastery into 0–1", () => {
    expect(statementCells([row({ mastery: 1.4 })])[0].value).toBe(1);
    expect(statementCells([row({ mastery: -0.2 })])[0].value).toBe(0);
  });

  it("falls back to correct/questions when the payload has no mastery", () => {
    const [cell] = statementCells([row({ mastery: Number.NaN, questions: 4, correct: 1 })]);
    expect(cell.value).toBe(0.25);
  });

  it("keys by statement id so repeated codes cannot collide", () => {
    const cells = statementCells([
      row({ statement_id: "a", spec_code: "0580" }),
      row({ statement_id: "b", spec_code: "9709" }),
    ]);
    expect(cells.map((cell) => cell.key)).toEqual(["a", "b"]);
  });
});
