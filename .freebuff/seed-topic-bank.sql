with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
upd as (
  update public.quizzes z
  set description = $lit$Practice questions for Nuclear Physics, each linked to the specification statement it tests.$lit$, is_published = true, exam_type = 'quiz', updated_at = now()
  from t
  where z.topic_id = t.id and z.title = $lit$Nuclear Physics — Topic Questions$lit$
  returning z.id
)
insert into public.quizzes (topic_id, title, description, is_published, exam_type)
select t.id, $lit$Nuclear Physics — Topic Questions$lit$, $lit$Practice questions for Nuclear Physics, each linked to the specification statement it tests.$lit$, true, 'quiz'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The total number of protons and neutrons, and the number of protons","The number of protons and the number of neutrons","The number of electrons and the number of protons","The mass in kilograms and the charge"]$lit$::jsonb, correct_option = 0, explanation = $lit$The nucleon number counts all nucleons, while the proton number fixes the element.$lit$,
      sort_order = 1, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What do the nucleon number and proton number of a nuclide represent?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What do the nucleon number and proton number of a nuclide represent?$lit$, $lit$["The total number of protons and neutrons, and the number of protons","The number of protons and the number of neutrons","The number of electrons and the number of protons","The mass in kilograms and the charge"]$lit$::jsonb, 0, $lit$The nucleon number counts all nucleons, while the proton number fixes the element.$lit$, 1, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The same mass but different charge","The same number of protons but different numbers of neutrons","The same number of neutrons but different protons","The same total number of nucleons"]$lit$::jsonb, correct_option = 1, explanation = $lit$Isotopes share the proton number, so they are the same element chemically but differ in mass.$lit$,
      sort_order = 2, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What defines two nuclei as isotopes of the same element?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What defines two nuclei as isotopes of the same element?$lit$, $lit$["The same mass but different charge","The same number of protons but different numbers of neutrons","The same number of neutrons but different protons","The same total number of nucleons"]$lit$::jsonb, 1, $lit$Isotopes share the proton number, so they are the same element chemically but differ in mass.$lit$, 2, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["14","20","8","6"]$lit$::jsonb, correct_option = 2, explanation = $lit$Subtracting the six protons from the fourteen nucleons leaves eight neutrons.$lit$,
      sort_order = 3, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How many neutrons are there in a carbon-14 nucleus, which has 6 protons?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How many neutrons are there in a carbon-14 nucleus, which has 6 protons?$lit$, $lit$["14","20","8","6"]$lit$::jsonb, 2, $lit$Subtracting the six protons from the fourteen nucleons leaves eight neutrons.$lit$, 3, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Magnesium-23","Sodium-11","Aluminium-23","Sodium-23"]$lit$::jsonb, correct_option = 3, explanation = $lit$Eleven protons make sodium, and the total of 23 nucleons gives sodium-23.$lit$,
      sort_order = 4, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$A nucleus has 11 protons and 12 neutrons. Which nuclide is it?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$A nucleus has 11 protons and 12 neutrons. Which nuclide is it?$lit$, $lit$["Magnesium-23","Sodium-11","Aluminium-23","Sodium-23"]$lit$::jsonb, 3, $lit$Eleven protons make sodium, and the total of 23 nucleons gives sodium-23.$lit$, 4, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Chemical behaviour depends on the electron arrangement, which is set by the proton number","They have identical masses","They have the same number of neutrons","They all decay at the same rate"]$lit$::jsonb, correct_option = 0, explanation = $lit$The shared proton number gives the same number of electrons and so the same bonding behaviour.$lit$,
      sort_order = 5, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why do isotopes of an element have identical chemical properties?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why do isotopes of an element have identical chemical properties?$lit$, $lit$["Chemical behaviour depends on the electron arrangement, which is set by the proton number","They have identical masses","They have the same number of neutrons","They all decay at the same rate"]$lit$::jsonb, 0, $lit$The shared proton number gives the same number of electrons and so the same bonding behaviour.$lit$, 5, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["They have different chemical symbols","Stability depends on the balance of protons and neutrons, which differs between isotopes","Their proton numbers differ","Their electron shells differ"]$lit$::jsonb, correct_option = 1, explanation = $lit$One isotope may be stable while another decays, because the neutron number changes the nuclear forces.$lit$,
      sort_order = 6, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why can isotopes of the same element have very different nuclear stability?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why can isotopes of the same element have very different nuclear stability?$lit$, $lit$["They have different chemical symbols","Stability depends on the balance of protons and neutrons, which differs between isotopes","Their proton numbers differ","Their electron shells differ"]$lit$::jsonb, 1, $lit$One isotope may be stable while another decays, because the neutron number changes the nuclear forces.$lit$, 6, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Its charge multiplied by its mass","Its charge divided by its volume","Its charge divided by its mass","Its mass divided by its charge"]$lit$::jsonb, correct_option = 2, explanation = $lit$Specific charge compares charge with mass, which is what a field acts on differently.$lit$,
      sort_order = 7, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How is the specific charge of a particle defined?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How is the specific charge of a particle defined?$lit$, $lit$["Its charge multiplied by its mass","Its charge divided by its volume","Its charge divided by its mass","Its mass divided by its charge"]$lit$::jsonb, 2, $lit$Specific charge compares charge with mass, which is what a field acts on differently.$lit$, 7, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Coulombs","Kilograms per coulomb","Coulombs per second","Coulombs per kilogram"]$lit$::jsonb, correct_option = 3, explanation = $lit$Charge over mass gives coulombs per kilogram, which is why a particle's path in a field depends on it.$lit$,
      sort_order = 8, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the unit of specific charge?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the unit of specific charge?$lit$, $lit$["Coulombs","Kilograms per coulomb","Coulombs per second","Coulombs per kilogram"]$lit$::jsonb, 3, $lit$Charge over mass gives coulombs per kilogram, which is why a particle's path in a field depends on it.$lit$, 8, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 9.6 × 10^7 C/kg","About 1.0 × 10^-8 C/kg","About 4.8 × 10^7 C/kg","About 1.6 × 10^8 C/kg"]$lit$::jsonb, correct_option = 0, explanation = $lit$Dividing the charge by the mass gives about 9.6 × 10^7 C/kg.$lit$,
      sort_order = 9, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Taking the proton charge as 1.6 × 10^-19 C and mass as 1.67 × 10^-27 kg, what is its specific charge?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Taking the proton charge as 1.6 × 10^-19 C and mass as 1.67 × 10^-27 kg, what is its specific charge?$lit$, $lit$["About 9.6 × 10^7 C/kg","About 1.0 × 10^-8 C/kg","About 4.8 × 10^7 C/kg","About 1.6 × 10^8 C/kg"]$lit$::jsonb, 0, $lit$Dividing the charge by the mass gives about 9.6 × 10^7 C/kg.$lit$, 9, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 1.9 × 10^8 C/kg","About 4.8 × 10^7 C/kg","About 9.6 × 10^7 C/kg","About 2.4 × 10^7 C/kg"]$lit$::jsonb, correct_option = 1, explanation = $lit$The alpha particle has twice the proton charge but four times the mass, so its specific charge is half the proton's.$lit$,
      sort_order = 10, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the specific charge of an alpha particle, whose charge is 3.2 × 10^-19 C and mass 6.6 × 10^-27 kg?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the specific charge of an alpha particle, whose charge is 3.2 × 10^-19 C and mass 6.6 × 10^-27 kg?$lit$, $lit$["About 1.9 × 10^8 C/kg","About 4.8 × 10^7 C/kg","About 9.6 × 10^7 C/kg","About 2.4 × 10^7 C/kg"]$lit$::jsonb, 1, $lit$The alpha particle has twice the proton charge but four times the mass, so its specific charge is half the proton's.$lit$, 10, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Only the mass changes, so the specific charge is unchanged","The specific charge becomes negative","Its charge falls while its mass rises slightly, so the specific charge falls","Its charge rises and the specific charge rises"]$lit$::jsonb, correct_option = 2, explanation = $lit$Adding an electron reduces the net positive charge and increases the mass, so the ratio falls.$lit$,
      sort_order = 11, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How does the specific charge of a positive ion change when it gains an electron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How does the specific charge of a positive ion change when it gains an electron?$lit$, $lit$["Only the mass changes, so the specific charge is unchanged","The specific charge becomes negative","Its charge falls while its mass rises slightly, so the specific charge falls","Its charge rises and the specific charge rises"]$lit$::jsonb, 2, $lit$Adding an electron reduces the net positive charge and increases the mass, so the ratio falls.$lit$, 11, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Because all particles have the same specific charge","Because specific charge fixes the particle's speed","Because it measures the particle's energy","The radius of the curved path depends on the charge-to-mass ratio"]$lit$::jsonb, correct_option = 3, explanation = $lit$In a given field the curvature separates particles by specific charge, which is how isotopes are distinguished.$lit$,
      sort_order = 12, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why is specific charge useful when identifying particles in a magnetic field?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why is specific charge useful when identifying particles in a magnetic field?$lit$, $lit$["Because all particles have the same specific charge","Because specific charge fixes the particle's speed","Because it measures the particle's energy","The radius of the curved path depends on the charge-to-mass ratio"]$lit$::jsonb, 3, $lit$In a given field the curvature separates particles by specific charge, which is how isotopes are distinguished.$lit$, 12, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["An imbalance between the numbers of protons and neutrons, or simply too many nucleons","Too many electrons around the nucleus","A small nucleon number","A large number of electron shells"]$lit$::jsonb, correct_option = 0, explanation = $lit$The strong force is short-ranged, so large or neutron-poor nuclei cannot bind themselves stably.$lit$,
      sort_order = 13, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which condition tends to make a nucleus unstable?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which condition tends to make a nucleus unstable?$lit$, $lit$["An imbalance between the numbers of protons and neutrons, or simply too many nucleons","Too many electrons around the nucleus","A small nucleon number","A large number of electron shells"]$lit$::jsonb, 0, $lit$The strong force is short-ranged, so large or neutron-poor nuclei cannot bind themselves stably.$lit$, 13, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Neither number changes","The nucleon number falls by four and the proton number by two","The nucleon number falls by two and the proton number by four","The proton number rises by one"]$lit$::jsonb, correct_option = 1, explanation = $lit$An alpha particle removes two protons and two neutrons, which is why the nucleus moves two places down.$lit$,
      sort_order = 14, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How does alpha decay change the nucleon and proton numbers?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How does alpha decay change the nucleon and proton numbers?$lit$, $lit$["Neither number changes","The nucleon number falls by four and the proton number by two","The nucleon number falls by two and the proton number by four","The proton number rises by one"]$lit$::jsonb, 1, $lit$An alpha particle removes two protons and two neutrons, which is why the nucleus moves two places down.$lit$, 14, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Astatine-218","Lead-206","Polonium-218","Radium-222"]$lit$::jsonb, correct_option = 2, explanation = $lit$Losing four nucleons and two protons gives polonium-218.$lit$,
      sort_order = 15, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Radon-222 emits an alpha particle. Which nuclide remains?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Radon-222 emits an alpha particle. Which nuclide remains?$lit$, $lit$["Astatine-218","Lead-206","Polonium-218","Radium-222"]$lit$::jsonb, 2, $lit$Losing four nucleons and two protons gives polonium-218.$lit$, 15, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Boron-14","Carbon-13","Oxygen-14","Nitrogen-14"]$lit$::jsonb, correct_option = 3, explanation = $lit$A neutron turns into a proton, so the proton number rises by one while the nucleon number stays 14.$lit$,
      sort_order = 16, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Carbon-14 decays by beta-minus emission. Which nuclide is formed?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Carbon-14 decays by beta-minus emission. Which nuclide is formed?$lit$, $lit$["Boron-14","Carbon-13","Oxygen-14","Nitrogen-14"]$lit$::jsonb, 3, $lit$A neutron turns into a proton, so the proton number rises by one while the nucleon number stays 14.$lit$, 16, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["A proton converts into a neutron, emitting a positron and a neutrino","A neutron converts into a proton","An alpha particle is emitted","A gamma photon removes a proton"]$lit$::jsonb, correct_option = 0, explanation = $lit$The proton is lost to the neutron, so the nucleus moves one place to the left in the periodic table.$lit$,
      sort_order = 17, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does beta-plus decay reduce the proton number by one?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does beta-plus decay reduce the proton number by one?$lit$, $lit$["A proton converts into a neutron, emitting a positron and a neutrino","A neutron converts into a proton","An alpha particle is emitted","A gamma photon removes a proton"]$lit$::jsonb, 0, $lit$The proton is lost to the neutron, so the nucleus moves one place to the left in the periodic table.$lit$, 17, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Both numbers by one","Nothing in its proton or nucleon number, only its energy state","The proton number by one","The nucleon number by four"]$lit$::jsonb, correct_option = 1, explanation = $lit$Gamma emission releases surplus energy from an excited nucleus without changing its composition.$lit$,
      sort_order = 18, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What does gamma emission change about a nucleus?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What does gamma emission change about a nucleus?$lit$, $lit$["Both numbers by one","Nothing in its proton or nucleon number, only its energy state","The proton number by one","The nucleon number by four"]$lit$::jsonb, 1, $lit$Gamma emission releases surplus energy from an excited nucleus without changing its composition.$lit$, 18, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["A charged particle emitted by a nucleus","A wave of sound","A quantum of electromagnetic radiation carrying energy proportional to its frequency","A particle of matter with rest mass"]$lit$::jsonb, correct_option = 2, explanation = $lit$A photon carries energy hf and has no rest mass, which is why it always travels at the speed of light.$lit$,
      sort_order = 19, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is meant by a photon of electromagnetic radiation?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is meant by a photon of electromagnetic radiation?$lit$, $lit$["A charged particle emitted by a nucleus","A wave of sound","A quantum of electromagnetic radiation carrying energy proportional to its frequency","A particle of matter with rest mass"]$lit$::jsonb, 2, $lit$A photon carries energy hf and has no rest mass, which is why it always travels at the speed of light.$lit$, 19, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["Planck's constant divided by the frequency","Planck's constant times the wavelength","The frequency divided by Planck's constant","Planck's constant times the frequency"]$lit$::jsonb, correct_option = 3, explanation = $lit$Energy rises with frequency, so gamma photons carry far more energy than radio photons.$lit$,
      sort_order = 20, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which equation gives the energy of a photon?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which equation gives the energy of a photon?$lit$, $lit$["Planck's constant divided by the frequency","Planck's constant times the wavelength","The frequency divided by Planck's constant","Planck's constant times the frequency"]$lit$::jsonb, 3, $lit$Energy rises with frequency, so gamma photons carry far more energy than radio photons.$lit$, 20, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 6.6 × 10^-19 J","About 1.5 × 10^-19 J","About 6.6 × 10^-34 J","About 1.5 × 10^-48 J"]$lit$::jsonb, correct_option = 0, explanation = $lit$Multiplying the constant by the frequency gives about 6.6 × 10^-19 J.$lit$,
      sort_order = 21, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the energy of a photon of frequency 1 × 10^15 Hz, taking h as 6.63 × 10^-34?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the energy of a photon of frequency 1 × 10^15 Hz, taking h as 6.63 × 10^-34?$lit$, $lit$["About 6.6 × 10^-19 J","About 1.5 × 10^-19 J","About 6.6 × 10^-34 J","About 1.5 × 10^-48 J"]$lit$::jsonb, 0, $lit$Multiplying the constant by the frequency gives about 6.6 × 10^-19 J.$lit$, 21, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 124 nm","About 620 nm","About 2480 nm","About 310 nm"]$lit$::jsonb, correct_option = 1, explanation = $lit$Dividing 1240 eV nm by 2.0 eV gives about 620 nm.$lit$,
      sort_order = 22, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Taking hc as 1240 eV nm, what is the wavelength of a 2.0 eV photon?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Taking hc as 1240 eV nm, what is the wavelength of a 2.0 eV photon?$lit$, $lit$["About 124 nm","About 620 nm","About 2480 nm","About 310 nm"]$lit$::jsonb, 1, $lit$Dividing 1240 eV nm by 2.0 eV gives about 620 nm.$lit$, 22, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["It has a larger rest mass","It carries more charge","Its frequency is far higher, and photon energy is proportional to frequency","It travels faster than a radio photon"]$lit$::jsonb, correct_option = 2, explanation = $lit$Photon energy depends only on frequency, so the gamma photon's much shorter wavelength means much more energy.$lit$,
      sort_order = 23, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does a gamma photon carry more energy than a radio photon?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does a gamma photon carry more energy than a radio photon?$lit$, $lit$["It has a larger rest mass","It carries more charge","Its frequency is far higher, and photon energy is proportional to frequency","It travels faster than a radio photon"]$lit$::jsonb, 2, $lit$Photon energy depends only on frequency, so the gamma photon's much shorter wavelength means much more energy.$lit$, 23, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.1.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["It equals the total energy of the nucleus","It is always 1 MeV","It depends only on the temperature","It equals the energy difference between the initial and final states"]$lit$::jsonb, correct_option = 3, explanation = $lit$The photon carries away exactly the energy the nucleus loses in moving between states.$lit$,
      sort_order = 24, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How is the energy of a photon produced in a nuclear transition related to the energy levels involved?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How is the energy of a photon produced in a nuclear transition related to the energy levels involved?$lit$, $lit$["It equals the total energy of the nucleus","It is always 1 MeV","It depends only on the temperature","It equals the energy difference between the initial and final states"]$lit$::jsonb, 3, $lit$The photon carries away exactly the energy the nucleus loses in moving between states.$lit$, 24, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

