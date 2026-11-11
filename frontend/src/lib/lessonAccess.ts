// Lessons are paid content.
//
// A free reader sees the course list, with a lock on every lesson, but no body.
// The only free study resource is the past-paper archive. The list stays full
// because the locked rows are what show a student the plan's contents; folding
// them into a "+ 17 more lessons" card hid the product.
//
// Paid accounts, admins and a teacher covering the level get every lesson. The
// ranking helpers remain here because the hub and the `/lessons` index order
// courses the same way.
//
// This is a sales gate in the interface; `lesson_bodies()` in SQL enforces the
// same rule on the body.

/** Lessons a free account may open in each subject-level. */
export const FREE_LESSON_PREVIEW_LIMIT = 0;

export interface LessonRef {
  id: string;
  sort_order?: number | null;
  topic_id?: string | null;
}

export interface TopicRef {
  id: string;
  sort_order?: number | null;
  subject_level_id: string;
}

/**
 * A level's topics in course order, as id → position.
 *
 * Shared by both lesson surfaces so "the first topic" means the same row on each
 * of them; the id tie-break keeps the order stable when two topics share a
 * `sort_order`, because a different tie-break would hand out a different free
 * lesson on the hub than on the index.
 */
export function rankTopics<T extends { id: string; sort_order?: number | null }>(topics: T[]): Map<string, number> {
  return new Map(
    [...topics]
      .sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0) || a.id.localeCompare(b.id))
      .map((t, i) => [t.id, i] as const),
  );
}

/** The same ranking, for a list that spans several subject-levels. */
export function ranksByLevel<T extends TopicRef>(topics: T[]): Map<string, Map<string, number>> {
  const byLevel = new Map<string, T[]>();
  for (const t of topics) {
    const list = byLevel.get(t.subject_level_id) ?? [];
    list.push(t);
    byLevel.set(t.subject_level_id, list);
  }
  return new Map([...byLevel].map(([levelId, list]) => [levelId, rankTopics(list)] as const));
}

/**
 * Order lessons the way a student meets them: topic first, then the lesson
 * within it, then a stable tie-break so the order cannot wobble between renders.
 * `topicRank` maps a topic id to its position in the level (its `sort_order`
 * index); omit it only when every lesson belongs to one topic.
 */
export function courseOrder<T extends LessonRef>(lessons: T[], topicRank?: Map<string, number>): T[] {
  const rankOf = (lesson: T) => (lesson.topic_id ? topicRank?.get(lesson.topic_id) ?? 0 : 0);
  return [...lessons].sort((a, b) => {
    const topicDiff = rankOf(a) - rankOf(b);
    if (topicDiff !== 0) return topicDiff;
    const diff = (a.sort_order ?? 0) - (b.sort_order ?? 0);
    return diff !== 0 ? diff : a.id.localeCompare(b.id);
  });
}

/**
 * The lesson ids a reader may open, given every lesson in one subject-level.
 * Paid accounts get them all; a free reader gets none.
 */
export function openableLessonIds<T extends LessonRef>(
  levelLessons: T[],
  hasPaid: boolean,
  topicRank?: Map<string, number>,
): Set<string> {
  if (!hasPaid) return new Set();
  // Keep the course-order helper exercised by callers that still need it; the
  // result is every lesson because the reader has full access.
  return new Set(courseOrder(levelLessons, topicRank).map((lesson) => lesson.id));
}

/**
 * True when this lesson is locked for the reader. `available === null` means
 * "not resolved yet" and locks nothing, so nothing flashes as locked while the
 * answer is in flight — the same contract as `isLockedNote`.
 */
export function isLockedLesson(lessonId: string, available: Set<string> | null): boolean {
  if (available === null) return false;
  return !available.has(lessonId);
}
