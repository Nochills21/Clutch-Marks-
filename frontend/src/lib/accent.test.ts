import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  ACCENTS,
  ACCENT_IDS,
  ACCENT_STORAGE_KEY,
  DEFAULT_ACCENT,
  applyAccent,
  isAccentId,
  readStoredAccent,
  type AccentStorage,
} from "./accent";

function memoryStorage(seed: Record<string, string> = {}): AccentStorage & {
  data: Record<string, string>;
} {
  const data = { ...seed };
  return {
    data,
    getItem(key) {
      return key in data ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = value;
    },
    removeItem(key) {
      delete data[key];
    },
  };
}

describe("accent ids", () => {
  it("offers gold, crimson, emerald, royal and iris, in that order", () => {
    expect([...ACCENT_IDS]).toEqual(["gold", "crimson", "emerald", "royal", "iris"]);
  });

  it("keeps gold as the default", () => {
    expect(DEFAULT_ACCENT).toBe("gold");
  });

  it("gives every accent a label, swatch and blurb", () => {
    expect(ACCENTS.map((accent) => accent.id)).toEqual([...ACCENT_IDS]);
    for (const accent of ACCENTS) {
      expect(accent.label.length).toBeGreaterThan(0);
      expect(accent.swatch).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(accent.blurb.length).toBeGreaterThan(0);
    }
  });

  it("accepts every accent and rejects junk, case variants and retired values", () => {
    for (const id of ACCENT_IDS) expect(isAccentId(id)).toBe(true);
    for (const junk of ["vibrant", "", "Gold", "GOLD", "red", "gold ", " ultraviolet", null, undefined, 42]) {
      expect(isAccentId(junk)).toBe(false);
    }
  });
});

describe("stored accent", () => {
  it("reads back a stored accent", () => {
    expect(readStoredAccent(memoryStorage({ [ACCENT_STORAGE_KEY]: "emerald" }))).toBe("emerald");
  });

  it("retires the old vibrant value to gold rather than throwing", () => {
    expect(readStoredAccent(memoryStorage({ [ACCENT_STORAGE_KEY]: "vibrant" }))).toBe("gold");
  });

  it("defaults to gold with no value, corrupt storage or blocked storage", () => {
    expect(readStoredAccent(memoryStorage())).toBe("gold");
    expect(readStoredAccent(memoryStorage({ [ACCENT_STORAGE_KEY]: "{}" }))).toBe("gold");
    expect(readStoredAccent(null)).toBe("gold");
    const throwing: AccentStorage = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {},
      removeItem: () => {},
    };
    expect(readStoredAccent(throwing)).toBe("gold");
  });

  it("sets data-accent and persists a non-default accent", () => {
    const storage = memoryStorage();
    const attrs: Record<string, string> = {};
    const root = {
      setAttribute(name: string, value: string) {
        attrs[name] = value;
      },
    };
    applyAccent("crimson", root, storage);
    expect(attrs["data-accent"]).toBe("crimson");
    expect(storage.data[ACCENT_STORAGE_KEY]).toBe("crimson");
  });

  it("writes gold to the DOM but clears its storage entry", () => {
    const storage = memoryStorage({ [ACCENT_STORAGE_KEY]: "royal" });
    const attrs: Record<string, string> = {};
    applyAccent("gold", {
      setAttribute(name: string, value: string) {
        attrs[name] = value;
      },
    }, storage);
    expect(attrs["data-accent"]).toBe("gold");
    expect(storage.data[ACCENT_STORAGE_KEY]).toBeUndefined();
  });

  it("does not throw when storage refuses the write", () => {
    const refusing: AccentStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
      removeItem: () => {},
    };
    expect(() => applyAccent("emerald", { setAttribute: () => {} }, refusing)).not.toThrow();
  });
});

describe("accent wiring", () => {
  const here = path.dirname(fileURLToPath(import.meta.url));

  // The boot script is a classic script that runs before the bundle and cannot
  // import this module. If the key or a value changes here, every returning
  // learner silently resets to gold — so pin the two files together.
  it("keeps the pre-paint boot script on the same key and accents", () => {
    const boot = readFileSync(path.resolve(here, "../../../public/theme-boot.js"), "utf8");
    expect(boot).toContain(ACCENT_STORAGE_KEY);
    for (const id of ACCENT_IDS) expect(boot).toContain(`"${id}"`);
  });

  // A missing palette is invisible in TypeScript: the picker would set the
  // attribute and nothing would change. Fail the test instead.
  it("has a palette for every accent in the live stylesheet", () => {
    const css = readFileSync(path.resolve(here, "../../../src/accents.css"), "utf8");
    for (const id of ACCENT_IDS) expect(css).toContain(`[data-accent="${id}"]`);
  });

  // Tailwind's build flattens layers, so this is the whole cascade guarantee:
  // if the accent import moves above index.css, :root and the skins (equal or
  // higher specificity, later in the file) silently win again.
  it("imports the accent palettes after the main stylesheet", () => {
    const main = readFileSync(path.resolve(here, "../../../src/main.tsx"), "utf8");
    const base = main.indexOf('import "./index.css"');
    const accents = main.indexOf('import "./accents.css"');
    expect(base).toBeGreaterThan(-1);
    expect(accents).toBeGreaterThan(base);
  });
});
