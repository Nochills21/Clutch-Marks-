import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { describe, expect, it } from "vitest";
import {
  DEFAULT_UI,
  UI_INFO,
  UI_STORAGE_KEY,
  UI_VERSIONS,
  applyUI,
  isUIVersion,
  readStoredUI,
  writeStoredUI,
  type UIStorage,
} from "./uiVersion";

function memoryStorage(seed: Record<string, string> = {}): UIStorage & {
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
  };
}

describe("interface version", () => {
  // The boot script carries the literal and cannot import this module. If the
  // key moves here without moving there, every saved choice is silently lost.
  it("pins the key and query the pre-paint boot script also reads", () => {
    expect(UI_STORAGE_KEY).toBe("clutch-marks-ui");
    const here = path.dirname(fileURLToPath(import.meta.url));
    const boot = readFileSync(path.resolve(here, "../../../public/theme-boot.js"), "utf8");
    expect(boot).toContain(UI_STORAGE_KEY);
    expect(boot).toContain('setAttribute("data-ui"');
    expect(boot).toContain('get("ui")');
  });

  it("keeps Exam Desk as the default", () => {
    expect(DEFAULT_UI).toBe("exam");
    expect(readStoredUI(memoryStorage(), "")).toBe("exam");
  });

  it("offers both versions, each with real copy", () => {
    expect([...UI_VERSIONS]).toEqual(["classic", "exam"]);
    for (const id of UI_VERSIONS) {
      expect(UI_INFO[id].name.length).toBeGreaterThan(0);
      expect(UI_INFO[id].blurb.length).toBeGreaterThan(0);
    }
  });

  it("accepts only the two known versions", () => {
    expect(isUIVersion("exam")).toBe(true);
    expect(isUIVersion("classic")).toBe(true);
    for (const junk of ["EXAM", "old", "", " exam", null, undefined, 42]) {
      expect(isUIVersion(junk)).toBe(false);
    }
  });

  it("reads a stored version when no query asks otherwise", () => {
    expect(readStoredUI(memoryStorage({ [UI_STORAGE_KEY]: "classic" }), "")).toBe("classic");
  });

  it("lets ?ui= override the stored choice without writing it", () => {
    const storage = memoryStorage({ [UI_STORAGE_KEY]: "exam" });
    expect(readStoredUI(storage, "?ui=classic")).toBe("classic");
    expect(storage.data[UI_STORAGE_KEY]).toBe("exam");
  });

  it("ignores an unknown query value and falls back to the stored choice", () => {
    expect(readStoredUI(memoryStorage({ [UI_STORAGE_KEY]: "classic" }), "?ui=neon")).toBe("classic");
  });

  it("survives corrupt, absent and blocked storage", () => {
    expect(readStoredUI(memoryStorage({ [UI_STORAGE_KEY]: "{}" }), "")).toBe("exam");
    expect(readStoredUI(null, "")).toBe("exam");
    const throwing: UIStorage = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {},
    };
    expect(readStoredUI(throwing, "")).toBe("exam");
  });

  it("writes only a valid version and ignores a refused write", () => {
    const storage = memoryStorage();
    writeStoredUI("classic", storage);
    expect(storage.data[UI_STORAGE_KEY]).toBe("classic");
    writeStoredUI("bogus" as never, storage);
    expect(storage.data[UI_STORAGE_KEY]).toBe("classic");
    const refusing: UIStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(() => writeStoredUI("exam", refusing)).not.toThrow();
  });

  it("applies the version as data-ui, not a class", () => {
    const attrs: Record<string, string> = {};
    applyUI("classic", {
      setAttribute(name, value) {
        attrs[name] = value;
      },
    });
    expect(attrs).toEqual({ "data-ui": "classic" });
  });
});
