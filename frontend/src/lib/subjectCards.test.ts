import { describe, expect, it } from "vitest";
import type { SubjectLevelOption } from "@/hooks/useSubjectLevelOptions";
import { defaultLevel, hasPickedLevel, subjectFamilies } from "./subjectCards";

const option = (
  id: string,
  subjectName: string,
  subjectSlug: string,
  level: string,
  levelLabel: string,
): SubjectLevelOption => ({
  id,
  label: `${subjectName} — ${levelLabel}`,
  subjectName,
  subjectSlug,
  level: level as SubjectLevelOption["level"],
  levelLabel,
});

const MATHS_OL = option("m-ol", "Mathematics", "mathematics", "OL", "IGCSE");
const MATHS_AS = option("m-as", "Mathematics", "mathematics", "AS", "AS Level");
const MATHS_A2 = option("m-a2", "Mathematics", "mathematics", "A2", "A2 Level");
const MATHS_CAM = option(
  "m-cam",
  "Mathematics (Cambridge International A-Level)",
  "mathematics-cambridge",
  "AS",
  "AS Level",
);
const MATHS_AQA = option("m-aqa", "Mathematics (OxfordAQA)", "mathematics-oxfordaqa", "IGCSE", "IGCSE");
const MATHS_IAL_AS = option(
  "m-ial-as",
  "Mathematics (OxfordAQA International A-Level)",
  "mathematics-ial",
  "AS",
  "AS Level",
);
const PHYSICS_OL = option("p-ol", "Physics", "physics", "OL", "IGCSE");
const CS_EDEXCEL = option(
  "cs-edx",
  "Computer Science (Edexcel International A-Level)",
  "computer-science-edexcel",
  "AS",
  "AS Level",
);
const ENGLISH_FL = option(
  "eng-fl",
  "English First Language (Cambridge)",
  "english-first-language-cambridge",
  "IGCSE",
  "IGCSE",
);
const ENGLISH_ESL = option(
  "eng-esl",
  "English as a Second Language (Oxford)",
  "english-as-a-second-language-oxford",
  "IGCSE",
  "IGCSE",
);

describe("subjectFamilies", () => {
  it("puts every Maths qualification on one card, with its levels inside", () => {
    const [maths] = subjectFamilies(
      [MATHS_OL, MATHS_AS, MATHS_A2, MATHS_CAM, MATHS_AQA, MATHS_IAL_AS],
      new Set(),
    );

    expect(maths.family).toBe("mathematics");
    expect(maths.label).toBe("Maths");
    expect(maths.qualifications.map((q) => q.boardLabel)).toEqual([
      "Cambridge",
      "Edexcel",
      "OxfordAQA",
      "OxfordAQA IAL",
    ]);
    expect(maths.qualifications[1].levels.map((l) => l.levelLabel)).toEqual([
      "IGCSE",
      "AS Level",
      "A2 Level",
    ]);
    expect(maths.qualifications[2].levels.map((l) => l.id)).toEqual(["m-aqa"]);
    expect(maths.qualifications[3].levels.map((l) => l.id)).toEqual(["m-ial-as"]);
  });

  it("keeps the same level on different boards as separate choices", () => {
    const [maths] = subjectFamilies([MATHS_OL, MATHS_AQA, MATHS_IAL_AS], new Set());
    const igcseIds = maths.qualifications
      .flatMap((q) => q.levels)
      .filter((level) => level.levelLabel === "IGCSE")
      .map((level) => level.id);

    expect(igcseIds).toEqual(["m-ol", "m-aqa"]);
  });

  it("keeps the new Edexcel Computer Science row separate from Cambridge", () => {
    const [cs] = subjectFamilies(
      [option("cs-cam", "Computer Science", "computer-science", "AS", "AS Level"), CS_EDEXCEL],
      new Set(),
    );

    expect(cs.qualifications.map((q) => q.boardLabel)).toEqual(["Cambridge", "Edexcel"]);
    expect(cs.qualifications[1].levels[0].href).toBe("/study/computer-science-edexcel/as");
  });

  it("collapses both English qualifications into one subject", () => {
    const [english] = subjectFamilies([ENGLISH_FL, ENGLISH_ESL], new Set());

    expect(english.label).toBe("English");
    expect(english.qualifications.map((q) => q.boardLabel)).toEqual(["Cambridge", "OxfordAQA"]);
    expect(english.levels).toHaveLength(2);
  });

  it("lists subjects in reading order, not database order", () => {
    const cards = subjectFamilies([PHYSICS_OL, MATHS_OL, ENGLISH_FL], new Set());

    expect(cards.map((card) => card.label)).toEqual(["Maths", "Physics", "English"]);
  });

  it("builds the canonical lower-case study URL for every board", () => {
    const [maths] = subjectFamilies([MATHS_OL, MATHS_AQA], new Set());
    expect(maths.qualifications[0].levels[0].href).toBe("/study/mathematics/ol");
    expect(maths.qualifications[1].levels[0].href).toBe("/study/mathematics-oxfordaqa/igcse");
  });

  it("marks only the levels the reader actually picked", () => {
    const [maths] = subjectFamilies([MATHS_OL, MATHS_AS, MATHS_AQA], new Set(["m-as", "m-aqa"]));
    const byId = new Map(maths.levels.map((level) => [level.id, level]));

    expect(byId.get("m-ol")?.picked).toBe(false);
    expect(byId.get("m-as")?.picked).toBe(true);
    expect(byId.get("m-aqa")?.picked).toBe(true);
    expect(hasPickedLevel(maths)).toBe(true);
  });

  it("opens on a picked level even when it is not the first row", () => {
    const [maths] = subjectFamilies([MATHS_OL, MATHS_AQA, MATHS_IAL_AS], new Set(["m-ial-as"]));

    expect(defaultLevel(maths).id).toBe("m-ial-as");
    expect(defaultLevel(maths).levelLabel).toBe("AS Level");
  });

  it("falls back to the first level for a subject they do not have", () => {
    const [maths] = subjectFamilies([MATHS_OL, MATHS_AS], new Set());

    expect(defaultLevel(maths).levelLabel).toBe("IGCSE");
    expect(hasPickedLevel(maths)).toBe(false);
  });
});
