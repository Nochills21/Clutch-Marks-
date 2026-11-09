// "Next note" for the reader footer.
//
// The reader must not invent its own ordering: the topic page lists a topic's
// materials with `.order("created_at", { ascending: false })`, and "Next note"
// that jumped somewhere the student never saw in that list would read as a bug.
// So the reader fetches the same list in the same order and asks this module
// which row follows the current one.

export interface NoteSibling {
  id: string;
  title: string;
}

export interface LevelNote extends NoteSibling {
  topic_id: string | null;
  /** Embedded from `topics(sort_order)` — the order the subject page lists topics in. */
  topics: { sort_order?: number | null } | null;
}

/**
 * A subject level's notes in reading order: topic order first, then the order
 * the query returned each topic's notes in (newest first, id tie-break).
 *
 * Half the topics here hold a single material, so stopping at the topic boundary
 * would make "Next note" a dead end on most pages. `Array.prototype.sort` is
 * stable, so sorting by the topic's `sort_order` groups each topic's notes
 * without disturbing the order inside a topic.
 */
export function orderLevelNotes<T extends LevelNote>(notes: readonly T[]): T[] {
  const topicOrder = (note: T) => note.topics?.sort_order ?? Number.MAX_SAFE_INTEGER;
  return [...notes].sort((a, b) => {
    const byTopic = topicOrder(a) - topicOrder(b);
    if (byTopic !== 0) return byTopic;
    // Two topics can share a sort_order; the id makes the order deterministic
    // and keeps notes of the same topic together (equal keys keep input order).
    return (a.topic_id ?? "").localeCompare(b.topic_id ?? "");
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
