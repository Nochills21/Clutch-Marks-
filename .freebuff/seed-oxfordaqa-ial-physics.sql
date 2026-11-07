-- OxfordAQA International A-level Physics (9610) — specification
--
-- Physics IAL topics written this session cover AS (Units 4.1-4.4) and A2
-- (Units 5.1-5.4). Syllabus statements are seeded from the physics IAL
-- specification; the notes land separately into public.study_materials.
--
-- AS = Units 4.1-4.4; A2 = Units 5.1-5.4.

insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values ($lit$Physics (OxfordAQA International A-Level)$lit$, $lit$physics-ial$lit$,
        $lit$OxfordAQA International A-level Physics (9610): motion, forces and energy, electricity, materials and medical physics, waves and quantum phenomena, further mechanics, fields, and nuclear and particle physics.$lit$,
        'BookOpen', 'primary', 30, false)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  updated_at = now();

-- AS level (Units 4.1-4.4)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$AS$lit$, $lit$OxfordAQA International AS Physics (9610)$lit$, 1, false
from public.subjects s where s.slug = $lit$physics-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

-- A2 level (Units 5.1-5.4)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$A2$lit$, $lit$OxfordAQA International A2 Physics (9610)$lit$, 2, false
from public.subjects s where s.slug = $lit$physics-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

