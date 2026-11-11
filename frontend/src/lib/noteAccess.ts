// Notes are paid content.
//
// A free reader may see every title, topic and syllabus line, but no note body:
// the only free study resource is the past-paper archive. Every note stays in
// the list with a lock so the library still advertises what the plan contains;
// hiding the rows would leave a student with nothing to judge.
//
// Paid accounts, admins and a teacher covering the level get the whole set. A
// teacher's subject is a separate scope, not "paid", so the rest of the estate
// stays locked.
//
// This is a sales gate in the interface; the real boundary is
// `note_bodies()` / `search_note_ids()` in SQL, which refuse the body to the same
// readers. The tables stay readable because a locked row has to be visible.

/** Notes a free account may open in each subject-level. */
export const FREE_NOTE_PREVIEW_LIMIT = 0;

/** Material types that count as notes for ordering and querying. */
export const NOTE_TYPES = ["notes", "summary"] as const;

export interface NoteRef {
  id: string;
  created_at?: string | null;
  material_type?: string | null;
}

const timeOf = (note: NoteRef) => (note.created_at ? Date.parse(note.created_at) : 0);

/** Notes before summaries, then newest first, ties broken by id. */
export function newestFirst<T extends NoteRef>(notes: T[]): T[] {
  const typeRank = (note: NoteRef) => (note.material_type === "notes" ? 0 : 1);
  return [...notes].sort((a, b) => {
    const rank = typeRank(a) - typeRank(b);
    if (rank !== 0) return rank;
    const diff = timeOf(b) - timeOf(a);
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

/**
 * The ids a reader may open, given every note in one subject-level.
 * Paid accounts get everything; a free reader gets nothing.
 */
export function openableNoteIds<T extends NoteRef>(levelNotes: T[], hasPaid: boolean): Set<string> {
  if (!hasPaid) return new Set();
  return new Set(levelNotes.map((note) => note.id));
}

const EMPTY_LEVELS: ReadonlySet<string> = new Set<string>();

/**
 * The ids a reader may open, given a list that spans several subject-levels.
 * `unlockedLevelIds` is a teacher's subject scope, kept separate from `hasPaid`
 * so a teacher does not unlock the whole library.
 */
export function openableIdsAcrossLevels<T extends NoteRef & { subject_level_id: string }>(
  notes: T[],
  hasPaid: boolean,
  unlockedLevelIds: ReadonlySet<string> = EMPTY_LEVELS,
): Set<string> {
  if (hasPaid) return new Set(notes.map((note) => note.id));
  const ids = new Set<string>();
  for (const note of notes) {
    if (note.subject_level_id && unlockedLevelIds.has(note.subject_level_id)) ids.add(note.id);
  }
  return ids;
}

/**
 * True when this note is locked for the reader. `available === null` means the
 * answer is still in flight and locks nothing, so a note never flashes as locked.
 */
export function isLockedNote(noteId: string, available: Set<string> | null): boolean {
  if (available === null) return false;
  return !available.has(noteId);
}

/**
 * Which notes are open in a level, for pages that hold one note or one topic's
 * notes. A free reader has an empty set; a paid reader returns `null` because
 * nothing is locked and no query is needed. An unknown level also returns
 * `null`, which callers treat as "not resolved", never as "unlocked".
 */
export async function fetchOpenableNoteIdsForLevel(
  levelId: string | null | undefined,
  hasPaid: boolean,
): Promise<Set<string> | null> {
  if (hasPaid) return null;
  if (!levelId) return null;
  return new Set();
}
