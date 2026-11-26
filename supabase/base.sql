-- ============================================================
-- Clutch Marks — golden base schema
-- Generated 2026-11-25T18:50:53.554Z from the live project (ref zzliiazovezhxbmfeqco).
-- Bootstraps a brand-new Supabase project to the identical schema:
--   structure, constraints, functions, triggers, RLS, grants, storage buckets.
-- NO row data (student records, content) is included by design.
-- Idempotent: safe to re-run; IF NOT EXISTS / OR REPLACE throughout.
-- ============================================================

create extension if not exists "uuid-ossp" with schema extensions;
create extension if not exists pgcrypto with schema extensions;
create extension if not exists moddatetime with schema extensions;

set check_function_bodies = off;

-- ============ enums ============
do $enum$ begin
  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'app_role') then
    create type public."app_role" as enum ('admin', 'student', 'parent', 'teacher');
  end if;
end $enum$;
do $enum$ begin
  if not exists (select 1 from pg_type t join pg_namespace n on n.oid = t.typnamespace where n.nspname = 'public' and t.typname = 'subject_level') then
    create type public."subject_level" as enum ('IGCSE', 'OL', 'AS', 'A2');
  end if;
end $enum$;

-- ============ sequences ============
create sequence if not exists public."rate_limit_events_id_seq";

-- ============ tables ============
create table if not exists public."_seed_fixes" (
  "key" text not null,
  "applied_at" timestamp with time zone default now(),
  constraint "_seed_fixes_pkey" PRIMARY KEY (key)
);
create table if not exists public."admin_audit_log" (
  "id" uuid default gen_random_uuid() not null,
  "actor_id" uuid,
  "actor_username" text,
  "action" text not null,
  "entity" text not null,
  "entity_id" uuid,
  "entity_label" text,
  "details" jsonb,
  "created_at" timestamp with time zone default now() not null,
  constraint "admin_audit_log_action_check" CHECK (action = ANY (ARRAY['create'::text, 'update'::text, 'delete'::text, 'approve'::text, 'reject'::text, 'role_change'::text, 'login'::text, 'download'::text, 'quiz_attempt'::text, 'homework_submission'::text, 'external_link_opened'::text, 'past_paper_link_check'::text])),
  constraint "admin_audit_log_pkey" PRIMARY KEY (id)
);
create table if not exists public."admin_audit_log_archive" (
  "id" uuid default gen_random_uuid() not null,
  "actor_id" uuid,
  "actor_username" text,
  "action" text not null,
  "entity" text not null,
  "entity_id" uuid,
  "entity_label" text,
  "details" jsonb,
  "created_at" timestamp with time zone default now() not null,
  constraint "admin_audit_log_action_check" CHECK (action = ANY (ARRAY['create'::text, 'update'::text, 'delete'::text, 'approve'::text, 'reject'::text, 'role_change'::text, 'login'::text, 'download'::text, 'quiz_attempt'::text, 'homework_submission'::text])),
  constraint "admin_audit_log_archive_pkey" PRIMARY KEY (id)
);
create table if not exists public."ai_audit_log" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "action" text not null,
  "input_hash" text,
  "model" text default 'unknown'::text not null,
  "provider" text default 'cloudflare'::text not null,
  "output_preview" text,
  "grade" numeric(10,0),
  "corrected_paper" jsonb,
  "cost_cents" numeric(10,0) default 0,
  "created_at" timestamp with time zone default now() not null,
  "mark_scheme_loaded" boolean default false not null,
  "mark_scheme_chars" integer,
  "mark_scheme_path" text,
  "grounding_status" text default 'unknown'::text not null,
  constraint "ai_audit_log_action_check" CHECK (action = ANY (ARRAY['plan'::text, 'correction'::text, 'paper_correction'::text, 'quota_exhausted'::text, 'mark_explanation'::text])),
  constraint "ai_audit_log_pkey" PRIMARY KEY (id)
);
create table if not exists public."ai_correction" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "subject_level_id" uuid,
  "paper_text" text,
  "corrected_papers" jsonb,
  "overall_grade" numeric(10,0),
  "total_possible" integer,
  "total_earned" integer,
  "audit_ref" uuid,
  "model" text default 'unknown'::text not null,
  "created_at" timestamp with time zone default now() not null,
  "source" text default 'paste'::text not null,
  "answer_files" jsonb,
  "paper_ref" jsonb,
  "mark_scheme_loaded" boolean default false not null,
  "mark_scheme_chars" integer,
  "mark_scheme_path" text,
  "grounding_status" text default 'unknown'::text not null,
  constraint "ai_correction_pkey" PRIMARY KEY (id),
  constraint "ai_correction_source_check" CHECK (source = ANY (ARRAY['paste'::text, 'upload'::text, 'mixed'::text]))
);
create table if not exists public."announcements" (
  "id" uuid default gen_random_uuid() not null,
  "title" text not null,
  "content" text not null,
  "published_at" timestamp with time zone default now() not null,
  "created_at" timestamp with time zone default now() not null,
  "unread" boolean default true not null,
  constraint "announcements_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0 AND POSITION((chr(65533)) IN (COALESCE(content, ''::text))) = 0),
  constraint "announcements_pkey" PRIMARY KEY (id)
);
create table if not exists public."blocked_signup_domains" (
  "domain" text not null,
  "reason" text,
  "added_at" timestamp with time zone default now() not null,
  constraint "blocked_signup_domains_pkey" PRIMARY KEY (domain)
);
create table if not exists public."consent_records" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "kind" text not null,
  "document_version" text not null,
  "accepted_at" timestamp with time zone default now() not null,
  "source" text default 'signup'::text not null,
  constraint "consent_records_kind_check" CHECK (kind = ANY (ARRAY['privacy'::text, 'terms'::text, 'guardian'::text, 'marketing'::text])),
  constraint "consent_records_pkey" PRIMARY KEY (id),
  constraint "consent_records_unique_per_version" UNIQUE (user_id, kind, document_version)
);
create table if not exists public."content_feedback" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid default auth.uid() not null,
  "tool" text not null,
  "tool_label" text default ''::text not null,
  "rating" text,
  "message" text not null,
  "status" text default 'open'::text not null,
  "created_at" timestamp with time zone default now() not null,
  "resolved_at" timestamp with time zone,
  "resolved_by" uuid,
  constraint "content_feedback_message_check" CHECK (char_length(message) >= 1 AND char_length(message) <= 4000),
  constraint "content_feedback_pkey" PRIMARY KEY (id),
  constraint "content_feedback_rating_check" CHECK (rating = ANY (ARRAY['helpful'::text, 'unclear'::text, 'error'::text, 'suggestion'::text])),
  constraint "content_feedback_status_check" CHECK (status = ANY (ARRAY['open'::text, 'resolved'::text, 'dismissed'::text])),
  constraint "content_feedback_tool_check" CHECK (tool = ANY (ARRAY['notes'::text, 'quiz'::text, 'question'::text, 'flashcards'::text, 'past_papers'::text, 'planner'::text, 'lesson'::text, 'other'::text]))
);
create table if not exists public."content_file_versions" (
  "id" uuid default gen_random_uuid() not null,
  "entity_type" text not null,
  "entity_id" uuid not null,
  "slot" text default 'file'::text not null,
  "bucket" text not null,
  "file_path" text not null,
  "file_name" text not null,
  "version" integer default 1 not null,
  "uploaded_by" uuid default auth.uid() not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "content_file_versions_pkey" PRIMARY KEY (id)
);
create table if not exists public."content_revisions" (
  "id" uuid default gen_random_uuid() not null,
  "entity_type" text not null,
  "entity_id" uuid not null,
  "title" text,
  "content" text,
  "extra" jsonb,
  "version" integer not null,
  "created_by" uuid,
  "created_by_username" text,
  "created_at" timestamp with time zone default now() not null,
  constraint "content_revisions_entity_type_check" CHECK (entity_type = ANY (ARRAY['lesson'::text, 'material'::text])),
  constraint "content_revisions_pkey" PRIMARY KEY (id)
);
create table if not exists public."data_requests" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "email" text,
  "kind" text default 'deletion'::text not null,
  "status" text default 'pending'::text not null,
  "note" text,
  "requested_at" timestamp with time zone default now() not null,
  "resolved_at" timestamp with time zone,
  "resolved_by" uuid,
  constraint "data_requests_kind_check" CHECK (kind = ANY (ARRAY['access'::text, 'correction'::text, 'deletion'::text, 'portability'::text, 'objection'::text])),
  constraint "data_requests_pkey" PRIMARY KEY (id),
  constraint "data_requests_status_check" CHECK (status = ANY (ARRAY['pending'::text, 'in_progress'::text, 'completed'::text, 'refused'::text]))
);
create table if not exists public."download_leads" (
  "id" uuid default gen_random_uuid() not null,
  "email" text not null,
  "email_normalized" text,
  "source" text default 'formula-sheets'::text not null,
  "consented_at" timestamp with time zone default now() not null,
  constraint "download_leads_email_length" CHECK (char_length(email) >= 3 AND char_length(email) <= 254),
  constraint "download_leads_email_no_replacement_character" CHECK (POSITION((chr(65533)) IN (email)) = 0),
  constraint "download_leads_email_shape" CHECK (email_normalized ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'::text),
  constraint "download_leads_pkey" PRIMARY KEY (id)
);
create table if not exists public."email_suppressions" (
  "email" text not null,
  "reason" text not null,
  "detail" text,
  "created_at" timestamp with time zone default now() not null,
  constraint "email_suppressions_pkey" PRIMARY KEY (email),
  constraint "email_suppressions_reason_check" CHECK (reason = ANY (ARRAY['bounce'::text, 'complaint'::text, 'admin'::text]))
);
create table if not exists public."feedback_messages" (
  "id" uuid default gen_random_uuid() not null,
  "feedback_id" uuid not null,
  "sender_id" uuid default auth.uid() not null,
  "body" text not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "feedback_messages_body_check" CHECK (char_length(body) >= 1 AND char_length(body) <= 4000),
  constraint "feedback_messages_pkey" PRIMARY KEY (id)
);
create table if not exists public."login_lookup_throttle" (
  "client_key" text not null,
  "window_started_at" timestamp with time zone default now() not null,
  "attempts" integer default 0 not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "login_lookup_throttle_pkey" PRIMARY KEY (client_key)
);
create table if not exists public."mark_disputes" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "correction_id" uuid,
  "audit_ref" text not null,
  "question" text not null,
  "point" text not null,
  "verdict" text default 'MISS'::text not null,
  "reason" text not null,
  "marks" integer default 1 not null,
  "status" text default 'pending'::text not null,
  "resolution_note" text,
  "resolved_by" uuid,
  "resolved_at" timestamp with time zone,
  "created_at" timestamp with time zone default now() not null,
  constraint "mark_disputes_marks_range" CHECK (marks >= 1 AND marks <= 5),
  constraint "mark_disputes_pkey" PRIMARY KEY (id),
  constraint "mark_disputes_point_no_replacement_character" CHECK (POSITION((chr(65533)) IN (point)) = 0),
  constraint "mark_disputes_question_no_replacement_character" CHECK (POSITION((chr(65533)) IN (question)) = 0),
  constraint "mark_disputes_reason_length" CHECK (char_length(btrim(reason)) >= 10 AND char_length(btrim(reason)) <= 1000),
  constraint "mark_disputes_reason_no_replacement_character" CHECK (POSITION((chr(65533)) IN (reason)) = 0),
  constraint "mark_disputes_resolution_shape" CHECK (status = 'pending'::text AND resolved_at IS NULL OR status <> 'pending'::text AND resolved_at IS NOT NULL AND resolved_by IS NOT NULL),
  constraint "mark_disputes_status_check" CHECK (status = ANY (ARRAY['pending'::text, 'upheld'::text, 'rejected'::text])),
  constraint "mark_disputes_verdict_check" CHECK (verdict = ANY (ARRAY['PASS'::text, 'MISS'::text]))
);
create table if not exists public."notifications" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "title" text not null,
  "message" text not null,
  "read" boolean default false not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "notifications_pkey" PRIMARY KEY (id)
);
create table if not exists public."parent_link_invites" (
  "id" uuid default gen_random_uuid() not null,
  "parent_email" text not null,
  "student_user_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "parent_link_invites_parent_email_student_user_id_key" UNIQUE (parent_email, student_user_id),
  constraint "parent_link_invites_pkey" PRIMARY KEY (id)
);
create table if not exists public."plans" (
  "id" text not null,
  "name" text not null,
  "price_monthly" numeric(10,2) not null,
  "months" integer default 1 not null,
  "description" text,
  "price_total" numeric(10,2) default 0 not null,
  "stripe_price_id" text,
  constraint "plans_pkey" PRIMARY KEY (id),
  constraint "plans_price_total_non_negative" CHECK (price_total >= 0::numeric)
);
create table if not exists public."practice_attempts" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "question_id" uuid not null,
  "last_correct" boolean not null,
  "attempts_count" integer default 1 not null,
  "last_attempt_at" timestamp with time zone default now() not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "practice_attempts_pkey" PRIMARY KEY (id),
  constraint "practice_attempts_user_id_question_id_key" UNIQUE (user_id, question_id)
);
create table if not exists public."profiles" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "full_name" text default ''::text not null,
  "avatar_url" text,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "username" text,
  "email" text,
  "theme" text,
  "skin" text,
  "accent" text,
  constraint "profiles_accent_valid" CHECK (accent IS NULL OR (accent = ANY (ARRAY['gold'::text, 'crimson'::text, 'emerald'::text, 'royal'::text]))),
  constraint "profiles_pkey" PRIMARY KEY (id),
  constraint "profiles_skin_valid" CHECK (skin IS NULL OR (skin = ANY (ARRAY['classic'::text, 'studio'::text]))),
  constraint "profiles_theme_valid" CHECK (theme IS NULL OR (theme = ANY (ARRAY['system'::text, 'light'::text, 'dark'::text]))),
  constraint "profiles_user_id_key" UNIQUE (user_id)
);
create table if not exists public."rate_limit_events" (
  "id" bigint default nextval('rate_limit_events_id_seq'::regclass) not null,
  "bucket" text not null,
  "subject" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "rate_limit_events_pkey" PRIMARY KEY (id)
);
create table if not exists public."streaks" (
  "user_id" uuid not null,
  "current_streak" integer default 0 not null,
  "longest_streak" integer default 0 not null,
  "last_active" date,
  "updated_at" timestamp with time zone default now() not null,
  constraint "streaks_pkey" PRIMARY KEY (user_id)
);
create table if not exists public."stripe_events" (
  "event_id" text not null,
  "event_type" text not null,
  "received_at" timestamp with time zone default now() not null,
  "processed_at" timestamp with time zone,
  "outcome" text,
  constraint "stripe_events_pkey" PRIMARY KEY (event_id)
);
create table if not exists public."student_prefs" (
  "user_id" uuid not null,
  "weekly_goal_days" integer default 3 not null,
  "session_minutes" integer default 20 not null,
  "leaderboard_visible" boolean default true not null,
  "reminders_enabled" boolean default true not null,
  "animations_enabled" boolean default true not null,
  "encouragement_enabled" boolean default true not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "student_prefs_pkey" PRIMARY KEY (user_id),
  constraint "student_prefs_session_minutes_check" CHECK (session_minutes = ANY (ARRAY[10, 20, 30])),
  constraint "student_prefs_weekly_goal_days_check" CHECK (weekly_goal_days >= 1 AND weekly_goal_days <= 7)
);
create table if not exists public."study_plans" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "title" text not null,
  "content" text not null,
  "start_date" date,
  "end_date" date,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "subject_level_id" uuid,
  "ai_generated" boolean default false not null,
  "ai_model" text,
  constraint "study_plans_pkey" PRIMARY KEY (id)
);
create table if not exists public."study_sessions" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "planned_minutes" integer not null,
  "status" text default 'active'::text not null,
  "started_at" timestamp with time zone default now() not null,
  "ended_at" timestamp with time zone,
  "elapsed_seconds" integer default 0 not null,
  "last_activity_at" timestamp with time zone default now() not null,
  constraint "study_sessions_elapsed_seconds_check" CHECK (elapsed_seconds >= 0),
  constraint "study_sessions_pkey" PRIMARY KEY (id),
  constraint "study_sessions_planned_minutes_check" CHECK (planned_minutes = ANY (ARRAY[10, 20, 30])),
  constraint "study_sessions_status_check" CHECK (status = ANY (ARRAY['active'::text, 'completed'::text, 'set_aside'::text]))
);
create table if not exists public."subjects" (
  "id" uuid default gen_random_uuid() not null,
  "name" text not null,
  "slug" text not null,
  "description" text,
  "icon" text default 'BookOpen'::text not null,
  "color" text default 'primary'::text not null,
  "sort_order" integer default 0 not null,
  "is_active" boolean default true not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "subjects_pkey" PRIMARY KEY (id),
  constraint "subjects_slug_key" UNIQUE (slug)
);
create table if not exists public."subscriptions" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "plan_id" text not null,
  "status" text default 'pending_payment'::text not null,
  "starts_at" timestamp with time zone,
  "ends_at" timestamp with time zone,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "payment_method" text,
  "full_name" text,
  "receipt_url" text,
  "receipt_path" text,
  "stripe_customer_id" text,
  "stripe_subscription_id" text,
  "stripe_status" text,
  "trial_ends_at" timestamp with time zone,
  "cancel_at_period_end" boolean default false not null,
  constraint "subscriptions_pkey" PRIMARY KEY (id),
  constraint "subscriptions_status_check" CHECK (status = ANY (ARRAY['pending_payment'::text, 'active'::text, 'trialing'::text, 'past_due'::text, 'expired'::text, 'cancelled'::text]))
);
create table if not exists public."teacher_subjects" (
  "user_id" uuid not null,
  "subject_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  "created_by" uuid,
  constraint "teacher_subjects_pkey" PRIMARY KEY (user_id)
);
create table if not exists public."user_roles" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "role" public."app_role" default 'student'::app_role not null,
  "created_at" timestamp with time zone default now() not null,
  "is_approved" boolean default false not null,
  constraint "user_roles_pkey" PRIMARY KEY (id),
  constraint "user_roles_user_id_role_key" UNIQUE (user_id, role)
);
create table if not exists public."user_sessions" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "session_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  "last_seen_at" timestamp with time zone default now() not null,
  "revoked_at" timestamp with time zone,
  "revoked_reason" text,
  constraint "user_sessions_pkey" PRIMARY KEY (id)
);
create table if not exists public."weekly_reports" (
  "id" uuid default gen_random_uuid() not null,
  "student_user_id" uuid not null,
  "file_url" text not null,
  "file_name" text not null,
  "week_label" text,
  "uploaded_at" timestamp with time zone default now() not null,
  "uploaded_by" uuid not null,
  constraint "weekly_reports_pkey" PRIMARY KEY (id)
);
create table if not exists public."xp_daily" (
  "user_id" uuid not null,
  "day" date default CURRENT_DATE not null,
  "tool" text not null,
  "points" integer default 0 not null,
  constraint "xp_daily_pkey" PRIMARY KEY (user_id, day, tool)
);
create table if not exists public."xp_events" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "tool" text not null,
  "ref" text not null,
  "points" integer not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "xp_events_pkey" PRIMARY KEY (id)
);
create table if not exists public."announcement_reads" (
  "user_id" uuid not null,
  "announcement_id" uuid not null,
  "read_at" timestamp with time zone default now() not null,
  constraint "announcement_reads_pkey" PRIMARY KEY (user_id, announcement_id)
);
create table if not exists public."parent_student_links" (
  "id" uuid default gen_random_uuid() not null,
  "parent_id" uuid not null,
  "student_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "parent_student_links_parent_id_student_id_key" UNIQUE (parent_id, student_id),
  constraint "parent_student_links_pkey" PRIMARY KEY (id)
);
create table if not exists public."subject_levels" (
  "id" uuid default gen_random_uuid() not null,
  "subject_id" uuid not null,
  "level" public."subject_level" not null,
  "description" text,
  "is_active" boolean default true not null,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "board" text,
  constraint "subject_levels_board_check" CHECK (board IS NULL OR (board = ANY (ARRAY['cambridge'::text, 'edexcel'::text, 'oxfordaqa'::text]))),
  constraint "subject_levels_pkey" PRIMARY KEY (id),
  constraint "subject_levels_subject_id_level_key" UNIQUE (subject_id, level)
);
create table if not exists public."topics" (
  "id" uuid default gen_random_uuid() not null,
  "name" text not null,
  "description" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "subject_level_id" uuid,
  "slug" text,
  constraint "topics_no_replacement_character" CHECK (POSITION((chr(65533)) IN (name)) = 0 AND POSITION((chr(65533)) IN (COALESCE(description, ''::text))) = 0),
  constraint "topics_pkey" PRIMARY KEY (id)
);
create table if not exists public."exam_dates" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "subject_level_id" uuid,
  "paper_label" text not null,
  "exam_at" timestamp with time zone not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "exam_dates_label_length" CHECK (char_length(paper_label) >= 1 AND char_length(paper_label) <= 120),
  constraint "exam_dates_no_replacement_character" CHECK (POSITION((chr(65533)) IN (paper_label)) = 0),
  constraint "exam_dates_pkey" PRIMARY KEY (id)
);
create table if not exists public."flashcard_sets" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid,
  "title" text not null,
  "description" text,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "flashcard_sets_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0 AND POSITION((chr(65533)) IN (COALESCE(description, ''::text))) = 0),
  constraint "flashcard_sets_pkey" PRIMARY KEY (id)
);
create table if not exists public."flashcards" (
  "id" uuid default gen_random_uuid() not null,
  "set_id" uuid not null,
  "front" text not null,
  "back" text not null,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "flashcards_no_replacement_character" CHECK (POSITION((chr(65533)) IN (front)) = 0 AND POSITION((chr(65533)) IN (back)) = 0),
  constraint "flashcards_pkey" PRIMARY KEY (id)
);
create table if not exists public."homework" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid,
  "title" text not null,
  "description" text,
  "due_date" timestamp with time zone,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "homework_pkey" PRIMARY KEY (id)
);
create table if not exists public."homework_submissions" (
  "id" uuid default gen_random_uuid() not null,
  "homework_id" uuid not null,
  "user_id" uuid not null,
  "content" text,
  "file_url" text,
  "status" text default 'pending'::text not null,
  "grade" text,
  "feedback" text,
  "submitted_at" timestamp with time zone default now() not null,
  "graded_at" timestamp with time zone,
  "correction_file_url" text,
  constraint "homework_submissions_homework_id_user_id_key" UNIQUE (homework_id, user_id),
  constraint "homework_submissions_pkey" PRIMARY KEY (id)
);
create table if not exists public."learning_objectives" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid not null,
  "code" text not null,
  "statement" text not null,
  "teach" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "learning_objectives_pkey" PRIMARY KEY (id),
  constraint "learning_objectives_topic_id_code_key" UNIQUE (topic_id, code)
);
create table if not exists public."lessons" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid not null,
  "title" text not null,
  "content" text,
  "video_url" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "zoom_url" text,
  constraint "lessons_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0 AND POSITION((chr(65533)) IN (COALESCE(content, ''::text))) = 0),
  constraint "lessons_pkey" PRIMARY KEY (id)
);
create table if not exists public."objective_reviews" (
  "user_id" uuid not null,
  "objective_id" uuid not null,
  "stage" integer default 0 not null,
  "reviews" integer default 0 not null,
  "lapses" integer default 0 not null,
  "last_correct" boolean,
  "last_reviewed_at" timestamp with time zone default now() not null,
  "due_at" timestamp with time zone default now() not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "objective_reviews_pkey" PRIMARY KEY (user_id, objective_id)
);
create table if not exists public."past_papers" (
  "id" uuid default gen_random_uuid() not null,
  "title" text not null,
  "year" integer not null,
  "session" text,
  "paper_number" text,
  "topic_id" uuid,
  "paper_url" text,
  "mark_scheme_url" text,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "source_url" text,
  "subject_slug" text,
  "level" public."subject_level",
  "has_mark_scheme" boolean,
  "official_paper_url" text,
  constraint "past_papers_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0),
  constraint "past_papers_pkey" PRIMARY KEY (id)
);
create table if not exists public."quizzes" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid,
  "title" text not null,
  "description" text,
  "time_limit_minutes" integer,
  "is_published" boolean default false not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "exam_type" text default 'quiz'::text not null,
  "is_ai_generated" boolean default false not null,
  "exam_file_url" text,
  "correction_file_url" text,
  constraint "quizzes_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0 AND POSITION((chr(65533)) IN (COALESCE(description, ''::text))) = 0),
  constraint "quizzes_pkey" PRIMARY KEY (id)
);
create table if not exists public."spec_papers" (
  "id" uuid default gen_random_uuid() not null,
  "subject_level_id" uuid not null,
  "code" text not null,
  "name" text not null,
  "scope" text not null,
  "tier" text,
  "duration_minutes" integer,
  "marks" integer,
  "weight_percent" numeric(5,2),
  "spec_url" text,
  "syllabus_years" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "spec_papers_code_not_blank" CHECK (length(btrim(code)) > 0),
  constraint "spec_papers_duration_positive" CHECK (duration_minutes IS NULL OR duration_minutes > 0),
  constraint "spec_papers_marks_positive" CHECK (marks IS NULL OR marks > 0),
  constraint "spec_papers_name_not_blank" CHECK (length(btrim(name)) > 0),
  constraint "spec_papers_pkey" PRIMARY KEY (id),
  constraint "spec_papers_scope_check" CHECK (scope = ANY (ARRAY['partition'::text, 'whole-spec'::text, 'practical'::text])),
  constraint "spec_papers_subject_level_id_code_key" UNIQUE (subject_level_id, code),
  constraint "spec_papers_weight_range" CHECK (weight_percent IS NULL OR weight_percent > 0::numeric AND weight_percent <= 100::numeric)
);
create table if not exists public."student_subject_prefs" (
  "user_id" uuid not null,
  "subject_level_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "student_subject_prefs_pkey" PRIMARY KEY (user_id, subject_level_id)
);
create table if not exists public."study_materials" (
  "id" uuid default gen_random_uuid() not null,
  "topic_id" uuid,
  "title" text not null,
  "content" text,
  "material_type" text default 'note'::text not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "file_url" text,
  "preview_url" text,
  "page_count" integer,
  "source_range" text,
  "paper_id" uuid,
  constraint "study_materials_material_type_check" CHECK (material_type = ANY (ARRAY['notes'::text, 'summary'::text, 'flashcard'::text, 'note'::text, 'exam-technique'::text, 'exam_technique'::text])),
  constraint "study_materials_no_replacement_character" CHECK (POSITION((chr(65533)) IN (title)) = 0 AND POSITION((chr(65533)) IN (COALESCE(content, ''::text))) = 0),
  constraint "study_materials_pkey" PRIMARY KEY (id)
);
create table if not exists public."syllabus_statements" (
  "id" uuid default gen_random_uuid() not null,
  "board" text not null,
  "spec_code" text not null,
  "level" text not null,
  "code" text not null,
  "title" text default ''::text not null,
  "area" text,
  "tier" text default 'both'::text not null,
  "subject_level_id" uuid,
  "topic_id" uuid,
  "source_url" text,
  "syllabus_years" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  constraint "syllabus_statements_board_spec_code_code_key" UNIQUE (board, spec_code, code),
  constraint "syllabus_statements_pkey" PRIMARY KEY (id)
);
create table if not exists public."bookmarks" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "material_id" uuid not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "bookmarks_pkey" PRIMARY KEY (id),
  constraint "bookmarks_user_id_material_id_key" UNIQUE (user_id, material_id)
);
create table if not exists public."flashcard_progress" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "flashcard_id" uuid not null,
  "ease_factor" double precision default 2.5 not null,
  "interval_days" integer default 1 not null,
  "repetitions" integer default 0 not null,
  "next_review_at" timestamp with time zone default now() not null,
  "last_reviewed_at" timestamp with time zone,
  constraint "flashcard_progress_pkey" PRIMARY KEY (id),
  constraint "flashcard_progress_user_id_flashcard_id_key" UNIQUE (user_id, flashcard_id)
);
create table if not exists public."lesson_progress" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "lesson_id" uuid not null,
  "completed" boolean default false not null,
  "completed_at" timestamp with time zone,
  "created_at" timestamp with time zone default now() not null,
  constraint "lesson_progress_pkey" PRIMARY KEY (id),
  constraint "lesson_progress_user_id_lesson_id_key" UNIQUE (user_id, lesson_id)
);
create table if not exists public."material_progress" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "material_id" uuid not null,
  "completed" boolean default false not null,
  "completed_at" timestamp with time zone,
  "created_at" timestamp with time zone default now() not null,
  "updated_at" timestamp with time zone default now() not null,
  "review_later" boolean default false not null,
  constraint "material_progress_pkey" PRIMARY KEY (id),
  constraint "material_progress_user_id_material_id_key" UNIQUE (user_id, material_id)
);
create table if not exists public."paper_statements" (
  "paper_id" uuid not null,
  "statement_id" uuid not null,
  "role" text not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "paper_statements_pkey" PRIMARY KEY (paper_id, statement_id),
  constraint "paper_statements_role_check" CHECK (role = ANY (ARRAY['owns'::text, 'whole-spec'::text]))
);
create table if not exists public."past_paper_attempts" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "paper_id" uuid,
  "paper_title" text not null,
  "session" text,
  "year" integer,
  "paper_number" text,
  "score" integer default 0 not null,
  "total_marks" integer default 0 not null,
  "percentage" integer,
  "duration_seconds" integer,
  "time_limit_seconds" integer,
  "corrected_papers" jsonb,
  "xp_earned" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "past_paper_attempts_pkey" PRIMARY KEY (id)
);
create table if not exists public."past_paper_link_checks" (
  "id" uuid default gen_random_uuid() not null,
  "paper_id" uuid,
  "slot" text not null,
  "url" text not null,
  "host" text,
  "session" text,
  "year" integer,
  "status" integer,
  "content_type" text,
  "ok" boolean default false not null,
  "error" text,
  "source" text default 'verify'::text not null,
  "checked_at" timestamp with time zone default now() not null,
  "review_status" text default 'pending'::text not null,
  "reviewed_at" timestamp with time zone,
  "reviewed_by" uuid,
  "created_paper_id" uuid,
  "source_code" text,
  "file_name" text,
  constraint "past_paper_link_checks_pkey" PRIMARY KEY (id),
  constraint "past_paper_link_checks_review_status_check" CHECK (review_status = ANY (ARRAY['pending'::text, 'approved'::text, 'dismissed'::text, 'resolved'::text])),
  constraint "past_paper_link_checks_slot_check" CHECK (slot = ANY (ARRAY['paper'::text, 'mark_scheme'::text, 'candidate'::text])),
  constraint "past_paper_link_checks_source_check" CHECK (source = ANY (ARRAY['verify'::text, 'pmt-harvest'::text]))
);
create table if not exists public."questions" (
  "id" uuid default gen_random_uuid() not null,
  "quiz_id" uuid not null,
  "question_text" text not null,
  "options" jsonb default '[]'::jsonb not null,
  "correct_option" integer default 0 not null,
  "explanation" text,
  "sort_order" integer default 0 not null,
  "created_at" timestamp with time zone default now() not null,
  "difficulty" text default 'medium'::text not null,
  "objective_id" uuid,
  "statement_id" uuid,
  constraint "questions_answer_index_in_range" CHECK (correct_option >= 0 AND
CASE
    WHEN jsonb_typeof(options) = 'array'::text THEN correct_option < jsonb_array_length(options)
    ELSE false
END),
  constraint "questions_no_replacement_character" CHECK (POSITION((chr(65533)) IN (question_text)) = 0 AND POSITION((chr(65533)) IN (COALESCE(explanation, ''::text))) = 0 AND POSITION((chr(65533)) IN (options::text)) = 0),
  constraint "questions_pkey" PRIMARY KEY (id)
);
create table if not exists public."quiz_attempts" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "quiz_id" uuid not null,
  "score" integer,
  "total_questions" integer,
  "started_at" timestamp with time zone default now() not null,
  "completed_at" timestamp with time zone,
  "answers" jsonb default '[]'::jsonb,
  "created_at" timestamp with time zone default now() not null,
  "submission_file_url" text,
  "correction_file_url" text,
  constraint "quiz_attempts_pkey" PRIMARY KEY (id)
);
create table if not exists public."objective_evidence" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "objective_id" uuid not null,
  "question_id" uuid not null,
  "quiz_attempt_id" uuid,
  "source" text not null,
  "selected_option" integer,
  "answered" boolean default true not null,
  "is_correct" boolean not null,
  "difficulty" text,
  "first_attempt" boolean default false not null,
  "delayed" boolean default false not null,
  "days_since_due" integer default 0 not null,
  "legacy" boolean default false not null,
  "occurred_at" timestamp with time zone default now() not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "objective_evidence_answered_check" CHECK (answered AND selected_option IS NOT NULL OR NOT answered AND selected_option IS NULL OR legacy AND answered AND selected_option IS NULL),
  constraint "objective_evidence_days_since_due_check" CHECK (days_since_due >= 0),
  constraint "objective_evidence_pkey" PRIMARY KEY (id),
  constraint "objective_evidence_selected_option_check" CHECK (selected_option IS NULL OR selected_option >= 0),
  constraint "objective_evidence_source_check" CHECK (source = ANY (ARRAY['practice'::text, 'quiz'::text])),
  constraint "objective_evidence_unanswered_not_correct_check" CHECK (answered OR NOT is_correct)
);
create table if not exists public."question_bookmarks" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "question_id" uuid not null,
  "note" text,
  "created_at" timestamp with time zone default now() not null,
  constraint "question_bookmarks_pkey" PRIMARY KEY (id),
  constraint "question_bookmarks_user_id_question_id_key" UNIQUE (user_id, question_id)
);
create table if not exists public."question_timings" (
  "id" uuid default gen_random_uuid() not null,
  "user_id" uuid not null,
  "quiz_id" uuid not null,
  "question_id" uuid,
  "ordinal" integer default 0 not null,
  "seconds" integer not null,
  "created_at" timestamp with time zone default now() not null,
  constraint "question_timings_ordinal_sane" CHECK (ordinal >= 0 AND ordinal <= 500),
  constraint "question_timings_pkey" PRIMARY KEY (id),
  constraint "question_timings_seconds_sane" CHECK (seconds >= 0 AND seconds <= 3600)
);

