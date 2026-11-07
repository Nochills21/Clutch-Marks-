// The coverage heatmap's squares are specification statements, not topics.
//
// Rows come from public.my_statement_mastery(), which returns one row per
// statement in the caller's scope with the evidence already counted from
// practice_attempts. This module only decides which statements earn a square
// and how that square is labelled, so the page and any future surface agree.

export interface StatementMasteryRow {
  statement_id: string;
  subject_level_id: string | null;
  spec_code: string;
  code: string;
  title: string;
  /** Questions linked to the statement (questions.statement_id). */
  questions: number;
  /** Of those, how many the caller has answered at least once. */
  attempted: number;
  /** Of those, how many are currently right. */
  correct: number;
  /** 0–1, correct / questions, computed by the RPC. */
  mastery: number;
  last_attempt_at: string | null;
}

export interface StatementCell {
  /** Stable React key: a statement code alone is not unique across specs. */
  key: string;
  label: string;
  /** 0–1. */
  value: number;
  /** Attempted and currently 0% is not the same thing as untouched. */
  attempted: boolean;
}

const clamp01 = (value: number): number => {
  if (!Number.isFinite(value)) return 0;
  return Math.min(1, Math.max(0, value));
};

/**
 * One square per statement that has questions to answer.
 *
 * A statement with no linked questions cannot be measured: drawing it at 0%
 * would read as "you know none of it" when the truth is "we have not written
 * the checks yet". Those rows belong to the admin coverage report, not to the
 * student's grid.
 */
export function statementCells(rows: StatementMasteryRow[]): StatementCell[] {
  return rows
    .filter((row) => row.questions > 0)
    .map((row) => ({
      key: row.statement_id,
      // The spec code disambiguates codes that repeat across qualifications
      // (2.5 exists in both 0580 and 9709); the title is what the tooltip says.
      label: `${row.spec_code} ${row.code} · ${row.title}`,
      // The RPC's mastery is correct/questions. Recompute only when it is
      // missing or not a number, so an older payload still draws.
      value: clamp01(
        Number.isFinite(row.mastery) ? row.mastery : row.correct / Math.max(1, row.questions),
      ),
      attempted: row.attempted > 0,
    }));
}
