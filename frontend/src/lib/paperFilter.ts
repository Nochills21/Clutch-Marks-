/**
 * "Which paper does this note belong to?" — the filter behind the notes library.
 *
 * `study_materials` has no paper column, and adding one would mean tagging 589
 * rows by hand and keeping the tags right as papers are added. The papers are
 * already in the database with a topic: `past_papers.topic_id` says which topics
 * a paper examines, so a note belongs to a paper exactly when its topic has a
 * past paper for it. That is derived data, so it is generated
 * (`paperManifest.generated.ts`) rather than typed in.
 *
 * The one thing that cannot be generated is the label. Measured 2026-11-10,
 * `past_papers.paper_number` holds **94 distinct strings** for what students call
 * four or five papers: `Paper 1`, `Paper 1 (12)`, `Paper 2 (22)`, `Paper 4 (42)`,
 * `Paper 6 (62)`, `Paper 1H (8461/1H)`. The bracketed part is the board's variant
 * code — it is not a different paper and must not become a separate filter option.
 * `normalisePaper` is the single rule that collapses them, and nothing else may
 * re-implement it.
 *
 * A bracket that names an **option** is the exception, because there it is not a
 * variant code. OxfordAQA IAL Maths A2 sets two alternative Paper 2s — Statistics 2
 * and Mechanics 2 — as `Paper 2 (Option A)` and `Paper 2 (Option B)`, and they are
 * in `spec_papers` with 12 and 11 statements. Stripping the bracket merged 13
 * Statistics notes with 16 Mechanics ones under one "Paper 2 · 29", so an Option A
 * student was shown M2 notes under their paper.
 */

/**
 * "Paper 4 (42)" → "Paper 4"; "U6" → "Unit 6"; "  paper   2 " → "Paper 2";
 * "Paper 2 (Option A)" stays, because an option is a different paper, not a
 * variant code. Unknown text is kept.
 */
export function normalisePaper(raw: string | null | undefined): string {
  const text = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  // An option label is a real paper: canonicalise it rather than drop the bracket.
  // Kept apart from the variant rule below so every other bracket still strips.
  const option = text.match(/^paper\s*([0-9]+|[ivx]+)\s*\(\s*option\s+([a-z0-9]+)\s*\)$/i);
  if (option) return `Paper ${option[1].toUpperCase()} (Option ${option[2].toUpperCase()})`;
  // The variant code is always a trailing bracket group: (12), (22), (42), (62),
  // (8300/2F), (WBI11/01).
  const withoutVariant = text.replace(/\s*\([^)]*\)\s*$/, "").trim();
  const match = withoutVariant.match(/^paper\s*([0-9]+|[ivx]+)$/i);
  if (match) return `Paper ${match[1].toUpperCase()}`;
  // AQA examines by unit, and one Physics A2 row carries the board's shorthand
  // "U6" beside "Unit 4"/"Unit 5" for the same course. Left raw it would become
  // a filter option called "U6" holding one topic, next to the real Unit 6.
  const unit = withoutVariant.match(/^u\s*([0-9]+)$/i);
  if (unit) return `Unit ${unit[1]}`;
  // "Paper 1C" / "Paper 2E" (OxfordAQA tiered Maths) are genuinely different
  // papers — Core and Extension — so the suffix stays.
  // Anything the boards word differently is shown as it is: inventing "Paper 7"
  // for a label we do not understand would hide rows behind a filter nobody asked
  // for.
  return withoutVariant;
}

/** Numeric ordering for the selector, with unknown labels last and stable. */
export function comparePapers(a: string, b: string): number {
  // Reads the number even when a qualifier follows it, so "Paper 2 (Option A)"
  // sits with Paper 2 instead of after every numbered paper; the tie is broken
  // alphabetically, which puts the bare "Paper 2" first.
  const num = (label: string) => {
    const match = label.match(/^Paper\s+(\d+)/i);
    return match ? Number(match[1]) : Number.MAX_SAFE_INTEGER;
  };
  return num(a) - num(b) || a.localeCompare(b);
}

