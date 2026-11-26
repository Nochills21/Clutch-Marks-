-- Re-home content that names a board other than the one on its subject level.
--
-- Measured 2026-11-25: 31 rows in Cambridge levels claimed Edexcel in their title
-- or opening paragraph — 27 Edexcel IAL Computer Science notes and one lesson
-- under `computer-science` AS/A2, and three Edexcel IAL Physics Unit 1 (WPH11)
-- notes under `physics` AS. The content passes that wrote them were authored
-- from Edexcel specifications and attached to the Cambridge level's topics, so a
-- Cambridge student read Edexcel notes.
--
-- Each row moves to the board it names: the same subject's `-edexcel` sibling,
-- same level, at that level's topic (`principles-of-computer-science` AS,
-- `advanced-principles` A2, `mechanics-and-materials` physics AS). Nothing is
-- deleted. The source predicate is the board claim itself, so the statements are
-- no-ops on a clean estate and catch any row re-filed the same way later. The
-- target topic must exist: `exists (select 1 from target)` keeps a missing
-- sibling subject from writing a null topic_id.
--
-- Re-check with `node .freebuff/audit-cross-board-content.cjs`, which reads the
-- owning board from `subject_levels.board`: Biology and Chemistry legitimately
-- hold Edexcel AS/A2 levels beside a Cambridge OL level, so the subject name is
-- not the authority.

with target as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science-edexcel'
    and sl.level = 'AS'
    and t.slug = 'principles-of-computer-science'
), source as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science'
    and sl.level = 'AS'
)
update public.study_materials m
set topic_id = (select id from target), updated_at = now()
where m.topic_id in (select id from source)
  and exists (select 1 from target)
  and (
    m.title ~* '(edexcel|pearson)'
    or lower(left(regexp_replace(m.content, '<[^>]*>', ' ', 'g'), 1200)) ~ '(edexcel|pearson)'
  );

with target as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science-edexcel'
    and sl.level = 'A2'
    and t.slug = 'advanced-principles'
), source as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science'
    and sl.level = 'A2'
)
update public.study_materials m
set topic_id = (select id from target), updated_at = now()
where m.topic_id in (select id from source)
  and exists (select 1 from target)
  and (
    m.title ~* '(edexcel|pearson)'
    or lower(left(regexp_replace(m.content, '<[^>]*>', ' ', 'g'), 1200)) ~ '(edexcel|pearson)'
  );

with target as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'physics-edexcel'
    and sl.level = 'AS'
    and t.slug = 'mechanics-and-materials'
), source as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'physics'
    and sl.level = 'AS'
)
update public.study_materials m
set topic_id = (select id from target), updated_at = now()
where m.topic_id in (select id from source)
  and exists (select 1 from target)
  and lower(left(regexp_replace(m.content, '<[^>]*>', ' ', 'g'), 1200)) ~ '(edexcel|pearson)';

with target as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science-edexcel'
    and sl.level = 'A2'
    and t.slug = 'advanced-principles'
), source as (
  select t.id
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'computer-science'
    and sl.level = 'A2'
)
update public.lessons l
set topic_id = (select id from target), updated_at = now()
where l.topic_id in (select id from source)
  and exists (select 1 from target)
  and l.title = 'Artificial Intelligence'
  and lower(left(regexp_replace(l.content, '<[^>]*>', ' ', 'g'), 1200)) ~ '(edexcel|pearson)';
