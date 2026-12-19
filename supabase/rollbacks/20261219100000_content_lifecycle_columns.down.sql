-- Rollback for M1. Run only after M2..M5 rollbacks. Removes only what M1 added.
begin;
drop trigger if exists quizzes_sync_is_published on public.quizzes;
drop function if exists public.sync_quiz_is_published();
do $$
declare t text;
begin
  foreach t in array array['topics','study_materials','lessons','syllabus_statements',
                           'learning_objectives','flashcard_sets','quizzes'] loop
    execute format('drop index if exists public.%I', t || '_status_idx');
    execute format('alter table public.%I drop column if exists status, drop column if exists submitted_by, drop column if exists submitted_at, drop column if exists reviewed_by, drop column if exists reviewed_at, drop column if exists review_notes, drop column if exists published_at, drop column if exists published_by', t);
  end loop;
end $$;
drop type if exists public.content_status;
commit;