export interface PaperLevel {
  /** `subject_levels.id` — what a note row carries, so no slug lookup is needed. */
  levelId: string;
  subjectSlug: string;
  subjectName: string;
  level: string;
  /** Normalised paper label → topic ids that paper examines. */
  papers: Record<string, string[]>;
}

export interface NoteLike {
  topic_id: string | null;
  subject_level_id: string;
}

/** The selector's options for one subject+level, in paper order. */
export function paperOptions(level: PaperLevel | undefined | null): string[] {
  if (!level) return [];
  return Object.keys(level.papers).sort(comparePapers);
}

/**
 * Note ids that survive a paper filter.
 *
 * `null` means "no filter" and returns every note. An unknown paper returns an
 * empty set: a filter that fails open would tell a student that all 40 notes are
 * on Paper 3 when none of them are.
 */
export function paperTopicSet(
  level: PaperLevel | undefined | null,
  paper: string | null | undefined,
): Set<string> | null {
  if (!level || !paper || paper === ALL_PAPERS) return null;
  return new Set(level.papers[paper] ?? []);
}

/** Sentinel for the "no paper filter" option in the select. */
export const ALL_PAPERS = "all";

export function filterNotesByPaper<T extends NoteLike>(
  notes: readonly T[],
  level: PaperLevel | undefined | null,
  paper: string | null | undefined,
): T[] {
  const topics = paperTopicSet(level, paper);
  if (!topics) return [...notes];
  return notes.filter((note) => note.topic_id !== null && topics.has(note.topic_id));
}

/**
 * Which papers examine one topic — the label a note row shows.
 *
 * The filter answers "given a paper, which notes?". A student reading an
 * unfiltered shelf needs the inverse — "given this note, what is it examined
 * in?" — or every row looks equally relevant the week before Paper 2. Same
 * manifest, opposite direction, so the two can never disagree.
 */
export function papersForTopic(
  level: PaperLevel | undefined | null,
  topicId: string | null | undefined,
): string[] {
  if (!level || !topicId) return [];
  return paperOptions(level).filter((paper) => (level.papers[paper] ?? []).includes(topicId));
}

/**
 * Topic → papers, built once for a whole shelf. Calling `papersForTopic` per row
 * would rescan every paper's topic list for every note (589 rows × 78 papers).
 * Notes on a topic with no past paper are absent from the map rather than mapped
 * to an empty list, so a caller can skip the badge with one lookup.
 */
export function papersForNotes<T extends NoteLike & { id: string }>(
  notes: readonly T[],
  level: PaperLevel | undefined | null,
): Map<string, string[]> {
  const byNote = new Map<string, string[]>();
  if (!level) return byNote;
  const byTopic = new Map<string, string[]>();
  for (const paper of paperOptions(level)) {
    for (const topicId of level.papers[paper] ?? []) {
      const papers = byTopic.get(topicId);
      if (papers) papers.push(paper);
      else byTopic.set(topicId, [paper]);
    }
  }
  for (const note of notes) {
    const papers = note.topic_id ? byTopic.get(note.topic_id) : undefined;
    if (papers) byNote.set(note.id, papers);
  }
  return byNote;
}

/** How many notes in the current shelf belong to each paper — for the option copy. */
export function paperCounts<T extends NoteLike>(
  notes: readonly T[],
  level: PaperLevel | undefined | null,
): Record<string, number> {
  const counts: Record<string, number> = {};
  if (!level) return counts;
  for (const paper of Object.keys(level.papers)) {
    counts[paper] = filterNotesByPaper(notes, level, paper).length;
  }
  return counts;
}

/* --- Level-qualified choices ------------------------------------------- */

/**
 * One selectable paper, named with its level: "Mathematics AS · Paper 1".
 *
 * A bare label is not an option. "Paper 1" means a different examination in
 * Physics than in Mathematics, and the previous selector could only offer a
 * label once the shelf had been narrowed to one subject+level — so the default
 * view (every picked subject) had a dead control. The level is part of the
 * choice, and part of the value, so two levels' "Paper 1" cannot collide.
 */
