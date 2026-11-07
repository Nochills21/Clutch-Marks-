// Chart primitives for the mastery surfaces.
//
// Deliberately hand-rolled SVG/CSS rather than recharts, even though recharts is
// already a dependency: these six charts need to follow the skin tokens exactly
// (a gold series in classic, a cobalt one in studio) and stay under a few kB.
// recharts resolves colours at render time through JS, which means a skin switch
// needs a re-render to repaint, and it pulls ~120 kB into any chunk that touches
// a chart. Here every colour is `hsl(var(--chart-n))`, so it repaints from CSS.
//
// Accessibility: the visual is `role="img"` with a spoken summary, and every
// chart also emits the same numbers as a real <table> behind <details>. A chart
// that can only be seen is not a feature, it is a barrier.
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

export interface ChartTable {
  /** Spoken summary of what the chart shows — also the <table> caption. */
  caption: string;
  head: string[];
  rows: (string | number)[][];
}

export function ChartFrame({
  title,
  caption,
  table,
  children,
  actions,
  className,
}: {
  title: string;
  caption?: string;
  table: ChartTable;
  children: ReactNode;
  actions?: ReactNode;
  className?: string;
}) {
  return (
    <figure className={cn("space-y-3", className)}>
      <figcaption className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-foreground">{title}</p>
          {caption ? <p className="mt-0.5 text-xs text-muted-foreground">{caption}</p> : null}
        </div>
        {actions}
      </figcaption>

      <div role="img" aria-label={table.caption}>
        {children}
      </div>

      <details className="text-xs text-muted-foreground">
        <summary className="cursor-pointer select-none hover:text-foreground">View as a table</summary>
        <div className="mt-2 overflow-x-auto">
          <table className="w-full text-left">
            <caption className="sr-only">{table.caption}</caption>
            <thead>
              <tr>
                {table.head.map((h) => (
                  <th key={h} scope="col" className="border-b border-border py-1 pr-3 font-medium">
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {table.rows.map((row, i) => (
                <tr key={i}>
                  {row.map((cell, j) => (
                    <td key={j} className="num border-b border-border/50 py-1 pr-3">
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </details>
    </figure>
  );
}

/** Shared empty state so six charts cannot invent six different ones. */
export function ChartEmpty({ children }: { children: ReactNode }) {
  return (
    <div className="flex h-24 items-center justify-center rounded-lg border border-dashed border-border text-xs text-muted-foreground">
      {children}
    </div>
  );
}
