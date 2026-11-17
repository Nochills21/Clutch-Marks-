// Subject cards for the picker dialogs.
//
// Each family is one card with one row per board: Cambridge, Edexcel and
// OxfordAQA. Two rows can both offer "IGCSE" or "AS" while being different
// syllabi, so the row label is what tells them apart. The chips toggle the
// underlying subject_level ids.
import { useMemo } from "react";
import { Check } from "lucide-react";
import type { SubjectLevelOption } from "@/hooks/useSubjectLevelOptions";
import { subjectFamilies } from "@/lib/subjectCards";

interface SubjectLevelChooserProps {
  options: SubjectLevelOption[];
  selected: ReadonlySet<string>;
  onToggle: (id: string) => void;
  className?: string;
}

export function SubjectLevelChooser({
  options,
  selected,
  onToggle,
  className = "",
}: SubjectLevelChooserProps) {
  // Build with an empty selection so the cards do not jump around while a
  // student is ticking levels.
  const families = useMemo(() => subjectFamilies(options, new Set()), [options]);

  if (families.length === 0) {
    return <p className="py-6 text-center text-sm text-muted-foreground">No subjects are available yet.</p>;
  }

  return (
    <div className={`space-y-2 ${className}`}>
      {families.map((family) => (
        <div key={family.family} className="rounded-lg border p-3 text-left">
          <p className="text-sm font-medium">{family.label}</p>
          <div className="mt-2 space-y-1.5">
            {family.qualifications.map((qualification) => (
              <div
                key={qualification.board}
                className="flex flex-wrap items-center gap-2"
              >
                {family.qualifications.length > 1 ? (
                  <span
                    className="w-24 shrink-0 text-[11px] leading-tight text-muted-foreground"
                    title={`${family.label} ${qualification.boardLabel}`}
                  >
                    {qualification.boardLabel}
                  </span>
                ) : null}
                <div
                  role="group"
                  aria-label={`${family.label} ${qualification.boardLabel} level`}
                  className="flex flex-wrap gap-1.5"
                >
                  {qualification.levels.map((level) => {
                    const active = selected.has(level.id);
                    return (
                      <button
                        key={level.id}
                        type="button"
                        aria-pressed={active}
                        onClick={() => onToggle(level.id)}
                        className={`inline-flex cursor-pointer items-center gap-1 rounded-md border px-2.5 py-1 text-xs transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background ${
                          active
                            ? "border-primary/50 bg-primary/10 font-medium text-foreground"
                            : "border-border text-muted-foreground hover:border-primary/40 hover:text-foreground"
                        }`}
                      >
                        {level.levelLabel}
                        {active && <Check className="h-3 w-3 text-primary" aria-hidden="true" />}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
