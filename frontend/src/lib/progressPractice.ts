// Practice attempts and bookmarks are stored per question, while the topic
// heatmap needs them per topic. The question row is the link: question ->
// quiz -> topic. Keeping this pure makes the attribution testable without a
// browser or a live Supabase session.

export interface PracticeQuestion {
  id: string;
  quiz_id: string | null;
}

export interface PracticeAttempt {
  last_correct: boolean;
  attempts: number;
}

export interface TopicPracticeSignal {
  practiceIncorrect: number;
  practiceTotal: number;
  bookmarked: number;
}

export function aggregatePracticeByTopic(
  questions: readonly PracticeQuestion[],
  quizToTopic: ReadonlyMap<string, string>,
  attempts: ReadonlyMap<string, PracticeAttempt>,
  bookmarked: ReadonlySet<string>,
): Map<string, TopicPracticeSignal> {
  const byTopic = new Map<string, TopicPracticeSignal>();

  for (const question of questions) {
    if (!question.quiz_id) continue;
    const topicId = quizToTopic.get(question.quiz_id);
    if (!topicId) continue;

    const signal = byTopic.get(topicId) ?? {
      practiceIncorrect: 0,
      practiceTotal: 0,
      bookmarked: 0,
    };

    const attempt = attempts.get(question.id);
    if (attempt) {
      const count = Number.isFinite(attempt.attempts) ? Math.max(0, attempt.attempts) : 0;
      signal.practiceTotal += count;
      if (count > 0 && !attempt.last_correct) signal.practiceIncorrect += 1;
    }
    if (bookmarked.has(question.id)) signal.bookmarked += 1;

    byTopic.set(topicId, signal);
  }

  return byTopic;
}
