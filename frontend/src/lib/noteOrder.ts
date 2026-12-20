// Reading order for notes.
//
// Two complaints came from the same place. Note lists were ordered by
// `created_at desc`, so the order a student read was the order rows happened to
// be imported: an exam-technique sheet above the introduction, a 2025 addition
// above the 2022 one it assumes. And a topic that spans two specification
// papers showed one list with no sense of progression. The specification is the
// only ordering the content has, so it decides:
//
//   * across topics, the level's own `topics.sort_order` (the board's order);
//   * inside a topic, summary -> notes -> exam technique, which is also
//     basic -> detailed -> exam practice.
//
// Titles break ties so the result is deterministic between requests and two
// builds of the same data.

/** The order the material types are read in, lowest first. */
const TYPE_TIER: Record<string, number> = {
  summary: 0,
  notes: 1,
  "exam-technique": 2,
};

/** Anything not in `TYPE_TIER` (a file, a past paper) reads last. */
export const OTHER_TIER = 3;

export interface ReadingNote {
  title: string;
  material_type?: string | null;
}

/** 0 = summary, 1 = full note, 2 = exam technique, 3 = anything else. */
export function noteTier(note: ReadingNote): number {
  return TYPE_TIER[(note.material_type ?? "").toLowerCase()] ?? OTHER_TIER;
}

/**
 * Compare two notes read in the same place. `localeCompare` with `numeric`
 * keeps "Paper 2" before "Paper 10" instead of sorting it after "Paper 1".
 */
export function compareReadingOrder(a: ReadingNote, b: ReadingNote): number {
  const byTier = noteTier(a) - noteTier(b);
  if (byTier !== 0) return byTier;
  return a.title.localeCompare(b.title, "en", { numeric: true, sensitivity: "base" });
}

/** One topic's notes in reading order. */
export function orderNotesForReading<T extends ReadingNote>(notes: readonly T[]): T[] {
  return [...notes].sort(compareReadingOrder);
}

/**
 * A level's notes in reading order: the board's topic order first, then the
 * per-topic reading order. Notes whose topic is not in the rank (an unassigned
 * row, or a paper note whose topic was deleted) sort last rather than vanish.
 */
export function orderTopicNotes<T extends ReadingNote & { topic_id?: string | null }>(
  notes: readonly T[],
  topicRank: ReadonlyMap<string, number>,
): T[] {
  const rankOf = (note: T) =>
    note.topic_id != null && topicRank.has(note.topic_id)
      ? (topicRank.get(note.topic_id) as number)
      : Number.MAX_SAFE_INTEGER;
  return [...notes].sort((a, b) => {
    const byTopic = rankOf(a) - rankOf(b);
    if (byTopic !== 0) return byTopic;
    return compareReadingOrder(a, b);
  });
}

/**
 * A rebuilt note is one syllabus subtopic and its title starts with that
 * subtopic's reference ("1.2 SI units"). Lists show the reference as a chip
 * beside the title, so a topic reads as its subtopics in syllabus order.
 * Returns null for a title that does not start with a dotted reference.
 */
export function splitSpecRef(title: string): { ref: string; rest: string } | null {
  const match = /^(\d+(?:\.\d+)+)\s+(\S.*)$/.exec(title.trim());
  return match ? { ref: match[1], rest: match[2] } : null;
}
