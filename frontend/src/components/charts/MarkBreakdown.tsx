// Marks earned against marks available, split by the kind of mark.
//
// Exam mark schemes award M (method), A (accuracy) and sometimes B (independent)
// marks, and the split is the actionable part: a student losing only A marks has
// a precision problem, not an understanding problem. Three segments, one bar, no
// legend — the labels sit under it.
import { ChartFrame } from "./ChartFrame";

export interface MarkSplit {
  method: number;
  accuracy: number;
  /** Earned marks that are neither (B marks, quality of written communication). */
  other?: number;
  total: number;
}

export function MarkBreakdown({
  split,
  title = "Where your marks went",
  caption,
}: {
  split: MarkSplit;
  title?: string;
  caption?: string;
}) {
  const other = split.other ?? 0;
  const earned = split.method + split.accuracy + other;
  const lost = Math.max(0, split.total - earned);
  const pct = (n: number) => (split.total > 0 ? (n / split.total) * 100 : 0);

  const segments = [
    { key: "method", value: split.method, className: "bg-chart-1", label: "Method" },
    { key: "accuracy", value: split.accuracy, className: "bg-chart-2", label: "Accuracy" },
    { key: "other", value: other, className: "bg-chart-4", label: "Other" },
    { key: "lost", value: lost, className: "bg-muted", label: "Lost" },
  ].filter((s) => s.value > 0);

  return (
    <ChartFrame
      title={title}
      caption={caption ?? `${earned} of ${split.total} marks`}
      table={{
        caption: `${title}: ${earned} of ${split.total} marks earned`,
        head: ["Mark type", "Earned", "Available"],
        rows: [
          ["Method", split.method, split.total],
          ["Accuracy", split.accuracy, split.total],
          ["Other", other, split.total],
          ["Not earned", lost, split.total],
        ],
      }}
    >
      <div className="space-y-2">
        <div className="flex h-3 w-full overflow-hidden rounded-full bg-secondary">
          {segments.map((s) => (
            <div
              key={s.key}
              className={s.className}
              style={{ width: `${pct(s.value)}%` }}
              title={`${s.label}: ${s.value}`}
            />
          ))}
        </div>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-muted-foreground">
          {segments.map((s) => (
            <span key={s.key} className="inline-flex items-center gap-1.5">
              <span className={`h-2 w-2 rounded-full ${s.className}`} />
              {s.label}
              <span className="num font-medium text-foreground">{s.value}</span>
            </span>
          ))}
          <span className="num ml-auto font-medium text-foreground">
            {earned}/{split.total}
          </span>
        </div>
      </div>
    </ChartFrame>
  );
}
