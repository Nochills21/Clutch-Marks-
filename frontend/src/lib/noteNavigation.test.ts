import { describe, it, expect } from "vitest";
import { nextNote, orderLevelNotes } from "./noteNavigation";

const notes = [
  { id: "c", title: "Chapter 3" },
  { id: "b", title: "Chapter 2" },
  { id: "a", title: "Chapter 1" },
];

describe("nextNote", () => {
  it("returns the following note in the order the topic page shows", () => {
    expect(nextNote(notes, "c")?.id).toBe("b");
    expect(nextNote(notes, "b")?.id).toBe("a");
  });

  it("returns null at the end of the topic", () => {
    expect(nextNote(notes, "a")).toBeNull();
  });

  it("returns null when the current note is not in the list", () => {
    // A failed sibling query must not look like "start from the top".
    expect(nextNote(notes, "missing")).toBeNull();
    expect(nextNote([], "a")).toBeNull();
  });

  it("has no next note when the list holds only one", () => {
    expect(nextNote([{ id: "only", title: "Only note" }], "only")).toBeNull();
  });
});

describe("orderLevelNotes", () => {
  const notes = [
    { id: "b1", title: "B1", topic_id: "b", topics: { sort_order: 2 } },
    { id: "a1", title: "A1", topic_id: "a", topics: { sort_order: 1 } },
    { id: "a2", title: "A2", topic_id: "a", topics: { sort_order: 1 } },
    { id: "c1", title: "C1", topic_id: "c", topics: null },
  ];

  it("groups notes by topic order and keeps their order inside a topic", () => {
    expect(orderLevelNotes(notes).map((n) => n.id)).toEqual(["a1", "a2", "b1", "c1"]);
  });

  it("puts a note with no embedded topic last rather than first", () => {
    // `?? 0` would have put c1 ahead of the first topic — a missing embed must
    // not silently reorder the reader.
    expect(orderLevelNotes(notes).at(-1)?.id).toBe("c1");
  });

  it("reads a topic in the same order as the topic page", () => {
    const rows = [
      { id: "t", title: "Z exam technique", material_type: "exam-technique", topic_id: "a", topics: { sort_order: 1 } },
      { id: "n", title: "Body", material_type: "notes", topic_id: "a", topics: { sort_order: 1 } },
      { id: "s", title: "Summary", material_type: "summary", topic_id: "a", topics: { sort_order: 1 } },
      { id: "b", title: "Other topic", material_type: "notes", topic_id: "b", topics: { sort_order: 2 } },
    ];
    expect(orderLevelNotes(rows).map((n) => n.id)).toEqual(["s", "n", "t", "b"]);
  });

  it("does not mutate the array it was given", () => {
    const input = [...notes];
    orderLevelNotes(input);
    expect(input.map((n) => n.id)).toEqual(notes.map((n) => n.id));
  });
});