export interface PaperChoice {
  /** Stable select value: `<levelId>::<paper>`. Never shown. */
  value: string;
  levelId: string;
  subjectName: string;
  /** Raw level code (`OL`, `IGCSE`, `AS`, `A2`). */
  level: string;
  paper: string;
  /** "Mathematics AS · Paper 1" — what the option says. */
  label: string;
}

/** Codes a student reads in one word; "AS Level" is a heading, not a qualifier. */
const SHORT_LEVEL: Record<string, string> = {
  OL: "IGCSE",
  IGCSE: "IGCSE",
  AS: "AS",
  A2: "A2",
};

const LEVEL_ORDER = ["OL", "IGCSE", "AS", "A2"];

const levelRank = (level: string) => {
  const at = LEVEL_ORDER.indexOf(level.toUpperCase());
  return at === -1 ? LEVEL_ORDER.length : at;
};

export function paperChoiceValue(levelId: string, paper: string): string {
  return `${levelId}::${paper}`;
}

/**
 * Every paper examined in any of these levels, qualified and ordered.
 * Subject alphabetically, then level from the lowest a student meets, then
 * paper number. Levels with no manifest entry contribute nothing — the caller
 * names them instead of pretending the filter covers them.
 */
export function paperChoicesFor(levels: readonly PaperLevel[]): PaperChoice[] {
  const choices: PaperChoice[] = [];
  for (const level of levels) {
    const short = SHORT_LEVEL[level.level.toUpperCase()] ?? level.level;
    for (const paper of paperOptions(level)) {
      choices.push({
        value: paperChoiceValue(level.levelId, paper),
        levelId: level.levelId,
        subjectName: level.subjectName,
        level: level.level,
        paper,
        label: `${level.subjectName} ${short} · ${paper}`,
      });
    }
  }
  return choices.sort(
    (a, b) =>
      a.subjectName.localeCompare(b.subjectName) ||
      levelRank(a.level) - levelRank(b.level) ||
      comparePapers(a.paper, b.paper) ||
      a.levelId.localeCompare(b.levelId),
  );
}

/**
 * Note ids that survive one choice. The level is matched too: the same topic id
 * cannot leak in from a different level, and a choice for a level no longer on
 * screen matches nothing rather than widening to the whole shelf.
 */
export function filterNotesByPaperChoice<T extends NoteLike>(
  notes: readonly T[],
  levels: readonly PaperLevel[],
  choice: PaperChoice | null | undefined,
): T[] {
  if (!choice) return [...notes];
  const level = levels.find((entry) => entry.levelId === choice.levelId);
  if (!level) return [];
  const topics = paperTopicSet(level, choice.paper);
  if (!topics) return [];
  return notes.filter(
    (note) =>
      note.subject_level_id === choice.levelId &&
      note.topic_id !== null &&
      topics.has(note.topic_id),
  );
}

/** Notes per choice, keyed by its `value` — for the option copy. */
export function paperChoiceCounts<T extends NoteLike>(
  notes: readonly T[],
  levels: readonly PaperLevel[],
): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const level of levels) {
    const inLevel = notes.filter((note) => note.subject_level_id === level.levelId);
    for (const paper of paperOptions(level)) {
      counts[paperChoiceValue(level.levelId, paper)] = filterNotesByPaper(inLevel, level, paper).length;
    }
  }
  return counts;
}

/**
 * Topic → papers for a shelf spanning several levels. Labels are unqualified
 * here because a row already prints its subject and level beside the title;
 * qualifying every badge would repeat that line.
 */
export function papersForNotesAcrossLevels<T extends NoteLike & { id: string }>(
  notes: readonly T[],
  levels: readonly PaperLevel[],
): Map<string, string[]> {
  const labels = new Map<string, string[]>();
  for (const level of levels) {
    const inLevel = notes.filter((note) => note.subject_level_id === level.levelId);
    for (const [id, papers] of papersForNotes(inLevel, level)) labels.set(id, papers);
  }
  return labels;
}
