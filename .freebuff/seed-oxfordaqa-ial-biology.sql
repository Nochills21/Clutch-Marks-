-- OxfordAQA International A-level Biology (9610) — specification v4.2

-- https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf

-- 4 units · 40 topics (3.N.M sub-sections) · 93 syllabus_statements (3.N.M.P items). Inactive until notes land.

-- AS = units 3.1 & 3.2; A2 = units 3.3 & 3.4.

insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values ($lit$Biology (OxfordAQA International A-Level)$lit$, $lit$biology-ial$lit$, $lit$OxfordAQA International A-level Biology (9610): cell biology, genetics, evolution, disease, transport, control systems and biotechnology.$lit$, 'BookOpen', 'primary', 26, false)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  updated_at = now();

-- AS level (Units 1 & 2)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$AS$lit$, $lit$OxfordAQA International AS Biology (9610)$lit$, 1, false
from public.subjects s where s.slug = $lit$biology-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

-- A2 level (Units 3 & 4)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, $lit$A2$lit$, $lit$OxfordAQA International A2 Biology (9610)$lit$, 2, false
from public.subjects s where s.slug = $lit$biology-ial$lit$
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): BIOLOGICAL MOLECULES$lit$, $lit$3-1-1$lit$, null, 1 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.1.1$lit$, $lit$Monomers and polymers$lit$, $lit$3.1.1$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.1.2$lit$, $lit$Carbohydrates$lit$, $lit$3.1.1$lit$, $lit$AS$lit$, 2),
      ($lit$3.1.1.3$lit$, $lit$Lipids$lit$, $lit$3.1.1$lit$, $lit$AS$lit$, 3),
      ($lit$3.1.1.4$lit$, $lit$Proteins$lit$, $lit$3.1.1$lit$, $lit$AS$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): CELLS AND CELL STRUCTURE$lit$, $lit$3-1-2$lit$, null, 2 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.2.1$lit$, $lit$The structure of eukaryotic cells$lit$, $lit$3.1.2$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.2.2$lit$, $lit$The structure of prokaryotic cells$lit$, $lit$3.1.2$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): BIOCHEMICAL REACTIONS IN CELLS ARE CONTROLLED BY$lit$, $lit$3-1-3$lit$, null, 3 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.3.1$lit$, $lit$Enzymes and enzyme action$lit$, $lit$3.1.3$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.3.2$lit$, $lit$The properties of enzymes$lit$, $lit$3.1.3$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): TRANSPORT INTO AND OUT OF CELLS$lit$, $lit$3-1-4$lit$, null, 4 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.4.1$lit$, $lit$Plasma membranes$lit$, $lit$3.1.4$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.4.2$lit$, $lit$Diffusion$lit$, $lit$3.1.4$lit$, $lit$AS$lit$, 2),
      ($lit$3.1.4.3$lit$, $lit$Active transport$lit$, $lit$3.1.4$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): GAS EXCHANGE AND THE TRANSPORT OF OXYGEN IN LIVING$lit$, $lit$3-1-5$lit$, null, 5 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.5.1$lit$, $lit$Surface area to volume relationship$lit$, $lit$3.1.5$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.5.2$lit$, $lit$Gas exchange systems$lit$, $lit$3.1.5$lit$, $lit$AS$lit$, 2),
      ($lit$3.1.5.3$lit$, $lit$Haemoglobin and the transport of oxygen$lit$, $lit$3.1.5$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
)
insert into public.topics (subject_level_id, name, slug, description, sort_order)
select l.id, $lit$AS Biology (OxfordAQA International A-level): LIVING ORGANISMS VARY$lit$, $lit$3-1-6$lit$, $lit$Intraspecific variation is variation between members of a species. Interspecific variation is variation between In investigations of intraspecific variation, the need for random sampling and the importance of chance in contributing to the difference between samples. The importance of appropriate sample size in ensuring that data are representative. The concept of normal distribution about a mean. Understanding of mean and standard deviation as measures of variation within a sample. Students will not be required to calculate standard deviation in questions on Similarities and differences betwee$lit$, 6 from l
on conflict (subject_level_id, slug) do update
  set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): DNA, GENES AND CHROMOSOMES$lit$, $lit$3-1-7$lit$, null, 7 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.7.1$lit$, $lit$The structure of nucleic acids$lit$, $lit$3.1.7$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.7.2$lit$, $lit$DNA, genes and chromosomes$lit$, $lit$3.1.7$lit$, $lit$AS$lit$, 2),
      ($lit$3.1.7.3$lit$, $lit$DNA replication$lit$, $lit$3.1.7$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): PROTEIN SYNTHESIS$lit$, $lit$3-1-8$lit$, null, 8 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.8.1$lit$, $lit$The genetic code$lit$, $lit$3.1.8$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.8.2$lit$, $lit$Polypeptide synthesis$lit$, $lit$3.1.8$lit$, $lit$AS$lit$, 2),
      ($lit$3.1.8.3$lit$, $lit$Protein folding$lit$, $lit$3.1.8$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): GENETIC DIVERSITY MAY ARISE BY MEIOSIS$lit$, $lit$3-1-9$lit$, null, 9 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.9.1$lit$, $lit$Meiosis$lit$, $lit$3.1.9$lit$, $lit$AS$lit$, 1)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): SPECIES AND TAXONOMY$lit$, $lit$3-1-10$lit$, null, 10 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.10.1$lit$, $lit$The concept of a species$lit$, $lit$3.1.10$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.10.2$lit$, $lit$Biological classification$lit$, $lit$3.1.10$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): BIODIVERSITY WITHIN A COMMUNITY$lit$, $lit$3-1-11$lit$, null, 11 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.1.11.1$lit$, $lit$Genetic diversity$lit$, $lit$3.1.11$lit$, $lit$AS$lit$, 1),
      ($lit$3.1.11.2$lit$, $lit$Species diversity$lit$, $lit$3.1.11$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): E CAUSES OF DISEASE: PATHOGENS, LIFESTYLE AND GENES$lit$, $lit$3-2-1$lit$, null, 12 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.1.1$lit$, $lit$Pathogens$lit$, $lit$3.2.1$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.1.2$lit$, $lit$Lifestyle, coronary heart disease and cancer$lit$, $lit$3.2.1$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): DIGESTION AND ABSORPTION$lit$, $lit$3-2-2$lit$, null, 13 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.2.1$lit$, $lit$The human digestive system$lit$, $lit$3.2.2$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.2.2$lit$, $lit$Digestion$lit$, $lit$3.2.2$lit$, $lit$AS$lit$, 2),
      ($lit$3.2.2.3$lit$, $lit$Absorption$lit$, $lit$3.2.2$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): CHOLERA$lit$, $lit$3-2-3$lit$, null, 14 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.3.1$lit$, $lit$Cholera and its symptoms$lit$, $lit$3.2.3$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.3.2$lit$, $lit$Oral rehydration$lit$, $lit$3.2.3$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): HIV AS AN EXAMPLE OF A HUMAN DISEASE CAUSED BY A$lit$, $lit$3-2-4$lit$, null, 15 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.4.1$lit$, $lit$The structure of HIV$lit$, $lit$3.2.4$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.4.2$lit$, $lit$The replication cycle of HIV$lit$, $lit$3.2.4$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): THE DEFENSIVE FUNCTIONS OF MAMMALIAN BLOOD$lit$, $lit$3-2-5$lit$, null, 16 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.5.1$lit$, $lit$The principles of immunology$lit$, $lit$3.2.5$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.5.2$lit$, $lit$The response of B cells to a foreign antigen$lit$, $lit$3.2.5$lit$, $lit$AS$lit$, 2),
      ($lit$3.2.5.3$lit$, $lit$Vaccination$lit$, $lit$3.2.5$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): THE CIRCULATION OF BLOOD AND THE STRUCTURE OF THE$lit$, $lit$3-2-6$lit$, null, 17 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.6.1$lit$, $lit$The mammalian blood system$lit$, $lit$3.2.6$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.6.2$lit$, $lit$Heart structure and function$lit$, $lit$3.2.6$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): HEART DISEASE MAY BE ASSOCIATED WITH SPECIFIC RISK$lit$, $lit$3-2-7$lit$, null, 18 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.7.1$lit$, $lit$The biological basis of heart disease$lit$, $lit$3.2.7$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.7.2$lit$, $lit$Risk factors associated with coronary heart disease$lit$, $lit$3.2.7$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): MASS TRANSPORT SYSTEMS IN PLANTS$lit$, $lit$3-2-8$lit$, null, 19 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.8.1$lit$, $lit$Xylem and the passage of water and mineral ions through a plant$lit$, $lit$3.2.8$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.8.2$lit$, $lit$Phloem and the passage of organic substances through a plant$lit$, $lit$3.2.8$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): THE ROLE OF APHIDS IN SPREADING PLANT VIRUSES$lit$, $lit$3-2-9$lit$, null, 20 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.9.1$lit$, $lit$Plant virus diseases$lit$, $lit$3.2.9$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.9.2$lit$, $lit$Aphids as feeders on phloem sap$lit$, $lit$3.2.9$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): CELLS DIVIDE BY BINARY FISSION AND MITOSIS$lit$, $lit$3-2-10$lit$, null, 21 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.10.1$lit$, $lit$The cell cycle$lit$, $lit$3.2.10$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.10.2$lit$, $lit$Mitosis$lit$, $lit$3.2.10$lit$, $lit$AS$lit$, 2),
      ($lit$3.2.10.3$lit$, $lit$Binary fission$lit$, $lit$3.2.10$lit$, $lit$AS$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$AS$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$AS Biology (OxfordAQA International A-level): MUTATION AND CANCER$lit$, $lit$3-2-11$lit$, null, 22 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.2.11.1$lit$, $lit$Gene mutations$lit$, $lit$3.2.11$lit$, $lit$AS$lit$, 1),
      ($lit$3.2.11.2$lit$, $lit$Mutations and cancers$lit$, $lit$3.2.11$lit$, $lit$AS$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): THE EFFECT OF BIOTIC AND ABIOTIC FACTORS ON$lit$, $lit$3-3-1$lit$, null, 23 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.1.1$lit$, $lit$Populations, communities and ecosystems$lit$, $lit$3.3.1$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.1.2$lit$, $lit$Variation in population size$lit$, $lit$3.3.1$lit$, $lit$A2$lit$, 2),
      ($lit$3.3.1.3$lit$, $lit$Ecological succession$lit$, $lit$3.3.1$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): PHOTOSYNTHESIS$lit$, $lit$3-3-2$lit$, $lit$Life depends on the continuous transfer of energy. Photosynthesis is the main route by which energy enters$lit$, 24 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.2.1$lit$, $lit$The light-dependent reaction$lit$, $lit$3.3.2$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.2.2$lit$, $lit$The light-independent reaction$lit$, $lit$3.3.2$lit$, $lit$A2$lit$, 2),
      ($lit$3.3.2.3$lit$, $lit$Limiting factors$lit$, $lit$3.3.2$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): RESPIRATION$lit$, $lit$3-3-3$lit$, null, 25 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.3.1$lit$, $lit$Glycolysis$lit$, $lit$3.3.3$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.3.2$lit$, $lit$Anaerobic respiration$lit$, $lit$3.3.3$lit$, $lit$A2$lit$, 2),
      ($lit$3.3.3.3$lit$, $lit$Aerobic respiration$lit$, $lit$3.3.3$lit$, $lit$A2$lit$, 3),
      ($lit$3.3.3.4$lit$, $lit$Respiratory substrates$lit$, $lit$3.3.3$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): ENERGY TRANSFER THROUGH ECOSYSTEMS$lit$, $lit$3-3-4$lit$, null, 26 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.4.1$lit$, $lit$Energy transfer$lit$, $lit$3.3.4$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.4.2$lit$, $lit$Energy and human food production$lit$, $lit$3.3.4$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): NUTRIENT CYCLES$lit$, $lit$3-3-5$lit$, null, 27 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.5.1$lit$, $lit$Principles of nutrient cycling$lit$, $lit$3.3.5$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.5.2$lit$, $lit$The carbon cycle$lit$, $lit$3.3.5$lit$, $lit$A2$lit$, 2),
      ($lit$3.3.5.3$lit$, $lit$The nitrogen cycle$lit$, $lit$3.3.5$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): INHERITANCE$lit$, $lit$3-3-6$lit$, null, 28 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.6.1$lit$, $lit$Principles$lit$, $lit$3.3.6$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.6.2$lit$, $lit$Patterns of inheritance$lit$, $lit$3.3.6$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): ALLELE FREQUENCIES IN POPULATIONS$lit$, $lit$3-3-7$lit$, null, 29 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.7.1$lit$, $lit$Principles and applications$lit$, $lit$3.3.7$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.7.2$lit$, $lit$The Hardy-Weinberg principle and the Hardy-Weinberg equation$lit$, $lit$3.3.7$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): EVOLUTION MAY LEAD TO SPECIATION$lit$, $lit$3-3-8$lit$, null, 30 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.3.8.1$lit$, $lit$The theory of evolution$lit$, $lit$3.3.8$lit$, $lit$A2$lit$, 1),
      ($lit$3.3.8.2$lit$, $lit$Selection and speciation$lit$, $lit$3.3.8$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
)
insert into public.topics (subject_level_id, name, slug, description, sort_order)
select l.id, $lit$A2 Biology (OxfordAQA International A-level): CONTROL SYSTEMS INVOLVE STIMULUS AND RESPONSE$lit$, $lit$3-4-1$lit$, $lit$A simple reflex arc involving three neurones. The importance of simple reflexes in avoiding damage to the body. Taxes and kineses as simple responses that can maintain an organism in a favourable environment, increasing its chance of survival.$lit$, 31 from l
on conflict (subject_level_id, slug) do update
  set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): RECEPTORS$lit$, $lit$3-4-2$lit$, null, 32 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.2.1$lit$, $lit$The Pacinian corpuscle$lit$, $lit$3.4.2$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.2.2$lit$, $lit$The human retina$lit$, $lit$3.4.2$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): NERVE IMPULSES AND SYNAPTIC TRANSMISSION$lit$, $lit$3-4-3$lit$, null, 33 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.3.1$lit$, $lit$Nerve impulses$lit$, $lit$3.4.3$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.3.2$lit$, $lit$Synaptic transmission$lit$, $lit$3.4.3$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): SKELETAL MUSCLES AS EFFECTORS$lit$, $lit$3-4-4$lit$, null, 34 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.4.1$lit$, $lit$The sliding filament theory of muscle contraction$lit$, $lit$3.4.4$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.4.2$lit$, $lit$Muscles as effectors$lit$, $lit$3.4.4$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): CONTROL SYSTEMS IN PLANTS$lit$, $lit$3-4-5$lit$, null, 35 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.5.1$lit$, $lit$Principles$lit$, $lit$3.4.5$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.5.2$lit$, $lit$Auxins and tropisms$lit$, $lit$3.4.5$lit$, $lit$A2$lit$, 2),
      ($lit$3.4.5.3$lit$, $lit$Ethene and abscisic acid (ABA)$lit$, $lit$3.4.5$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): HOMEOSTASIS AND NEGATIVE FEEDBACK$lit$, $lit$3-4-6$lit$, null, 36 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.6.1$lit$, $lit$The principles of homeostasis$lit$, $lit$3.4.6$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.6.2$lit$, $lit$Feedback$lit$, $lit$3.4.6$lit$, $lit$A2$lit$, 2)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): HORMONES AND THE CONTROL OF BLOOD GLUCOSE$lit$, $lit$3-4-7$lit$, null, 37 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.7.1$lit$, $lit$Glucose concentration and its control$lit$, $lit$3.4.7$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.7.2$lit$, $lit$The role of insulin$lit$, $lit$3.4.7$lit$, $lit$A2$lit$, 2),
      ($lit$3.4.7.3$lit$, $lit$The role of glucagon$lit$, $lit$3.4.7$lit$, $lit$A2$lit$, 3),
      ($lit$3.4.7.4$lit$, $lit$The role of adrenaline$lit$, $lit$3.4.7$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
)
insert into public.topics (subject_level_id, name, slug, description, sort_order)
select l.id, $lit$A2 Biology (OxfordAQA International A-level): CONTROL OF HEART RATE$lit$, $lit$3-4-8$lit$, $lit$Myogenic stimulation of the heart and transmission of a subsequent wave of electrical activity. Roles of sinoatrial node (SAN), atrioventricular node (AVN) and Purkinje tissue in the bundle of His. The roles of chemoreceptors and pressure receptors, the autonomic nervous system and effectors in controlling heart rate.$lit$, 38 from l
on conflict (subject_level_id, slug) do update
  set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): REGULATION OF TRANSCRIPTION AND TRANSLATION$lit$, $lit$3-4-9$lit$, null, 39 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.9.1$lit$, $lit$Epigenetic control of gene expression$lit$, $lit$3.4.9$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.9.2$lit$, $lit$RNA interference$lit$, $lit$3.4.9$lit$, $lit$A2$lit$, 2),
      ($lit$3.4.9.3$lit$, $lit$Most of a cell's DNA is not translated$lit$, $lit$3.4.9$lit$, $lit$A2$lit$, 3)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();

with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$biology-ial$lit$ and sl.level = $lit$A2$lit$
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, $lit$A2 Biology (OxfordAQA International A-level): RECOMBINANT DNA TECHNOLOGY$lit$, $lit$3-4-10$lit$, null, 40 from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select $lit$OxfordAQA$lit$, $lit$9610$lit$, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       $lit$https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf$lit$, $lit$2017 (AS) / 2018 (A-level) onwards$lit$, v.sort_order
from l, t, (values
      ($lit$3.4.10.1$lit$, $lit$Principles$lit$, $lit$3.4.10$lit$, $lit$A2$lit$, 1),
      ($lit$3.4.10.2$lit$, $lit$Production of fragments of DNA$lit$, $lit$3.4.10$lit$, $lit$A2$lit$, 2),
      ($lit$3.4.10.3$lit$, $lit$In vitro amplification of DNA fragments$lit$, $lit$3.4.10$lit$, $lit$A2$lit$, 3),
      ($lit$3.4.10.4$lit$, $lit$In vivo amplification of DNA fragments$lit$, $lit$3.4.10$lit$, $lit$A2$lit$, 4)
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();
