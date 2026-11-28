/**
 * The paper filter behind the notes library.
 *
 * Two things are being pinned here, and both were live hazards:
 *
 *  * `past_papers.paper_number` holds 41 distinct strings for four or five
 *    papers — `Paper 1`, `Paper 1 (12)`, `Paper 4 (42)`. Without one
 *    normalisation rule the selector would offer "Paper 4 (42)" as its own
 *    paper, and a student would see the same paper three times.
 *  * A filter must fail *closed*. If the manifest has no topics for a paper, the
 *    answer is "nothing matches", not "show everything" — a silent fail-open tells
 *    a student that all 40 notes are on Paper 3 when none of them are.
 */
import { describe, expect, it } from "vitest";
import {
  ALL_PAPERS,
  comparePapers,
  filterNotesByPaper,
  filterNotesByPaperChoice,
  normalisePaper,
  paperChoiceCounts,
  paperChoicesFor,
  paperCounts,
  paperOptions,
  paperTopicSet,
  papersForNotes,
  papersForNotesAcrossLevels,
  papersForTopic,
  type PaperLevel,
} from "./paperFilter";
import { PAPER_MANIFEST } from "./paperManifest.generated";

describe("normalisePaper", () => {
  it("drops the board's variant code", () => {
    expect(normalisePaper("Paper 1 (12)")).toBe("Paper 1");
    expect(normalisePaper("Paper 2 (22)")).toBe("Paper 2");
    expect(normalisePaper("Paper 4 (42)")).toBe("Paper 4");
    expect(normalisePaper("Paper 6 (62)")).toBe("Paper 6");
    expect(normalisePaper("Paper 3 (32)")).toBe("Paper 3");
  });

  it("drops a code-shaped variant too, not only a bare number", () => {
    // 2,244 archive rows carry the board's full paper code in that bracket.
    expect(normalisePaper("Paper 1 (7357/1)")).toBe("Paper 1");
    expect(normalisePaper("Paper 1H (8461/1H)")).toBe("Paper 1H");
    expect(normalisePaper("Paper 2A (7712/2A)")).toBe("Paper 2A");
    expect(normalisePaper("Unit 1 (WBI11/01)")).toBe("Unit 1");
  });

  it("keeps an option, because Statistics 2 and Mechanics 2 are different papers", () => {
    // OxfordAQA IAL Maths A2 sets two alternative Paper 2s. Collapsing them put 16
    // Mechanics notes under an Option A student's "Paper 2".
    expect(normalisePaper("Paper 2 (Option A)")).toBe("Paper 2 (Option A)");
    expect(normalisePaper("Paper 2 (Option B)")).toBe("Paper 2 (Option B)");
    expect(normalisePaper("paper 2 (option b)")).toBe("Paper 2 (Option B)");
    expect(normalisePaper("Paper 2 (Option A)")).not.toBe(normalisePaper("Paper 2 (Option B)"));
  });

  it("keeps a clean label and fixes casing and spacing", () => {
    expect(normalisePaper("Paper 2")).toBe("Paper 2");
    expect(normalisePaper("  paper   1 ")).toBe("Paper 1");
    expect(normalisePaper("PAPER 3")).toBe("Paper 3");
  });

  it("expands the board's unit shorthand", () => {
    // Physics A2 carries "U6" beside "Unit 4"/"Unit 5" rows for the same course.
    expect(normalisePaper("U6")).toBe("Unit 6");
    expect(normalisePaper("u 4")).toBe("Unit 4");
    expect(normalisePaper("Unit 6")).toBe("Unit 6");
  });

  it("keeps a tiered paper's suffix, because Core and Extension are different papers", () => {
    expect(normalisePaper("Paper 1C")).toBe("Paper 1C");
    expect(normalisePaper("Paper 2E (22)")).toBe("Paper 2E");
  });

  it("preserves a label it does not understand instead of dropping the row", () => {
    expect(normalisePaper("Component 2")).toBe("Component 2");
    expect(normalisePaper("Coursework (moderated)")).toBe("Coursework");
  });

  it("returns an empty string for nothing, so callers can skip it", () => {
    expect(normalisePaper(null)).toBe("");
    expect(normalisePaper("   ")).toBe("");
  });

  it("is idempotent — normalising twice changes nothing", () => {
    for (const raw of ["Paper 1 (12)", "Paper 6 (62)", "Component 2", "Paper 2", "Paper 2 (Option A)"]) {
      expect(normalisePaper(normalisePaper(raw))).toBe(normalisePaper(raw));
    }
  });
});

