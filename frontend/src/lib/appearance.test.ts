import { describe, expect, it } from "vitest";
import { MODES } from "./themeMode";
import {
  DEFAULT_THEME,
  THEMES,
  THEME_INFO,
  THEME_STORAGE_KEY,
  coerceThemePreference,
  isThemePreference,
} from "./appearance";

describe("appearance preference", () => {
  // public/theme-boot.js is plain JS in the critical path and cannot import
  // this module; next-themes writes the same key. A rename here without the
  // boot script would make the first frame disagree with the app on every load.
  it("pins the storage key next-themes and the boot script share", () => {
    expect(THEME_STORAGE_KEY).toBe("theme");
  });

  it("offers every mode the app can actually render", () => {
    expect([...THEMES]).toEqual(["system", "light", "dark"]);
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
    expect(isThemePreference("DARK")).toBe(false);
    expect(isThemePreference("")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
    expect(isThemePreference(undefined)).toBe(false);
  });

  it("brings a profile saved with the removed vibrant mode back as dark", () => {
    // The value is still allowed by the database CHECK, so old rows exist; they
    // must land on a mode the app renders, and the sync then rewrites the row.
    expect(coerceThemePreference("vibrant")).toBe("dark");
    expect(coerceThemePreference("light")).toBe("light");
    expect(coerceThemePreference("system")).toBe("system");
    expect(coerceThemePreference("sepia")).toBeNull();
    expect(coerceThemePreference(null)).toBeNull();
  });
});
