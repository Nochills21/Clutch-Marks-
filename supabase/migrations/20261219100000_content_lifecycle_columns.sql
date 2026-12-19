-- Phase 4 / M1: publication lifecycle columns (additive only).
--
-- Adds draft -> under_review -> approved -> published (plus unpublished and
-- archived) to every student-facing content table. Existing rows are backfilled
-- to the state students see today: quizzes from is_published, everything else
-- 'published', so nothing disappears when this runs. New rows default to
-- 'draft'. Visibility is enforced separately in M2.
-- Rollback: supabase/rollbacks/20261219100000_content_lifecycle_columns.down.sql

begin;

do $$ begin
  create type public.content_status as enum
    ('draft', 'under_review', 'approved', 'published', 'unpublished', 'archived');
exception when duplicate_object then null; end $$;

do $$
declare t text;
begin
  foreach t in array array['topics','study_materials','lessons','syllabus_statements',
                           'learning_objectives','flashcard_sets','quizzes'] loop
    execute format('alter table public.%I add column if not exists status public.content_status', t);
    execute format('alter table public.%I add column if not exists submitted_by uuid', t);
    execute format('alter table public.%I add column if not exists submitted_at timestamptz', t);
    execute format('alter table public.%I add column if not exists reviewed_by uuid', t);
    execute format('alter table public.%I add column if not exists reviewed_at timestamptz', t);
    execute format('alter table public.%I add column if not exists review_notes text', t);
    execute format('alter table public.%I add column if not exists published_at timestamptz', t);
    execute format('alter table public.%I add column if not exists published_by uuid', t);
  end loop;
end $$;

-- Backfill: what students can see today stays visible.
update public.topics              set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.study_materials     set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.lessons             set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.syllabus_statements set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.learning_objectives set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.flashcard_sets      set status = 'published', published_at = coalesce(published_at, now()) where status is null;
update public.quizzes
   set status = case when is_published then 'published'::public.content_status else 'draft'::public.content_status end,
       published_at = case when is_published then coalesce(published_at, now()) end
 where status is null;

do $$
declare t text;
begin
  foreach t in array array['topics','study_materials','lessons','syllabus_statements',
                           'learning_objectives','flashcard_sets','quizzes'] loop
    execute format('alter table public.%I alter column status set default %L', t, 'draft');
    execute format('alter table public.%I alter column status set not null', t);
    execute format('create index if not exists %I on public.%I (status)', t || '_status_idx', t);
  end loop;
end $$;

-- Quizzes already had is_published; keep it in step with status so existing
-- code paths that read is_published keep working.
create or replace function public.sync_quiz_is_published()
returns trigger language plpgsql set search_path = public as $$
begin
  if tg_op = 'INSERT' or new.status is distinct from old.status then
    new.is_published := (new.status = 'published');
  elsif new.is_published is distinct from old.is_published then
    -- legacy writers toggling is_published directly
    new.status := case when new.is_published then 'published'::public.content_status
                       else 'unpublished'::public.content_status end;
  end if;
  return new;
end $$;

drop trigger if exists quizzes_sync_is_published on public.quizzes;
create trigger quizzes_sync_is_published before insert or update on public.quizzes
  for each row execute function public.sync_quiz_is_published();

commit;