describe("comparePapers", () => {
  it("orders numerically, not lexically", () => {
    expect(["Paper 10", "Paper 2", "Paper 1"].sort(comparePapers)).toEqual([
      "Paper 1",
      "Paper 2",
      "Paper 10",
    ]);
  });

  it("puts a label it cannot number last", () => {
    expect(["Component 2", "Paper 1"].sort(comparePapers)).toEqual(["Paper 1", "Component 2"]);
  });

  it("keeps an option beside its own paper number", () => {
    expect(["Paper 3", "Paper 2 (Option B)", "Paper 2", "Paper 2 (Option A)"].sort(comparePapers)).toEqual([
      "Paper 2",
      "Paper 2 (Option A)",
      "Paper 2 (Option B)",
      "Paper 3",
    ]);
  });
});

const level = (papers: Record<string, string[]>): PaperLevel => ({
  levelId: "lvl-1",
  subjectSlug: "physics",
  subjectName: "Physics",
  level: "A2",
  papers,
});

const note = (topicId: string, id = `n-${topicId}`) => ({ id, topic_id: topicId, subject_level_id: "lvl-1" });

describe("paperOptions", () => {
  it("lists the level's papers in order", () => {
    expect(paperOptions(level({ "Paper 3": ["t1"], "Paper 1": ["t2"], "Paper 2": ["t3"] }))).toEqual([
      "Paper 1",
      "Paper 2",
      "Paper 3",
    ]);
  });

  it("offers nothing when there is no manifest entry", () => {
    expect(paperOptions(undefined)).toEqual([]);
    expect(paperOptions(null)).toEqual([]);
  });
});

describe("filterNotesByPaper", () => {
  const lv = level({ "Paper 1": ["t1", "t2"], "Paper 2": ["t3"] });
  const notes = [note("t1"), note("t2"), note("t3"), note("t4")];

  it("keeps only the notes whose topic the paper examines", () => {
    expect(filterNotesByPaper(notes, lv, "Paper 2").map((n) => n.id)).toEqual(["n-t3"]);
  });

  it("returns everything when no paper is selected", () => {
    expect(filterNotesByPaper(notes, lv, ALL_PAPERS)).toHaveLength(4);
    expect(filterNotesByPaper(notes, lv, null)).toHaveLength(4);
    expect(filterNotesByPaper(notes, lv, undefined)).toHaveLength(4);
  });

  it("fails closed for a paper it does not know", () => {
    // Not "show all": that would claim every note is on an unlisted paper.
    expect(filterNotesByPaper(notes, lv, "Paper 9")).toEqual([]);
    expect(paperTopicSet(lv, "Paper 9")?.size).toBe(0);
  });

  it("never matches a note with no topic", () => {
    const orphan = { id: "n-orphan", topic_id: null, subject_level_id: "lvl-1" };
    expect(filterNotesByPaper([orphan], lv, "Paper 1")).toEqual([]);
  });

  it("does not mutate the shelf it is given", () => {
    const shelf = [...notes];
    filterNotesByPaper(shelf, lv, "Paper 1");
    expect(shelf).toHaveLength(4);
  });
});

describe("papersForTopic / papersForNotes", () => {
  const lv = level({ "Paper 1": ["t1", "t2"], "Paper 3": ["t1"], "Paper 2": ["t3"] });

  it("names every paper a topic is examined in, in paper order", () => {
    expect(papersForTopic(lv, "t1")).toEqual(["Paper 1", "Paper 3"]);
    expect(papersForTopic(lv, "t3")).toEqual(["Paper 2"]);
  });

  it("returns nothing for a topic no paper examines, and for no topic", () => {
    expect(papersForTopic(lv, "t4")).toEqual([]);
    expect(papersForTopic(lv, null)).toEqual([]);
    expect(papersForTopic(undefined, "t1")).toEqual([]);
  });

  it("labels each note once, and omits notes with no paper", () => {
    const notes = [note("t1", "a"), note("t3", "b"), note("t4", "c")];
    const labels = papersForNotes(notes, lv);
    expect(labels.get("a")).toEqual(["Paper 1", "Paper 3"]);
    expect(labels.get("b")).toEqual(["Paper 2"]);
    expect(labels.has("c")).toBe(false);
  });

  it("agrees with the filter in both directions", () => {
    const notes = [note("t1", "a"), note("t3", "b"), note("t4", "c")];
    for (const paper of paperOptions(lv)) {
      const filtered = filterNotesByPaper(notes, lv, paper).map((n) => n.id);
      const labelled = [...papersForNotes(notes, lv)].filter(([, ps]) => ps.includes(paper)).map(([id]) => id);
      expect(labelled).toEqual(filtered);
    }
  });

  it("labels nothing without a manifest entry", () => {
    expect(papersForNotes([note("t1", "a")], null).size).toBe(0);
  });
});

