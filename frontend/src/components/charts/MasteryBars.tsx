// The three-ascending-bars mark, used as a real chart.
//
// This is the one place where the brand motif and the data are the same object:
// three bars rising to the right is both the logo and an honest mastery chart.
// A filled dot sits on the bar the student is currently on, which is the
// "you are here" the reference uses on its tallest bar.
import { ChartEmpty, ChartFrame } from "./ChartFrame";

export interface MasteryDatum {
  label: string;
  /** 0–100. */
  percent: number;
  /** Marks the topic the student is on right now. */
  current?: boolean;
}

export function MasteryBars({
  data,
  height = 104,
  title = "Mastery by topic",
  caption,
}: {
  data: MasteryDatum[];
  height?: number;
  title?: string;
  caption?: string;
}) {
  const max = Math.max(1, ...data.map((d) => d.percent));
  const track = Math.max(24, height - 28);

  return (
    <ChartFrame
      title={title}
      caption={caption}
      table={{
        caption: `${title}: ${data.map((d) => `${d.label} ${d.percent}%`).join(", ")}`,
        head: ["Topic", "Mastered"],
        rows: data.map((d) => [d.label, `${d.percent}%`]),
      }}
    >
      {data.length === 0 ? (
        <ChartEmpty>No topics scored yet.</ChartEmpty>
      ) : (
        <div className="flex items-end gap-2" style={{ height }}>
          {data.map((d) => {
            const bar = Math.max(8, Math.round((d.percent / max) * track));
            return (
              <div key={d.label} className="flex min-w-0 flex-1 flex-col items-center gap-1.5">
                <div
                  className="relative w-full rounded-full bg-secondary"
                  style={{ height: bar }}
                  title={`${d.label}: ${d.percent}%`}
                >
                  <div
                    className={
                      d.current
                        ? "absolute inset-0 rounded-full bg-gradient-to-b from-primary-glow to-primary"
                        : "absolute inset-0 rounded-full bg-primary/80"
                    }
                  />
                  {d.current ? (
                    <span className="absolute left-1/2 top-0 h-2.5 w-2.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gold-bright ring-2 ring-background" />
                  ) : null}
                </div>
                <span className="w-full truncate text-center text-[10px] text-muted-foreground">
                  {d.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </ChartFrame>
  );
}
