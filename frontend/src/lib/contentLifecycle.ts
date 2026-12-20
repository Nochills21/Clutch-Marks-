// Content publication lifecycle (migration 20261219100200_content_review_workflow).
//
// Every content row carries a status: draft → under_review → approved →
// published, with unpublished and archived on the side. Students only ever see
// `published` rows under a published topic (enforced by RLS and the body
// functions, not by this file). Status changes go through the database
// function `set_content_status`, which checks the caller's role and writes a
// version snapshot on every publish; a direct UPDATE of `status` is rejected
// by a trigger. This module mirrors the transition table so the console only
// offers buttons the server will accept.
import { supabase } from "@/integrations/supabase/client";

export const CONTENT_STATUSES = [
  "draft",
  "under_review",
  "approved",
  "published",
  "unpublished",
  "archived",
] as const;
export type ContentStatus = (typeof CONTENT_STATUSES)[number];

/** Tables that carry a lifecycle status, as `lifecycle_tables()` lists them. */
export const LIFECYCLE_ENTITIES = [
  "topics",
  "study_materials",
  "lessons",
  "quizzes",
  "flashcard_sets",
  "syllabus_statements",
  "learning_objectives",
  "spec_statements",
] as const;
export type LifecycleEntity = (typeof LIFECYCLE_ENTITIES)[number];

export const ENTITY_LABEL: Record<LifecycleEntity, string> = {
  topics: "Topic",
  study_materials: "Note",
  lessons: "Lesson",
  quizzes: "Quiz",
  flashcard_sets: "Flashcard set",
  syllabus_statements: "Syllabus statement (catalogue)",
  learning_objectives: "Learning objective",
  spec_statements: "Official spec statement",
};

/** The column each table uses as its human-readable name. */
export const ENTITY_TITLE_COLUMN: Record<LifecycleEntity, string> = {
  topics: "name",
  study_materials: "title",
  lessons: "title",
  quizzes: "title",
  flashcard_sets: "title",
  syllabus_statements: "title",
  learning_objectives: "statement",
  spec_statements: "record_key",
};

export const STATUS_LABEL: Record<ContentStatus, string> = {
  draft: "Draft",
  under_review: "Under review",
  approved: "Approved",
  published: "Published",
  unpublished: "Unpublished",
  archived: "Archived",
};

export type ContentRole = "admin" | "reviewer" | "editor";

export type Transition = {
  to: ContentStatus;
  label: string;
  /** Destructive or student-visible: the console asks before it runs. */
  confirm: boolean;
};

/**
 * The moves `set_content_status` allows from `from` for a caller with `role`.
 * `isOwnSubmission` matters only for approval: a reviewer may not approve
 * their own submission (an admin may).
 */
export function allowedTransitions(
  from: ContentStatus,
  role: ContentRole,
  isOwnSubmission = false,
): Transition[] {
  const admin = role === "admin";
  const reviewer = admin || role === "reviewer";
  const out: Transition[] = [];
  const add = (ok: boolean, to: ContentStatus, label: string, confirm = false) => {
    if (ok) out.push({ to, label, confirm });
  };
  switch (from) {
    case "draft":
      add(true, "under_review", "Submit for review");
      break;
    case "under_review":
      add(reviewer && (!isOwnSubmission || admin), "approved", "Approve");
      add(reviewer || isOwnSubmission, "draft", "Send back to draft");
      break;
    case "approved":
      add(admin, "published", "Publish to students", true);
      add(reviewer, "draft", "Send back to draft");
      break;
    case "published":
      add(admin, "unpublished", "Unpublish", true);
      break;
    case "unpublished":
      add(admin, "published", "Republish", true);
      add(true, "draft", "Return to draft");
      break;
    case "archived":
      add(admin, "draft", "Restore to draft");
      break;
  }
  if (from !== "archived") add(admin, "archived", "Archive", true);
  return out;
}

/** True when students can see a row in this status (its topic must be published too). */
export const isStudentVisible = (status: ContentStatus) => status === "published";

export async function setContentStatus(
  entity: LifecycleEntity,
  id: string,
  to: ContentStatus,
  note?: string,
): Promise<void> {
  const { error } = await supabase.rpc("set_content_status", {
    _entity: entity,
    _id: id,
    _to: to,
    _note: note?.trim() ? note.trim() : null,
  });
  if (error) throw new Error(error.message);
}

export async function restoreContentVersion(versionId: string): Promise<void> {
  const { error } = await supabase.rpc("restore_content_version", { _version_id: versionId });
  if (error) throw new Error(error.message);
}

/**
 * The review/audit columns every lifecycle table carries. Student pages never
 * select them, so their row types leave them out; the console selects
 * `status` alone.
 */
export type LifecycleAuditColumns =
  | "submitted_by"
  | "submitted_at"
  | "reviewed_by"
  | "reviewed_at"
  | "review_notes"
  | "published_at"
  | "published_by";
export type LifecycleColumns = LifecycleAuditColumns | "status";
