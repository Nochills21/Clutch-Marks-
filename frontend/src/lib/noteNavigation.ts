// "Next note" for the reader footer.
//
// The reader must not invent its own ordering: the topic page lists a topic's
// materials in reading order (summary, note, exam technique) and the hub walks
// the level's topics in the board's order. A "Next note" that jumped somewhere
// the student never saw in those lists would read as a bug, so the reader
// fetches the same rows and asks this module which one follows the current one.
//
// Ordering now has one definition: `noteOrder.ts`. This module only groups by
// topic, which is the extra dimension the level-wide walk has.
import { compareReadingOrder } from "./noteOrder";

export interface NoteSibling {
  id: string;
  title: string;
}

export interface LevelNote extends NoteSibling {
  topic_id: string | null;
  /** `summary`, `notes`, `exam-technique` — decides the order inside a topic. */
  material_type?: string | null;
  /** Embedded from `topics(sort_order)` — the order the subject page lists topics in. */
  topics: { sort_order?: number | null } | null;
}

/**
 * A subject level's notes in reading order: topic order first, then the order
 * the topic page shows (summary before note before exam technique, title
 * tie-break, id last).
 *
 * Half the topics here hold a single material, so stopping at the topic boundary
 * would make "Next note" a dead end on most pages. Sorting by the topic's
 * `sort_order` groups each topic's notes; inside a topic the shared reader order
 * decides, so the footer follows the list the student just read.
 */
export function orderLevelNotes<T extends LevelNote>(notes: readonly T[]): T[] {
  const topicOrder = (note: T) => note.topics?.sort_order ?? Number.MAX_SAFE_INTEGER;
  return [...notes].sort((a, b) => {
    const byTopic = topicOrder(a) - topicOrder(b);
    if (byTopic !== 0) return byTopic;
    // Two topics can share a sort_order; keeping them grouped with a stable id
    // order means the reader never interleaves two topics' notes.
    const byTopicId = (a.topic_id ?? "").localeCompare(b.topic_id ?? "");
    if (byTopicId !== 0) return byTopicId;
    const byReading = compareReadingOrder(a, b);
    if (byReading !== 0) return byReading;
    return a.id.localeCompare(b.id);
  });
}

/**
 * The note after `currentId` in an already-ordered list, or null when the
 * current note is the last one (or is not in the list at all — a note whose
 * level query failed must not send the reader to the first note).
 */
export function nextNote<T extends NoteSibling>(notes: readonly T[], currentId: string): T | null {
  const index = notes.findIndex((note) => note.id === currentId);
  if (index === -1) return null;
  return notes[index + 1] ?? null;
}
