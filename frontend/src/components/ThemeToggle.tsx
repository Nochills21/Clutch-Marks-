// Light/dark switch: both modes visible, the active one marked.
//
// This was an icon-only button that cycled between the modes. With two modes the
// cycle had one real problem: a single glyph cannot say whether it shows the mode
// you are in or the mode you would get, and the two conventions are both common.
// The label and title disambiguated it for screen readers and on hover, but a
// sighted student tapping it had to remember which reading the app used.
//
// Both halves are now targets, so the control states the mode instead of hinting
// at it, and choosing either one takes a single tap. The icons stay the only
// visual, because a labelled pill in a 56 px header competes with search and
// notifications; the accessible names carry the words.
import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { DEFAULT_MODE, MODES } from "@/lib/themeMode";
import { cn } from "@/lib/utils";

export function ThemeToggle() {
  const { theme, resolvedTheme, setTheme } = useTheme();
  // `theme` is "system" for a value stored by an older build, and next-themes
  // answers that with `resolvedTheme`. Anything else — including a mode this app
  // no longer offers — lands on the brand default, which is what the boot script
  // paints for those values too.
  const active =
    MODES.find((mode) => mode.id === (theme === "system" ? resolvedTheme : theme))?.id ?? DEFAULT_MODE;

  return (
    <div
      role="group"
      aria-label="Colour mode"
      className="flex items-center rounded-full border border-border/60 bg-muted/40 p-0.5"
    >
      {MODES.map(({ id, label }) => {
        const Icon = id === "light" ? Sun : Moon;
        const selected = active === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => setTheme(id)}
            aria-pressed={selected}
            aria-label={`${label} theme`}
            title={`${label} theme`}
            className={cn(
              // 44 px on phones, the same floor the rest of the app's controls
              // hold; the desktop header is denser.
              "flex h-11 w-10 items-center justify-center rounded-full transition-colors",
              "md:h-8 md:w-8",
              "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background",
              selected
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            <Icon aria-hidden className="h-4 w-4" />
          </button>
        );
      })}
    </div>
  );
}
