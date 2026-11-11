// The colour modes Clutch Marks offers: light and dark.
//
// `next-themes` owns the `html` class. This module only names the modes and gives
// each one its label, so the header switch and any test agree on the set.



export const MODES = [
  { id: "light", label: "Light", blurb: "Warm paper" },
  { id: "dark", label: "Dark", blurb: "Deep ink and gold" },
] as const;

export type ModeId = (typeof MODES)[number]["id"];

export const DEFAULT_MODE: ModeId = "dark";