-- ============ indexes ============
create index if not exists admin_audit_log_actor_idx ON public.admin_audit_log USING btree (actor_id, created_at DESC);
create index if not exists admin_audit_log_created_at_idx ON public.admin_audit_log USING btree (created_at DESC);
create index if not exists admin_audit_log_entity_idx ON public.admin_audit_log USING btree (entity, created_at DESC);
create index if not exists admin_audit_log_archive_actor_id_created_at_idx ON public.admin_audit_log_archive USING btree (actor_id, created_at DESC);
create index if not exists admin_audit_log_archive_created_at_idx ON public.admin_audit_log_archive USING btree (created_at DESC);
create index if not exists admin_audit_log_archive_entity_created_at_idx ON public.admin_audit_log_archive USING btree (entity, created_at DESC);
create index if not exists ai_correction_audit_ref_idx ON public.ai_correction USING btree (audit_ref);
create index if not exists ai_correction_user_created ON public.ai_correction USING btree (user_id, created_at DESC);
create index if not exists announcement_reads_user_idx ON public.announcement_reads USING btree (user_id);
create index if not exists idx_consent_records_user ON public.consent_records USING btree (user_id);
create index if not exists idx_content_feedback_created ON public.content_feedback USING btree (created_at DESC);
create index if not exists idx_content_feedback_status ON public.content_feedback USING btree (status, created_at DESC);
create index if not exists content_file_versions_entity_idx ON public.content_file_versions USING btree (entity_type, entity_id, slot, version DESC);
create index if not exists content_revisions_created_at_idx ON public.content_revisions USING btree (created_at DESC);
create index if not exists content_revisions_entity_idx ON public.content_revisions USING btree (entity_type, entity_id, version DESC);
create index if not exists idx_data_requests_open ON public.data_requests USING btree (status, requested_at DESC);
create UNIQUE index if not exists download_leads_email_source_key ON public.download_leads USING btree (email_normalized, source);
create index if not exists exam_dates_user_when_idx ON public.exam_dates USING btree (user_id, exam_at);
create index if not exists idx_feedback_messages_thread ON public.feedback_messages USING btree (feedback_id, created_at);
create index if not exists flashcard_progress_card_idx ON public.flashcard_progress USING btree (flashcard_id);
create index if not exists flashcard_sets_topic_idx ON public.flashcard_sets USING btree (topic_id);
create index if not exists flashcards_set_order_idx ON public.flashcards USING btree (set_id, sort_order);
create index if not exists idx_learning_objectives_topic ON public.learning_objectives USING btree (topic_id, sort_order);
create index if not exists lessons_topic_order_idx ON public.lessons USING btree (topic_id, sort_order);
create UNIQUE index if not exists mark_disputes_once_per_point ON public.mark_disputes USING btree (user_id, audit_ref, md5(question), md5(point));
create index if not exists mark_disputes_pending_idx ON public.mark_disputes USING btree (created_at DESC) WHERE (status = 'pending'::text);
create index if not exists notifications_user_created_idx ON public.notifications USING btree (user_id, created_at DESC);
create index if not exists idx_objective_evidence_user_objective_time ON public.objective_evidence USING btree (user_id, objective_id, occurred_at DESC);
create index if not exists idx_objective_evidence_user_question_time ON public.objective_evidence USING btree (user_id, question_id, occurred_at DESC);
create index if not exists idx_objective_evidence_user_time ON public.objective_evidence USING btree (user_id, occurred_at DESC);
create UNIQUE index if not exists objective_evidence_quiz_question_key ON public.objective_evidence USING btree (quiz_attempt_id, question_id) WHERE (quiz_attempt_id IS NOT NULL);
create index if not exists idx_objective_reviews_due ON public.objective_reviews USING btree (user_id, due_at);
create index if not exists paper_statements_statement_idx ON public.paper_statements USING btree (statement_id);
create index if not exists past_paper_attempts_paper_idx ON public.past_paper_attempts USING btree (paper_id, created_at DESC);
create index if not exists past_paper_attempts_user_idx ON public.past_paper_attempts USING btree (user_id, created_at DESC);
create index if not exists past_paper_link_checks_created_paper_idx ON public.past_paper_link_checks USING btree (created_paper_id);
create index if not exists past_paper_link_checks_ok_idx ON public.past_paper_link_checks USING btree (ok);
create index if not exists past_paper_link_checks_paper_idx ON public.past_paper_link_checks USING btree (paper_id);
create index if not exists past_paper_link_checks_review_idx ON public.past_paper_link_checks USING btree (review_status, slot, ok);
create UNIQUE index if not exists past_paper_link_checks_url_slot_key ON public.past_paper_link_checks USING btree (slot, url);
create index if not exists past_papers_level_idx ON public.past_papers USING btree (level);
create index if not exists past_papers_subject_level_idx ON public.past_papers USING btree (subject_slug, level);
create index if not exists past_papers_topic_idx ON public.past_papers USING btree (topic_id);
create index if not exists past_papers_year_idx ON public.past_papers USING btree (year DESC);
create index if not exists idx_practice_attempts_user ON public.practice_attempts USING btree (user_id);
create UNIQUE index if not exists profiles_email_unique_idx ON public.profiles USING btree (lower(email)) WHERE (email IS NOT NULL);
create UNIQUE index if not exists profiles_username_unique_idx ON public.profiles USING btree (lower(username)) WHERE (username IS NOT NULL);
create index if not exists idx_question_bookmarks_user ON public.question_bookmarks USING btree (user_id);
create index if not exists question_timings_user_quiz_idx ON public.question_timings USING btree (user_id, quiz_id);
create index if not exists idx_questions_objective ON public.questions USING btree (objective_id);
create index if not exists idx_questions_statement ON public.questions USING btree (statement_id);
create index if not exists questions_quiz_order_idx ON public.questions USING btree (quiz_id, sort_order);
create index if not exists quizzes_topic_idx ON public.quizzes USING btree (topic_id);
create index if not exists rate_limit_events_lookup_idx ON public.rate_limit_events USING btree (bucket, subject, created_at DESC);
create index if not exists spec_papers_subject_level_idx ON public.spec_papers USING btree (subject_level_id, sort_order);
create index if not exists stripe_events_received_idx ON public.stripe_events USING btree (received_at DESC);
create index if not exists idx_student_subject_prefs_user ON public.student_subject_prefs USING btree (user_id);
create index if not exists student_subject_prefs_level_idx ON public.student_subject_prefs USING btree (subject_level_id);
create index if not exists study_materials_paper_idx ON public.study_materials USING btree (paper_id) WHERE (paper_id IS NOT NULL);
create index if not exists study_materials_topic_type_idx ON public.study_materials USING btree (topic_id, material_type);
create UNIQUE index if not exists study_sessions_one_active ON public.study_sessions USING btree (user_id) WHERE (status = 'active'::text);
create index if not exists study_sessions_user_time ON public.study_sessions USING btree (user_id, started_at DESC);
create index if not exists idx_subscriptions_status ON public.subscriptions USING btree (status);
create index if not exists idx_subscriptions_user ON public.subscriptions USING btree (user_id);
create index if not exists subscriptions_stripe_customer_idx ON public.subscriptions USING btree (stripe_customer_id) WHERE (stripe_customer_id IS NOT NULL);
create UNIQUE index if not exists subscriptions_stripe_subscription_idx ON public.subscriptions USING btree (stripe_subscription_id) WHERE (stripe_subscription_id IS NOT NULL);
create index if not exists idx_syllabus_statements_spec ON public.syllabus_statements USING btree (spec_code, level, sort_order);
create index if not exists idx_syllabus_statements_topic ON public.syllabus_statements USING btree (topic_id);
create index if not exists syllabus_statements_level_order_idx ON public.syllabus_statements USING btree (subject_level_id, sort_order);
create index if not exists teacher_subjects_subject_id_idx ON public.teacher_subjects USING btree (subject_id);
create index if not exists topics_subject_level_id_idx ON public.topics USING btree (subject_level_id);
create UNIQUE index if not exists topics_subject_level_slug_key ON public.topics USING btree (subject_level_id, slug);
create UNIQUE index if not exists user_sessions_one_live ON public.user_sessions USING btree (user_id) WHERE (revoked_at IS NULL);
create UNIQUE index if not exists user_sessions_session_idx ON public.user_sessions USING btree (user_id, session_id);
create index if not exists user_sessions_user_time ON public.user_sessions USING btree (user_id, last_seen_at DESC);
create UNIQUE index if not exists xp_events_dedupe ON public.xp_events USING btree (user_id, tool, ref);
create index if not exists xp_events_time ON public.xp_events USING btree (created_at DESC);
create index if not exists xp_events_user_time ON public.xp_events USING btree (user_id, created_at DESC);

