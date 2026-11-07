import { describe, expect, it } from "vitest";
import {
  DEFAULT_SKIN,
  SKIN_STORAGE_KEY,
  applySkin,
  isSkin,
  readStoredSkin,
  skinFromElement,
  writeStoredSkin,
  type SkinStorage,
} from "./skin";

function fakeStorage(seed: Record<string, string> = {}, throwOnRead = false): SkinStorage & {
  data: Record<string, string>;
} {
  const data = { ...seed };
  return {
    data,
    getItem(key) {
      if (throwOnRead) throw new Error("SecurityError");
      return key in data ? data[key] : null;
    },
    setItem(key, value) {
      data[key] = value;
    },
  };
}

describe("skin", () => {
  // The boot script has this literal in it and cannot import this module. If the
  // key changes here without changing public/theme-boot.js, every existing
  // student silently resets to classic — so the string is pinned.
  it("pins the storage key the boot script also reads", () => {
    expect(SKIN_STORAGE_KEY).toBe("cm.skin");
  });

  it("defaults to classic so the shipped brand is what a stranger sees", () => {
    expect(DEFAULT_SKIN).toBe("classic");
    expect(readStoredSkin(fakeStorage())).toBe("classic");
  });

  it("accepts both known skins and rejects everything else", () => {
    expect(isSkin("classic")).toBe(true);
    expect(isSkin("studio")).toBe(true);
    expect(isSkin("STUDIO")).toBe(false);
    expect(isSkin("")).toBe(false);
    expect(isSkin(null)).toBe(false);
    expect(isSkin(undefined)).toBe(false);
  });

  it("reads a stored skin", () => {
    expect(readStoredSkin(fakeStorage({ "cm.skin": "studio" }))).toBe("studio");
  });

  it("falls back to classic on a corrupt value rather than throwing", () => {
    expect(readStoredSkin(fakeStorage({ "cm.skin": "neon" }))).toBe("classic");
    expect(readStoredSkin(fakeStorage({ "cm.skin": "{}" }))).toBe("classic");
  });

  it("survives storage that throws on read (private mode)", () => {
    expect(readStoredSkin(fakeStorage({}, true))).toBe("classic");
    expect(readStoredSkin(null)).toBe("classic");
  });

  it("writes only a valid skin", () => {
    const storage = fakeStorage();
    writeStoredSkin("studio", storage);
    expect(storage.data["cm.skin"]).toBe("studio");
    writeStoredSkin("bogus" as never, storage);
    expect(storage.data["cm.skin"]).toBe("studio");
  });

  it("does not throw when the write is refused", () => {
    const refusing: SkinStorage = {
      getItem: () => null,
      setItem: () => {
        throw new Error("QuotaExceededError");
      },
    };
    expect(() => writeStoredSkin("studio", refusing)).not.toThrow();
  });

  it("applies the skin as a data attribute, not a class", () => {
    const attrs: Record<string, string> = {};
    const root = {
      setAttribute(name: string, value: string) {
        attrs[name] = value;
      },
    };
    applySkin("studio", root);
    expect(attrs["data-skin"]).toBe("studio");
    // A class would collide with next-themes, which owns `class`.
    expect(Object.keys(attrs)).toEqual(["data-skin"]);
  });

  it("resolves the skin from the nearest scoped element", () => {
    // The appearance preview cards render a second skin inside the page, which is
    // only correct if the chart palette resolves from the container, not <html>.
    const studio = { getAttribute: () => "studio" };
    const element = { closest: () => studio } as unknown as Element;
    expect(skinFromElement(element)).toBe("studio");
    expect(skinFromElement(null)).toBe("classic");
  });
});
