import { describe, expect, it } from "vitest";
import {
  DEFAULT_THEME,
  THEMES,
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

  it("offers exactly system, light and dark", () => {
    expect([...THEMES]).toEqual(["system", "light", "dark"]);
  });

  it("keeps dark as the brand default", () => {
    expect(DEFAULT_THEME).toBe("dark");
  });

  it("accepts the three stored values and rejects everything else", () => {
    expect(isThemePreference("system")).toBe(true);
    expect(isThemePreference("light")).toBe(true);
    expect(isThemePreference("dark")).toBe(true);
    expect(isThemePreference("DARK")).toBe(false);
    expect(isThemePreference("")).toBe(false);
    expect(isThemePreference(null)).toBe(false);
    expect(isThemePreference(undefined)).toBe(false);
  });
});