delete from public.questions q
using public.quizzes z, public.topics t, public.subject_levels sl, public.subjects s
where q.quiz_id = z.id and z.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and z.title = $lit$Nuclear Physics — Topic Questions$lit$
  and q.question_text not in (
      $lit$What do the nucleon number and proton number of a nuclide represent?$lit$,
      $lit$What defines two nuclei as isotopes of the same element?$lit$,
      $lit$How many neutrons are there in a carbon-14 nucleus, which has 6 protons?$lit$,
      $lit$A nucleus has 11 protons and 12 neutrons. Which nuclide is it?$lit$,
      $lit$Why do isotopes of an element have identical chemical properties?$lit$,
      $lit$Why can isotopes of the same element have very different nuclear stability?$lit$,
      $lit$How is the specific charge of a particle defined?$lit$,
      $lit$What is the unit of specific charge?$lit$,
      $lit$Taking the proton charge as 1.6 × 10^-19 C and mass as 1.67 × 10^-27 kg, what is its specific charge?$lit$,
      $lit$What is the specific charge of an alpha particle, whose charge is 3.2 × 10^-19 C and mass 6.6 × 10^-27 kg?$lit$,
      $lit$How does the specific charge of a positive ion change when it gains an electron?$lit$,
      $lit$Why is specific charge useful when identifying particles in a magnetic field?$lit$,
      $lit$Which condition tends to make a nucleus unstable?$lit$,
      $lit$How does alpha decay change the nucleon and proton numbers?$lit$,
      $lit$Radon-222 emits an alpha particle. Which nuclide remains?$lit$,
      $lit$Carbon-14 decays by beta-minus emission. Which nuclide is formed?$lit$,
      $lit$Why does beta-plus decay reduce the proton number by one?$lit$,
      $lit$What does gamma emission change about a nucleus?$lit$,
      $lit$What is meant by a photon of electromagnetic radiation?$lit$,
      $lit$Which equation gives the energy of a photon?$lit$,
      $lit$What is the energy of a photon of frequency 1 × 10^15 Hz, taking h as 6.63 × 10^-34?$lit$,
      $lit$Taking hc as 1240 eV nm, what is the wavelength of a 2.0 eV photon?$lit$,
      $lit$Why does a gamma photon carry more energy than a radio photon?$lit$,
      $lit$How is the energy of a photon produced in a nuclear transition related to the energy levels involved?$lit$)
  and not exists (select 1 from public.question_bookmarks b where b.question_id = q.id)
  and not exists (select 1 from public.question_timings tm where tm.question_id = q.id);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
