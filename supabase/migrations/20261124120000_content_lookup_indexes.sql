-- Content lookups had no index on the column every page filters by.
--
-- Measured 2026-11-24 against the live DB before this migration. Each query asks
-- for one topic's rows and the planner read the whole table instead:
--
--   select … from questions where quiz_id = $1            368.0 ms  (Seq Scan, 12 rows kept)
--   select … from lessons   where topic_id = $1            73.9 ms  (Seq Scan,  1 row kept)
--   select … from quizzes   where topic_id = $1            12.2 ms
--   select … from flashcards where set_id = $1              5.9 ms  (Seq Scan, 8,897 rows)
--   select … from study_materials where topic_id = $1       5.9 ms
--   select … from flashcard_sets where topic_id = $1        0.4 ms
--
-- `pg_stat_user_tables` says the same thing over the table's life: quizzes had
-- read 36.5 M tuples across 100,137 sequential scans, lessons 12.3 M across
-- 52,210, flashcard_sets 7.9 M across 31,608 — on tables of 497, 356 and 392
-- rows. Only `id` was indexed on flashcards and lessons, and study_materials
-- had a partial index on `paper_id` and nothing on `topic_id`.
--
-- Every one of these is a foreign key with no supporting index, so this is the
-- standard fix rather than a query rewrite: the predicates the app already
-- sends can then use an index. The composite ones carry the order the page asks
-- for (sort_order) so the sort comes free with the lookup.
--
-- Plain `create index` (not `concurrently`) on purpose: the largest table here
-- is ~9 k rows, so the lock is milliseconds, and the deployment path
-- (.freebuff/apply-sql-file.cjs) wraps the file in one transaction where
-- concurrently is not allowed.

create index if not exists study_materials_topic_type_idx
  on public.study_materials (topic_id, material_type);

create index if not exists flashcard_sets_topic_idx
  on public.flashcard_sets (topic_id);

create index if not exists flashcards_set_order_idx
  on public.flashcards (set_id, sort_order);

-- The review queue, the deck counts and the FK check on a deleted card all look
-- a card up by id alone; the only index on this table leads with user_id.
create index if not exists flashcard_progress_card_idx
  on public.flashcard_progress (flashcard_id);

create index if not exists lessons_topic_order_idx
  on public.lessons (topic_id, sort_order);

create index if not exists quizzes_topic_idx
  on public.quizzes (topic_id);

create index if not exists questions_quiz_order_idx
  on public.questions (quiz_id, sort_order);

-- A second pass over the same stat table found four more bare foreign keys, timed
-- before this half was added (2026-11-24):
--
--   statements for a level       62.7 ms  (Seq Scan, syllabus_statements — 20 M tuples read over 17 k scans)
--   link checks for a paper     120.4 ms  (Seq Scan, past_paper_link_checks)
--   prefs for a level             5.0 ms
--   notifications for a user      1.7 ms
--
-- notifications is small but read on every signed-in page load (the bell), and
-- its listed order is newest first; the other three are level/paper lookups.
create index if not exists syllabus_statements_level_order_idx
  on public.syllabus_statements (subject_level_id, sort_order);

create index if not exists notifications_user_created_idx
  on public.notifications (user_id, created_at desc);

create index if not exists past_paper_link_checks_paper_idx
  on public.past_paper_link_checks (paper_id);

create index if not exists past_paper_link_checks_created_paper_idx
  on public.past_paper_link_checks (created_paper_id);

create index if not exists student_subject_prefs_level_idx
  on public.student_subject_prefs (subject_level_id);

-- No `comment on index` here on purpose: golden-dump.cjs writes every comment as
-- `comment on table public."<name>"`, so an index comment makes supabase/base.sql
-- invalid ("… is not a table") and the snapshot stops executing.
