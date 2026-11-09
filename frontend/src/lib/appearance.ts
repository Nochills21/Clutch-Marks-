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

export type ThemePreference = "system" | "light" | "dark" | "vibrant";

// `vibrant` is a real mode the app ships (lib/themeMode.ts, ThemeToggle, the
// `.vibrant` block in index.css). Leaving it out here was not a cosmetic gap:
// `isThemePreference` gates what reaches the profile, so a Vibrant pick was
// silently dropped on save and could never come back on another device.
export const THEMES = ["system", "light", "dark", "vibrant"] as const;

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
  vibrant: {
    id: "vibrant",
    name: "Vibrant",
    blurb: "A dark heart lit by all five of the specification colours.",
  },
};

export function isThemePreference(value: unknown): value is ThemePreference {
  return (
    value === "system" || value === "light" || value === "dark" || value === "vibrant"
  );
}
