// Per-topic mastery summary: the roll-up behind the mastery rings.
//
// Objectives report `state` per row (not_started / working / mastered) from
// the mastery RPCs. A topic's ring is the share mastered; the band follows the
// same 80%-green convention students know from Uplearn-style trackers.
//
// Mastered is not the same as retained. A topic is only retained when every
// objective is mastered *and* has evidence-backed confidence (medium or high),
// so a student cannot get a green "retained" badge from a single lucky pass.
// This used to say "Exam-ready", which promised more than the data supported.

export type MasteryBand = "red" | "amber" | "green";

export interface TopicMasteryItem {
  state: string;
  /** Read-time confidence from the mastery RPC; optional for older fixtures. */
  confidence?: string;
}

export interface TopicMasterySummary {
  total: number;
  mastered: number;
  working: number;
  notStarted: number;
  /** Share mastered, 0–100. */
  percent: number;
  band: MasteryBand;
  /** True when every objective is mastered and evidence-backed. */
  retained: boolean;
  label: string;
}

/** Green at 80%+, amber for any progress, red when nothing is mastered. */
export function bandForPercent(percent: number): MasteryBand {
  if (percent >= 80) return "green";
  if (percent > 0) return "amber";
  return "red";
}

export function topicMasterySummary(items: TopicMasteryItem[]): TopicMasterySummary {
  const total = items.length;
  const mastered = items.filter((i) => i.state === "mastered").length;
  const working = items.filter((i) => i.state === "working").length;
  const notStarted = total - mastered - working;
  const percent = total > 0 ? Math.round((mastered / total) * 100) : 0;
  const retained =
    total > 0 &&
    items.every(
      (i) => i.state === "mastered" && (i.confidence === "medium" || i.confidence === "high"),
    );
  const label = retained
    ? "Retained"
    : working > 0 || mastered > 0
      ? "Working on it"
      : "Not started";
  return { total, mastered, working, notStarted, percent, band: bandForPercent(percent), retained, label };
}
