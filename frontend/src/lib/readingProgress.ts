// Reading progress for the note reader.
//
// Kept as a pure function because the only interesting cases are arithmetic:
// the top of a page is 0, the end is 100, overscroll clamps, and a page shorter
// than the viewport has no progress to report. The component owns the listener;
// this owns the number.

/**
 * How far through a scroll container the reader is, 0–100.
 *
 * `track = scrollHeight - clientHeight` is the distance that actually moves; on
 * a page shorter than the viewport there is none, and reporting 0 is honest
 * (the bar is hidden in that case).
 */
export function readingProgress(
  scrollTop: number,
  scrollHeight: number,
  clientHeight: number,
): number {
  const track = scrollHeight - clientHeight;
  if (!Number.isFinite(track) || track <= 0) return 0;
  const ratio = scrollTop / track;
  if (!Number.isFinite(ratio)) return 0;
  return Math.min(100, Math.max(0, Math.round(ratio * 100)));
}
