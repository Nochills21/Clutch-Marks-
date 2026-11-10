-- Backfill the latest-state practice projection into the append-only evidence
-- ledger. The projection stores only the current answer and an attempt count, so
-- this writes exactly one legacy snapshot per (student, question); it does not
-- invent the history that was overwritten.
--
-- Idempotent: a question that already has an evidence row is skipped, including
-- any answer written after the writer migration went live.
--
-- Run after 20261110120000. Dry run first with apply-sql-file.cjs.

insert into public.objective_evidence (
  user_id, objective_id, question_id, quiz_attempt_id, source,
  selected_option, answered, is_correct, difficulty,
  first_attempt, delayed, days_since_due, legacy, occurred_at
)
select
  pa.user_id,
  q.objective_id,
  q.id,
  null,                         -- the projection cannot link a quiz submission
  'practice',
  null,                         -- the projection does not store the chosen option
  true,
  pa.last_correct,
  q.difficulty,
  false,                        -- not knowable from a latest-state row
  false,                        -- due_at has already been overwritten
  0,
  true,
  pa.last_attempt_at
from public.practice_attempts pa
-- The projection has no user FK and still contains rows from deleted accounts.
-- The evidence table does have one, so a backfill can only import rows whose
-- account still exists; the orphans are not evidence for a current student.
join auth.users u on u.id = pa.user_id
join public.questions q on q.id = pa.question_id
where q.objective_id is not null
  and not exists (
    select 1
      from public.objective_evidence e
     where e.user_id = pa.user_id
       and e.question_id = pa.question_id
  );
