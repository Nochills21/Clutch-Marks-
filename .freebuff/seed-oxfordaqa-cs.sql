-- OxfordAQA International GCSE Computer Science (9210) — specification v3.3

-- https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf

-- 8 topics, 36 syllabus statements. Inactive until content lands.

insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values ($lit$Computer Science (OxfordAQA)$lit$, $lit$computer-science-oxfordaqa$lit$, $lit$OxfordAQA International GCSE Computer Science (9210): algorithms, programming, data representation, computer systems, networks, cyber security, relational databases and SQL, and web page design.$lit$, 'BookOpen', 'primary', 25, false)
on conflict (slug) do update set name = excluded.name, description = excluded.description, updated_at = now();

insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$IGCSE$lit$, $lit$OxfordAQA International GCSE Computer Science 9210$lit$, 1, false
from public.subjects s where s.slug = $lit$computer-science-oxfordaqa$lit$
on conflict (subject_id, level) do update set description = excluded.description, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Algorithms$lit$, $lit$algorithms$lit$, null, 1 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.1$lit$, $lit$Representing algorithms$lit$, $lit$3.1$lit$, 1),
      ($lit$3.1.2$lit$, $lit$Efficiency of algorithms$lit$, $lit$3.1$lit$, 2),
      ($lit$3.1.3$lit$, $lit$Searching algorithms$lit$, $lit$3.1$lit$, 3),
      ($lit$3.1.4$lit$, $lit$Sorting algorithms$lit$, $lit$3.1$lit$, 4)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Programming$lit$, $lit$programming$lit$, null, 2 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.1$lit$, $lit$Data types$lit$, $lit$3.2$lit$, 1),
      ($lit$3.2.2$lit$, $lit$Programming concepts$lit$, $lit$3.2$lit$, 2),
      ($lit$3.2.3$lit$, $lit$Arithmetic operations in a programming language$lit$, $lit$3.2$lit$, 3),
      ($lit$3.2.4$lit$, $lit$Relational operations in a programming language$lit$, $lit$3.2$lit$, 4),
      ($lit$3.2.5$lit$, $lit$Boolean operations in a programming language$lit$, $lit$3.2$lit$, 5),
      ($lit$3.2.6$lit$, $lit$Data structures$lit$, $lit$3.2$lit$, 6),
      ($lit$3.2.7$lit$, $lit$Input/output and file handling$lit$, $lit$3.2$lit$, 7),
      ($lit$3.2.8$lit$, $lit$String handling operations in a programming language$lit$, $lit$3.2$lit$, 8),
      ($lit$3.2.9$lit$, $lit$Random number generation in a programming language$lit$, $lit$3.2$lit$, 9),
      ($lit$3.2.10$lit$, $lit$Subroutines (procedures and functions)$lit$, $lit$3.2$lit$, 10),
      ($lit$3.2.11$lit$, $lit$Structured programming$lit$, $lit$3.2$lit$, 11),
      ($lit$3.2.12$lit$, $lit$Robust and secure programming$lit$, $lit$3.2$lit$, 12),
      ($lit$3.2.13$lit$, $lit$Classification of programming languages and translators$lit$, $lit$3.2$lit$, 13)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Data representation$lit$, $lit$data-representation$lit$, null, 3 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.1$lit$, $lit$Number bases$lit$, $lit$3.3$lit$, 1),
      ($lit$3.3.2$lit$, $lit$Converting between number bases$lit$, $lit$3.3$lit$, 2),
      ($lit$3.3.3$lit$, $lit$Units of information$lit$, $lit$3.3$lit$, 3),
      ($lit$3.3.4$lit$, $lit$Binary arithmetic$lit$, $lit$3.3$lit$, 4),
      ($lit$3.3.5$lit$, $lit$Character encoding$lit$, $lit$3.3$lit$, 5),
      ($lit$3.3.6$lit$, $lit$Representing images$lit$, $lit$3.3$lit$, 6),
      ($lit$3.3.7$lit$, $lit$Representing sound$lit$, $lit$3.3$lit$, 7),
      ($lit$3.3.8$lit$, $lit$Data compression$lit$, $lit$3.3$lit$, 8)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Computer systems$lit$, $lit$computer-systems$lit$, null, 4 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.1$lit$, $lit$Hardware and software$lit$, $lit$3.4$lit$, 1),
      ($lit$3.4.2$lit$, $lit$Boolean logic$lit$, $lit$3.4$lit$, 2),
      ($lit$3.4.3$lit$, $lit$Software classification$lit$, $lit$3.4$lit$, 3),
      ($lit$3.4.4$lit$, $lit$Systems architecture$lit$, $lit$3.4$lit$, 4)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
)
insert into public.topics (subject_level_id, name, slug, description, sort_order)
select l.id, $lit$Computer networks$lit$, $lit$computer-networks$lit$, null, 5 from l
on conflict (subject_level_id, slug) do update
  set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Cyber security$lit$, $lit$cyber-security$lit$, null, 6 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.6.1$lit$, $lit$Cyber security threats$lit$, $lit$3.6$lit$, 1),
      ($lit$3.6.2$lit$, $lit$Methods to detect and prevent cyber security threats$lit$, $lit$3.6$lit$, 2)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Relational databases and structured query language (SQL)$lit$, $lit$relational-databases-and-structured-query-language-sql$lit$, null, 7 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.7.1$lit$, $lit$Relational databases$lit$, $lit$3.7$lit$, 1),
      ($lit$3.7.2$lit$, $lit$Database design$lit$, $lit$3.7$lit$, 2),
      ($lit$3.7.3$lit$, $lit$Structured Query Language (SQL)$lit$, $lit$3.7$lit$, 3)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$computer-science-oxfordaqa$lit$ and sl.level = $lit$IGCSE$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$Web page design$lit$, $lit$web-page-design$lit$, null, 8 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9210$lit$, $lit$IGCSE$lit$, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2025/02/oxfordaqa-gcse-computer-science-specification.pdf$lit$, $lit$2019 onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.8.1$lit$, $lit$Key concepts$lit$, $lit$3.8$lit$, 1),
      ($lit$3.8.2$lit$, $lit$Hypertext Markup Language (HTML)$lit$, $lit$3.8$lit$, 2)
) as v(code, title, area, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();