-- ============ foreign keys ============
alter table public."announcement_reads" drop constraint if exists "announcement_reads_announcement_id_fkey";
alter table public."announcement_reads" add constraint "announcement_reads_announcement_id_fkey" FOREIGN KEY (announcement_id) REFERENCES announcements(id) ON DELETE CASCADE;
alter table public."announcement_reads" drop constraint if exists "announcement_reads_user_id_fkey";
alter table public."announcement_reads" add constraint "announcement_reads_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."bookmarks" drop constraint if exists "bookmarks_material_id_fkey";
alter table public."bookmarks" add constraint "bookmarks_material_id_fkey" FOREIGN KEY (material_id) REFERENCES study_materials(id) ON DELETE CASCADE;
alter table public."bookmarks" drop constraint if exists "bookmarks_user_id_fkey";
alter table public."bookmarks" add constraint "bookmarks_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."consent_records" drop constraint if exists "consent_records_user_id_fkey";
alter table public."consent_records" add constraint "consent_records_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."content_feedback" drop constraint if exists "content_feedback_resolved_by_fkey";
alter table public."content_feedback" add constraint "content_feedback_resolved_by_fkey" FOREIGN KEY (resolved_by) REFERENCES auth.users(id) ON DELETE SET NULL;
alter table public."content_feedback" drop constraint if exists "content_feedback_user_id_fkey";
alter table public."content_feedback" add constraint "content_feedback_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."data_requests" drop constraint if exists "data_requests_user_id_fkey";
alter table public."data_requests" add constraint "data_requests_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."exam_dates" drop constraint if exists "exam_dates_subject_level_id_fkey";
alter table public."exam_dates" add constraint "exam_dates_subject_level_id_fkey" FOREIGN KEY (subject_level_id) REFERENCES subject_levels(id) ON DELETE SET NULL;
alter table public."exam_dates" drop constraint if exists "exam_dates_user_id_fkey";
alter table public."exam_dates" add constraint "exam_dates_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."feedback_messages" drop constraint if exists "feedback_messages_feedback_id_fkey";
alter table public."feedback_messages" add constraint "feedback_messages_feedback_id_fkey" FOREIGN KEY (feedback_id) REFERENCES content_feedback(id) ON DELETE CASCADE;
alter table public."feedback_messages" drop constraint if exists "feedback_messages_sender_id_fkey";
alter table public."feedback_messages" add constraint "feedback_messages_sender_id_fkey" FOREIGN KEY (sender_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."flashcard_progress" drop constraint if exists "flashcard_progress_flashcard_id_fkey";
alter table public."flashcard_progress" add constraint "flashcard_progress_flashcard_id_fkey" FOREIGN KEY (flashcard_id) REFERENCES flashcards(id) ON DELETE CASCADE;
alter table public."flashcard_progress" drop constraint if exists "flashcard_progress_user_id_fkey";
alter table public."flashcard_progress" add constraint "flashcard_progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."flashcard_sets" drop constraint if exists "flashcard_sets_topic_id_fkey";
alter table public."flashcard_sets" add constraint "flashcard_sets_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE SET NULL;
alter table public."flashcards" drop constraint if exists "flashcards_set_id_fkey";
alter table public."flashcards" add constraint "flashcards_set_id_fkey" FOREIGN KEY (set_id) REFERENCES flashcard_sets(id) ON DELETE CASCADE;
alter table public."homework_submissions" drop constraint if exists "homework_submissions_homework_id_fkey";
alter table public."homework_submissions" add constraint "homework_submissions_homework_id_fkey" FOREIGN KEY (homework_id) REFERENCES homework(id) ON DELETE CASCADE;
alter table public."homework_submissions" drop constraint if exists "homework_submissions_user_id_fkey";
alter table public."homework_submissions" add constraint "homework_submissions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."homework" drop constraint if exists "homework_topic_id_fkey";
alter table public."homework" add constraint "homework_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE;
alter table public."learning_objectives" drop constraint if exists "learning_objectives_topic_id_fkey";
alter table public."learning_objectives" add constraint "learning_objectives_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE;
alter table public."lesson_progress" drop constraint if exists "lesson_progress_lesson_id_fkey";
alter table public."lesson_progress" add constraint "lesson_progress_lesson_id_fkey" FOREIGN KEY (lesson_id) REFERENCES lessons(id) ON DELETE CASCADE;
alter table public."lesson_progress" drop constraint if exists "lesson_progress_user_id_fkey";
alter table public."lesson_progress" add constraint "lesson_progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."lessons" drop constraint if exists "lessons_topic_id_fkey";
alter table public."lessons" add constraint "lessons_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE;
alter table public."mark_disputes" drop constraint if exists "mark_disputes_correction_id_fkey";
alter table public."mark_disputes" add constraint "mark_disputes_correction_id_fkey" FOREIGN KEY (correction_id) REFERENCES ai_correction(id) ON DELETE SET NULL;
alter table public."mark_disputes" drop constraint if exists "mark_disputes_resolved_by_fkey";
alter table public."mark_disputes" add constraint "mark_disputes_resolved_by_fkey" FOREIGN KEY (resolved_by) REFERENCES auth.users(id) ON DELETE SET NULL;
alter table public."mark_disputes" drop constraint if exists "mark_disputes_user_id_fkey";
alter table public."mark_disputes" add constraint "mark_disputes_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."material_progress" drop constraint if exists "material_progress_material_id_fkey";
alter table public."material_progress" add constraint "material_progress_material_id_fkey" FOREIGN KEY (material_id) REFERENCES study_materials(id) ON DELETE CASCADE;
alter table public."material_progress" drop constraint if exists "material_progress_user_id_fkey";
alter table public."material_progress" add constraint "material_progress_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."notifications" drop constraint if exists "notifications_user_id_fkey";
alter table public."notifications" add constraint "notifications_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."objective_evidence" drop constraint if exists "objective_evidence_objective_id_fkey";
alter table public."objective_evidence" add constraint "objective_evidence_objective_id_fkey" FOREIGN KEY (objective_id) REFERENCES learning_objectives(id) ON DELETE CASCADE;
alter table public."objective_evidence" drop constraint if exists "objective_evidence_question_id_fkey";
alter table public."objective_evidence" add constraint "objective_evidence_question_id_fkey" FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE;
alter table public."objective_evidence" drop constraint if exists "objective_evidence_quiz_attempt_id_fkey";
alter table public."objective_evidence" add constraint "objective_evidence_quiz_attempt_id_fkey" FOREIGN KEY (quiz_attempt_id) REFERENCES quiz_attempts(id) ON DELETE SET NULL;
alter table public."objective_evidence" drop constraint if exists "objective_evidence_user_id_fkey";
alter table public."objective_evidence" add constraint "objective_evidence_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."objective_reviews" drop constraint if exists "objective_reviews_objective_id_fkey";
alter table public."objective_reviews" add constraint "objective_reviews_objective_id_fkey" FOREIGN KEY (objective_id) REFERENCES learning_objectives(id) ON DELETE CASCADE;
alter table public."objective_reviews" drop constraint if exists "objective_reviews_user_id_fkey";
alter table public."objective_reviews" add constraint "objective_reviews_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."paper_statements" drop constraint if exists "paper_statements_paper_id_fkey";
alter table public."paper_statements" add constraint "paper_statements_paper_id_fkey" FOREIGN KEY (paper_id) REFERENCES spec_papers(id) ON DELETE CASCADE;
alter table public."paper_statements" drop constraint if exists "paper_statements_statement_id_fkey";
alter table public."paper_statements" add constraint "paper_statements_statement_id_fkey" FOREIGN KEY (statement_id) REFERENCES syllabus_statements(id) ON DELETE CASCADE;
alter table public."parent_link_invites" drop constraint if exists "parent_link_invites_student_user_id_fkey";
alter table public."parent_link_invites" add constraint "parent_link_invites_student_user_id_fkey" FOREIGN KEY (student_user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."parent_student_links" drop constraint if exists "parent_student_links_parent_fk";
alter table public."parent_student_links" add constraint "parent_student_links_parent_fk" FOREIGN KEY (parent_id) REFERENCES profiles(user_id) ON DELETE CASCADE;
alter table public."parent_student_links" drop constraint if exists "parent_student_links_parent_id_fkey";
alter table public."parent_student_links" add constraint "parent_student_links_parent_id_fkey" FOREIGN KEY (parent_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."parent_student_links" drop constraint if exists "parent_student_links_student_fk";
alter table public."parent_student_links" add constraint "parent_student_links_student_fk" FOREIGN KEY (student_id) REFERENCES profiles(user_id) ON DELETE CASCADE;
alter table public."parent_student_links" drop constraint if exists "parent_student_links_student_id_fkey";
alter table public."parent_student_links" add constraint "parent_student_links_student_id_fkey" FOREIGN KEY (student_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."past_paper_attempts" drop constraint if exists "past_paper_attempts_paper_id_fkey";
alter table public."past_paper_attempts" add constraint "past_paper_attempts_paper_id_fkey" FOREIGN KEY (paper_id) REFERENCES past_papers(id) ON DELETE SET NULL;
alter table public."past_paper_attempts" drop constraint if exists "past_paper_attempts_user_id_fkey";
alter table public."past_paper_attempts" add constraint "past_paper_attempts_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."past_paper_link_checks" drop constraint if exists "past_paper_link_checks_created_paper_id_fkey";
alter table public."past_paper_link_checks" add constraint "past_paper_link_checks_created_paper_id_fkey" FOREIGN KEY (created_paper_id) REFERENCES past_papers(id) ON DELETE SET NULL;
alter table public."past_paper_link_checks" drop constraint if exists "past_paper_link_checks_paper_id_fkey";
alter table public."past_paper_link_checks" add constraint "past_paper_link_checks_paper_id_fkey" FOREIGN KEY (paper_id) REFERENCES past_papers(id) ON DELETE CASCADE;
alter table public."past_papers" drop constraint if exists "past_papers_topic_id_fkey";
alter table public."past_papers" add constraint "past_papers_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE SET NULL;
alter table public."practice_attempts" drop constraint if exists "practice_attempts_user_id_fkey";
alter table public."practice_attempts" add constraint "practice_attempts_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."profiles" drop constraint if exists "profiles_user_id_fkey";
alter table public."profiles" add constraint "profiles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."question_bookmarks" drop constraint if exists "question_bookmarks_question_id_fkey";
alter table public."question_bookmarks" add constraint "question_bookmarks_question_id_fkey" FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE CASCADE;
alter table public."question_bookmarks" drop constraint if exists "question_bookmarks_user_id_fkey";
alter table public."question_bookmarks" add constraint "question_bookmarks_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."question_timings" drop constraint if exists "question_timings_question_id_fkey";
alter table public."question_timings" add constraint "question_timings_question_id_fkey" FOREIGN KEY (question_id) REFERENCES questions(id) ON DELETE SET NULL;
alter table public."question_timings" drop constraint if exists "question_timings_quiz_id_fkey";
alter table public."question_timings" add constraint "question_timings_quiz_id_fkey" FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE;
alter table public."question_timings" drop constraint if exists "question_timings_user_id_fkey";
alter table public."question_timings" add constraint "question_timings_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."questions" drop constraint if exists "questions_objective_id_fkey";
alter table public."questions" add constraint "questions_objective_id_fkey" FOREIGN KEY (objective_id) REFERENCES learning_objectives(id) ON DELETE SET NULL;
alter table public."questions" drop constraint if exists "questions_quiz_id_fkey";
alter table public."questions" add constraint "questions_quiz_id_fkey" FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE;
alter table public."questions" drop constraint if exists "questions_statement_id_fkey";
alter table public."questions" add constraint "questions_statement_id_fkey" FOREIGN KEY (statement_id) REFERENCES syllabus_statements(id) ON DELETE SET NULL;
alter table public."quiz_attempts" drop constraint if exists "quiz_attempts_quiz_id_fkey";
alter table public."quiz_attempts" add constraint "quiz_attempts_quiz_id_fkey" FOREIGN KEY (quiz_id) REFERENCES quizzes(id) ON DELETE CASCADE;
alter table public."quiz_attempts" drop constraint if exists "quiz_attempts_user_id_fkey";
alter table public."quiz_attempts" add constraint "quiz_attempts_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."quizzes" drop constraint if exists "quizzes_topic_id_fkey";
alter table public."quizzes" add constraint "quizzes_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE;
alter table public."spec_papers" drop constraint if exists "spec_papers_subject_level_id_fkey";
alter table public."spec_papers" add constraint "spec_papers_subject_level_id_fkey" FOREIGN KEY (subject_level_id) REFERENCES subject_levels(id) ON DELETE CASCADE;
alter table public."streaks" drop constraint if exists "streaks_user_id_fkey";
alter table public."streaks" add constraint "streaks_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."student_prefs" drop constraint if exists "student_prefs_user_id_fkey";
alter table public."student_prefs" add constraint "student_prefs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."student_subject_prefs" drop constraint if exists "student_subject_prefs_subject_level_id_fkey";
alter table public."student_subject_prefs" add constraint "student_subject_prefs_subject_level_id_fkey" FOREIGN KEY (subject_level_id) REFERENCES subject_levels(id) ON DELETE CASCADE;
alter table public."student_subject_prefs" drop constraint if exists "student_subject_prefs_user_id_fkey";
alter table public."student_subject_prefs" add constraint "student_subject_prefs_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."study_materials" drop constraint if exists "study_materials_paper_id_fkey";
alter table public."study_materials" add constraint "study_materials_paper_id_fkey" FOREIGN KEY (paper_id) REFERENCES spec_papers(id) ON DELETE SET NULL;
alter table public."study_materials" drop constraint if exists "study_materials_topic_id_fkey";
alter table public."study_materials" add constraint "study_materials_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE CASCADE;
alter table public."study_plans" drop constraint if exists "study_plans_user_id_fkey";
alter table public."study_plans" add constraint "study_plans_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."study_sessions" drop constraint if exists "study_sessions_user_id_fkey";
alter table public."study_sessions" add constraint "study_sessions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."subject_levels" drop constraint if exists "subject_levels_subject_id_fkey";
alter table public."subject_levels" add constraint "subject_levels_subject_id_fkey" FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE CASCADE;
alter table public."subscriptions" drop constraint if exists "subscriptions_plan_id_fkey";
alter table public."subscriptions" add constraint "subscriptions_plan_id_fkey" FOREIGN KEY (plan_id) REFERENCES plans(id);
alter table public."subscriptions" drop constraint if exists "subscriptions_profiles_fk";
alter table public."subscriptions" add constraint "subscriptions_profiles_fk" FOREIGN KEY (user_id) REFERENCES profiles(user_id) ON DELETE CASCADE;
alter table public."subscriptions" drop constraint if exists "subscriptions_user_id_fkey";
alter table public."subscriptions" add constraint "subscriptions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."syllabus_statements" drop constraint if exists "syllabus_statements_subject_level_id_fkey";
alter table public."syllabus_statements" add constraint "syllabus_statements_subject_level_id_fkey" FOREIGN KEY (subject_level_id) REFERENCES subject_levels(id) ON DELETE SET NULL;
alter table public."syllabus_statements" drop constraint if exists "syllabus_statements_topic_id_fkey";
alter table public."syllabus_statements" add constraint "syllabus_statements_topic_id_fkey" FOREIGN KEY (topic_id) REFERENCES topics(id) ON DELETE SET NULL;
alter table public."teacher_subjects" drop constraint if exists "teacher_subjects_created_by_fkey";
alter table public."teacher_subjects" add constraint "teacher_subjects_created_by_fkey" FOREIGN KEY (created_by) REFERENCES auth.users(id) ON DELETE SET NULL;
alter table public."teacher_subjects" drop constraint if exists "teacher_subjects_subject_id_fkey";
alter table public."teacher_subjects" add constraint "teacher_subjects_subject_id_fkey" FOREIGN KEY (subject_id) REFERENCES subjects(id) ON DELETE RESTRICT;
alter table public."teacher_subjects" drop constraint if exists "teacher_subjects_user_id_fkey";
alter table public."teacher_subjects" add constraint "teacher_subjects_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."topics" drop constraint if exists "topics_subject_level_id_fkey";
alter table public."topics" add constraint "topics_subject_level_id_fkey" FOREIGN KEY (subject_level_id) REFERENCES subject_levels(id) ON DELETE SET NULL;
alter table public."user_roles" drop constraint if exists "user_roles_user_id_fkey";
alter table public."user_roles" add constraint "user_roles_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."user_sessions" drop constraint if exists "user_sessions_user_id_fkey";
alter table public."user_sessions" add constraint "user_sessions_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."xp_daily" drop constraint if exists "xp_daily_user_id_fkey";
alter table public."xp_daily" add constraint "xp_daily_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;
alter table public."xp_events" drop constraint if exists "xp_events_user_id_fkey";
alter table public."xp_events" add constraint "xp_events_user_id_fkey" FOREIGN KEY (user_id) REFERENCES auth.users(id) ON DELETE CASCADE;

-- ============ functions ============
CREATE OR REPLACE FUNCTION public.admin_question_bank(_limit integer DEFAULT 5000)
 RETURNS SETOF questions
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select q.* from public.questions q
    order by q.created_at desc
    limit greatest(1, least(coalesce(_limit, 5000), 10000));
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_quiz_questions(_quiz_id uuid)
 RETURNS SETOF questions
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select q.* from public.questions q
    where q.quiz_id = _quiz_id
    order by q.sort_order, q.created_at;
end;
$function$;

CREATE OR REPLACE FUNCTION public.admin_reauth_valid(_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1
      from auth.users u
     where u.id = _user_id
       and u.last_sign_in_at is not null
       and u.last_sign_in_at > now() - interval '24 hours'
  )
$function$;

CREATE OR REPLACE FUNCTION public.ai_marker_quota_today()
 RETURNS TABLE(marked_today integer, refusals_today integer, last_refusal_at timestamp with time zone, window_start timestamp with time zone)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _start timestamptz;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if not public.has_role(_uid, 'admin') then raise exception 'Admin only'; end if;

  _start := date_trunc('day', now() at time zone 'America/Los_Angeles') at time zone 'America/Los_Angeles';

  return query
  select
    (select count(*)::integer from public.ai_audit_log a
      where a.action = 'paper_correction' and a.provider = 'gemini' and a.created_at >= _start),
    (select count(*)::integer from public.ai_audit_log a
      where a.action = 'quota_exhausted' and a.provider = 'gemini' and a.created_at >= _start),
    (select max(a.created_at) from public.ai_audit_log a
      where a.action = 'quota_exhausted' and a.provider = 'gemini' and a.created_at >= _start),
    _start;
end;
$function$;

CREATE OR REPLACE FUNCTION public.approve_paper_candidate(p_check_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _c record;
  _title text;
  _paper_id uuid;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if not public.is_admin(_uid) then raise exception 'Admin only'; end if;

  select * into _c from public.past_paper_link_checks where id = p_check_id for update;
  if _c.id is null then raise exception 'Candidate not found'; end if;
  if _c.slot <> 'candidate' then raise exception 'Not a candidate row'; end if;
  if _c.review_status <> 'pending' then raise exception 'Already reviewed'; end if;
  if _c.year is null then raise exception 'Candidate has no year to place it in the archive'; end if;

  _title := coalesce(
    nullif(
      concat_ws(
        ' — ',
        nullif(trim(coalesce(_c.source_code, '')), ''),
        nullif(trim(regexp_replace(coalesce(_c.file_name, ''), '\.pdf$', '', 'i')), '')
      ),
      ''
    ),
    'New sitting' || case when _c.session is not null then ' ' || _c.session else '' end
  );

  -- Untagged draft: hidden from students (the student list drops rows with no
  -- topic_id) and the file is still ours to attach.
  insert into public.past_papers (title, year, session, paper_number, topic_id, subject_slug, level, paper_url, mark_scheme_url, source_url)
  values (_title, _c.year, _c.session, null, null, null, null, null, null, _c.url)
  returning id into _paper_id;

  update public.past_paper_link_checks
    set review_status = 'approved', reviewed_at = now(), reviewed_by = _uid, created_paper_id = _paper_id
    where id = p_check_id;

  perform public.audit_admin_action(
    p_action := 'approve',
    p_entity := 'past_paper_candidate',
    p_entity_id := _paper_id,
    p_entity_label := left(_title, 200),
    p_details := jsonb_build_object(
      'check_id', p_check_id,
      'url', _c.url,
      'session', _c.session,
      'year', _c.year,
      'source_code', _c.source_code
    ),
    p_actor_id := _uid,
    p_actor_username := null
  );

  return jsonb_build_object('paper_id', _paper_id, 'title', _title);
end;
$function$;

CREATE OR REPLACE FUNCTION public.archive_old_audit_entries(p_batch integer DEFAULT 5000)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_cutoff timestamptz := now() - interval '12 months';
  v_moved  integer := 0;
  v_chunk  integer;
BEGIN
  LOOP
    WITH picked AS (
      SELECT id FROM public.admin_audit_log
      WHERE created_at < v_cutoff
      ORDER BY created_at
      FOR UPDATE SKIP LOCKED
      LIMIT p_batch
    ),
    ins AS (
      INSERT INTO public.admin_audit_log_archive
      SELECT l.* FROM public.admin_audit_log l JOIN picked USING (id)
      RETURNING 1
    ),
    del AS (
      DELETE FROM public.admin_audit_log l USING picked WHERE l.id = picked.id
      RETURNING 1
    )
    SELECT count(*) INTO v_chunk FROM del;

    v_moved := v_moved + v_chunk;
    EXIT WHEN v_chunk < p_batch;
  END LOOP;
  RETURN v_moved;
END;
$function$;

CREATE OR REPLACE FUNCTION public.audit_admin_action(p_action text, p_entity text, p_entity_id uuid DEFAULT NULL::uuid, p_entity_label text DEFAULT NULL::text, p_details jsonb DEFAULT NULL::jsonb, p_actor_id uuid DEFAULT NULL::uuid, p_actor_username text DEFAULT NULL::text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_actor uuid;
  v_username text;
begin
  if p_action not in (
    'create','update','delete','approve','reject','role_change','login','download',
    'quiz_attempt','homework_submission','external_link_opened','past_paper_link_check'
  ) then
    raise exception 'audit_admin_action: invalid action %', p_action;
  end if;
  if p_entity is null or length(p_entity) > 64 then
    raise exception 'audit_admin_action: invalid entity';
  end if;

  select p.user_id, p.username into v_actor, v_username
  from public.profiles p where p.user_id = auth.uid();

  -- Service-role callers (edge functions) run without a user JWT; they must pass
  -- the acting user explicitly. Direct-JWT callers resolve via auth.uid().
  if v_actor is null then
    v_actor := p_actor_id;
    v_username := p_actor_username;
  end if;

  insert into public.admin_audit_log (actor_id, actor_username, action, entity, entity_id, entity_label, details)
  values (v_actor, v_username, p_action, p_entity, p_entity_id, p_entity_label, p_details);
end;
$function$;

CREATE OR REPLACE FUNCTION public.award_xp(p_user_id uuid, p_tool text, p_ref text, p_points integer, p_daily_cap integer, p_min_gap_seconds integer DEFAULT 0)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_today date := current_date;
  v_today_points integer;
  v_last_event timestamptz;
  v_paid integer;
begin
  if p_user_id is null or p_points is null or p_points <= 0 then
    return false;
  end if;
  if p_tool is null or p_ref is null or length(btrim(p_ref)) = 0 then
    return false;
  end if;
  -- Admins never earn XP: they aren't students and it blocks self-farming.
  if exists (select 1 from public.user_roles r where r.user_id = p_user_id and r.role = 'admin') then
    return false;
  end if;
  -- A displaced session earns nothing. A service-role caller (no auth.uid()) and
  -- an unclaimed account are unaffected, so this cannot lock anyone out.
  if auth.uid() is not null and p_user_id = auth.uid() and not public.is_live_session() then
    return false;
  end if;

  -- Dedupe: identical (user, tool, ref) already paid → no-op. The unique index,
  -- not a SELECT-then-INSERT, is what makes a simultaneous replay safe.
  insert into public.xp_events (user_id, tool, ref, points)
  values (p_user_id, p_tool, p_ref, p_points)
  on conflict (user_id, tool, ref) do nothing;

  if not found then
    return false;
  end if;

  -- Burst guard: too soon after the previous event of this tool.
  if p_min_gap_seconds > 0 then
    select max(created_at) into v_last_event from public.xp_events e
    where e.user_id = p_user_id and e.tool = p_tool and e.created_at < (select created_at from public.xp_events x where (x.user_id, x.tool, x.ref) = (p_user_id, p_tool, p_ref));
    if v_last_event is not null and now() - v_last_event < make_interval(secs => p_min_gap_seconds) then
      delete from public.xp_events where user_id = p_user_id and tool = p_tool and ref = p_ref;
      return false;
    end if;
  end if;

  -- Daily cap (points, not events — students can't game small awards).
  insert into public.xp_daily (user_id, day, tool, points) values (p_user_id, v_today, p_tool, 0)
  on conflict (user_id, day, tool) do nothing;
  select points into v_today_points from public.xp_daily
    where user_id = p_user_id and day = v_today and tool = p_tool for update;

  if v_today_points >= p_daily_cap then
    delete from public.xp_events where user_id = p_user_id and tool = p_tool and ref = p_ref;
    return false;
  end if;

  v_paid := least(p_points, p_daily_cap - v_today_points);
  update public.xp_daily set points = points + v_paid
    where user_id = p_user_id and day = v_today and tool = p_tool;
  update public.xp_events set points = v_paid
    where user_id = p_user_id and tool = p_tool and ref = p_ref;
  return v_paid > 0;
end;
$function$;

CREATE OR REPLACE FUNCTION public.browse_questions(_topic_id uuid DEFAULT NULL::uuid, _subject_level_id uuid DEFAULT NULL::uuid, _difficulty text DEFAULT NULL::text, _exam_type text DEFAULT NULL::text, _search text DEFAULT NULL::text, _limit integer DEFAULT 50, _offset integer DEFAULT 0, _ai_only boolean DEFAULT NULL::boolean)
 RETURNS TABLE(id uuid, quiz_id uuid, quiz_title text, question_text text, options jsonb, difficulty text, exam_type text, is_ai_generated boolean, topic_id uuid, topic_name text, bookmarked boolean, last_correct boolean, attempts_count integer, statement_id uuid, statement_code text, statement_title text, statement_years text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT q.id, q.quiz_id, z.title, q.question_text, q.options,
         q.difficulty, z.exam_type, z.is_ai_generated,
         t.id, t.name,
         (qb.id IS NOT NULL), pa.last_correct, COALESCE(pa.attempts_count, 0),
         q.statement_id, ss.code, ss.title, ss.syllabus_years
  FROM public.questions q
  JOIN public.quizzes z ON z.id = q.quiz_id
  LEFT JOIN public.topics t ON t.id = z.topic_id
  LEFT JOIN public.syllabus_statements ss ON ss.id = q.statement_id
  LEFT JOIN public.question_bookmarks qb ON qb.question_id = q.id AND qb.user_id = auth.uid()
  LEFT JOIN public.practice_attempts pa ON pa.question_id = q.id AND pa.user_id = auth.uid()
  WHERE z.is_published = true
    AND (_topic_id IS NULL OR z.topic_id = _topic_id)
    AND (_subject_level_id IS NULL OR t.subject_level_id = _subject_level_id)
    AND (_difficulty IS NULL OR q.difficulty = _difficulty)
    AND (_exam_type IS NULL OR z.exam_type = _exam_type)
    AND (_ai_only IS NULL OR z.is_ai_generated = _ai_only)
    AND (_search IS NULL OR _search = '' OR q.question_text ILIKE '%' || _search || '%' OR z.title ILIKE '%' || _search || '%')
  ORDER BY z.title, q.sort_order
  LIMIT GREATEST(1, LEAST(_limit, 200))
  OFFSET GREATEST(0, _offset);
$function$;

CREATE OR REPLACE FUNCTION public.can_read_study_material(_path text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select public.material_file_entitlement(auth.uid(), _path);
$function$;

CREATE OR REPLACE FUNCTION public.check_practice_answer(_question_id uuid, _selected integer)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _q record;
  _is_correct boolean;
  _prev_correct boolean;
  _first_try boolean;
  _xp integer := 0;
  _corrected boolean := false;
  _rl record;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;

  select * into _rl
    from public.consume_rate_limit('practice_check', auth.uid(), 200, 3600);
  if not _rl.allowed then
    raise exception 'You have checked 200 answers this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  select q.correct_option, q.explanation
    into _q
  from public.questions q
  join public.quizzes z on z.id = q.quiz_id
  where q.id = _question_id and z.is_published = true;

  if not found then
    raise exception 'Question not found';
  end if;

  _is_correct := _selected = _q.correct_option;

  select pa.last_correct into _prev_correct
  from public.practice_attempts pa
  where pa.user_id = auth.uid() and pa.question_id = _question_id;

  insert into public.practice_attempts (user_id, question_id, last_correct, attempts_count, last_attempt_at)
  values (auth.uid(), _question_id, _is_correct, 1, now())
  on conflict (user_id, question_id) do update
    set last_correct = excluded.last_correct,
        attempts_count = public.practice_attempts.attempts_count + 1,
        last_attempt_at = now();

  _first_try := _prev_correct is null;

  -- The evidence row is written only for a real option, not a blank or negative
  -- sentinel. The projection above still records the attempt for review.
  if _selected is not null and _selected >= 0 then
    perform public.record_objective_evidence(
      auth.uid(), _question_id, _is_correct, 'practice', _selected, true, null, now()
    );
  end if;

  if _is_correct then
    if public.award_xp(auth.uid(), 'practice', _question_id::text, 10, 100) then
      _xp := _xp + 10;
    end if;
    -- Turned a previous mistake around (never counted on a first attempt).
    if _prev_correct is false
       and public.award_xp(auth.uid(), 'mistake_fixed', _question_id::text, 15, 150) then
      _xp := _xp + 15;
      _corrected := true;
    end if;
    perform public.touch_streak(auth.uid());
  end if;

  return jsonb_build_object(
    'correct', _is_correct,
    'correct_option', _q.correct_option,
    'explanation', _q.explanation,
    'xp_earned', _xp,
    'corrected_mistake', _corrected,
    'first_attempt', _first_try
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.claim_live_session()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_uid uuid := auth.uid();
  v_session uuid := public.current_session_id();
  v_replaced integer := 0;
  v_sessions_deleted integer := 0;
  v_live public.user_sessions;
  v_blocked public.user_sessions;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;
  if v_session is null then
    -- A token without a session claim cannot be told apart from a token minted
    -- before this feature existed; refuse rather than invent a session id.
    return jsonb_build_object('ok', false, 'reason', 'no_session_claim');
  end if;

  -- A session that already hit a hard limit stays dead. A displaced session is
  -- dead too: letting it re-claim would let an old tab kick out the newer one.
  select * into v_blocked
    from public.user_sessions
   where user_id = v_uid
     and session_id = v_session
     and revoked_at is not null
     and revoked_reason in ('inactivity_timeout', 'session_timebox', 'replaced_by_new_sign_in')
   limit 1;
  if found then
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    if v_blocked.revoked_reason = 'replaced_by_new_sign_in' then
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'displaced');
    end if;
    return jsonb_build_object('ok', false, 'live', false, 'reason', v_blocked.revoked_reason);
  end if;

  -- The JWT can outlive the GoTrue session it names. If the session row is
  -- gone, this token was displaced or signed out; it must never claim again.
  if not exists (
    select 1 from auth.sessions s
     where s.id = v_session and s.user_id = v_uid
  ) then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    return jsonb_build_object('ok', false, 'live', false, 'reason', 'displaced');
  end if;

  -- Re-claiming the tab that is already live is a touch, not a replacement, but
  -- only while both clocks are still inside their limits. Check before touching
  -- `last_seen_at`, otherwise every focus would renew an idle session forever.
  select * into v_live
    from public.user_sessions
   where user_id = v_uid and revoked_at is null
   for update;

  if found and v_live.session_id = v_session then
    if v_live.created_at <= now() - interval '30 days' then
      update public.user_sessions
         set revoked_at = now(), revoked_reason = 'session_timebox'
       where id = v_live.id;
      perform public.revoke_auth_sessions(v_uid, null, v_session);
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'session_timebox');
    end if;
    if v_live.last_seen_at <= now() - interval '14 days' then
      update public.user_sessions
         set revoked_at = now(), revoked_reason = 'inactivity_timeout'
       where id = v_live.id;
      perform public.revoke_auth_sessions(v_uid, null, v_session);
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'inactivity_timeout');
    end if;
    update public.user_sessions
       set last_seen_at = now()
     where id = v_live.id;
    return jsonb_build_object('ok', true, 'session_id', v_session, 'replaced', 0, 'already_live', true);
  end if;

  -- A revoked row for this same session id would collide with the
  -- (user_id, session_id) index below; it carries no history worth keeping.
  -- Policy-expired and displaced rows were returned above, so this only removes
  -- a row that was revoked for another reason.
  delete from public.user_sessions
   where user_id = v_uid and session_id = v_session and revoked_at is not null;

  update public.user_sessions
     set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
   where user_id = v_uid and revoked_at is null;
  get diagnostics v_replaced = row_count;

  begin
    insert into public.user_sessions (user_id, session_id)
    values (v_uid, v_session)
    on conflict (user_id) where revoked_at is null
    do update set session_id = excluded.session_id,
                  created_at = now(),
                  last_seen_at = now(),
                  revoked_at = null,
                  revoked_reason = null;
  exception when unique_violation then
    -- Two claims raced; the loser revokes and retries once. One row survives.
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and revoked_at is null and session_id <> v_session;
    update public.user_sessions set last_seen_at = now()
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    if not found then
      insert into public.user_sessions (user_id, session_id)
      values (v_uid, v_session);
    end if;
  end;

  -- Keep the claiming session; every other GoTrue session on this account is
  -- terminated, and its refresh tokens disappear through the FK cascade.
  v_sessions_deleted := public.revoke_auth_sessions(v_uid, v_session, null);

  return jsonb_build_object(
    'ok', true,
    'session_id', v_session,
    'replaced', v_replaced,
    'sessions_revoked', v_sessions_deleted
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.consume_rate_limit(_bucket text, _subject uuid, _limit integer, _window_seconds integer)
 RETURNS TABLE(allowed boolean, remaining integer, retry_after integer)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  _used integer;
  _oldest timestamptz;
begin
  -- Validate the shape, not just the values: a bucket is a fixed label chosen by
  -- the server, so anything long, short or null is a programming error rather
  -- than something to silently accept.
  if _bucket is null or length(_bucket) < 3 or length(_bucket) > 64 then
    raise exception 'invalid rate-limit bucket' using errcode = '22023';
  end if;
  if _subject is null then
    raise exception 'rate limit needs a subject' using errcode = '22023';
  end if;
  if _limit is null or _limit < 1 or _limit > 10000 then
    raise exception 'invalid rate-limit limit' using errcode = '22023';
  end if;
  if _window_seconds is null or _window_seconds < 1 or _window_seconds > 86400 then
    raise exception 'invalid rate-limit window' using errcode = '22023';
  end if;

  if auth.uid() is not null and _subject <> auth.uid() then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- Keep the table bounded without a cron job: anything older than a day can
  -- never satisfy a window of at most one day, so it is dead weight.
  delete from public.rate_limit_events e
   where e.bucket = _bucket
     and e.subject = _subject
     and e.created_at < now() - interval '1 day';

  select count(*), min(e.created_at)
    into _used, _oldest
    from public.rate_limit_events e
   where e.bucket = _bucket
     and e.subject = _subject
     and e.created_at > now() - make_interval(secs => _window_seconds);

  if _used >= _limit then
    -- retry_after is when the oldest event falls out of the window, so a client
    -- can wait exactly as long as it needs to instead of guessing.
    return query
      select false,
             0,
             greatest(
               1,
               ceil(extract(epoch from (_oldest + make_interval(secs => _window_seconds)) - now()))
             )::integer;
    return;
  end if;

  insert into public.rate_limit_events (bucket, subject) values (_bucket, _subject);

  return query select true, _limit - _used - 1, 0;
end;
$function$;

CREATE OR REPLACE FUNCTION public.content_integrity_findings()
 RETURNS TABLE(category text, severity text, table_name text, row_id uuid, label text, field text, detail text, snippet text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if not public.is_admin(_uid) then raise exception 'Admin only'; end if;

  return query

  -- ── 4. Study-material titles that are pasted bodies / model scratch / bad headings ──
  select 'material_title_body_in_title'::text, 'error'::text, 'study_materials'::text, m.id,
         case
           when m.title is null or btrim(m.title) = '' then 'blank title'
           when length(btrim(coalesce(m.title, ''))) > 100 then 'title is longer than 100 characters'
           when coalesce(m.title, '') ~ '<[a-zA-Z/!]' then 'title contains an HTML tag'
           when coalesce(m.title, '') ~ '[\r\n]' then 'title contains a newline'
           when position(chr(65533) in coalesce(m.title, '')) > 0 then 'title contains the replacement character (U+FFFD)'
           when length(btrim(coalesce(m.title, ''))) > 60
             and btrim(coalesce(m.title, '')) ~ '[.!?](\s|$)' then 'title reads as a sentence, not a heading'
           when btrim(coalesce(m.title, '')) ~* '^(here(''s| is)|sure|certainly|as an ai|model answer|draft|scratch|appendix|chapter [0-9]|answer:)' then 'title reads like model or draft copy'
         end as label,
         'title'::text,
         case
           when m.title is null then 'title is null'
           when btrim(m.title) = '' then 'title is whitespace only'
           when length(btrim(coalesce(m.title, ''))) > 100 then 'title is ' || length(btrim(coalesce(m.title, ''))) || ' characters (heading, not a paragraph)'
           when coalesce(m.title, '') ~ '<[a-zA-Z/!]' then 'title contains an HTML tag'
           when coalesce(m.title, '') ~ '[\r\n]' then 'title contains a CR/LF — likely pasted body text'
           when position(chr(65533) in coalesce(m.title, '')) > 0 then 'title contains U+FFFD — a broken encoding round-trip'
           when length(btrim(coalesce(m.title, ''))) > 60
             and btrim(coalesce(m.title, '')) ~ '[.!?](\s|$)' then 'title is a ' || length(btrim(coalesce(m.title, ''))) || '-character sentence that ends in . ! or ?'
           when btrim(coalesce(m.title, '')) ~* '^(here(''s| is)|sure|certainly|as an ai|model answer|draft|scratch|appendix|chapter [0-9]|answer:)' then 'title opens with model or draft voice'
         end as detail,
         left(regexp_replace(btrim(coalesce(m.title, '')), '\s+', ' ', 'g'), 140) as snippet
    from public.study_materials m
    join public.topics t on t.id = m.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
   where
        m.title is null
     or btrim(m.title) = ''
     or length(btrim(m.title)) > 100
     or m.title ~ '<[a-zA-Z/!]'
     or m.title ~ '[\r\n]'
     or position(chr(65533) in m.title) > 0
     or (length(btrim(m.title)) > 60 and btrim(m.title) ~ '[.!?](\s|$)')
     or btrim(m.title) ~* '^(here(''s| is)|sure|certainly|as an ai|model answer|draft|scratch|appendix|chapter [0-9]|answer:)'
   order by length(m.title) desc nulls first, s.slug, sl.level, t.slug;
end;
$function$;

CREATE OR REPLACE FUNCTION public.current_session_id()
 RETURNS uuid
 LANGUAGE sql
 STABLE
AS $function$
  select nullif(auth.jwt() ->> 'session_id', '')::uuid
$function$;

CREATE OR REPLACE FUNCTION public.dismiss_paper_candidate(p_check_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _c record;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if not public.is_admin(_uid) then raise exception 'Admin only'; end if;

  select * into _c from public.past_paper_link_checks where id = p_check_id for update;
  if _c.id is null then raise exception 'Candidate not found'; end if;
  if _c.slot <> 'candidate' then raise exception 'Not a candidate row'; end if;
  if _c.review_status <> 'pending' then raise exception 'Already reviewed'; end if;

  update public.past_paper_link_checks
    set review_status = 'dismissed', reviewed_at = now(), reviewed_by = _uid
    where id = p_check_id;

  perform public.audit_admin_action(
    p_action := 'reject',
    p_entity := 'past_paper_candidate',
    p_entity_id := p_check_id,
    p_entity_label := coalesce(nullif(concat_ws(' — ', _c.source_code, _c.file_name), ''), _c.url),
    p_details := jsonb_build_object('check_id', p_check_id, 'url', _c.url, 'session', _c.session, 'year', _c.year),
    p_actor_id := _uid,
    p_actor_username := null
  );

  return jsonb_build_object('check_id', p_check_id, 'review_status', 'dismissed');
end;
$function$;

CREATE OR REPLACE FUNCTION public.enforce_user_roles_writer()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  -- No end-user JWT: service-role edge functions, SQL, and auth triggers.
  if auth.uid() is null then
    return coalesce(new, old);
  end if;

  -- A real signed-in session. Admin rows are off limits to every one of them,
  -- the owner included: admins are provisioned by SQL only.
  if (tg_op = 'DELETE' and old.role = 'admin')
     or (tg_op = 'UPDATE' and old.role = 'admin')
     or (tg_op <> 'DELETE' and new.role = 'admin') then
    raise exception 'admin role rows can only be changed by the site owner'
      using errcode = '42501';
  end if;

  if exists (
    select 1 from public.user_roles r
    where r.user_id = auth.uid() and r.role = 'admin' and r.is_approved = true
  ) then
    return coalesce(new, old);
  end if;
  raise exception 'Only approved admins can modify user roles'
    using errcode = '42501';
end;
$function$;

CREATE OR REPLACE FUNCTION public.export_my_data()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_uid uuid := auth.uid();
  v_out jsonb;
  v_table text;
  v_rows jsonb;
  -- Every public table with a user_id column, read from the catalogue rather
  -- than trusted to this list staying current (see the guard in the loop).
  v_tables text[] := array[
    'ai_audit_log', 'ai_correction', 'announcement_reads', 'bookmarks',
    'content_feedback', 'flashcard_progress', 'homework_submissions',
    'leaderboard_public', 'lesson_progress', 'material_progress',
    'notifications', 'past_paper_attempts', 'practice_attempts', 'profiles',
    'question_bookmarks', 'quiz_attempts', 'streaks', 'student_prefs',
    'student_subject_prefs', 'study_plans', 'study_sessions', 'subscriptions',
    'user_roles', 'xp_daily', 'xp_events'
  ];
begin
  if v_uid is null then
    raise exception 'export_my_data: no authenticated user';
  end if;

  v_out := jsonb_build_object(
    'exported_at', now(),
    'schema_version', 1,
    'note', 'Everything Clutch Marks holds for this account, machine-readable.'
  );

  foreach v_table in array v_tables loop
    -- Skip a table that has been dropped or renamed instead of failing the whole
    -- export: a partial copy plus an explicit error is worse for the reader than
    -- a complete copy of what exists.
    if to_regclass('public.' || v_table) is null then
      v_out := v_out || jsonb_build_object(v_table, 'missing at export time');
      continue;
    end if;
    execute format(
      'select coalesce(jsonb_agg(to_jsonb(t)), ''[]''::jsonb) from public.%I t where t.user_id = $1',
      v_table
    ) into v_rows using v_uid;
    v_out := v_out || jsonb_build_object(v_table, v_rows);
  end loop;

  -- Relationships that are not keyed by a single user_id.
  v_out := v_out || jsonb_build_object(
    'parent_student_links', coalesce((
      select jsonb_agg(to_jsonb(l)) from public.parent_student_links l
      where l.parent_id = v_uid or l.student_id = v_uid
    ), '[]'::jsonb),
    'parent_link_invites', coalesce((
      select jsonb_agg(to_jsonb(i)) from public.parent_link_invites i
      where i.student_user_id = v_uid
    ), '[]'::jsonb),
    'consent_records', coalesce((
      select jsonb_agg(to_jsonb(c)) from public.consent_records c
      where c.user_id = v_uid
    ), '[]'::jsonb),
    'data_requests', coalesce((
      select jsonb_agg(to_jsonb(d)) from public.data_requests d
      where d.user_id = v_uid
    ), '[]'::jsonb),
    -- The sign-in identity itself lives in auth.users, not in public.
    'account', (
      select jsonb_build_object(
        'email', u.email,
        'created_at', u.created_at,
        'last_sign_in_at', u.last_sign_in_at,
        'identities', coalesce((
          select jsonb_agg(jsonb_build_object('provider', i.provider, 'created_at', i.created_at))
          from auth.identities i where i.user_id = u.id
        ), '[]'::jsonb)
      )
      from auth.users u where u.id = v_uid
    )
  );

  return v_out;
end;
$function$;

CREATE OR REPLACE FUNCTION public.finish_study_session(_session_id uuid, _completed boolean DEFAULT true)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
  _xp integer := 0;
  _week_days integer;
  _goal integer;
  _goal_met boolean;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;

  perform public.set_aside_stale_study_sessions(_uid);

  select * into _row from public.study_sessions
   where id = _session_id and user_id = _uid;
  if not found then raise exception 'Session not found'; end if;

  -- A row the sweep just set aside is not completed by a stale Finish click;
  -- it stays resumable and earns no completion XP.
  if _row.status <> 'active' then
    _completed := false;
  end if;

  update public.study_sessions
     set status = case when _completed then 'completed' else 'set_aside' end,
         ended_at = now(),
         elapsed_seconds = elapsed_seconds
           + case
               when status = 'active'
                 then greatest(
                   0,
                   least(
                     greatest(planned_minutes * 60 - elapsed_seconds, 0),
                     floor(extract(epoch from (now() - started_at)))::integer
                   )
                 )
               else 0
             end
   where id = _session_id and user_id = _uid;

  if _completed and _row.status = 'active' then
    if public.award_xp(_uid, 'session', _session_id::text, 20, 40, 600) then
      _xp := 20;
    end if;
    perform public.touch_streak(_uid);
  end if;

  select count(distinct created_at::date) into _week_days
  from public.xp_events
  where user_id = _uid and created_at >= date_trunc('week', current_date)::date
    and created_at < date_trunc('week', current_date)::date + 7;

  _goal := coalesce((select weekly_goal_days from public.student_prefs where user_id = _uid), 3);
  _goal_met := public.today_goal_met(_uid);

  return jsonb_build_object(
    'xp_earned', _xp,
    'days_this_week', coalesce(_week_days, 0),
    'weekly_goal_days', _goal,
    'weekly_goal_met', coalesce(_week_days, 0) >= _goal,
    'today_goal_met', _goal_met
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.get_dashboard_counts(_level_ids uuid[] DEFAULT NULL::uuid[])
 RETURNS TABLE(topics_total integer, lessons_total integer, lessons_done integer, quizzes_total integer, questions_total integer, notes_total integer, notes_done integer, materials_total integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  WITH scope AS (
    SELECT t.id AS topic_id
    FROM public.topics t
    JOIN public.subject_levels sl ON sl.id = t.subject_level_id
    JOIN public.subjects s ON s.id = sl.subject_id
    WHERE (_level_ids IS NULL OR t.subject_level_id = ANY(_level_ids))
      AND sl.is_active
      AND s.is_active
  ),
  les AS (
    SELECT COUNT(DISTINCT l.id)::int AS total,
           COUNT(DISTINCT l.id) FILTER (WHERE lp.completed)::int AS done
    FROM scope sc
    JOIN public.lessons l ON l.topic_id = sc.topic_id
    LEFT JOIN public.lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = auth.uid()
  ),
  qz AS (
    SELECT COUNT(DISTINCT z.id)::int AS quizzes,
           COUNT(q.id)::int AS questions
    FROM scope sc
    JOIN public.quizzes z ON z.topic_id = sc.topic_id AND z.is_published
    LEFT JOIN public.questions q ON q.quiz_id = z.id
  ),
  -- "Notes" counts the same rows the /notes library lists: the two types it
  -- shows, and topic notes only. A paper note belongs to its paper's page, not
  -- to the shelf this tile links to. It used to count material_type = 'notes'
  -- only, so the tile read "0/30" while the page it links to said "0 of 60"
  -- (the library deliberately includes summaries).
  mt AS (
    SELECT COUNT(*) FILTER (WHERE m.material_type IN ('notes', 'summary'))::int AS notes,
           COUNT(*)::int AS materials,
           COUNT(*) FILTER (WHERE m.material_type IN ('notes', 'summary') AND mp.completed)::int AS notes_done
    FROM scope sc
    JOIN public.study_materials m ON m.topic_id = sc.topic_id
    LEFT JOIN public.material_progress mp ON mp.material_id = m.id AND mp.user_id = auth.uid()
    WHERE (m.paper_id IS NULL OR public.is_admin(auth.uid()))
  )
  SELECT (SELECT COUNT(*)::int FROM scope),
         les.total, les.done,
         qz.quizzes, qz.questions,
         mt.notes, mt.notes_done, mt.materials
  FROM les, qz, mt;
$function$;

CREATE OR REPLACE FUNCTION public.get_free_preview(_subject_level_id uuid DEFAULT NULL::uuid)
 RETURNS TABLE(item_id uuid, item_type text, topic_id uuid, topic_name text, title text, is_published boolean, is_ai_generated boolean, created_at timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH published_questions AS (
    SELECT q.id AS item_id,
           'question' AS item_type,
           z.topic_id,
           t.name AS topic_name,
           z.title,
           z.is_published,
           z.is_ai_generated,
           q.created_at
    FROM public.questions q
    JOIN public.quizzes z ON z.id = q.quiz_id
    LEFT JOIN public.topics t ON t.id = z.topic_id
    WHERE z.is_published = true
      AND public.has_role(auth.uid(), 'admin') IS NOT TRUE
  ),
  published_quizzes AS (
    SELECT id AS item_id,
           'quiz' AS item_type,
           topic_id,
           NULL AS topic_name,
           title,
           is_published,
           is_ai_generated,
           created_at
    FROM public.quizzes
    WHERE is_published = true
      AND public.has_role(auth.uid(), 'admin') IS NOT TRUE
  ),
  past_papers AS (
    SELECT id AS item_id,
           'past_paper' AS item_type,
           topic_id,
           NULL AS topic_name,
           title,
           false AS is_published,
           false AS is_ai_generated,
           created_at
    FROM public.past_papers
    WHERE public.has_role(auth.uid(), 'admin') IS NOT TRUE
  )
  SELECT item_id, item_type, topic_id, topic_name, title, is_published,
         is_ai_generated, created_at
  FROM (
    SELECT * FROM published_questions
    UNION ALL
    SELECT * FROM published_quizzes
    UNION ALL
    SELECT * FROM past_papers
  ) AS combined
  WHERE _subject_level_id IS NULL
     OR combined.topic_id IN (
       SELECT t.id FROM public.topics t WHERE t.subject_level_id = _subject_level_id
     )
  ORDER BY combined.created_at DESC
  LIMIT GREATEST(1, LEAST(2, (SELECT count(*) FROM (
    SELECT * FROM published_questions
    UNION ALL
    SELECT * FROM published_quizzes
    UNION ALL
    SELECT * FROM past_papers
  ) AS sub)));
$function$;

CREATE OR REPLACE FUNCTION public.get_practice_questions(_topic_id uuid, _limit integer DEFAULT 10)
 RETURNS TABLE(id uuid, quiz_id uuid, question_text text, options jsonb)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT q.id, q.quiz_id, q.question_text, q.options
  FROM public.questions q
  JOIN public.quizzes z ON z.id = q.quiz_id
  WHERE z.is_published = true
    AND z.topic_id = _topic_id
  ORDER BY random()
  LIMIT GREATEST(1, LEAST(_limit, 50));
$function$;

CREATE OR REPLACE FUNCTION public.get_practice_summary()
 RETURNS TABLE(topic_id uuid, topic_name text, total_questions bigint, answered bigint, correct bigint, attempts bigint, last_attempt_at timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH base AS (
    SELECT
      t.id AS topic_id,
      t.name AS topic_name,
      q.id AS question_id,
      pa.last_correct,
      pa.attempts_count,
      pa.last_attempt_at
    FROM public.topics t
    LEFT JOIN public.quizzes z ON z.topic_id = t.id AND z.is_published = true
    LEFT JOIN public.questions q ON q.quiz_id = z.id
    LEFT JOIN public.practice_attempts pa
      ON pa.question_id = q.id AND pa.user_id = auth.uid()
    WHERE auth.uid() IS NOT NULL
  )
  SELECT
    topic_id,
    topic_name,
    COUNT(question_id) FILTER (WHERE question_id IS NOT NULL) AS total_questions,
    COUNT(question_id) FILTER (WHERE last_attempt_at IS NOT NULL) AS answered,
    COUNT(question_id) FILTER (WHERE last_correct IS TRUE) AS correct,
    COALESCE(SUM(attempts_count), 0)::bigint AS attempts,
    MAX(last_attempt_at) AS last_attempt_at
  FROM base
  GROUP BY topic_id, topic_name
  ORDER BY topic_name;
$function$;

CREATE OR REPLACE FUNCTION public.get_profile_id(_user_id uuid)
 RETURNS uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT id FROM public.profiles WHERE user_id = _user_id LIMIT 1
$function$;

CREATE OR REPLACE FUNCTION public.get_review_questions(_subject_level_id uuid DEFAULT NULL::uuid, _mode text DEFAULT 'incorrect'::text, _limit integer DEFAULT 50)
 RETURNS TABLE(id uuid, quiz_id uuid, quiz_title text, question_text text, options jsonb, difficulty text, topic_id uuid, topic_name text, bookmarked boolean, last_correct boolean, attempts_count integer, last_attempt_at timestamp with time zone)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT q.id, q.quiz_id, z.title, q.question_text, q.options,
         q.difficulty, t.id, t.name,
         (qb.id IS NOT NULL), pa.last_correct, COALESCE(pa.attempts_count, 0), pa.last_attempt_at
  FROM public.questions q
  JOIN public.quizzes z ON z.id = q.quiz_id
  LEFT JOIN public.topics t ON t.id = z.topic_id
  LEFT JOIN public.question_bookmarks qb ON qb.question_id = q.id AND qb.user_id = auth.uid()
  LEFT JOIN public.practice_attempts pa ON pa.question_id = q.id AND pa.user_id = auth.uid()
  WHERE z.is_published = true
    AND (_subject_level_id IS NULL OR t.subject_level_id = _subject_level_id)
    AND (
      (_mode = 'bookmarked' AND qb.id IS NOT NULL)
      OR (_mode = 'incorrect' AND pa.id IS NOT NULL AND pa.last_correct = false)
      OR (_mode = 'all' AND (qb.id IS NOT NULL OR (pa.id IS NOT NULL AND pa.last_correct = false)))
    )
  ORDER BY pa.last_attempt_at DESC NULLS LAST, z.title, q.sort_order
  LIMIT GREATEST(1, LEAST(_limit, 200));
$function$;

CREATE OR REPLACE FUNCTION public.get_student_questions(_quiz_id uuid)
 RETURNS TABLE(id uuid, quiz_id uuid, question_text text, options jsonb, sort_order integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT q.id, q.quiz_id, q.question_text, q.options, q.sort_order
  FROM public.questions q
  JOIN public.quizzes z ON z.id = q.quiz_id
  WHERE q.quiz_id = _quiz_id
    AND (z.is_published = true OR public.has_role(auth.uid(), 'admin'))
  ORDER BY q.sort_order;
$function$;

CREATE OR REPLACE FUNCTION public.get_subject_progress()
 RETURNS TABLE(subject_id uuid, subject_name text, subject_slug text, subject_icon text, subject_color text, subject_level_id uuid, level subject_level, topics_count bigint, lessons_total bigint, lessons_completed bigint, materials_total bigint, materials_bookmarked bigint, quiz_attempts bigint, quiz_avg_score numeric, ai_questions_total bigint, ai_questions_answered bigint, ai_questions_correct bigint, bookmarked_questions bigint, incorrect_questions bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH lv AS (
    SELECT sl.id AS level_id, sl.level, s.id AS s_id, s.name, s.slug, s.icon, s.color
    FROM public.subject_levels sl
    JOIN public.subjects s ON s.id = sl.subject_id
    WHERE sl.is_active = true AND s.is_active = true
  ),
  tp AS (SELECT t.id AS topic_id, t.subject_level_id FROM public.topics t WHERE t.subject_level_id IS NOT NULL),
  topic_counts AS (SELECT subject_level_id, COUNT(*) AS n FROM tp GROUP BY 1),
  les AS (
    SELECT tp.subject_level_id,
           COUNT(l.id) AS total,
           COUNT(lp.id) FILTER (WHERE lp.completed) AS done
    FROM tp JOIN public.lessons l ON l.topic_id = tp.topic_id
    LEFT JOIN public.lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = auth.uid()
    GROUP BY 1
  ),
  -- Topic notes and summaries only, the same shelf the subject hub lists: a
  -- paper note is reachable from its paper's page, not from the hub, so counting
  -- it here promised material the hub does not contain. A bookmark on one is
  -- likewise not a bookmark of a hub material.
  mat AS (
    SELECT tp.subject_level_id,
           COUNT(m.id) AS total,
           COUNT(b.id) AS saved
    FROM tp JOIN public.study_materials m ON m.topic_id = tp.topic_id
    LEFT JOIN public.bookmarks b ON b.material_id = m.id AND b.user_id = auth.uid()
    WHERE (m.paper_id IS NULL OR public.is_admin(auth.uid()))
    GROUP BY 1
  ),
  qz AS (
    SELECT tp.subject_level_id,
           COUNT(qa.id) AS attempts,
           ROUND(AVG(CASE WHEN qa.total_questions > 0 THEN qa.score::numeric / qa.total_questions * 100 END), 1) AS avg_score
    FROM tp JOIN public.quizzes z ON z.topic_id = tp.topic_id
    JOIN public.quiz_attempts qa ON qa.quiz_id = z.id AND qa.user_id = auth.uid()
    GROUP BY 1
  ),
  qs AS (
    SELECT tp.subject_level_id,
           COUNT(q.id) FILTER (WHERE z.is_ai_generated) AS ai_total,
           COUNT(pa.id) FILTER (WHERE z.is_ai_generated) AS ai_answered,
           COUNT(pa.id) FILTER (WHERE z.is_ai_generated AND pa.last_correct) AS ai_correct,
           COUNT(qb.id) AS saved_q,
           COUNT(pa.id) FILTER (WHERE pa.last_correct = false) AS wrong_q
    FROM tp
    JOIN public.quizzes z ON z.topic_id = tp.topic_id AND z.is_published = true
    JOIN public.questions q ON q.quiz_id = z.id
    LEFT JOIN public.practice_attempts pa ON pa.question_id = q.id AND pa.user_id = auth.uid()
    LEFT JOIN public.question_bookmarks qb ON qb.question_id = q.id AND qb.user_id = auth.uid()
    GROUP BY 1
  )
  SELECT lv.s_id, lv.name, lv.slug, lv.icon, lv.color, lv.level_id, lv.level,
         COALESCE(topic_counts.n, 0),
         COALESCE(les.total, 0), COALESCE(les.done, 0),
         COALESCE(mat.total, 0), COALESCE(mat.saved, 0),
         COALESCE(qz.attempts, 0), COALESCE(qz.avg_score, 0),
         COALESCE(qs.ai_total, 0), COALESCE(qs.ai_answered, 0),
         COALESCE(qs.ai_correct, 0), COALESCE(qs.saved_q, 0), COALESCE(qs.wrong_q, 0)
  FROM lv
  LEFT JOIN topic_counts ON topic_counts.subject_level_id = lv.level_id
  LEFT JOIN les ON les.subject_level_id = lv.level_id
  LEFT JOIN mat ON mat.subject_level_id = lv.level_id
  LEFT JOIN qz ON qz.subject_level_id = lv.level_id
  LEFT JOIN qs ON qs.subject_level_id = lv.level_id
  WHERE auth.uid() IS NOT NULL
  ORDER BY lv.name, lv.level;
$function$;

CREATE OR REPLACE FUNCTION public.grade_quiz(_quiz_id uuid, _answers jsonb, _submission_file_url text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select public.grade_quizzes(array[_quiz_id], _answers, _submission_file_url);
$function$;

CREATE OR REPLACE FUNCTION public.grade_quizzes(_quiz_ids uuid[], _answers jsonb, _submission_file_url text DEFAULT NULL::text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _user_id uuid := auth.uid();
  _correct integer := 0;
  _total integer := 0;
  _quiz_correct integer;
  _quiz_total integer;
  _quiz_id uuid;
  _q record;
  _selected integer;
  _attempt_id uuid := null;
  _results jsonb := '[]'::jsonb;
  _xp integer := 0;
  _rl record;
begin
  if _user_id is null then raise exception 'Not authenticated'; end if;
  if _quiz_ids is null or coalesce(array_length(_quiz_ids, 1), 0) = 0 then
    raise exception 'No quizzes to mark';
  end if;

  -- One submission is one submission: the whole thing costs one unit of the
  -- hourly budget, not one per quiz.
  select * into _rl
    from public.consume_rate_limit('quiz_grade', _user_id, 60, 3600);
  if not _rl.allowed then
    raise exception 'You have submitted 60 quizzes this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  -- `distinct` because a caller that passes one id twice must not be charged
  -- twice or write two attempt rows for the same quiz.
  for _quiz_id in select distinct t.qid from unnest(_quiz_ids) as t(qid) loop
    _quiz_correct := 0;
    _quiz_total := 0;

    -- First pass: grade this quiz and collect its results.
    for _q in
      select q.id, q.correct_option, q.explanation, q.options, q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
      where q.quiz_id = _quiz_id
        and (z.is_published = true or public.has_role(_user_id, 'admin'))
      order by q.sort_order
    loop
      _quiz_total := _quiz_total + 1;
      _selected := (_answers->>(_q.id::text))::integer;
      if _selected = _q.correct_option then
        _quiz_correct := _quiz_correct + 1;
        if public.award_xp(_user_id, 'quiz', _q.id::text, 20, 200) then
          _xp := _xp + 20;
        end if;
      end if;
      _results := _results || jsonb_build_object(
        'question_id', _q.id,
        'selected', _selected,
        'correct_option', _q.correct_option,
        'explanation', _q.explanation,
        'options', _q.options
      );
    end loop;

    _correct := _correct + _quiz_correct;
    _total := _total + _quiz_total;

    if _quiz_total > 0 then
      insert into public.quiz_attempts (
        quiz_id, user_id, score, total_questions, submission_file_url, answers, completed_at
      )
      values (
        _quiz_id, _user_id, _quiz_correct, _quiz_total, _submission_file_url,
        -- This quiz's own submitted keys, so a multi-quiz submission does not
        -- copy the other quizzes' answers into every attempt row.
        (select jsonb_agg(jsonb_build_object('question_id', k, 'selected', (_answers->>k)::integer))
           from jsonb_object_keys(_answers) k
          where k in (select q.id::text from public.questions q where q.quiz_id = _quiz_id)),
        now()
      )
      returning id into _attempt_id;
      perform public.touch_streak(_user_id);

      -- Second pass: write the review projection for every answered question,
      -- and the mastery ledger only for answered questions in a published quiz.
      -- A blank (-1) remains in practice_attempts but produces no evidence.
      for _q in
        select q.id, q.correct_option, q.objective_id
        from public.questions q
        join public.quizzes z on z.id = q.quiz_id
        where q.quiz_id = _quiz_id
          and (z.is_published = true or public.has_role(_user_id, 'admin'))
        order by q.sort_order
      loop
        _selected := (_answers->>(_q.id::text))::integer;
        if _selected is not null then
          insert into public.practice_attempts (user_id, question_id, last_correct, attempts_count, last_attempt_at)
          values (_user_id, _q.id, (_selected = _q.correct_option), 1, now())
          on conflict (user_id, question_id) do update
            set last_correct = excluded.last_correct,
                attempts_count = public.practice_attempts.attempts_count + 1,
                last_attempt_at = now();

          if _selected >= 0 then
            perform public.record_objective_evidence(
              _user_id, _q.id, (_selected = _q.correct_option), 'quiz',
              _selected, true, _attempt_id, now()
            );
          end if;
        end if;
      end loop;
    end if;
  end loop;

  return jsonb_build_object(
    'correct', _correct,
    'total', _total,
    'attempt_id', _attempt_id,
    'xp_earned', _xp,
    'results', _results
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.handle_new_user()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_parent_email text;
  v_parent_user uuid;
  v_full_name text;
  v_avatar text;
  v_privacy_version text;
  v_terms_version text;
  v_username text;
BEGIN
  -- Google sends `name`; the signup form sends `full_name`. Prefer the explicit
  -- full name, then Google's, then the email prefix so a name is always shown.
  v_full_name := COALESCE(
    NULLIF(btrim(COALESCE(NEW.raw_user_meta_data->>'full_name', '')), ''),
    NULLIF(btrim(COALESCE(NEW.raw_user_meta_data->>'name', '')), ''),
    split_part(COALESCE(NEW.email, ''), '@', 1)
  );
  v_avatar := NULLIF(btrim(COALESCE(
    NEW.raw_user_meta_data->>'avatar_url',
    NEW.raw_user_meta_data->>'picture',
    ''
  )), '');

  -- Username claimed at signup (students only; a parent or Google sign-up
  -- simply sends none, and the account stays email-only).
  v_username := public.username_sanitize(NEW.raw_user_meta_data->>'username');
  -- Taken (case-insensitively): keep their choice readable and add a short,
  -- id-derived suffix rather than raising on the unique index.
  IF v_username IS NOT NULL
     AND EXISTS (SELECT 1 FROM public.profiles p WHERE lower(p.username) = v_username) THEN
    v_username := left(v_username, 26) || '-' || left(replace(NEW.id::text, '-', ''), 5);
  END IF;

  BEGIN
    INSERT INTO public.profiles (user_id, full_name, username, email, avatar_url)
    VALUES (
      NEW.id,
      v_full_name,
      v_username,
      NEW.email,
      v_avatar
    );
  EXCEPTION WHEN unique_violation THEN
    -- Two sign-ups claiming the same handle can both pass the EXISTS check
    -- above; the index is what actually decides. Retry once with the suffix so
    -- the loser still gets an account, and let any other collision (a duplicate
    -- email, an existing profile) surface as before.
    IF v_username IS NULL THEN
      RAISE;
    END IF;
    v_username := left(v_username, 26) || '-' || left(replace(NEW.id::text, '-', ''), 5);
    INSERT INTO public.profiles (user_id, full_name, username, email, avatar_url)
    VALUES (
      NEW.id,
      v_full_name,
      v_username,
      NEW.email,
      v_avatar
    );
  END;

  -- PDPL: record which privacy/terms version this account accepted, and when the
  -- server accepted it. Absent for provider sign-ups (Google) and for accounts an
  -- admin provisions, which is itself the honest record — nothing was ticked.
  v_privacy_version := NULLIF(btrim(COALESCE(NEW.raw_user_meta_data->'consent'->>'privacy_version', '')), '');
  v_terms_version := NULLIF(btrim(COALESCE(NEW.raw_user_meta_data->'consent'->>'terms_version', '')), '');
  IF v_privacy_version IS NOT NULL THEN
    INSERT INTO public.consent_records (user_id, kind, document_version)
    VALUES (NEW.id, 'privacy', left(v_privacy_version, 64))
    ON CONFLICT DO NOTHING;
  END IF;
  IF v_terms_version IS NOT NULL THEN
    INSERT INTO public.consent_records (user_id, kind, document_version)
    VALUES (NEW.id, 'terms', left(v_terms_version, 64))
    ON CONFLICT DO NOTHING;
  END IF;

  -- SECURITY: Never trust client-sent role. Everyone starts as a student on the
  -- free plan; only admins can elevate roles afterwards. The ONLY public
  -- elevation is self-registering as a parent (limited view of linked
  -- children); 'admin' in public metadata is ignored — manage-accounts
  -- provisions admins with a verified service-role update after creation.
  INSERT INTO public.user_roles (user_id, role, is_approved)
  VALUES (NEW.id, 'student', true);

  IF COALESCE(NEW.raw_user_meta_data->>'role', '') = 'parent' THEN
    UPDATE public.user_roles SET role = 'parent' WHERE user_id = NEW.id;
  END IF;

  -- Optional parent email at student signup: link instantly if the parent
  -- account exists, otherwise park an invite that auto-links on parent signup.
  -- (Variables carry a v_ prefix — bare `parent_email` collides with the
  -- parent_link_invites column in the statements below and breaks signup.)
  v_parent_email := lower(btrim(COALESCE(NEW.raw_user_meta_data->>'parent_email', '')));
  IF v_parent_email <> '' AND NEW.email IS NOT NULL AND lower(NEW.email) <> v_parent_email THEN
    SELECT p.user_id INTO v_parent_user
    FROM public.profiles p
    JOIN public.user_roles r ON r.user_id = p.user_id AND r.role = 'parent'
    WHERE lower(p.email) = v_parent_email
    LIMIT 1;

    IF v_parent_user IS NOT NULL THEN
      INSERT INTO public.parent_student_links (parent_id, student_id)
      VALUES (v_parent_user, NEW.id)
      ON CONFLICT DO NOTHING;
    ELSE
      INSERT INTO public.parent_link_invites (parent_email, student_user_id)
      VALUES (v_parent_email, NEW.id)
      ON CONFLICT DO NOTHING;
    END IF;
  END IF;

  -- Parent side: adopt any parked invites addressed to this email (a parent
  -- registering after their child already signed up).
  IF lower(COALESCE(NEW.email, '')) <> '' THEN
    INSERT INTO public.parent_student_links (parent_id, student_id)
    SELECT NEW.id, i.student_user_id
    FROM public.parent_link_invites i
    WHERE i.parent_email = lower(NEW.email)
    ON CONFLICT DO NOTHING;

    DELETE FROM public.parent_link_invites
    WHERE parent_link_invites.parent_email = lower(NEW.email);
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.has_active_plan(_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select
    exists (
      select 1 from public.user_roles
       where user_id = _user_id
         and role = 'admin'
         and is_approved = true
    )
    or exists (
      select 1 from public.subscriptions
       where user_id = _user_id
         and (
           -- Access as normal, plus a short overrun so a webhook that arrives a
           -- few hours late cannot lock a paying student out mid-evening.
           (status in ('active', 'trialing')
             and (ends_at is null or ends_at > now() - interval '3 days'))
           -- A failed renewal Stripe is still retrying. Capped, so a card that
           -- never recovers does eventually end the plan.
           or (status = 'past_due'
             and coalesce(ends_at, updated_at) > now() - interval '3 days')
         )
    );
$function$;

CREATE OR REPLACE FUNCTION public.has_active_subscription(p_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.subscriptions
    where user_id = p_user_id
      and (
        (status in ('active', 'trialing')
          and (ends_at is null or ends_at > now() - interval '3 days'))
        or (status = 'past_due'
          and coalesce(ends_at, updated_at) > now() - interval '3 days')
      )
  );
$function$;

CREATE OR REPLACE FUNCTION public.has_role(_user_id uuid, _role app_role)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.user_roles
    WHERE user_id = _user_id AND role = _role
  )
$function$;

CREATE OR REPLACE FUNCTION public.heartbeat_study_session()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;

  update public.study_sessions
     set last_activity_at = now()
   where user_id = _uid
     and status = 'active'
  returning * into _row;

  -- No active row is a normal answer, not an error: the session was finished,
  -- paused, or retired by the sweep, and the card should simply stop relying on
  -- it. Reporting it as ok:false keeps a caller from mistaking the silence for
  -- success.
  if _row.id is null then
    return jsonb_build_object('ok', false);
  end if;

  return jsonb_build_object(
    'ok', true,
    'id', _row.id,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds,
    'last_activity_at', _row.last_activity_at
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.i_am_parent()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
    select 1 from public.user_roles
    where user_id = auth.uid() and role = 'parent'
  );
$function$;

CREATE OR REPLACE FUNCTION public.is_aal2()
 RETURNS boolean
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select public.request_aal() = 'aal2'
$function$;

CREATE OR REPLACE FUNCTION public.is_admin(_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select public.has_role(_user_id, 'admin'::app_role)
     and public.is_aal2()
     and public.admin_reauth_valid(_user_id)
$function$;

CREATE OR REPLACE FUNCTION public.is_linked_parent(_parent_auth_id uuid, _student_auth_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  SELECT EXISTS (
    SELECT 1 FROM public.parent_student_links
    WHERE parent_id = _parent_auth_id AND student_id = _student_auth_id
  )
$function$;

CREATE OR REPLACE FUNCTION public.is_live_session()
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select case
    when auth.uid() is null then true
    when public.current_session_id() is null then true
    else
      exists (
        select 1 from auth.sessions s
         where s.id = public.current_session_id()
           and s.user_id = auth.uid()
      )
      and not exists (
        select 1 from public.user_sessions s
         where s.user_id = auth.uid()
           and s.session_id = public.current_session_id()
           and s.revoked_at is not null
           and s.revoked_reason in ('inactivity_timeout', 'session_timebox')
      )
      and (
        not exists (
          select 1 from public.user_sessions s
           where s.user_id = auth.uid() and s.revoked_at is null
        )
        or exists (
          select 1 from public.user_sessions s
           where s.user_id = auth.uid()
             and s.revoked_at is null
             and s.session_id = public.current_session_id()
             and s.created_at > now() - interval '30 days'
             and s.last_seen_at > now() - interval '14 days'
        )
      )
  end
$function$;

CREATE OR REPLACE FUNCTION public.lesson_bodies(_ids uuid[])
 RETURNS TABLE(id uuid, content text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select l.id, l.content
    from public.lessons l
   where l.id = any(_ids)
     and (
       public.has_active_plan(auth.uid())
       or public.is_admin(auth.uid())
       or exists (
         select 1 from public.topics t
          where t.id = l.topic_id
            and public.teacher_covers_level(auth.uid(), t.subject_level_id)
       )
     );
$function$;

CREATE OR REPLACE FUNCTION public.lesson_is_free(_lesson_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with target as (
    select l.id, t.subject_level_id
      from public.lessons l
      join public.topics t on t.id = l.topic_id
     where l.id = _lesson_id
  ),
  pick as (
    select l.id
      from target x
      join public.topics t on t.subject_level_id = x.subject_level_id
      join public.lessons l on l.topic_id = t.id
     order by t.sort_order nulls first, t.id::text, l.sort_order nulls first, l.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
$function$;

CREATE OR REPLACE FUNCTION public.link_student_by_email(p_email text)
 RETURNS uuid
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _student uuid;
  _own_email text;
begin
  if _uid is null then
    raise exception 'Not authenticated';
  end if;
  if not public.has_role(_uid, 'parent') then
    raise exception 'Parent only';
  end if;
  if coalesce(btrim(p_email), '') = '' then
    raise exception 'An email is required';
  end if;

  select lower(coalesce(email, '')) into _own_email from public.profiles where user_id = _uid;
  if lower(btrim(p_email)) = _own_email then
    raise exception 'That is your own email';
  end if;

  -- Equality on lower(), never ILIKE: an email local part may contain `_`,
  -- which SQL LIKE reads as "any single character". Exact match also means the
  -- caller learns nothing unless they already know the whole address.
  select p.user_id into _student
  from public.profiles p
  where lower(p.email) = lower(btrim(p_email))
    and exists (
      select 1 from public.user_roles r
      where r.user_id = p.user_id and r.role = 'student'
    )
  limit 1;

  if _student is null then
    return null;
  end if;

  if exists (
    select 1 from public.parent_student_links l
    where l.parent_id = _uid and l.student_id = _student
  ) then
    return _student;
  end if;

  insert into public.parent_student_links (parent_id, student_id)
  values (_uid, _student);

  return _student;
end;
$function$;

CREATE OR REPLACE FUNCTION public.log_student_activity()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_actor  text;
  v_label  text;
  v_action text;
  v_entity text;
  v_details jsonb;
BEGIN
  SELECT p.username INTO v_actor FROM public.profiles p WHERE p.user_id = NEW.user_id;

  IF TG_TABLE_NAME = 'quiz_attempts' THEN
    SELECT q.title INTO v_label FROM public.quizzes q WHERE q.id = NEW.quiz_id;
    v_action := 'quiz_attempt';
    v_entity := 'quiz_attempt';
    v_details := jsonb_build_object(
      'score', NEW.score,
      'total_questions', NEW.total_questions,
      'percentage', CASE WHEN NEW.total_questions > 0
                         THEN round((NEW.score::numeric / NEW.total_questions) * 100, 1)
                         ELSE NULL END,
      'completed_at', NEW.completed_at
    );
  ELSIF TG_TABLE_NAME = 'homework_submissions' THEN
    SELECT h.title INTO v_label FROM public.homework h WHERE h.id = NEW.homework_id;
    v_action := 'homework_submission';
    v_entity := 'homework_submission';
    v_details := jsonb_build_object(
      'status', NEW.status,
      'has_file', (NEW.file_url IS NOT NULL),
      'submitted_at', NEW.submitted_at
    );
  END IF;

  INSERT INTO public.admin_audit_log (actor_id, actor_username, action, entity, entity_id, entity_label, details)
  VALUES (
    NEW.user_id,
    COALESCE(v_actor, 'unknown'),
    v_action,
    v_entity,
    NEW.id,
    COALESCE(v_label, NEW.id::text),
    v_details
  );

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.lookup_student_for_linking(p_email text)
 RETURNS TABLE(user_id uuid, full_name text)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if auth.uid() is null then
    raise exception 'Not authenticated';
  end if;
  -- A parent, not an admin: this is the dashboard's own form. Admins read
  -- profiles through their own policy and never need this.
  if not public.has_role(auth.uid(), 'parent') then
    raise exception 'Parent only';
  end if;
  if coalesce(btrim(p_email), '') = '' then
    return;
  end if;

  -- Equality on lower(), not ILIKE: an email local part may contain `_`, which
  -- SQL LIKE reads as "any single character". Exact match also means the caller
  -- learns nothing unless they already know the whole address.
  return query
    select p.user_id, p.full_name
    from public.profiles p
    where lower(p.email) = lower(btrim(p_email))
      and exists (
        select 1 from public.user_roles r
        where r.user_id = p.user_id and r.role = 'student'
      )
    limit 1;
end;
$function$;

CREATE OR REPLACE FUNCTION public.material_file_entitlement(_user_id uuid, _path text)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with target as (
    select t.subject_level_id
      from public.study_materials m
      left join public.topics t on t.id = m.topic_id
     where m.file_url = _path
        or m.preview_url = _path
        or right(m.file_url, length(_path) + 1) = '/' || _path
        or right(m.preview_url, length(_path) + 1) = '/' || _path
    union
    select t.subject_level_id
      from public.content_file_versions v
      join public.study_materials m on m.id = v.entity_id
      left join public.topics t on t.id = m.topic_id
     where v.bucket = 'study-materials'
       and v.entity_type = 'material'
       and (v.file_path = _path or right(v.file_path, length(_path) + 1) = '/' || _path)
  )
  select
    _user_id is not null
    and (
      exists (
        select 1
          from public.user_roles
         where user_id = _user_id
           and role = 'admin'
           and is_approved = true
      )
      or (
        exists (select 1 from target)
        and (
          public.has_active_plan(_user_id)
          or exists (
            select 1
              from target
             where subject_level_id is not null
               and public.teacher_covers_level(_user_id, subject_level_id)
          )
        )
      )
    );
$function$;

CREATE OR REPLACE FUNCTION public.my_next_objective()
 RETURNS TABLE(action text, subject_slug text, level text, topic_id uuid, topic_slug text, topic_name text, objective_id uuid, code text, statement text, checks integer, attempted integer, correct integer, state text, stage integer, due_at timestamp with time zone, overdue boolean, confidence text, confidence_rank integer, evidence_count integer, days_with_evidence integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select case
           when m.overdue then 'review'
           when m.state = 'working' then 'practise'
           when m.state = 'not_started' then 'start'
           else 'review'
         end as action,
         m.subject_slug, m.level, m.topic_id, m.topic_slug, m.topic_name,
         m.objective_id, m.code, m.statement,
         m.checks, m.attempted, m.correct, m.state, m.stage, m.due_at, m.overdue,
         m.confidence, m.confidence_rank, m.evidence_count, m.days_with_evidence
    from public.my_objective_mastery() m
   where m.checks > 0
     and (
       not exists (
         select 1
           from public.student_subject_prefs p
          where p.user_id = auth.uid()
       )
       or exists (
         select 1
           from public.student_subject_prefs p
           join public.topics t on t.subject_level_id = p.subject_level_id
          where p.user_id = auth.uid()
            and t.id = m.topic_id
       )
     )
   order by (case when m.overdue then 0 else 1 end),
            (case when m.overdue then now() - m.due_at else interval '0' end) desc,
            (case m.state when 'working' then 0 when 'not_started' then 1 else 2 end),
            (case when m.state = 'mastered' then m.confidence_rank else 0 end),
            (case when m.attempted > 0 then m.correct::numeric / greatest(m.checks, 1) else 1 end),
            m.last_reviewed_at asc nulls first,
            m.code
   limit 1;
$function$;

CREATE OR REPLACE FUNCTION public.my_objective_evidence(_objective_id uuid, _limit integer DEFAULT 20)
 RETURNS TABLE(question_id uuid, question_text text, difficulty text, source text, selected_option integer, is_correct boolean, delayed boolean, legacy boolean, occurred_at timestamp with time zone)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select e.question_id,
         q.question_text,
         e.difficulty,
         e.source,
         e.selected_option,
         e.is_correct,
         e.delayed,
         e.legacy,
         e.occurred_at
    from public.objective_evidence e
    join public.questions q on q.id = e.question_id
    join public.quizzes z on z.id = q.quiz_id
   where e.user_id = auth.uid()
     and e.objective_id = _objective_id
     and z.is_published = true
   order by e.occurred_at desc, e.id desc
   limit greatest(1, least(50, coalesce(_limit, 20)));
$function$;

CREATE OR REPLACE FUNCTION public.my_objective_evidence_stats()
 RETURNS TABLE(objective_id uuid, checks integer, evidence_count integer, seen integer, current_correct integer, days_with_evidence integer, span_days integer, spaced_correct_checks integer, delayed_correct integer, first_evidence_at timestamp with time zone, last_evidence_at timestamp with time zone, confidence text, confidence_rank integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with published_questions as (
    select q.id as question_id, q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
     where z.is_published = true
       and q.objective_id is not null
  ),
  checks as (
    select objective_id, count(*)::integer as checks
      from published_questions
     group by objective_id
  ),
  evidence as (
    select e.id,
           e.objective_id,
           e.question_id,
           e.is_correct,
           e.legacy,
           e.delayed,
           e.occurred_at
      from public.objective_evidence e
      join published_questions p on p.question_id = e.question_id
     where e.user_id = auth.uid()
  ),
  aggregate as (
    select objective_id,
           count(*)::integer as evidence_count,
           count(distinct question_id)::integer as seen,
           count(*) filter (
             where not legacy and delayed and is_correct
           )::integer as delayed_correct,
           min(occurred_at) as first_evidence_at,
           max(occurred_at) as last_evidence_at,
           count(distinct ((occurred_at at time zone 'UTC')::date)) filter (
             where not legacy
           )::integer as days_with_evidence,
           coalesce(
             max((occurred_at at time zone 'UTC')::date) filter (where not legacy)
             - min((occurred_at at time zone 'UTC')::date) filter (where not legacy),
             0
           )::integer as span_days
      from evidence
     group by objective_id
  ),
  latest as (
    select distinct on (question_id)
           question_id, objective_id, is_correct
      from evidence
     order by question_id, occurred_at desc, id desc
  ),
  current as (
    select objective_id, count(*) filter (where is_correct)::integer as current_correct
      from latest
     group by objective_id
  ),
  spaced as (
    select distinct e.objective_id, e.question_id
      from evidence e
      join evidence previous
        on previous.question_id = e.question_id
       and previous.occurred_at < e.occurred_at
     where e.is_correct
       and not e.legacy
       and not previous.legacy
       and e.occurred_at - previous.occurred_at >= interval '24 hours'
  ),
  spaced_counts as (
    select objective_id, count(*)::integer as spaced_correct_checks
      from spaced
     group by objective_id
  ),
  metrics as (
    select o.id as objective_id,
           coalesce(c.checks, 0)::integer as checks,
           coalesce(a.evidence_count, 0)::integer as evidence_count,
           coalesce(a.seen, 0)::integer as seen,
           coalesce(cur.current_correct, 0)::integer as current_correct,
           coalesce(a.days_with_evidence, 0)::integer as days_with_evidence,
           coalesce(a.span_days, 0)::integer as span_days,
           coalesce(sc.spaced_correct_checks, 0)::integer as spaced_correct_checks,
           coalesce(a.delayed_correct, 0)::integer as delayed_correct,
           a.first_evidence_at,
           a.last_evidence_at
      from public.learning_objectives o
      left join checks c on c.objective_id = o.id
      left join aggregate a on a.objective_id = o.id
      left join current cur on cur.objective_id = o.id
      left join spaced_counts sc on sc.objective_id = o.id
  ),
  bands as (
    select m.*,
           case
             when m.evidence_count = 0 then 'none'
             when m.seen = m.checks
               and m.current_correct = m.checks
               and m.days_with_evidence >= 3
               and m.span_days >= 7
               and m.spaced_correct_checks = m.checks
               and m.delayed_correct >= 1 then 'high'
             when m.seen = m.checks
               and m.days_with_evidence >= 2
               and m.spaced_correct_checks >= 1 then 'medium'
             else 'low'
           end as confidence
      from metrics m
  )
  select objective_id, checks, evidence_count, seen, current_correct,
         days_with_evidence, span_days, spaced_correct_checks, delayed_correct,
         first_evidence_at, last_evidence_at, confidence,
         case confidence
           when 'none' then 0
           when 'low' then 1
           when 'medium' then 2
           else 3
         end as confidence_rank
    from bands;
$function$;

CREATE OR REPLACE FUNCTION public.my_objective_mastery()
 RETURNS TABLE(subject_slug text, level text, topic_id uuid, topic_slug text, topic_name text, objective_id uuid, code text, statement text, sort_order integer, checks integer, attempted integer, correct integer, state text, stage integer, due_at timestamp with time zone, overdue boolean, last_reviewed_at timestamp with time zone, evidence_count integer, spaced_correct_checks integer, days_with_evidence integer, first_evidence_at timestamp with time zone, last_evidence_at timestamp with time zone, delayed_correct integer, confidence text, confidence_rank integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select s.slug as subject_slug,
         sl.level::text as level,
         t.id as topic_id,
         t.slug as topic_slug,
         t.name as topic_name,
         o.id as objective_id,
         o.code,
         o.statement,
         o.sort_order,
         coalesce(st.checks, 0),
         coalesce(st.seen, 0),
         coalesce(st.current_correct, 0),
         case
           when coalesce(st.seen, 0) = 0 then 'not_started'
           when coalesce(st.checks, 0) > 0
             and coalesce(st.current_correct, 0) >= st.checks then 'mastered'
           else 'working'
         end,
         coalesce(r.stage, 0),
         r.due_at,
         (r.due_at is not null and r.due_at <= now()),
         r.last_reviewed_at,
         coalesce(st.evidence_count, 0),
         coalesce(st.spaced_correct_checks, 0),
         coalesce(st.days_with_evidence, 0),
         st.first_evidence_at,
         st.last_evidence_at,
         coalesce(st.delayed_correct, 0),
         coalesce(st.confidence, 'none'),
         coalesce(st.confidence_rank, 0)
    from public.learning_objectives o
    join public.topics t on t.id = o.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    left join public.my_objective_evidence_stats() st on st.objective_id = o.id
    left join public.objective_reviews r
      on r.objective_id = o.id and r.user_id = auth.uid()
   order by s.slug, sl.level, t.name, o.sort_order, o.code;
$function$;

CREATE OR REPLACE FUNCTION public.my_session_state()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_uid uuid := auth.uid();
  v_session uuid := public.current_session_id();
  v_live public.user_sessions;
  v_blocked public.user_sessions;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;
  if v_session is null then
    return jsonb_build_object('ok', false, 'reason', 'no_session_claim');
  end if;

  select * into v_blocked
    from public.user_sessions
   where user_id = v_uid
     and session_id = v_session
     and revoked_at is not null
     and revoked_reason in ('inactivity_timeout', 'session_timebox')
   limit 1;
  if found then
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', v_blocked.revoked_reason);
  end if;

  -- A signed-out or displaced JWT can still poll with its access token. If the
  -- GoTrue session is gone, report the displacement and retire any stale row.
  if not exists (
    select 1 from auth.sessions s
     where s.id = v_session and s.user_id = v_uid
  ) then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
  end if;

  select * into v_live
    from public.user_sessions
   where user_id = v_uid and revoked_at is null
   limit 1;

  if not found then
    return jsonb_build_object('ok', true, 'live', true, 'unclaimed', true);
  end if;

  if v_live.session_id <> v_session then
    -- Keep the newer live session; terminate only this displaced tab's.
    perform public.revoke_auth_sessions(v_uid, v_live.session_id, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
  end if;

  if v_live.created_at <= now() - interval '30 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'session_timebox'
     where id = v_live.id;
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'session_timebox');
  end if;

  if v_live.last_seen_at <= now() - interval '14 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'inactivity_timeout'
     where id = v_live.id;
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'inactivity_timeout');
  end if;

  update public.user_sessions set last_seen_at = now()
   where id = v_live.id;
  return jsonb_build_object('ok', true, 'live', true);
end;
$function$;

CREATE OR REPLACE FUNCTION public.my_statement_mastery(_subject_level_ids uuid[] DEFAULT NULL::uuid[])
 RETURNS TABLE(statement_id uuid, subject_level_id uuid, spec_code text, code text, title text, questions integer, attempted integer, correct integer, mastery numeric, last_attempt_at timestamp with time zone)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with per_statement as (
    select ss.id,
           ss.subject_level_id,
           ss.spec_code,
           ss.code,
           ss.title,
           ss.sort_order,
           count(q.id)::int as questions,
           count(pa.question_id)::int as attempted,
           count(pa.question_id) filter (where coalesce(pa.last_correct, false))::int as correct,
           max(pa.last_attempt_at) as last_attempt_at
      from public.syllabus_statements ss
      left join public.questions q on q.statement_id = ss.id
      left join public.practice_attempts pa
        on pa.question_id = q.id and pa.user_id = auth.uid()
     where _subject_level_ids is null
        or ss.subject_level_id = any(_subject_level_ids)
     group by ss.id, ss.subject_level_id, ss.spec_code, ss.code, ss.title, ss.sort_order
  )
  select id,
         subject_level_id,
         spec_code,
         code,
         title,
         questions,
         attempted,
         correct,
         case when questions > 0 then correct::numeric / questions else 0 end as mastery,
         last_attempt_at
    from per_statement
   order by spec_code, sort_order, code;
$function$;

CREATE OR REPLACE FUNCTION public.my_study_prefs()
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select jsonb_build_object(
    'weekly_goal_days', coalesce(p.weekly_goal_days, 3),
    'session_minutes', coalesce(p.session_minutes, 20),
    'leaderboard_visible', coalesce(p.leaderboard_visible, true),
    'reminders_enabled', coalesce(p.reminders_enabled, true),
    'animations_enabled', coalesce(p.animations_enabled, true),
    'encouragement_enabled', coalesce(p.encouragement_enabled, true)
  )
  from (select 1) _
  left join public.student_prefs p on p.user_id = auth.uid();
$function$;

CREATE OR REPLACE FUNCTION public.my_wins(_days integer DEFAULT 7)
 RETURNS jsonb
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with me as (select auth.uid() as uid),
  win as (select now() - make_interval(days => greatest(1, least(coalesce(_days, 7), 30))) as t),
  recent as (
    select pa.* from public.practice_attempts pa, me
    where pa.user_id = me.uid and pa.last_correct and pa.attempts_count > 1
      and pa.last_attempt_at >= (select t from win)
  )
  select jsonb_build_object(
    'days_studied', (
      select count(distinct e.created_at::date) from public.xp_events e, me
      where e.user_id = me.uid and e.created_at >= (select t from win)
    ),
    'mistakes_fixed', (select count(*) from recent),
    'mistakes_fixed_by_subject', coalesce((
      select jsonb_agg(x order by (x->>'fixed')::integer desc) from (
        select jsonb_build_object('subject', s.name, 'fixed', count(*)) as x
        from recent r
        join public.questions q on q.id = r.question_id
        join public.quizzes z on z.id = q.quiz_id
        join public.topics t on t.id = z.topic_id
        join public.subject_levels sl on sl.id = t.subject_level_id
        join public.subjects s on s.id = sl.subject_id
        group by s.name
        order by count(*) desc
        limit 3
      ) sub
    ), '[]'::jsonb),
    'lessons_completed', (
      select count(*) from public.lesson_progress lp, me
      where lp.user_id = me.uid and lp.completed and lp.completed_at >= (select t from win)
    ),
    'notes_completed', (
      select count(*) from public.material_progress mp, me
      where mp.user_id = me.uid and mp.completed and mp.completed_at >= (select t from win)
    ),
    'quizzes_done', (
      select count(*) from public.quiz_attempts qa, me
      where qa.user_id = me.uid and qa.completed_at >= (select t from win)
    ),
    'best_quiz_pct', (
      select max(round(100.0 * qa.score / nullif(qa.total_questions, 0)))::integer
      from public.quiz_attempts qa, me
      where qa.user_id = me.uid and qa.completed_at >= (select t from win)
    ),
    'sessions_completed', (
      select count(*) from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'completed' and s.started_at >= (select t from win)
    ),
    -- "You improved on algebra": this week's quiz average vs last week's, per
    -- subject, only where there is a real (>=5 point) improvement.
    'subject_improvements', coalesce((
      select jsonb_agg(jsonb_build_object(
               'subject', subject, 'recent_pct', recent_pct, 'delta', delta
             ) order by delta desc)
      from (
        select s.name as subject,
               round(avg(case when qa.completed_at >= now() - interval '7 days'
                              then 100.0 * qa.score / nullif(qa.total_questions, 0) end))::integer as recent_pct,
               (round(avg(case when qa.completed_at >= now() - interval '7 days'
                               then 100.0 * qa.score / nullif(qa.total_questions, 0) end))
              - round(avg(case when qa.completed_at < now() - interval '7 days'
                               then 100.0 * qa.score / nullif(qa.total_questions, 0) end)))::integer as delta
        from public.quiz_attempts qa
        join public.quizzes z on z.id = qa.quiz_id
        join public.topics t on t.id = z.topic_id
        join public.subject_levels sl on sl.id = t.subject_level_id
        join public.subjects s on s.id = sl.subject_id, me
        where qa.user_id = me.uid and qa.completed_at >= now() - interval '14 days'
        group by s.name
        having avg(case when qa.completed_at >= now() - interval '7 days'
                        then 100.0 * qa.score / nullif(qa.total_questions, 0) end) is not null
           and avg(case when qa.completed_at < now() - interval '7 days'
                        then 100.0 * qa.score / nullif(qa.total_questions, 0) end) is not null
      ) sub
      where delta >= 5
    ), '[]'::jsonb)
  );
$function$;

CREATE OR REPLACE FUNCTION public.my_xp_summary()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_summary jsonb;
begin
  v_summary := public.my_xp_summary_base();

  -- `wins` is decoration, not data the page depends on, so it is only computed
  -- for a student who asked to see encouragement lines.
  if coalesce((v_summary ->> 'encouragement_enabled')::boolean, true) then
    v_summary := v_summary || jsonb_build_object('wins', public.my_wins(7));
  else
    v_summary := v_summary || jsonb_build_object('wins', null);
  end if;

  return v_summary;
end;
$function$;

CREATE OR REPLACE FUNCTION public.my_xp_summary_base()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  perform public.set_aside_stale_study_sessions(auth.uid());

  return (
    with me as (select auth.uid() as uid),
  wk as (select date_trunc('week', current_date)::date as ws),
  days as (
    select distinct e.created_at::date as d
    from public.xp_events e, me
    where e.user_id = me.uid and e.created_at >= (select ws from wk)
  ),
  prefs as (select p.* from public.student_prefs p, me where p.user_id = me.uid)
  select jsonb_build_object(
    'xp_all_time', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me)), 0),
    'xp_today', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me) and created_at >= current_date), 0),
    'xp_30d', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me) and created_at >= now() - interval '30 days'), 0),
    'caps_used', (select jsonb_object_agg(tool, points) from public.xp_daily where user_id = (select uid from me) and day = current_date),
    -- Repurposed, and now non-punishing: days studied this week.
    'streak', (select count(*) from days),
    'longest_streak', coalesce((select longest_streak from public.streaks where user_id = (select uid from me)), 0),
    'days_this_week', (select count(*) from days),
    'week_days', coalesce((select jsonb_agg(distinct extract(isodow from d)) from days), '[]'::jsonb),
    'weekly_goal_days', coalesce((select weekly_goal_days from prefs), 3),
    'weekly_goal_met', (select count(*) from days) >= coalesce((select weekly_goal_days from prefs), 3),
    'session_minutes', coalesce((select session_minutes from prefs), 20),
    'leaderboard_visible', coalesce((select leaderboard_visible from prefs), true),
    'reminders_enabled', coalesce((select reminders_enabled from prefs), true),
    'animations_enabled', coalesce((select animations_enabled from prefs), true),
    'encouragement_enabled', coalesce((select encouragement_enabled from prefs), true),
    'today_goal_met', public.today_goal_met((select uid from me)),
    'today_active_session', coalesce((
      select jsonb_build_object(
        'id', s.id,
        'planned_minutes', s.planned_minutes,
        'started_at', s.started_at,
        'elapsed_seconds', s.elapsed_seconds
      )
      from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'active'
      limit 1
    ), 'null'::jsonb),
    'paused_session', coalesce((
      select jsonb_build_object(
        'id', s.id,
        'planned_minutes', s.planned_minutes,
        'started_at', s.started_at,
        'elapsed_seconds', s.elapsed_seconds
      )
      from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'set_aside'
      order by s.ended_at desc nulls last
      limit 1
    ), 'null'::jsonb),
    'sessions_this_week', (
      select count(*) from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'completed'
        and s.started_at >= (select ws from wk)
    )
  )
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.note_bodies(_ids uuid[])
 RETURNS TABLE(id uuid, content text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id, m.content
    from public.study_materials m
   where m.id = any(_ids)
     and (
       public.has_active_plan(auth.uid())
       or public.is_admin(auth.uid())
       or exists (
         select 1 from public.topics t
          where t.id = m.topic_id
            and public.teacher_covers_level(auth.uid(), t.subject_level_id)
       )
       or public.note_is_free(m.id)
     );
$function$;

CREATE OR REPLACE FUNCTION public.note_body_presence(_ids uuid[])
 RETURNS TABLE(id uuid, has_body boolean)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id, m.content is not null
    from public.study_materials m
   where m.id = any(_ids);
$function$;

CREATE OR REPLACE FUNCTION public.note_is_free(_material_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  with target as (
    select m.id, t.subject_level_id
      from public.study_materials m
      join public.topics t on t.id = m.topic_id
     where m.id = _material_id
       and t.subject_level_id is not null
  ),
  pick as (
    select m.id
      from target x
      join public.topics t on t.subject_level_id = x.subject_level_id
      join public.study_materials m on m.topic_id = t.id
     where m.material_type in ('notes', 'summary')
       and m.paper_id is null
     order by (case when m.material_type = 'notes' then 0 else 1 end),
              m.created_at desc nulls last,
              m.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
$function$;

CREATE OR REPLACE FUNCTION public.notify_admins_error_feedback()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_secret text;
BEGIN
  -- Only page admins for actual error reports.
  IF NEW.rating <> 'error' THEN
    RETURN NEW;
  END IF;

  SELECT value INTO v_secret FROM private.app_secrets WHERE key = 'feedback_alert_secret';

  IF v_secret IS NULL THEN
    RAISE WARNING 'feedback-alert skipped: no secret configured';
    RETURN NEW;
  END IF;

  BEGIN
    PERFORM net.http_post(
      url := 'https://zzliiazovezhxbmfeqco.supabase.co/functions/v1/feedback-alert',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-feedback-secret', v_secret
      ),
      body := jsonb_build_object('feedbackId', NEW.id),
      timeout_milliseconds := 5000
    );
  EXCEPTION WHEN OTHERS THEN
    -- Email is best-effort; never block the feedback insert.
    RAISE WARNING 'feedback-alert dispatch failed: %', SQLERRM;
  END;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.notify_admins_new_feedback()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_tool text;
  v_label text;
begin
  select f.tool, nullif(f.tool_label, '') into v_tool, v_label
  from public.content_feedback f
  where f.id = NEW.id;

  insert into public.notifications (user_id, title, message)
  select r.user_id,
    'New feedback from a student',
    case coalesce(v_tool, 'other')
      when 'notes' then 'Revision notes'
      when 'quiz' then 'Quiz'
      when 'question' then 'Topic question'
      when 'flashcards' then 'Flashcards'
      when 'past_papers' then 'Past papers'
      when 'planner' then 'Study planner'
      when 'lesson' then 'Lesson'
      else 'General'
    end
    || case when v_label is not null then ' (' || v_label || ')' else '' end
    || ' — open Feedback to read and reply.'
  from public.user_roles r
  where r.role = 'admin';

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.notify_admins_of_sensitive_event(p_action text, p_entity text, p_label text, p_actor text)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  insert into public.notifications (user_id, title, message)
  select r.user_id,
    case when p_action = 'delete'
      then 'Content deleted: ' || p_entity
      else 'Account change: ' || p_entity end,
    coalesce(p_actor, 'someone') || ' ' ||
      case p_action
        when 'delete' then 'deleted '
        when 'create' then 'created '
        when 'update' then 'modified '
        when 'approve' then 'changed '
        else p_action || 'd '
      end ||
      coalesce(p_label, 'a ' || p_entity) ||
      '. Review the Audit Log for details.'
  from public.user_roles r
  where r.role = 'admin';
end;
$function$;

CREATE OR REPLACE FUNCTION public.notify_feedback_reply()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_reporter uuid;
  v_title   text;
BEGIN
  SELECT f.user_id, f.tool_label INTO v_reporter, v_title
  FROM public.content_feedback f
  WHERE f.id = NEW.feedback_id;

  IF v_reporter IS NOT NULL AND NEW.sender_id <> v_reporter THEN
    INSERT INTO public.notifications (user_id, title, message)
    VALUES (
      v_reporter,
      'New reply on your feedback',
      COALESCE(NULLIF(v_title, ''), 'Your report') || ' — the team replied to you.'
    );
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.objective_review_interval(_stage integer)
 RETURNS interval
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public', 'pg_temp'
AS $function$
  select (array[
    interval '1 day',
    interval '3 days',
    interval '7 days',
    interval '16 days',
    interval '35 days'
  ])[greatest(1, least(5, coalesce(_stage, 1)))];
$function$;

CREATE OR REPLACE FUNCTION public.objective_review_questions(_objective_id uuid, _limit integer DEFAULT 5)
 RETURNS TABLE(question_id uuid, question_text text, options jsonb, difficulty text, sort_order integer, attempts_count integer, last_correct boolean, last_attempt_at timestamp with time zone, next_due_at timestamp with time zone, stage integer, evidence_count integer, last_evidence_at timestamp with time zone)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with published as (
    select q.id,
           q.question_text,
           q.options,
           q.difficulty,
           q.sort_order,
           q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
     where q.objective_id = _objective_id
       and z.is_published = true
  ),
  evidence as (
    select e.question_id,
           count(*)::integer as evidence_count,
           max(e.occurred_at) as last_evidence_at,
           (array_agg(e.is_correct order by e.occurred_at desc, e.id desc))[1] as is_correct
      from public.objective_evidence e
      join published p on p.id = e.question_id
     where e.user_id = auth.uid()
     group by e.question_id
  )
  select q.id,
         q.question_text,
         q.options,
         q.difficulty,
         q.sort_order,
         coalesce(pa.attempts_count, 0),
         coalesce(ev.is_correct, pa.last_correct),
         pa.last_attempt_at,
         r.due_at,
         coalesce(r.stage, 0),
         coalesce(ev.evidence_count, 0),
         ev.last_evidence_at
    from published q
    left join public.practice_attempts pa
      on pa.question_id = q.id and pa.user_id = auth.uid()
    left join public.objective_reviews r
      on r.objective_id = q.objective_id and r.user_id = auth.uid()
    left join evidence ev on ev.question_id = q.id
   order by coalesce(ev.is_correct, pa.last_correct, false) asc,
            ev.last_evidence_at asc nulls first,
            q.sort_order
   limit greatest(1, least(20, coalesce(_limit, 5)));
$function$;

CREATE OR REPLACE FUNCTION public.pdpl_notify_admins_of_request()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  insert into public.notifications (user_id, title, message)
  select r.user_id,
         'Data request: ' || new.kind,
         coalesce(new.email, 'An account') || ' filed a ' || new.kind || ' request (ref ' ||
         left(new.id::text, 8) || '). Act on the account, then mark the request resolved.'
  from public.user_roles r
  where r.role = 'admin';
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.pdpl_snapshot_request_email()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if new.email is null then
    select p.email into new.email from public.profiles p where p.user_id = new.user_id;
  end if;
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.protect_profile_identity_fields()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _identity_changed boolean;
  _uid uuid := auth.uid();
  _is_admin boolean;
  _is_end_user boolean;
BEGIN
  _identity_changed :=
       NEW.user_id  IS DISTINCT FROM OLD.user_id
    OR NEW.username IS DISTINCT FROM OLD.username
    OR NEW.email    IS DISTINCT FROM OLD.email;

  IF NOT _identity_changed THEN
    RETURN NEW;
  END IF;

  -- SECURITY: do not ask `current_setting('role')` or `session_user` here. This
  -- function is SECURITY DEFINER, so both report the owner (postgres) whatever
  -- the caller is; that mistake made the whole guard return early for every
  -- request. A service-role call is the one with no `sub` claim.
  _is_end_user := _uid IS NOT NULL;
  _is_admin := _is_end_user AND public.is_admin(_uid);

  IF NEW.user_id IS DISTINCT FROM OLD.user_id AND _is_end_user AND NOT _is_admin THEN
    RAISE EXCEPTION 'Only an administrator can change a profile owner';
  END IF;

  IF NEW.email IS DISTINCT FROM OLD.email AND _is_end_user AND NOT _is_admin THEN
    RAISE EXCEPTION 'Only an administrator can change your email';
  END IF;

  IF NEW.username IS DISTINCT FROM OLD.username THEN
    -- A malformed handle is refused however it arrives, from any role except a
    -- direct database session: the same rule signup and account settings apply.
    IF NEW.username IS NOT NULL AND NOT public.username_is_canonical(NEW.username) THEN
      RAISE EXCEPTION 'Invalid username: use 3 to 32 lowercase letters, numbers, dots, dashes or underscores';
    END IF;

    IF _is_end_user AND NOT _is_admin THEN
      -- Removing a handle ends username sign-in and frees the name for anyone to
      -- claim, so it is not part of self-service.
      IF NEW.username IS NULL THEN
        RAISE EXCEPTION 'Only an administrator can remove your username';
      END IF;
      IF _uid IS DISTINCT FROM OLD.user_id THEN
        RAISE EXCEPTION 'You can only change your own username';
      END IF;
      -- Impersonation trail: a student can release a handle and someone else can
      -- take it, so the old and new values are kept where an admin can see them.
      INSERT INTO public.admin_audit_log
        (actor_id, actor_username, action, entity, entity_id, entity_label, details)
      VALUES (
        _uid, OLD.username, 'update', 'profile', OLD.user_id,
        COALESCE(NEW.username, OLD.full_name),
        jsonb_build_object('field', 'username', 'old', OLD.username, 'new', NEW.username, 'self_service', true)
      );
    END IF;
  END IF;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.purge_expired_personal_data()
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_throttle int := 0;
  v_notifications int := 0;
  v_requests int := 0;
begin
  -- Login throttling keys: only useful for the window they measure.
  delete from public.login_lookup_throttle
  where updated_at < now() - interval '30 days';
  get diagnostics v_throttle = row_count;

  -- Read notifications are a convenience log, not a record of anything.
  delete from public.notifications
  where read and created_at < now() - interval '180 days';
  get diagnostics v_notifications = row_count;

  -- Closed requests stay as a compliance record for two years, then go. Their
  -- email snapshot is the only personal data left in them.
  delete from public.data_requests
  where status in ('completed', 'refused')
    and coalesce(resolved_at, requested_at) < now() - interval '24 months';
  get diagnostics v_requests = row_count;

  return jsonb_build_object(
    'purged_at', now(),
    'login_throttle_rows', v_throttle,
    'notification_rows', v_notifications,
    'closed_request_rows', v_requests
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.quiz_files(_quiz_id uuid)
 RETURNS TABLE(exam_file_url text, correction_file_url text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select z.exam_file_url, z.correction_file_url
    from public.quizzes z
   where z.id = _quiz_id
     and auth.uid() is not null
     and (z.is_published or public.is_admin(auth.uid()));
$function$;

CREATE OR REPLACE FUNCTION public.rate_limit_status(_bucket text, _limit integer, _window_seconds integer)
 RETURNS TABLE(used integer, remaining integer, resets_at timestamp with time zone)
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  _uid uuid := auth.uid();
begin
  if _uid is null then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select count(*)::integer,
           greatest(0, _limit - count(*)::integer),
           min(e.created_at) + make_interval(secs => _window_seconds)
      from public.rate_limit_events e
     where e.bucket = _bucket
       and e.subject = _uid
       and e.created_at > now() - make_interval(secs => _window_seconds);
end;
$function$;

CREATE OR REPLACE FUNCTION public.record_objective_evidence(_user_id uuid, _question_id uuid, _is_correct boolean, _source text, _selected_option integer DEFAULT NULL::integer, _answered boolean DEFAULT true, _quiz_attempt_id uuid DEFAULT NULL::uuid, _occurred_at timestamp with time zone DEFAULT now())
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _objective uuid;
  _difficulty text;
  _due_at timestamptz;
  _delayed boolean := false;
  _days_since_due integer := 0;
  _first_attempt boolean := false;
  _inserted integer := 0;
begin
  -- A blank is not evidence of a wrong answer. It still belongs in
  -- practice_attempts for the review queue, but never in this ledger.
  if not _answered then
    return;
  end if;

  -- Only a question in a published quiz can be mastery evidence. An admin's
  -- draft preview still grades and writes the review projection, but cannot
  -- create evidence for content a student cannot legitimately open.
  select q.objective_id, q.difficulty
    into _objective, _difficulty
    from public.questions q
    join public.quizzes z on z.id = q.quiz_id
   where q.id = _question_id
     and z.is_published = true;

  if not found or _objective is null then
    return;
  end if;

  -- Serialise this account's schedule update. Reading due_at under the same lock
  -- makes the delayed flag describe the due date this answer was actually
  -- answering against, not a value another answer replaced concurrently.
  select r.due_at
    into _due_at
    from public.objective_reviews r
   where r.user_id = _user_id
     and r.objective_id = _objective
   for update;

  if _due_at is not null then
    _delayed := _occurred_at >= _due_at;
    _days_since_due := greatest(
      0,
      floor(extract(epoch from (_occurred_at - _due_at)) / 86400)::integer
    );
  end if;

  select not exists (
    select 1
      from public.objective_evidence e
     where e.user_id = _user_id
       and e.question_id = _question_id
  ) into _first_attempt;

  insert into public.objective_evidence (
    user_id, objective_id, question_id, quiz_attempt_id, source,
    selected_option, answered, is_correct, difficulty,
    first_attempt, delayed, days_since_due, occurred_at
  )
  values (
    _user_id, _objective, _question_id, _quiz_attempt_id, _source,
    _selected_option, true, _is_correct, _difficulty,
    _first_attempt, _delayed, _days_since_due, _occurred_at
  )
  on conflict do nothing;

  get diagnostics _inserted = row_count;
  if _inserted = 0 then
    return;
  end if;

  -- The 1/3/7/16/35 ladder is unchanged. The evidence row is what makes a later
  -- confidence decision possible; it does not alter the scheduler here.
  insert into public.objective_reviews as r (
    user_id, objective_id, stage, reviews, lapses, last_correct,
    last_reviewed_at, due_at
  )
  values (
    _user_id,
    _objective,
    case when _is_correct then 1 else 0 end,
    1,
    case when _is_correct then 0 else 1 end,
    _is_correct,
    _occurred_at,
    _occurred_at + public.objective_review_interval(case when _is_correct then 1 else 0 end)
  )
  on conflict (user_id, objective_id) do update
    set stage = case when _is_correct then least(5, r.stage + 1) else 0 end,
        reviews = r.reviews + 1,
        lapses = r.lapses + (case when _is_correct then 0 else 1 end),
        last_correct = excluded.last_correct,
        last_reviewed_at = excluded.last_reviewed_at,
        updated_at = now(),
        due_at = excluded.last_reviewed_at + public.objective_review_interval(
          case when _is_correct then least(5, r.stage + 1) else 0 end
        );
end;
$function$;

CREATE OR REPLACE FUNCTION public.record_paper_attempt(p_paper_id uuid, p_paper_title text, p_score integer, p_total_marks integer, p_session text DEFAULT NULL::text, p_year integer DEFAULT NULL::integer, p_paper_number text DEFAULT NULL::text, p_duration_seconds integer DEFAULT NULL::integer, p_time_limit_seconds integer DEFAULT NULL::integer, p_corrected_papers jsonb DEFAULT NULL::jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _user_id uuid := auth.uid();
  _attempt_id uuid;
  _percentage integer;
  _xp integer := 0;
  _streak integer := 0;
begin
  if _user_id is null then raise exception 'Not authenticated'; end if;

  _percentage := case
    when coalesce(p_total_marks, 0) > 0
      then round(least(greatest(coalesce(p_score, 0), 0), p_total_marks)::numeric / p_total_marks * 100)::integer
    else null
  end;

  insert into public.past_paper_attempts (
    user_id, paper_id, paper_title, session, year, paper_number,
    score, total_marks, percentage, duration_seconds, time_limit_seconds, corrected_papers
  ) values (
    _user_id, p_paper_id, p_paper_title, p_session, p_year, p_paper_number,
    greatest(coalesce(p_score, 0), 0), greatest(coalesce(p_total_marks, 0), 0), _percentage,
    p_duration_seconds, p_time_limit_seconds, p_corrected_papers
  )
  returning id into _attempt_id;

  if public.award_xp(_user_id, 'paper', _attempt_id::text, 20, 150) then
    perform public.touch_streak(_user_id);
  end if;

  -- award_xp() records the amount actually paid on the ledger row (and deletes
  -- the row when nothing was paid), so read it back rather than assuming 20.
  select points into _xp from public.xp_events
    where user_id = _user_id and tool = 'paper' and ref = _attempt_id::text;

  update public.past_paper_attempts set xp_earned = coalesce(_xp, 0) where id = _attempt_id;

  select current_streak into _streak from public.streaks where user_id = _user_id;

  return jsonb_build_object(
    'attempt_id', _attempt_id,
    'percentage', _percentage,
    'xp_earned', coalesce(_xp, 0),
    'streak', coalesce(_streak, 0)
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.register_login_lookup(_client_key text, _max integer DEFAULT 10, _window_seconds integer DEFAULT 60)
 RETURNS boolean
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  _attempts integer;
BEGIN
  INSERT INTO public.login_lookup_throttle (client_key, window_started_at, attempts, updated_at)
  VALUES (_client_key, now(), 1, now())
  ON CONFLICT (client_key) DO UPDATE
    SET attempts = CASE
          WHEN public.login_lookup_throttle.window_started_at < now() - make_interval(secs => _window_seconds)
          THEN 1
          ELSE public.login_lookup_throttle.attempts + 1
        END,
        window_started_at = CASE
          WHEN public.login_lookup_throttle.window_started_at < now() - make_interval(secs => _window_seconds)
          THEN now()
          ELSE public.login_lookup_throttle.window_started_at
        END,
        updated_at = now()
  RETURNING attempts INTO _attempts;

  DELETE FROM public.login_lookup_throttle
  WHERE updated_at < now() - interval '1 hour';

  RETURN _attempts > _max;
END;
$function$;

CREATE OR REPLACE FUNCTION public.reject_blocked_signup_domain()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  _domain text;
begin
  if new.email is null then
    return new;
  end if;
  _domain := lower(btrim(split_part(new.email, '@', 2)));
  if _domain = '' then
    return new;
  end if;
  if exists (select 1 from public.blocked_signup_domains d where d.domain = _domain) then
    raise exception 'signups from % are not accepted', _domain
      using errcode = '42501';
  end if;
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.request_aal()
 RETURNS text
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select coalesce(
    nullif(current_setting('request.jwt.claims', true), '')::jsonb ->> 'aal',
    'aal1'
  )
$function$;

CREATE OR REPLACE FUNCTION public.resolve_paper_link(p_check_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _c record;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if not public.is_admin(_uid) then raise exception 'Admin only'; end if;

  select * into _c from public.past_paper_link_checks where id = p_check_id for update;
  if _c.id is null then raise exception 'Link check not found'; end if;
  if _c.slot = 'candidate' then raise exception 'Use approve/dismiss for a candidate'; end if;
  if _c.review_status = 'resolved' then raise exception 'Already resolved'; end if;

  update public.past_paper_link_checks
    set review_status = 'resolved', reviewed_at = now(), reviewed_by = _uid
    where id = p_check_id;

  perform public.audit_admin_action(
    p_action := 'update',
    p_entity := 'past_paper_link',
    p_entity_id := _c.paper_id,
    p_entity_label := left(coalesce(_c.url, 'link'), 200),
    p_details := jsonb_build_object('check_id', p_check_id, 'slot', _c.slot, 'status', _c.status, 'error', _c.error),
    p_actor_id := _uid,
    p_actor_username := null
  );

  return jsonb_build_object('check_id', p_check_id, 'review_status', 'resolved');
end;
$function$;

CREATE OR REPLACE FUNCTION public.restore_content_revision(p_revision_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  r public.content_revisions%rowtype;
begin
  -- `is_admin` = holds the admin role AND the request is AAL2. A bare
  -- `user_roles` check here let a password-only admin rewrite content, which is
  -- exactly the class of bug the 2FA rewrite exists to prevent.
  if not public.is_admin(auth.uid()) then
    raise exception 'restore_content_revision: only admins signed in with a second factor can restore revisions';
  end if;

  select * into r from public.content_revisions c where c.id = p_revision_id;
  if not found then
    raise exception 'restore_content_revision: revision % not found', p_revision_id;
  end if;

  if r.entity_type = 'lesson' then
    update public.lessons set
      title = r.title,
      content = r.content,
      video_url = r.extra->>'video_url',
      sort_order = coalesce((r.extra->>'sort_order')::integer, sort_order),
      updated_at = now()
    where id = r.entity_id;
  elsif r.entity_type = 'material' then
    update public.study_materials set
      title = r.title,
      content = r.content,
      material_type = coalesce(r.extra->>'material_type', material_type),
      file_url = coalesce(r.extra->>'file_url', file_url),
      updated_at = now()
    where id = r.entity_id;
  else
    raise exception 'restore_content_revision: unsupported entity_type %', r.entity_type;
  end if;
end;
$function$;

CREATE OR REPLACE FUNCTION public.resume_study_session(_session_id uuid)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;

  perform public.set_aside_stale_study_sessions(_uid);

  select * into _row
    from public.study_sessions
   where id = _session_id and user_id = _uid
   for update;
  if not found then raise exception 'Session not found'; end if;
  if _row.status <> 'set_aside' then
    raise exception 'Only a paused session can be resumed';
  end if;
  if exists (
    select 1 from public.study_sessions
     where user_id = _uid and status = 'active'
  ) then
    raise exception 'Another focus session is already in progress';
  end if;

  update public.study_sessions
     set status = 'active',
         started_at = now(),
         last_activity_at = now(),
         ended_at = null
   where id = _session_id and user_id = _uid
   returning * into _row;

  return jsonb_build_object(
    'id', _row.id,
    'planned_minutes', _row.planned_minutes,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.revoke_auth_sessions(_uid uuid, _keep_session_id uuid DEFAULT NULL::uuid, _only_session_id uuid DEFAULT NULL::uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _deleted integer := 0;
begin
  if _uid is null then
    return 0;
  end if;

  -- `base.sql` does not preserve function grants, so a restore recreates this
  -- helper with Postgres's default PUBLIC EXECUTE. Keep the ownership check here
  -- as well: a signed-in caller may only terminate its own sessions, and anon is
  -- refused even when the grant is wrong. Service-role callers have no uid.
  if coalesce(auth.role(), '') <> 'service_role'
     and (auth.uid() is null or auth.uid() <> _uid) then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- `auth.refresh_tokens.session_id` and `auth.mfa_amr_claims.session_id` both
  -- cascade from this table. Deleting the session is GoTrue's own sign-out
  -- shape, and it avoids the refresh-token reuse interval entirely.
  delete from auth.sessions s
   where s.user_id = _uid
     and case
           when _only_session_id is not null then s.id = _only_session_id
           else _keep_session_id is null or s.id is distinct from _keep_session_id
         end;

  get diagnostics _deleted = row_count;
  return _deleted;
end;
$function$;

CREATE OR REPLACE FUNCTION public.rls_auto_enable()
 RETURNS event_trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'pg_catalog'
AS $function$
DECLARE
  cmd record;
BEGIN
  FOR cmd IN
    SELECT *
    FROM pg_event_trigger_ddl_commands()
    WHERE command_tag IN ('CREATE TABLE', 'CREATE TABLE AS', 'SELECT INTO')
      AND object_type IN ('table','partitioned table')
  LOOP
     IF cmd.schema_name IS NOT NULL AND cmd.schema_name IN ('public') AND cmd.schema_name NOT IN ('pg_catalog','information_schema') AND cmd.schema_name NOT LIKE 'pg_toast%' AND cmd.schema_name NOT LIKE 'pg_temp%' THEN
      BEGIN
        EXECUTE format('alter table if exists %s enable row level security', cmd.object_identity);
        RAISE LOG 'rls_auto_enable: enabled RLS on %', cmd.object_identity;
      EXCEPTION
        WHEN OTHERS THEN
          RAISE LOG 'rls_auto_enable: failed to enable RLS on %', cmd.object_identity;
      END;
     ELSE
        RAISE LOG 'rls_auto_enable: skip % (either system schema or not in enforced list: %.)', cmd.object_identity, cmd.schema_name;
     END IF;
  END LOOP;
END;
$function$;

CREATE OR REPLACE FUNCTION public.search_note_ids(_term text, _level_ids uuid[] DEFAULT NULL::uuid[])
 RETURNS SETOF uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id
    from public.study_materials m
    join public.topics t on t.id = m.topic_id
   where length(btrim(coalesce(_term, ''))) >= 2
     and m.material_type in ('notes', 'summary')
     and m.content is not null
     and strpos(lower(m.content), lower(btrim(_term))) > 0
     and (
       cardinality(coalesce(_level_ids, '{}'::uuid[])) = 0
       or t.subject_level_id = any(_level_ids)
     )
     and (
       public.has_active_plan(auth.uid())
       or public.is_admin(auth.uid())
       or public.teacher_covers_level(auth.uid(), t.subject_level_id)
       or public.note_is_free(m.id)
     )
   limit 500;
$function$;

CREATE OR REPLACE FUNCTION public.security_signals()
 RETURNS TABLE(section text, label text, detail text, metric bigint, severity text)
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  _uid uuid := auth.uid();
begin
  if not public.is_admin(_uid) then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- Accounts created per hour. A launch day looks like a spike here, which is
  -- why the wording is "warn" and not "blocked" — it is a prompt to look at the
  -- domains, not an alarm on its own.
  return query
    select 'signup'::text,
           to_char(h.hour, 'Mon DD HH24:00')::text,
           'accounts created',
           coalesce(c.n, 0)::bigint,
           case when coalesce(c.n, 0) >= 20 then 'warn' else 'info' end
      from generate_series(
             date_trunc('hour', now()) - interval '23 hours',
             date_trunc('hour', now()),
             interval '1 hour'
           ) as h(hour)
      left join (
        select date_trunc('hour', u.created_at) as hour, count(*) as n
          from auth.users u
         where u.created_at > now() - interval '24 hours'
         group by 1
      ) c on c.hour = h.hour
     order by h.hour desc;

  -- Who is spending throttled budgets. This is the table that would have shown
  -- the bulk answer-key extraction: one account with an outlier count on
  -- quiz_grade, or on practice_check, which is four calls per question.
  return query
    select 'throttle'::text,
           e.bucket,
           coalesce(p.username, '(no username)') || ' · ' || left(e.subject::text, 8),
           count(*)::bigint,
           case when count(*) >= 50 then 'warn' else 'info' end
      from public.rate_limit_events e
      left join public.profiles p on p.user_id = e.subject
     where e.created_at > now() - interval '24 hours'
     group by e.bucket, e.subject, p.username
     order by count(*) desc, e.bucket
     limit 15;

  -- Quiz submissions per account, which is the observable side of grading.
  return query
    select 'grading'::text,
           coalesce(p.username, '(no username)') || ' · ' || left(qa.user_id::text, 8),
           count(distinct qa.quiz_id) || ' distinct quizzes',
           count(*)::bigint,
           case when count(*) >= 25 then 'warn' else 'info' end
      from public.quiz_attempts qa
      left join public.profiles p on p.user_id = qa.user_id
     where qa.completed_at > now() - interval '24 hours'
     group by qa.user_id, p.username
     order by count(*) desc
     limit 10;

  -- Deliverability: a bounce spike usually means someone is signing up with
  -- addresses they do not own, or a sender is misconfigured.
  return query
    select 'email'::text,
           s.reason,
           'suppressed recipients, 7 days',
           count(*)::bigint,
           'info'::text
      from public.email_suppressions s
     where s.created_at > now() - interval '7 days'
     group by s.reason
     order by count(*) desc;

  -- Privileged activity, by action, so an unexpected one is visible without
  -- opening the audit log and paging.
  return query
    select 'audit'::text,
           a.action,
           'admin actions, 7 days',
           count(*)::bigint,
           'info'::text
      from public.admin_audit_log a
     where a.created_at > now() - interval '7 days'
     group by a.action
     order by count(*) desc
     limit 12;
end;
$function$;

CREATE OR REPLACE FUNCTION public.send_welcome_email()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
DECLARE
  v_role text;
  v_secret text;
BEGIN
  SELECT role INTO v_role FROM public.user_roles WHERE user_id = NEW.id;

  SELECT value INTO v_secret FROM private.app_secrets WHERE key = 'welcome_secret';

  IF v_secret IS NULL THEN
    RAISE WARNING 'welcome-email skipped: no secret configured';
    RETURN NEW;
  END IF;

  BEGIN
    PERFORM net.http_post(
      url := 'https://zzliiazovezhxbmfeqco.supabase.co/functions/v1/welcome-email',
      headers := jsonb_build_object(
        'Content-Type', 'application/json',
        'x-welcome-secret', v_secret
      ),
      body := jsonb_build_object(
        'recipient', jsonb_build_object(
          'email', NEW.email,
          'full_name', COALESCE(NEW.raw_user_meta_data->>'full_name', ''),
          'role', v_role
        )
      ),
      timeout_milliseconds := 5000
    );
  EXCEPTION WHEN OTHERS THEN
    -- Email is best-effort; never block signup.
    RAISE WARNING 'welcome-email dispatch failed: %', SQLERRM;
  END;

  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.set_aside_stale_study_sessions(_uid uuid)
 RETURNS integer
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _closed integer := 0;
begin
  if _uid is null then
    return 0;
  end if;

  update public.study_sessions
     set status = 'set_aside',
         ended_at = now(),
         elapsed_seconds = elapsed_seconds + greatest(
           0,
           least(
             greatest(planned_minutes * 60 - elapsed_seconds, 0),
             floor(extract(epoch from (now() - started_at)))::integer
           )
         )
   where user_id = _uid
     and status = 'active'
     -- coalesce is for rows written before the column existed; the backfill
     -- above makes it redundant, and it stays so a restore of older data cannot
     -- turn every session stale at once.
     and coalesce(last_activity_at, started_at) <= now() - interval '12 hours';

  get diagnostics _closed = row_count;
  return _closed;
end;
$function$;

CREATE OR REPLACE FUNCTION public.set_my_username(_username text)
 RETURNS jsonb
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
DECLARE
  _uid uuid := auth.uid();
  _clean text;
  _current text;
BEGIN
  IF _uid IS NULL THEN
    RAISE EXCEPTION 'Not authenticated';
  END IF;

  -- Same normalisation the signup form and login do: drop a leading @, trim,
  -- lower-case. Anything else the caller typed is refused rather than silently
  -- rewritten, so the student knows what was stored.
  _clean := regexp_replace(lower(btrim(COALESCE(_username, ''))), '^@+', '');

  IF NOT public.username_is_canonical(_clean) THEN
    RETURN jsonb_build_object(
      'ok', false,
      'error', 'invalid',
      'message', 'Use 3 to 32 characters: lowercase letters, numbers, dots, dashes or underscores.'
    );
  END IF;

  SELECT p.username INTO _current
  FROM public.profiles p
  WHERE p.user_id = _uid
  FOR UPDATE;

  IF _current IS NULL AND NOT FOUND THEN
    RETURN jsonb_build_object('ok', false, 'error', 'missing', 'message', 'No profile found for this account.');
  END IF;

  IF _current = _clean THEN
    RETURN jsonb_build_object('ok', false, 'error', 'unchanged', 'message', 'That is already your username.');
  END IF;

  BEGIN
    UPDATE public.profiles SET username = _clean WHERE user_id = _uid;
  EXCEPTION WHEN unique_violation THEN
    RETURN jsonb_build_object('ok', false, 'error', 'taken', 'message', 'That username is already taken.');
  END;

  RETURN jsonb_build_object('ok', true, 'username', _clean);
END;
$function$;

CREATE OR REPLACE FUNCTION public.set_study_prefs(_patch jsonb)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if _patch is null or jsonb_typeof(_patch) <> 'object' then raise exception 'Expected an object'; end if;

  insert into public.student_prefs (user_id) values (_uid) on conflict (user_id) do nothing;

  update public.student_prefs
     set weekly_goal_days = coalesce((_patch->>'weekly_goal_days')::integer, weekly_goal_days),
         session_minutes = coalesce((_patch->>'session_minutes')::integer, session_minutes),
         leaderboard_visible = coalesce((_patch->>'leaderboard_visible')::boolean, leaderboard_visible),
         reminders_enabled = coalesce((_patch->>'reminders_enabled')::boolean, reminders_enabled),
         animations_enabled = coalesce((_patch->>'animations_enabled')::boolean, animations_enabled),
         encouragement_enabled = coalesce((_patch->>'encouragement_enabled')::boolean, encouragement_enabled),
         updated_at = now()
   where user_id = _uid;

  return public.my_study_prefs();
end;
$function$;

CREATE OR REPLACE FUNCTION public.slugify_topic_name(txt text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public', 'pg_temp'
AS $function$
  select coalesce(
    nullif(
      btrim(
        regexp_replace(
          regexp_replace(
            btrim(
              regexp_replace(
                normalize(lower(coalesce(txt, '')), NFKD),
                '[^a-z0-9\s-]', ' ', 'g'
              )
            ),
            '\s+', '-', 'g'
          ),
          '-+', '-', 'g'
        ),
        '-'
      ),
      ''
    ),
    'topic'
  );
$function$;

CREATE OR REPLACE FUNCTION public.snapshot_content_revision()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_actor uuid;
  v_username text;
  v_version integer;
  v_changed boolean;
begin
  select p.user_id, p.username into v_actor, v_username
  from public.profiles p where p.user_id = auth.uid();

  if tg_table_name = 'lessons' then
    v_changed := (old.title is distinct from new.title)
              or (old.content is distinct from new.content)
              or (old.video_url is distinct from new.video_url)
              or (old.sort_order is distinct from new.sort_order);
    if not v_changed then return new; end if;
    insert into public.content_revisions
      (entity_type, entity_id, title, content, extra, version, created_by, created_by_username)
    values
      ('lesson', old.id, old.title, old.content,
       jsonb_build_object('video_url', old.video_url, 'sort_order', old.sort_order),
       coalesce((select max(version) + 1 from public.content_revisions r
                 where r.entity_type = 'lesson' and r.entity_id = old.id), 1),
       v_actor, v_username);
  elsif tg_table_name = 'study_materials' then
    v_changed := (old.title is distinct from new.title)
              or (old.content is distinct from new.content)
              or (old.material_type is distinct from new.material_type)
              or (old.file_url is distinct from new.file_url);
    if not v_changed then return new; end if;
    insert into public.content_revisions
      (entity_type, entity_id, title, content, extra, version, created_by, created_by_username)
    values
      ('material', old.id, old.title, old.content,
       jsonb_build_object('material_type', old.material_type, 'file_url', old.file_url),
       coalesce((select max(version) + 1 from public.content_revisions r
                 where r.entity_type = 'material' and r.entity_id = old.id), 1),
       v_actor, v_username);
  end if;

  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.start_study_session(_minutes integer DEFAULT 20)
 RETURNS jsonb
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if _minutes not in (10, 20, 30) then raise exception 'Choose a 10, 20 or 30 minute session'; end if;

  perform public.set_aside_stale_study_sessions(_uid);

  update public.study_sessions
     set status = 'set_aside',
         ended_at = now(),
         elapsed_seconds = elapsed_seconds + greatest(
           0,
           least(
             greatest(planned_minutes * 60 - elapsed_seconds, 0),
             floor(extract(epoch from (now() - started_at)))::integer
           )
         )
   where user_id = _uid and status = 'active';

  insert into public.study_sessions (user_id, planned_minutes, last_activity_at)
  values (_uid, _minutes, now())
  returning * into _row;

  return jsonb_build_object(
    'id', _row.id,
    'planned_minutes', _row.planned_minutes,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds
  );
end;
$function$;

CREATE OR REPLACE FUNCTION public.syllabus_coverage()
 RETURNS TABLE(board text, spec_code text, level text, area text, code text, title text, tier text, subject_slug text, topic_slug text, topic_name text, mapped boolean, topic_note_chars integer, topic_questions integer, topic_materials integer, exam_tier_questions integer, technique_materials integer, statement_questions integer, topic_ready boolean, a_star_ready boolean)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  with per_topic as (
    select t.id,
           (coalesce((select sum(length(l.content)) from public.lessons l where l.topic_id = t.id), 0)
            + coalesce((select sum(length(m.content)) from public.study_materials m
                         where m.topic_id = t.id
                           and lower(replace(coalesce(m.material_type, ''), '_', '-')) = 'notes'), 0))::int as note_chars,
           (select count(*) from public.questions q join public.quizzes z on z.id = q.quiz_id where z.topic_id = t.id)::int as questions,
           (select count(*) from public.study_materials m where m.topic_id = t.id)::int as materials,
           (select count(*) from public.questions q join public.quizzes z on z.id = q.quiz_id
             where z.topic_id = t.id and lower(coalesce(q.difficulty, '')) = 'exam')::int as exam_questions,
           (select count(*) from public.study_materials m
             where m.topic_id = t.id
               and lower(replace(coalesce(m.material_type, ''), '_', '-')) = 'exam-technique')::int as technique_materials
      from public.topics t
  )
  select st.board,
         st.spec_code,
         st.level,
         st.area,
         st.code,
         st.title,
         st.tier,
         sub.slug as subject_slug,
         t.slug as topic_slug,
         t.name as topic_name,
         (st.topic_id is not null) as mapped,
         coalesce(pt.note_chars, 0) as topic_note_chars,
         coalesce(pt.questions, 0) as topic_questions,
         coalesce(pt.materials, 0) as topic_materials,
         coalesce(pt.exam_questions, 0) as exam_tier_questions,
         coalesce(pt.technique_materials, 0) as technique_materials,
         (select count(*) from public.questions q where q.statement_id = st.id)::int as statement_questions,
         (st.topic_id is not null and coalesce(pt.note_chars, 0) >= 1000 and coalesce(pt.questions, 0) >= 15) as topic_ready,
         (st.topic_id is not null
            and coalesce(pt.exam_questions, 0) >= 5
            and coalesce(pt.technique_materials, 0) >= 1) as a_star_ready
    from public.syllabus_statements st
    left join public.topics t on t.id = st.topic_id
    left join per_topic pt on pt.id = st.topic_id
    left join public.subject_levels sl on sl.id = t.subject_level_id
    left join public.subjects sub on sub.id = sl.subject_id
   where public.is_admin(auth.uid())
   order by st.spec_code, st.sort_order, st.code;
$function$;

CREATE OR REPLACE FUNCTION public.teacher_covers_level(_user_id uuid, _subject_level_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select _user_id is not null
     and _subject_level_id is not null
     and exists (
       select 1
         from public.teacher_subjects ts
         join public.subject_levels sl on sl.subject_id = ts.subject_id
        where ts.user_id = _user_id
          and sl.id = _subject_level_id
     );
$function$;

CREATE OR REPLACE FUNCTION public.today_goal_met(p_user_id uuid)
 RETURNS boolean
 LANGUAGE sql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select exists (
      select 1 from public.study_sessions s
      where s.user_id = p_user_id and s.status = 'completed'
        and s.started_at::date = current_date
    )
    or coalesce((
      select sum(e.points) from public.xp_events e
      where e.user_id = p_user_id and e.created_at::date = current_date
    ), 0) >= 50;
$function$;

CREATE OR REPLACE FUNCTION public.topic_objective_mastery(_topic_id uuid)
 RETURNS TABLE(objective_id uuid, code text, statement text, sort_order integer, checks integer, attempted integer, correct integer, state text, evidence_count integer, days_with_evidence integer, confidence text, confidence_rank integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  select o.id,
         o.code,
         o.statement,
         o.sort_order,
         coalesce(s.checks, 0),
         coalesce(s.seen, 0),
         coalesce(s.current_correct, 0),
         case
           when coalesce(s.seen, 0) = 0 then 'not_started'
           when coalesce(s.checks, 0) > 0
             and coalesce(s.current_correct, 0) >= s.checks then 'mastered'
           else 'working'
         end,
         coalesce(s.evidence_count, 0),
         coalesce(s.days_with_evidence, 0),
         coalesce(s.confidence, 'none'),
         coalesce(s.confidence_rank, 0)
    from public.learning_objectives o
    left join public.my_objective_evidence_stats() s on s.objective_id = o.id
   where o.topic_id = _topic_id
   order by o.sort_order, o.code;
$function$;

CREATE OR REPLACE FUNCTION public.topics_set_slug()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public', 'pg_temp'
AS $function$
declare
  base text;
  candidate text;
  n int := 1;
begin
  if new.slug is null or btrim(new.slug) = '' then
    base := public.slugify_topic_name(new.name);
    candidate := base;
    while exists (
      select 1 from public.topics
      where slug = candidate
        and subject_level_id is not distinct from new.subject_level_id
        and id is distinct from new.id
    ) loop
      n := n + 1;
      candidate := base || '-' || n;
    end loop;
    new.slug := candidate;
  end if;
  return new;
end;
$function$;

CREATE OR REPLACE FUNCTION public.touch_streak(p_user_id uuid)
 RETURNS void
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_last date;
begin
  if p_user_id is null then return; end if;
  insert into public.streaks (user_id, current_streak, longest_streak, last_active)
  values (p_user_id, 1, 1, current_date)
  on conflict (user_id) do nothing;

  select last_active into v_last from public.streaks where user_id = p_user_id;
  if v_last = current_date then
    return; -- already counted today
  elsif v_last = current_date - 1 then
    update public.streaks
      set current_streak = current_streak + 1,
          longest_streak = greatest(longest_streak, current_streak + 1),
          last_active = current_date, updated_at = now()
      where user_id = p_user_id;
  else
    update public.streaks set current_streak = 1, last_active = current_date, updated_at = now()
      where user_id = p_user_id;
  end if;
end;
$function$;

CREATE OR REPLACE FUNCTION public.update_updated_at()
 RETURNS trigger
 LANGUAGE plpgsql
 SET search_path TO 'public'
AS $function$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$function$;

CREATE OR REPLACE FUNCTION public.username_is_canonical(raw text)
 RETURNS boolean
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select raw is not null and raw ~ '^[a-z0-9._-]{3,32}$';
$function$;

CREATE OR REPLACE FUNCTION public.username_sanitize(raw text)
 RETURNS text
 LANGUAGE sql
 IMMUTABLE
 SET search_path TO 'public'
AS $function$
  select case
    when length(
           regexp_replace(lower(btrim(coalesce(raw, ''))), '[^a-z0-9._-]', '', 'g')
         ) between 3 and 32
    then regexp_replace(lower(btrim(coalesce(raw, ''))), '[^a-z0-9._-]', '', 'g')
    else null
  end;
$function$;

CREATE OR REPLACE FUNCTION public.write_admin_audit_log()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
declare
  v_actor uuid;
  v_username text;
  v_action text;
  v_old_label text;
  v_new_label text;
  v_diff jsonb;
begin
  select p.user_id, p.username into v_actor, v_username
  from public.profiles p where p.user_id = auth.uid();

  if tg_op = 'INSERT' then
    v_action := 'create';
  elsif tg_op = 'UPDATE' then
    if new is not distinct from old then return null; end if;
    v_action := 'update';
  elsif tg_op = 'DELETE' then
    v_action := 'delete';
  end if;

  v_new_label := coalesce(to_jsonb(new)->>'title', to_jsonb(new)->>'name', to_jsonb(new)->>'username');
  v_old_label := coalesce(to_jsonb(old)->>'title', to_jsonb(old)->>'name', to_jsonb(old)->>'username');
  v_diff := jsonb_build_object(
    'before', to_jsonb(old),
    'after', to_jsonb(new)
  );

  insert into public.admin_audit_log (actor_id, actor_username, action, entity, entity_id, entity_label, details)
  values (
    v_actor,
    v_username,
    v_action,
    tg_table_name,
    coalesce(to_jsonb(new)->>'id', to_jsonb(old)->>'id')::uuid,
    coalesce(v_new_label, v_old_label),
    v_diff
  );

  -- Owner alerts: content deletions and user_roles changes.
  if v_action = 'delete' or tg_table_name = 'user_roles' then
    perform public.notify_admins_of_sensitive_event(
      v_action, tg_table_name, coalesce(v_new_label, v_old_label), v_username);
  end if;

  return null;
end;
$function$;

CREATE OR REPLACE FUNCTION public.xp_ledger_integrity()
 RETURNS TABLE(user_id uuid, total_points bigint, events integer, duplicate_refs integer, orphan_daily_rows integer)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select
    e.user_id,
    coalesce(sum(e.points), 0)::bigint as total_points,
    count(*)::integer as events,
    (select count(*)::integer from (
       select 1 from public.xp_events x
        where x.user_id = e.user_id
        group by x.user_id, x.tool, x.ref
       having count(*) > 1
     ) d) as duplicate_refs,
    (select count(*)::integer from public.xp_daily y
      where y.user_id = e.user_id
        and y.points > 0
        and not exists (
          select 1 from public.xp_events x
           where x.user_id = y.user_id
             and x.tool = y.tool
             and x.created_at::date = y.day
        )) as orphan_daily_rows
  from public.xp_events e
  group by e.user_id;
$function$;

CREATE OR REPLACE FUNCTION public.xp_on_flashcard_review()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if public.award_xp(new.user_id, 'flashcards', new.flashcard_id::text, 5, 40) then
    perform public.touch_streak(new.user_id);
  end if;
  return null;
end;
$function$;

CREATE OR REPLACE FUNCTION public.xp_on_lesson_complete()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if new.completed and (old.completed is not true) then
    if public.award_xp(new.user_id, 'lesson', new.lesson_id::text, 10, 60) then
      perform public.touch_streak(new.user_id);
    end if;
  end if;
  return null;
end;
$function$;

CREATE OR REPLACE FUNCTION public.xp_on_material_complete()
 RETURNS trigger
 LANGUAGE plpgsql
 SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
begin
  if new.completed and (old.completed is not true) then
    if public.award_xp(new.user_id, 'note', new.material_id::text, 10, 60) then
      perform public.touch_streak(new.user_id);
    end if;
  end if;
  return null;
end;
$function$;


-- ============ triggers ============
drop trigger if exists "audit_announcements_changes" on public."announcements";
CREATE TRIGGER audit_announcements_changes AFTER INSERT OR DELETE OR UPDATE ON announcements FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "on_feedback_created" on public."content_feedback";
CREATE TRIGGER on_feedback_created AFTER INSERT ON content_feedback FOR EACH ROW EXECUTE FUNCTION notify_admins_new_feedback();
drop trigger if exists "on_feedback_error_alert" on public."content_feedback";
CREATE TRIGGER on_feedback_error_alert AFTER INSERT ON content_feedback FOR EACH ROW EXECUTE FUNCTION notify_admins_error_feedback();
drop trigger if exists "notify_admins_of_data_request" on public."data_requests";
CREATE TRIGGER notify_admins_of_data_request AFTER INSERT ON data_requests FOR EACH ROW EXECUTE FUNCTION pdpl_notify_admins_of_request();
drop trigger if exists "set_data_request_email" on public."data_requests";
CREATE TRIGGER set_data_request_email BEFORE INSERT ON data_requests FOR EACH ROW EXECUTE FUNCTION pdpl_snapshot_request_email();
drop trigger if exists "audit_email_suppressions_changes" on public."email_suppressions";
CREATE TRIGGER audit_email_suppressions_changes AFTER INSERT OR DELETE OR UPDATE ON email_suppressions FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "on_feedback_reply_notify" on public."feedback_messages";
CREATE TRIGGER on_feedback_reply_notify AFTER INSERT ON feedback_messages FOR EACH ROW EXECUTE FUNCTION notify_feedback_reply();
drop trigger if exists "xp_flashcard_review" on public."flashcard_progress";
CREATE TRIGGER xp_flashcard_review AFTER INSERT ON flashcard_progress FOR EACH ROW EXECUTE FUNCTION xp_on_flashcard_review();
drop trigger if exists "audit_flashcard_sets_changes" on public."flashcard_sets";
CREATE TRIGGER audit_flashcard_sets_changes AFTER INSERT OR DELETE OR UPDATE ON flashcard_sets FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "update_flashcard_sets_updated_at" on public."flashcard_sets";
CREATE TRIGGER update_flashcard_sets_updated_at BEFORE UPDATE ON flashcard_sets FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_flashcards_changes" on public."flashcards";
CREATE TRIGGER audit_flashcards_changes AFTER INSERT OR DELETE OR UPDATE ON flashcards FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "audit_homework_changes" on public."homework";
CREATE TRIGGER audit_homework_changes AFTER INSERT OR DELETE OR UPDATE ON homework FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "update_homework_updated_at" on public."homework";
CREATE TRIGGER update_homework_updated_at BEFORE UPDATE ON homework FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "trg_log_homework_submissions" on public."homework_submissions";
CREATE TRIGGER trg_log_homework_submissions AFTER INSERT ON homework_submissions FOR EACH ROW EXECUTE FUNCTION log_student_activity();
drop trigger if exists "update_learning_objectives_updated_at" on public."learning_objectives";
CREATE TRIGGER update_learning_objectives_updated_at BEFORE UPDATE ON learning_objectives FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "xp_lesson_complete" on public."lesson_progress";
CREATE TRIGGER xp_lesson_complete AFTER INSERT OR UPDATE OF completed ON lesson_progress FOR EACH ROW EXECUTE FUNCTION xp_on_lesson_complete();
drop trigger if exists "audit_lessons_changes" on public."lessons";
CREATE TRIGGER audit_lessons_changes AFTER INSERT OR DELETE OR UPDATE ON lessons FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "trg_lessons_revision" on public."lessons";
CREATE TRIGGER trg_lessons_revision BEFORE UPDATE ON lessons FOR EACH ROW EXECUTE FUNCTION snapshot_content_revision();
drop trigger if exists "update_lessons_updated_at" on public."lessons";
CREATE TRIGGER update_lessons_updated_at BEFORE UPDATE ON lessons FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "set_material_progress_updated_at" on public."material_progress";
CREATE TRIGGER set_material_progress_updated_at BEFORE UPDATE ON material_progress FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');
drop trigger if exists "xp_material_complete" on public."material_progress";
CREATE TRIGGER xp_material_complete AFTER INSERT OR UPDATE OF completed ON material_progress FOR EACH ROW EXECUTE FUNCTION xp_on_material_complete();
drop trigger if exists "update_objective_reviews_updated_at" on public."objective_reviews";
CREATE TRIGGER update_objective_reviews_updated_at BEFORE UPDATE ON objective_reviews FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_past_papers_changes" on public."past_papers";
CREATE TRIGGER audit_past_papers_changes AFTER INSERT OR DELETE OR UPDATE ON past_papers FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "set_past_papers_updated_at" on public."past_papers";
CREATE TRIGGER set_past_papers_updated_at BEFORE UPDATE ON past_papers FOR EACH ROW EXECUTE FUNCTION moddatetime('updated_at');
drop trigger if exists "protect_profile_identity_fields" on public."profiles";
CREATE TRIGGER protect_profile_identity_fields BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION protect_profile_identity_fields();
drop trigger if exists "update_profiles_updated_at" on public."profiles";
CREATE TRIGGER update_profiles_updated_at BEFORE UPDATE ON profiles FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_questions_changes" on public."questions";
CREATE TRIGGER audit_questions_changes AFTER INSERT OR DELETE OR UPDATE ON questions FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "trg_log_quiz_attempts" on public."quiz_attempts";
CREATE TRIGGER trg_log_quiz_attempts AFTER INSERT ON quiz_attempts FOR EACH ROW EXECUTE FUNCTION log_student_activity();
drop trigger if exists "audit_quizzes_changes" on public."quizzes";
CREATE TRIGGER audit_quizzes_changes AFTER INSERT OR DELETE OR UPDATE ON quizzes FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "update_quizzes_updated_at" on public."quizzes";
CREATE TRIGGER update_quizzes_updated_at BEFORE UPDATE ON quizzes FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "update_spec_papers_updated_at" on public."spec_papers";
CREATE TRIGGER update_spec_papers_updated_at BEFORE UPDATE ON spec_papers FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_study_materials_changes" on public."study_materials";
CREATE TRIGGER audit_study_materials_changes AFTER INSERT OR DELETE OR UPDATE ON study_materials FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "trg_materials_revision" on public."study_materials";
CREATE TRIGGER trg_materials_revision BEFORE UPDATE ON study_materials FOR EACH ROW EXECUTE FUNCTION snapshot_content_revision();
drop trigger if exists "update_study_materials_updated_at" on public."study_materials";
CREATE TRIGGER update_study_materials_updated_at BEFORE UPDATE ON study_materials FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "set_study_plans_updated_at" on public."study_plans";
CREATE TRIGGER set_study_plans_updated_at BEFORE UPDATE ON study_plans FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_subject_levels_changes" on public."subject_levels";
CREATE TRIGGER audit_subject_levels_changes AFTER INSERT OR DELETE OR UPDATE ON subject_levels FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "update_subject_levels_updated_at" on public."subject_levels";
CREATE TRIGGER update_subject_levels_updated_at BEFORE UPDATE ON subject_levels FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_subjects_changes" on public."subjects";
CREATE TRIGGER audit_subjects_changes AFTER INSERT OR DELETE OR UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "update_subjects_updated_at" on public."subjects";
CREATE TRIGGER update_subjects_updated_at BEFORE UPDATE ON subjects FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "update_syllabus_statements_updated_at" on public."syllabus_statements";
CREATE TRIGGER update_syllabus_statements_updated_at BEFORE UPDATE ON syllabus_statements FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "audit_topics_changes" on public."topics";
CREATE TRIGGER audit_topics_changes AFTER INSERT OR DELETE OR UPDATE ON topics FOR EACH ROW EXECUTE FUNCTION write_admin_audit_log();
drop trigger if exists "topics_set_slug" on public."topics";
CREATE TRIGGER topics_set_slug BEFORE INSERT OR UPDATE OF name, slug ON topics FOR EACH ROW EXECUTE FUNCTION topics_set_slug();
drop trigger if exists "update_topics_updated_at" on public."topics";
CREATE TRIGGER update_topics_updated_at BEFORE UPDATE ON topics FOR EACH ROW EXECUTE FUNCTION update_updated_at();
drop trigger if exists "user_roles_writer_guard" on public."user_roles";
CREATE TRIGGER user_roles_writer_guard BEFORE INSERT OR DELETE OR UPDATE ON user_roles FOR EACH ROW EXECUTE FUNCTION enforce_user_roles_writer();

-- ============ row level security ============
alter table public."objective_reviews" enable row level security;
alter table public."exam_dates" enable row level security;
alter table public."xp_events" enable row level security;
alter table public."email_suppressions" enable row level security;
alter table public."admin_audit_log_archive" enable row level security;
alter table public."admin_audit_log" enable row level security;
alter table public."syllabus_statements" enable row level security;
alter table public."question_timings" enable row level security;
alter table public."notifications" enable row level security;
alter table public."bookmarks" enable row level security;
alter table public."announcements" enable row level security;
alter table public."user_roles" enable row level security;
alter table public."study_materials" enable row level security;
alter table public."ai_audit_log" enable row level security;
alter table public."homework_submissions" enable row level security;
alter table public."questions" enable row level security;
alter table public."quiz_attempts" enable row level security;
alter table public."xp_daily" enable row level security;
alter table public."lessons" enable row level security;
alter table public."lesson_progress" enable row level security;
alter table public."homework" enable row level security;
alter table public."subjects" enable row level security;
alter table public."quizzes" enable row level security;
alter table public."subject_levels" enable row level security;
alter table public."topics" enable row level security;
alter table public."plans" enable row level security;
alter table public."announcement_reads" enable row level security;
alter table public."streaks" enable row level security;
alter table public."subscriptions" enable row level security;
alter table public."feedback_messages" enable row level security;
alter table public."parent_link_invites" enable row level security;
alter table public."login_lookup_throttle" enable row level security;
alter table public."weekly_reports" enable row level security;
alter table public."parent_student_links" enable row level security;
alter table public."ai_correction" enable row level security;
alter table public."_seed_fixes" enable row level security;
alter table public."past_papers" enable row level security;
alter table public."material_progress" enable row level security;
alter table public."flashcard_sets" enable row level security;
alter table public."practice_attempts" enable row level security;
alter table public."content_feedback" enable row level security;
alter table public."question_bookmarks" enable row level security;
alter table public."profiles" enable row level security;
alter table public."flashcards" enable row level security;
alter table public."flashcard_progress" enable row level security;
alter table public."content_file_versions" enable row level security;
alter table public."content_revisions" enable row level security;
alter table public."student_subject_prefs" enable row level security;
alter table public."study_plans" enable row level security;
alter table public."mark_disputes" enable row level security;
alter table public."past_paper_link_checks" enable row level security;
alter table public."past_paper_attempts" enable row level security;
alter table public."study_sessions" enable row level security;
alter table public."student_prefs" enable row level security;
alter table public."consent_records" enable row level security;
alter table public."blocked_signup_domains" enable row level security;
alter table public."teacher_subjects" enable row level security;
alter table public."data_requests" enable row level security;
alter table public."download_leads" enable row level security;
alter table public."user_sessions" enable row level security;
alter table public."learning_objectives" enable row level security;
alter table public."stripe_events" enable row level security;
alter table public."rate_limit_events" enable row level security;
alter table public."objective_evidence" enable row level security;
alter table public."paper_statements" enable row level security;
alter table public."paper_statements" force row level security;
alter table public."spec_papers" enable row level security;
alter table public."spec_papers" force row level security;

drop policy if exists "Admin audit log read - approved admins only" on public."admin_audit_log";
create policy "Admin audit log read - approved admins only" on public."admin_audit_log" for select using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND (r.is_approved = true)))));
drop policy if exists "Archive read - approved admins only" on public."admin_audit_log_archive";
create policy "Archive read - approved admins only" on public."admin_audit_log_archive" for select to "authenticated" using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND r.is_approved))));
drop policy if exists "Admins can manage all AI audit log" on public."ai_audit_log";
create policy "Admins can manage all AI audit log" on public."ai_audit_log" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Students can view own AI audit log" on public."ai_audit_log";
create policy "Students can view own AI audit log" on public."ai_audit_log" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage all AI corrections" on public."ai_correction";
create policy "Admins can manage all AI corrections" on public."ai_correction" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Students can insert own AI corrections" on public."ai_correction";
create policy "Students can insert own AI corrections" on public."ai_correction" for insert to "authenticated" with check (((user_id = auth.uid()) AND ((EXISTS ( SELECT 1
   FROM user_roles
  WHERE ((user_roles.user_id = auth.uid()) AND (user_roles.role = 'admin'::app_role) AND (user_roles.is_approved = true) AND is_aal2()))) OR (EXISTS ( SELECT 1
   FROM subscriptions
  WHERE ((subscriptions.user_id = auth.uid()) AND (((subscriptions.status = ANY (ARRAY['active'::text, 'trialing'::text])) AND ((subscriptions.ends_at IS NULL) OR (subscriptions.ends_at > (now() - '3 days'::interval)))) OR ((subscriptions.status = 'past_due'::text) AND (COALESCE(subscriptions.ends_at, subscriptions.updated_at) > (now() - '3 days'::interval))))))))));
drop policy if exists "Students can view own AI corrections" on public."ai_correction";
create policy "Students can view own AI corrections" on public."ai_correction" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users clear own announcement state" on public."announcement_reads";
create policy "Users clear own announcement state" on public."announcement_reads" for delete to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users mark own announcements read" on public."announcement_reads";
create policy "Users mark own announcements read" on public."announcement_reads" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users read own announcement state" on public."announcement_reads";
create policy "Users read own announcement state" on public."announcement_reads" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users update own announcement state" on public."announcement_reads";
create policy "Users update own announcement state" on public."announcement_reads" for update to "authenticated" using ((user_id = auth.uid())) with check ((user_id = auth.uid()));
drop policy if exists "Admins can manage announcements" on public."announcements";
create policy "Admins can manage announcements" on public."announcements" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Authenticated can view announcements" on public."announcements";
create policy "Authenticated can view announcements" on public."announcements" for select to "authenticated" using (true);
drop policy if exists "Users can delete own bookmarks" on public."bookmarks";
create policy "Users can delete own bookmarks" on public."bookmarks" for delete to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can insert own bookmarks" on public."bookmarks";
create policy "Users can insert own bookmarks" on public."bookmarks" for insert with check ((auth.uid() = user_id));
drop policy if exists "Users can view own bookmarks" on public."bookmarks";
create policy "Users can view own bookmarks" on public."bookmarks" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins read all consent records" on public."consent_records";
create policy "Admins read all consent records" on public."consent_records" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users read own consent records" on public."consent_records";
create policy "Users read own consent records" on public."consent_records" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage all feedback" on public."content_feedback";
create policy "Admins can manage all feedback" on public."content_feedback" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Users can insert own feedback" on public."content_feedback";
create policy "Users can insert own feedback" on public."content_feedback" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users can view own feedback" on public."content_feedback";
create policy "Users can view own feedback" on public."content_feedback" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins manage content file versions" on public."content_file_versions";
create policy "Admins manage content file versions" on public."content_file_versions" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Content revisions read - approved admins only" on public."content_revisions";
create policy "Content revisions read - approved admins only" on public."content_revisions" for select using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND (r.is_approved = true)))));
drop policy if exists "Admins manage data requests" on public."data_requests";
create policy "Admins manage data requests" on public."data_requests" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Users file own data requests" on public."data_requests";
create policy "Users file own data requests" on public."data_requests" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users read own data requests" on public."data_requests";
create policy "Users read own data requests" on public."data_requests" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users withdraw own pending request" on public."data_requests";
create policy "Users withdraw own pending request" on public."data_requests" for delete to "authenticated" using (((user_id = auth.uid()) AND (status = 'pending'::text)));
drop policy if exists "download_leads_admin_read" on public."download_leads";
create policy "download_leads_admin_read" on public."download_leads" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "download_leads_public_insert" on public."download_leads";
create policy "download_leads_public_insert" on public."download_leads" for insert to "anon", "authenticated" with check (true);
drop policy if exists "admins_clear_suppressions" on public."email_suppressions";
create policy "admins_clear_suppressions" on public."email_suppressions" for delete to "authenticated" using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND (r.is_approved = true)))));
drop policy if exists "admins_view_suppressions" on public."email_suppressions";
create policy "admins_view_suppressions" on public."email_suppressions" for select to "authenticated" using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND (r.is_approved = true)))));
drop policy if exists "delete own exam dates" on public."exam_dates";
create policy "delete own exam dates" on public."exam_dates" for delete using ((auth.uid() = user_id));
drop policy if exists "insert own exam dates" on public."exam_dates";
create policy "insert own exam dates" on public."exam_dates" for insert with check ((auth.uid() = user_id));
drop policy if exists "read own exam dates" on public."exam_dates";
create policy "read own exam dates" on public."exam_dates" for select using ((auth.uid() = user_id));
drop policy if exists "update own exam dates" on public."exam_dates";
create policy "update own exam dates" on public."exam_dates" for update using ((auth.uid() = user_id)) with check ((auth.uid() = user_id));
drop policy if exists "Admins post to any thread" on public."feedback_messages";
create policy "Admins post to any thread" on public."feedback_messages" for insert to "authenticated" with check (is_admin(auth.uid()));
drop policy if exists "Thread participants read messages" on public."feedback_messages";
create policy "Thread participants read messages" on public."feedback_messages" for select to "authenticated" using (((sender_id = auth.uid()) OR is_admin(auth.uid()) OR (EXISTS ( SELECT 1
   FROM content_feedback f
  WHERE ((f.id = feedback_messages.feedback_id) AND (f.user_id = auth.uid()))))));
drop policy if exists "Users post to their own thread" on public."feedback_messages";
create policy "Users post to their own thread" on public."feedback_messages" for insert to "authenticated" with check (((sender_id = auth.uid()) AND (EXISTS ( SELECT 1
   FROM content_feedback f
  WHERE ((f.id = feedback_messages.feedback_id) AND (f.user_id = auth.uid()))))));
drop policy if exists "Admins can view all flashcard_progress" on public."flashcard_progress";
create policy "Admins can view all flashcard_progress" on public."flashcard_progress" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users can insert own flashcard_progress" on public."flashcard_progress";
create policy "Users can insert own flashcard_progress" on public."flashcard_progress" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users can update own flashcard_progress" on public."flashcard_progress";
create policy "Users can update own flashcard_progress" on public."flashcard_progress" for update to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can view own flashcard_progress" on public."flashcard_progress";
create policy "Users can view own flashcard_progress" on public."flashcard_progress" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage flashcard_sets" on public."flashcard_sets";
create policy "Admins can manage flashcard_sets" on public."flashcard_sets" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Authenticated can view flashcard_sets" on public."flashcard_sets";
create policy "Authenticated can view flashcard_sets" on public."flashcard_sets" for select to "authenticated" using (true);
drop policy if exists "Admins can manage flashcards" on public."flashcards";
create policy "Admins can manage flashcards" on public."flashcards" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Authenticated can view flashcards" on public."flashcards";
create policy "Authenticated can view flashcards" on public."flashcards" for select to "authenticated" using (true);
drop policy if exists "Admins can manage homework" on public."homework";
create policy "Admins can manage homework" on public."homework" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view homework" on public."homework";
create policy "Anyone authenticated can view homework" on public."homework" for select to "authenticated" using (true);
drop policy if exists "Admins can manage all submissions" on public."homework_submissions";
create policy "Admins can manage all submissions" on public."homework_submissions" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Parents can view linked student submissions" on public."homework_submissions";
create policy "Parents can view linked student submissions" on public."homework_submissions" for select to "authenticated" using ((has_role(auth.uid(), 'parent'::app_role) AND is_linked_parent(auth.uid(), user_id)));
drop policy if exists "Users can insert own submissions" on public."homework_submissions";
create policy "Users can insert own submissions" on public."homework_submissions" for insert with check ((auth.uid() = user_id));
drop policy if exists "Users can view own submissions" on public."homework_submissions";
create policy "Users can view own submissions" on public."homework_submissions" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage objectives" on public."learning_objectives";
create policy "Admins can manage objectives" on public."learning_objectives" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view objectives" on public."learning_objectives";
create policy "Anyone authenticated can view objectives" on public."learning_objectives" for select to "authenticated" using (true);
drop policy if exists "Anyone can view objectives" on public."learning_objectives";
create policy "Anyone can view objectives" on public."learning_objectives" for select to "anon" using (true);
drop policy if exists "Admins can view all progress" on public."lesson_progress";
create policy "Admins can view all progress" on public."lesson_progress" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Parents can view linked student progress" on public."lesson_progress";
create policy "Parents can view linked student progress" on public."lesson_progress" for select to "authenticated" using ((has_role(auth.uid(), 'parent'::app_role) AND is_linked_parent(auth.uid(), user_id)));
drop policy if exists "Users can insert own progress" on public."lesson_progress";
create policy "Users can insert own progress" on public."lesson_progress" for insert with check ((auth.uid() = user_id));
drop policy if exists "Users can update own progress" on public."lesson_progress";
create policy "Users can update own progress" on public."lesson_progress" for update to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can view own progress" on public."lesson_progress";
create policy "Users can view own progress" on public."lesson_progress" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage lessons" on public."lessons";
create policy "Admins can manage lessons" on public."lessons" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view lessons" on public."lessons";
create policy "Anyone authenticated can view lessons" on public."lessons" for select to "authenticated" using (true);
drop policy if exists "Anyone can view lessons" on public."lessons";
create policy "Anyone can view lessons" on public."lessons" for select to "anon" using (true);
drop policy if exists "No client access to login throttle" on public."login_lookup_throttle";
create policy "No client access to login throttle" on public."login_lookup_throttle" for all to "authenticated" using (false) with check (false);
drop policy if exists "Admins can read all mark disputes" on public."mark_disputes";
create policy "Admins can read all mark disputes" on public."mark_disputes" for select using (is_admin(auth.uid()));
drop policy if exists "Admins can resolve mark disputes" on public."mark_disputes";
create policy "Admins can resolve mark disputes" on public."mark_disputes" for update using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Students can open own mark disputes" on public."mark_disputes";
create policy "Students can open own mark disputes" on public."mark_disputes" for insert with check (((user_id = auth.uid()) AND (status = 'pending'::text) AND (resolved_at IS NULL) AND (resolved_by IS NULL) AND (verdict = 'MISS'::text)));
drop policy if exists "Students can read own mark disputes" on public."mark_disputes";
create policy "Students can read own mark disputes" on public."mark_disputes" for select using ((user_id = auth.uid()));
drop policy if exists "Users manage own material progress" on public."material_progress";
create policy "Users manage own material progress" on public."material_progress" for all using ((auth.uid() = user_id)) with check ((auth.uid() = user_id));
drop policy if exists "Admins can manage all notifications" on public."notifications";
create policy "Admins can manage all notifications" on public."notifications" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users can update own notifications" on public."notifications";
create policy "Users can update own notifications" on public."notifications" for update to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can view own notifications" on public."notifications";
create policy "Users can view own notifications" on public."notifications" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can view objective evidence" on public."objective_evidence";
create policy "Admins can view objective evidence" on public."objective_evidence" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Students can view their own objective evidence" on public."objective_evidence";
create policy "Students can view their own objective evidence" on public."objective_evidence" for select to "authenticated" using ((auth.uid() = user_id));
drop policy if exists "Admins can manage review schedules" on public."objective_reviews";
create policy "Admins can manage review schedules" on public."objective_reviews" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Students can view their own review schedule" on public."objective_reviews";
create policy "Students can view their own review schedule" on public."objective_reviews" for select to "authenticated" using ((auth.uid() = user_id));
drop policy if exists "Admins manage paper statements" on public."paper_statements";
create policy "Admins manage paper statements" on public."paper_statements" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone can view paper statements" on public."paper_statements";
create policy "Anyone can view paper statements" on public."paper_statements" for select using (true);
drop policy if exists "Service role only" on public."parent_link_invites";
create policy "Service role only" on public."parent_link_invites" for all to "anon", "authenticated" using (false) with check (false);
drop policy if exists "Admins can manage all links" on public."parent_student_links";
create policy "Admins can manage all links" on public."parent_student_links" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Parents can remove own links" on public."parent_student_links";
create policy "Parents can remove own links" on public."parent_student_links" for delete using ((parent_id = auth.uid()));
drop policy if exists "Parents can view own links" on public."parent_student_links";
create policy "Parents can view own links" on public."parent_student_links" for select to "authenticated" using ((parent_id = auth.uid()));
drop policy if exists "Students can view own links" on public."parent_student_links";
create policy "Students can view own links" on public."parent_student_links" for select to "authenticated" using ((student_id = auth.uid()));
drop policy if exists "past paper attempts read own" on public."past_paper_attempts";
create policy "past paper attempts read own" on public."past_paper_attempts" for select to "authenticated" using (((user_id = auth.uid()) OR is_admin(auth.uid())));
drop policy if exists "past paper link checks read - approved admins only" on public."past_paper_link_checks";
create policy "past paper link checks read - approved admins only" on public."past_paper_link_checks" for select using ((EXISTS ( SELECT 1
   FROM user_roles r
  WHERE ((r.user_id = auth.uid()) AND ((r.role = 'admin'::app_role) AND is_aal2()) AND (r.is_approved = true)))));
drop policy if exists "Admins manage past papers" on public."past_papers";
create policy "Admins manage past papers" on public."past_papers" for all using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone can view past papers" on public."past_papers";
create policy "Anyone can view past papers" on public."past_papers" for select to "anon" using (true);
drop policy if exists "Authenticated users can view past papers" on public."past_papers";
create policy "Authenticated users can view past papers" on public."past_papers" for select using ((auth.uid() IS NOT NULL));
drop policy if exists "Admins can view all practice_attempts" on public."practice_attempts";
create policy "Admins can view all practice_attempts" on public."practice_attempts" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users can view own practice_attempts" on public."practice_attempts";
create policy "Users can view own practice_attempts" on public."practice_attempts" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can update all profiles" on public."profiles";
create policy "Admins can update all profiles" on public."profiles" for update to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Admins can view all profiles" on public."profiles";
create policy "Admins can view all profiles" on public."profiles" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Parents can view their linked students" on public."profiles";
create policy "Parents can view their linked students" on public."profiles" for select to "authenticated" using ((EXISTS ( SELECT 1
   FROM parent_student_links l
  WHERE ((l.parent_id = auth.uid()) AND (l.student_id = profiles.user_id)))));
drop policy if exists "System inserts profiles" on public."profiles";
create policy "System inserts profiles" on public."profiles" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users can update own profile" on public."profiles";
create policy "Users can update own profile" on public."profiles" for update to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can view own profile" on public."profiles";
create policy "Users can view own profile" on public."profiles" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins view all question bookmarks" on public."question_bookmarks";
create policy "Admins view all question bookmarks" on public."question_bookmarks" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users manage own question bookmarks" on public."question_bookmarks";
create policy "Users manage own question bookmarks" on public."question_bookmarks" for all to "authenticated" using ((user_id = auth.uid())) with check ((user_id = auth.uid()));
drop policy if exists "admins read all question timings" on public."question_timings";
create policy "admins read all question timings" on public."question_timings" for select using (is_admin(auth.uid()));
drop policy if exists "insert own question timings" on public."question_timings";
create policy "insert own question timings" on public."question_timings" for insert with check ((auth.uid() = user_id));
drop policy if exists "read own question timings" on public."question_timings";
create policy "read own question timings" on public."question_timings" for select using ((auth.uid() = user_id));
drop policy if exists "Admins can manage questions" on public."questions";
create policy "Admins can manage questions" on public."questions" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view questions" on public."questions";
create policy "Anyone authenticated can view questions" on public."questions" for select to "authenticated" using (true);
drop policy if exists "Admins can update attempts" on public."quiz_attempts";
create policy "Admins can update attempts" on public."quiz_attempts" for update using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Admins can view all attempts" on public."quiz_attempts";
create policy "Admins can view all attempts" on public."quiz_attempts" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Parents can view linked student attempts" on public."quiz_attempts";
create policy "Parents can view linked student attempts" on public."quiz_attempts" for select to "authenticated" using ((has_role(auth.uid(), 'parent'::app_role) AND is_linked_parent(auth.uid(), user_id)));
drop policy if exists "Users can insert own attempts" on public."quiz_attempts";
create policy "Users can insert own attempts" on public."quiz_attempts" for insert with check ((auth.uid() = user_id));
drop policy if exists "Users can view own attempts" on public."quiz_attempts";
create policy "Users can view own attempts" on public."quiz_attempts" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage quizzes" on public."quizzes";
create policy "Admins can manage quizzes" on public."quizzes" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view published quizzes" on public."quizzes";
create policy "Anyone authenticated can view published quizzes" on public."quizzes" for select to "authenticated" using (((is_published = true) OR is_admin(auth.uid())));
drop policy if exists "Anyone can view published quizzes" on public."quizzes";
create policy "Anyone can view published quizzes" on public."quizzes" for select to "anon" using (((is_published = true) OR is_admin(auth.uid())));
drop policy if exists "Admins manage spec papers" on public."spec_papers";
create policy "Admins manage spec papers" on public."spec_papers" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone can view spec papers" on public."spec_papers";
create policy "Anyone can view spec papers" on public."spec_papers" for select using (true);
drop policy if exists "streaks read own" on public."streaks";
create policy "streaks read own" on public."streaks" for select using (((user_id = auth.uid()) OR is_admin(auth.uid())));
drop policy if exists "prefs read own" on public."student_prefs";
create policy "prefs read own" on public."student_prefs" for select using (((user_id = auth.uid()) OR is_admin(auth.uid())));
drop policy if exists "prefs update own" on public."student_prefs";
create policy "prefs update own" on public."student_prefs" for update using ((user_id = auth.uid())) with check ((user_id = auth.uid()));
drop policy if exists "prefs write own" on public."student_prefs";
create policy "prefs write own" on public."student_prefs" for insert with check ((user_id = auth.uid()));
drop policy if exists "Read own subject prefs" on public."student_subject_prefs";
create policy "Read own subject prefs" on public."student_subject_prefs" for select using ((auth.uid() = user_id));
drop policy if exists "Write own subject prefs" on public."student_subject_prefs";
create policy "Write own subject prefs" on public."student_subject_prefs" for all using ((auth.uid() = user_id)) with check ((auth.uid() = user_id));
drop policy if exists "Admins can manage materials" on public."study_materials";
create policy "Admins can manage materials" on public."study_materials" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone can view study materials" on public."study_materials";
create policy "Anyone can view study materials" on public."study_materials" for select to "anon" using (((file_url IS NULL) OR is_admin(auth.uid())));
drop policy if exists "Authenticated can view study materials" on public."study_materials";
create policy "Authenticated can view study materials" on public."study_materials" for select to "authenticated" using (true);
drop policy if exists "Admins can manage all study plans" on public."study_plans";
create policy "Admins can manage all study plans" on public."study_plans" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Admins can view all study plans" on public."study_plans";
create policy "Admins can view all study plans" on public."study_plans" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Students can insert own study plans" on public."study_plans";
create policy "Students can insert own study plans" on public."study_plans" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Students can update own study plans" on public."study_plans";
create policy "Students can update own study plans" on public."study_plans" for update to "authenticated" using ((user_id = auth.uid())) with check ((user_id = auth.uid()));
drop policy if exists "Students can view own study plans" on public."study_plans";
create policy "Students can view own study plans" on public."study_plans" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can delete own study plans" on public."study_plans";
create policy "Users can delete own study plans" on public."study_plans" for delete to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can insert own study plans" on public."study_plans";
create policy "Users can insert own study plans" on public."study_plans" for insert to "authenticated" with check ((user_id = auth.uid()));
drop policy if exists "Users can update own study plans" on public."study_plans";
create policy "Users can update own study plans" on public."study_plans" for update to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Users can view own study plans" on public."study_plans";
create policy "Users can view own study plans" on public."study_plans" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "sessions insert own" on public."study_sessions";
create policy "sessions insert own" on public."study_sessions" for insert with check ((user_id = auth.uid()));
drop policy if exists "sessions read own" on public."study_sessions";
create policy "sessions read own" on public."study_sessions" for select using (((user_id = auth.uid()) OR is_admin(auth.uid())));
drop policy if exists "sessions update own" on public."study_sessions";
create policy "sessions update own" on public."study_sessions" for update using ((user_id = auth.uid())) with check ((user_id = auth.uid()));
drop policy if exists "Admins manage subject levels" on public."subject_levels";
create policy "Admins manage subject levels" on public."subject_levels" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone can view active subject levels" on public."subject_levels";
create policy "Anyone can view active subject levels" on public."subject_levels" for select using (((is_active = true) OR ((auth.uid() IS NOT NULL) AND is_admin(auth.uid()))));
drop policy if exists "Admins manage subjects" on public."subjects";
create policy "Admins manage subjects" on public."subjects" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone can view active subjects" on public."subjects";
create policy "Anyone can view active subjects" on public."subjects" for select using (((is_active = true) OR ((auth.uid() IS NOT NULL) AND is_admin(auth.uid()))));
drop policy if exists "Admins insert subscriptions" on public."subscriptions";
create policy "Admins insert subscriptions" on public."subscriptions" for insert to "authenticated" with check (is_admin(auth.uid()));
drop policy if exists "Admins manage subscriptions" on public."subscriptions";
create policy "Admins manage subscriptions" on public."subscriptions" for update using ((EXISTS ( SELECT 1
   FROM user_roles ur
  WHERE ((ur.user_id = auth.uid()) AND ((ur.role = 'admin'::app_role) AND is_aal2())))));
drop policy if exists "Admins read all subscriptions" on public."subscriptions";
create policy "Admins read all subscriptions" on public."subscriptions" for select using ((EXISTS ( SELECT 1
   FROM user_roles ur
  WHERE ((ur.user_id = auth.uid()) AND ((ur.role = 'admin'::app_role) AND is_aal2())))));
drop policy if exists "Admins select all subscriptions" on public."subscriptions";
create policy "Admins select all subscriptions" on public."subscriptions" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Users read own subscription" on public."subscriptions";
create policy "Users read own subscription" on public."subscriptions" for select using ((auth.uid() = user_id));
drop policy if exists "Admins can manage syllabus statements" on public."syllabus_statements";
create policy "Admins can manage syllabus statements" on public."syllabus_statements" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view syllabus statements" on public."syllabus_statements";
create policy "Anyone authenticated can view syllabus statements" on public."syllabus_statements" for select to "authenticated" using (true);
drop policy if exists "Anyone can view syllabus statements" on public."syllabus_statements";
create policy "Anyone can view syllabus statements" on public."syllabus_statements" for select to "anon" using (true);
drop policy if exists "Admins read teacher subjects" on public."teacher_subjects";
create policy "Admins read teacher subjects" on public."teacher_subjects" for select to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Teachers read their own subject" on public."teacher_subjects";
create policy "Teachers read their own subject" on public."teacher_subjects" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage topics" on public."topics";
create policy "Admins can manage topics" on public."topics" for all to "authenticated" using (is_admin(auth.uid()));
drop policy if exists "Anyone authenticated can view topics" on public."topics";
create policy "Anyone authenticated can view topics" on public."topics" for select to "authenticated" using (true);
drop policy if exists "Anyone can view topics" on public."topics";
create policy "Anyone can view topics" on public."topics" for select to "anon" using (true);
drop policy if exists "Admins can read all roles" on public."user_roles";
create policy "Admins can read all roles" on public."user_roles" for select using (is_admin(auth.uid()));
drop policy if exists "Parents can verify student roles" on public."user_roles";
create policy "Parents can verify student roles" on public."user_roles" for select using ((i_am_parent() AND (role = 'student'::app_role)));
drop policy if exists "Users can view own roles" on public."user_roles";
create policy "Users can view own roles" on public."user_roles" for select to "authenticated" using ((user_id = auth.uid()));
drop policy if exists "Admins can manage weekly reports" on public."weekly_reports";
create policy "Admins can manage weekly reports" on public."weekly_reports" for all to "authenticated" using (is_admin(auth.uid())) with check (is_admin(auth.uid()));
drop policy if exists "Parents can view linked student reports" on public."weekly_reports";
create policy "Parents can view linked student reports" on public."weekly_reports" for select to "authenticated" using ((has_role(auth.uid(), 'parent'::app_role) AND is_linked_parent(auth.uid(), student_user_id)));
drop policy if exists "Students can view own reports" on public."weekly_reports";
create policy "Students can view own reports" on public."weekly_reports" for select to "authenticated" using ((student_user_id = auth.uid()));
drop policy if exists "xp_daily read own" on public."xp_daily";
create policy "xp_daily read own" on public."xp_daily" for select using (((user_id = auth.uid()) OR is_admin(auth.uid())));
drop policy if exists "xp read own" on public."xp_events";
create policy "xp read own" on public."xp_events" for select using (((user_id = auth.uid()) OR is_admin(auth.uid())));

-- ============ views ============
create or replace view public."leaderboard_public" as
SELECT p.user_id,
    COALESCE(NULLIF(btrim(p.full_name), ''::text), NULLIF(btrim(p.username), ''::text), 'Student'::text) AS display_name,
    COALESCE(sum(e.points), 0::bigint)::integer AS xp_all_time,
    COALESCE(sum(
        CASE
            WHEN e.created_at >= (now() - '30 days'::interval) THEN e.points
            ELSE NULL::integer
        END), 0::bigint)::integer AS xp_30d
   FROM profiles p
     JOIN user_roles r ON r.user_id = p.user_id AND (r.role = ANY (ARRAY['student'::app_role, 'parent'::app_role])) AND r.is_approved
     LEFT JOIN student_prefs sp ON sp.user_id = p.user_id
     LEFT JOIN xp_events e ON e.user_id = p.user_id
  WHERE COALESCE(sp.leaderboard_visible, true) AND (p.email IS NULL OR p.email !~~* '%@igcse-platform.local'::text AND p.email !~~* '%@clutchmarks.test'::text)
  GROUP BY p.user_id, (COALESCE(NULLIF(btrim(p.full_name), ''::text), NULLIF(btrim(p.username), ''::text), 'Student'::text))
 HAVING COALESCE(sum(e.points), 0::bigint) > 0;

-- ============ grants ============
grant SELECT on public."_seed_fixes" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."_seed_fixes" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."_seed_fixes" to service_role;
grant SELECT on public."admin_audit_log" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."admin_audit_log" to service_role;
grant SELECT on public."admin_audit_log_archive" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."admin_audit_log_archive" to service_role;
grant SELECT on public."ai_audit_log" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."ai_audit_log" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."ai_audit_log" to service_role;
grant SELECT on public."ai_correction" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."ai_correction" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."ai_correction" to service_role;
grant SELECT on public."announcement_reads" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."announcement_reads" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."announcement_reads" to service_role;
grant SELECT on public."announcements" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."announcements" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."announcements" to service_role;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."blocked_signup_domains" to service_role;
grant SELECT on public."bookmarks" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."bookmarks" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."bookmarks" to service_role;
grant SELECT on public."consent_records" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."consent_records" to service_role;
grant SELECT on public."content_feedback" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."content_feedback" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."content_feedback" to service_role;
grant SELECT on public."content_file_versions" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."content_file_versions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."content_file_versions" to service_role;
grant SELECT on public."content_revisions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."content_revisions" to service_role;
grant DELETE, INSERT, SELECT, UPDATE on public."data_requests" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."data_requests" to service_role;
grant SELECT on public."download_leads" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."download_leads" to service_role;
grant DELETE, SELECT on public."email_suppressions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."email_suppressions" to service_role;
grant SELECT on public."exam_dates" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."exam_dates" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."exam_dates" to service_role;
grant SELECT on public."feedback_messages" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."feedback_messages" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."feedback_messages" to service_role;
grant SELECT on public."flashcard_progress" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."flashcard_progress" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."flashcard_progress" to service_role;
grant SELECT on public."flashcard_sets" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."flashcard_sets" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."flashcard_sets" to service_role;
grant SELECT on public."flashcards" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."flashcards" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."flashcards" to service_role;
grant SELECT on public."homework" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."homework" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."homework" to service_role;
grant SELECT on public."homework_submissions" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."homework_submissions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."homework_submissions" to service_role;
grant SELECT on public."leaderboard_public" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."leaderboard_public" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."leaderboard_public" to service_role;
grant SELECT on public."learning_objectives" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."learning_objectives" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."learning_objectives" to service_role;
grant SELECT on public."lesson_progress" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."lesson_progress" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."lesson_progress" to service_role;
grant DELETE, INSERT, UPDATE on public."lessons" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."lessons" to service_role;
grant SELECT on public."login_lookup_throttle" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."login_lookup_throttle" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."login_lookup_throttle" to service_role;
grant DELETE, INSERT, SELECT, UPDATE on public."mark_disputes" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."mark_disputes" to service_role;
grant SELECT on public."material_progress" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."material_progress" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."material_progress" to service_role;
grant SELECT on public."notifications" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."notifications" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."notifications" to service_role;
grant SELECT on public."objective_evidence" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."objective_evidence" to service_role;
grant SELECT on public."objective_reviews" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."objective_reviews" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."objective_reviews" to service_role;
grant SELECT on public."paper_statements" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."paper_statements" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."paper_statements" to service_role;
grant SELECT on public."parent_link_invites" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."parent_link_invites" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."parent_link_invites" to service_role;
grant SELECT on public."parent_student_links" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."parent_student_links" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."parent_student_links" to service_role;
grant SELECT on public."past_paper_attempts" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."past_paper_attempts" to service_role;
grant SELECT on public."past_paper_link_checks" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."past_paper_link_checks" to service_role;
grant DELETE, INSERT, SELECT, UPDATE on public."past_papers" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."past_papers" to service_role;
grant SELECT on public."plans" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."plans" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."plans" to service_role;
grant SELECT on public."practice_attempts" to anon;
grant SELECT on public."practice_attempts" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."practice_attempts" to service_role;
grant SELECT on public."profiles" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."profiles" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."profiles" to service_role;
grant SELECT on public."question_bookmarks" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."question_bookmarks" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."question_bookmarks" to service_role;
grant SELECT on public."question_timings" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."question_timings" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."question_timings" to service_role;
grant DELETE, INSERT, UPDATE on public."questions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."questions" to service_role;
grant SELECT on public."quiz_attempts" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."quiz_attempts" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."quiz_attempts" to service_role;
grant DELETE, INSERT, SELECT, UPDATE on public."quizzes" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."quizzes" to service_role;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."rate_limit_events" to service_role;
grant SELECT on public."spec_papers" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."spec_papers" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."spec_papers" to service_role;
grant SELECT on public."streaks" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."streaks" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."streaks" to service_role;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."stripe_events" to service_role;
grant SELECT on public."student_prefs" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."student_prefs" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."student_prefs" to service_role;
grant SELECT on public."student_subject_prefs" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."student_subject_prefs" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."student_subject_prefs" to service_role;
grant DELETE, INSERT, UPDATE on public."study_materials" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."study_materials" to service_role;
grant SELECT on public."study_plans" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."study_plans" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."study_plans" to service_role;
grant SELECT on public."study_sessions" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."study_sessions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."study_sessions" to service_role;
grant SELECT on public."subject_levels" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."subject_levels" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."subject_levels" to service_role;
grant SELECT on public."subjects" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."subjects" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."subjects" to service_role;
grant SELECT on public."subscriptions" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."subscriptions" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."subscriptions" to service_role;
grant SELECT on public."syllabus_statements" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."syllabus_statements" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."syllabus_statements" to service_role;
grant SELECT on public."teacher_subjects" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."teacher_subjects" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."teacher_subjects" to service_role;
grant SELECT on public."topics" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."topics" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."topics" to service_role;
grant SELECT on public."user_roles" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."user_roles" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."user_roles" to service_role;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."user_sessions" to service_role;
grant SELECT on public."weekly_reports" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."weekly_reports" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."weekly_reports" to service_role;
grant SELECT on public."xp_daily" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."xp_daily" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."xp_daily" to service_role;
grant SELECT on public."xp_events" to anon;
grant DELETE, INSERT, SELECT, UPDATE on public."xp_events" to authenticated;
grant DELETE, INSERT, REFERENCES, SELECT, TRIGGER, TRUNCATE, UPDATE on public."xp_events" to service_role;
revoke all on function public."admin_question_bank"(_limit integer) from public, anon, authenticated, service_role;
grant execute on function public."admin_question_bank"(_limit integer) to authenticated, service_role;
revoke all on function public."admin_quiz_questions"(_quiz_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."admin_quiz_questions"(_quiz_id uuid) to authenticated, service_role;
revoke all on function public."admin_reauth_valid"(_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."admin_reauth_valid"(_user_id uuid) to service_role;
revoke all on function public."ai_marker_quota_today"() from public, anon, authenticated, service_role;
grant execute on function public."ai_marker_quota_today"() to authenticated, service_role;
revoke all on function public."approve_paper_candidate"(p_check_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."approve_paper_candidate"(p_check_id uuid) to authenticated, service_role;
revoke all on function public."archive_old_audit_entries"(p_batch integer) from public, anon, authenticated, service_role;
grant execute on function public."archive_old_audit_entries"(p_batch integer) to service_role;
revoke all on function public."audit_admin_action"(p_action text, p_entity text, p_entity_id uuid, p_entity_label text, p_details jsonb, p_actor_id uuid, p_actor_username text) from public, anon, authenticated, service_role;
grant execute on function public."audit_admin_action"(p_action text, p_entity text, p_entity_id uuid, p_entity_label text, p_details jsonb, p_actor_id uuid, p_actor_username text) to service_role;
revoke all on function public."award_xp"(p_user_id uuid, p_tool text, p_ref text, p_points integer, p_daily_cap integer, p_min_gap_seconds integer) from public, anon, authenticated, service_role;
grant execute on function public."award_xp"(p_user_id uuid, p_tool text, p_ref text, p_points integer, p_daily_cap integer, p_min_gap_seconds integer) to service_role;
revoke all on function public."browse_questions"(_topic_id uuid, _subject_level_id uuid, _difficulty text, _exam_type text, _search text, _limit integer, _offset integer, _ai_only boolean) from public, anon, authenticated, service_role;
grant execute on function public."browse_questions"(_topic_id uuid, _subject_level_id uuid, _difficulty text, _exam_type text, _search text, _limit integer, _offset integer, _ai_only boolean) to public, anon, authenticated, service_role;
revoke all on function public."can_read_study_material"(_path text) from public, anon, authenticated, service_role;
grant execute on function public."can_read_study_material"(_path text) to authenticated, service_role;
revoke all on function public."check_practice_answer"(_question_id uuid, _selected integer) from public, anon, authenticated, service_role;
grant execute on function public."check_practice_answer"(_question_id uuid, _selected integer) to authenticated, service_role;
revoke all on function public."claim_live_session"() from public, anon, authenticated, service_role;
grant execute on function public."claim_live_session"() to authenticated, service_role;
revoke all on function public."consume_rate_limit"(_bucket text, _subject uuid, _limit integer, _window_seconds integer) from public, anon, authenticated, service_role;
grant execute on function public."consume_rate_limit"(_bucket text, _subject uuid, _limit integer, _window_seconds integer) to authenticated, service_role;
revoke all on function public."content_integrity_findings"() from public, anon, authenticated, service_role;
grant execute on function public."content_integrity_findings"() to authenticated, service_role;
revoke all on function public."current_session_id"() from public, anon, authenticated, service_role;
grant execute on function public."current_session_id"() to authenticated, service_role;
revoke all on function public."dismiss_paper_candidate"(p_check_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."dismiss_paper_candidate"(p_check_id uuid) to authenticated, service_role;
revoke all on function public."enforce_user_roles_writer"() from public, anon, authenticated, service_role;
grant execute on function public."enforce_user_roles_writer"() to service_role;
revoke all on function public."export_my_data"() from public, anon, authenticated, service_role;
grant execute on function public."export_my_data"() to authenticated, service_role;
revoke all on function public."finish_study_session"(_session_id uuid, _completed boolean) from public, anon, authenticated, service_role;
grant execute on function public."finish_study_session"(_session_id uuid, _completed boolean) to authenticated, service_role;
revoke all on function public."get_dashboard_counts"(_level_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."get_dashboard_counts"(_level_ids uuid[]) to public, anon, authenticated, service_role;
revoke all on function public."get_free_preview"(_subject_level_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."get_free_preview"(_subject_level_id uuid) to authenticated, service_role;
revoke all on function public."get_practice_questions"(_topic_id uuid, _limit integer) from public, anon, authenticated, service_role;
grant execute on function public."get_practice_questions"(_topic_id uuid, _limit integer) to authenticated, service_role;
revoke all on function public."get_practice_summary"() from public, anon, authenticated, service_role;
grant execute on function public."get_practice_summary"() to authenticated, service_role;
revoke all on function public."get_profile_id"(_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."get_profile_id"(_user_id uuid) to service_role;
revoke all on function public."get_review_questions"(_subject_level_id uuid, _mode text, _limit integer) from public, anon, authenticated, service_role;
grant execute on function public."get_review_questions"(_subject_level_id uuid, _mode text, _limit integer) to authenticated, service_role;
revoke all on function public."get_student_questions"(_quiz_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."get_student_questions"(_quiz_id uuid) to authenticated, service_role;
revoke all on function public."get_subject_progress"() from public, anon, authenticated, service_role;
grant execute on function public."get_subject_progress"() to authenticated, service_role;
revoke all on function public."grade_quiz"(_quiz_id uuid, _answers jsonb, _submission_file_url text) from public, anon, authenticated, service_role;
grant execute on function public."grade_quiz"(_quiz_id uuid, _answers jsonb, _submission_file_url text) to authenticated, service_role;
revoke all on function public."grade_quizzes"(_quiz_ids uuid[], _answers jsonb, _submission_file_url text) from public, anon, authenticated, service_role;
grant execute on function public."grade_quizzes"(_quiz_ids uuid[], _answers jsonb, _submission_file_url text) to authenticated, service_role;
revoke all on function public."handle_new_user"() from public, anon, authenticated, service_role;
grant execute on function public."handle_new_user"() to service_role;
revoke all on function public."has_active_plan"(_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."has_active_plan"(_user_id uuid) to service_role;
revoke all on function public."has_active_subscription"(p_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."has_active_subscription"(p_user_id uuid) to service_role;
revoke all on function public."has_role"(_user_id uuid, _role app_role) from public, anon, authenticated, service_role;
grant execute on function public."has_role"(_user_id uuid, _role app_role) to public, anon, authenticated, service_role;
revoke all on function public."heartbeat_study_session"() from public, anon, authenticated, service_role;
grant execute on function public."heartbeat_study_session"() to authenticated, service_role;
revoke all on function public."i_am_parent"() from public, anon, authenticated, service_role;
grant execute on function public."i_am_parent"() to public, anon, authenticated, service_role;
revoke all on function public."is_aal2"() from public, anon, authenticated, service_role;
grant execute on function public."is_aal2"() to public, anon, authenticated, service_role;
revoke all on function public."is_admin"(_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."is_admin"(_user_id uuid) to public, anon, authenticated, service_role;
revoke all on function public."is_linked_parent"(_parent_auth_id uuid, _student_auth_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."is_linked_parent"(_parent_auth_id uuid, _student_auth_id uuid) to public, anon, authenticated, service_role;
revoke all on function public."is_live_session"() from public, anon, authenticated, service_role;
grant execute on function public."is_live_session"() to authenticated, service_role;
revoke all on function public."lesson_bodies"(_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."lesson_bodies"(_ids uuid[]) to anon, authenticated, service_role;
revoke all on function public."lesson_is_free"(_lesson_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."lesson_is_free"(_lesson_id uuid) to service_role;
revoke all on function public."link_student_by_email"(p_email text) from public, anon, authenticated, service_role;
grant execute on function public."link_student_by_email"(p_email text) to authenticated, service_role;
revoke all on function public."log_student_activity"() from public, anon, authenticated, service_role;
grant execute on function public."log_student_activity"() to service_role;
revoke all on function public."lookup_student_for_linking"(p_email text) from public, anon, authenticated, service_role;
grant execute on function public."lookup_student_for_linking"(p_email text) to authenticated, service_role;
revoke all on function public."material_file_entitlement"(_user_id uuid, _path text) from public, anon, authenticated, service_role;
grant execute on function public."material_file_entitlement"(_user_id uuid, _path text) to service_role;
revoke all on function public."my_next_objective"() from public, anon, authenticated, service_role;
grant execute on function public."my_next_objective"() to authenticated, service_role;
revoke all on function public."my_objective_evidence"(_objective_id uuid, _limit integer) from public, anon, authenticated, service_role;
grant execute on function public."my_objective_evidence"(_objective_id uuid, _limit integer) to authenticated, service_role;
revoke all on function public."my_objective_evidence_stats"() from public, anon, authenticated, service_role;
grant execute on function public."my_objective_evidence_stats"() to authenticated, service_role;
revoke all on function public."my_objective_mastery"() from public, anon, authenticated, service_role;
grant execute on function public."my_objective_mastery"() to authenticated, service_role;
revoke all on function public."my_session_state"() from public, anon, authenticated, service_role;
grant execute on function public."my_session_state"() to authenticated, service_role;
revoke all on function public."my_statement_mastery"(_subject_level_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."my_statement_mastery"(_subject_level_ids uuid[]) to authenticated, service_role;
revoke all on function public."my_study_prefs"() from public, anon, authenticated, service_role;
grant execute on function public."my_study_prefs"() to authenticated, service_role;
revoke all on function public."my_wins"(_days integer) from public, anon, authenticated, service_role;
grant execute on function public."my_wins"(_days integer) to authenticated, service_role;
revoke all on function public."my_xp_summary"() from public, anon, authenticated, service_role;
grant execute on function public."my_xp_summary"() to authenticated, service_role;
revoke all on function public."my_xp_summary_base"() from public, anon, authenticated, service_role;
grant execute on function public."my_xp_summary_base"() to service_role;
revoke all on function public."note_bodies"(_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."note_bodies"(_ids uuid[]) to anon, authenticated, service_role;
revoke all on function public."note_body_presence"(_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."note_body_presence"(_ids uuid[]) to anon, authenticated, service_role;
revoke all on function public."note_is_free"(_material_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."note_is_free"(_material_id uuid) to service_role;
revoke all on function public."notify_admins_error_feedback"() from public, anon, authenticated, service_role;
grant execute on function public."notify_admins_error_feedback"() to service_role;
revoke all on function public."notify_admins_new_feedback"() from public, anon, authenticated, service_role;
grant execute on function public."notify_admins_new_feedback"() to service_role;
revoke all on function public."notify_admins_of_sensitive_event"(p_action text, p_entity text, p_label text, p_actor text) from public, anon, authenticated, service_role;
grant execute on function public."notify_admins_of_sensitive_event"(p_action text, p_entity text, p_label text, p_actor text) to service_role;
revoke all on function public."notify_feedback_reply"() from public, anon, authenticated, service_role;
grant execute on function public."notify_feedback_reply"() to service_role;
revoke all on function public."objective_review_interval"(_stage integer) from public, anon, authenticated, service_role;
grant execute on function public."objective_review_interval"(_stage integer) to public, anon, authenticated, service_role;
revoke all on function public."objective_review_questions"(_objective_id uuid, _limit integer) from public, anon, authenticated, service_role;
grant execute on function public."objective_review_questions"(_objective_id uuid, _limit integer) to authenticated, service_role;
revoke all on function public."pdpl_notify_admins_of_request"() from public, anon, authenticated, service_role;
grant execute on function public."pdpl_notify_admins_of_request"() to service_role;
revoke all on function public."pdpl_snapshot_request_email"() from public, anon, authenticated, service_role;
grant execute on function public."pdpl_snapshot_request_email"() to service_role;
revoke all on function public."protect_profile_identity_fields"() from public, anon, authenticated, service_role;
grant execute on function public."protect_profile_identity_fields"() to service_role;
revoke all on function public."purge_expired_personal_data"() from public, anon, authenticated, service_role;
grant execute on function public."purge_expired_personal_data"() to service_role;
revoke all on function public."quiz_files"(_quiz_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."quiz_files"(_quiz_id uuid) to anon, authenticated, service_role;
revoke all on function public."rate_limit_status"(_bucket text, _limit integer, _window_seconds integer) from public, anon, authenticated, service_role;
grant execute on function public."rate_limit_status"(_bucket text, _limit integer, _window_seconds integer) to authenticated, service_role;
revoke all on function public."record_objective_evidence"(_user_id uuid, _question_id uuid, _is_correct boolean, _source text, _selected_option integer, _answered boolean, _quiz_attempt_id uuid, _occurred_at timestamp with time zone) from public, anon, authenticated, service_role;
grant execute on function public."record_objective_evidence"(_user_id uuid, _question_id uuid, _is_correct boolean, _source text, _selected_option integer, _answered boolean, _quiz_attempt_id uuid, _occurred_at timestamp with time zone) to service_role;
revoke all on function public."record_paper_attempt"(p_paper_id uuid, p_paper_title text, p_score integer, p_total_marks integer, p_session text, p_year integer, p_paper_number text, p_duration_seconds integer, p_time_limit_seconds integer, p_corrected_papers jsonb) from public, anon, authenticated, service_role;
grant execute on function public."record_paper_attempt"(p_paper_id uuid, p_paper_title text, p_score integer, p_total_marks integer, p_session text, p_year integer, p_paper_number text, p_duration_seconds integer, p_time_limit_seconds integer, p_corrected_papers jsonb) to authenticated, service_role;
revoke all on function public."register_login_lookup"(_client_key text, _max integer, _window_seconds integer) from public, anon, authenticated, service_role;
grant execute on function public."register_login_lookup"(_client_key text, _max integer, _window_seconds integer) to service_role;
revoke all on function public."reject_blocked_signup_domain"() from public, anon, authenticated, service_role;
grant execute on function public."reject_blocked_signup_domain"() to service_role;
revoke all on function public."request_aal"() from public, anon, authenticated, service_role;
grant execute on function public."request_aal"() to public, anon, authenticated, service_role;
revoke all on function public."resolve_paper_link"(p_check_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."resolve_paper_link"(p_check_id uuid) to authenticated, service_role;
revoke all on function public."restore_content_revision"(p_revision_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."restore_content_revision"(p_revision_id uuid) to authenticated, service_role;
revoke all on function public."resume_study_session"(_session_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."resume_study_session"(_session_id uuid) to authenticated, service_role;
revoke all on function public."revoke_auth_sessions"(_uid uuid, _keep_session_id uuid, _only_session_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."revoke_auth_sessions"(_uid uuid, _keep_session_id uuid, _only_session_id uuid) to service_role;
revoke all on function public."rls_auto_enable"() from public, anon, authenticated, service_role;
grant execute on function public."rls_auto_enable"() to service_role;
revoke all on function public."search_note_ids"(_term text, _level_ids uuid[]) from public, anon, authenticated, service_role;
grant execute on function public."search_note_ids"(_term text, _level_ids uuid[]) to anon, authenticated, service_role;
revoke all on function public."security_signals"() from public, anon, authenticated, service_role;
grant execute on function public."security_signals"() to authenticated, service_role;
revoke all on function public."send_welcome_email"() from public, anon, authenticated, service_role;
grant execute on function public."send_welcome_email"() to service_role;
revoke all on function public."set_aside_stale_study_sessions"(_uid uuid) from public, anon, authenticated, service_role;
grant execute on function public."set_aside_stale_study_sessions"(_uid uuid) to service_role;
revoke all on function public."set_my_username"(_username text) from public, anon, authenticated, service_role;
grant execute on function public."set_my_username"(_username text) to authenticated, service_role;
revoke all on function public."set_study_prefs"(_patch jsonb) from public, anon, authenticated, service_role;
grant execute on function public."set_study_prefs"(_patch jsonb) to authenticated, service_role;
revoke all on function public."slugify_topic_name"(txt text) from public, anon, authenticated, service_role;
grant execute on function public."slugify_topic_name"(txt text) to public, anon, authenticated, service_role;
revoke all on function public."snapshot_content_revision"() from public, anon, authenticated, service_role;
grant execute on function public."snapshot_content_revision"() to service_role;
revoke all on function public."start_study_session"(_minutes integer) from public, anon, authenticated, service_role;
grant execute on function public."start_study_session"(_minutes integer) to authenticated, service_role;
revoke all on function public."syllabus_coverage"() from public, anon, authenticated, service_role;
grant execute on function public."syllabus_coverage"() to authenticated, service_role;
revoke all on function public."teacher_covers_level"(_user_id uuid, _subject_level_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."teacher_covers_level"(_user_id uuid, _subject_level_id uuid) to service_role;
revoke all on function public."today_goal_met"(p_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."today_goal_met"(p_user_id uuid) to service_role;
revoke all on function public."topic_objective_mastery"(_topic_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."topic_objective_mastery"(_topic_id uuid) to authenticated, service_role;
revoke all on function public."topics_set_slug"() from public, anon, authenticated, service_role;
grant execute on function public."topics_set_slug"() to public, anon, authenticated, service_role;
revoke all on function public."touch_streak"(p_user_id uuid) from public, anon, authenticated, service_role;
grant execute on function public."touch_streak"(p_user_id uuid) to service_role;
revoke all on function public."update_updated_at"() from public, anon, authenticated, service_role;
grant execute on function public."update_updated_at"() to public, anon, authenticated, service_role;
revoke all on function public."username_is_canonical"(raw text) from public, anon, authenticated, service_role;
grant execute on function public."username_is_canonical"(raw text) to public, anon, authenticated, service_role;
revoke all on function public."username_sanitize"(raw text) from public, anon, authenticated, service_role;
grant execute on function public."username_sanitize"(raw text) to public, anon, authenticated, service_role;
revoke all on function public."write_admin_audit_log"() from public, anon, authenticated, service_role;
grant execute on function public."write_admin_audit_log"() to service_role;
revoke all on function public."xp_ledger_integrity"() from public, anon, authenticated, service_role;
grant execute on function public."xp_ledger_integrity"() to service_role;
revoke all on function public."xp_on_flashcard_review"() from public, anon, authenticated, service_role;
grant execute on function public."xp_on_flashcard_review"() to service_role;
revoke all on function public."xp_on_lesson_complete"() from public, anon, authenticated, service_role;
grant execute on function public."xp_on_lesson_complete"() to service_role;
revoke all on function public."xp_on_material_complete"() from public, anon, authenticated, service_role;
grant execute on function public."xp_on_material_complete"() to service_role;

-- ============ storage buckets ============
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('homework-uploads', 'homework-uploads', false, 26214400, array['application/pdf','image/png','image/jpeg','image/webp','image/gif','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document']::text[])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('lesson-resources', 'lesson-resources', false, 52428800, array['application/pdf','image/png','image/jpeg','image/webp','image/gif','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','text/plain','text/markdown','text/csv']::text[])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('past-papers', 'past-papers', false, 52428800, array['application/pdf']::text[])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('quiz-files', 'quiz-files', false, null, null)
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('study-materials', 'study-materials', false, 52428800, array['application/pdf','image/png','image/jpeg','image/webp','image/gif','application/msword','application/vnd.openxmlformats-officedocument.wordprocessingml.document','application/vnd.openxmlformats-officedocument.presentationml.presentation','application/vnd.openxmlformats-officedocument.spreadsheetml.sheet','text/plain','text/markdown','text/csv']::text[])
on conflict (id) do update set public = excluded.public, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;
drop policy if exists "Admins can delete lesson resources" on "storage"."objects";
create policy "Admins can delete lesson resources" on "storage"."objects" for delete to "authenticated" using (((bucket_id = 'lesson-resources'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins can delete past paper files" on "storage"."objects";
create policy "Admins can delete past paper files" on "storage"."objects" for delete using (((bucket_id = 'past-papers'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins can update past paper files" on "storage"."objects";
create policy "Admins can update past paper files" on "storage"."objects" for update using (((bucket_id = 'past-papers'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins can upload lesson resources" on "storage"."objects";
create policy "Admins can upload lesson resources" on "storage"."objects" for insert to "authenticated" with check (((bucket_id = 'lesson-resources'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins can upload past paper files" on "storage"."objects";
create policy "Admins can upload past paper files" on "storage"."objects" for insert with check (((bucket_id = 'past-papers'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins manage quiz files" on "storage"."objects";
create policy "Admins manage quiz files" on "storage"."objects" for all to "authenticated" using (((bucket_id = 'quiz-files'::text) AND is_admin(auth.uid()))) with check (((bucket_id = 'quiz-files'::text) AND is_admin(auth.uid())));
drop policy if exists "Admins manage study materials" on "storage"."objects";
create policy "Admins manage study materials" on "storage"."objects" for all to "authenticated" using (((bucket_id = 'study-materials'::text) AND is_admin(auth.uid()))) with check (((bucket_id = 'study-materials'::text) AND is_admin(auth.uid())));
drop policy if exists "Anyone can view lesson resources" on "storage"."objects";
create policy "Anyone can view lesson resources" on "storage"."objects" for select using ((bucket_id = 'lesson-resources'::text));
drop policy if exists "Authenticated read quiz files" on "storage"."objects";
create policy "Authenticated read quiz files" on "storage"."objects" for select to "authenticated" using ((bucket_id = 'quiz-files'::text));
drop policy if exists "Entitled read study materials" on "storage"."objects";
create policy "Entitled read study materials" on "storage"."objects" for select to "authenticated" using (((bucket_id = 'study-materials'::text) AND can_read_study_material(name)));
drop policy if exists "Users can delete own homework files" on "storage"."objects";
create policy "Users can delete own homework files" on "storage"."objects" for delete to "authenticated" using (((bucket_id = 'homework-uploads'::text) AND ((auth.uid())::text = (storage.foldername(name))[1])));
drop policy if exists "Users can upload own homework files" on "storage"."objects";
create policy "Users can upload own homework files" on "storage"."objects" for insert to "authenticated" with check (((bucket_id = 'homework-uploads'::text) AND ((auth.uid())::text = (storage.foldername(name))[1])));
drop policy if exists "Users can view own homework files" on "storage"."objects";
create policy "Users can view own homework files" on "storage"."objects" for select to "authenticated" using (((bucket_id = 'homework-uploads'::text) AND (((auth.uid())::text = (storage.foldername(name))[1]) OR is_admin(auth.uid()))));

-- ============ comments ============
comment on table public."objective_reviews" is $dd$Resurfacing schedule per student and objective; written by answers, never by the client.$dd$;
comment on table public."admin_audit_log" is $dd$Append-only audit trail of admin content changes and user-management actions. Written only by triggers and the audit_admin_action() SECURITY DEFINER function.$dd$;
comment on table public."syllabus_statements" is $dd$Official board subtopics (the specification checklist), mapped to the topic that teaches them.$dd$;
comment on table public."content_revisions" is $dd$Version history for lessons and study materials. A new row is written by trigger before each UPDATE of lessons/study_materials; restore via restore_content_revision().$dd$;
comment on table public."mark_disputes" is $dd$Phase 3.2 self-override claims: a student asserts a missed mark-scheme point was actually earned. Awarded in the marker panel immediately; reviewed here. Never rewrites ai_correction.$dd$;
comment on table public."blocked_signup_domains" is $dd$Disposable signup domains refused by reject_blocked_signup_domain(). A speed bump, not a signup allowlist.$dd$;
comment on table public."teacher_subjects" is $dd$One row per teacher account: the single subject it may open in full. Written only by manage-accounts (service role).$dd$;
comment on table public."download_leads" is $dd$Addresses entered on /downloads to unlock the formula sheets. Public INSERT, admin-only SELECT; used only for sheet updates.$dd$;
comment on table public."user_sessions" is $dd$One live session per account. claim_live_session()/my_session_state() terminate displaced or expired GoTrue sessions; see 20261109210000.$dd$;
comment on table public."learning_objectives" is $dd$Per-topic syllabus objectives: the micro-lesson and the unit of mastery.$dd$;
comment on table public."stripe_events" is $dd$Claimed Stripe event ids. A row with processed_at set was handled; a row without it is being retried, and the webhook deletes it on failure so Stripe's next attempt can run.$dd$;
comment on table public."rate_limit_events" is $dd$Per-account counters behind consume_rate_limit(). Not a security boundary: it throttles abuse of expensive paths, and RLS plus parameterised queries remain the access control.$dd$;
comment on table public."objective_evidence" is $dd$Append-only answers that support objective mastery. Server-written; one row per answered question.$dd$;

