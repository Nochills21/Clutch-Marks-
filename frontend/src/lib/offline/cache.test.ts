import { describe, expect, it } from "vitest";
import {
  MAX_CACHE_BYTES,
  contentKey,
  isFresh,
  planPrune,
  shouldCacheBody,
  type CachedEntry,
} from "@/lib/offline/cache";

const DAY = 24 * 60 * 60 * 1000;

function entry(id: string, savedAt: number, bytes = 100): CachedEntry {
  return {
    key: contentKey("note", id),
    kind: "note",
    id,
    userId: "u1",
    scope: "paid",
    body: "x".repeat(bytes),
    savedAt,
    bytes,
  };
}

describe("offline cache rules", () => {
  it("never treats a refused body as cacheable", () => {
    // A locked note comes back as no row, and the refusal must not be stored.
    expect(shouldCacheBody(null)).toBe(false);
    expect(shouldCacheBody(undefined)).toBe(false);
    expect(shouldCacheBody("")).toBe(false);
    expect(shouldCacheBody("   ")).toBe(false);
    expect(shouldCacheBody("<p>real</p>")).toBe(true);
  });

  it("keys an entry by kind and id, so a note and a lesson cannot collide", () => {
    expect(contentKey("note", "abc")).not.toBe(contentKey("lesson", "abc"));
  });

  it("expires an entry after 60 days", () => {
    const now = Date.now();
    expect(isFresh(now, now)).toBe(true);
    expect(isFresh(now - 59 * DAY, now)).toBe(true);
    expect(isFresh(now - 61 * DAY, now)).toBe(false);
  });

  it("evicts stale entries first, then the oldest until it fits", () => {
    const now = Date.now();
    const entries = [
      entry("stale", now - 90 * DAY, 10),
      entry("old", now - 5 * DAY, 10),
      entry("newest", now - 1 * DAY, 10),
    ];
    const pruned = planPrune(entries, MAX_CACHE_BYTES);
    expect(pruned).toEqual([contentKey("note", "stale")]);
  });

  it("keeps the newest entries when the budget is tight", () => {
    const now = Date.now();
    const entries = [entry("old", now - 3 * DAY), entry("mid", now - 2 * DAY), entry("new", now - DAY)];
    const pruned = planPrune(entries, 200);
    expect(pruned).toEqual([contentKey("note", "old")]);
  });

  it("evicts nothing when everything fits", () => {
    expect(planPrune([entry("a", Date.now())], MAX_CACHE_BYTES)).toEqual([]);
    expect(planPrune([], MAX_CACHE_BYTES)).toEqual([]);
  });
});
