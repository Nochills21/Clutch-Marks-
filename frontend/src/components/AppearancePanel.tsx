// Appearance: the two skins, previewed live and applied instantly.
//
// The preview cards are not swatches. Each renders the same miniature screen
// inside a container that carries its own `data-skin` and `.dark`, so the
// tokens cascade from that container exactly as they do from <html>. A student
// therefore chooses by reading, not by imagining what three squares mean — and
// the preview cannot drift from the real thing, because it *is* the real thing.
//
// Light/dark is deliberately not offered here: next-themes is configured with
// `enableSystem={false}` and dark by default, and the header toggle already owns
// it. Duplicating the control in two places is how the two get out of sync.
import { Check, Moon, Palette, Sparkles, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { MODES } from "@/lib/themeMode";
import { useSkin } from "@/components/SkinProvider";
import { SKINS, SKIN_INFO, type Skin } from "@/lib/skin";
import { BrandBars } from "@/components/BrandBars";
import { cn } from "@/lib/utils";

/** The three-bar mark lives in BrandBars so the hero cannot drift from it. */

function PreviewCard({
  skin,
  selected,
  onSelect,
  dark,
}: {
  skin: Skin;
  selected: boolean;
  onSelect: () => void;
  dark: boolean;
}) {
  const info = SKIN_INFO[skin];

  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      className={cn(
        "group relative w-full overflow-hidden rounded-2xl border text-left transition-colors",
        selected ? "border-primary" : "border-border hover:border-primary/40",
      )}
    >
      {/* The preview container owns both axes, so the tokens resolve here. */}
      <div data-skin={skin} className={cn("band", dark && "dark")}>
        <div className="space-y-2.5 p-4">
          <p className="eyebrow-bar text-[10px]">
            <BrandBars className="h-2.5 w-auto" />
            PHYSICS
          </p>
          <p className="display-section text-xl leading-none">
            Kinematics<span className="headline-accent">.</span>
          </p>
          <div className="flex items-center gap-2 pt-1">
            <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-foreground/10">
              <div className="h-full w-[68%] rounded-full bg-primary" />
            </div>
            <span className="num text-[10px] text-muted-foreground">68%</span>
          </div>
          <div className="flex items-center gap-2 pt-1">
            <span className="inline-flex items-center rounded-full bg-primary px-2.5 py-1 text-[10px] font-semibold text-primary-foreground">
              Start quiz
            </span>
            <span className="inline-flex items-center rounded-full border border-border px-2.5 py-1 text-[10px] font-medium">
              12 cards
            </span>
          </div>
        </div>
        <div className="rule" />
        <div className="flex items-center justify-between px-4 py-2.5">
          <span className="text-[10px] text-muted-foreground">3 of 4 statements</span>
          <span className="text-[10px] font-medium text-primary">Continue</span>
        </div>
      </div>

      <div className="flex items-start justify-between gap-3 bg-card p-4">
        <div className="min-w-0">
          <p className="flex items-center gap-2 text-sm font-semibold">
            {info.name}
            {selected && <Check className="h-3.5 w-3.5 text-primary" aria-hidden />}
          </p>
          <p className="mt-0.5 text-xs text-muted-foreground">{info.blurb}</p>
        </div>
        <span
          aria-hidden
          className={cn(
            "mt-1 h-4 w-4 shrink-0 rounded-full border",
            selected ? "border-primary bg-primary" : "border-border",
          )}
        />
      </div>
    </button>
  );
}

export function AppearancePanel() {
  const { skin, setSkin } = useSkin();
  const { theme, resolvedTheme, setTheme } = useTheme();
  const dark = resolvedTheme !== "light";
  const mode = theme ?? resolvedTheme ?? "dark";

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Palette className="h-4 w-4 text-primary" /> Appearance
        </CardTitle>
        <CardDescription>
          Choose how Clutch Marks looks. Your content, progress and plan are identical in both —
          this only changes the design.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div>
          <p className="mb-2 text-sm font-medium">Mode</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Colour mode">
            {MODES.map(({ id, label }) => {
              const Icon = id === "light" ? Sun : id === "dark" ? Moon : Sparkles;
              return (
                <Button
                  key={id}
                  type="button"
                  size="sm"
                  role="radio"
                  aria-checked={mode === id}
                  variant={mode === id ? "default" : "outline"}
                  onClick={() => setTheme(id)}
                  className="gap-1.5"
                >
                  <Icon className="h-4 w-4" /> {label}
                </Button>
              );
            })}
          </div>
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          {SKINS.map((id) => (
            <PreviewCard
              key={id}
              skin={id}
              selected={skin === id}
              onSelect={() => setSkin(id)}
              dark={dark}
            />
          ))}
        </div>
        <p className="text-xs text-muted-foreground">
          Saved on this device. Choose a mode here or cycle it with the header button; every
          mode works with either design.
        </p>
      </CardContent>
    </Card>
  );
}
