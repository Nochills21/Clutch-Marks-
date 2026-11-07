// The manuscript page chrome: header and section card.
//
// These two components used to live in StudyManuscript.tsx, which also imports
// the KaTeX renderer for question and flashcard text. The note reader needs only
// the chrome, and importing it from StudyManuscript pulled the renderer onto
// every note page. Splitting the chrome out lets the note route stay
// math-free until the body actually contains maths.
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { BrandBars } from "@/components/BrandBars";

export function ManuscriptHead({
  eyebrow,
  title,
  lede,
  meta,
  actions,
}: {
  eyebrow: string;
  title: string;
  lede?: string | null;
  meta?: ReactNode;
  actions?: ReactNode;
}) {
  return (
    <div className="cm-manuscript cm-m-band">
      {/* Stacked below `md`, side by side above it. With a single wrapping row,
          the button group's intrinsic width won the space and the title — which
          can shrink to its longest word — collapsed into a one-word column
          beside it (measured on a phone: a 37 px wide heading standing 225 px
          tall, next to 245 px of buttons). A column layout gives the title the
          full measure and moves the actions underneath it; the breakpoint is
          `md` rather than `sm` because at 700 px a long title still lost most of
          the measure to a 245 px button group. */}
      <div className="flex flex-col gap-4 md:flex-row md:items-start md:justify-between">
        <div className="min-w-0 md:flex-1">
          <p className="cm-m-eyebrow eyebrow-bar"><BrandBars />{eyebrow}</p>
          <h1 className="cm-m-title">{title}</h1>
        </div>
        {actions && <div className="flex flex-wrap items-center gap-2 md:shrink-0">{actions}</div>}
      </div>
      <hr className="cm-m-rule" />
      {lede && <p className="cm-m-lede">{lede}</p>}
      {meta && <div className="cm-m-meta">{meta}</div>}
    </div>
  );
}

export function ManuscriptSection({
  eyebrow,
  title,
  children,
  className,
  actions,
}: {
  eyebrow: string;
  title?: string;
  children: ReactNode;
  className?: string;
  actions?: ReactNode;
}) {
  return (
    <section className={cn("cm-m-section", className)}>
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="cm-m-eyebrow">{eyebrow}</p>
          {title && <h2 className="cm-m-section-title">{title}</h2>}
        </div>
        {actions && <div className="flex shrink-0 items-center gap-2">{actions}</div>}
      </div>
      <div className="cm-m-body">{children}</div>
    </section>
  );
}
