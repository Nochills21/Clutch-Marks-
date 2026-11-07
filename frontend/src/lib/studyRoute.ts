// Study URLs resolve through one read.
//
// Every /study page needs the same three rows: a subject, one of its levels and
// one topic. Fetching them one after another made the first paint wait on a
// round-trip chain. A subject can embed both children, so one request returns
// the whole path; the matching rules stay pure and testable below.
import { supabase } from "@/integrations/supabase/client";
import type { Tables } from "@/integrations/supabase/types";
import { levelAliasCodes } from "./levelSlug";
import { uniqueTopicPrefix } from "./topicLookup";
import { slugifyTopicName, topicSlugOf } from "./topicUrls";

export type StudySubject = Tables<"subjects">;
export type StudyLevel = Tables<"subject_levels">;
export type StudyTopic = Tables<"topics">;

export type SubjectWithLevels = StudySubject & {
  subject_levels:
    | (StudyLevel & {
        topics: StudyTopic[] | null;
      })[]
    | null;
};

export type StudyRouteResult =
  | {
      status: "ok";
      subject: StudySubject;
      level: StudyLevel;
      topics: StudyTopic[];
      topic: StudyTopic | null;
    }
  | { status: "subject-missing" }
  | { status: "level-missing"; subject: StudySubject }
  | {
      status: "topic-missing";
      subject: StudySubject;
      level: StudyLevel;
      topics: StudyTopic[];
    }
  | { status: "error"; error: unknown };

/**
 * Resolve a level and, when asked, a topic from one subject's embedded rows.
 *
 * `levelAliasCodes` keeps `igcse` and `ol` (and the other historical spellings)
 * resolving to the same row. `uniqueTopicPrefix` keeps shortened topic URLs
 * working, but only when exactly one topic matches.
 */
export function resolveStudyRoute(
  subject: SubjectWithLevels | null,
  levelSlug: string,
  topicSlug?: string,
): StudyRouteResult {
  if (!subject) return { status: "subject-missing" };

  const levels = subject.subject_levels ?? [];
  const codes = levelAliasCodes(levelSlug);
  const level = codes
    .map((code) => levels.find((row) => row.level === code))
    .find(Boolean);
  if (!level) return { status: "level-missing", subject };

  // Embedded rows arrive in no guaranteed order; the pages have always shown
  // topics by `sort_order`, and the free lesson depends on that order.
  const topics = [...(level.topics ?? [])].sort(
    (a, b) => a.sort_order - b.sort_order || a.name.localeCompare(b.name),
  );

  if (topicSlug === undefined) {
    return { status: "ok", subject, level, topics, topic: null };
  }

  const wanted = slugifyTopicName(topicSlug);
  const wantedName = topicSlug.replace(/-/g, " ").toLowerCase();
  const topic =
    topics.find(
      (row) =>
        topicSlugOf(row) === wanted ||
        slugifyTopicName(row.name) === wanted ||
        // Last-resort match for URLs minted before slugs were persisted.
        row.name.toLowerCase() === wantedName,
    ) ?? uniqueTopicPrefix(topics, wanted);

  if (!topic) return { status: "topic-missing", subject, level, topics };
  return { status: "ok", subject, level, topics, topic };
}

/**
 * The one Supabase request behind every study route.
 *
 * The selected columns are deliberately bare: `subjects.*` also carries the
 * colour and icon the hub renders, and the embedded rows are the same shapes
 * the pages held in state before. Adding a column here adds it to every study
 * page's first paint.
 */
export async function loadStudyRoute(
  subjectSlug: string,
  levelSlug: string,
  topicSlug?: string,
): Promise<StudyRouteResult> {
  const { data, error } = await supabase
    .from("subjects")
    .select("*, subject_levels(*, topics(*))")
    .eq("slug", subjectSlug)
    .limit(1);

  if (error) return { status: "error", error };
  const subject = (data?.[0] as unknown as SubjectWithLevels | undefined) ?? null;
  return resolveStudyRoute(subject, levelSlug, topicSlug);
}
