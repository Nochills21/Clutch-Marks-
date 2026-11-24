-- `flashcard_progress` was the one user-keyed table with no foreign key to
-- `auth.users`, so deleting an account left its review rows behind. Sixteen
-- other tables (xp_events, material_progress, past_paper_attempts, user_roles,
-- profiles, …) carry the same reference with `on delete cascade`; this table was
-- missed.
--
-- Measured 2026-11-24 before this migration: 147 rows, of which **127 belonged
-- to 101 accounts that no longer exist** and 20 to 7 live accounts. The orphans
-- were created by probe accounts that delete themselves in a `finally`; the
-- sibling tables lost their rows (xp_events 108 rows, 0 orphaned;
-- material_progress 28, 0) and this one kept them.
--
-- Why they had to go rather than be kept: every read policy is `user_id =
-- auth.uid()`, so no account can ever reach them — they are unreachable rows
-- that only inflate counts. That is not hypothetical; the estate read as "147
-- card reviews by 108 students" when the truth was 20 reviews by 7, and that
-- phantom history was used to argue that two decks had student review history
-- they never had. Deleting them is lossless: there is no owner to restore.
--
-- The FK is added only after the delete, because `add constraint` validates
-- every existing row; `on delete cascade` then makes the cleanup automatic, so
-- the probe pattern that produced the orphans cannot produce them again.
-- `user_id` is NOT NULL, so set-null is not an option. The existing
-- `(user_id, flashcard_id)` index already supports the FK's checks.

-- The same audit found the defect on three more tables, so the same two steps
-- run on each: the phantom rows are removed and the reference is enforced.
-- Measured 2026-11-24 before this migration — total / orphaned:
--
--   flashcard_progress    147 / 127   (the rows this migration is named for)
--   practice_attempts     583 / 433   (74 % phantom — the larger offender)
--   question_bookmarks     25 /   8
--   study_plans             6 /   6
--
-- None of the four has a child foreign key, so no other row depends on a deleted
-- one. Two tables are deliberately left alone: `ai_correction` (157 / 147) and
-- `ai_audit_log` (118 / 109). Those are the marking record and the admin audit
-- trail — evidence that outlives the account, and `mark_disputes.correction_id`
-- points at the former — so their rows are history rather than usage, and the
-- fix there is a policy decision, not a constraint.

delete from public.flashcard_progress fp
where not exists (select 1 from auth.users u where u.id = fp.user_id);

alter table public.flashcard_progress
  drop constraint if exists flashcard_progress_user_id_fkey;

alter table public.flashcard_progress
  add constraint flashcard_progress_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete cascade;

delete from public.practice_attempts pa
where not exists (select 1 from auth.users u where u.id = pa.user_id);

alter table public.practice_attempts
  drop constraint if exists practice_attempts_user_id_fkey;

alter table public.practice_attempts
  add constraint practice_attempts_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete cascade;

delete from public.question_bookmarks qb
where not exists (select 1 from auth.users u where u.id = qb.user_id);

alter table public.question_bookmarks
  drop constraint if exists question_bookmarks_user_id_fkey;

alter table public.question_bookmarks
  add constraint question_bookmarks_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete cascade;

delete from public.study_plans sp
where not exists (select 1 from auth.users u where u.id = sp.user_id);

alter table public.study_plans
  drop constraint if exists study_plans_user_id_fkey;

alter table public.study_plans
  add constraint study_plans_user_id_fkey
  foreign key (user_id) references auth.users (id) on delete cascade;
