// Notes are paid content, with one preview note per subject-level.
//
// A free reader may see every title, topic and syllabus line, and open the
// level's one preview note; the rest stay locked. The pick is the same one
// `public.note_is_free()` makes in SQL — a full note outranks a summary, then
// newest wins, then id — so the row the interface marks as open is the row the
// body reader will actually return.
//
// Every note stays in the list with a lock so the library still advertises what
// the plan contains; hiding the rows would leave a student with nothing to
// judge. Paid accounts, admins and a teacher covering the level get the whole
// set. A teacher's subject is a separate scope, not "paid", so the rest of the
// estate is still limited to its preview note.
//
// This is a sales gate in the interface; the real boundary is
// `note_bodies()` / `search_note_ids()` in SQL, which refuse the body to the same
// readers. The tables stay readable because a locked row has to be visible.

/** Notes a free account may open in each subject-level. */
export const FREE_NOTE_PREVIEW_LIMIT = 1;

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
 * The one note a free reader may open in a subject-level, or null when the
 * level has no readable notes. Mirrors `public.note_is_free()`.
 */
export function previewNoteId<T extends NoteRef>(levelNotes: readonly T[]): string | null {
  return newestFirst([...levelNotes])[0]?.id ?? null;
}

/**
 * The ids a reader may open, given every note in one subject-level.
 * Paid accounts get everything; a free reader gets the preview note.
 */
export function openableNoteIds<T extends NoteRef>(levelNotes: T[], hasPaid: boolean): Set<string> {
  if (!hasPaid) {
    const preview = previewNoteId(levelNotes);
    return preview ? new Set([preview]) : new Set();
  }
  return new Set(levelNotes.map((note) => note.id));
}

const EMPTY_LEVELS: ReadonlySet<string> = new Set<string>();

/**
 * The ids a reader may open, given a list that spans several subject-levels.
 * `unlockedLevelIds` is a teacher's subject scope, kept separate from `hasPaid`
 * so a teacher does not unlock the whole library; every level they do not cover
 * keeps its single preview note.
 */
export function openableIdsAcrossLevels<T extends NoteRef & { subject_level_id: string }>(
  notes: T[],
  hasPaid: boolean,
  unlockedLevelIds: ReadonlySet<string> = EMPTY_LEVELS,
): Set<string> {
  if (hasPaid) return new Set(notes.map((note) => note.id));

  const byLevel = new Map<string, T[]>();
  for (const note of notes) {
    // A material with no topic has no level and no preview: "General" is the
    // absence of a subject, not a subject-level with one free note.
    if (!note.subject_level_id) continue;
    const levelNotes = byLevel.get(note.subject_level_id);
    if (levelNotes) levelNotes.push(note);
    else byLevel.set(note.subject_level_id, [note]);
  }

  const ids = new Set<string>();
  for (const [levelId, levelNotes] of byLevel) {
    if (unlockedLevelIds.has(levelId)) {
      for (const note of levelNotes) ids.add(note.id);
      continue;
    }
    const preview = previewNoteId(levelNotes);
    if (preview) ids.add(preview);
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

/** The columns the preview pick needs; the body is a separate, gated read. */
type LevelNoteLoader = (levelId: string) => Promise<NoteRef[]>;

const loadLevelNotes: LevelNoteLoader = async (levelId) => {
  const { supabase } = await import("@/integrations/supabase/client");
  const { data, error } = await supabase
    .from("study_materials")
    .select("id, created_at, material_type, topics!inner(subject_level_id)")
    .eq("topics.subject_level_id", levelId)
    // A paper note is not on the library shelf (it is written for one paper, not
    // the topic), so it can never be the preview the shelf marks open.
    .is("paper_id", null)
    .in("material_type", NOTE_TYPES as unknown as string[]);
  if (error) throw error;
  return (data ?? []) as unknown as NoteRef[];
};

/**
 * Which notes are open in a level, for pages that hold one note or one topic's
 * notes. A free reader gets that level's preview; a paid reader returns `null`
 * because nothing is locked and no query is needed. An unknown level also
 * returns `null`, which callers treat as "not resolved", never as "unlocked".
 *
 * A failed read fails **closed**: an empty set locks the level rather than
 * marking every note open.
 */
export async function fetchOpenableNoteIdsForLevel(
  levelId: string | null | undefined,
  hasPaid: boolean,
  load: LevelNoteLoader = loadLevelNotes,
): Promise<Set<string> | null> {
  if (hasPaid) return null;
  if (!levelId) return null;
  try {
    return openableNoteIds(await load(levelId), false);
  } catch {
    return new Set();
  }
}
