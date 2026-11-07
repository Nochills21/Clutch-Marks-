-- OxfordAQA International GCSE Mathematics (9260) — specification v5.1

-- https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-mathematics-specification.pdf

-- 4 topics, 13 syllabus statements. Inactive until content lands.

insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values ($lit$Mathematics (OxfordAQA)$lit$, $lit$mathematics-oxfordaqa$lit$, $lit$OxfordAQA International GCSE Mathematics (9260): number, algebra, geometry and measures, and statistics and probability, with extension-tier calculus and matrices.$lit$, 'BookOpen', 'primary', 24, false)
on conflict (slug) do update set name = excluded.name, description = excluded.description, updated_at = now();

insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$IGCSE$lit$, $lit$OxfordAQA International GCSE Mathematics 9260$lit$, 1, false
from public.subjects s where s.slug = $lit$mathematics-oxfordaqa$lit$
on conflict (subject_id, level) do update set description = excluded.description, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Number$lit$, $lit$number$lit$, null, 1 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9260$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-mathematics-specification.pdf$lit$, $lit$2018 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.1$lit$, $lit$Structure and calculation$lit$, $lit$3.1$lit$, 1),
      ($lit$3.1.2$lit$, $lit$Fractions, decimal and percentages$lit$, $lit$3.1$lit$, 2),
      ($lit$3.1.3$lit$, $lit$Ratio and proportion$lit$, $lit$3.1$lit$, 3)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Algebra$lit$, $lit$algebra$lit$, null, 2 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9260$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-mathematics-specification.pdf$lit$, $lit$2018 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.1$lit$, $lit$Notation and manipulation$lit$, $lit$3.2$lit$, 1),
      ($lit$3.2.2$lit$, $lit$Functions, graphs and calculus$lit$, $lit$3.2$lit$, 2),
      ($lit$3.2.3$lit$, $lit$Solving equations and inequalities$lit$, $lit$3.2$lit$, 3),
      ($lit$3.2.4$lit$, $lit$Sequences$lit$, $lit$3.2$lit$, 4)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Geometry and measures$lit$, $lit$geometry-and-measures$lit$, null, 3 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9260$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-mathematics-specification.pdf$lit$, $lit$2018 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.1$lit$, $lit$Properties and constructions$lit$, $lit$3.3$lit$, 1),
      ($lit$3.3.2$lit$, $lit$Mensuration and calculation$lit$, $lit$3.3$lit$, 2),
      ($lit$3.3.3$lit$, $lit$Transformations, Matrices and Vectors$lit$, $lit$3.3$lit$, 3)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Statistics and probability$lit$, $lit$statistics-and-probability$lit$, null, 4 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9260$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-gcse-mathematics-specification.pdf$lit$, $lit$2018 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.1$lit$, $lit$Presentation and analysis$lit$, $lit$3.4$lit$, 1),
      ($lit$3.4.2$lit$, $lit$Interpretation$lit$, $lit$3.4$lit$, 2),
      ($lit$3.4.3$lit$, $lit$Probability$lit$, $lit$3.4$lit$, 3)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();
