// Statement-level coverage as a grid of squares.
//
// Intensity is the mastery posterior from `statement_mastery()`, so an unopened
// statement and a guessed-correct one are visibly different. A single hue with
// varying alpha is deliberate: a rainbow heatmap would imply categories where
// the data is one continuous number.
import { ChartFrame } from "./ChartFrame";

export interface HeatCell {
  label: string;
  /** 0–1. */
  value: number;
}

export function SyllabusHeatmap({
  cells,
  columns = 8,
  title = "Syllabus coverage",
  caption = "One square per specification statement. Darker means better retained.",
}: {
  cells: HeatCell[];
  columns?: number;
  title?: string;
  caption?: string;
}) {
  const studied = cells.filter((c) => c.value > 0).length;

  return (
    <ChartFrame
      title={title}
      caption={`${studied} of ${cells.length} statements attempted.`}
      table={{
        caption,
        head: ["Statement", "Mastery"],
        rows: cells.map((c) => [c.label, `${Math.round(c.value * 100)}%`]),
      }}
    >
      {cells.length === 0 ? (
        <p className="text-xs text-muted-foreground">No statements mapped to this topic yet.</p>
      ) : (
        <div
          className="grid gap-1.5"
          style={{ gridTemplateColumns: `repeat(${Math.max(1, columns)}, minmax(0, 1fr))` }}
        >
          {cells.map((c) => {
            // Floor at 8% so an attempted-but-weak statement is still visible.
            const alpha = c.value <= 0 ? 0.06 : 0.14 + Math.min(0.86, c.value * 0.86);
            return (
              <div
                key={c.label}
                title={`${c.label}: ${Math.round(c.value * 100)}%`}
                className="aspect-square rounded-[3px]"
                style={{ background: `hsl(var(--chart-1) / ${alpha.toFixed(3)})` }}
              />
            );
          })}
        </div>
      )}
      <div className="mt-2 flex items-center justify-end gap-1.5 text-[10px] text-muted-foreground">
        <span>Less</span>
        {[0.14, 0.34, 0.54, 0.74, 0.94].map((a) => (
          <span
            key={a}
            className="h-2.5 w-2.5 rounded-[2px]"
            style={{ background: `hsl(var(--chart-1) / ${a})` }}
          />
        ))}
        <span>More</span>
      </div>
    </ChartFrame>
  );
}
