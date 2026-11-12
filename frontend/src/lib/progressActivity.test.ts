import { describe, expect, it } from "vitest";

import {
  activityByLevel,
  buildStudyActivity,
  emptyStudyActivity,
  hasStudyActivity,
  paperAverage,
} from "./progressActivity";

const paperTopics = [
  { id: "p1", topic_id: "t1" },
  { id: "p2", topic_id: "t2" },
];
const sets = [
  { id: "s1", topic_id: "t1" },
  { id: "s2", topic_id: "t2" },
];
const cards = [
  { id: "c1", set_id: "s1" },
  { id: "c2", set_id: "s1" },
  { id: "c3", set_id: "s2" },
];
const materials = [
  { id: "n1", topic_id: "t1" },
  { id: "n2", topic_id: "t2" },
];

describe("buildStudyActivity", () => {
  it("joins paper, card and note activity to the right topics", () => {
    const activity = buildStudyActivity({
      paperAttempts: [
        { paper_id: "p1", percentage: 60, score: 3, total_marks: 5 },
        { paper_id: "p2", percentage: 80, score: 4, total_marks: 5 },
      ],
      paperTopics,
      reviewedCards: [{ flashcard_id: "c1" }, { flashcard_id: "c3" }],
      flashcards: cards,
      flashcardSets: sets,
      completedNotes: [{ material_id: "n1" }],
      materials,
    });

    expect(activity.totals).toEqual({ papers: 2, paperAverage: 70, cards: 2, notes: 1 });
    expect(activity.byTopic.get("t1")).toEqual({ papers: 1, paperPctSum: 60, cards: 1, notes: 1 });
    expect(activity.byTopic.get("t2")).toEqual({ papers: 1, paperPctSum: 80, cards: 1, notes: 0 });
  });

  it("de-duplicates card and note rows, but counts every paper sitting", () => {
    const activity = buildStudyActivity({
      paperAttempts: [
        { paper_id: "p1", percentage: 50, score: null, total_marks: null },
        { paper_id: "p1", percentage: 75, score: null, total_marks: null },
      ],
      paperTopics,
      reviewedCards: [
        { flashcard_id: "c1" },
        { flashcard_id: "c1" },
        { flashcard_id: "c3", last_reviewed_at: null },
      ],
      flashcards: cards,
      flashcardSets: sets,
      completedNotes: [{ material_id: "n1" }, { material_id: "n1" }],
      materials,
    });

    expect(activity.totals).toEqual({ papers: 2, paperAverage: 63, cards: 1, notes: 1 });
    expect(activity.byTopic.get("t1")).toEqual({ papers: 2, paperPctSum: 125, cards: 1, notes: 1 });
  });

  it("falls back to score / total and clamps a stored percentage", () => {
    const activity = buildStudyActivity({
      paperAttempts: [
        { paper_id: "p1", percentage: null, score: 3, total_marks: 4 },
        { paper_id: "p2", percentage: 140, score: 0, total_marks: 0 },
      ],
      paperTopics,
      reviewedCards: [],
      flashcards: [],
      flashcardSets: [],
      completedNotes: [],
      materials: [],
    });

    expect(activity.totals.paperAverage).toBe(88);
    expect(activity.byTopic.get("t1")).toEqual({ papers: 1, paperPctSum: 75, cards: 0, notes: 0 });
    expect(activity.byTopic.get("t2")).toEqual({ papers: 1, paperPctSum: 100, cards: 0, notes: 0 });
  });

  it("still counts rows whose topic link is missing", () => {
    const activity = buildStudyActivity({
      paperAttempts: [{ paper_id: "missing", percentage: 90, score: null, total_marks: null }],
      paperTopics,
      reviewedCards: [{ flashcard_id: "missing" }],
      flashcards: cards,
      flashcardSets: sets,
      completedNotes: [{ material_id: "missing" }],
      materials,
    });
    expect(activity.totals).toEqual({ papers: 1, paperAverage: 90, cards: 1, notes: 1 });
    expect(activity.byTopic.size).toBe(0);
  });

  it("returns a stable empty shape", () => {
    expect(emptyStudyActivity()).toEqual({
      totals: { papers: 0, paperAverage: 0, cards: 0, notes: 0 },
      byTopic: new Map(),
    });
  });
});

describe("hasStudyActivity", () => {
  const empty = {
    papers: 0,
    cards: 0,
    notes: 0,
    markedScripts: 0,
    quizAttempts: 0,
    lessonsCompleted: 0,
    savedQuestions: 0,
    questionsToReview: 0,
    practiceAttempts: 0,
  };

  it("is false only when every kind of work is absent", () => {
    expect(hasStudyActivity(empty)).toBe(false);
  });

  it("counts a practice run even when every answer was correct", () => {
    // A correct-only run leaves questionsToReview at 0; this was the case that
    // made the page claim no activity after the student had practised.
    expect(hasStudyActivity({ ...empty, practiceAttempts: 12 })).toBe(true);
  });

  it("counts each independent activity source", () => {
    for (const key of [
      "papers",
      "cards",
      "notes",
      "markedScripts",
      "quizAttempts",
      "lessonsCompleted",
      "savedQuestions",
      "questionsToReview",
    ] as const) {
      expect(hasStudyActivity({ ...empty, [key]: 1 }), key).toBe(true);
    }
  });
});

describe("activityByLevel", () => {
  it("rolls topic figures into subject levels and weighs the paper average by sitting", () => {
    const activity = buildStudyActivity({
      paperAttempts: [
        { paper_id: "p1", percentage: 50, score: null, total_marks: null },
        { paper_id: "p2", percentage: 100, score: null, total_marks: null },
      ],
      paperTopics,
      reviewedCards: [{ flashcard_id: "c1" }, { flashcard_id: "c2" }, { flashcard_id: "c3" }],
      flashcards: cards,
      flashcardSets: sets,
      completedNotes: [{ material_id: "n1" }],
      materials,
    });
    const levels = activityByLevel(activity, new Map([["t1", "L1"], ["t2", "L1"]]));
    expect(levels.get("L1")).toEqual({ papers: 2, paperPctSum: 150, cards: 3, notes: 1 });
    expect(paperAverage(levels.get("L1")!)).toBe(75);
  });

  it("drops activity that has no subject level", () => {
    const activity = buildStudyActivity({
      paperAttempts: [],
      paperTopics: [],
      reviewedCards: [],
      flashcards: [],
      flashcardSets: [],
      completedNotes: [],
      materials: [],
    });
    expect(activityByLevel(activity, new Map()).size).toBe(0);
  });
});
