import { existsSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";

const require = createRequire(import.meta.url);

type ProposalModule = {
  proposalFor: (
    question: { question_text: string; options?: string[]; explanation?: string; objective_code?: string },
    statements: { code: string; title: string }[],
  ) => { code: string | null; rule: string };
  statementCodeFromObjective: (code: string | null | undefined) => string | null;
};

// The linker lives in .freebuff/, which is machine-local: it reads the Management
// API token out of .freebuff/get-keys.cjs when it loads, so a checkout without
// the operator's keys cannot import it. Run the suite where both files exist and
// skip it (reported as skipped, not passed) everywhere else, so a missing module
// never reads as a green assertion.
const linker = resolve(
  dirname(fileURLToPath(import.meta.url)),
  "../../../.freebuff/link-question-statements.cjs",
);
const available =
  existsSync(linker) && existsSync(resolve(dirname(linker), "get-keys.cjs"));
const suite = available ? describe : describe.skip;
const { proposalFor, statementCodeFromObjective }: ProposalModule = available
  ? (require(linker) as ProposalModule)
  : {
      proposalFor: () => ({ code: null, rule: "linker unavailable" }),
      statementCodeFromObjective: () => null,
    };

suite("statementCodeFromObjective", () => {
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

suite("proposalFor with an objective", () => {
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
