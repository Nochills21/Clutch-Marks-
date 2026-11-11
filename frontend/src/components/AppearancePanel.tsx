// Appearance: the two choices that live only here — accent and design.
//
// The preview cards are not swatches. Each renders the same miniature screen
// inside a container that carries its own `data-skin`, `data-accent` and
// `.dark`, so the tokens cascade from that container exactly as they do from
// <html>. A student therefore chooses by reading, not by imagining what a
// square means — and the preview cannot drift from the real thing, because it
// *is* the real thing.
//
// Mode is deliberately not here. Light and dark are one control, the switch in
// the top bar, which is present on this page too; a second set of buttons drove
// the same next-themes state from a different place and asked the student to
// keep two surfaces in agreement. The panel says where the switch is instead.
// Accent is `html[data-accent]` (src/accents.css); design is `html[data-skin]`
// (SkinProvider). Keeping the axes separate is what stops the cross-product of
// every mode × accent × design having to exist as an enum somewhere.
import { useAccent } from "@/components/AccentProvider";
import { Check, Palette } from "lucide-react";
import { useTheme } from "next-themes";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { useSkin } from "@/components/SkinProvider";
import { SKINS, SKIN_INFO, type Skin } from "@/lib/skin";
import { useUI } from "@/components/UIProvider";
import { UI_INFO, UI_VERSIONS } from "@/lib/uiVersion";
import { ACCENTS, type AccentId } from "@/lib/accent";
import { BrandBars } from "@/components/BrandBars";
import { cn } from "@/lib/utils";

/** The three-bar mark lives in BrandBars so the hero cannot drift from it. */

function PreviewCard({
  skin,
  accent,
  selected,
  onSelect,
  dark,
}: {
  skin: Skin;
  accent: AccentId;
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
      {/* The preview container owns all three axes, so the tokens resolve here. */}
      <div data-skin={skin} data-accent={accent} className={cn("band", dark && "dark")}>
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
  const { version, setVersion } = useUI();
  // The mode itself is the header toggle's job; the preview cards only need to
  // know which canvas to draw on.
  const { resolvedTheme } = useTheme();
  const { accent, setAccent } = useAccent();
  const dark = resolvedTheme !== "light";

  const pickAccent = (id: AccentId) => {
    // The provider applies and persists it; this is the one source of truth.
    setAccent(id);
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-base">
          <Palette className="h-4 w-4 text-primary" /> Appearance
        </CardTitle>
        <CardDescription>
          Choose an interface, an accent and a design. Your content, progress and plan are
          identical — this only changes the look. Light and dark are in the switch at the top right.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <p className="text-xs text-muted-foreground">
          Looking for light or dark? That is the sun/moon switch at the top right, on
          every page.
        </p>
        <div>
          <p className="mb-2 text-sm font-medium">Interface</p>
          <div className="grid gap-2 sm:grid-cols-2" role="radiogroup" aria-label="Interface">
            {UI_VERSIONS.map((id) => {
              const info = UI_INFO[id];
              const active = version === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  onClick={() => setVersion(id)}
                  className={cn(
                    "rounded-xl border p-3 text-left transition-colors",
                    active
                      ? "border-primary bg-primary/[0.06]"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
                  )}
                >
                  <span className="flex items-center gap-2 text-sm font-semibold text-foreground">
                    {info.name}
                    {active && <Check className="h-3.5 w-3.5 text-primary" aria-hidden />}
                  </span>
                  <span className="mt-1 block text-xs leading-relaxed">{info.blurb}</span>
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Accent</p>
          <div className="flex flex-wrap gap-2" role="radiogroup" aria-label="Accent colour">
            {ACCENTS.map(({ id, label, swatch, blurb }) => {
              const active = accent === id;
              return (
                <button
                  key={id}
                  type="button"
                  role="radio"
                  aria-checked={active}
                  title={blurb}
                  onClick={() => pickAccent(id)}
                  className={cn(
                    "flex items-center gap-2 rounded-full border py-1.5 pl-2 pr-3 text-sm transition-colors",
                    active
                      ? "border-primary bg-primary/10 font-medium text-foreground"
                      : "border-border text-muted-foreground hover:border-primary/50 hover:text-foreground",
                  )}
                >
                  <span
                    aria-hidden
                    className="flex h-5 w-5 items-center justify-center rounded-full"
                    style={{ backgroundColor: swatch }}
                  >
                    {active && <Check className="h-3 w-3 text-white" />}
                  </span>
                  {label}
                </button>
              );
            })}
          </div>
        </div>
        <div>
          <p className="mb-2 text-sm font-medium">Design</p>
          <div className="grid gap-3 sm:grid-cols-2">
            {SKINS.map((id) => (
              <PreviewCard
                key={id}
                skin={id}
                accent={accent}
                selected={skin === id}
                onSelect={() => setSkin(id)}
                dark={dark}
              />
            ))}
          </div>
        </div>
        <p className="text-xs text-muted-foreground">
          Your accent and design follow your account to every device you sign in on.
          Every design works with every accent, in light and in dark. The interface choice is
          remembered on this device.
        </p>
      </CardContent>
    </Card>
  );
}
