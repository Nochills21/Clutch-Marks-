import { readFileSync } from "fs";
import { beforeEach, describe, expect, it } from "vitest";
import {
  APP_VERSION,
  CHANGELOG,
  CHANGELOG_DISABLED_KEY,
  CHANGELOG_SEEN_KEY,
  currentChangelog,
  isChangelogDisabled,
  markChangelogSeen,
  setChangelogEnabled,
  shouldShowChangelog,
} from "./changelog";

/** The three Storage methods the gate uses; a Map is enough. */
class MemoryStorage implements Pick<Storage, "getItem" | "setItem" | "removeItem"> {
  private readonly values = new Map<string, string>();

  getItem(key: string): string | null {
    return this.values.get(key) ?? null;
  }

  setItem(key: string, value: string): void {
    this.values.set(key, value);
  }

  removeItem(key: string): void {
    this.values.delete(key);
  }
}

const packageVersion = () =>
  (JSON.parse(readFileSync("package.json", "utf8")) as { version: string }).version;

describe("the release list", () => {
  it("belongs to the version in package.json", () => {
    // This is the release discipline: bump the package version and add its
    // entry at the top in the same change, or this test fails.
    expect(APP_VERSION).toBe(packageVersion());
    expect(currentChangelog()?.version).toBe(APP_VERSION);
  });

  it("has one well-formed entry per version", () => {
    expect(CHANGELOG.length).toBeGreaterThan(0);
    const versions = CHANGELOG.map((entry) => entry.version);
    expect(new Set(versions).size).toBe(versions.length);

    for (const entry of CHANGELOG) {
      expect(entry.version).toMatch(/^\d+\.\d+\.\d+$/);
      expect(entry.title.trim().length).toBeGreaterThan(3);
      expect(entry.changes.length).toBeGreaterThan(0);
      for (const change of entry.changes) {
        expect(change.trim().length).toBeGreaterThan(10);
      }
    }
  });
});

describe("the one-time gate", () => {
  let storage: MemoryStorage;

  beforeEach(() => {
    storage = new MemoryStorage();
  });

  it("shows the current release once", () => {
    const entry = currentChangelog();
    expect(entry).not.toBeNull();
    if (!entry) return;

    expect(shouldShowChangelog(entry, storage)).toBe(true);
    markChangelogSeen(entry.version, storage);
    expect(storage.getItem(CHANGELOG_SEEN_KEY)).toBe(entry.version);
    expect(shouldShowChangelog(entry, storage)).toBe(false);
  });

  it("treats a later version as unseen", () => {
    const entry = currentChangelog();
    if (!entry) return;

    markChangelogSeen(entry.version, storage);
    expect(shouldShowChangelog({ ...entry, version: "9.9.9" }, storage)).toBe(true);
  });

  it("honours the Settings switch", () => {
    const entry = currentChangelog();
    setChangelogEnabled(false, storage);
    expect(isChangelogDisabled(storage)).toBe(true);
    expect(shouldShowChangelog(entry, storage)).toBe(false);

    setChangelogEnabled(true, storage);
    expect(isChangelogDisabled(storage)).toBe(false);
    expect(storage.getItem(CHANGELOG_DISABLED_KEY)).toBeNull();
    expect(shouldShowChangelog(entry, storage)).toBe(true);
  });

  it("fails closed when storage is unavailable", () => {
    // No storage means the device cannot remember showing it, so showing it
    // every reload would be the wrong answer.
    expect(shouldShowChangelog(currentChangelog(), null)).toBe(false);
    expect(isChangelogDisabled(null)).toBe(false);
    expect(() => markChangelogSeen(APP_VERSION, null)).not.toThrow();
    expect(() => setChangelogEnabled(false, null)).not.toThrow();
  });
});
