// Theme switch: light → dark → vibrant. The icon follows the mode rather than
// the `dark:` variant, because vibrant has its own class and is dark-like.
import { Moon, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";
import { DEFAULT_MODE, MODES, nextMode } from "@/lib/themeMode";
import { cn } from "@/lib/utils";

export function ThemeToggle({ variant = "ghost", size = "icon" }: { variant?: "ghost" | "outline"; size?: "icon" | "sm" }) {
  const { theme, setTheme } = useTheme();
  const current = MODES.find((mode) => mode.id === theme)?.id ?? DEFAULT_MODE;
  const target = nextMode(current);
  const currentLabel = MODES.find((mode) => mode.id === current)?.label ?? current;
  const targetLabel = MODES.find((mode) => mode.id === target)?.label ?? target;

  return (
    <Button
      type="button"
      variant={variant}
      size={size}
      onClick={() => setTheme(target)}
      className="relative"
      aria-label={`Theme: ${currentLabel}. Switch to ${targetLabel}`}
      title={`Switch to ${targetLabel} theme`}
    >
      <Sun
        aria-hidden
        className={cn(
          "h-4 w-4 transition-transform",
          current === "light" ? "rotate-0 scale-100" : "-rotate-90 scale-0",
        )}
      />
      <Moon
        aria-hidden
        className={cn(
          "absolute h-4 w-4 transition-transform",
          current === "dark" ? "rotate-0 scale-100" : "rotate-90 scale-0",
        )}
      />
      <Sparkles
        aria-hidden
        className={cn(
          "absolute h-4 w-4 transition-transform",
          current === "vibrant" ? "rotate-0 scale-100" : "-rotate-90 scale-0",
        )}
      />
    </Button>
  );
}