describe("paperCounts", () => {
  it("counts the shelf per paper, and nothing without a manifest", () => {
    const lv = level({ "Paper 1": ["t1", "t2"], "Paper 2": ["t3"] });
    const notes = [note("t1"), note("t2"), note("t3"), note("t4")];
    expect(paperCounts(notes, lv)).toEqual({ "Paper 1": 2, "Paper 2": 1 });
    expect(paperCounts(notes, undefined)).toEqual({});
  });
});

describe("the generated manifest", () => {
  it("covers every subject+level that has papers, with unique level ids", () => {
    expect(PAPER_MANIFEST.length).toBeGreaterThan(20);
    const ids = new Set(PAPER_MANIFEST.map((entry) => entry.levelId));
    expect(ids.size).toBe(PAPER_MANIFEST.length);
  });

  it("keeps IAL Maths' two Paper 2 options apart", () => {
    // The live case: 12 statements under Option A (S2), 11 under Option B (M2).
    const a2 = PAPER_MANIFEST.find((entry) => entry.subjectSlug === "mathematics-ial" && entry.level === "A2");
    expect(a2).toBeDefined();
    const papers = Object.keys(a2!.papers);
    expect(papers).toContain("Paper 2 (Option A)");
    expect(papers).toContain("Paper 2 (Option B)");
    expect(papers).not.toContain("Paper 2");
    const a = new Set(a2!.papers["Paper 2 (Option A)"]);
    const b = new Set(a2!.papers["Paper 2 (Option B)"]);
    for (const topic of a) expect(b.has(topic)).toBe(false);
  });

  it("holds only normalised labels", () => {
    const unnormalised: string[] = [];
    for (const entry of PAPER_MANIFEST) {
      for (const paper of Object.keys(entry.papers)) {
        if (normalisePaper(paper) !== paper) unnormalised.push(`${entry.subjectSlug}/${entry.level}: ${paper}`);
      }
    }
    expect(unnormalised).toEqual([]);
  });

  it("gives every paper at least one topic, and no duplicate topics inside a paper", () => {
    const problems: string[] = [];
    for (const entry of PAPER_MANIFEST) {
      for (const [paper, topics] of Object.entries(entry.papers)) {
        if (topics.length === 0) problems.push(`${entry.subjectSlug}/${entry.level} ${paper} has no topics`);
        if (new Set(topics).size !== topics.length) problems.push(`${entry.subjectSlug}/${entry.level} ${paper} repeats a topic`);
      }
    }
    expect(problems).toEqual([]);
  });

  it("lists only the papers the specification splits by topic", () => {
    // A real entry, so the shape cannot silently change. Cambridge 9702 has two
    // A2 papers: Paper 4 (Structured) and Paper 5 (Planning, Analysis and
    // Evaluation). Only Paper 4 has `paper_statements`; Paper 5 examines no
    // topic, so it cannot be a note filter (a paper option that matches nothing
    // is worse than no option). The level's archive also holds Edexcel IAL "U6"
    // rows — misfiled papers, not a Cambridge unit — which used to put a "Unit
    // 6" option in front of students.
    const physics = PAPER_MANIFEST.find((entry) => entry.subjectSlug === "physics" && entry.level === "A2");
    expect(physics).toBeDefined();
    expect(paperOptions(physics)).toEqual(["Paper 4"]);
    expect(paperOptions(physics)).not.toContain("U6");
    expect(paperOptions(physics)).not.toContain("Unit 6");
  });

  it("keeps a level the specification never imported, from the archive", () => {
    // English qualifications and chemistry-ial have no `spec_papers` rows at all,
    // so `paper_statements` says nothing about them and the archive is the only
    // statement of their papers. Their labels must still reach the filter.
    const english = PAPER_MANIFEST.find(
      (entry) => entry.subjectSlug === "english-first-language-cambridge" && entry.level === "IGCSE",
    );
    expect(english).toBeDefined();
    expect(paperOptions(english!).length).toBeGreaterThanOrEqual(2);
    expect(paperOptions(english!).every((paper) => /^Paper \d+$/.test(paper))).toBe(true);
  });
});

