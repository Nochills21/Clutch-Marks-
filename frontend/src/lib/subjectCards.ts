// The subject catalogue and picker, grouped by subject.
//
// A qualification row (`mathematics`, `mathematics-oxfordaqa`,
// `mathematics-ial`) is not a separate thing to choose: a student studies a
// subject and a level. Grouping by family puts one "Maths" card on screen, with
// the board rows inside it, because the same level can be offered by Cambridge
// and OxfordAQA and those are different syllabi. The board is a label under the
// subject, not a second subject card.
import type { SubjectLevelOption } from "@/hooks/useSubjectLevelOptions";
import { LEVELS } from "./levels";

export interface SubjectLevelChoice {
  /** subject_levels.id — what a student's picks store. */
  id: string;
  level: string;
  levelLabel: string;
  /** Canonical, lower-case study URL for this level. */
  href: string;
  /** Whether this level is already one of the reader's subjects. */
  picked: boolean;
}

export interface SubjectQualification {
  /** subjects.slug, as used by the /study/:slug/:level route. */
  subjectSlug: string;
  subjectName: string;
  /** The board or qualification label shown beside its level chips. */
  boardLabel: string;
  levels: SubjectLevelChoice[];
}

export interface SubjectFamily {
  /** Family key, e.g. `mathematics` or `english`. */
  family: string;
  /** The name used on the card, e.g. `Maths`. */
  label: string;
  /** Cambridge, OxfordAQA and OxfordAQA IAL stay separate rows here. */
  qualifications: SubjectQualification[];
  /** Every level in every qualification, for defaulting and picked checks. */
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

const BOARD_RANK: Record<string, number> = {
  Cambridge: 0,
  Edexcel: 1,
  OxfordAQA: 2,
  "OxfordAQA IAL": 3,
};

/**
 * The board a base subject is taught under. The slug does not carry it for the
 * original rows: `mathematics`, `physics`, `biology` and `chemistry` are the
 * Edexcel International A-levels, while `computer-science` is Cambridge 9618.
 * The suffix rows (`-cambridge`, `-edexcel`, `-oxfordaqa`, `-ial`) name their own.
 */
const BASE_BOARD: Record<string, string> = {
  biology: "Edexcel",
  chemistry: "Edexcel",
  mathematics: "Edexcel",
  physics: "Edexcel",
  "computer-science": "Cambridge",
};

const titleCaseSlug = (slug: string) =>
  slug.split("-").map((word) => word.charAt(0).toUpperCase() + word.slice(1)).join(" ");

/**
 * The bucket a qualification belongs to. A board suffix does not make a second
 * subject; English is a special case because its two qualifications have
 * unrelated slugs (`english-first-language-cambridge` and
 * `english-as-a-second-language-oxford`).
 */
function familyOf(slug: string): string {
  if (slug.startsWith("english-")) return "english";
  return slug.replace(/-(oxfordaqa|ial|cambridge|edexcel)$/, "");
}

function familyLabel(family: string): string {
  return FAMILY_LABELS[family] ?? (family ? titleCaseSlug(family) : "Subject");
}

function boardLabel(option: SubjectLevelOption): string {
  if (/-edexcel$/i.test(option.subjectSlug) || /edexcel/i.test(option.subjectName)) {
    return "Edexcel";
  }
  if (/-cambridge$/i.test(option.subjectSlug) || /cambridge/i.test(option.subjectName)) {
    return "Cambridge";
  }
  if (/-ial$/i.test(option.subjectSlug) || /international a-level/i.test(option.subjectName)) {
    return "OxfordAQA IAL";
  }
  if (/-oxfordaqa$/i.test(option.subjectSlug) || /oxford/i.test(option.subjectName)) {
    return "OxfordAQA";
  }
  return BASE_BOARD[option.subjectSlug] ?? "Cambridge";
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
 * The level rows stay separate on purpose: a Cambridge AS and an OxfordAQA IAL
 * AS are different syllabi, even though both read "AS". A card's `levels` array
 * is the flattened set used for "is anything picked?" and the default level;
 * the rows are what the UI renders.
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

    let qualification = family.qualifications.find((row) => row.subjectSlug === option.subjectSlug);
    if (!qualification) {
      qualification = {
        subjectSlug: option.subjectSlug,
        subjectName: option.subjectName,
        boardLabel: boardLabel(option),
        levels: [],
      };
      family.qualifications.push(qualification);
    }

    const level: SubjectLevelChoice = {
      id: option.id,
      level: option.level,
      levelLabel: option.levelLabel,
      href: `/study/${option.subjectSlug}/${option.level.toLowerCase()}`,
      picked: pickedIds.has(option.id),
    };
    qualification.levels.push(level);
    family.levels.push(level);
  }

  for (const family of families.values()) {
    family.qualifications.sort(
      (a, b) =>
        (BOARD_RANK[a.boardLabel] ?? 99) - (BOARD_RANK[b.boardLabel] ?? 99) ||
        a.subjectName.localeCompare(b.subjectName),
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