-- AS Unit 4.1: Motion, forces and energy
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Kinematics$lit$, $lit$4-1-1$lit$, null, 1 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.1.1.1$lit$, $lit$Kinematics$lit$, $lit$4.1.1$lit$, $lit$AS$lit$, 1),
       ($lit$4.1.1.2$lit$, $lit$Ladder on a wall$lit$, $lit$4.1.1$lit$, $lit$AS$lit$, 2),
       ($lit$4.1.1.3$lit$, $lit$Falling objects$lit$, $lit$4.1.1$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Work, energy and power$lit$, $lit$4-1-2$lit$, null, 2 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.1.2.1$lit$, $lit$Work, energy and power$lit$, $lit$4.1.2$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Materials$lit$, $lit$4-1-3$lit$, null, 3 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.1.3.1$lit$, $lit$Elasticity$lit$, $lit$4.1.3$lit$, $lit$AS$lit$, 1),
       ($lit$4.1.3.2$lit$, $lit$Deformation of solids$lit$, $lit$4.1.3$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Medical physics — X-rays and imaging$lit$, $lit$4-1-4$lit$, null, 4 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.1.4.1$lit$, $lit$X-ray production$lit$, $lit$4.1.4$lit$, $lit$AS$lit$, 1),
       ($lit$4.1.4.2$lit$, $lit$X-ray imaging$lit$, $lit$4.1.4$lit$, $lit$AS$lit$, 2),
       ($lit$4.1.4.3$lit$, $lit$Medical imaging using ionising radiation$lit$, $lit$4.1.4$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- AS Unit 4.2: Electricity
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Electric circuits$lit$, $lit$4-2-1$lit$, null, 5 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.2.1.1$lit$, $lit$Electric current and charge$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 1),
       ($lit$4.2.1.2$lit$, $lit$Resistance and resistivity$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 2),
       ($lit$4.2.1.3$lit$, $lit$E.M.F. and p.d.$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 3),
       ($lit$4.2.1.4$lit$, $lit$Electrical power$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 4),
       ($lit$4.2.1.5$lit$, $lit$Internal resistance$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 5),
       ($lit$4.2.1.6$lit$, $lit$Kirchhoff's laws$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 6),
       ($lit$4.2.1.7$lit$, $lit$Potential dividers$lit$, $lit$4.2.1$lit$, $lit$AS$lit$, 7)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Practical electric circuits$lit$, $lit$4-2-2$lit$, null, 6 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.2.2.1$lit$, $lit$Comparing p.d. and e.m.f.$lit$, $lit$4.2.2$lit$, $lit$AS$lit$, 1),
       ($lit$4.2.2.2$lit$, $lit$Resistivity$lit$, $lit$4.2.2$lit$, $lit$AS$lit$, 2),
       ($lit$4.2.2.3$lit$, $lit$Quick practical idea: I-V characteristics$lit$, $lit$4.2.2$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- AS Unit 4.3: Materials and medical physics
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Materials$lit$, $lit$4-3-1$lit$, null, 7 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.3.1.1$lit$, $lit$Elastic and plastic deformation$lit$, $lit$4.3.1$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Medical physics — X-rays, ultrasound and imaging$lit$, $lit$4-3-2$lit$, null, 8 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.3.2.1$lit$, $lit$Ultrasound$lit$, $lit$4.3.2$lit$, $lit$AS$lit$, 1),
       ($lit$4.3.2.2$lit$, $lit$Medical imaging using non-ionising radiation$lit$, $lit$4.3.2$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- AS Unit 4.4: Waves and quantum phenomena
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Waves$lit$, $lit$4-4-1$lit$, null, 9 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.4.1.1$lit$, $lit$Waves$lit$, $lit$4.4.1$lit$, $lit$AS$lit$, 1),
       ($lit$4.4.1.2$lit$, $lit$Refraction$lit$, $lit$4.4.1$lit$, $lit$AS$lit$, 2),
       ($lit$4.4.1.3$lit$, $lit$Total internal reflection$lit$, $lit$4.4.1$lit$, $lit$AS$lit$, 3),
       ($lit$4.4.1.4$lit$, $lit$Double-slit interference$lit$, $lit$4.4.1$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Physics (OxfordAQA International A-level): Quantum phenomena$lit$, $lit$4-4-2$lit$, null, 10 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$4.4.2.1$lit$, $lit$The photoelectric effect$lit$, $lit$4.4.2$lit$, $lit$AS$lit$, 1),
       ($lit$4.4.2.2$lit$, $lit$Photon momentum$lit$, $lit$4.4.2$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- A2 Unit 5.1: Further mechanics
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Motion in a circle$lit$, $lit$5-1-1$lit$, null, 11 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.1.1.1$lit$, $lit$Motion in a circle$lit$, $lit$5.1.1$lit$, $lit$A2$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Simple harmonic motion$lit$, $lit$5-1-2$lit$, null, 12 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.1.2.1$lit$, $lit$Simple harmonic motion$lit$, $lit$5.1.2$lit$, $lit$A2$lit$, 1),
       ($lit$5.1.2.2$lit$, $lit$Energy in SHM$lit$, $lit$5.1.2$lit$, $lit$A2$lit$, 2),
       ($lit$5.1.2.3$lit$, $lit$Damping$lit$, $lit$5.1.2$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- A2 Unit 5.2: Electric and magnetic fields
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Electric fields$lit$, $lit$5-2-1$lit$, null, 13 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.2.1.1$lit$, $lit$Electric fields$lit$, $lit$5.2.1$lit$, $lit$A2$lit$, 1),
       ($lit$5.2.1.2$lit$, $lit$Electric potential$lit$, $lit$5.2.1$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Magnetic fields$lit$, $lit$5-2-2$lit$, null, 14 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.2.2.1$lit$, $lit$Magnetic fields$lit$, $lit$5.2.2$lit$, $lit$A2$lit$, 1),
       ($lit$5.2.2.2$lit$, $lit$Electromagnetic induction$lit$, $lit$5.2.2$lit$, $lit$A2$lit$, 2),
       ($lit$5.2.2.3$lit$, $lit$Alternating currents$lit$, $lit$5.2.2$lit$, $lit$A2$lit$, 3),
       ($lit$5.2.2.4$lit$, $lit$Operational amplifiers$lit$, $lit$5.2.2$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- A2 Unit 5.3: Nuclear and particle physics
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Nuclear physics$lit$, $lit$5-3-1$lit$, null, 15 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.3.1.1$lit$, $lit$Nucleon number, proton number and isotopes$lit$, $lit$5.3.1$lit$, $lit$A2$lit$, 1),
       ($lit$5.3.1.2$lit$, $lit$Specific charge$lit$, $lit$5.3.1$lit$, $lit$A2$lit$, 2),
       ($lit$5.3.1.3$lit$, $lit$Stable and unstable nuclei$lit$, $lit$5.3.1$lit$, $lit$A2$lit$, 3),
       ($lit$5.3.1.4$lit$, $lit$Photons$lit$, $lit$5.3.1$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Particle physics$lit$, $lit$5-3-2$lit$, null, 16 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.3.2.1$lit$, $lit$Particles and antiparticles$lit$, $lit$5.3.2$lit$, $lit$A2$lit$, 1),
       ($lit$5.3.2.2$lit$, $lit$Quarks and leptons$lit$, $lit$5.3.2$lit$, $lit$A2$lit$, 2),
       ($lit$5.3.2.3$lit$, $lit$Hadrons$lit$, $lit$5.3.2$lit$, $lit$A2$lit$, 3),
       ($lit$5.3.2.4$lit$, $lit$Conservation laws$lit$, $lit$5.3.2$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

-- A2 Unit 5.4: Nuclear energy
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Physics (OxfordAQA International A-level): Nuclear energy$lit$, $lit$5-4-1$lit$, null, 17 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-physics-specification.pdf$lit$,
       $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
       ($lit$5.4.1.1$lit$, $lit$Nuclear binding energy$lit$, $lit$5.4.1$lit$, $lit$A2$lit$, 1),
       ($lit$5.4.1.2$lit$, $lit$Nuclear fission$lit$, $lit$5.4.1$lit$, $lit$A2$lit$, 2),
       ($lit$5.4.1.3$lit$, $lit$Nuclear fusion$lit$, $lit$5.4.1$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();
