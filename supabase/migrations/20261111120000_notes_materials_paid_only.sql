-- 20261111120000_notes_materials_paid_only.sql
--
-- Notes and lesson material are part of the paid plan.
--
-- Until now every subject-level kept one free note and one free lesson
-- (`note_is_free` / `lesson_is_free`), readable without an account. That was a
-- deliberate sample, but it means an anonymous visitor can open paid material:
-- the body readers handed it over even though the tables' content columns were
-- revoked. Past papers stay free; the note and lesson bodies do not.
--
-- The free helpers themselves are left in place (their EXECUTE is already
-- revoked) so an older client cannot gain anything by calling them. Nothing in
-- this file references them, which is what closes the preview.

begin;

create or replace function public.lesson_bodies(_ids uuid[])
returns table(id uuid, content text)
language sql
stable
security definer
set search_path to 'public'
as $$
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
$$;

create or replace function public.note_bodies(_ids uuid[])
returns table(id uuid, content text)
language sql
stable
security definer
set search_path to 'public'
as $$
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
     );
$$;

create or replace function public.search_note_ids(_term text, _level_ids uuid[] default null)
returns setof uuid
language sql
stable
security definer
set search_path to 'public'
as $$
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
     )
   limit 500;
$$;

commit;
