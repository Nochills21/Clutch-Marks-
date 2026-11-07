// Days until the next sitting, as a ring.
//
// Wellbeing rule from the existing gamification work: this counts *days
// available*, never a countdown timer, and it never turns red to create panic.
// The ring fills as time is used, and the label leads with what is still
// available to do.
import { ChartFrame } from "./ChartFrame";

const SIZE = 120;
const STROKE = 8;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;

export function ExamCountdownRing({
  daysRemaining,
  windowDays = 120,
  paperName,
  title = "Next paper",
}: {
  daysRemaining: number;
  /** The planning window the ring is scaled against. */
  windowDays?: number;
  paperName?: string;
  title?: string;
}) {
  const clamped = Math.max(0, Math.min(windowDays, daysRemaining));
  const used = 1 - clamped / Math.max(1, windowDays);

  return (
    <ChartFrame
      title={title}
      caption={paperName}
      table={{
        caption: `${title}: ${clamped} days remaining`,
        head: ["Metric", "Value"],
        rows: [
          ["Days remaining", clamped],
          ["Planning window", windowDays],
        ],
      }}
    >
      <div className="flex items-center gap-4">
        <svg viewBox={`0 0 ${SIZE} ${SIZE}`} className="h-28 w-28 shrink-0" aria-hidden>
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="hsl(var(--border))"
            strokeWidth={STROKE}
          />
          <circle
            cx={SIZE / 2}
            cy={SIZE / 2}
            r={R}
            fill="none"
            stroke="hsl(var(--chart-1))"
            strokeWidth={STROKE}
            strokeLinecap="round"
            strokeDasharray={C}
            strokeDashoffset={C * used}
            transform={`rotate(-90 ${SIZE / 2} ${SIZE / 2})`}
            style={{ transition: "stroke-dashoffset var(--dur-3) var(--ease-out)" }}
          />
          <text
            x="50%"
            y="47%"
            textAnchor="middle"
            dominantBaseline="middle"
            className="num"
            style={{ fill: "hsl(var(--foreground))", fontSize: 26, fontWeight: 600 }}
          >
            {clamped}
          </text>
          <text
            x="50%"
            y="63%"
            textAnchor="middle"
            dominantBaseline="middle"
            style={{ fill: "hsl(var(--muted-foreground))", fontSize: 10 }}
          >
            days
          </text>
        </svg>
        <p className="text-xs text-muted-foreground">
          {clamped} days left in your plan. Nothing here expires — a missed day does not reset
          anything.
        </p>
      </div>
    </ChartFrame>
  );
}
