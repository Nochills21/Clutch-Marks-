-- "Review later" on a note.
--
-- `material_progress` already holds one row per student per note — unique
-- (user_id, material_id) — and its policy is "own row only", so the flag belongs
-- there instead of a second table with a second policy that could drift. It is
-- separate from `completed` on purpose: "I have read this" and "bring this back
-- to me" are different intentions, and a student may want either without the
-- other.
--
-- No BEGIN/COMMIT here: .freebuff/apply-sql-file.cjs wraps the file in
-- BEGIN … ROLLBACK for the dry run, and an inner COMMIT would make that dry run
-- permanent. The statement is idempotent.
alter table public.material_progress
  add column if not exists review_later boolean not null default false;

comment on column public.material_progress.review_later is
  'The student asked to see this note again; written by the note reader''s "Review later" toggle.';
