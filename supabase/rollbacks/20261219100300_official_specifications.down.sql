begin;
create or replace function public.lifecycle_tables() returns text[] language sql immutable as $$
  select array['topics','study_materials','lessons','syllabus_statements',
               'learning_objectives','flashcard_sets','quizzes']
$$;
drop view if exists public.spec_statements_public;
alter table public.syllabus_statements drop column if exists spec_statement_id;
drop table if exists public.content_spec_links;
drop table if exists public.spec_statements;
drop table if exists public.spec_sources;
commit;
