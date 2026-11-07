// The three-ascending-bars mark, used as a real chart.
//
// This is the one place where the brand motif and the data are the same object:
// three bars rising to the right is both the logo and an honest mastery chart.
// A filled dot sits on the bar the student is currently on, which is the
// "you are here" the reference uses on its tallest bar.
//
// Below `sm` the bars become a horizontal list. A dozen bars cannot share a
// phone width and still show their topic names, and a truncated label is not a
// label; the compact vertical chart stays for larger screens.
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
        <>
          {/* Phone: one full-width row per topic, so every label can be read
              without abbreviation or horizontal scrolling. */}
          <div className="space-y-2.5 sm:hidden">
            {data.map((d) => (
              <div key={d.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <span className="flex min-w-0 items-center gap-1.5 break-words text-[11px] leading-snug text-muted-foreground">
                    {d.current ? (
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold-bright"
                        aria-hidden="true"
                      />
                    ) : null}
                    {d.label}
                  </span>
                  <span className="num shrink-0 text-[11px] font-medium tabular-nums text-foreground">
                    {d.percent}%
                  </span>
                </div>
                <div
                  className="mt-1 h-2 overflow-hidden rounded-full bg-secondary"
                  title={`${d.label}: ${d.percent}%`}
                >
                  <div
                    className={
                      d.current
                        ? "h-full rounded-full bg-gradient-to-r from-primary-glow to-primary"
                        : "h-full rounded-full bg-primary/80"
                    }
                    style={{ width: `${Math.max(0, Math.min(100, d.percent))}%` }}
                  />
                </div>
              </div>
            ))}
          </div>

          <div className="hidden items-start gap-2 sm:flex" style={{ minHeight: height }}>
            {data.map((d) => {
              const bar = Math.max(8, Math.round((d.percent / max) * track));
              return (
                <div key={d.label} className="flex min-w-0 flex-1 flex-col items-center">
                  <div className="flex w-full items-end" style={{ height: track }}>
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
                  </div>
                  <span
                    className="mt-1.5 w-full truncate text-center text-[10px] text-muted-foreground"
                    title={d.label}
                  >
                    {d.label}
                  </span>
                </div>
              );
            })}
          </div>
        </>
      )}
    </ChartFrame>
  );
}
