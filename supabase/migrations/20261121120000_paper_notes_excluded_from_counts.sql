-- Paper notes stop counting as topic/library materials.
--
-- Since 20261120120000 a note can carry a `paper_id` instead of being a note for
-- its topic: it is written for one specification paper, filed against a topic
-- only so the paper map can reach it, and listed solely on that paper's page
-- (/study/:slug/:level/paper/:paper). Every topic surface therefore asks for
-- `paper_id is null` — the hub, the topic page, the lesson page, the lessons
-- index, the library and the reader's next/previous walk.
--
-- Two counting functions did not, so a student read figures that promised notes
-- the shelf would not show:
--
--   get_dashboard_counts  -> the dashboard's "Notes studied  X/Y" tile, which
--                            links to /notes. Its own comment says it counts the
--                            same two types the library lists; the library also
--                            filters paper notes, so the denominator was larger
--                            than the page it opens.
--   get_subject_progress   -> "N materials" per subject on Progress and on the
--                            dashboard's subject cards, measured against a hub
--                            that lists topic notes only.
--
-- Measured before this change: 904 study_materials rows, 877 with a null
-- paper_id (27 paper notes); Chemistry AS read 30 materials against 20 the hub
-- lists. After it, both counts describe what the student can browse.
--
-- Both filters exempt an admin (`OR public.is_admin(auth.uid())`), because
-- get_dashboard_counts is also what the admin home's "Notes & summaries" and
-- "All materials" tiles read, and those link to /admin/materials, which lists
-- every row including paper notes. A student's session is never an admin one at
-- AAL1, and a request with no JWT (the Management API) has no uid, so
-- `is_admin(NULL)` is false and paper notes stay out of both counts.
--
-- Deliberately unchanged: reads by id (note_bodies, note_body_presence,
-- material_file_entitlement), the reader itself, and the map Progress joins
-- completed `material_progress` rows through — a paper note is a real note a
-- student can finish, so hiding it there would erase study they did.

CREATE OR REPLACE FUNCTION public.get_dashboard_counts(_level_ids uuid[] DEFAULT NULL::uuid[])
 RETURNS TABLE(topics_total integer, lessons_total integer, lessons_done integer, quizzes_total integer, questions_total integer, notes_total integer, notes_done integer, materials_total integer)
 LANGUAGE sql
 STABLE
 SET search_path TO 'public'
AS $function$
  WITH scope AS (
    SELECT t.id AS topic_id
    FROM public.topics t
    JOIN public.subject_levels sl ON sl.id = t.subject_level_id
    JOIN public.subjects s ON s.id = sl.subject_id
    WHERE (_level_ids IS NULL OR t.subject_level_id = ANY(_level_ids))
      AND sl.is_active
      AND s.is_active
  ),
  les AS (
    SELECT COUNT(DISTINCT l.id)::int AS total,
           COUNT(DISTINCT l.id) FILTER (WHERE lp.completed)::int AS done
    FROM scope sc
    JOIN public.lessons l ON l.topic_id = sc.topic_id
    LEFT JOIN public.lesson_progress lp ON lp.lesson_id = l.id AND lp.user_id = auth.uid()
  ),
  qz AS (
    SELECT COUNT(DISTINCT z.id)::int AS quizzes,
           COUNT(q.id)::int AS questions
    FROM scope sc
    JOIN public.quizzes z ON z.topic_id = sc.topic_id AND z.is_published
    LEFT JOIN public.questions q ON q.quiz_id = z.id
  ),
  -- "Notes" counts the same rows the /notes library lists: the two types it
  -- shows, and topic notes only. A paper note belongs to its paper's page, not
  -- to the shelf this tile links to. It used to count material_type = 'notes'
  -- only, so the tile read "0/30" while the page it links to said "0 of 60"
  -- (the library deliberately includes summaries).
  mt AS (
    SELECT COUNT(*) FILTER (WHERE m.material_type IN ('notes', 'summary'))::int AS notes,
           COUNT(*)::int AS materials,
           COUNT(*) FILTER (WHERE m.material_type IN ('notes', 'summary') AND mp.completed)::int AS notes_done
    FROM scope sc
    JOIN public.study_materials m ON m.topic_id = sc.topic_id
    LEFT JOIN public.material_progress mp ON mp.material_id = m.id AND mp.user_id = auth.uid()
    WHERE (m.paper_id IS NULL OR public.is_admin(auth.uid()))
  )
  SELECT (SELECT COUNT(*)::int FROM scope),
         les.total, les.done,
         qz.quizzes, qz.questions,
         mt.notes, mt.notes_done, mt.materials
  FROM les, qz, mt;
$function$;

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
  tp AS (SELECT t.id AS topic_id, t.subject_level_id FROM public.topics t WHERE t.subject_level_id IS NOT NULL),
  topic_counts AS (SELECT subject_level_id, COUNT(*) AS n FROM tp GROUP BY 1),
  les AS (
    SELECT tp.subject_level_id,
           COUNT(l.id) AS total,
           COUNT(lp.id) FILTER (WHERE lp.completed) AS done
    FROM tp JOIN public.lessons l ON l.topic_id = tp.topic_id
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
    FROM tp JOIN public.study_materials m ON m.topic_id = tp.topic_id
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
