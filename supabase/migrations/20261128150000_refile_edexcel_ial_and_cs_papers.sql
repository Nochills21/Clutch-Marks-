-- The six Edexcel AS/A2 shelves, refilled from their own board's papers.
--
-- 354 rows were quarantined on 2026-11-28 (`Filed under a level of a board the
-- paper does not belong to`): `pmt-bulk-ingest.cjs` had declared the Edexcel IAL
-- Maths and Physics pages with the Cambridge subject slugs and Cambridge paper
-- numbers, so a Pearson WMA11 paper sat in `mathematics/AS` labelled
-- "Paper 1 (12)". The rows were right and the levels were wrong.
--
-- Each row names its own unit in its title (`Pure Mathematics P1 (WMA11/01)`,
-- `Unit 6 (WPH16/01)`), so the mapping is read out of the title, never guessed
-- from `paper_number` — which is the contaminated field ("Paper 4 (12)" is both
-- IAL Maths M1 and IAL Physics Unit 4).
--
-- Target topics are the levels' existing unit topics; `mathematics-edexcel/AS`
-- had no Mechanics 1 topic, because the 354 rows were the only M1 papers and they
-- were filed under the wrong board. It gets one here.
--
-- Measured before writing this: maths AS 120 rows (P1 30, P2 31, S1 29, M1 30),
-- maths A2 61 (P3 31, S2 30), physics AS 89 (U1 30, U2 30, U3 29), physics A2 84
-- (U4 30, U5 29, U6 25). P4 and M2 were never ingested, so no topic is invented
-- for them.
begin;

-- 1. Mechanics 1 for Edexcel IAL Maths AS. No unique constraint on (level, slug),
-- so the guard is a WHERE NOT EXISTS.
insert into public.topics (subject_level_id, slug, name, description, sort_order)
select sl.id, 'mechanics-1', 'Mechanics 1',
       'Edexcel IAL Mathematics M1 (WME01): kinematics, forces, moments and energy.',
       4
  from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
 where s.slug = 'mathematics-edexcel'
   and sl.level::text = 'AS'
   and not exists (
     select 1 from public.topics t where t.subject_level_id = sl.id and t.slug = 'mechanics-1'
   );

-- 2. Re-file the IAL Maths and Physics rows onto the Edexcel levels, each onto
--    its own unit's topic, and take them out of quarantine. Only quarantined rows
--    whose title names the unit are touched, so a re-run is a no-op.
update public.past_papers p
   set subject_slug = m.subject_slug,
       level = m.level_name::subject_level,
       paper_number = m.paper_number,
       topic_id = t.id,
       quarantined_at = null,
       quarantine_reason = null,
       updated_at = now()
  from (values
    ('mathematics', 'AS', 'Pure Mathematics P1', 'mathematics-edexcel', 'AS', 'P1', 'pure-mathematics-1'),
    ('mathematics', 'AS', 'Pure Mathematics P2', 'mathematics-edexcel', 'AS', 'P2', 'pure-mathematics-2'),
    ('mathematics', 'AS', 'Statistics S1',       'mathematics-edexcel', 'AS', 'S1', 'statistics-1'),
    ('mathematics', 'AS', 'Mechanics M1',        'mathematics-edexcel', 'AS', 'M1', 'mechanics-1'),
    ('mathematics', 'A2', 'Pure Mathematics P3', 'mathematics-edexcel', 'A2', 'P3', 'pure-mathematics-3'),
    ('mathematics', 'A2', 'Statistics S2',       'mathematics-edexcel', 'A2', 'S2', 'statistics-2'),
    ('physics',     'AS', 'Unit 1',              'physics-edexcel',     'AS', 'Unit 1', 'mechanics-and-materials'),
    ('physics',     'AS', 'Unit 2',              'physics-edexcel',     'AS', 'Unit 2', 'waves-and-electricity'),
    ('physics',     'AS', 'Unit 3',              'physics-edexcel',     'AS', 'Unit 3', 'practical-skills-1'),
    ('physics',     'A2', 'Unit 4',              'physics-edexcel',     'A2', 'Unit 4', 'further-mechanics-and-fields'),
    ('physics',     'A2', 'Unit 5',              'physics-edexcel',     'A2', 'Unit 5', 'thermodynamics-and-cosmology'),
    ('physics',     'A2', 'Unit 6',              'physics-edexcel',     'A2', 'Unit 6', 'practical-skills-2')
  ) as m(from_subject, from_level, title_names, subject_slug, level_name, paper_number, topic_slug)
  join public.subjects s on s.slug = m.subject_slug
  join public.subject_levels sl on sl.subject_id = s.id and sl.level::text = m.level_name
  join public.topics t on t.subject_level_id = sl.id and t.slug = m.topic_slug
 where p.subject_slug = m.from_subject
   and p.level::text = m.from_level
   and p.quarantined_at is not null
   and p.title ilike '%' || m.title_names || '%';

-- 3. Edexcel IAL Computer Science, the four unit papers the specification
--    defines (Units 1-2 AS, Units 3-4 A2). There are no live sittings to ingest:
--    the qualification's first assessment is 2026 and Pearson's index holds no
--    question papers for it, only the sample assessment material, which is one
--    document per pair of units. So each level gets one row per unit pointing at
--    that sample paper — the same shape as every other `Specimen` row in the
--    archive — and the library can label its 22 notes by unit instead of showing
--    no paper filter at all.
insert into public.past_papers
  (title, year, session, paper_number, topic_id, subject_slug, level, source_url, official_paper_url)
select v.title, 2026, 'Specimen', v.paper_number, t.id, 'computer-science-edexcel', v.level_name::subject_level,
       v.sam_url, v.sam_url
  from (values
    ('Edexcel International AS Computer Science — Unit 1: Principles of Computer Science',
     'Unit 1', 'AS', 'principles-of-computer-science',
     'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-ias-sam.pdf'),
    ('Edexcel International AS Computer Science — Unit 2: Practical Programming and Problem-solving',
     'Unit 2', 'AS', 'practical-programming',
     'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-ias-sam.pdf'),
    ('Edexcel International A Level Computer Science — Unit 3: Advanced Principles of Computer Science',
     'Unit 3', 'A2', 'advanced-principles',
     'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-ial-sam.pdf'),
    ('Edexcel International A Level Computer Science — Unit 4: Advanced Practical Programming and Problem-solving',
     'Unit 4', 'A2', 'advanced-practical-programming',
     'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-ial-sam.pdf')
  ) as v(title, paper_number, level_name, topic_slug, sam_url)
  join public.subjects s on s.slug = 'computer-science-edexcel'
  join public.subject_levels sl on sl.subject_id = s.id and sl.level::text = v.level_name
  join public.topics t on t.subject_level_id = sl.id and t.slug = v.topic_slug
 where not exists (
   select 1 from public.past_papers p
    where p.subject_slug = 'computer-science-edexcel'
      and p.level::text = v.level_name
      and p.paper_number = v.paper_number
 );

commit;
