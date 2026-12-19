-- Phase 4 / M2: students see only published content.
--
-- Today every student-facing content table grants SELECT with using (true), so a
-- new row is visible the moment it is inserted. This migration replaces those
-- SELECT policies with status-based ones and adds the same filter to the
-- SECURITY DEFINER functions and the view that return content (they bypass RLS).
-- Staff (admins, and the content_editor / content_reviewer roles added in M3)
-- still see everything. Admin write policies are untouched.
-- Requires M1. Rollback: supabase/rollbacks/20261219100100_content_visibility.down.sql

begin;

create or replace function public.is_content_staff(_user_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select _user_id is not null and (
    public.is_admin(_user_id)
    or exists (select 1 from public.user_roles r
                where r.user_id = _user_id
                  and r.role::text in ('content_editor', 'content_reviewer'))
  )
$$;

create or replace function public.topic_is_published(_topic_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select _topic_id is null
      or exists (select 1 from public.topics t where t.id = _topic_id and t.status = 'published')
$$;

create or replace function public.flashcard_set_is_visible(_set_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.flashcard_sets s
                  where s.id = _set_id and s.status = 'published'
                    and public.topic_is_published(s.topic_id))
$$;

create or replace function public.quiz_is_visible(_quiz_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.quizzes z
                  where z.id = _quiz_id and z.status = 'published'
                    and public.topic_is_published(z.topic_id))
$$;

grant execute on function public.is_content_staff(uuid), public.topic_is_published(uuid),
  public.flashcard_set_is_visible(uuid), public.quiz_is_visible(uuid) to anon, authenticated;

-- topics
drop policy if exists "Anyone can view topics" on public.topics;
drop policy if exists "Anyone authenticated can view topics" on public.topics;
create policy "Published topics are public" on public.topics for select to anon
  using (status = 'published');
create policy "Published topics, or staff" on public.topics for select to authenticated
  using (status = 'published' or public.is_content_staff(auth.uid()));

-- study_materials
drop policy if exists "Anyone can view the study-material catalogue" on public.study_materials;
drop policy if exists "Authenticated can view study materials" on public.study_materials;
create policy "Published materials are public" on public.study_materials for select to anon
  using (status = 'published' and public.topic_is_published(topic_id));
create policy "Published materials, or staff" on public.study_materials for select to authenticated
  using ((status = 'published' and public.topic_is_published(topic_id)) or public.is_content_staff(auth.uid()));

-- lessons
drop policy if exists "Anyone can view lessons" on public.lessons;
drop policy if exists "Anyone authenticated can view lessons" on public.lessons;
create policy "Published lessons are public" on public.lessons for select to anon
  using (status = 'published' and public.topic_is_published(topic_id));
create policy "Published lessons, or staff" on public.lessons for select to authenticated
  using ((status = 'published' and public.topic_is_published(topic_id)) or public.is_content_staff(auth.uid()));

-- syllabus_statements
drop policy if exists "Anyone can view syllabus statements" on public.syllabus_statements;
drop policy if exists "Anyone authenticated can view syllabus statements" on public.syllabus_statements;
create policy "Published statements are public" on public.syllabus_statements for select to anon
  using (status = 'published' and public.topic_is_published(topic_id));
create policy "Published statements, or staff" on public.syllabus_statements for select to authenticated
  using ((status = 'published' and public.topic_is_published(topic_id)) or public.is_content_staff(auth.uid()));

-- learning_objectives
drop policy if exists "Anyone can view objectives" on public.learning_objectives;
drop policy if exists "Anyone authenticated can view objectives" on public.learning_objectives;
create policy "Published objectives are public" on public.learning_objectives for select to anon
  using (status = 'published' and public.topic_is_published(topic_id));
create policy "Published objectives, or staff" on public.learning_objectives for select to authenticated
  using ((status = 'published' and public.topic_is_published(topic_id)) or public.is_content_staff(auth.uid()));

-- flashcard_sets / flashcards
drop policy if exists "Authenticated can view flashcard_sets" on public.flashcard_sets;
create policy "Published flashcard sets, or staff" on public.flashcard_sets for select to authenticated
  using ((status = 'published' and public.topic_is_published(topic_id)) or public.is_content_staff(auth.uid()));
drop policy if exists "Authenticated can view flashcards" on public.flashcards;
create policy "Cards of published sets, or staff" on public.flashcards for select to authenticated
  using (public.flashcard_set_is_visible(set_id) or public.is_content_staff(auth.uid()));

-- questions follow their quiz (quizzes keep their existing is_published policies,
-- which M1 keeps in step with status).
drop policy if exists "Anyone authenticated can view questions" on public.questions;
create policy "Questions of published quizzes, or staff" on public.questions for select to authenticated
  using (public.quiz_is_visible(quiz_id) or public.is_content_staff(auth.uid()));

-- flashcard_catalogue view runs as its owner (bypasses RLS): filter it too.
create or replace view public.flashcard_catalogue as
 SELECT s.id, s.topic_id, s.title, s.description, s.created_at, s.updated_at,
        t.name AS topic_name,
        ( SELECT count(*) AS count FROM public.flashcards f WHERE f.set_id = s.id) AS card_count
   FROM public.flashcard_sets s
   LEFT JOIN public.topics t ON t.id = s.topic_id
  WHERE s.status = 'published' AND public.topic_is_published(s.topic_id);

-- SECURITY DEFINER content functions
-- note_bodies: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.note_bodies(_ids uuid[])
 RETURNS TABLE(id uuid, content text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id, m.content
    from public.study_materials m
   where m.id = any(_ids)
     and (public.is_content_staff(auth.uid()) or (m.status = 'published' and public.topic_is_published(m.topic_id)))
     and (
       public.has_active_plan(auth.uid())
       or public.is_admin(auth.uid())
       or exists (
         select 1 from public.topics t
          where t.id = m.topic_id
            and public.teacher_covers_level(auth.uid(), t.subject_level_id)
       )
       or exists (
         select 1 from public.topics t
          where t.id = m.topic_id
            and public.free_level_covers(auth.uid(), t.subject_level_id)
       )
       or public.note_is_free(m.id)
     );
$function$;
-- lesson_bodies: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.lesson_bodies(_ids uuid[])
 RETURNS TABLE(id uuid, content text)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select l.id, l.content
    from public.lessons l
   where l.id = any(_ids)
     and (public.is_content_staff(auth.uid()) or (l.status = 'published' and public.topic_is_published(l.topic_id)))
     and (
       public.has_active_plan(auth.uid())
       or public.is_admin(auth.uid())
       or exists (
         select 1 from public.topics t
          where t.id = l.topic_id
            and public.teacher_covers_level(auth.uid(), t.subject_level_id)
       )
       or exists (
         select 1 from public.topics t
          where t.id = l.topic_id
            and public.free_level_covers(auth.uid(), t.subject_level_id)
       )
     );
$function$;
-- note_body_presence: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.note_body_presence(_ids uuid[])
 RETURNS TABLE(id uuid, has_body boolean)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id, m.content is not null
    from public.study_materials m
   where m.id = any(_ids)
     and (public.is_content_staff(auth.uid()) or (m.status = 'published' and public.topic_is_published(m.topic_id)));
$function$;

-- search_note_ids: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.search_note_ids(_term text, _level_ids uuid[] DEFAULT NULL::uuid[])
 RETURNS SETOF uuid
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  select m.id
    from public.study_materials m
    join public.topics t on t.id = m.topic_id
   where length(btrim(coalesce(_term, ''))) >= 2
     and m.material_type in ('notes', 'summary')
     and m.content is not null
     and m.status = 'published'
     and t.status = 'published'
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
$function$;

-- note_is_free: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.note_is_free(_material_id uuid)
 RETURNS boolean
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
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
     where m.material_type in ('notes', 'summary')
       and m.status = 'published'
       and t.status = 'published'
       and m.paper_id is null
     order by (case when m.material_type = 'notes' then 0 else 1 end),
              m.created_at desc nulls last,
              m.id::text
     limit 1
  )
  select exists (select 1 from pick p join target x on p.id = x.id);
$function$;

-- get_subject_progress: unchanged except the publication filter
CREATE OR REPLACE FUNCTION public.get_subject_progress()
 RETURNS TABLE(subject_id uuid, subject_name text, subject_slug text, subject_icon text, subject_color text, subject_level_id uuid, level subject_level, topics_count bigint, lessons_total bigint, lessons_completed bigint, materials_total bigint, materials_bookmarked bigint, quiz_attempts bigint, quiz_avg_score numeric, ai_questions_total bigint, ai_questions_answered bigint, ai_questions_correct bigint, bookmarked_questions bigint, incorrect_questions bigint)
 LANGUAGE sql
 STABLE SECURITY DEFINER
 SET search_path TO 'public'
AS $function$
  WITH lv AS (
    SELECT sl.id AS level_id, sl.level, s.id AS s_id, s.name, s.slug, s.icon, s.color
    FROM public.subject_levels sl
    JOIN public.subjects s ON s.id = sl.subject_id
    WHERE sl.is_active = true AND s.is_active = true
  ),
  tp AS (SELECT t.id AS topic_id, t.subject_level_id FROM public.topics t WHERE t.subject_level_id IS NOT NULL AND t.status = 'published'),
  topic_counts AS (SELECT subject_level_id, COUNT(*) AS n FROM tp GROUP BY 1),
  les AS (
    SELECT tp.subject_level_id,
           COUNT(l.id) AS total,
           COUNT(lp.id) FILTER (WHERE lp.completed) AS done
    FROM tp JOIN public.lessons l ON l.topic_id = tp.topic_id AND l.status = 'published'
    LEFT JOIN public.lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = auth.uid()
    GROUP BY 1
  ),
  -- Topic notes and summaries only, the same shelf the subject hub lists: a
  -- paper note is reachable from its paper's page, not from the hub, so counting
  -- it here promised material the hub does not contain. A bookmark on one is
  -- likewise not a bookmark of a hub material.
  mat AS (
    SELECT tp.subject_level_id,
           COUNT(m.id) AS total,
           COUNT(b.id) AS saved
    FROM tp JOIN public.study_materials m ON m.topic_id = tp.topic_id AND m.status = 'published'
    LEFT JOIN public.bookmarks b ON b.material_id = m.id AND b.user_id = auth.uid()
    WHERE (m.paper_id IS NULL OR public.is_admin(auth.uid()))
    GROUP BY 1
  ),
  qz AS (
    SELECT tp.subject_level_id,
           COUNT(qa.id) AS attempts,
           ROUND(AVG(CASE WHEN qa.total_questions > 0 THEN qa.score::numeric / qa.total_questions * 100 END), 1) AS avg_score
    FROM tp JOIN public.quizzes z ON z.topic_id = tp.topic_id
    JOIN public.quiz_attempts qa ON qa.quiz_id = z.id AND qa.user_id = auth.uid()
    GROUP BY 1
  ),
  qs AS (
    SELECT tp.subject_level_id,
           COUNT(q.id) FILTER (WHERE z.is_ai_generated) AS ai_total,
           COUNT(pa.id) FILTER (WHERE z.is_ai_generated) AS ai_answered,
           COUNT(pa.id) FILTER (WHERE z.is_ai_generated AND pa.last_correct) AS ai_correct,
           COUNT(qb.id) AS saved_q,
           COUNT(pa.id) FILTER (WHERE pa.last_correct = false) AS wrong_q
    FROM tp
    JOIN public.quizzes z ON z.topic_id = tp.topic_id AND z.is_published = true
    JOIN public.questions q ON q.quiz_id = z.id
    LEFT JOIN public.practice_attempts pa ON pa.question_id = q.id AND pa.user_id = auth.uid()
    LEFT JOIN public.question_bookmarks qb ON qb.question_id = q.id AND qb.user_id = auth.uid()
    GROUP BY 1
  )
  SELECT lv.s_id, lv.name, lv.slug, lv.icon, lv.color, lv.level_id, lv.level,
         COALESCE(topic_counts.n, 0),
         COALESCE(les.total, 0), COALESCE(les.done, 0),
         COALESCE(mat.total, 0), COALESCE(mat.saved, 0),
         COALESCE(qz.attempts, 0), COALESCE(qz.avg_score, 0),
         COALESCE(qs.ai_total, 0), COALESCE(qs.ai_answered, 0),
         COALESCE(qs.ai_correct, 0), COALESCE(qs.saved_q, 0), COALESCE(qs.wrong_q, 0)
  FROM lv
  LEFT JOIN topic_counts ON topic_counts.subject_level_id = lv.level_id
  LEFT JOIN les ON les.subject_level_id = lv.level_id
  LEFT JOIN mat ON mat.subject_level_id = lv.level_id
  LEFT JOIN qz ON qz.subject_level_id = lv.level_id
  LEFT JOIN qs ON qs.subject_level_id = lv.level_id
  WHERE auth.uid() IS NOT NULL
  ORDER BY lv.name, lv.level;
$function$;

commit;
