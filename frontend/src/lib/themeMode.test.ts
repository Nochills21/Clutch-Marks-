import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import { MODES, nextMode } from "./themeMode";

describe("theme modes", () => {
  it("offers exactly the three modes the toggle cycles", () => {
    expect(MODES.map((mode) => mode.id)).toEqual(["light", "dark", "vibrant"]);
  });

  it("cycles light → dark → vibrant → light", () => {
    expect(nextMode("light")).toBe("dark");
    expect(nextMode("dark")).toBe("vibrant");
    expect(nextMode("vibrant")).toBe("light");
  });

  it("starts an unknown or unset value at light", () => {
    expect(nextMode(undefined)).toBe("light");
    expect(nextMode("system")).toBe("light");
    expect(nextMode("sepia")).toBe("light");
  });

  // The boot script cannot import this module (it is a classic script that runs
  // before the bundle) and next-themes' class is only applied after hydration.
  // If a mode is added here but not there, that mode flashes the previous theme
  // on every load — so the two lists are pinned together.
  it("keeps the pre-paint boot script on the same modes", () => {
    const here = path.dirname(fileURLToPath(import.meta.url));
    const boot = readFileSync(path.resolve(here, "../../../public/theme-boot.js"), "utf8");
    for (const mode of MODES) expect(boot).toContain(`"${mode.id}"`);
  });
});
