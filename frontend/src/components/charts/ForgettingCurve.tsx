// Retention against days, with the reviews the scheduler has booked plotted on it.
//
// The curve is Ebbinghaus decay normalised to the card's stability: retention
// halves every `stabilityDays`. The markers are the same values `srs.ts` returns
// from `schedule()`, so the picture cannot claim a review the queue will not ask
// for.
import { ChartFrame } from "./ChartFrame";

const W = 320;
const H = 104;
const PAD = 8;

export interface ReviewMark {
  /** Days after the first study of the card. */
  day: number;
  /** Retention (0–100) predicted when that review lands. */
  retention: number;
}

export function ForgettingCurve({
  stabilityDays = 6,
  horizonDays = 30,
  reviews = [],
  title = "Forgetting curve",
  caption = "How much of this card you are likely to recall, and when it comes back.",
}: {
  stabilityDays?: number;
  horizonDays?: number;
  reviews?: ReviewMark[];
  title?: string;
  caption?: string;
}) {
  const retentionAt = (t: number) => 100 * Math.pow(2, -t / Math.max(0.5, stabilityDays));
  const x = (day: number) => PAD + (day / horizonDays) * (W - PAD * 2);
  const y = (r: number) => H - PAD - (r / 100) * (H - PAD * 2);

  const samples = 48;
  const path = Array.from({ length: samples + 1 }, (_, i) => {
    const day = (i / samples) * horizonDays;
    return `${i === 0 ? "M" : "L"}${x(day).toFixed(2)},${y(retentionAt(day)).toFixed(2)}`;
  }).join(" ");

  return (
    <ChartFrame
      title={title}
      caption={caption}
      table={{
        caption: `${title}: retention after ${horizonDays} days`,
        head: ["Day", "Retention", "Review"],
        rows: [1, 3, 7, 14, 21, 30]
          .filter((d) => d <= horizonDays)
          .map((d) => [
            d,
            `${Math.round(retentionAt(d))}%`,
            reviews.some((r) => Math.abs(r.day - d) < 0.75) ? "due" : "—",
          ]),
      }}
    >
      <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full" preserveAspectRatio="none" aria-hidden>
        <path
          d={`${path} L${x(horizonDays)},${H - PAD} L${PAD},${H - PAD} Z`}
          fill="hsl(var(--chart-1) / 0.10)"
          stroke="none"
        />
        <path
          d={path}
          fill="none"
          stroke="hsl(var(--chart-1))"
          strokeWidth="2"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
        />
        {reviews.map((r) => (
          <g key={r.day}>
            <line
              x1={x(r.day)}
              x2={x(r.day)}
              y1={y(r.retention)}
              y2={H - PAD}
              stroke="hsl(var(--border))"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
            <circle cx={x(r.day)} cy={y(r.retention)} r="3" fill="hsl(var(--chart-5))" />
          </g>
        ))}
      </svg>
      <div className="mt-1 flex items-center justify-between text-[10px] text-muted-foreground">
        <span>Today</span>
        <span className="num">{horizonDays} days</span>
      </div>
    </ChartFrame>
  );
}
