// Quiz percentage over time. One series, so no legend; hover is not required to
// read it, which is why the numbers are also tabular behind the <details>.
import { ChartEmpty, ChartFrame } from "./ChartFrame";

export interface TrajectoryPoint {
  label: string;
  /** 0–100. */
  value: number;
}

const W = 320;
const H = 96;
const PAD = 8;

export function MarkTrajectory({
  points,
  title = "Your marks",
  caption = "Quiz percentage, most recent attempt on the right.",
}: {
  points: TrajectoryPoint[];
  title?: string;
  caption?: string;
}) {
  const y = (v: number) => H - PAD - (Math.min(100, Math.max(0, v)) / 100) * (H - PAD * 2);
  const step = points.length > 1 ? (W - PAD * 2) / (points.length - 1) : 0;
  const path = points.map((p, i) => `${i === 0 ? "M" : "L"}${PAD + i * step},${y(p.value)}`).join(" ");
  const last = points[points.length - 1];

  return (
    <ChartFrame
      title={title}
      caption={caption}
      table={{
        caption: `${title}: ${points.map((p) => `${p.label} ${p.value}%`).join(", ")}`,
        head: ["Attempt", "Score"],
        rows: points.map((p) => [p.label, `${p.value}%`]),
      }}
    >
      {points.length === 0 ? (
        <ChartEmpty>Finish a quiz to start your line.</ChartEmpty>
      ) : (
        <svg viewBox={`0 0 ${W} ${H}`} className="h-24 w-full" preserveAspectRatio="none" aria-hidden>
          {[25, 50, 75].map((v) => (
            <line
              key={v}
              x1={PAD}
              x2={W - PAD}
              y1={y(v)}
              y2={y(v)}
              stroke="hsl(var(--border))"
              strokeWidth="1"
              strokeDasharray="2 4"
              vectorEffect="non-scaling-stroke"
            />
          ))}
          {points.length > 1 ? (
            <path
              d={path}
              fill="none"
              stroke="hsl(var(--chart-1))"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              vectorEffect="non-scaling-stroke"
            />
          ) : null}
          {points.map((p, i) => (
            <circle
              key={p.label}
              cx={PAD + i * step}
              cy={y(p.value)}
              r={i === points.length - 1 ? 3.5 : 2}
              fill="hsl(var(--chart-1))"
            />
          ))}
        </svg>
      )}
      {last ? (
        <p className="num mt-1 text-right text-[11px] text-muted-foreground">
          Latest {last.value}%
        </p>
      ) : null}
    </ChartFrame>
  );
}
