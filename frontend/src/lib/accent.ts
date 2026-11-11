// Learner-selectable accent — the second appearance axis.
//
// Mode (light/dark) stays with next-themes; skin/design stays in
// `skin.ts`. This module owns `html[data-accent]`, which chooses the signature
// colour inside whichever mode and design are active. The palettes live in
// src/accents.css; every accent redefines the same token list, so switching is
// one attribute write with no component re-render.
//
// Gold is the default, but it is written explicitly rather than left absent:
// the design skins also set the colour tokens, and an absent attribute would
// let Studio's cobalt win over the chosen gold. `public/theme-boot.js` writes
// the same attribute before first paint so a returning crimson/emerald/royal
// learner never flashes gold.
//
// The choice is device-local (localStorage, the same bucket the privacy policy
// already discloses for appearance). Charts consume the same tokens, so they
// follow the accent; long-form manuscript readers keep their own paper tokens
// (`--m-*`) and stay paper-ink in every accent.

// `iris` is the desktop app's accent. It joins the same axis rather than
// introducing a second theme system, so Appearance and the account sync keep
// working unchanged.
export const ACCENT_IDS = ["gold", "crimson", "emerald", "royal", "iris"] as const;

export type AccentId = (typeof ACCENT_IDS)[number];

export const DEFAULT_ACCENT: AccentId = "gold";

/** Must equal `ACCENT_KEY` in public/theme-boot.js. Pinned by accent.test.ts. */
export const ACCENT_STORAGE_KEY = "clutch-marks-accent";

export interface AccentInfo {
  id: AccentId;
  label: string;
  /** Swatch dot shown in the picker (decorative). */
  swatch: string;
  blurb: string;
}

export const ACCENTS: ReadonlyArray<AccentInfo> = [
  { id: "gold", label: "Gold", swatch: "#E8B01E", blurb: "The signature — ink and gold" },
  { id: "crimson", label: "Crimson", swatch: "#D92645", blurb: "High-energy red" },
  { id: "emerald", label: "Emerald", swatch: "#1F9D63", blurb: "Calm green" },
  { id: "royal", label: "Royal", swatch: "#3B62D6", blurb: "Focused blue" },
  { id: "iris", label: "Iris", swatch: "#7153EA", blurb: "Violet-indigo, the desktop default" },
];

export function isAccentId(value: unknown): value is AccentId {
  return typeof value === "string" && (ACCENT_IDS as ReadonlyArray<string>).includes(value);
}

/** The methods this module needs; narrower than Storage so tests are trivial. */
export interface AccentStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

function defaultStorage(): AccentStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    // Safari private mode and hardened browsers throw on access, not on write.
    return null;
  }
}

/**
 * An absent, unreadable or unrecognised value resolves to gold rather than
 * throwing. A retired value — `vibrant` was briefly stored here — is ignored.
 */
export function readStoredAccent(
  storage: AccentStorage | null = defaultStorage(),
): AccentId {
  if (!storage) return DEFAULT_ACCENT;
  try {
    const value = storage.getItem(ACCENT_STORAGE_KEY);
    return isAccentId(value) ? value : DEFAULT_ACCENT;
  } catch {
    return DEFAULT_ACCENT;
  }
}

/** The accent active for this browser. */
export function getStoredAccent(): AccentId {
  return readStoredAccent();
}

type AccentRoot = Pick<HTMLElement, "setAttribute"> | null;

/**
 * Apply an accent: persist it and set `data-accent` on <html>. Gold is written
 * to the DOM too (the design skins would otherwise keep their own colour) but
 * its storage entry is removed, so "never chosen" and "chose gold" stay the
 * same thing on disk.
 */
export function applyAccent(
  id: AccentId,
  root: AccentRoot = typeof document === "undefined" ? null : document.documentElement,
  storage: AccentStorage | null = defaultStorage(),
): void {
  if (!isAccentId(id)) return;
  try {
    if (id === DEFAULT_ACCENT) storage?.removeItem(ACCENT_STORAGE_KEY);
    else storage?.setItem(ACCENT_STORAGE_KEY, id);
  } catch {
    // Storage blocked: the attribute below still themes this page load.
  }
  root?.setAttribute("data-accent", id);
}
