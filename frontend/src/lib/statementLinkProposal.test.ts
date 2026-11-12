import { createRequire } from "node:module";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);
const {
  proposalFor,
  statementCodeFromObjective,
}: {
  proposalFor: (
    question: { question_text: string; options?: string[]; explanation?: string; objective_code?: string },
    statements: { code: string; title: string }[],
  ) => { code: string | null; rule: string };
  statementCodeFromObjective: (code: string | null | undefined) => string | null;
} = require("../../../.freebuff/link-question-statements.cjs");

describe("statementCodeFromObjective", () => {
  it("drops the board prefix and the objective's trailing letter", () => {
    expect(statementCodeFromObjective("0478 1.3b")).toBe("1.3");
    expect(statementCodeFromObjective("0580 1.5a")).toBe("1.5");
    expect(statementCodeFromObjective("9709 3.4")).toBe("3.4");
  });

  it("refuses a code that is not a syllabus section", () => {
    expect(statementCodeFromObjective("0478")).toBeNull();
    expect(statementCodeFromObjective("")).toBeNull();
    expect(statementCodeFromObjective(null)).toBeNull();
  });
});

describe("proposalFor with an objective", () => {
  const statements = [
    { code: "1.1", title: "Number systems" },
    { code: "1.3", title: "Data storage and compression" },
  ];

  it("uses the objective's own section even when its wording shares no token with the statement", () => {
    const proposal = proposalFor(
      {
        question_text: "Which file should be compressed with a lossless method?",
        explanation: "A contract must be reconstructed exactly.",
        objective_code: "0478 1.3b",
      },
      statements,
    );
    expect(proposal.code).toBe("1.3");
    expect(proposal.rule).toBe("objective code");
  });

  it("does not link when the objective names no statement in this topic", () => {
    const proposal = proposalFor(
      { question_text: "Which file should be compressed?", objective_code: "0478 9.9a" },
      statements,
    );
    expect(proposal.code).toBeNull();
  });

  it("falls back to the lexical rules when there is no objective", () => {
    const proposal = proposalFor(
      { question_text: "Explain the number systems used by a computer." },
      statements,
    );
    expect(proposal.code).toBe("1.1");
    expect(proposal.rule).not.toBe("objective code");
  });
});
