// The colour modes Clutch Marks offers: light, dark and vibrant.
//
// `next-themes` owns the `html` class. This module only names the modes, gives
// each one its label and decides what the header toggle cycles to next, so the
// toggle, the Settings copy and any test agree on the order.
//
// Vibrant is a *third mode*, not a palette swap on dark: it is the dark heart
// (ink surfaces, gold primary) plus the compilation colours — red, blue and
// green — distributed through `--neon-*`, charts, the hero gradient and the
// shared chrome in src/index.css. Tailwind's `dark:` variant answers to both
// `.dark` and `.vibrant` (tailwind.config.ts), so every dark-ink utility keeps
// working when vibrant is selected.

export const MODES = [
  { id: "light", label: "Light", blurb: "Warm paper" },
  { id: "dark", label: "Dark", blurb: "Deep ink and gold" },
  { id: "vibrant", label: "Vibrant", blurb: "Ink with red, blue, green and gold" },
] as const;

export type ModeId = (typeof MODES)[number]["id"];

export const DEFAULT_MODE: ModeId = "dark";

/**
 * The order the header toggle cycles: light → dark → vibrant → light.
 *
 * An unknown value resolves to the first mode (light), which matches a first
 * paint where next-themes has not answered yet; `DEFAULT_MODE` is the theme the
 * provider itself falls back to and is not the cycle's start.
 */
export function nextMode(current: string | undefined): ModeId {
  const index = MODES.findIndex((mode) => mode.id === current);
  const next = MODES[(index + 1) % MODES.length];
  return next ? next.id : DEFAULT_MODE;
}
