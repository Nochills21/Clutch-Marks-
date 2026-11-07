-- OxfordAQA International A-level Mathematics (9660) — specification
--
-- Sources:
--   - OxfordAQA syllabus summary (oxfordaqa.com/qualification/international-as-and-a-level-mathematics-9660/)
--   - StemUp topic list (stemup.co.uk/pages/oxfordaqa-international-a-level-maths)
--   - OxfordAQA specification PDF (oxfordaqa-a-level-mathematics-specification.pdf)
--
-- AS = Unit P1 (Pure Maths) + Unit PSM1 (Pure, Statistics and Mechanics)
-- A2 = Unit P2 (Pure Maths) + Unit S2 (Statistics) OR Unit M2 (Mechanics)
--
-- Note: the OxforAQA IAL Mathematics (9660) syllabus only lists topics by unit,
-- the A-level page lists the following topics for Pure Maths (A-level only):
--   Algebra and Functions, Sequences and Series, Coordinate Geometry in the (x,y) plane,
--   Trigonometry, Exponentials and Logarithms, Differentiation, Integration,
--   Differential Equations, Numerical Methods, Vectors

insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values ($lit$Mathematics (OxfordAQA International A-Level)$lit$, $lit$mathematics-ial$lit$,
        $lit$OxfordAQA International A-level Mathematics (9660): pure mathematics plus statistics and mechanics, taken as four units — P1 and PSM1 at AS, P2 plus S2 or M2 at A2.$lit$,
        'BookOpen', 'primary', 30, false)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  updated_at = now();

insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$AS$lit$, $lit$OxfordAQA International AS Mathematics (9660)$lit$, 1, false
from public.subjects s where s.slug = $lit$mathematics-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$A2$lit$, $lit$OxfordAQA International A2 Mathematics (9660)$lit$, 2, false
from public.subjects s where s.slug = $lit$mathematics-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

