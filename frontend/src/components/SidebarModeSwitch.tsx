// The sidebar's own mode control.
//
// The header already has a cycling ThemeToggle, but it is one icon that changes
// meaning as it cycles and it scrolls away on the public pages. The rail is
// visible on every page, so the explicit choice lives here: all three modes at
// once, each labelled, no guessing what the next click will produce.
//
// It is entirely token-driven (`--sidebar-*`), which is the point: the control
// has to look right on paper and on ink, in both skins, without a single
// `dark:` variant.
import { Moon, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { DEFAULT_MODE, MODES, type ModeId } from "@/lib/themeMode";
import { cn } from "@/lib/utils";

const ICONS = { light: Sun, dark: Moon, vibrant: Sparkles } as const;

export function SidebarModeSwitch() {
  const { theme, setTheme } = useTheme();
  // `theme` can be undefined before next-themes has read storage, and can be
  // `system` for a profile saved by an older build; both resolve to the brand
  // default rather than highlighting nothing.
  const current: ModeId = MODES.find((mode) => mode.id === theme)?.id ?? DEFAULT_MODE;

  return (
    <div
      role="radiogroup"
      aria-label="Colour mode"
      className="flex w-full items-center gap-0.5 rounded-lg border border-sidebar-border/70 bg-sidebar-accent/40 p-0.5"
    >
      {MODES.map(({ id, label }) => {
        const Icon = ICONS[id];
        const active = current === id;
        return (
          <button
            key={id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => setTheme(id)}
            title={`${label} theme`}
            className={cn(
              "flex flex-1 items-center justify-center gap-1 rounded-md px-1 py-1 text-[11px] font-medium transition-colors",
              active
                ? "bg-sidebar text-sidebar-foreground shadow-sm"
                : "text-sidebar-foreground/55 hover:text-sidebar-foreground",
            )}
          >
            <Icon className="h-3.5 w-3.5 shrink-0" aria-hidden />
            <span>{label}</span>
          </button>
        );
      })}
    </div>
  );
}
