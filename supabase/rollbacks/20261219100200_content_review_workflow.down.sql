-- Rollback for M3. The two app_role values cannot be removed by Postgres without
-- recreating the type; they are left in place (harmless when unused).
begin;
do $$
declare t text;
begin
  foreach t in array array['topics','study_materials','lessons','syllabus_statements',
                           'learning_objectives','flashcard_sets','quizzes'] loop
    execute format('drop trigger if exists %I on public.%I', t || '_guard_status', t);
  end loop;
end $$;
drop function if exists public.restore_content_version(uuid);
drop function if exists public.set_content_status(text, uuid, public.content_status, text);
drop function if exists public.guard_content_status();
drop function if exists public.lifecycle_tables();
drop table if exists public.content_versions;
commit;
