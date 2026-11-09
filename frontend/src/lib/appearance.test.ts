import { describe, expect, it } from "vitest";
import { MODES } from "./themeMode";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_INFO,
  THEME_STORAGE_KEY,
  isThemePreference,
} from "./appearance";

describe("appearance preference", () => {
  // public/theme-boot.js is plain JS in the critical path and cannot import
  // this module; next-themes writes the same key. A rename here without the
  // boot script would make the first frame disagree with the app on every load.
  it("pins the storage key next-themes and the boot script share", () => {
    expect(THEME_STORAGE_KEY).toBe("theme");
  });

  // Vibrant is a shipped mode (lib/themeMode.ts, ThemeToggle, `.vibrant` in
  // index.css). It was missing from this list, and because isThemePreference
  // gates what is written to the profile, a Vibrant pick was silently dropped
  // and never followed the student to another device.
  it("offers every mode the app can actually render", () => {
    expect([...THEMES]).toEqual(["system", "light", "dark", "vibrant"]);
    // MODES is the panel's three concrete choices; THEMES is the stored
    // vocabulary, which also carries `system` (a real choice an older build
    // could store, and which the boot script still honours). The invariant is
    // one-directional, and it is the one that broke: everything the app can
    // render must be persistable, or choosing it is silently discarded.
    for (const mode of MODES) expect(THEMES).toContain(mode.id);
  });

  it("keeps dark as the brand default", () => {
    expect(DEFAULT_THEME).toBe("dark");
  });

  it("has a label and blurb for every mode it accepts", () => {
    for (const id of THEMES) {
      expect(THEME_INFO[id].id).toBe(id);
      expect(THEME_INFO[id].name.length).toBeGreaterThan(0);
    }
  });

  it("accepts every stored value and rejects everything else", () => {
    expect(isThemePreference("system")).toBe(true);
    expect(isThemePreference("light")).toBe(true);
    expect(isThemePreference("dark")).toBe(true);
    expect(isThemePreference("vibrant")).toBe(true);
    expect(isThemePreference("DARK")).toBe(false);
    expect(isThemePreference("")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
    expect(isThemePreference(undefined)).toBe(false);
  });
});
