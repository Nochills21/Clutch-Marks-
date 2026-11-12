// Which OxfordAQA International A-level paper examines a topic.
//
// A past-paper row belongs to one paper (its `paper_number`), and each paper
// examines one specification unit — not the whole level. The per-topic page
// used to infer the paper from whichever rows happened to be filed under the
// topic, so a topic could list papers that do not examine it. These maps are
// the qualification structures, read from the specifications:
//
//   Biology 9610 — Unit 1 (3.1) → AS Paper 1; Unit 2 (3.2) → AS Paper 2;
//     Unit 3 (3.3) → A-level Paper 1; Unit 4 (3.4) → A-level Paper 2.
//     Paper 3 is synoptic (any content), so it is not the paper "for" a topic
//     and is deliberately absent here.
//   Chemistry 9620 — 3.1 and 3.2 are the inorganic/physical papers; 3.3 is the
//     organic paper. AS Paper 1 covers 3.1–3.2, AS Paper 2 covers 3.3, and the
//     A-level papers split the same way. Paper 3 is synoptic and is absent here.
//   Mathematics 9660 — P1 → AS Paper 1; PSM1 → AS Paper 2; P2 → A-level
//     Paper 1; S2 → A-level Paper 2 (Option A); M2 → Paper 2 (Option B).
//   Physics 9630 — AS Paper 1 is mechanics, materials and atoms, AS Paper 2 is
//     electricity, waves and particles, A-level Paper 1 is fields and their
//     consequences, A-level Paper 2 is energy and energy resources. The stored
//     topic set is coarser than the current 3.1–3.14 sections, so the physics
//     topics are mapped by content: medical imaging (X-rays, ultrasound) and
//     quantum phenomena sit with waves and particles, not with mechanics.
//
// Topics are addressed by their persisted slug, which is the specification
// section ("3-1-4", "4-1-3"). Biology and Mathematics map a whole section, so
// only its first two parts are used; Physics needs a per-topic map because its
// sections straddle the paper boundary.

export interface IalPaperUnit {
  /** The exact value stored in `past_papers.paper_number`. */
  paperNumber: string;
  /** Human label for the topic-page line ("Paper 2 (Option A)"). */
  label: string;
}

const paper = (n: number): IalPaperUnit => ({ paperNumber: `Paper ${n}`, label: `Paper ${n}` });

const PAPER_1 = paper(1);
const PAPER_2 = paper(2);
const PAPER_2_OPTION_A: IalPaperUnit = {
  paperNumber: "Paper 2 (Option A)",
  label: "Paper 2 (Option A)",
};
const PAPER_2_OPTION_B: IalPaperUnit = {
  paperNumber: "Paper 2 (Option B)",
  label: "Paper 2 (Option B)",
};

/** Section prefix of a section-numbered topic slug: "3-1-10" → "3-1". */
function sectionPrefix(topicSlug: string): string {
  return topicSlug.split("-").slice(0, 2).join("-");
}

type LevelUnits = Record<string, IalPaperUnit>;

const UNITS: Record<string, Record<string, LevelUnits>> = {
  "biology-ial": {
    AS: { "3-1": PAPER_1, "3-2": PAPER_2 },
    A2: { "3-3": PAPER_1, "3-4": PAPER_2 },
  },
  "chemistry-ial": {
    AS: { "3-1": PAPER_1, "3-2": PAPER_1, "3-3": PAPER_2 },
    A2: { "3-1": PAPER_1, "3-2": PAPER_1, "3-3": PAPER_2 },
  },
  "mathematics-ial": {
    AS: { "3-1": PAPER_1, "3-2": PAPER_2 },
    A2: { "3-3": PAPER_1, "3-4": PAPER_2_OPTION_A, "3-5": PAPER_2_OPTION_B },
  },
  "physics-ial": {
    AS: {
      "4-1-1": PAPER_1, // Kinematics
      "4-1-2": PAPER_1, // Work, energy and power
      "4-1-3": PAPER_1, // Materials
      "4-1-4": PAPER_2, // Medical physics — X-rays and imaging
      "4-2-1": PAPER_2, // Electric circuits
      "4-2-2": PAPER_2, // Practical electric circuits
      "4-3-1": PAPER_1, // Materials
      "4-3-2": PAPER_2, // Medical physics — X-rays, ultrasound and imaging
      "4-4-1": PAPER_2, // Waves
      "4-4-2": PAPER_2, // Quantum phenomena
    },
    A2: {
      "5-1-1": PAPER_1, // Motion in a circle
      "5-1-2": PAPER_1, // Simple harmonic motion
      "5-2-1": PAPER_1, // Electric fields
      "5-2-2": PAPER_1, // Magnetic fields
      "5-3-1": PAPER_2, // Nuclear physics
      "5-3-2": PAPER_2, // Particle physics
      "5-4-1": PAPER_2, // Nuclear energy
    },
  },
};

/**
 * The paper that examines `topicSlug`, or null when the qualification has no
 * unit map (every other subject, including the Cambridge and Edexcel IALs,
 * whose papers already group correctly through their own titles).
 */
export function ialPaperUnitForTopic(
  subjectSlug: string | null | undefined,
  level: string | null | undefined,
  topicSlug: string | null | undefined,
): IalPaperUnit | null {
  if (!subjectSlug || !level || !topicSlug) return null;
  const byLevel = UNITS[subjectSlug.toLowerCase()];
  const units = byLevel?.[String(level).toUpperCase()];
  if (!units) return null;
  return units[topicSlug] ?? units[sectionPrefix(topicSlug)] ?? null;
}
