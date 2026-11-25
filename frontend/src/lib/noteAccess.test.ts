// Notes are paid content, with one preview note per subject-level. These
// assertions exist because several surfaces resolve note locks independently; a
// change here that only some of them honour shows up as a note that opens from
// the subject hub and is refused on its own page. The pick must also match
// `public.note_is_free()` in SQL, or the row marked open has no body.
import { describe, expect, it } from "vitest";
import {
  FREE_NOTE_PREVIEW_LIMIT,
  fetchOpenableNoteIdsForLevel,
  isLockedNote,
  newestFirst,
  openableIdsAcrossLevels,
  openableNoteIds,
  previewNoteId,
} from "./noteAccess";

const note = (id: string, created_at: string, material_type = "notes") => ({ id, created_at, material_type });

describe("noteAccess", () => {
  it("previews exactly one note per level", () => {
    expect(FREE_NOTE_PREVIEW_LIMIT).toBe(1);
  });

  it("opens the level's preview note on the free plan", () => {
    const level = [
      note("old", "2026-01-01T00:00:00Z"),
      note("new", "2026-03-01T00:00:00Z"),
    ];
    expect([...openableNoteIds(level, false)]).toEqual(["new"]);
  });

  it("prefers a full note over a newer summary, as the SQL picker does", () => {
    const level = [
      note("note", "2026-01-01T00:00:00Z", "notes"),
      note("summary", "2026-06-01T00:00:00Z", "summary"),
    ];
    expect(previewNoteId(level)).toBe("note");
    expect([...openableNoteIds(level, false)]).toEqual(["note"]);
  });

  it("locks a level with no readable notes", () => {
    expect(openableNoteIds([], false).size).toBe(0);
  });

  it("gives a paid reader everything", () => {
    const level = [note("a", "2026-01-01T00:00:00Z"), note("b", "2026-02-01T00:00:00Z")];
    expect([...openableNoteIds(level, true)].sort()).toEqual(["a", "b"]);
  });

  it("opens one preview in each level of a mixed-level library", () => {
    const library = [
      note("ol-new", "2026-05-01T00:00:00Z"),
      note("ol-old", "2026-01-01T00:00:00Z"),
      note("as-new", "2026-04-01T00:00:00Z"),
      note("as-old", "2026-02-01T00:00:00Z"),
    ].map((n, i) => ({ ...n, subject_level_id: i < 2 ? "ol-bio" : "as-bio" }));

    expect([...openableIdsAcrossLevels(library, false)].sort()).toEqual(["as-new", "ol-new"]);
  });

  it("opens the teacher's whole level and only a preview elsewhere", () => {
    const library = [
      note("ol-new", "2026-05-01T00:00:00Z"),
      note("ol-old", "2026-01-01T00:00:00Z"),
      note("as-new", "2026-04-01T00:00:00Z"),
      note("as-old", "2026-02-01T00:00:00Z"),
    ].map((n, i) => ({ ...n, subject_level_id: i < 2 ? "ol-bio" : "as-bio" }));

    expect([...openableIdsAcrossLevels(library, false, new Set(["ol-bio"]))].sort()).toEqual([
      "as-new",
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

  it("resolves a free level to its preview, and null when unresolved or paid", async () => {
    const load = async () => [
      note("old", "2026-01-01T00:00:00Z"),
      note("new", "2026-02-01T00:00:00Z"),
    ];
    await expect(fetchOpenableNoteIdsForLevel("some-level", false, load)).resolves.toEqual(
      new Set(["new"]),
    );
    await expect(fetchOpenableNoteIdsForLevel(undefined, false, load)).resolves.toBeNull();
    // A paid reader skips the query entirely: null means nothing is locked.
    await expect(fetchOpenableNoteIdsForLevel("some-level", true)).resolves.toBeNull();
  });

  it("fails closed when the level's notes cannot be read", async () => {
    const load = async () => {
      throw new Error("offline");
    };
    await expect(fetchOpenableNoteIdsForLevel("some-level", false, load)).resolves.toEqual(new Set());
  });
});
