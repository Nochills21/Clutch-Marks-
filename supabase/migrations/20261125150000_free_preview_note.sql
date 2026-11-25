-- 20261125150000_free_preview_note.sql
--
-- One preview note per subject-level comes back for readers without a plan.
--
-- `20261111120000` closed the preview entirely: `note_bodies()` and
-- `search_note_ids()` stopped consulting `note_is_free()`, so a free account
-- could see every note's title and open none of them. The free plan then had
-- nothing to judge the paid library by.
--
-- `note_is_free()` already exists and already ranks the pick exactly as
-- `newestFirst()` in `frontend/src/lib/noteAccess.ts` does: a full note outranks
-- a summary, then newest, then id. This migration keeps that ranking, adds the
-- `paper_id is null` condition it was written before paper notes existed, and
-- re-uses it in both body readers. `study_materials.paper_id` arrived in
-- `20261121120000`; without the condition a paper note could be the newest row
-- and become the preview while the library — which never lists paper notes —
-- marked a different row as open.
--
-- The preview is per subject-level, not per reader: it does not depend on
-- `auth.uid()`, so an anonymous visitor gets the same one note. Everything else
-- stays refused, and the paid/admin/teacher branches are unchanged.

begin;

create or replace function public.note_is_free(_material_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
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
     where (m.material_type is null
        or m.material_type in ('notes', 'summary'))
       and m.paper_id is null
     order by (case when m.material_type = 'notes' then 0 else 1 end),
              m.created_at desc nulls last,
              m.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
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
       or public.note_is_free(m.id)
     );
$$;

-- Body search must agree with the reader: a term that only occurs in the
-- preview note has to find it, and a locked note's text must never surface.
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
       or public.note_is_free(m.id)
     )
   limit 500;
$$;

-- CREATE OR REPLACE re-adds the default EXECUTE to PUBLIC, so the helper's grant
-- has to be taken back every time it is replaced.
revoke all on function public.note_is_free(uuid) from public, anon, authenticated;

revoke all on function public.note_bodies(uuid[]) from public;
grant execute on function public.note_bodies(uuid[]) to anon, authenticated;

revoke all on function public.search_note_ids(text, uuid[]) from public;
grant execute on function public.search_note_ids(text, uuid[]) to anon, authenticated;

commit;

select
  (select count(distinct t.subject_level_id)::int
     from public.study_materials m
     join public.topics t on t.id = m.topic_id
    where m.material_type in ('notes', 'summary') and m.paper_id is null) as levels_with_notes,
  (select count(*)::int
     from public.study_materials m
    where public.note_is_free(m.id)) as free_note_candidates;
