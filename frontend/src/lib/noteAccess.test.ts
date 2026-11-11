// Notes are paid content. These assertions exist because several surfaces
// resolve note locks independently; a change here that only some of them honour
// shows up as a note that opens from the subject hub and is refused on its own
// page.
import { describe, expect, it } from "vitest";
import {
  FREE_NOTE_PREVIEW_LIMIT,
  fetchOpenableNoteIdsForLevel,
  isLockedNote,
  newestFirst,
  openableIdsAcrossLevels,
  openableNoteIds,
} from "./noteAccess";

const note = (id: string, created_at: string, material_type = "notes") => ({ id, created_at, material_type });

describe("noteAccess", () => {
  it("has no free note preview", () => {
    expect(FREE_NOTE_PREVIEW_LIMIT).toBe(0);
  });

  it("locks every note on the free plan", () => {
    const level = [
      note("old", "2026-01-01T00:00:00Z"),
      note("new", "2026-03-01T00:00:00Z"),
    ];
    expect(openableNoteIds(level, false).size).toBe(0);
  });

  it("gives a paid reader everything", () => {
    const level = [note("a", "2026-01-01T00:00:00Z"), note("b", "2026-02-01T00:00:00Z")];
    expect([...openableNoteIds(level, true)].sort()).toEqual(["a", "b"]);
  });

  it("locks a mixed-level library for free readers", () => {
    const library = [
      note("ol", "2026-05-01T00:00:00Z"),
      note("as", "2026-04-01T00:00:00Z"),
    ].map((n, i) => ({ ...n, subject_level_id: i === 0 ? "ol-bio" : "as-bio" }));

    expect(openableIdsAcrossLevels(library, false).size).toBe(0);
  });

  it("opens only the teacher's level, not the whole library", () => {
    const library = [
      note("ol-new", "2026-05-01T00:00:00Z"),
      note("ol-old", "2026-01-01T00:00:00Z"),
      note("as-new", "2026-04-01T00:00:00Z"),
      note("as-old", "2026-02-01T00:00:00Z"),
    ].map((n, i) => ({ ...n, subject_level_id: i < 2 ? "ol-bio" : "as-bio" }));

    expect([...openableIdsAcrossLevels(library, false, new Set(["ol-bio"]))].sort()).toEqual([
      "ol-new",
      "ol-old",
    ]);
  });

  it("orders notes for display, notes before summaries and newest first", () => {
    const notes = [
      note("summary", "2026-06-01T00:00:00Z", "summary"),
      note("notes", "2026-01-01T00:00:00Z"),
    ];
    expect(newestFirst(notes).map((n) => n.id)).toEqual(["notes", "summary"]);

    const tied = [note("b", "2026-01-01T00:00:00Z"), note("a", "2026-01-01T00:00:00Z")];
    expect(newestFirst(tied).map((n) => n.id)).toEqual(["a", "b"]);
  });

  it("locks nothing until the answer is known", () => {
    expect(isLockedNote("anything", null)).toBe(false);
    expect(isLockedNote("locked", new Set())).toBe(true);
    expect(isLockedNote("open", new Set(["open"]))).toBe(false);
  });

  it("returns an empty set for a known free level and null when unresolved", async () => {
    await expect(fetchOpenableNoteIdsForLevel("some-level", false)).resolves.toEqual(new Set());
    await expect(fetchOpenableNoteIdsForLevel(undefined, false)).resolves.toBeNull();
    // A paid reader skips the query entirely: null means nothing is locked.
    await expect(fetchOpenableNoteIdsForLevel("some-level", true)).resolves.toBeNull();
  });
});
