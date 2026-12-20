import { describe, expect, it } from "vitest";
import {
  compareReadingOrder,
  noteTier,
  orderNotesForReading,
  orderTopicNotes,
  type ReadingNote,
} from "./noteOrder";

const note = (title: string, material_type: string | null = "notes"): ReadingNote => ({
  title,
  material_type,
});

describe("noteTier", () => {
  it("reads a summary before a note before exam technique", () => {
    expect(noteTier(note("x", "summary"))).toBe(0);
    expect(noteTier(note("x", "notes"))).toBe(1);
    expect(noteTier(note("x", "exam-technique"))).toBe(2);
  });

  it("sends an unknown or missing type last", () => {
    expect(noteTier(note("x", "file"))).toBe(3);
    expect(noteTier(note("x", null))).toBe(3);
  });

  it("is case-insensitive", () => {
    expect(noteTier(note("x", "Summary"))).toBe(0);
  });
});

describe("compareReadingOrder", () => {
  it("orders by tier before title", () => {
    expect(compareReadingOrder(note("A note", "notes"), note("Z summary", "summary"))).toBeGreaterThan(0);
  });

  it("keeps numbered titles in numeric order inside a tier", () => {
    const sorted = orderNotesForReading([
      note("Paper 10: Sorting"),
      note("Paper 2: Arrays"),
      note("Paper 1: Basics"),
    ]).map((n) => n.title);
    expect(sorted).toEqual(["Paper 1: Basics", "Paper 2: Arrays", "Paper 10: Sorting"]);
  });

  it("does not mutate the caller's array", () => {
    const input = [note("b"), note("a")];
    orderNotesForReading(input);
    expect(input.map((n) => n.title)).toEqual(["b", "a"]);
  });

  it("is a total order, so the same rows always render the same way", () => {
    const notes = [note("Hard", "exam-technique"), note("Intro", "summary"), note("Body")];
    expect(orderNotesForReading(notes).map((n) => n.title)).toEqual(["Intro", "Body", "Hard"]);
    expect(orderNotesForReading([...notes].reverse()).map((n) => n.title)).toEqual(["Intro", "Body", "Hard"]);
  });
});

describe("orderTopicNotes", () => {
  const rank = new Map([
    ["t1", 1],
    ["t2", 2],
  ]);

  it("follows the topic order of the specification", () => {
    const rows = [
      { title: "Body", material_type: "notes", topic_id: "t2" },
      { title: "Intro", material_type: "summary", topic_id: "t1" },
      { title: "Detail", material_type: "notes", topic_id: "t1" },
    ];
    expect(orderTopicNotes(rows, rank).map((r) => r.title)).toEqual(["Intro", "Detail", "Body"]);
  });

  it("puts notes with no ranked topic last instead of dropping them", () => {
    const rows = [
      { title: "Orphan", material_type: "summary", topic_id: "gone" },
      { title: "Intro", material_type: "summary", topic_id: "t1" },
      { title: "Nowhere", material_type: "summary", topic_id: null },
    ];
    // Both unranked rows sort last; between themselves the title settles it, so
    // the list does not depend on the order Postgres returned them in.
    expect(orderTopicNotes(rows, rank).map((r) => r.title)).toEqual(["Intro", "Nowhere", "Orphan"]);
  });
});

describe("subtopic notes", () => {
  it("splits a leading syllabus reference from the title", async () => {
    const { splitSpecRef } = await import("./noteOrder");
    expect(splitSpecRef("1.2 SI units (9702, rebuilt)")).toEqual({ ref: "1.2", rest: "SI units (9702, rebuilt)" });
    expect(splitSpecRef("Quadratics")).toBeNull();
    expect(splitSpecRef("2024 paper")).toBeNull();
  });

  it("orders subtopic notes by reference, with 1.10 after 1.9", async () => {
    const { orderNotesForReading } = await import("./noteOrder");
    const titles = ["1.10 Ten", "1.2 Two", "1.9 Nine", "1.1 One"].map((title) => ({ title, material_type: "notes" }));
    expect(orderNotesForReading(titles).map((n) => n.title)).toEqual(["1.1 One", "1.2 Two", "1.9 Nine", "1.10 Ten"]);
  });
});
