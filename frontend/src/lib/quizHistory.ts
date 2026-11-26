/**
 * Turning `quiz_attempts` rows into the history a student sees.
 *
 * `grade_quizzes` writes one row per quiz of a submission, all inside one
 * transaction, so every row of a submission carries the same `completed_at`.
 * That stamp is the only thing that groups a submission back together — the
 * table has no submission id — so the summary is grouped on it and not on the
 * quiz. Attempts recorded before the atomic marking (one `grade_quiz` call per
 * quiz) were separate transactions and show up as separate entries, which is
 * what actually happened then.
 */

export interface TopicAttempt {
  /** Transaction timestamp of the submission (ISO), "" when the row has none. */
  at: string;
  /** Marks earned, summed over the submission's quizzes. */
  score: number;
  /** Marks available in the quizzes that were marked. */
  total: number;
}

export interface AttemptRow {
  score: number | null;
  total_questions: number | null;
  completed_at: string | null;
}

/**
 * Newest first, capped so a term's worth of attempts does not grow the page.
 * The head is the last submission and the highest percentage is the best one.
 */
export function summariseAttempts(rows: AttemptRow[], limit = 20): TopicAttempt[] {
  const byStamp = new Map<string, TopicAttempt>();
  for (const row of rows) {
    const at = row.completed_at ?? "";
    const seen = byStamp.get(at);
    if (seen) {
      seen.score += row.score ?? 0;
      seen.total += row.total_questions ?? 0;
    } else {
      byStamp.set(at, { at, score: row.score ?? 0, total: row.total_questions ?? 0 });
    }
  }
  return [...byStamp.values()]
    .sort((a, b) => (a.at === b.at ? 0 : a.at < b.at ? 1 : -1))
    .slice(0, limit);
}

export function attemptPercent(attempt: TopicAttempt): number {
  return attempt.total > 0 ? Math.round((attempt.score / attempt.total) * 100) : 0;
}

/** The date an attempt shows beside its score; a bad stamp must not read "Invalid Date". */
export function attemptDay(at: string): string {
  const date = new Date(at);
  if (Number.isNaN(date.getTime())) return "an earlier date";
  return date.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
}

/** Highest percentage in the list; the newest of equal percentages wins. */
export function bestAttempt(attempts: TopicAttempt[]): TopicAttempt | null {
  return attempts.reduce<TopicAttempt | null>(
    (top, attempt) => (!top || attemptPercent(attempt) > attemptPercent(top) ? attempt : top),
    null,
  );
}
