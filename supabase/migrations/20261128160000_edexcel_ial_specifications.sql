-- 20261128160000_edexcel_ial_specifications.sql
--
-- The six Edexcel IAL shelves got their papers on 2026-11-28, but their papers
-- were still guessed: the notes library took the archive's `paper_number` and its
-- topic pointers, and the archive is not a specification. This loads Pearson's own
-- assessment tables (`spec_papers`) and content sections (`syllabus_statements` +
-- `paper_statements`) for IAL Mathematics (XMA01/YMA01), IAL Physics (XPH11/YPH11)
-- and IAL Computer Science (XCP01/YCP01).
--
-- Sources (each statement row carries the URL it was read from):
--   Mathematics  Issue 3, April 2019 — 7 units, 42 content sections
--   Physics      Issue 3, July 2021 — Units 1-6, 17 content sections
--   Computer Science Issue 1, March 2026 — Units 1-4, 53 content sections
--
-- Codes match the labels the archive already uses (`P1`..`S2`, `Unit 1`..`Unit 6`,
-- `Unit 1`..`Unit 4`), so a re-filed paper resolves to its own spec paper instead of
-- the archive's string. Every section is mapped to the topic that unit owns, which is
-- what the paper filter reads.
--
-- Idempotent: the inserts skip rows that are already there (spec paper by level+code,
-- statement by board+spec_code+code, link by primary key).

begin;

-- One row per paper. Scope is `partition`: each unit owns its own content, unlike a
-- Cambridge whole-spec paper.
insert into public.spec_papers
  (subject_level_id, code, name, scope, duration_minutes, marks, weight_percent, spec_url, sort_order)