upd as (
  update public.quizzes z
  set description = $lit$Practice questions for Particle Physics, each linked to the specification statement it tests.$lit$, is_published = true, exam_type = 'quiz', updated_at = now()
  from t
  where z.topic_id = t.id and z.title = $lit$Particle Physics — Topic Questions$lit$
  returning z.id
)
insert into public.quizzes (topic_id, title, description, is_published, exam_type)
select t.id, $lit$Particle Physics — Topic Questions$lit$, $lit$Practice questions for Particle Physics, each linked to the specification statement it tests.$lit$, true, 'quiz'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Same mass but opposite charge and quantum numbers","Same charge but a different mass","Half the mass and the same charge","No mass and no charge"]$lit$::jsonb, correct_option = 0, explanation = $lit$The positron is the electron's antiparticle: identical mass, opposite charge.$lit$,
      sort_order = 1, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How does an antiparticle compare with its corresponding particle?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How does an antiparticle compare with its corresponding particle?$lit$, $lit$["Same mass but opposite charge and quantum numbers","Same charge but a different mass","Half the mass and the same charge","No mass and no charge"]$lit$::jsonb, 0, $lit$The positron is the electron's antiparticle: identical mass, opposite charge.$lit$, 1, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["They split into quarks","They annihilate, converting their mass-energy into photons","They combine into a heavier particle","They pass through one another unchanged"]$lit$::jsonb, correct_option = 1, explanation = $lit$Annihilation releases the total rest energy as electromagnetic radiation.$lit$,
      sort_order = 2, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What happens when a particle meets its antiparticle?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What happens when a particle meets its antiparticle?$lit$, $lit$["They split into quarks","They annihilate, converting their mass-energy into photons","They combine into a heavier particle","They pass through one another unchanged"]$lit$::jsonb, 1, $lit$Annihilation releases the total rest energy as electromagnetic radiation.$lit$, 2, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["2.04 MeV","0.255 MeV","1.02 MeV","0.511 MeV"]$lit$::jsonb, correct_option = 2, explanation = $lit$Both rest energies are released, so the total is twice 0.511 MeV.$lit$,
      sort_order = 3, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Taking the electron rest energy as 0.511 MeV, what total energy is released when an electron and a positron annihilate at rest?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Taking the electron rest energy as 0.511 MeV, what total energy is released when an electron and a positron annihilate at rest?$lit$, $lit$["2.04 MeV","0.255 MeV","1.02 MeV","0.511 MeV"]$lit$::jsonb, 2, $lit$Both rest energies are released, so the total is twice 0.511 MeV.$lit$, 3, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["0.511 MeV","2.04 MeV","0.102 MeV","1.02 MeV"]$lit$::jsonb, correct_option = 3, explanation = $lit$The photon must supply both rest energies, which is why the threshold is twice 0.511 MeV.$lit$,
      sort_order = 4, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the minimum photon energy needed for pair production of an electron and a positron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the minimum photon energy needed for pair production of an electron and a positron?$lit$, $lit$["0.511 MeV","2.04 MeV","0.102 MeV","1.02 MeV"]$lit$::jsonb, 3, $lit$The photon must supply both rest energies, which is why the threshold is twice 0.511 MeV.$lit$, 4, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Momentum must be conserved, and a single photon could not carry zero total momentum","Because one photon would carry too much energy","Because the charges must cancel","Because two photons travel faster"]$lit$::jsonb, correct_option = 0, explanation = $lit$The two photons fly off in opposite directions, so their momenta cancel as the original pair's did.$lit$,
      sort_order = 5, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does electron-positron annihilation usually produce two photons rather than one?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does electron-positron annihilation usually produce two photons rather than one?$lit$, $lit$["Momentum must be conserved, and a single photon could not carry zero total momentum","Because one photon would carry too much energy","Because the charges must cancel","Because two photons travel faster"]$lit$::jsonb, 0, $lit$The two photons fly off in opposite directions, so their momenta cancel as the original pair's did.$lit$, 5, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["An electron with extra mass","The antiparticle of the electron, with the same mass and a positive charge","A proton with no charge","A neutron with a positive charge"]$lit$::jsonb, correct_option = 1, explanation = $lit$It is emitted in beta-plus decay and annihilates readily with electrons.$lit$,
      sort_order = 6, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is a positron, and how does it relate to the electron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is a positron, and how does it relate to the electron?$lit$, $lit$["An electron with extra mass","The antiparticle of the electron, with the same mass and a positive charge","A proton with no charge","A neutron with a positive charge"]$lit$::jsonb, 1, $lit$It is emitted in beta-plus decay and annihilates readily with electrons.$lit$, 6, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Plus one and minus one respectively","Both are uncharged","Plus two thirds and minus one third respectively","Plus one third and minus two thirds respectively"]$lit$::jsonb, correct_option = 2, explanation = $lit$These fractional charges combine to give the whole-number charges of protons and neutrons.$lit$,
      sort_order = 7, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What charges do the up and down quarks carry?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What charges do the up and down quarks carry?$lit$, $lit$["Plus one and minus one respectively","Both are uncharged","Plus two thirds and minus one third respectively","Plus one third and minus two thirds respectively"]$lit$::jsonb, 2, $lit$These fractional charges combine to give the whole-number charges of protons and neutrons.$lit$, 7, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Two down quarks and one up quark","Three up quarks","One up quark and one antiquark","Two up quarks and one down quark"]$lit$::jsonb, correct_option = 3, explanation = $lit$The up-up-down combination gives a total charge of plus one.$lit$,
      sort_order = 8, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which quarks make up a proton?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which quarks make up a proton?$lit$, $lit$["Two down quarks and one up quark","Three up quarks","One up quark and one antiquark","Two up quarks and one down quark"]$lit$::jsonb, 3, $lit$The up-up-down combination gives a total charge of plus one.$lit$, 8, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Plus one","Zero","Minus one","Plus two thirds"]$lit$::jsonb, correct_option = 0, explanation = $lit$Two thirds plus two thirds minus one third gives plus one, the proton's charge.$lit$,
      sort_order = 9, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the total charge of the combination up, up, down?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the total charge of the combination up, up, down?$lit$, $lit$["Plus one","Zero","Minus one","Plus two thirds"]$lit$::jsonb, 0, $lit$Two thirds plus two thirds minus one third gives plus one, the proton's charge.$lit$, 9, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["The pion","The electron neutrino","The proton","The neutron"]$lit$::jsonb, correct_option = 1, explanation = $lit$Leptons do not feel the strong force; the electron, muon and neutrinos are the familiar ones.$lit$,
      sort_order = 10, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which of these is a lepton?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which of these is a lepton?$lit$, $lit$["The pion","The electron neutrino","The proton","The neutron"]$lit$::jsonb, 1, $lit$Leptons do not feel the strong force; the electron, muon and neutrinos are the familiar ones.$lit$, 10, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["They decay before they can be detected","They are too heavy to exist alone","The strong force between them grows with separation, so pulling one out creates new hadrons","They have no charge"]$lit$::jsonb, correct_option = 2, explanation = $lit$Confinement means only colour-neutral combinations such as baryons and mesons are seen.$lit$,
      sort_order = 11, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why are quarks never observed in isolation?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why are quarks never observed in isolation?$lit$, $lit$["They decay before they can be detected","They are too heavy to exist alone","The strong force between them grows with separation, so pulling one out creates new hadrons","They have no charge"]$lit$::jsonb, 2, $lit$Confinement means only colour-neutral combinations such as baryons and mesons are seen.$lit$, 11, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Leptons are made of quarks","Hadrons are always uncharged","Hadrons are lighter than leptons","Leptons are fundamental and do not interact through the strong force"]$lit$::jsonb, correct_option = 3, explanation = $lit$Hadrons are quark composites and feel the strong force; leptons are point-like and do not.$lit$,
      sort_order = 12, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What distinguishes a lepton from a hadron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What distinguishes a lepton from a hadron?$lit$, $lit$["Leptons are made of quarks","Hadrons are always uncharged","Hadrons are lighter than leptons","Leptons are fundamental and do not interact through the strong force"]$lit$::jsonb, 3, $lit$Hadrons are quark composites and feel the strong force; leptons are point-like and do not.$lit$, 12, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["A particle made of quarks that interacts through the strong force","A fundamental particle with no structure","A particle with no charge","A particle that only decays weakly"]$lit$::jsonb, correct_option = 0, explanation = $lit$Protons, neutrons, pions and kaons are all hadrons, built from quarks.$lit$,
      sort_order = 13, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What defines a hadron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What defines a hadron?$lit$, $lit$["A particle made of quarks that interacts through the strong force","A fundamental particle with no structure","A particle with no charge","A particle that only decays weakly"]$lit$::jsonb, 0, $lit$Protons, neutrons, pions and kaons are all hadrons, built from quarks.$lit$, 13, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Baryons are massless","Baryons contain three quarks, mesons contain a quark and an antiquark","Baryons contain two quarks, mesons contain four","Baryons are uncharged, mesons are charged"]$lit$::jsonb, correct_option = 1, explanation = $lit$The quark count fixes the baryon number: one third per quark, so three quarks give one.$lit$,
      sort_order = 14, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How do baryons differ from mesons?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How do baryons differ from mesons?$lit$, $lit$["Baryons are massless","Baryons contain three quarks, mesons contain a quark and an antiquark","Baryons contain two quarks, mesons contain four","Baryons are uncharged, mesons are charged"]$lit$::jsonb, 1, $lit$The quark count fixes the baryon number: one third per quark, so three quarks give one.$lit$, 14, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["One third","Minus one","One","Zero"]$lit$::jsonb, correct_option = 2, explanation = $lit$Three quarks each carrying one third give a baryon number of one.$lit$,
      sort_order = 15, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the baryon number of a proton?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the baryon number of a proton?$lit$, $lit$["One third","Minus one","One","Zero"]$lit$::jsonb, 2, $lit$Three quarks each carrying one third give a baryon number of one.$lit$, 15, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["One","Two","One third","Zero"]$lit$::jsonb, correct_option = 3, explanation = $lit$The quark's one third and the antiquark's minus one third cancel, so mesons have baryon number zero.$lit$,
      sort_order = 16, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the baryon number of a pion, made of a quark and an antiquark?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the baryon number of a pion, made of a quark and an antiquark?$lit$, $lit$["One","Two","One third","Zero"]$lit$::jsonb, 3, $lit$The quark's one third and the antiquark's minus one third cancel, so mesons have baryon number zero.$lit$, 16, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["A quark and an antiquark can annihilate, so the meson decays quickly","They contain too many quarks","They have no mass","They cannot feel the strong force"]$lit$::jsonb, correct_option = 0, explanation = $lit$The quark-antiquark pair is not stable against annihilation, which is why pions live for nanoseconds.$lit$,
      sort_order = 17, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why are mesons generally unstable?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why are mesons generally unstable?$lit$, $lit$["A quark and an antiquark can annihilate, so the meson decays quickly","They contain too many quarks","They have no mass","They cannot feel the strong force"]$lit$::jsonb, 0, $lit$The quark-antiquark pair is not stable against annihilation, which is why pions live for nanoseconds.$lit$, 17, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Quark content does not matter","Three quarks make a baryon, a quark-antiquark pair makes a meson","Two quarks make a baryon","Baryons contain only antiquarks"]$lit$::jsonb, correct_option = 1, explanation = $lit$Counting quarks minus antiquarks gives the baryon number and so the classification.$lit$,
      sort_order = 18, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How does quark content determine whether a hadron is a baryon or a meson?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How does quark content determine whether a hadron is a baryon or a meson?$lit$, $lit$["Quark content does not matter","Three quarks make a baryon, a quark-antiquark pair makes a meson","Two quarks make a baryon","Baryons contain only antiquarks"]$lit$::jsonb, 1, $lit$Counting quarks minus antiquarks gives the baryon number and so the classification.$lit$, 18, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["The number of particles","The total mass","Electric charge","The number of photons"]$lit$::jsonb, correct_option = 2, explanation = $lit$Charge conservation holds in every interaction, and mass-energy is conserved rather than mass.$lit$,
      sort_order = 19, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which quantity must always be conserved in a particle interaction?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which quantity must always be conserved in a particle interaction?$lit$, $lit$["The number of particles","The total mass","Electric charge","The number of photons"]$lit$::jsonb, 2, $lit$Charge conservation holds in every interaction, and mass-energy is conserved rather than mass.$lit$, 19, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["The number of quarks is unchanged","Only baryons may be produced","Baryon number may change if charge is conserved","The total baryon number before and after an interaction is the same"]$lit$::jsonb, correct_option = 3, explanation = $lit$A proton cannot simply vanish; its baryon number must reappear somewhere, which is why proton decay is unobserved.$lit$,
      sort_order = 20, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What does conservation of baryon number require?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What does conservation of baryon number require?$lit$, $lit$["The number of quarks is unchanged","Only baryons may be produced","Baryon number may change if charge is conserved","The total baryon number before and after an interaction is the same"]$lit$::jsonb, 3, $lit$A proton cannot simply vanish; its baryon number must reappear somewhere, which is why proton decay is unobserved.$lit$, 20, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["Yes, since the neutron and proton each carry baryon number one","No, because a neutron disappears","Only if the antineutrino carries baryon number","It cannot be determined"]$lit$::jsonb, correct_option = 0, explanation = $lit$The baryon number passes from the neutron to the proton, so the total stays at one.$lit$,
      sort_order = 21, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$In beta-minus decay a neutron becomes a proton, an electron and an antineutrino. Is baryon number conserved?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$In beta-minus decay a neutron becomes a proton, an electron and an antineutrino. Is baryon number conserved?$lit$, $lit$["Yes, since the neutron and proton each carry baryon number one","No, because a neutron disappears","Only if the antineutrino carries baryon number","It cannot be determined"]$lit$::jsonb, 0, $lit$The baryon number passes from the neutron to the proton, so the total stays at one.$lit$, 21, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["Plus two","Zero, from plus one and minus one","Plus one","Minus one"]$lit$::jsonb, correct_option = 1, explanation = $lit$The proton's plus one and the electron's minus one cancel, matching the neutral neutron.$lit$,
      sort_order = 22, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$A reaction produces a proton and an electron from a neutron. What is the total charge after the reaction?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$A reaction produces a proton and an electron from a neutron. What is the total charge after the reaction?$lit$, $lit$["Plus two","Zero, from plus one and minus one","Plus one","Minus one"]$lit$::jsonb, 1, $lit$The proton's plus one and the electron's minus one cancel, matching the neutral neutron.$lit$, 22, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["Because the proton was too heavy","Because gamma rays were observed","Energy and momentum did not balance unless an unseen particle carried some away","Because the electron's charge was wrong"]$lit$::jsonb, correct_option = 2, explanation = $lit$The observed electron energy varied continuously, which is only possible if a second particle shares the energy.$lit$,
      sort_order = 23, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why was the neutrino postulated to explain beta decay?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why was the neutrino postulated to explain beta decay?$lit$, $lit$["Because the proton was too heavy","Because gamma rays were observed","Energy and momentum did not balance unless an unseen particle carried some away","Because the electron's charge was wrong"]$lit$::jsonb, 2, $lit$The observed electron energy varied continuously, which is only possible if a second particle shares the energy.$lit$, 23, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-3-2$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Particle Physics — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.3.2.4$lit$),
