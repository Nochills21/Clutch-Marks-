/**
 * A forgotten active session becomes resumable instead of running forever.
 * The database uses the same 12-hour cutoff; keep the copy in sync when changing
 * it.
 */
export const STALE_FOCUS_HOURS = 12;

/** The clock fields the focus card needs from a session row. */
export type FocusClock = {
  started_at: string;
  elapsed_seconds?: number | null;
};

/**
 * Active minutes only. `elapsed_seconds` is the total banked by earlier runs;
 * the current run starts at `started_at`, which the resume RPC resets to now.
 * That reset is what keeps the paused gap out of the total.
 */
export function activeMinutes(session: FocusClock, now = Date.now()): number {
  const banked = Number.isFinite(session.elapsed_seconds)
    ? Math.max(0, session.elapsed_seconds as number)
    : 0;
  const startedAt = new Date(session.started_at).getTime();
  const currentRun = Number.isFinite(startedAt)
    ? Math.max(0, (now - startedAt) / 1000)
    : 0;
  return Math.max(0, Math.floor((banked + currentRun) / 60));
}

/** The paused card's non-punishing description of the banked total. */
export function pausedLabel(seconds: number): string {
  if (seconds < 60) return "less than a minute done";
  const minutes = Math.floor(seconds / 60);
  return `${minutes} ${minutes === 1 ? "minute" : "minutes"} done`;
}
