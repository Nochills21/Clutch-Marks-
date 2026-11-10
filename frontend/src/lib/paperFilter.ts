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
 * `past_papers.paper_number` holds **41 distinct strings** for what students call
 * four or five papers: `Paper 1`, `Paper 1 (12)`, `Paper 2 (22)`, `Paper 4 (42)`,
 * `Paper 6 (62)`. The bracketed part is the board's variant code — it is not a
 * different paper and must not become a separate filter option. `normalisePaper`
 * is the single rule that collapses them, and nothing else may re-implement it.
 */

/** "Paper 4 (42)" → "Paper 4"; "U6" → "Unit 6"; "  paper   2 " → "Paper 2"; unknown text kept. */
export function normalisePaper(raw: string | null | undefined): string {
  const text = String(raw ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  // The variant code is always a trailing bracket group: (12), (22), (42), (62).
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
  const num = (label: string) => {
    const match = label.match(/^Paper\s+(\d+)$/i);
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