upd as (
  update public.questions q
  set options = $lit$["Conservation of charge","Conservation of baryon number","Conservation of lepton number","Conservation of momentum"]$lit$::jsonb, correct_option = 3, explanation = $lit$The pair has zero total momentum, which one photon cannot provide, so two photons fly apart instead.$lit$,
      sort_order = 24, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which conservation law forbids a single photon from being the only product of electron-positron annihilation?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which conservation law forbids a single photon from being the only product of electron-positron annihilation?$lit$, $lit$["Conservation of charge","Conservation of baryon number","Conservation of lepton number","Conservation of momentum"]$lit$::jsonb, 3, $lit$The pair has zero total momentum, which one photon cannot provide, so two photons fly apart instead.$lit$, 24, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

delete from public.questions q
using public.quizzes z, public.topics t, public.subject_levels sl, public.subjects s
where q.quiz_id = z.id and z.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and z.title = $lit$Particle Physics — Topic Questions$lit$
  and q.question_text not in (
      $lit$How does an antiparticle compare with its corresponding particle?$lit$,
      $lit$What happens when a particle meets its antiparticle?$lit$,
      $lit$Taking the electron rest energy as 0.511 MeV, what total energy is released when an electron and a positron annihilate at rest?$lit$,
      $lit$What is the minimum photon energy needed for pair production of an electron and a positron?$lit$,
      $lit$Why does electron-positron annihilation usually produce two photons rather than one?$lit$,
      $lit$What is a positron, and how does it relate to the electron?$lit$,
      $lit$What charges do the up and down quarks carry?$lit$,
      $lit$Which quarks make up a proton?$lit$,
      $lit$What is the total charge of the combination up, up, down?$lit$,
      $lit$Which of these is a lepton?$lit$,
      $lit$Why are quarks never observed in isolation?$lit$,
      $lit$What distinguishes a lepton from a hadron?$lit$,
      $lit$What defines a hadron?$lit$,
      $lit$How do baryons differ from mesons?$lit$,
      $lit$What is the baryon number of a proton?$lit$,
      $lit$What is the baryon number of a pion, made of a quark and an antiquark?$lit$,
      $lit$Why are mesons generally unstable?$lit$,
      $lit$How does quark content determine whether a hadron is a baryon or a meson?$lit$,
      $lit$Which quantity must always be conserved in a particle interaction?$lit$,
      $lit$What does conservation of baryon number require?$lit$,
      $lit$In beta-minus decay a neutron becomes a proton, an electron and an antineutrino. Is baryon number conserved?$lit$,
      $lit$A reaction produces a proton and an electron from a neutron. What is the total charge after the reaction?$lit$,
      $lit$Why was the neutrino postulated to explain beta decay?$lit$,
      $lit$Which conservation law forbids a single photon from being the only product of electron-positron annihilation?$lit$)
  and not exists (select 1 from public.question_bookmarks b where b.question_id = q.id)
  and not exists (select 1 from public.question_timings tm where tm.question_id = q.id);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
upd as (
  update public.quizzes z
  set description = $lit$Practice questions for Nuclear Energy, each linked to the specification statement it tests.$lit$, is_published = true, exam_type = 'quiz', updated_at = now()
  from t
  where z.topic_id = t.id and z.title = $lit$Nuclear Energy — Topic Questions$lit$
  returning z.id
)
insert into public.quizzes (topic_id, title, description, is_published, exam_type)
select t.id, $lit$Nuclear Energy — Topic Questions$lit$, $lit$Practice questions for Nuclear Energy, each linked to the specification statement it tests.$lit$, true, 'quiz'
from t
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The energy needed to separate its nucleons completely against the strong force","The energy released when it decays","The kinetic energy of its protons","The energy of its electrons"]$lit$::jsonb, correct_option = 0, explanation = $lit$Binding energy measures how tightly the nucleus is held together, and it appears as a mass defect.$lit$,
      sort_order = 1, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the binding energy of a nucleus?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the binding energy of a nucleus?$lit$, $lit$["The energy needed to separate its nucleons completely against the strong force","The energy released when it decays","The kinetic energy of its protons","The energy of its electrons"]$lit$::jsonb, 0, $lit$Binding energy measures how tightly the nucleus is held together, and it appears as a mass defect.$lit$, 1, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The difference between proton and neutron masses","The difference between the mass of its separate nucleons and the mass of the nucleus","The mass of its electrons","The mass lost when it decays"]$lit$::jsonb, correct_option = 1, explanation = $lit$The missing mass became binding energy when the nucleus formed, related by E equals m c squared.$lit$,
      sort_order = 2, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the mass defect of a nucleus?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the mass defect of a nucleus?$lit$, $lit$["The difference between proton and neutron masses","The difference between the mass of its separate nucleons and the mass of the nucleus","The mass of its electrons","The mass lost when it decays"]$lit$::jsonb, 1, $lit$The missing mass became binding energy when the nucleus formed, related by E equals m c squared.$lit$, 2, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Iron has no neutrons","Iron is the heaviest stable element","Iron-56 is the most tightly bound arrangement, so both fusion of lighter nuclei and fission of heavier ones release energy towards it","Iron has the largest nucleus"]$lit$::jsonb, correct_option = 2, explanation = $lit$Nuclei move towards the peak to become more stable, releasing the difference in binding energy.$lit$,
      sort_order = 3, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does binding energy per nucleon peak near iron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does binding energy per nucleon peak near iron?$lit$, $lit$["Iron has no neutrons","Iron is the heaviest stable element","Iron-56 is the most tightly bound arrangement, so both fusion of lighter nuclei and fission of heavier ones release energy towards it","Iron has the largest nucleus"]$lit$::jsonb, 2, $lit$Nuclei move towards the peak to become more stable, releasing the difference in binding energy.$lit$, 3, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 3 MeV","About 93 MeV","About 280 MeV","About 28 MeV"]$lit$::jsonb, correct_option = 3, explanation = $lit$Multiplying 0.03 by 931.5 gives about 28 MeV.$lit$,
      sort_order = 4, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Taking 1 u as 931.5 MeV, what energy is released by a mass defect of 0.03 u?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Taking 1 u as 931.5 MeV, what energy is released by a mass defect of 0.03 u?$lit$, $lit$["About 3 MeV","About 93 MeV","About 280 MeV","About 28 MeV"]$lit$::jsonb, 3, $lit$Multiplying 0.03 by 931.5 gives about 28 MeV.$lit$, 4, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["4 MeV","12 MeV","0.25 MeV","480 MeV"]$lit$::jsonb, correct_option = 0, explanation = $lit$Dividing the total binding energy by 120 gives 4 MeV per nucleon.$lit$,
      sort_order = 5, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$A nucleus of nucleon number 120 has a binding energy of 480 MeV. What is its binding energy per nucleon?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$A nucleus of nucleon number 120 has a binding energy of 480 MeV. What is its binding energy per nucleon?$lit$, $lit$["4 MeV","12 MeV","0.25 MeV","480 MeV"]$lit$::jsonb, 0, $lit$Dividing the total binding energy by 120 gives 4 MeV per nucleon.$lit$, 5, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The protons repel less in the product","The product has a higher binding energy per nucleon, so the extra binding energy appears as kinetic energy","The product has a larger mass","The strong force is weaker in the product"]$lit$::jsonb, correct_option = 1, explanation = $lit$Mass is converted to energy as the nucleons move to a more tightly bound state.$lit$,
      sort_order = 6, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does fusing two light nuclei release energy?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does fusing two light nuclei release energy?$lit$, $lit$["The protons repel less in the product","The product has a higher binding energy per nucleon, so the extra binding energy appears as kinetic energy","The product has a larger mass","The strong force is weaker in the product"]$lit$::jsonb, 1, $lit$Mass is converted to energy as the nucleons move to a more tightly bound state.$lit$, 6, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["The fragments have more neutrons","The strong force is repulsive in heavy nuclei","The fragments are more tightly bound per nucleon than the original nucleus","Fission destroys some protons"]$lit$::jsonb, correct_option = 2, explanation = $lit$Heavy nuclei sit above the peak, so moving towards it releases binding energy.$lit$,
      sort_order = 7, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does splitting a heavy nucleus release energy?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does splitting a heavy nucleus release energy?$lit$, $lit$["The fragments have more neutrons","The strong force is repulsive in heavy nuclei","The fragments are more tightly bound per nucleon than the original nucleus","Fission destroys some protons"]$lit$::jsonb, 2, $lit$Heavy nuclei sit above the peak, so moving towards it releases binding energy.$lit$, 7, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.1$lit$),
