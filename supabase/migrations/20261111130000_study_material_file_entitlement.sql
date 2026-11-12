-- File-backed study materials are paid content.
--
-- A note's body is refused by `note_bodies()` to every reader except an active
-- plan, an admin, or the teacher whose subject-level owns the topic. The file
-- bytes had no such gate: `serve-material` only asked for a session, and the
-- `study-materials` bucket's read policy let any authenticated account sign any
-- object it could name. The row metadata (title, path) stays readable so locked
-- materials can still advertise what the plan contains; only the bytes move.
--
-- `material_file_entitlement` is the one rule, and both doors ask it:
--   * the edge function calls the `_user_id` form with its service role;
--   * the storage policy calls `can_read_study_material`, which supplies
--     `auth.uid()` and is safe for a signed-in caller because it takes no user.
--
-- A path is mapped back to its `study_materials` row (or a version of one), and
-- a teacher unlocks only that row's subject-level. A row with no topic is
-- plan/admin only, exactly like a note with no topic. Admin is checked before
-- the mapping so an admin can still inspect an unreferenced object.
--
-- These functions run as the owner because the tables and `has_active_plan`
-- are not executable by a browser role; the wrapper's grant is what makes the
-- storage policy possible without granting the arbitrary-uid function to every
-- student.

begin;

create or replace function public.material_file_entitlement(_user_id uuid, _path text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  with target as (
    select t.subject_level_id
      from public.study_materials m
      left join public.topics t on t.id = m.topic_id
     where m.file_url = _path
        or m.preview_url = _path
        or right(m.file_url, length(_path) + 1) = '/' || _path
        or right(m.preview_url, length(_path) + 1) = '/' || _path
    union
    select t.subject_level_id
      from public.content_file_versions v
      join public.study_materials m on m.id = v.entity_id
      left join public.topics t on t.id = m.topic_id
     where v.bucket = 'study-materials'
       and v.entity_type = 'material'
       and (v.file_path = _path or right(v.file_path, length(_path) + 1) = '/' || _path)
  )
  select
    _user_id is not null
    and (
      exists (
        select 1
          from public.user_roles
         where user_id = _user_id
           and role = 'admin'
           and is_approved = true
      )
      or (
        exists (select 1 from target)
        and (
          public.has_active_plan(_user_id)
          or exists (
            select 1
              from target
             where subject_level_id is not null
               and public.teacher_covers_level(_user_id, subject_level_id)
          )
        )
      )
    );
$$;

revoke all on function public.material_file_entitlement(uuid, text) from public;
revoke all on function public.material_file_entitlement(uuid, text) from anon;
revoke all on function public.material_file_entitlement(uuid, text) from authenticated;
grant execute on function public.material_file_entitlement(uuid, text) to service_role;

-- Storage policies execute as the querying role, so this wrapper is the only
-- part a browser may execute. It reads the caller from `auth.uid()`; there is
-- no uid argument to probe.
create or replace function public.can_read_study_material(_path text)
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select public.material_file_entitlement(auth.uid(), _path);
$$;

revoke all on function public.can_read_study_material(text) from public;
revoke all on function public.can_read_study_material(text) from anon;
grant execute on function public.can_read_study_material(text) to authenticated;

-- The old policy was the bypass: any authenticated session could sign any
-- path. Keep the bucket private and replace it with the same entitlement rule
-- the edge function applies. The admin management policy above it remains.
drop policy if exists "Authenticated read study materials" on storage.objects;
drop policy if exists "Entitled read study materials" on storage.objects;
create policy "Entitled read study materials"
  on storage.objects
  for select
  to authenticated
  using (
    bucket_id = 'study-materials'
    and public.can_read_study_material(name)
  );

commit;
