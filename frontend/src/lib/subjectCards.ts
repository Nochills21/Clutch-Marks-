// The subject catalogue and picker, grouped by subject and board.
//
// A qualification row (`mathematics`, `mathematics-oxfordaqa`,
// `mathematics-ial`) is not a separate thing to choose: a student studies a
// subject and a level. The board is a property of that cell, not of the subject
// row — `biology` and `chemistry` carry Cambridge IGCSE topics beside Edexcel
// A-level topics, and labelling the whole row either way was wrong for half its
// levels. `subject_levels.board` is the source; the slug fallback below only
// keeps a row seeded before that column existed renderable.
//
// The three rows a card shows are Cambridge, Edexcel and OxfordAQA. OxfordAQA's
// International GCSE and International A-level arrive as two subject slugs
// (`-oxfordaqa` and `-ial`); they are one board, so one row, with the levels
// inside it.
import type { SubjectLevelOption } from "@/hooks/useSubjectLevelOptions";
import { LEVELS } from "./levels";

export interface SubjectLevelChoice {
  /** subject_levels.id — what a student's picks store. */
  id: string;
  level: string;
  levelLabel: string;
  /** subjects.slug for this level, used to build the study link. */
  subjectSlug: string;
  /** Canonical, lower-case study URL for this level. */
  href: string;
  /** Whether this level is already one of the reader's subjects. */
  picked: boolean;
}

export interface SubjectQualification {
  /** Board key: `cambridge`, `edexcel` or `oxfordaqa`. */
  board: string;
  /** The board label shown beside its level chips. */
  boardLabel: string;
  levels: SubjectLevelChoice[];
}

export interface SubjectFamily {
  /** Family key, e.g. `mathematics` or `english`. */
  family: string;
  /** The name used on the card, e.g. `Maths`. */
  label: string;
  /** One row per board, in Cambridge/Edexcel/OxfordAQA order. */
  qualifications: SubjectQualification[];
  /** Every level in every board, for defaulting and picked checks. */
  levels: SubjectLevelChoice[];
}

const FAMILY_LABELS: Record<string, string> = {
  mathematics: "Maths",
  "computer-science": "Computer Science",
  english: "English",
};

const FAMILY_ORDER = [
  "mathematics",
  "physics",
  "chemistry",
  "biology",
  "computer-science",
  "english",
];

const BOARD_LABELS: Record<string, string> = {
  cambridge: "Cambridge",
  edexcel: "Edexcel",
  oxfordaqa: "OxfordAQA",
};

const BOARD_RANK: Record<string, number> = {
  Cambridge: 0,
  Edexcel: 1,
  OxfordAQA: 2,
};

const titleCaseSlug = (slug: string) =>
  slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

/**
 * The bucket a qualification belongs to. A board suffix does not make a second
 * subject; English is a special case because its qualifications have unrelated
 * slugs (`english-first-language-cambridge`, `english-as-a-second-language-oxford`).
 */
function familyOf(slug: string): string {
  if (slug.startsWith("english-")) return "english";
  return slug.replace(/-(oxfordaqa|ial|cambridge|edexcel)$/, "");
}

function familyLabel(family: string): string {
  return FAMILY_LABELS[family] ?? (family ? titleCaseSlug(family) : "Subject");
}

/**
 * The board of one level row.
 *
 * `subject_levels.board` is authoritative. The slug/name rules are the fallback
 * for a row seeded before that column existed (and for unit fixtures), and they
 * fold `-ial` into the same OxfordAQA board as `-oxfordaqa` because that is what
 * the student chooses between: three boards, not four qualifications.
 */
function boardKey(option: SubjectLevelOption): string {
  const explicit = (option.board ?? "").toLowerCase();
  if (BOARD_LABELS[explicit]) return explicit;
  if (/-edexcel$/i.test(option.subjectSlug) || /edexcel/i.test(option.subjectName)) return "edexcel";
  if (/(?:-oxfordaqa|-ial|-oxford)$/i.test(option.subjectSlug) || /oxford/i.test(option.subjectName)) {
    return "oxfordaqa";
  }
  return "cambridge";
}

const familyRank = (family: string) => {
  const index = FAMILY_ORDER.indexOf(family);
  return index === -1 ? FAMILY_ORDER.length : index;
};

const levelRank = (level: string) => {
  const index = LEVELS.indexOf(level as (typeof LEVELS)[number]);
  return index === -1 ? LEVELS.length : index;
};

/**
 * Build one card per subject, with a row for each board that teaches it.
 *
 * A Cambridge AS and an OxfordAQA AS are different syllabi, even though both
 * read "AS" — so the rows stay separate and each level chip keeps its own
 * subject slug for its link. A card's `levels` array is the flattened set used
 * for "is anything picked?" and the default level.
 */
export function subjectFamilies(
  options: SubjectLevelOption[],
  pickedIds: ReadonlySet<string>,
): SubjectFamily[] {
  const families = new Map<string, SubjectFamily>();

  for (const option of options) {
    const familyKey = familyOf(option.subjectSlug);
    let family = families.get(familyKey);
    if (!family) {
      family = {
        family: familyKey,
        label: familyLabel(familyKey),
        qualifications: [],
        levels: [],
      };
      families.set(familyKey, family);
    }

    const board = boardKey(option);
    let qualification = family.qualifications.find((row) => row.board === board);
    if (!qualification) {
      qualification = {
        board,
        boardLabel: BOARD_LABELS[board] ?? titleCaseSlug(board),
        levels: [],
      };
      family.qualifications.push(qualification);
    }

    const level: SubjectLevelChoice = {
      id: option.id,
      level: option.level,
      levelLabel: option.levelLabel,
      subjectSlug: option.subjectSlug,
      href: `/study/${option.subjectSlug}/${option.level.toLowerCase()}`,
      picked: pickedIds.has(option.id),
    };
    qualification.levels.push(level);
    family.levels.push(level);
  }

  for (const family of families.values()) {
    family.qualifications.sort(
      (a, b) => (BOARD_RANK[a.boardLabel] ?? 99) - (BOARD_RANK[b.boardLabel] ?? 99) ||
        a.boardLabel.localeCompare(b.boardLabel),
    );
    for (const qualification of family.qualifications) {
      qualification.levels.sort((a, b) => levelRank(a.level) - levelRank(b.level));
    }
    family.levels = family.qualifications.flatMap((qualification) => qualification.levels);
  }

  return [...families.values()].sort(
    (a, b) => familyRank(a.family) - familyRank(b.family) || a.label.localeCompare(b.label),
  );
}

/**
 * The level a card starts on: one the reader already has, else the first.
 *
 * Preferring a picked level matters because the level is the thing the card
 * opens — a student who studies A2 should not land on IGCSE every time.
 */
export function defaultLevel(family: SubjectFamily): SubjectLevelChoice {
  return family.levels.find((level) => level.picked) ?? family.levels[0];
}

/** Does this subject have at least one level the reader already holds? */
export function hasPickedLevel(family: SubjectFamily): boolean {
  return family.levels.some((level) => level.picked);
}