describe("level-qualified choices", () => {
  const paperLevel = (
    levelId: string,
    subjectName: string,
    levelCode: string,
    papers: Record<string, string[]>,
  ): PaperLevel => ({ levelId, subjectSlug: subjectName.toLowerCase(), subjectName, level: levelCode, papers });

  const mathsIGCSE = paperLevel("lvl-maths-igcse", "Mathematics", "OL", {
    "Paper 1": ["t1"],
    "Paper 2": ["t2"],
  });
  const mathsAS = paperLevel("lvl-maths-as", "Mathematics", "AS", {
    "Paper 1": ["t3"],
    "Paper 4": ["t4"],
  });
  const physicsAS = paperLevel("lvl-physics-as", "Physics", "AS", { "Paper 2": ["p1"] });

  const noteAt = (topicId: string, levelId: string) => ({
    id: `${levelId}-${topicId}`,
    topic_id: topicId,
    subject_level_id: levelId,
  });

  it("names the level in the option, so Paper 1 is never ambiguous", () => {
    const choices = paperChoicesFor([mathsAS]);
    expect(choices.map((choice) => choice.label)).toEqual([
      "Mathematics AS · Paper 1",
      "Mathematics AS · Paper 4",
    ]);
  });

  it("gives two levels' same-named paper distinct values and labels", () => {
    const choices = paperChoicesFor([mathsIGCSE, mathsAS]);
    const paperOnes = choices.filter((choice) => choice.paper === "Paper 1");
    expect(paperOnes).toHaveLength(2);
    expect(new Set(paperOnes.map((choice) => choice.value)).size).toBe(2);
    expect(paperOnes.map((choice) => choice.label).sort()).toEqual([
      "Mathematics AS · Paper 1",
      "Mathematics IGCSE · Paper 1",
    ]);
  });

  it("orders by subject, then level, then paper", () => {
    const labels = paperChoicesFor([physicsAS, mathsAS, mathsIGCSE]).map((choice) => choice.label);
    expect(labels).toEqual([
      "Mathematics IGCSE · Paper 1",
      "Mathematics IGCSE · Paper 2",
      "Mathematics AS · Paper 1",
      "Mathematics AS · Paper 4",
      "Physics AS · Paper 2",
    ]);
  });

  it("filters within the chosen level, even when another level shares the topic id", () => {
    const shelf = [noteAt("t1", "lvl-maths-igcse"), noteAt("t3", "lvl-maths-as"), noteAt("t3", "lvl-maths-igcse")];
    const asPaperOne = paperChoicesFor([mathsIGCSE, mathsAS]).find(
      (choice) => choice.value === "lvl-maths-as::Paper 1",
    );
    expect(filterNotesByPaperChoice(shelf, [mathsIGCSE, mathsAS], asPaperOne).map((n) => n.id)).toEqual([
      "lvl-maths-as-t3",
    ]);
  });

  it("returns the whole shelf for no choice", () => {
    const shelf = [noteAt("t1", "lvl-maths-igcse"), noteAt("t3", "lvl-maths-as")];
    expect(filterNotesByPaperChoice(shelf, [mathsIGCSE, mathsAS], null)).toHaveLength(2);
  });

  it("fails closed when the chosen level is no longer on screen", () => {
    const shelf = [noteAt("t3", "lvl-maths-as")];
    const igcsePaperOne = paperChoicesFor([mathsIGCSE])[0];
    expect(filterNotesByPaperChoice(shelf, [mathsAS], igcsePaperOne)).toEqual([]);
  });

  it("counts each choice against the shelf, per level", () => {
    const shelf = [
      noteAt("t1", "lvl-maths-igcse"),
      noteAt("t2", "lvl-maths-igcse"),
      noteAt("t3", "lvl-maths-as"),
    ];
    expect(paperChoiceCounts(shelf, [mathsIGCSE, mathsAS])).toEqual({
      "lvl-maths-igcse::Paper 1": 1,
      "lvl-maths-igcse::Paper 2": 1,
      "lvl-maths-as::Paper 1": 1,
      "lvl-maths-as::Paper 4": 0,
    });
  });

  it("tags a multi-level shelf from each note's own level, without repeating the level", () => {
    const shelf = [
      { ...noteAt("t1", "lvl-maths-igcse"), id: "a" },
      { ...noteAt("t3", "lvl-maths-as"), id: "b" },
    ];
    const tags = papersForNotesAcrossLevels(shelf, [mathsIGCSE, mathsAS]);
    expect(tags.get("a")).toEqual(["Paper 1"]);
    expect(tags.get("b")).toEqual(["Paper 1"]);
    expect(tags.has("c")).toBe(false);
  });

  it("offers nothing for no levels", () => {
    expect(paperChoicesFor([])).toEqual([]);
  });
});