select sl.id, v.code, v.name, 'partition', v.minutes, v.marks, v.weight, v.url, v.sort_order
from (values
  ('mathematics-edexcel', 'AS', 'P1', 'Pure Mathematics 1 (WMA11/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('mathematics-edexcel', 'AS', 'P2', 'Pure Mathematics 2 (WMA12/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('mathematics-edexcel', 'AS', 'S1', 'Statistics 1 (WST01/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('mathematics-edexcel', 'AS', 'M1', 'Mechanics 1 (WME01/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('mathematics-edexcel', 'A2', 'P3', 'Pure Mathematics 3 (WMA13/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('mathematics-edexcel', 'A2', 'P4', 'Pure Mathematics 4 (WMA14/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('mathematics-edexcel', 'A2', 'S2', 'Statistics 2 (WST02/01)', 90, 75, 33.33, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('physics-edexcel', 'AS', 'Unit 1', 'Mechanics and Materials (WPH11/01)', 90, 80, 40, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('physics-edexcel', 'AS', 'Unit 2', 'Waves and Electricity (WPH12/01)', 90, 80, 40, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('physics-edexcel', 'AS', 'Unit 3', 'Practical Skills in Physics I (WPH13/01)', 80, 50, 20, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('physics-edexcel', 'A2', 'Unit 4', 'Further Mechanics, Fields and Particles (WPH14/01)', 105, 90, 40, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('physics-edexcel', 'A2', 'Unit 5', 'Thermodynamics, Radiation, Oscillations and Cosmology (WPH15/01)', 105, 90, 40, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('physics-edexcel', 'A2', 'Unit 6', 'Practical Skills in Physics II (WPH16/01)', 80, 50, 20, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('computer-science-edexcel', 'AS', 'Unit 1', 'Principles of Computer Science (WCP01/01)', 90, 80, 50, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('computer-science-edexcel', 'AS', 'Unit 2', 'Practical Programming and Problem-solving (WCP02/01)', 180, 80, 50, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1),
  ('computer-science-edexcel', 'A2', 'Unit 3', 'Advanced Principles of Computer Science (WCP03/01)', 90, 80, 50, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('computer-science-edexcel', 'A2', 'Unit 4', 'Advanced Practical Programming and Problem-solving (WCP04/01)', 180, 80, 50, 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1)
) as v(subject_slug, level, code, name, minutes, marks, weight, url, sort_order)
join public.subjects s on s.slug = v.subject_slug
join public.subject_levels sl on sl.subject_id = s.id and sl.level = v.level::public.subject_level
where not exists (
  select 1 from public.spec_papers p where p.subject_level_id = sl.id and p.code = v.code
);

-- 112 content sections, one statement each.
insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, sort_order)
select 'Edexcel', v.spec_code, v.level::public.subject_level, v.code, v.title, v.area, 'both', sl.id, t.id, v.url, v.sort_order
from (values
  ('XMA01', 'AS', 'P1.1', 'Algebra and functions', 'Unit P1', 'mathematics-edexcel', 'pure-mathematics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('XMA01', 'AS', 'P1.2', 'Coordinate geometry in the (x, y) plane', 'Unit P1', 'mathematics-edexcel', 'pure-mathematics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('XMA01', 'AS', 'P1.3', 'Trigonometry', 'Unit P1', 'mathematics-edexcel', 'pure-mathematics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('XMA01', 'AS', 'P1.4', 'Differentiation', 'Unit P1', 'mathematics-edexcel', 'pure-mathematics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('XMA01', 'AS', 'P1.5', 'Integration', 'Unit P1', 'mathematics-edexcel', 'pure-mathematics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('XMA01', 'AS', 'P2.1', 'Proof', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('XMA01', 'AS', 'P2.2', 'Algebra and functions', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('XMA01', 'AS', 'P2.3', 'Coordinate geometry in the (x, y) plane', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('XMA01', 'AS', 'P2.4', 'Sequences and series', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('XMA01', 'AS', 'P2.5', 'Exponentials and logarithms', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('XMA01', 'AS', 'P2.6', 'Trigonometry', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 5),
  ('XMA01', 'AS', 'P2.7', 'Differentiation', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 6),
  ('XMA01', 'AS', 'P2.8', 'Integration', 'Unit P2', 'mathematics-edexcel', 'pure-mathematics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 7),
  ('XMA01', 'AS', 'S1.1', 'Mathematical models in probability and statistics', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('XMA01', 'AS', 'S1.2', 'Representation and summary of data', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('XMA01', 'AS', 'S1.3', 'Probability', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('XMA01', 'AS', 'S1.4', 'Correlation and regression', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('XMA01', 'AS', 'S1.5', 'Discrete random variables', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('XMA01', 'AS', 'S1.6', 'The Normal distribution', 'Unit S1', 'mathematics-edexcel', 'statistics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 5),
  ('XMA01', 'AS', 'M1.1', 'Mathematical models in mechanics', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('XMA01', 'AS', 'M1.2', 'Vectors in mechanics', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('XMA01', 'AS', 'M1.3', 'Kinematics of a particle moving in a straight line', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('XMA01', 'AS', 'M1.4', 'Dynamics of a particle moving in a straight line or plane', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('XMA01', 'AS', 'M1.5', 'Statics of a particle', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('XMA01', 'AS', 'M1.6', 'Moments', 'Unit M1', 'mathematics-edexcel', 'mechanics-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 5),
  ('YMA01', 'A2', 'P3.1', 'Algebra and functions', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('YMA01', 'A2', 'P3.2', 'Trigonometry', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('YMA01', 'A2', 'P3.3', 'Exponential and logarithms', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('YMA01', 'A2', 'P3.4', 'Differentiation', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('YMA01', 'A2', 'P3.5', 'Integration', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('YMA01', 'A2', 'P3.6', 'Numerical methods', 'Unit P3', 'mathematics-edexcel', 'pure-mathematics-3', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 5),
  ('YMA01', 'A2', 'P4.1', 'Proof', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('YMA01', 'A2', 'P4.2', 'Algebra and functions', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('YMA01', 'A2', 'P4.3', 'Coordinate geometry in the (x, y) plane', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('YMA01', 'A2', 'P4.4', 'Binomial expansion', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('YMA01', 'A2', 'P4.5', 'Differentiation', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 4),
  ('YMA01', 'A2', 'P4.6', 'Integration', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 5),
  ('YMA01', 'A2', 'P4.7', 'Vectors', 'Unit P4', 'mathematics-edexcel', 'pure-mathematics-4', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 6),
  ('YMA01', 'A2', 'S2.1', 'The Binomial and Poisson distributions', 'Unit S2', 'mathematics-edexcel', 'statistics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 0),
  ('YMA01', 'A2', 'S2.2', 'Continuous random variables', 'Unit S2', 'mathematics-edexcel', 'statistics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 1),
  ('YMA01', 'A2', 'S2.3', 'Continuous distributions', 'Unit S2', 'mathematics-edexcel', 'statistics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 2),
  ('YMA01', 'A2', 'S2.4', 'Hypothesis tests', 'Unit S2', 'mathematics-edexcel', 'statistics-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Mathematics/2018/Specification-and-Sample-Assessment/international-a-level-maths-spec.pdf', 3),
  ('XPH11', 'AS', '1.3', 'Mechanics', 'Unit 1', 'physics-edexcel', 'mechanics-and-materials', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('XPH11', 'AS', '1.4', 'Materials', 'Unit 1', 'physics-edexcel', 'mechanics-and-materials', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('XPH11', 'AS', '2.3', 'Waves and Particle Nature of Light', 'Unit 2', 'physics-edexcel', 'waves-and-electricity', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('XPH11', 'AS', '2.4', 'Electric Circuits', 'Unit 2', 'physics-edexcel', 'waves-and-electricity', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('XPH11', 'AS', '3.3', 'Planning', 'Unit 3', 'physics-edexcel', 'practical-skills-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('XPH11', 'AS', '3.4', 'Implementation and measurements', 'Unit 3', 'physics-edexcel', 'practical-skills-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('XPH11', 'AS', '3.5', 'Processing Results', 'Unit 3', 'physics-edexcel', 'practical-skills-1', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('YPH11', 'A2', '4.3', 'Further Mechanics', 'Unit 4', 'physics-edexcel', 'further-mechanics-and-fields', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('YPH11', 'A2', '4.4', 'Electric and Magnetic Fields', 'Unit 4', 'physics-edexcel', 'further-mechanics-and-fields', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('YPH11', 'A2', '4.5', 'Nuclear and Particle Physics', 'Unit 4', 'physics-edexcel', 'further-mechanics-and-fields', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('YPH11', 'A2', '5.3', 'Thermodynamics', 'Unit 5', 'physics-edexcel', 'thermodynamics-and-cosmology', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('YPH11', 'A2', '5.4', 'Nuclear Decay', 'Unit 5', 'physics-edexcel', 'thermodynamics-and-cosmology', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('YPH11', 'A2', '5.5', 'Oscillations', 'Unit 5', 'physics-edexcel', 'thermodynamics-and-cosmology', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('YPH11', 'A2', '5.6', 'Astrophysics and Cosmology', 'Unit 5', 'physics-edexcel', 'thermodynamics-and-cosmology', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 3),
  ('YPH11', 'A2', '6.3', 'Planning', 'Unit 6', 'physics-edexcel', 'practical-skills-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 0),
  ('YPH11', 'A2', '6.4', 'Implementation and Measurements', 'Unit 6', 'physics-edexcel', 'practical-skills-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 1),
  ('YPH11', 'A2', '6.5', 'Analysis', 'Unit 6', 'physics-edexcel', 'practical-skills-2', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/Physics/2018/Specification%20and%20Sample%20Assessment/9781446957783_IAL_Physics_Iss3.pdf', 2),
  ('XCP01', 'AS', '1.1', 'Computer architecture', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('XCP01', 'AS', '1.2', 'The operating system (OS)', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1),
  ('XCP01', 'AS', '2.1', 'Numbers', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 2),
  ('XCP01', 'AS', '2.2', 'Binary arithmetic', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 3),
  ('XCP01', 'AS', '2.3', 'Text', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 4),
  ('XCP01', 'AS', '3.1', 'Network fundamentals', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 5),
  ('XCP01', 'AS', '3.2', 'Encryption', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 6),
  ('XCP01', 'AS', '4.1', 'Relational databases', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 7),
  ('XCP01', 'AS', '4.2', 'Data structures', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 8),
  ('XCP01', 'AS', '4.3', 'Abstract data types (ADTs)', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 9),
  ('XCP01', 'AS', '5.1', 'Tools and techniques', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 10),
  ('XCP01', 'AS', '5.2', 'Searching and sorting algorithms', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 11),
  ('XCP01', 'AS', '5.3', 'Boolean logic', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 12),
  ('XCP01', 'AS', '5.4', 'Programming paradigms', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 13),
  ('XCP01', 'AS', '6.1', 'Data science', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 14),
  ('XCP01', 'AS', '6.2', 'Artificial intelligence (AI)', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 15),
  ('XCP01', 'AS', '6.3', 'Tools', 'Unit 1', 'computer-science-edexcel', 'principles-of-computer-science', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 16),
  ('XCP01', 'AS', '7.1', 'Constructs', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('XCP01', 'AS', '8.1', 'Data types and structures', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1),
  ('XCP01', 'AS', '8.2', 'Data handling methods', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 2),
  ('XCP01', 'AS', '8.3', 'Relational databases', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 3),
  ('XCP01', 'AS', '9.1', 'Program design', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 4),
  ('XCP01', 'AS', '9.2', 'Clean code', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 5),
  ('XCP01', 'AS', '9.3', 'Functionality', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 6),
  ('XCP01', 'AS', '10.1', 'Computational thinking', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 7),
  ('XCP01', 'AS', '10.2', 'Implementing algorithms', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 8),
  ('XCP01', 'AS', '10.3', 'Search and sort algorithms', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 9),
  ('XCP01', 'AS', '10.4', 'Recursion', 'Unit 2', 'computer-science-edexcel', 'practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 10),
  ('YCP01', 'A2', '11.1', 'Computer architecture', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('YCP01', 'A2', '11.2', 'The operating system', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1),
  ('YCP01', 'A2', '11.3', 'Data representation', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 2),
  ('YCP01', 'A2', '12.1', 'Networking', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 3),
  ('YCP01', 'A2', '12.2', 'The Internet of Things (IoT)', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 4),
  ('YCP01', 'A2', '12.3', 'Cybersecurity', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 5),
  ('YCP01', 'A2', '12.4', 'Computing paradigms', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 6),
  ('YCP01', 'A2', '13.1', 'Types of programming languages', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 7),
  ('YCP01', 'A2', '14.1', 'Abstract data types (ADTs)', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 8),
  ('YCP01', 'A2', '15.1', 'Algorithm design', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 9),
  ('YCP01', 'A2', '15.2', 'Algorithms', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 10),
  ('YCP01', 'A2', '15.3', 'Algorithmic efficiency', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 11),
  ('YCP01', 'A2', '15.4', 'Boolean logic', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 12),
  ('YCP01', 'A2', '16.1', 'Emerging technologies', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 13),
  ('YCP01', 'A2', '16.2', 'Professionalism', 'Unit 3', 'computer-science-edexcel', 'advanced-principles', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 14),
  ('YCP01', 'A2', '17.1', 'Fundamental concepts', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 0),
  ('YCP01', 'A2', '17.2', 'Creating solutions', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 1),
  ('YCP01', 'A2', '18.1', 'Data handling methods', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 2),
  ('YCP01', 'A2', '18.2', 'Methods to represent and handle ADTs', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 3),
  ('YCP01', 'A2', '19.1', 'Program design', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 4),
  ('YCP01', 'A2', '19.2', 'Clean code', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 5),
  ('YCP01', 'A2', '19.3', 'Functionality', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 6),
  ('YCP01', 'A2', '20.1', 'Object-oriented programming (OOP) and functional programming', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 7),
  ('YCP01', 'A2', '21.1', 'Sorting algorithms', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 8),
  ('YCP01', 'A2', '21.2', 'Shortest path and compression', 'Unit 4', 'computer-science-edexcel', 'advanced-practical-programming', 'https://qualifications.pearson.com/content/dam/pdf/International%20Advanced%20Level/computer-science/2026/specification-and-sample-assessments/ial-computer-science-specification.pdf', 9)
) as v(spec_code, level, code, title, area, subject_slug, topic_slug, url, sort_order)
join public.subjects s on s.slug = v.subject_slug
join public.subject_levels sl on sl.subject_id = s.id and sl.level = v.level::public.subject_level
join public.topics t on t.subject_level_id = sl.id and t.slug = v.topic_slug
where not exists (
  select 1 from public.syllabus_statements ss
  where ss.board = 'Edexcel' and ss.spec_code = v.spec_code and ss.code = v.code
);

-- Which paper examines each statement. Every unit here owns its sections outright.
insert into public.paper_statements (paper_id, statement_id, role)
select p.id, ss.id, 'owns'
from (values
  ('mathematics-edexcel', 'AS', 'P1', 'P1.1'),
  ('mathematics-edexcel', 'AS', 'P1', 'P1.2'),
  ('mathematics-edexcel', 'AS', 'P1', 'P1.3'),
  ('mathematics-edexcel', 'AS', 'P1', 'P1.4'),
  ('mathematics-edexcel', 'AS', 'P1', 'P1.5'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.1'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.2'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.3'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.4'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.5'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.6'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.7'),
  ('mathematics-edexcel', 'AS', 'P2', 'P2.8'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.1'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.2'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.3'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.4'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.5'),
  ('mathematics-edexcel', 'AS', 'S1', 'S1.6'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.1'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.2'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.3'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.4'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.5'),
  ('mathematics-edexcel', 'AS', 'M1', 'M1.6'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.1'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.2'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.3'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.4'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.5'),
  ('mathematics-edexcel', 'A2', 'P3', 'P3.6'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.1'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.2'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.3'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.4'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.5'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.6'),
  ('mathematics-edexcel', 'A2', 'P4', 'P4.7'),
  ('mathematics-edexcel', 'A2', 'S2', 'S2.1'),
  ('mathematics-edexcel', 'A2', 'S2', 'S2.2'),
  ('mathematics-edexcel', 'A2', 'S2', 'S2.3'),
  ('mathematics-edexcel', 'A2', 'S2', 'S2.4'),
  ('physics-edexcel', 'AS', 'Unit 1', '1.3'),
  ('physics-edexcel', 'AS', 'Unit 1', '1.4'),
  ('physics-edexcel', 'AS', 'Unit 2', '2.3'),
  ('physics-edexcel', 'AS', 'Unit 2', '2.4'),
  ('physics-edexcel', 'AS', 'Unit 3', '3.3'),
  ('physics-edexcel', 'AS', 'Unit 3', '3.4'),
  ('physics-edexcel', 'AS', 'Unit 3', '3.5'),
  ('physics-edexcel', 'A2', 'Unit 4', '4.3'),
  ('physics-edexcel', 'A2', 'Unit 4', '4.4'),
  ('physics-edexcel', 'A2', 'Unit 4', '4.5'),
  ('physics-edexcel', 'A2', 'Unit 5', '5.3'),
  ('physics-edexcel', 'A2', 'Unit 5', '5.4'),
  ('physics-edexcel', 'A2', 'Unit 5', '5.5'),
  ('physics-edexcel', 'A2', 'Unit 5', '5.6'),
  ('physics-edexcel', 'A2', 'Unit 6', '6.3'),
  ('physics-edexcel', 'A2', 'Unit 6', '6.4'),
  ('physics-edexcel', 'A2', 'Unit 6', '6.5'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '1.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '1.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '2.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '2.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '2.3'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '3.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '3.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '4.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '4.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '4.3'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '5.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '5.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '5.3'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '5.4'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '6.1'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '6.2'),
  ('computer-science-edexcel', 'AS', 'Unit 1', '6.3'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '7.1'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '8.1'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '8.2'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '8.3'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '9.1'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '9.2'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '9.3'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '10.1'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '10.2'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '10.3'),
  ('computer-science-edexcel', 'AS', 'Unit 2', '10.4'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '11.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '11.2'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '11.3'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '12.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '12.2'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '12.3'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '12.4'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '13.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '14.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '15.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '15.2'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '15.3'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '15.4'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '16.1'),
  ('computer-science-edexcel', 'A2', 'Unit 3', '16.2'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '17.1'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '17.2'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '18.1'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '18.2'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '19.1'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '19.2'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '19.3'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '20.1'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '21.1'),
  ('computer-science-edexcel', 'A2', 'Unit 4', '21.2')
) as v(subject_slug, level, paper_code, statement_code)
join public.subjects s on s.slug = v.subject_slug
join public.subject_levels sl on sl.subject_id = s.id and sl.level = v.level::public.subject_level
join public.spec_papers p on p.subject_level_id = sl.id and p.code = v.paper_code
join public.syllabus_statements ss on ss.subject_level_id = sl.id and ss.code = v.statement_code
on conflict (paper_id, statement_id) do nothing;

commit;