upd as (
  update public.questions q
  set options = $lit$["Because neutrons are converted into protons","Because the nucleus loses electrons","Because the strong force has no energy","Mass and energy are equivalent, so the missing mass reappears as energy when the nucleus forms"]$lit$::jsonb, correct_option = 3, explanation = $lit$The E equals m c squared relation turns the small mass difference into a large energy release.$lit$,
      sort_order = 8, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does a mass defect appear as released energy?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does a mass defect appear as released energy?$lit$, $lit$["Because neutrons are converted into protons","Because the nucleus loses electrons","Because the strong force has no energy","Mass and energy are equivalent, so the missing mass reappears as energy when the nucleus forms"]$lit$::jsonb, 3, $lit$The E equals m c squared relation turns the small mass difference into a large energy release.$lit$, 8, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["The splitting of a heavy nucleus into two lighter nuclei, releasing energy and neutrons","The joining of two light nuclei","The emission of an alpha particle from a nucleus","The capture of an electron by a proton"]$lit$::jsonb, correct_option = 0, explanation = $lit$Fission of uranium-235 releases about 200 MeV and several neutrons per event.$lit$,
      sort_order = 9, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is nuclear fission?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is nuclear fission?$lit$, $lit$["The splitting of a heavy nucleus into two lighter nuclei, releasing energy and neutrons","The joining of two light nuclei","The emission of an alpha particle from a nucleus","The capture of an electron by a proton"]$lit$::jsonb, 0, $lit$Fission of uranium-235 releases about 200 MeV and several neutrons per event.$lit$, 9, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["A reaction driven by alpha particles","Neutrons released by fission trigger further fissions","A reaction that stops after one fission","The decay of a single nucleus"]$lit$::jsonb, correct_option = 1, explanation = $lit$If more than one neutron on average causes another fission, the reaction sustains itself.$lit$,
      sort_order = 10, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is a chain reaction?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is a chain reaction?$lit$, $lit$["A reaction driven by alpha particles","Neutrons released by fission trigger further fissions","A reaction that stops after one fission","The decay of a single nucleus"]$lit$::jsonb, 1, $lit$If more than one neutron on average causes another fission, the reaction sustains itself.$lit$, 10, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["To cool the fuel rods only","To increase the neutron energy","To slow the neutrons so they are more likely to be captured by uranium-235","To absorb all the neutrons"]$lit$::jsonb, correct_option = 2, explanation = $lit$Slow neutrons spend longer near a nucleus and are far more likely to induce fission.$lit$,
      sort_order = 11, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is the purpose of a moderator in a reactor?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is the purpose of a moderator in a reactor?$lit$, $lit$["To cool the fuel rods only","To increase the neutron energy","To slow the neutrons so they are more likely to be captured by uranium-235","To absorb all the neutrons"]$lit$::jsonb, 2, $lit$Slow neutrons spend longer near a nucleus and are far more likely to induce fission.$lit$, 11, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 1.6 × 10^-13 J","About 3.2 × 10^-13 J","About 2.0 × 10^-11 J","About 3.2 × 10^-11 J"]$lit$::jsonb, correct_option = 3, explanation = $lit$Multiplying 200 by 1.6 × 10^-13 gives 3.2 × 10^-11 J per fission.$lit$,
      sort_order = 12, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Each fission releases about 200 MeV. Taking 1 MeV as 1.6 × 10^-13 J, what energy is that in joules?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Each fission releases about 200 MeV. Taking 1 MeV as 1.6 × 10^-13 J, what energy is that in joules?$lit$, $lit$["About 1.6 × 10^-13 J","About 3.2 × 10^-13 J","About 2.0 × 10^-11 J","About 3.2 × 10^-11 J"]$lit$::jsonb, 3, $lit$Multiplying 200 by 1.6 × 10^-13 gives 3.2 × 10^-11 J per fission.$lit$, 12, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 3.1 × 10^16","About 3.1 × 10^13","About 3.1 × 10^19","About 3.1 × 10^11"]$lit$::jsonb, correct_option = 0, explanation = $lit$Dividing 10^6 W by 3.2 × 10^-11 J gives about 3.1 × 10^16 per second.$lit$,
      sort_order = 13, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$How many fissions per second are needed to deliver 1 MW, at 3.2 × 10^-11 J each?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$How many fissions per second are needed to deliver 1 MW, at 3.2 × 10^-11 J each?$lit$, $lit$["About 3.1 × 10^16","About 3.1 × 10^13","About 3.1 × 10^19","About 3.1 × 10^11"]$lit$::jsonb, 0, $lit$Dividing 10^6 W by 3.2 × 10^-11 J gives about 3.1 × 10^16 per second.$lit$, 13, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["They cool the moderator","Absorbing neutrons reduces the number available, so the reaction rate can be held steady","They slow the neutrons without absorbing them","They reflect neutrons back into the fuel"]$lit$::jsonb, correct_option = 1, explanation = $lit$Lowering the rods deeper absorbs more neutrons and damps the chain reaction.$lit$,
      sort_order = 14, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why are control rods made of a neutron-absorbing material such as boron?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why are control rods made of a neutron-absorbing material such as boron?$lit$, $lit$["They cool the moderator","Absorbing neutrons reduces the number available, so the reaction rate can be held steady","They slow the neutrons without absorbing them","They reflect neutrons back into the fuel"]$lit$::jsonb, 1, $lit$Lowering the rods deeper absorbs more neutrons and damps the chain reaction.$lit$, 14, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["Enrichment removes the moderator","Uranium-238 absorbs too few neutrons","Natural uranium is mostly uranium-238, which does not sustain a chain reaction","Uranium-235 is too heavy to fission"]$lit$::jsonb, correct_option = 2, explanation = $lit$Raising the proportion of uranium-235 gives enough fissionable nuclei to keep the reaction going.$lit$,
      sort_order = 15, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why must the fuel in a reactor be enriched?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why must the fuel in a reactor be enriched?$lit$, $lit$["Enrichment removes the moderator","Uranium-238 absorbs too few neutrons","Natural uranium is mostly uranium-238, which does not sustain a chain reaction","Uranium-235 is too heavy to fission"]$lit$::jsonb, 2, $lit$Raising the proportion of uranium-235 gives enough fissionable nuclei to keep the reaction going.$lit$, 15, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["The splitting of a heavy nucleus","The emission of an alpha particle","The capture of a neutron by a heavy nucleus","The joining of two light nuclei into a heavier one, releasing energy"]$lit$::jsonb, correct_option = 3, explanation = $lit$Fusion powers the Sun, building helium from hydrogen and releasing binding energy.$lit$,
      sort_order = 16, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$What is nuclear fusion?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$What is nuclear fusion?$lit$, $lit$["The splitting of a heavy nucleus","The emission of an alpha particle","The capture of a neutron by a heavy nucleus","The joining of two light nuclei into a heavier one, releasing energy"]$lit$::jsonb, 3, $lit$Fusion powers the Sun, building helium from hydrogen and releasing binding energy.$lit$, 16, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["The nuclei must have enough kinetic energy to overcome their electrostatic repulsion","Because the strong force only exists when hot","To melt the container","To slow the nuclei down"]$lit$::jsonb, correct_option = 0, explanation = $lit$Both nuclei are positive, so they must approach within about a femtometre before the strong force wins.$lit$,
      sort_order = 17, difficulty = $lit$check$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why does fusion require very high temperatures?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why does fusion require very high temperatures?$lit$, $lit$["The nuclei must have enough kinetic energy to overcome their electrostatic repulsion","Because the strong force only exists when hot","To melt the container","To slow the nuclei down"]$lit$::jsonb, 0, $lit$Both nuclei are positive, so they must approach within about a femtometre before the strong force wins.$lit$, 17, $lit$check$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 5.6 × 10^-12 J","About 2.8 × 10^-12 J","About 1.8 × 10^-12 J","About 2.8 × 10^-13 J"]$lit$::jsonb, correct_option = 1, explanation = $lit$Multiplying 17.6 by 1.6 × 10^-13 gives about 2.8 × 10^-12 J.$lit$,
      sort_order = 18, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$The deuterium-tritium reaction releases 17.6 MeV. How much energy is that in joules, taking 1 MeV as 1.6 × 10^-13 J?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$The deuterium-tritium reaction releases 17.6 MeV. How much energy is that in joules, taking 1 MeV as 1.6 × 10^-13 J?$lit$, $lit$["About 5.6 × 10^-12 J","About 2.8 × 10^-12 J","About 1.8 × 10^-12 J","About 2.8 × 10^-13 J"]$lit$::jsonb, 1, $lit$Multiplying 17.6 by 1.6 × 10^-13 gives about 2.8 × 10^-12 J.$lit$, 18, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Hydrogen and helium-4","Plutonium-239 and boron","Deuterium and tritium","Uranium-235 and uranium-238"]$lit$::jsonb, correct_option = 2, explanation = $lit$The deuterium-tritium reaction has the lowest ignition temperature of the fusion reactions.$lit$,
      sort_order = 19, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Which fuels are used in the most accessible fusion reaction?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Which fuels are used in the most accessible fusion reaction?$lit$, $lit$["Hydrogen and helium-4","Plutonium-239 and boron","Deuterium and tritium","Uranium-235 and uranium-238"]$lit$::jsonb, 2, $lit$The deuterium-tritium reaction has the lowest ignition temperature of the fusion reactions.$lit$, 19, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["It needs no containment at all","It works at room temperature","It produces no neutrons","Its fuel is abundant and its waste is short-lived compared with fission products"]$lit$::jsonb, correct_option = 3, explanation = $lit$Deuterium is plentiful in seawater, and fusion produces no long-lived actinide waste.$lit$,
      sort_order = 20, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why is fusion attractive as an energy source?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why is fusion attractive as an energy source?$lit$, $lit$["It needs no containment at all","It works at room temperature","It produces no neutrons","Its fuel is abundant and its waste is short-lived compared with fission products"]$lit$::jsonb, 3, $lit$Deuterium is plentiful in seawater, and fusion produces no long-lived actinide waste.$lit$, 20, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["The plasma must be held at enormous temperature and density long enough for enough reactions to occur","The fuel is too heavy to confine","The reaction produces no energy","The strong force repels the nuclei"]$lit$::jsonb, correct_option = 0, explanation = $lit$Confinement, heating and instability all have to be solved at once, which is why fusion remains experimental.$lit$,
      sort_order = 21, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why is it difficult to sustain fusion in a reactor?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why is it difficult to sustain fusion in a reactor?$lit$, $lit$["The plasma must be held at enormous temperature and density long enough for enough reactions to occur","The fuel is too heavy to confine","The reaction produces no energy","The strong force repels the nuclei"]$lit$::jsonb, 0, $lit$Confinement, heating and instability all have to be solved at once, which is why fusion remains experimental.$lit$, 21, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["Its reactions are fission rather than fusion","Its enormous gravity confines the plasma, and quantum tunnelling lets some nuclei fuse below the classical threshold","The Sun has no electrostatic repulsion","Its fuel is heavier"]$lit$::jsonb, correct_option = 1, explanation = $lit$Tunnelling gives a small but sufficient chance of fusion at solar temperatures, and gravity holds it all together.$lit$,
      sort_order = 22, difficulty = $lit$exam$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$Why can the Sun fuse hydrogen at temperatures lower than a reactor needs?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$Why can the Sun fuse hydrogen at temperatures lower than a reactor needs?$lit$, $lit$["Its reactions are fission rather than fusion","Its enormous gravity confines the plasma, and quantum tunnelling lets some nuclei fuse below the classical threshold","The Sun has no electrostatic repulsion","Its fuel is heavier"]$lit$::jsonb, 1, $lit$Tunnelling gives a small but sufficient chance of fusion at solar temperatures, and gravity holds it all together.$lit$, 22, $lit$exam$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.2$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 1.3 × 10^17","About 6.4 × 10^13","About 6.3 × 10^16","About 3.1 × 10^16"]$lit$::jsonb, correct_option = 2, explanation = $lit$Dividing 2 × 10^6 W by 3.2 × 10^-11 J gives about 6.3 × 10^16 fissions per second.$lit$,
      sort_order = 23, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$A reactor delivers 2 MW with each fission releasing 3.2 × 10^-11 J. How many fissions occur each second?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$A reactor delivers 2 MW with each fission releasing 3.2 × 10^-11 J. How many fissions occur each second?$lit$, $lit$["About 1.3 × 10^17","About 6.4 × 10^13","About 6.3 × 10^16","About 3.1 × 10^16"]$lit$::jsonb, 2, $lit$Dividing 2 × 10^6 W by 3.2 × 10^-11 J gives about 6.3 × 10^16 fissions per second.$lit$, 23, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and t.slug = $lit$5-4-1$lit$
),
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = $lit$Nuclear Energy — Topic Questions$lit$),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = $lit$5.4.1.3$lit$),
upd as (
  update public.questions q
  set options = $lit$["About 17.6 MeV","About 88 MeV","About 0.28 MeV","About 3.5 MeV"]$lit$::jsonb, correct_option = 3, explanation = $lit$Dividing 17.6 MeV by the five nucleons involved gives about 3.5 MeV per nucleon.$lit$,
      sort_order = 24, difficulty = $lit$drill$lit$, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = $lit$A fusion reaction releases 17.6 MeV from five nucleons. What is the energy released per nucleon?$lit$
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, $lit$A fusion reaction releases 17.6 MeV from five nucleons. What is the energy released per nucleon?$lit$, $lit$["About 17.6 MeV","About 88 MeV","About 0.28 MeV","About 3.5 MeV"]$lit$::jsonb, 3, $lit$Dividing 17.6 MeV by the five nucleons involved gives about 3.5 MeV per nucleon.$lit$, 24, $lit$drill$lit$, (select id from st)
from z
where not exists (select 1 from upd);

delete from public.questions q
using public.quizzes z, public.topics t, public.subject_levels sl, public.subjects s
where q.quiz_id = z.id and z.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = $lit$physics-ial$lit$ and sl.level = $lit$A2$lit$ and z.title = $lit$Nuclear Energy — Topic Questions$lit$
  and q.question_text not in (
      $lit$What is the binding energy of a nucleus?$lit$,
      $lit$What is the mass defect of a nucleus?$lit$,
      $lit$Why does binding energy per nucleon peak near iron?$lit$,
      $lit$Taking 1 u as 931.5 MeV, what energy is released by a mass defect of 0.03 u?$lit$,
      $lit$A nucleus of nucleon number 120 has a binding energy of 480 MeV. What is its binding energy per nucleon?$lit$,
      $lit$Why does fusing two light nuclei release energy?$lit$,
      $lit$Why does splitting a heavy nucleus release energy?$lit$,
      $lit$Why does a mass defect appear as released energy?$lit$,
      $lit$What is nuclear fission?$lit$,
      $lit$What is a chain reaction?$lit$,
      $lit$What is the purpose of a moderator in a reactor?$lit$,
      $lit$Each fission releases about 200 MeV. Taking 1 MeV as 1.6 × 10^-13 J, what energy is that in joules?$lit$,
      $lit$How many fissions per second are needed to deliver 1 MW, at 3.2 × 10^-11 J each?$lit$,
      $lit$Why are control rods made of a neutron-absorbing material such as boron?$lit$,
      $lit$Why must the fuel in a reactor be enriched?$lit$,
      $lit$What is nuclear fusion?$lit$,
      $lit$Why does fusion require very high temperatures?$lit$,
      $lit$The deuterium-tritium reaction releases 17.6 MeV. How much energy is that in joules, taking 1 MeV as 1.6 × 10^-13 J?$lit$,
      $lit$Which fuels are used in the most accessible fusion reaction?$lit$,
      $lit$Why is fusion attractive as an energy source?$lit$,
      $lit$Why is it difficult to sustain fusion in a reactor?$lit$,
      $lit$Why can the Sun fuse hydrogen at temperatures lower than a reactor needs?$lit$,
      $lit$A reactor delivers 2 MW with each fission releasing 3.2 × 10^-11 J. How many fissions occur each second?$lit$,
      $lit$A fusion reaction releases 17.6 MeV from five nucleons. What is the energy released per nucleon?$lit$)
  and not exists (select 1 from public.question_bookmarks b where b.question_id = q.id)
  and not exists (select 1 from public.question_timings tm where tm.question_id = q.id);
