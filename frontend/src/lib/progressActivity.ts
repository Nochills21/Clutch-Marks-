// Study activity that belongs on Progress but lives in its own tables:
// paper sittings, completed notes and reviewed flashcards. This module joins
// them to topics without touching the rendered components, so the arithmetic
// can be tested without a browser or a database.

export interface PaperAttemptActivityRow {
  paper_id: string;
  percentage: number | null;
  score: number | null;
  total_marks: number | null;
}

export interface PaperTopicRow {
  id: string;
  topic_id: string | null;
}

export interface ReviewedCardRow {
  flashcard_id: string;
  /** Null on a queue-only row created by marking; those were never reviewed. */
  last_reviewed_at?: string | null;
}

export interface FlashcardRow {
  id: string;
  set_id: string;
}

export interface FlashcardSetRow {
  id: string;
  topic_id: string | null;
}

export interface CompletedNoteRow {
  material_id: string;
}

export interface MaterialTopicRow {
  id: string;
  topic_id: string | null;
}

export interface TopicActivity {
  papers: number;
  /** Sum of the stored percentages, used to derive a topic average. */
  paperPctSum: number;
  cards: number;
  notes: number;
}

export interface StudyActivity {
  totals: {
    papers: number;
    /** 0–100, averaged over every stored paper percentage. */
    paperAverage: number;
    cards: number;
    notes: number;
  };
  byTopic: Map<string, TopicActivity>;
}

const asNumber = (value: unknown): number => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

export interface StudyActivityPresence {
  papers: number;
  cards: number;
  notes: number;
  markedScripts: number;
  quizAttempts: number;
  lessonsCompleted: number;
  savedQuestions: number;
  questionsToReview: number;
  practiceAttempts: number;
}

/**
 * Whether the student has done anything at all. Practice is included because a
 * run of only correct answers has no "to review" rows: using that column alone
 * told a student who had just practised that they had no activity yet.
 */
export function hasStudyActivity(signals: StudyActivityPresence): boolean {
  return (
    signals.papers > 0 ||
    signals.cards > 0 ||
    signals.notes > 0 ||
    signals.markedScripts > 0 ||
    signals.quizAttempts > 0 ||
    signals.lessonsCompleted > 0 ||
    signals.savedQuestions > 0 ||
    signals.questionsToReview > 0 ||
    signals.practiceAttempts > 0
  );
}

export function emptyStudyActivity(): StudyActivity {
  return {
    totals: { papers: 0, paperAverage: 0, cards: 0, notes: 0 },
    byTopic: new Map(),
  };
}

function emptyTopic(): TopicActivity {
  return { papers: 0, paperPctSum: 0, cards: 0, notes: 0 };
}

function percentageOf(row: PaperAttemptActivityRow): number {
  if (row.percentage !== null && Number.isFinite(Number(row.percentage))) {
    return Math.max(0, Math.min(100, Math.round(Number(row.percentage))));
  }
  const possible = asNumber(row.total_marks);
  if (possible <= 0) return 0;
  return Math.max(0, Math.min(100, Math.round((asNumber(row.score) / possible) * 100)));
}

/**
 * Join the activity rows to their topics and produce the figures Progress
 * renders. Card and note rows are de-duplicated by their own ids: a repeated
 * deck session updates one progress row, and toggling a note back on must not
 * count as a second note. Paper sittings are counted per sitting, which is what
 * the table records.
 */
export function buildStudyActivity(input: {
  paperAttempts: PaperAttemptActivityRow[];
  paperTopics: PaperTopicRow[];
  reviewedCards: ReviewedCardRow[];
  flashcards: FlashcardRow[];
  flashcardSets: FlashcardSetRow[];
  completedNotes: CompletedNoteRow[];
  materials: MaterialTopicRow[];
}): StudyActivity {
  const paperTopic = new Map(
    input.paperTopics
      .filter((row) => Boolean(row.topic_id))
      .map((row) => [row.id, row.topic_id as string]),
  );
  const cardSet = new Map(input.flashcards.map((row) => [row.id, row.set_id]));
  const setTopic = new Map(
    input.flashcardSets
      .filter((row) => Boolean(row.topic_id))
      .map((row) => [row.id, row.topic_id as string]),
  );
  const materialTopic = new Map(
    input.materials
      .filter((row) => Boolean(row.topic_id))
      .map((row) => [row.id, row.topic_id as string]),
  );

  const byTopic = new Map<string, TopicActivity>();
  const ensure = (topicId: string) => {
    const current = byTopic.get(topicId) ?? emptyTopic();
    byTopic.set(topicId, current);
    return current;
  };

  let paperPctSum = 0;
  let papers = 0;
  for (const row of input.paperAttempts) {
    // A script with no marks against it was never a paper result. Older rows
    // could hold one (a marking that failed to read a question came back 0/0),
    // and counting it added a paper the student never had marked and pulled the
    // average towards 0%.
    if (asNumber(row.total_marks) <= 0 && row.percentage === null) continue;
    papers += 1;
    const percentage = percentageOf(row);
    paperPctSum += percentage;
    const topicId = paperTopic.get(row.paper_id);
    if (!topicId) continue;
    const bucket = ensure(topicId);
    bucket.papers += 1;
    bucket.paperPctSum += percentage;
  }

  const seenCards = new Set<string>();
  for (const row of input.reviewedCards) {
    // The marker queues missed marks by inserting flashcard_progress with an
    // interval of 0 and no last_reviewed_at. That card is due, not reviewed;
    // counting it made Progress show one more card than the student saw.
    if (row.last_reviewed_at === null) continue;
    if (seenCards.has(row.flashcard_id)) continue;
    seenCards.add(row.flashcard_id);
    const setId = cardSet.get(row.flashcard_id);
    const topicId = setId ? setTopic.get(setId) : undefined;
    if (!topicId) continue;
    ensure(topicId).cards += 1;
  }

  const seenNotes = new Set<string>();
  for (const row of input.completedNotes) {
    if (seenNotes.has(row.material_id)) continue;
    seenNotes.add(row.material_id);
    const topicId = materialTopic.get(row.material_id);
    if (!topicId) continue;
    ensure(topicId).notes += 1;
  }

  return {
    totals: {
      papers,
      paperAverage: papers > 0 ? Math.round(paperPctSum / papers) : 0,
      cards: seenCards.size,
      notes: seenNotes.size,
    },
    byTopic,
  };
}

/** Roll one topic's activity up to its subject level. */
export function activityByLevel(
  activity: StudyActivity,
  topicLevel: Map<string, string>,
): Map<string, TopicActivity> {
  const levels = new Map<string, TopicActivity>();
  for (const [topicId, topic] of activity.byTopic) {
    const levelId = topicLevel.get(topicId);
    if (!levelId) continue;
    const current = levels.get(levelId) ?? emptyTopic();
    current.papers += topic.papers;
    current.paperPctSum += topic.paperPctSum;
    current.cards += topic.cards;
    current.notes += topic.notes;
    levels.set(levelId, current);
  }
  return levels;
}

export function paperAverage(topic: TopicActivity): number {
  return topic.papers > 0 ? Math.round(topic.paperPctSum / topic.papers) : 0;
}
