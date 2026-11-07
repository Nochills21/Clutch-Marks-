-- 20261103130000_content_paywall.sql
--
-- The paywall moves from the interface into the data layer.
--
-- Measured 2026-11-03 by the external assessment (F-CONTENT-EXPOSED): the
-- publishable key that ships in the bundle returned, with no account, no plan
-- and no token,
--     GET /rest/v1/lessons?select=title,content  -> 209 rows, every body
--     GET /rest/v1/quizzes                       -> 407 rows, file paths included
--     GET /rest/v1/past_papers                   -> 1,471 rows, file paths included
--     GET /rest/v1/topics, /subjects             -> 322 and 14 rows
-- while `profiles`, `subscriptions` and `user_roles` correctly returned nothing
-- and `questions` was refused outright. The free-preview rule lived in
-- `noteAccess.ts` / `lessonAccess.ts`, so it held for readers using the
-- interface and for nobody else.
--
-- What changes here:
--   * `lessons.content` and `study_materials.content` lose their column grant
--     for `anon` and `authenticated`. Titles, ordering and topic joins stay
--     readable, because a locked row has to stay visible to be the advert.
--   * `lesson_bodies()` / `note_bodies()` are the only readers of a body. They
--     are SECURITY DEFINER and hand a row back only to a caller entitled to it,
--     re-implementing the interface rule once, in SQL: an admin, an active plan
--     (the trial counts), a teacher covering that subject-level, or the level's
--     one free lesson / free note. A caller with no entitlement gets no row
--     rather than an error, so a locked page renders its lock, not a failure.
--   * Body search moves with it (`search_note_ids`): an `ilike` on a column
--     nobody may SELECT is refused, so the library's "search inside the note"
--     had to become a server-side query over the rows the caller may read.
--   * The past-paper and quiz *file paths* stop being readable to an anonymous
--     caller (F-CONTENT-EXPOSED named them). A signed-in reader still gets a
--     quiz's file through `quiz_files()`, which is what the exam-file download
--     needs; papers are linked to the board page and never served.
--   * `my_xp_summary` stops answering a caller with no identity (F-RPC-ANON),
--     which is what its five sibling dashboard functions already did.
--
-- `has_active_plan` is EXECUTE-granted to service_role only, and that is why
-- these readers are SECURITY DEFINER: inside one, EXECUTE is checked as the
-- owner, the same way `write_admin_audit_log` calls
-- `notify_admins_of_sensitive_event`. It is never granted to a browser role, so
-- it cannot be used to probe somebody else's plan.

begin;

-- ---------------------------------------------------------------------------
-- 1. The entitlement itself, decided in one place per content type.
-- ---------------------------------------------------------------------------