-- ===== AS Unit P1 (Pure Maths) =====
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Algebra and Expressions$lit$, $lit$3-1-1$lit$, null, 1 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.1.1$lit$, $lit$Indices and surds$lit$, $lit$P1.1$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.1.2$lit$, $lit$Expanding and factorising algebraic expressions$lit$, $lit$P1.1$lit$, $lit$AS$lit$, 2),
       ($lit$3.1.1.3$lit$, $lit$Quadratics and completing the square$lit$, $lit$P1.1$lit$, $lit$AS$lit$, 3),
       ($lit$3.1.1.4$lit$, $lit$Polynomial division and the factor theorem, including the remainder theorem$lit$, $lit$P1.1$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Equations and Inequalities$lit$, $lit$3-1-2$lit$, null, 2 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.2.1$lit$, $lit$Quadratic equations and the discriminant$lit$, $lit$P1.2$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.2.2$lit$, $lit$Simultaneous equations$lit$, $lit$P1.2$lit$, $lit$AS$lit$, 2),
       ($lit$3.1.2.3$lit$, $lit$Polynomial equations$lit$, $lit$P1.2$lit$, $lit$AS$lit$, 3),
       ($lit$3.1.2.4$lit$, $lit$Linear and quadratic inequalities$lit$, $lit$P1.2$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Functions and Graphs$lit$, $lit$3-1-3$lit$, null, 3 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.3.1$lit$, $lit$Transformations of graphs$lit$, $lit$P1.3$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.3.2$lit$, $lit$Polynomial graphs$lit$, $lit$P1.3$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Coordinate Geometry$lit$, $lit$3-1-4$lit$, null, 4 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.4.1$lit$, $lit$Straight-line graphs and gradients$lit$, $lit$P1.4$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.4.2$lit$, $lit$Parallel and perpendicular lines$lit$, $lit$P1.4$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Differentiation$lit$, $lit$3-1-5$lit$, null, 5 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.5.1$lit$, $lit$Basic differentiation$lit$, $lit$P1.5$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.5.2$lit$, $lit$Tangents and normals$lit$, $lit$P1.5$lit$, $lit$AS$lit$, 2),
       ($lit$3.1.5.3$lit$, $lit$Stationary points, optimisation and second derivatives$lit$, $lit$P1.5$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Integration$lit$, $lit$3-1-6$lit$, null, 6 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.6.1$lit$, $lit$Basic indefinite integration$lit$, $lit$P1.6$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.6.2$lit$, $lit$Definite integration$lit$, $lit$P1.6$lit$, $lit$AS$lit$, 2),
       ($lit$3.1.6.3$lit$, $lit$Areas under curves$lit$, $lit$P1.6$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Numerical Methods$lit$, $lit$3-1-7$lit$, null, 7 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.7.1$lit$, $lit$The trapezium rule$lit$, $lit$P1.7$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): P1 Pure Maths — Sequences, Series and Binomial Expansion$lit$, $lit$3-1-8$lit$, null, 8 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.1.8.1$lit$, $lit$Arithmetic sequences and series$lit$, $lit$P1.8$lit$, $lit$AS$lit$, 1),
       ($lit$3.1.8.2$lit$, $lit$Geometric sequences and series, including sum to infinity$lit$, $lit$P1.8$lit$, $lit$AS$lit$, 2),
       ($lit$3.1.8.3$lit$, $lit$Recurrence relations$lit$, $lit$P1.8$lit$, $lit$AS$lit$, 3),
       ($lit$3.1.8.4$lit$, $lit$Binomial expansion for a positive integer index$lit$, $lit$P1.8$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- ===== AS Unit PSM1 (Pure, Statistics and Mechanics) =====
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Coordinate Geometry of Circles$lit$, $lit$3-2-1$lit$, null, 9 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.1.1$lit$, $lit$Circle equations and properties$lit$, $lit$PSM1.1$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.1.2$lit$, $lit$Tangents and normals to circles$lit$, $lit$PSM1.1$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Trigonometry$lit$, $lit$3-2-2$lit$, null, 10 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.2.1$lit$, $lit$Sine and cosine rules, including the area formula$lit$, $lit$PSM1.2$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.2.2$lit$, $lit$Radian measure, arc length and sector area$lit$, $lit$PSM1.2$lit$, $lit$AS$lit$, 2),
       ($lit$3.2.2.3$lit$, $lit$Trigonometric graphs$lit$, $lit$PSM1.2$lit$, $lit$AS$lit$, 3),
       ($lit$3.2.2.4$lit$, $lit$Trigonometric identities$lit$, $lit$PSM1.2$lit$, $lit$AS$lit$, 4),
       ($lit$3.2.2.5$lit$, $lit$Trigonometric equations$lit$, $lit$PSM1.2$lit$, $lit$AS$lit$, 5)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Exponentials and Logarithms$lit$, $lit$3-2-3$lit$, null, 11 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.3.1$lit$, $lit$Exponential functions, y = a^x$lit$, $lit$PSM1.3$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.3.2$lit$, $lit$Laws of logarithms$lit$, $lit$PSM1.3$lit$, $lit$AS$lit$, 2),
       ($lit$3.2.3.3$lit$, $lit$Exponential equations$lit$, $lit$PSM1.3$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Probability$lit$, $lit$3-2-4$lit$, null, 12 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.4.1$lit$, $lit$Basic probability, including tree diagrams$lit$, $lit$PSM1.4$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.4.2$lit$, $lit$Independent and conditional probability$lit$, $lit$PSM1.4$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Probability Distributions$lit$, $lit$3-2-5$lit$, null, 13 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.5.1$lit$, $lit$Discrete random variables, expectation and variance$lit$, $lit$PSM1.5$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.5.2$lit$, $lit$Binomial distribution, including Bernoulli trials$lit$, $lit$PSM1.5$lit$, $lit$AS$lit$, 2),
       ($lit$3.2.5.3$lit$, $lit$Combinations of independent discrete random variables (sums and differences)$lit$, $lit$PSM1.5$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Mechanics Foundations$lit$, $lit$3-2-6$lit$, null, 14 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.6.1$lit$, $lit$Units and modelling$lit$, $lit$PSM1.6$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Kinematics$lit$, $lit$3-2-7$lit$, null, 15 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.7.1$lit$, $lit$Motion in a straight line with constant acceleration (suvat)$lit$, $lit$PSM1.7$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.7.2$lit$, $lit$Kinematics graphs$lit$, $lit$PSM1.7$lit$, $lit$AS$lit$, 2),
       ($lit$3.2.7.3$lit$, $lit$Vertical motion under gravity$lit$, $lit$PSM1.7$lit$, $lit$AS$lit$, 3),
       ($lit$3.2.7.4$lit$, $lit$Motion in a straight line with variable acceleration, including calculus$lit$, $lit$PSM1.7$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Forces and Newton's Laws$lit$, $lit$3-2-8$lit$, null, 16 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.8.1$lit$, $lit$Connected particles and pulleys$lit$, $lit$PSM1.8$lit$, $lit$AS$lit$, 1),
       ($lit$3.2.8.2$lit$, $lit$Friction, including dynamic friction, F = μR$lit$, $lit$PSM1.8$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Mathematics (OxfordAQA International A-level): PSM1 Pure, Statistics and Mechanics — Momentum and Impulse$lit$, $lit$3-2-9$lit$, null, 17 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.2.9.1$lit$, $lit$Conservation of momentum and collisions in a straight line, including impact with a fixed surface$lit$, $lit$PSM1.9$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- ===== A2 Unit P2 (Pure Maths) =====
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Functions and Graphs$lit$, $lit$3-3-1$lit$, null, 18 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.1.1$lit$, $lit$Function notation, domain and range$lit$, $lit$P2.1$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.1.2$lit$, $lit$Composite and inverse functions$lit$, $lit$P2.1$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.1.3$lit$, $lit$Transformations of graphs, including combined transformations$lit$, $lit$P2.1$lit$, $lit$A2$lit$, 3),
       ($lit$3.3.1.4$lit$, $lit$Modulus graphs$lit$, $lit$P2.1$lit$, $lit$A2$lit$, 4),
       ($lit$3.3.1.5$lit$, $lit$Reciprocal and rational graphs$lit$, $lit$P2.1$lit$, $lit$A2$lit$, 5)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Equations and Inequalities$lit$, $lit$3-3-2$lit$, null, 19 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.2.1$lit$, $lit$Modulus equations and inequalities$lit$, $lit$P2.2$lit$, $lit$A2$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Algebra and Expressions$lit$, $lit$3-3-3$lit$, null, 20 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.3.1$lit$, $lit$Algebraic fractions$lit$, $lit$P2.3$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.3.2$lit$, $lit$Polynomial division and the factor theorem$lit$, $lit$P2.3$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.3.3$lit$, $lit$Partial fractions$lit$, $lit$P2.3$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Sequences, Series and Binomial Expansion$lit$, $lit$3-3-4$lit$, null, 21 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.4.1$lit$, $lit$Binomial expansion for fractional and negative indices$lit$, $lit$P2.4$lit$, $lit$A2$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Coordinate Geometry (Parametric Equations)$lit$, $lit$3-3-5$lit$, null, 22 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.5.1$lit$, $lit$Parametric equations$lit$, $lit$P2.5$lit$, $lit$A2$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Trigonometry$lit$, $lit$3-3-6$lit$, null, 23 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.6.1$lit$, $lit$Reciprocal and inverse trigonometric functions$lit$, $lit$P2.6$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.6.2$lit$, $lit$Trigonometric identities$lit$, $lit$P2.6$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.6.3$lit$, $lit$Compound and double-angle formulae$lit$, $lit$P2.6$lit$, $lit$A2$lit$, 3),
       ($lit$3.3.6.4$lit$, $lit$R formula (a cos θ + b sin θ)$lit$, $lit$P2.6$lit$, $lit$A2$lit$, 4),
       ($lit$3.3.6.5$lit$, $lit$Trigonometric equations$lit$, $lit$P2.6$lit$, $lit$A2$lit$, 5)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Exponentials and Logarithms$lit$, $lit$3-3-7$lit$, null, 24 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.7.1$lit$, $lit$Exponential functions, including e^x and ln x$lit$, $lit$P2.7$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.7.2$lit$, $lit$Exponential growth and decay$lit$, $lit$P2.7$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Differentiation$lit$, $lit$3-3-8$lit$, null, 25 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.8.1$lit$, $lit$Product, quotient and chain rules$lit$, $lit$P2.8$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.8.2$lit$, $lit$Implicit differentiation$lit$, $lit$P2.8$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.8.3$lit$, $lit$Parametric differentiation$lit$, $lit$P2.8$lit$, $lit$A2$lit$, 3),
       ($lit$3.3.8.4$lit$, $lit$Differentiation of trigonometric, exponential and logarithmic functions$lit$, $lit$P2.8$lit$, $lit$A2$lit$, 4),
       ($lit$3.3.8.5$lit$, $lit$Tangents and normals$lit$, $lit$P2.8$lit$, $lit$A2$lit$, 5)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Integration and Differential Equations$lit$, $lit$3-3-9$lit$, null, 26 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.9.1$lit$, $lit$Integration of trigonometric, exponential and logarithmic functions$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.9.2$lit$, $lit$Integration by substitution$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.9.3$lit$, $lit$Integration by parts$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 3),
       ($lit$3.3.9.4$lit$, $lit$Integration using partial fractions$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 4),
       ($lit$3.3.9.5$lit$, $lit$Differential equations (separable)$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 5),
       ($lit$3.3.9.6$lit$, $lit$Volumes of revolution about the x- or y-axis$lit$, $lit$P2.9$lit$, $lit$A2$lit$, 6)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Numerical Methods$lit$, $lit$3-3-10$lit$, null, 27 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.10.1$lit$, $lit$Sign-change method$lit$, $lit$P2.10$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.10.2$lit$, $lit$Iteration, including staircase and cobweb diagrams and convergence/error$lit$, $lit$P2.10$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Numerical Integration$lit$, $lit$3-3-11$lit$, null, 28 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.11.1$lit$, $lit$Mid-ordinate rule$lit$, $lit$P2.11$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.11.2$lit$, $lit$Simpson's rule$lit$, $lit$P2.11$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): P2 Pure Maths — Vectors$lit$, $lit$3-3-12$lit$, null, 29 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.3.12.1$lit$, $lit$Two- and three-dimensional vectors, position vectors$lit$, $lit$P2.12$lit$, $lit$A2$lit$, 1),
       ($lit$3.3.12.2$lit$, $lit$Vector geometry, including vector equations of lines and skew lines$lit$, $lit$P2.12$lit$, $lit$A2$lit$, 2),
       ($lit$3.3.12.3$lit$, $lit$Scalar product and distance from a point to a line$lit$, $lit$P2.12$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- ===== A2 Option A: Unit S2 (Statistics) =====
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): S2 Statistics — Probability Distributions$lit$, $lit$3-4-1$lit$, null, 30 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.4.1.1$lit$, $lit$Poisson distribution$lit$, $lit$S2.1$lit$, $lit$A2$lit$, 1),
       ($lit$3.4.1.2$lit$, $lit$Continuous random variables$lit$, $lit$S2.1$lit$, $lit$A2$lit$, 2),
       ($lit$3.4.1.3$lit$, $lit$Exponential distribution$lit$, $lit$S2.1$lit$, $lit$A2$lit$, 3),
       ($lit$3.4.1.4$lit$, $lit$Normal distribution$lit$, $lit$S2.1$lit$, $lit$A2$lit$, 4),
       ($lit$3.4.1.5$lit$, $lit$Combinations of independent Poisson and normal random variables$lit$, $lit$S2.1$lit$, $lit$A2$lit$, 5)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): S2 Statistics — Statistical Estimation$lit$, $lit$3-4-2$lit$, null, 31 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.4.2.1$lit$, $lit$Sampling distributions$lit$, $lit$S2.2$lit$, $lit$A2$lit$, 1),
       ($lit$3.4.2.2$lit$, $lit$Estimators and bias, including the central limit theorem$lit$, $lit$S2.2$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): S2 Statistics — Hypothesis Testing$lit$, $lit$3-4-3$lit$, null, 32 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.4.3.1$lit$, $lit$Binomial hypothesis tests for proportions$lit$, $lit$S2.3$lit$, $lit$A2$lit$, 1),
       ($lit$3.4.3.2$lit$, $lit$Normal hypothesis tests (z and t)$lit$, $lit$S2.3$lit$, $lit$A2$lit$, 2),
       ($lit$3.4.3.3$lit$, $lit$Poisson hypothesis tests$lit$, $lit$S2.3$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): S2 Statistics — Further Hypothesis Testing$lit$, $lit$3-4-4$lit$, null, 33 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.4.4.1$lit$, $lit$Type I and type II errors$lit$, $lit$S2.4$lit$, $lit$A2$lit$, 1),
       ($lit$3.4.4.2$lit$, $lit$t-tests for means$lit$, $lit$S2.4$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- ===== A2 Option B: Unit M2 (Mechanics) =====
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): M2 Mechanics — Mechanics Foundations$lit$, $lit$3-5-1$lit$, null, 34 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.5.1.1$lit$, $lit$Scalars and vectors, units and modelling, including resolving$lit$, $lit$M2.1$lit$, $lit$A2$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): M2 Mechanics — Kinematics$lit$, $lit$3-5-2$lit$, null, 35 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.5.2.1$lit$, $lit$Variable acceleration, using calculus in one, two or three dimensions$lit$, $lit$M2.2$lit$, $lit$A2$lit$, 1),
       ($lit$3.5.2.2$lit$, $lit$Projectiles$lit$, $lit$M2.2$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): M2 Mechanics — Forces and Newton's Laws$lit$, $lit$3-5-3$lit$, null, 36 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.5.3.1$lit$, $lit$Inclined planes$lit$, $lit$M2.3$lit$, $lit$A2$lit$, 1),
       ($lit$3.5.3.2$lit$, $lit$Friction, including limiting friction and equilibrium$lit$, $lit$M2.3$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): M2 Mechanics — Moments and Rigid Bodies$lit$, $lit$3-5-4$lit$, null, 37 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.5.4.1$lit$, $lit$Moments and equilibrium$lit$, $lit$M2.4$lit$, $lit$A2$lit$, 1),
       ($lit$3.5.4.2$lit$, $lit$Centres of mass$lit$, $lit$M2.4$lit$, $lit$A2$lit$, 2),
       ($lit$3.5.4.3$lit$, $lit$Rods and ladders$lit$, $lit$M2.4$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$mathematics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Mathematics (OxfordAQA International A-level): M2 Mechanics — Work, Energy and Circular Motion$lit$, $lit$3-5-5$lit$, null, 38 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9660$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-mathematics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$3.5.5.1$lit$, $lit$Work, kinetic and potential energy, conservation of energy$lit$, $lit$M2.5$lit$, $lit$A2$lit$, 1),
       ($lit$3.5.5.2$lit$, $lit$Power$lit$, $lit$M2.5$lit$, $lit$A2$lit$, 2),
       ($lit$3.5.5.3$lit$, $lit$Uniform circular motion$lit$, $lit$M2.5$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();
