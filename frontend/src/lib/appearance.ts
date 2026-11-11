// The appearance preference: light/dark mode, and the word for it.
//
// `next-themes` owns the mode itself (`html.class` and its own storage entry);
// this module owns the vocabulary the app stores on the profile and the panel
// offers. The skin axis stays in `skin.ts` — the two are independent, which is
// what stops `studio-dark`, `classic-light`, … from having to be enumerated.
//
// "system" is a real choice, not a synonym for "unset": an unset profile column
// means the student has never chosen, and the device's stored value wins. A
// student who picks System is asking the app to follow their OS appearance,
// including when it changes at sunset.

export type ThemePreference = "system" | "light" | "dark";

export const THEMES = ["system", "light", "dark"] as const;

/** Brand default for someone who has never chosen. Matches ThemeProvider. */
export const DEFAULT_THEME: ThemePreference = "dark";

/** `next-themes`' default storage key; public/theme-boot.js reads it too. */
export const THEME_STORAGE_KEY = "theme";

export interface ThemeInfo {
  id: ThemePreference;
  name: string;
  blurb: string;
}

export const THEME_INFO: Record<ThemePreference, ThemeInfo> = {
  system: {
    id: "system",
    name: "System",
    blurb: "Follow this device's light or dark setting, including automatic switches.",
  },
  light: {
    id: "light",
    name: "Light",
    blurb: "Paper and ink, whatever the device is set to.",
  },
  dark: {
    id: "dark",
    name: "Dark",
    blurb: "The designed default: dark canvas, gold accents.",
  },
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return value === "system" || value === "light" || value === "dark";
}

/**
 * A stored theme, mapped onto a mode the app still renders.
 *
 * `vibrant` was a third mode and was removed. A profile saved while it existed
 * must come back as dark rather than being ignored: ignoring it leaves that
 * account on whatever this device happened to store, and the old value is then
 * written straight back, so the account never settles.
 */
export function coerceThemePreference(value: unknown): ThemePreference | null {
  if (value === "vibrant") return "dark";
  return isThemePreference(value) ? value : null;
}