-- A teacher owns one subject (`teacher_subjects` has no level column), and every
-- level of that subject is fully open to them. This is the server-side twin of
-- `useTeacherScope().coversLevel()`.
create or replace function public.teacher_covers_level(_user_id uuid, _subject_level_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  select _user_id is not null
     and _subject_level_id is not null
     and exists (
       select 1
         from public.teacher_subjects ts
         join public.subject_levels sl on sl.subject_id = ts.subject_id
        where ts.user_id = _user_id
          and sl.id = _subject_level_id
     );
$$;

-- The one free lesson of a subject-level, ranked exactly as `courseOrder()` does
-- it on the hub and on the `/lessons` index: the first topic of the level, then
-- the lesson inside it, with the same id tie-break. Every lesson in the estate
-- carries `sort_order = 1` (it orders lessons *within* a topic), which is why the
-- topic has to come first or the pick is arbitrary.
create or replace function public.lesson_is_free(_lesson_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $$
  with target as (
    select l.id, t.subject_level_id
      from public.lessons l
      join public.topics t on t.id = l.topic_id
     where l.id = _lesson_id
  ),
  pick as (
    select l.id
      from target x
      join public.topics t on t.subject_level_id = x.subject_level_id
      join public.lessons l on l.topic_id = t.id
     order by t.sort_order nulls first, t.id::text, l.sort_order nulls first, l.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
$$;

-- The one free note of a subject-level, ranked exactly as `newestFirst()` does
-- it: a full note outranks a newer summary, then newest wins, then id. Extras
-- (`exam-technique`) are part of the paid set and can never be the free pick.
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
     where m.material_type is null
        or m.material_type in ('notes', 'summary')
     order by (case when m.material_type = 'notes' then 0 else 1 end),
              m.created_at desc nulls last,
              m.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
$$;

-- ---------------------------------------------------------------------------
-- 2. The only way to read a body.
-- ---------------------------------------------------------------------------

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
       or public.lesson_is_free(l.id)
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
       or public.note_is_free(m.id)
     );
$$;

-- Which notes carry a body at all. Presence, not content: the topic page asks
-- it to decide whether a row offers "Open", and answering it for a locked row
-- leaks nothing the lock does not already advertise.
create or replace function public.note_body_presence(_ids uuid[])
returns table(id uuid, has_body boolean)
language sql
stable
security definer
set search_path to 'public'
as $$
  select m.id, m.content is not null
    from public.study_materials m
   where m.id = any(_ids);
$$;

-- Body search, over the rows this caller may read. `strpos` rather than `ilike`
-- on purpose: a term carrying `%` or `_` is then matched literally instead of
-- becoming a pattern.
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

-- A quiz's own file paths, for the sitting screen that downloads the paper.
-- Signed out gets nothing: taking a paper is an account action, and the
-- assessment showed the paths to an anonymous caller.
create or replace function public.quiz_files(_quiz_id uuid)
returns table(exam_file_url text, correction_file_url text)
language sql
stable
security definer
set search_path to 'public'
as $$
  select z.exam_file_url, z.correction_file_url
    from public.quizzes z
   where z.id = _quiz_id
     and auth.uid() is not null
     and (z.is_published or public.is_admin(auth.uid()));
$$;

-- ---------------------------------------------------------------------------
-- 3. The grants: title yes, body no.
-- ---------------------------------------------------------------------------

-- `revoke select on <table>` does not subtract from a table-level GRANT that was
-- never split into columns, which is why the safe columns are re-granted by name
-- (the same shape as the answer-key fix, 20261031120000). A `.select("*")` from
-- the browser now fails with 42501 by design; every reader in the app lists its
-- columns.
revoke select on public.lessons from anon, authenticated;
grant select (id, topic_id, title, video_url, zoom_url, sort_order, created_at, updated_at)
  on public.lessons to anon, authenticated;

revoke select on public.study_materials from anon, authenticated;
grant select (id, title, file_url, material_type, topic_id, page_count, preview_url, source_range, created_at, updated_at)
  on public.study_materials to anon, authenticated;

-- Board papers are linked, never served, so the stored paths exist for admin
-- tooling and the marker's server-side grounding — not for a visitor.
revoke select on public.past_papers from anon;
grant select (id, title, year, session, paper_number, topic_id, subject_slug, level, source_url, created_at, updated_at)
  on public.past_papers to anon;

revoke select on public.quizzes from anon;
grant select (id, title, description, topic_id, exam_type, is_published, is_ai_generated, time_limit_minutes, created_at, updated_at)
  on public.quizzes to anon;

-- New functions are created with EXECUTE to PUBLIC; take it back, then grant
-- exactly what each one is for. The three helpers are internal only.
revoke all on function public.teacher_covers_level(uuid, uuid) from public, anon, authenticated;
revoke all on function public.lesson_is_free(uuid) from public, anon, authenticated;
revoke all on function public.note_is_free(uuid) from public, anon, authenticated;

revoke all on function public.lesson_bodies(uuid[]) from public;
grant execute on function public.lesson_bodies(uuid[]) to anon, authenticated;

revoke all on function public.note_bodies(uuid[]) from public;
grant execute on function public.note_bodies(uuid[]) to anon, authenticated;

revoke all on function public.note_body_presence(uuid[]) from public;
grant execute on function public.note_body_presence(uuid[]) to anon, authenticated;

revoke all on function public.search_note_ids(text, uuid[]) from public;
grant execute on function public.search_note_ids(text, uuid[]) to anon, authenticated;

revoke all on function public.quiz_files(uuid) from public;
grant execute on function public.quiz_files(uuid) to authenticated;

-- F-RPC-ANON: the one dashboard function of six that answered a caller with no
-- identity. It returned zeroes, so nothing crossed — but a function whose
-- authorisation is "there is no row to find" is one refactor away from a leak.
revoke execute on function public.my_xp_summary() from public, anon;
grant execute on function public.my_xp_summary() to authenticated;

commit;
