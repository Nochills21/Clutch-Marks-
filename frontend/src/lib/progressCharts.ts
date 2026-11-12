// The numbers behind the six charts, kept out of the pages so they can be tested.
//
// Everything here is a pure read of rows the pages already fetch — quiz_attempts,
// my_objective_mastery(), exam_dates and ai_correction. The one projection is the
// retention curve: it is drawn between the scheduler's own ladder intervals
// (SCHEDULE_LADDER_DAYS, mirrored from objective_review_interval()), because a
// decay curve cannot be observed before the review happens — the ladder is the
// part that is real, so the curve follows it rather than inventing its own dates.

import { SCHEDULE_LADDER_DAYS, ladderDaysFor } from "./objectiveMastery";

export interface QuizAttemptPoint {
  score: number | null;
  total_questions: number | null;
  completed_at: string | null;
}

export interface TrajectoryPoint {
  label: string;
  /** 0–100. */
  value: number;
}

/**
 * Completed quiz attempts, oldest first, as percentages. Incomplete attempts are
 * skipped rather than counted as 0% — a quiz that was closed half-way is not
 * evidence of a bad mark. `limit` keeps the most recent N.
 */
export function quizTrajectory(rows: QuizAttemptPoint[], limit = 12): TrajectoryPoint[] {
  return rows
    .filter((row) => Boolean(row.completed_at) && (row.total_questions ?? 0) > 0)
    .sort((a, b) => String(a.completed_at).localeCompare(String(b.completed_at)))
    .slice(-limit)
    .map((row) => ({
      label: new Date(String(row.completed_at)).toLocaleDateString("en-GB", {
        day: "numeric",
        month: "short",
      }),
      value: Math.round(((row.score ?? 0) / (row.total_questions || 1)) * 100),
    }));
}

export interface MarkedScriptRow {
  corrected_papers: unknown;
  total_earned: number | null;
  total_possible: number | null;
  created_at?: string | null;
  mark_scheme_loaded?: boolean | null;
}

export interface MarkSplitSummary {
  method: number;
  accuracy: number;
  /** Independent accuracy marks (B), kept apart from unlabelled/other marks. */
  b: number;
  other: number;
  total: number;
}

export interface MarkedScriptsSummary extends MarkSplitSummary {
  scripts: number;
  /** Marks actually earned; method + accuracy + b + other. */
  earned: number;
}

interface CorrectedPoint {
  point?: string;
  verdict?: string;
  /** Marks this one scheme point is worth; absent on older rows means 1. */
  marks?: number;
}

interface CorrectedCriterion {
  marks_awarded?: number;
  marks_available?: number;
}

interface CorrectedPaper {
  mark_points?: CorrectedPoint[];
  criteria?: CorrectedCriterion[];
  marks_earned?: number;
  marks_available?: number;
}

const asNumber = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

/**
 * Split a marked script by the mark types its scheme awards.
 *
 * Only M/A/B points carry a type, so only they are split: a banded English
 * composition is awarded named criteria, and those marks go to "other" rather
 * than being guessed into a method bucket the scheme does not have. Totals fall
 * back to the row's own earned/possible columns when the JSON carries no points.
 */
export function summariseMarkedScript(row: MarkedScriptRow | null): MarkSplitSummary | null {
  if (!row) return null;
  const papers = Array.isArray(row.corrected_papers) ? (row.corrected_papers as CorrectedPaper[]) : [];
  let method = 0;
  let accuracy = 0;
  let b = 0;
  let other = 0;
  let total = 0;

  for (const paper of papers) {
    const points = Array.isArray(paper.mark_points) ? paper.mark_points : [];
    if (points.length > 0) {
      for (const point of points) {
        // One scheme point can be worth 2+ marks; count the marks, not the rows.
        const weight = Math.max(1, Math.floor(asNumber(point.marks ?? 1)));
        total += weight;
        if (point.verdict !== "PASS") continue;
        const label = String(point.point ?? "").trim().toUpperCase();
        if (label.startsWith("M")) method += weight;
        else if (label.startsWith("A")) accuracy += weight;
        else if (label.startsWith("B")) b += weight;
        else other += weight;
      }
      continue;
    }

    const criteria = Array.isArray(paper.criteria) ? paper.criteria : [];
    const available = criteria.reduce((sum, c) => sum + asNumber(c.marks_available), 0);
    if (available > 0) {
      total += available;
      other += criteria.reduce((sum, c) => sum + asNumber(c.marks_awarded), 0);
      continue;
    }

    const fallbackTotal = asNumber(paper.marks_available);
    if (fallbackTotal > 0) {
      total += fallbackTotal;
      other += Math.min(asNumber(paper.marks_earned), fallbackTotal);
    }
  }

  if (total <= 0) {
    total = asNumber(row.total_possible);
    other = Math.min(asNumber(row.total_earned), total);
  }
  if (total <= 0) return null;

  return { method, accuracy, b, other: Math.min(other, total), total };
}

/**
 * Aggregate every marked script into one M/A/B view. Rows with no usable marks
 * are skipped rather than counted as a zero-mark paper.
 */
export function summariseMarkedScripts(rows: MarkedScriptRow[]): MarkedScriptsSummary | null {
  let scripts = 0;
  let method = 0;
  let accuracy = 0;
  let b = 0;
  let other = 0;
  let total = 0;

  for (const row of rows) {
    const split = summariseMarkedScript(row);
    if (!split) continue;
    scripts += 1;
    method += split.method;
    accuracy += split.accuracy;
    b += split.b;
    other += split.other;
    total += split.total;
  }

  if (scripts === 0) return null;
  return {
    scripts,
    method,
    accuracy,
    b,
    other,
    total,
    earned: method + accuracy + b + other,
  };
}

export interface ReviewLadder {
  /** Days a review interval halves recall over — the scheduler's current rung. */
  stabilityDays: number;
  /** Reviews still ahead, as days from now, with predicted retention at each. */
  reviews: { day: number; retention: number }[];
  horizonDays: number;
}

/**
 * The five rungs still ahead of an objective at `stage` (0 = answered, not yet
 * right). Days accumulate from today, and each marker sits on the same halving
 * curve the chart draws, so the picture cannot promise a review the queue will
 * not ask for.
 */
export function reviewLadder(stage: number): ReviewLadder {
  // objective_review_interval() is 1-based: stage 1 is the 1-day rung, stage 2
  // the 3-day one. Stage 0 (answered, not yet right) reuses rung 1, which is
  // exactly what the SQL does with greatest(1, …) — indexing this array from 0
  // would put a stage-2 review on the 7-day rung the server never schedules.
  const start = Math.min(Math.max(Math.floor(Number.isFinite(stage) ? stage : 0), 1), SCHEDULE_LADDER_DAYS.length);
  const stabilityDays = ladderDaysFor(start);
  const reviews: { day: number; retention: number }[] = [];
  let day = 0;
  for (let rung = start; rung <= SCHEDULE_LADDER_DAYS.length; rung += 1) {
    day += SCHEDULE_LADDER_DAYS[rung - 1];
    reviews.push({ day, retention: Math.round(100 * Math.pow(2, -day / stabilityDays)) });
  }
  return { stabilityDays, reviews, horizonDays: Math.max(30, day) };
}

/** Whole days until a sitting, floored at 0 so a past paper never reads negative. */
export function examDaysRemaining(examAt: string, now: Date): number {
  const when = new Date(examAt).getTime();
  if (!Number.isFinite(when)) return 0;
  return Math.max(0, Math.ceil((when - now.getTime()) / 86_400_000));
}
