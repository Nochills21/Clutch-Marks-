-- Edexcel International GCSE syllabus statements for the twenty Wave 1 topics.
-- Generated from the Pearson 4MA1/4PH1/4CH1/4BI1/4CP0 specifications by
-- .freebuff/seed-edexcel-igcse-statements.cjs. Official codes, with -F/-H tier
-- suffixes on 4MA1 where Pearson reuses a code across tiers; no note-evidence
-- pre-check. Existing rows on these topics are removed first so a code that the
-- old synthetic set used cannot survive beside the new list.

begin;

delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and st.spec_code = $lit$4MA1$lit$
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in ($lit$numbers-and-the-number-system$lit$, $lit$equations-formulae-and-identities$lit$, $lit$geometry-and-trigonometry$lit$, $lit$statistics-and-probability$lit$)
  );

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.A-F$lit$, $lit$understand and use integers (positive, negative and zero)$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.B-F$lit$, $lit$understand place value$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.C-F$lit$, $lit$use directed numbers in practical situations$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.D-F$lit$, $lit$order integers$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.E-F$lit$, $lit$use the four rules of addition, subtraction, multiplication and division$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.F-F$lit$, $lit$use brackets and the hierarchy of operations$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.G-F$lit$, $lit$use the terms odd, even, prime numbers, factors and multiples$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.1.H-F$lit$, $lit$identify prime factors, common factors and common multiples$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.A-F$lit$, $lit$understand and use equivalent fractions, simplifying a fraction by cancelling common factors$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.B-F$lit$, $lit$understand and use mixed numbers and vulgar fractions$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.C-F$lit$, $lit$identify common denominators$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.D-F$lit$, $lit$order fractions and calculate a given fraction of a given quantity$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.E-F$lit$, $lit$express a given number as a fraction of another number$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.F-F$lit$, $lit$use common denominators to add and subtract fractions and mixed numbers$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.G-F$lit$, $lit$convert a fraction to a decimal or a percentage$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.H-F$lit$, $lit$understand and use unit fractions as multiplicative inverses$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.2.I-F$lit$, $lit$multiply and divide fractions and mixed numbers$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.A-F$lit$, $lit$use decimal notation$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.B-F$lit$, $lit$understand place value$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.C-F$lit$, $lit$order decimals$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.D-F$lit$, $lit$convert a decimal to a fraction or a percentage$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.E-F$lit$, $lit$recognise that a terminating decimal is a fraction$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.3.A-H$lit$, $lit$convert recurring decimals into fractions$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.A-F$lit$, $lit$identify square numbers and cube numbers$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.B-F$lit$, $lit$calculate squares, square roots, cubes and cube roots$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.C-F$lit$, $lit$use index notation and index laws for multiplication and division of positive and negative integer powers including zero$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.D-F$lit$, $lit$express integers as a product of powers of prime factors$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.E-F$lit$, $lit$find highest common factors (HCF) and lowest common multiples (LCM)$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.A-H$lit$, $lit$understand the meaning of surds$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.B-H$lit$, $lit$manipulate surds, including rationalising a denominator$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.4.C-H$lit$, $lit$use index laws to simplify and evaluate numerical expressions involving integer, fractional and negative powers$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.A-F$lit$, $lit$understand the definition of a set$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.B-F$lit$, $lit$use the set notation ∪, ∩, ∈ and ∉ (E = universal set, ∅ = empty set)$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.C-F$lit$, $lit$understand the concept of the universal set and the empty set and the symbols for these sets$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.D-F$lit$, $lit$understand and use the complement of a set$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.E-F$lit$, $lit$use Venn diagrams to represent sets$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.A-H$lit$, $lit$understand sets defined in algebraic terms, and understand and use subsets$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.B-H$lit$, $lit$use Venn diagrams to represent sets and the number of elements in sets$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.C-H$lit$, $lit$use the notation n(A) for the number of elements in the set A$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.5.D-H$lit$, $lit$use sets in practical situations$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.A-F$lit$, $lit$understand that percentage means number of parts per 100$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.B-F$lit$, $lit$express a given number as a percentage of another number$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.C-F$lit$, $lit$express a percentage as a fraction and as a decimal$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.D-F$lit$, $lit$understand the multiplicative nature of percentages as operators$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.E-F$lit$, $lit$solve simple percentage problems, including percentage increase and decrease$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.F-F$lit$, $lit$use reverse percentages$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.G-F$lit$, $lit$use compound interest and depreciation$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.A-H$lit$, $lit$use repeated percentage change$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.6.B-H$lit$, $lit$solve compound interest problems$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.7.A-F$lit$, $lit$use ratio notation, including reduction to its simplest form and its various links to fraction notation$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.7.B-F$lit$, $lit$divide a quantity in a given ratio or ratios$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 51
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.7.C-F$lit$, $lit$use the process of proportionality to evaluate unknown quantities$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 52
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.7.D-F$lit$, $lit$calculate an unknown quantity from quantities that vary in direct proportion$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 53
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.7.E-F$lit$, $lit$solve word problems about ratio and proportion$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 54
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.8.A-F$lit$, $lit$round integers to a given power of 10$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 55
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.8.B-F$lit$, $lit$round to a given number of significant figures or decimal places$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 56
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.8.C-F$lit$, $lit$identify upper and lower bounds where values are given to a degree of accuracy$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 57
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.8.D-F$lit$, $lit$use estimation to evaluate approximations to numerical calculations$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 58
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.8.A-H$lit$, $lit$solve problems using upper and lower bounds where values are given to a degree of accuracy$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 59
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.9.A-F$lit$, $lit$calculate with and interpret numbers in the form a × 10ⁿ where n is an integer and 1 ≤ a < 10$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 60
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.9.A-H$lit$, $lit$solve problems involving standard form$lit$, $lit$Numbers and the Number System$lit$, $lit$Higher$lit$, sl.id, t.id, 61
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.10.A-F$lit$, $lit$use and apply number in everyday personal, domestic or community life$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 62
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.10.B-F$lit$, $lit$carry out calculations using standard units of mass, length, area, volume and capacity$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 63
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.10.C-F$lit$, $lit$understand and carry out calculations using time, and carry out calculations using money, including converting between currencies$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 64
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$1.11.A-F$lit$, $lit$use a scientific electronic calculator to determine numerical results$lit$, $lit$Numbers and the Number System$lit$, $lit$Foundation$lit$, sl.id, t.id, 65
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$numbers-and-the-number-system$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.1.A-F$lit$, $lit$understand that symbols may be used to represent numbers in equations or variables in expressions and formulae$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.1.B-F$lit$, $lit$understand that algebraic expressions follow the generalised rules of arithmetic$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.1.C-F$lit$, $lit$use index notation for positive and negative integer powers (including zero)$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.1.D-F$lit$, $lit$use index laws in simple cases$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.1.A-H$lit$, $lit$use index notation involving fractional, negative and zero powers$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.A-F$lit$, $lit$evaluate expressions by substituting numerical values for letters$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.B-F$lit$, $lit$collect like terms$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.C-F$lit$, $lit$multiply a single term over a bracket$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.D-F$lit$, $lit$take out common factors$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.E-F$lit$, $lit$expand the product of two simple linear expressions$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.F-F$lit$, $lit$understand the concept of a quadratic expression and be able to factorise such expressions (limited to x² + bx + c)$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.A-H$lit$, $lit$expand the product of two or more linear expressions$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.B-H$lit$, $lit$understand the concept of a quadratic expression and be able to factorise such expressions$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.C-H$lit$, $lit$manipulate algebraic fractions where the numerator and/or the denominator can be numeric, linear or quadratic$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.D-H$lit$, $lit$complete the square for a given quadratic expression$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.2.E-H$lit$, $lit$use algebra to support and construct proofs$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.A-F$lit$, $lit$understand that a letter may represent an unknown number or a variable$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.B-F$lit$, $lit$use correct notational conventions for algebraic expressions and formulae$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.C-F$lit$, $lit$substitute positive and negative integers, decimals and fractions for words and letters in expressions and formulae$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.D-F$lit$, $lit$use formulae from mathematics and other real-life contexts expressed initially in words or diagrammatic form and convert to letters and symbols$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.E-F$lit$, $lit$derive a formula or expression$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.F-F$lit$, $lit$change the subject of a formula where the subject appears once$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.3.A-H$lit$, $lit$understand the process of manipulating formulae or equations to change the subject, to include cases where the subject may appear twice or a power of the subject occurs$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.4.A-F$lit$, $lit$solve linear equations, with integer or fractional coefficients, in one unknown in which the unknown appears on either side or both sides of the equation$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.4.B-F$lit$, $lit$set up simple linear equations from given data$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.5.A-H$lit$, $lit$set up problems involving direct or inverse proportion and relate algebraic solutions to graphical representation of the equations$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.6.A-F$lit$, $lit$calculate the exact solution of two simultaneous equations in two unknowns$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.6.A-H$lit$, $lit$calculate the exact solution of two simultaneous equations in two unknowns$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.6.B-H$lit$, $lit$interpret the equations as lines and the common solution as the point of intersection$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.7.A-F$lit$, $lit$solve quadratic equations by factorisation (limited to x² + bx + c = 0)$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.7.A-H$lit$, $lit$solve quadratic equations by factorisation$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.7.B-H$lit$, $lit$solve quadratic equations by using the quadratic formula or completing the square$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.7.C-H$lit$, $lit$form and solve quadratic equations from data given in a context$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.7.D-H$lit$, $lit$solve simultaneous equations in two unknowns, one equation being linear and the other being quadratic$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.A-F$lit$, $lit$understand and use the symbols >, <, ≥ and ≤$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.B-F$lit$, $lit$understand and use the convention for open and closed intervals on a number line$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.C-F$lit$, $lit$solve simple linear inequalities in one variable and represent the solution set on a number line$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.D-F$lit$, $lit$represent simple linear inequalities on rectangular Cartesian graphs$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.E-F$lit$, $lit$identify regions on rectangular Cartesian graphs defined by simple linear inequalities$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Foundation$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.A-H$lit$, $lit$solve quadratic inequalities in one unknown and represent the solution set on a number line$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$2.8.B-H$lit$, $lit$identify harder examples of regions defined by linear inequalities$lit$, $lit$Equations, Formulae and Identities$lit$, $lit$Higher$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$equations-formulae-and-identities$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.1.A-F$lit$, $lit$distinguish between acute, obtuse, reflex and right angles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.1.B-F$lit$, $lit$use angle properties of intersecting lines, parallel lines and angles on a straight line$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.1.C-F$lit$, $lit$understand the exterior angle of a triangle property and the angle sum of a triangle property$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.1.D-F$lit$, $lit$understand the terms isosceles, equilateral and right-angled triangles and the angle properties of these triangles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.A-F$lit$, $lit$recognise and give the names of polygons$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.B-F$lit$, $lit$understand and use the term quadrilateral and the angle sum property of quadrilaterals$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.C-F$lit$, $lit$understand and use the properties of the parallelogram, rectangle, square, rhombus, trapezium and kite$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.D-F$lit$, $lit$understand the term regular polygon and calculate interior and exterior angles of regular polygons$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.E-F$lit$, $lit$understand and use the angle sum of polygons$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.F-F$lit$, $lit$understand congruence as meaning the same shape and size$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.2.G-F$lit$, $lit$understand that two or more polygons with the same shape and size are said to be congruent to each other$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.3.A-F$lit$, $lit$identify any lines of symmetry and the order of rotational symmetry of a given two-dimensional figure$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.A-F$lit$, $lit$interpret scales on a range of measuring instruments$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.B-F$lit$, $lit$calculate time intervals in terms of the 24-hour and the 12-hour clock$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.C-F$lit$, $lit$make sensible estimates of a range of measures$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.D-F$lit$, $lit$understand angle measure including three-figure bearings$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.E-F$lit$, $lit$measure an angle to the nearest degree$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.F-F$lit$, $lit$understand and use the relationship between average speed, distance and time$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.4.G-F$lit$, $lit$use compound measure such as speed, density and pressure$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.5.A-F$lit$, $lit$measure and draw lines to the nearest millimetre$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.5.B-F$lit$, $lit$construct triangles and other two-dimensional shapes using a combination of a ruler, a protractor and compasses$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.5.C-F$lit$, $lit$solve problems using scale drawings$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.5.D-F$lit$, $lit$use straight edge and compasses to: (i) construct the perpendicular bisector of a line segment (ii) construct the bisector of an angle$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.6.A-F$lit$, $lit$recognise the terms centre, radius, chord, diameter, circumference, tangent, arc, sector and segment of a circle$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.6.B-F$lit$, $lit$understand chord and tangent properties of circles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.6.A-H$lit$, $lit$understand and use the internal and external intersecting chord properties$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.6.B-H$lit$, $lit$recognise the term cyclic quadrilateral$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.6.C-H$lit$, $lit$understand and use angle properties of the circle including: (i) the angle subtended by an arc at the centre of a circle is twice the angle subtended at any point on the remaining part of the circumference (ii) the angle subtended at the circumference by a diameter is a right angle (iii) angles in the same segment are equal (iv) the sum of the opposite angles of a cyclic quadrilateral is 180° (v) the alternate segment theorem$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.7.A-F$lit$, $lit$give informal reasons, where required, when arriving at numerical solutions to geometrical problems$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.7.A-H$lit$, $lit$provide reasons, using standard geometrical statements, to support numerical values for angles obtained in any geometrical context involving lines, polygons and circles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.A-F$lit$, $lit$know, understand and use Pythagoras' theorem in two dimensions$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.B-F$lit$, $lit$know, understand and use sine, cosine and tangent of acute angles to determine lengths and angles of a right-angled triangle$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.C-F$lit$, $lit$apply trigonometrical methods to solve problems in two dimensions$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.A-H$lit$, $lit$understand and use sine, cosine and tangent of obtuse angles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.B-H$lit$, $lit$understand and use angles of elevation and depression$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.C-H$lit$, $lit$understand and use the sine and cosine rules for any triangle$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.D-H$lit$, $lit$use Pythagoras' theorem in three dimensions$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.E-H$lit$, $lit$understand and use the formula ½ab sin C for the area of a triangle$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.8.F-H$lit$, $lit$apply trigonometrical methods to solve problems in three dimensions, including finding the angle between a line and a plane$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.A-F$lit$, $lit$convert measurements within the metric system to include linear and area units$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.B-F$lit$, $lit$find the perimeter of shapes made from triangles and rectangles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.C-F$lit$, $lit$find the area of simple shapes using the formulae for the areas of triangles and rectangles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.D-F$lit$, $lit$find the area of parallelograms and trapezia$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.E-F$lit$, $lit$find circumferences and areas of circles using relevant formulae; find perimeters and areas of semicircles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.9.A-H$lit$, $lit$find perimeters and areas of sectors of circles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.A-F$lit$, $lit$recognise and give the names of solids$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.B-F$lit$, $lit$understand the terms face, edge and vertex in the context of 3D solids$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.C-F$lit$, $lit$find the surface area of simple shapes using the area formulae for triangles and rectangles$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.D-F$lit$, $lit$find the surface area of a cylinder$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.E-F$lit$, $lit$find the volume of prisms, including cuboids and cylinders, using an appropriate formula$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.F-F$lit$, $lit$convert between units of volume within the metric system$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 51
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.10.A-H$lit$, $lit$find the surface area and volume of a sphere and a right circular cone using relevant formulae$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 52
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.11.A-F$lit$, $lit$understand and use the geometrical properties that similar figures have corresponding lengths in the same ratio but corresponding angles remain unchanged$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 53
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.11.B-F$lit$, $lit$use and interpret maps and scale drawings$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Foundation$lit$, sl.id, t.id, 54
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.11.A-H$lit$, $lit$understand that areas of similar figures are in the ratio of the square of corresponding sides$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 55
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.11.B-H$lit$, $lit$understand that volumes of similar figures are in the ratio of the cube of corresponding sides$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 56
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$4.11.C-H$lit$, $lit$use areas and volumes of similar figures in solving problems$lit$, $lit$Geometry and Trigonometry$lit$, $lit$Higher$lit$, sl.id, t.id, 57
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$geometry-and-trigonometry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.A-F$lit$, $lit$use different methods of presenting data$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.B-F$lit$, $lit$use appropriate methods of tabulation to enable the construction of statistical diagrams$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.C-F$lit$, $lit$interpret statistical diagrams$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.A-H$lit$, $lit$construct and interpret histograms$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.B-H$lit$, $lit$construct cumulative frequency diagrams from tabulated data$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.1.C-H$lit$, $lit$use cumulative frequency diagrams$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.A-F$lit$, $lit$understand the concept of average$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.B-F$lit$, $lit$calculate the mean, median, mode and range for a discrete data set$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.C-F$lit$, $lit$calculate an estimate for the mean for grouped data$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.D-F$lit$, $lit$identify the modal class for grouped data$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.A-H$lit$, $lit$estimate the median from a cumulative frequency diagram$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.B-H$lit$, $lit$understand the concept of a measure of spread$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.C-H$lit$, $lit$find the interquartile range from a discrete data set$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.2.D-H$lit$, $lit$estimate the interquartile range from a cumulative frequency diagram$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.A-F$lit$, $lit$understand the language of probability$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.B-F$lit$, $lit$understand and use the probability scale$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.C-F$lit$, $lit$understand and use estimates or measures of probability from theoretical models$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.D-F$lit$, $lit$find probabilities from a Venn diagram$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.E-F$lit$, $lit$understand the concepts of a sample space and an event, and how the probability of an event happening can be determined from the sample space$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.F-F$lit$, $lit$list all the outcomes for single events and for two successive events in a systematic way$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.G-F$lit$, $lit$estimate probabilities from previously collected data$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.H-F$lit$, $lit$calculate the probability of the complement of an event happening$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.I-F$lit$, $lit$use the addition rule of probability for mutually exclusive events$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.J-F$lit$, $lit$understand and use the term expected frequency$lit$, $lit$Statistics and Probability$lit$, $lit$Foundation$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.A-H$lit$, $lit$draw and use tree diagrams$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.B-H$lit$, $lit$determine the probability that two or more independent events will occur$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.C-H$lit$, $lit$use simple conditional probability when combining events$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4MA1$lit$, 'IGCSE', $lit$6.3.D-H$lit$, $lit$apply probability to simple problems$lit$, $lit$Statistics and Probability$lit$, $lit$Higher$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$statistics-and-probability$lit$;

delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and st.spec_code = $lit$4PH1$lit$
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in ($lit$forces-and-motion$lit$, $lit$electricity$lit$, $lit$waves$lit$, $lit$solids-liquids-and-gases$lit$)
  );

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.1$lit$, $lit$use the following units: kilogram (kg), metre (m), metre/second (m/s), metre/second² (m/s²), newton (N), second (s) and newton/kilogram (N/kg)$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.2P$lit$, $lit$use the following units: newton metre (Nm), kilogram metre/second (kg m/s)$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.3$lit$, $lit$plot and explain distance-time graphs$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.4$lit$, $lit$know and use the relationship between average speed, distance moved and time taken$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.5$lit$, $lit$practical: investigate the motion of everyday objects such as toy cars or tennis balls$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.6$lit$, $lit$know and use the relationship between acceleration, change in velocity and time taken$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.7$lit$, $lit$plot and explain velocity-time graphs$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.8$lit$, $lit$determine acceleration from the gradient of a velocity-time graph$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.9$lit$, $lit$determine the distance travelled from the area between a velocity-time graph and the time axis$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.10$lit$, $lit$use the relationship between final speed, initial speed, acceleration and distance moved: (final speed)² = (initial speed)² + (2 × acceleration × distance moved)$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.11$lit$, $lit$describe the effects of forces between bodies such as changes in speed, shape or direction$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.12$lit$, $lit$identify different types of force such as gravitational or electrostatic$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.13$lit$, $lit$understand how vector quantities differ from scalar quantities$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.14$lit$, $lit$understand that force is a vector quantity$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.15$lit$, $lit$calculate the resultant force of forces that act along a line$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.16$lit$, $lit$know that friction is a force that opposes motion$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.17$lit$, $lit$know and use the relationship between unbalanced force, mass and acceleration: force = mass × acceleration$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.18$lit$, $lit$know and use the relationship between weight, mass and gravitational field strength: weight = mass × gravitational field strength$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.19$lit$, $lit$know that the stopping distance of a vehicle is made up of the sum of the thinking distance and the braking distance$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.20$lit$, $lit$describe the factors affecting vehicle stopping distance, including speed, mass, road condition and reaction time$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.21$lit$, $lit$describe the forces acting on falling objects (and explain why falling objects reach a terminal velocity)$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.22$lit$, $lit$practical: investigate how extension varies with applied force for helical springs, metal wires and rubber bands$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.23$lit$, $lit$know that the initial linear region of a force-extension graph is associated with Hooke's law$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.24$lit$, $lit$describe elastic behaviour as the ability of a material to recover its original shape after the forces causing deformation have been removed$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.25P$lit$, $lit$know and use the relationship between momentum, mass and velocity: momentum = mass × velocity$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.26P$lit$, $lit$use the idea of momentum to explain safety features$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.27P$lit$, $lit$use the conservation of momentum to calculate the mass, velocity or momentum of objects$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.28P$lit$, $lit$use the relationship between force, change in momentum and time taken: force = change in momentum ÷ time taken$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.29P$lit$, $lit$demonstrate an understanding of Newton's third law$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.30P$lit$, $lit$know and use the relationship between the moment of a force and its perpendicular distance from the pivot: moment = force × perpendicular distance from the pivot$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.31P$lit$, $lit$know that the weight of a body acts through its centre of gravity$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.32P$lit$, $lit$use the principle of moments for a simple system of parallel forces acting in one plane$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$1.33P$lit$, $lit$understand how the upward forces on a light beam, supported at its ends, vary with the position of a heavy object placed on the beam$lit$, $lit$Forces and Motion$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$forces-and-motion$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.1$lit$, $lit$use the following units: ampere (A), coulomb (C), joule (J), ohm (Ω), second (s), volt (V) and watt (W)$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.2$lit$, $lit$understand how the use of insulation, double insulation, earthing, fuses and circuit breakers protects the device or user in a range of domestic appliances$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.3$lit$, $lit$understand why a current in a resistor results in the electrical transfer of energy and an increase in temperature, and how this can be used in a variety of domestic contexts$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.4$lit$, $lit$know and use the relationship between power, current and voltage: power = current × voltage; apply the relationship to the selection of appropriate fuses$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.5$lit$, $lit$use the relationship between energy transferred, current, voltage and time: energy transferred = current × voltage × time$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.6$lit$, $lit$know the difference between mains electricity being alternating current (a.c.) and direct current (d.c.) being supplied by a cell or battery$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.7$lit$, $lit$explain why a series or parallel circuit is more appropriate for particular applications, including domestic lighting$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.8$lit$, $lit$understand how the current in a series circuit depends on the applied voltage and the number and nature of other components$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.9$lit$, $lit$describe how current varies with voltage in wires, resistors, metal filament lamps and diodes, and how to investigate this experimentally$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.10$lit$, $lit$describe the qualitative effect of changing resistance on the current in a circuit$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.11$lit$, $lit$describe the qualitative variation of resistance of light-dependent resistors (LDRs) with illumination and thermistors with temperature$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.12$lit$, $lit$know that lamps and LEDs can be used to indicate the presence of a current in a circuit$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.13$lit$, $lit$know and use the relationship between voltage, current and resistance: voltage = current × resistance$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.14$lit$, $lit$know that current is the rate of flow of charge$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.15$lit$, $lit$know and use the relationship between charge, current and time: charge = current × time$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.16$lit$, $lit$know that electric current in solid metallic conductors is a flow of negatively charged electrons$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.17$lit$, $lit$understand why current is conserved at a junction in a circuit$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.18$lit$, $lit$know that the voltage across two components connected in parallel is the same$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.19$lit$, $lit$calculate the currents, voltages and resistances of two resistive components connected in a series circuit$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.20$lit$, $lit$know that: voltage is the energy transferred per unit charge passed; the volt is a joule per coulomb$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.21$lit$, $lit$know and use the relationship between energy transferred, charge and voltage: energy transferred = charge × voltage$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.22P$lit$, $lit$identify common materials that are electrical conductors or insulators, including metals and plastics$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.23P$lit$, $lit$practical: investigate how insulating materials can be charged by friction$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.24P$lit$, $lit$explain how positive and negative electrostatic charges are produced on materials by the loss and gain of electrons$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.25P$lit$, $lit$know that there are forces of attraction between unlike charges and forces of repulsion between like charges$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.26P$lit$, $lit$explain electrostatic phenomena in terms of the movement of electrons$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.27P$lit$, $lit$explain the potential dangers of electrostatic charges, e.g. when fuelling aircraft and tankers$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$2.28P$lit$, $lit$explain some uses of electrostatic charges, e.g. in photocopiers and inkjet printers$lit$, $lit$Electricity$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$electricity$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.1$lit$, $lit$use the following units: degree (°), hertz (Hz), metre (m), metre/second (m/s) and second (s)$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.2$lit$, $lit$explain the difference between longitudinal and transverse waves$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.3$lit$, $lit$know the definitions of amplitude, wavefront, frequency, wavelength and period of a wave$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.4$lit$, $lit$know that waves transfer energy and information without transferring matter$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.5$lit$, $lit$know and use the relationship between the speed, frequency and wavelength of a wave: wave speed = frequency × wavelength$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.6$lit$, $lit$use the relationship between frequency and time period: frequency time period = T f =$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.7$lit$, $lit$use the above relationships in different contexts, including sound waves and electromagnetic waves$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.8$lit$, $lit$explain why there is a change in the observed frequency and wavelength of a wave when its source is moving relative to an observer and that this is known as the Doppler effect$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.9$lit$, $lit$explain that all waves can be reflected and refracted$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.10$lit$, $lit$know that light is part of a continuous electromagnetic spectrum that includes radio, microwave, infrared, visible, ultraviolet, X-ray and gamma ray radiations, and that all these waves travel at the same speed in free space$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.11$lit$, $lit$know the order of the electromagnetic spectrum in terms of decreasing wavelength and increasing frequency, including the colours of the visible spectrum$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.12$lit$, $lit$explain some of the uses of electromagnetic radiations, including: radio waves: broadcasting and communications; microwaves: cooking and satellite transmissions; infrared: heaters and night vision equipment; visible light: optical fibres and photography; ultraviolet: fluorescent lamps; X-rays: observing the internal structure of objects and materials, including for medical applications; gamma rays: sterilising food and medical equipment$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.13$lit$, $lit$explain the detrimental effects of excessive exposure of the human body to electromagnetic waves, including: microwaves: internal heating of body tissue; infrared: skin burns; ultraviolet: damage to surface cells and blindness; gamma rays: cancer, mutation and describe simple protective measures against the risks$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.14$lit$, $lit$know that light waves are transverse waves and that they can be reflected and refracted$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.15$lit$, $lit$use the law of reflection (the angle of incidence equals the angle of reflection)$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.16$lit$, $lit$draw ray diagrams to illustrate reflection and refraction$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.17$lit$, $lit$practical: investigate the refraction of light, using rectangular blocks, semi-circular blocks and triangular prisms$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.18$lit$, $lit$know and use the relationship between refractive index, angle of incidence and angle of refraction: refractive index = sin i ÷ sin r$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.19$lit$, $lit$practical: investigate the refractive index of glass, using a glass block$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.20$lit$, $lit$describe the role of total internal reflection in transmitting information along optical fibres and in prisms$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.21$lit$, $lit$explain the meaning of critical angle c$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.22$lit$, $lit$know and use the relationship between critical angle and refractive index: sin c = 1 ÷ n$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.23$lit$, $lit$know that sound waves are longitudinal waves that can be reflected and refracted$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.24P$lit$, $lit$know that the frequency range for human hearing is 20-20000Hz$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.25P$lit$, $lit$practical: investigate the speed of sound in air$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.26P$lit$, $lit$understand how an oscilloscope and microphone can be used to display a sound wave$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.27P$lit$, $lit$practical: investigate the frequency of a sound wave using an oscilloscope$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.28P$lit$, $lit$understand how the pitch of a sound relates to the frequency of vibration of the source$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$3.29P$lit$, $lit$understand how the loudness of a sound relates to the amplitude of vibration of the source$lit$, $lit$Waves$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$waves$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.1$lit$, $lit$use the following units: degree Celsius (°C), Kelvin (K), joule (J), kilogram (kg), kilogram/metre3 (kg/m³), metre (m), metre2 (m2), metre3 (m3), metre/second (m/s), metre/second² (m/s²), newton (N) and pascal (Pa)$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.2P$lit$, $lit$use the following unit: joules/kilogram degree Celsius (J/kg °C)$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.3$lit$, $lit$know and use the relationship between density, mass and volume: density = mass ÷ volume$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.4$lit$, $lit$practical: investigate density using direct measurements of mass and volume$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.5$lit$, $lit$know and use the relationship between pressure, force and area: pressure = force ÷ area$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.6$lit$, $lit$understand how the pressure at a point in a gas or liquid at rest acts equally in all directions$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.7$lit$, $lit$know and use the relationship for pressure difference: pressure difference = height × density × gravitational field strength$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.8P$lit$, $lit$explain why heating a system will change the energy stored within the system and raise its temperature or produce changes of state$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.9P$lit$, $lit$describe the changes that occur when a solid melts to form a liquid, and when a liquid evaporates or boils to form a gas$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.10P$lit$, $lit$describe the arrangement and motion of particles in solids, liquids and gases$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.11P$lit$, $lit$practical: obtain a temperature-time graph to show the constant temperature during a change of state$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.12P$lit$, $lit$know that specific heat capacity is the energy required to change the temperature of an object by one degree Celsius per kilogram of mass (J/kg °C)$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.13P$lit$, $lit$use the equation: change in thermal energy = mass × specific heat capacity × change in temperature$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.14P$lit$, $lit$practical: investigate the specific heat capacity of materials including water and some solids$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.15$lit$, $lit$explain how molecules in a gas have random motion and that they exert a force, and hence a pressure, on the walls of a container$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.16$lit$, $lit$understand why there is an absolute zero of temperature, which is -273°C$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.17$lit$, $lit$describe the Kelvin scale of temperature and be able to convert between the Kelvin and Celsius scales$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.18$lit$, $lit$understand why an increase in temperature results in an increase in the average speed of gas molecules$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.19$lit$, $lit$know that the Kelvin temperature of a gas is proportional to the average kinetic energy of its molecules$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.20$lit$, $lit$explain, for a fixed amount of gas, the qualitative relationship between: pressure and volume at constant temperature; pressure and Kelvin temperature at constant volume$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.21$lit$, $lit$use the relationship between the pressure and Kelvin temperature of a fixed mass of gas at constant volume: p ÷ T = constant$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4PH1$lit$, 'IGCSE', $lit$5.22$lit$, $lit$use the relationship between the pressure and volume of a fixed mass of gas at constant temperature: p × V = constant$lit$, $lit$Solids, Liquids and Gases$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$physics-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$solids-liquids-and-gases$lit$;

delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and st.spec_code = $lit$4CH1$lit$
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in ($lit$principles-of-chemistry$lit$, $lit$inorganic-chemistry$lit$, $lit$physical-chemistry$lit$, $lit$organic-chemistry$lit$)
  );

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.1$lit$, $lit$understand the three states of matter in terms of the arrangement, movement and energy of the particles$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.2$lit$, $lit$understand the interconversions between the three states of matter in terms of: the names of the interconversions; how they are achieved; the changes in arrangement, movement and energy of the particles.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.3$lit$, $lit$understand how the results of experiments involving the dilution of coloured solutions and diffusion of gases can be explained$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.4$lit$, $lit$know what is meant by the terms: solvent; solute; solution; saturated solution.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.5C$lit$, $lit$know what is meant by the term solubility in the units g per 100 g of solvent$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.6C$lit$, $lit$understand how to plot and interpret solubility curves$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.7C$lit$, $lit$practical: investigate the solubility of a solid in water at a specific temperature$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.8$lit$, $lit$understand how to classify a substance as an element, compound or mixture$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.9$lit$, $lit$understand that a pure substance has a fixed melting and boiling point, but that a mixture may melt or boil over a range of temperatures$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.10$lit$, $lit$describe these experimental techniques for the separation of mixtures: simple distillation; fractional distillation; filtration; crystallisation; paper chromatography.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.11$lit$, $lit$understand how a chromatogram provides information about the composition of a mixture$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.12$lit$, $lit$understand how to use the calculation of Rf values to identify the components of a mixture$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.13$lit$, $lit$practical: investigate paper chromatography using inks/food colourings$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.14$lit$, $lit$know what is meant by the terms atom and molecule$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.15$lit$, $lit$know the structure of an atom in terms of the positions, relative masses and relative charges of sub-atomic particles$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.16$lit$, $lit$know what is meant by the terms atomic number, mass number, isotopes and relative atomic mass (Ar)$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.17$lit$, $lit$be able to calculate the relative atomic mass of an element (Ar ) from isotopic abundances$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.18$lit$, $lit$understand how elements are arranged in the Periodic Table: in order of atomic number; in groups and periods.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.19$lit$, $lit$understand how to deduce the electronic configurations of the first 20 elements from their positions in the Periodic Table$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.20$lit$, $lit$understand how to use electrical conductivity and the acid-base character of oxides to classify elements as metals or non-metals$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.21$lit$, $lit$identify an element as a metal or a non-metal according to its position in the Periodic Table$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.22$lit$, $lit$understand how the electronic configuration of a main group element is related to its position in the Periodic Table$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.23$lit$, $lit$understand why elements in the same group of the Periodic Table have similar chemical properties$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.24$lit$, $lit$understand why the noble gases (Group 0) do not readily react$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.25$lit$, $lit$write word equations and balanced chemical equations (including state symbols): for reactions studied in this specification; for unfamiliar reactions where suitable information is provided.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.26$lit$, $lit$calculate relative formula masses (including relative molecular masses) (Mr ) from relative atomic masses (Ar )$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.27$lit$, $lit$know that the mole (mol) is the unit for the amount of a substance$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.28$lit$, $lit$understand how to carry out calculations involving amount of substance, relative atomic mass (Ar ) and relative formula mass (Mr )$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.29$lit$, $lit$calculate reacting masses using experimental data and chemical equations$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.30$lit$, $lit$calculate percentage yield$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.31$lit$, $lit$understand how the formulae of simple compounds can be obtained experimentally, including metal oxides, water and salts containing water of crystallisation$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.32$lit$, $lit$know what is meant by the terms empirical formula and molecular formula$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.33$lit$, $lit$calculate empirical and molecular formulae from experimental data$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.34C$lit$, $lit$understand how to carry out calculations involving amount of substance, volume and concentration (in mol/dm3) of solution$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.35C$lit$, $lit$understand how to carry out calculations involving gas volumes and the molar volume of a gas (24dm3 and 24000cm3 at room temperature and pressure (rtp))$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.36$lit$, $lit$practical: know how to determine the formula of a metal oxide by combustion (e.g. magnesium oxide) or by reduction (e.g. copper(II) oxide)$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.37$lit$, $lit$understand how ions are formed by electron loss or gain$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.38$lit$, $lit$know the charges of these ions: metals in Groups 1, 2 and 3; non-metals in Groups 5, 6 and 7; Ag+, Cu2+, Fe2+, Fe3+, Pb2+, Zn2+; hydrogen (H+), hydroxide (OH-), ammonium (NH4+), carbonate (CO3²-), nitrate (NO3-), sulfate (SO4²-).$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.39$lit$, $lit$write formulae for compounds formed between the ions listed above$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.40$lit$, $lit$draw dot-and-cross diagrams to show the formation of ionic compounds by electron transfer, limited to combinations of elements from Groups 1, 2, 3 and 5, 6, 7 only outer electrons need be shown$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.41$lit$, $lit$understand ionic bonding in terms of electrostatic attractions$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.42$lit$, $lit$understand why compounds with giant ionic lattices have high melting and boiling points$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.43$lit$, $lit$know that ionic compounds do not conduct electricity when solid, but do conduct electricity when molten and in aqueous solution$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.44$lit$, $lit$know that a covalent bond is formed between atoms by the sharing of a pair of electrons$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.45$lit$, $lit$understand covalent bonds in terms of electrostatic attractions$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.46$lit$, $lit$understand how to use dot-and-cross diagrams to represent covalent bonds in: diatomic molecules, including hydrogen, oxygen, nitrogen, halogens and hydrogen halides; inorganic molecules including water, ammonia and carbon dioxide; organic molecules containing up to two carbon atoms, including methane, ethane, ethene and those containing halogen atoms.$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.47$lit$, $lit$explain why substances with a simple molecular structures are gases or liquids, or solids with low melting and boiling points the term intermolecular forces of attraction can be used to represent all forces between molecules$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.48$lit$, $lit$explain why the melting and boiling points of substances with simple molecular structures increase, in general, with increasing relative molecular mass$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.49$lit$, $lit$explain why substances with giant covalent structures are solids with high melting and boiling points$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.50$lit$, $lit$explain how the structures of diamond, graphite and C60 fullerene influence their physical properties, including electrical conductivity and hardness$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.51$lit$, $lit$know that covalent compounds do not usually conduct electricity$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 51
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.52C$lit$, $lit$know how to represent a metallic lattice by a 2-D diagram$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 52
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.53C$lit$, $lit$understand metallic bonding in terms of electrostatic attractions$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 53
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.54C$lit$, $lit$explain typical physical properties of metals, including electrical conductivity and malleability$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 54
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.55C$lit$, $lit$understand why covalent compounds do not conduct electricity$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 55
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.56C$lit$, $lit$understand why ionic compounds conduct electricity only when molten or in aqueous solution$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 56
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.57C$lit$, $lit$know that anion and cation are terms used to refer to negative and positive ions respectively$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 57
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.58C$lit$, $lit$describe experiments to investigate electrolysis, using inert electrodes, of molten compounds (including lead(II) bromide) and aqueous solutions (including sodium chloride, dilute sulfuric acid and copper(II) sulfate) and to predict the products$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 58
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.59C$lit$, $lit$write ionic half-equations representing the reactions at the electrodes during electrolysis and understand why these reactions are classified as oxidation or reduction$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 59
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$1.60C$lit$, $lit$practical: investigate the electrolysis of aqueous solutions$lit$, $lit$Principles of Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 60
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$principles-of-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.1$lit$, $lit$understand how the similarities in the reactions of these elements with water provide evidence for their recognition as a family of elements$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.2$lit$, $lit$understand how the differences between the reactions of these elements with air and water provide evidence for the trend in reactivity in Group 1$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.3$lit$, $lit$use knowledge of trends in Group 1 to predict the properties of other alkali metals$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.4C$lit$, $lit$explain the trend in reactivity in Group 1 in terms of electronic configurations$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.5$lit$, $lit$know the colours, physical states (at room temperature) and trends in physical properties of these elements$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.6$lit$, $lit$use knowledge of trends in Group 7 to predict the properties of other halogens$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.7$lit$, $lit$understand how displacement reactions involving halogens and halides provide evidence for the trend in reactivity in Group 7$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.8C$lit$, $lit$explain the trend in reactivity in Group 7 in terms of electronic configurations$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.9$lit$, $lit$know the approximate percentages by volume of the four most abundant gases in dry air$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.10$lit$, $lit$understand how to determine the percentage by volume of oxygen in air using experiments involving the reactions of metals (e.g. iron) and non-metals (e.g. phosphorus) with air$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.11$lit$, $lit$describe the combustion of elements in oxygen, including magnesium, hydrogen and sulfur$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.12$lit$, $lit$describe the formation of carbon dioxide from the thermal decomposition of metal carbonates, including copper(II) carbonate$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.13$lit$, $lit$know that carbon dioxide is a greenhouse gas and that increasing amounts in the atmosphere may contribute to climate change$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.14$lit$, $lit$practical: determine the approximate percentage by volume of oxygen in air using a metal or a non-metal$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.15$lit$, $lit$understand how metals can be arranged in a reactivity series based on their reactions with: water; dilute hydrochloric or sulfuric acid.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.16$lit$, $lit$understand how metals can be arranged in a reactivity series based on their displacement reactions between: metals and metal oxides; metals and aqueous solutions of metal salts.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.17$lit$, $lit$know the order of reactivity of these metals: potassium, sodium, lithium, calcium, magnesium, aluminium, zinc, iron, copper, silver, gold$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.18$lit$, $lit$know the conditions under which iron rusts$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.19$lit$, $lit$understand how the rusting of iron may be prevented by: barrier methods; galvanising; sacrificial protection.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.20$lit$, $lit$understand the terms: oxidation; reduction; redox; oxidising agent; reducing agent in terms of gain or loss of oxygen and loss or gain of electrons.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.21$lit$, $lit$practical: investigate reactions between dilute hydrochloric and sulfuric acids and metals (e.g. magnesium, zinc and iron)$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.22C$lit$, $lit$know that most metals are extracted from ores found in the Earth's crust and that unreactive metals are often found as the uncombined element$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.23C$lit$, $lit$explain how the method of extraction of a metal is related to its position in the reactivity series, illustrated by carbon extraction for iron and electrolysis for aluminium$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.24C$lit$, $lit$be able to comment on a metal extraction process, given appropriate information detailed knowledge of the processes used in the extraction of a specific metal is not required$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.25C$lit$, $lit$explain the uses of aluminium, copper, iron and steel in terms of their properties the types of steel will be limited to low-carbon (mild), high-carbon and stainless$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.26C$lit$, $lit$know that an alloy is a mixture of a metal and one or more elements, usually other metals or carbon$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.27C$lit$, $lit$explain why alloys are harder than pure metals$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.28$lit$, $lit$describe the use of litmus, phenolphthalein and methyl orange to distinguish between acidic and alkaline solutions$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.29$lit$, $lit$understand how to use the pH scale, from 0-14, can be used to classify solutions as strongly acidic (0-3), weakly acidic (4-6), neutral (7), weakly alkaline (8-10) and strongly alkaline (11-14)$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.30$lit$, $lit$describe the use of universal indicator to measure the approximate pH value of an aqueous solution$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.31$lit$, $lit$know that acids in aqueous solution are a source of hydrogen ions and alkalis in a aqueous solution are a source of hydroxide ions$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.32$lit$, $lit$know that alkalis can neutralise acids$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.33C$lit$, $lit$describe how to carry out an acid-alkali titration$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.34$lit$, $lit$know the general rules for predicting the solubility of ionic compounds in water: common sodium, potassium and ammonium compounds are soluble; all nitrates are soluble; common chlorides are soluble, except those of silver and lead(II); common sulfates are soluble, except for those of barium, calcium and lead(II); common carbonates are insoluble, except for those of sodium, potassium and ammonium; common hydroxides are insoluble except for those of sodium, potassium and calcium (calcium hydroxide is slightly soluble).$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.35$lit$, $lit$understand acids and bases in terms of proton transfer$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.36$lit$, $lit$understand that an acid is a proton donor and a base is a proton acceptor$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.37$lit$, $lit$describe the reactions of hydrochloric acid, sulfuric acid and nitric acid with metals, bases and metal carbonates (excluding the reactions between nitric acid and metals) to form salts$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.38$lit$, $lit$know that metal oxides, metal hydroxides and ammonia can act as bases, and that alkalis are bases that are soluble in water$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.39$lit$, $lit$describe an experiment to prepare a pure, dry sample of a soluble salt, starting from an insoluble reactant$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.40C$lit$, $lit$describe an experiment to prepare a pure, dry sample of a soluble salt, starting from an acid and alkali$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.41C$lit$, $lit$describe an experiment to prepare a pure, dry sample of an insoluble salt, starting from two soluble reactants$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.42$lit$, $lit$practical: prepare a sample of pure, dry hydrated copper(II) sulfate crystals starting from copper(II) oxide$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.43C$lit$, $lit$practical: prepare a sample of pure, dry lead(II) sulfate$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.44$lit$, $lit$describe tests for these gases: hydrogen; oxygen; carbon dioxide; ammonia; chlorine.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.45$lit$, $lit$describe how to carry out a flame test$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.46$lit$, $lit$know the colours formed in flame tests for these cations: Li+ is red; Na+ is yellow; K+ is lilac; Ca2+ is orange-red; Cu2+ is blue-green.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.47$lit$, $lit$describe tests for these cations: NH4+ using sodium hydroxide solution and identifying the gas evolved; Cu2+, Fe2+ and Fe3+ using sodium hydroxide solution.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.48$lit$, $lit$describe tests for these anions: Cl-, Br- and I- using acidified silver nitrate solution; SO4²- using acidified barium chloride solution; CO3²- using hydrochloric acid and identifying the gas evolved.$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.49$lit$, $lit$describe a test for the presence of water using anhydrous copper(II) sulfate$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$2.50$lit$, $lit$describe a physical test to show whether a sample of water is pure$lit$, $lit$Inorganic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$inorganic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.1$lit$, $lit$know that chemical reactions in which heat energy is given out are described as exothermic, and those in which heat energy is taken in are described as endothermic$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.2$lit$, $lit$describe simple calorimetry experiments for reactions such as combustion, displacement, dissolving and neutralisation$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.3$lit$, $lit$calculate the heat energy change from a measured temperature change using the expression Q = mcT$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.4$lit$, $lit$calculate the molar enthalpy change (H) from the heat energy change, Q$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.5C$lit$, $lit$draw and explain energy level diagrams to represent exothermic and endothermic reactions$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.6C$lit$, $lit$know that bond-breaking is an endothermic process and that bond-making is an exothermic process$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.7C$lit$, $lit$use bond energies to calculate the enthalpy change during a chemical reaction$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.8$lit$, $lit$practical: investigate temperature changes accompanying some of the following types of change: salts dissolving in water; neutralisation reactions; displacement reactions; combustion reactions.$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.9$lit$, $lit$describe experiments to investigate the effects of changes in surface area of a solid, concentration of a solution, temperature and the use of a catalyst on the rate of a reaction$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.10$lit$, $lit$describe the effects of changes in surface area of a solid, concentration of a solution, pressure of a gas, temperature and the use of a catalyst on the rate of a reaction$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.11$lit$, $lit$explain the effects of changes in surface area of a solid, concentration of a solution, pressure of a gas and temperature on the rate of a reaction in terms of particle collision theory$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.12$lit$, $lit$know that a catalyst is a substance that increases the rate of a reaction, but is chemically unchanged at the end of the reaction$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.13$lit$, $lit$know that a catalyst works by providing an alternative pathway with lower activation energy$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.14C$lit$, $lit$draw and explain reaction profile diagrams showing H and activation energy$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.15$lit$, $lit$practical: investigate the effect of changing the surface area of marble chips and of changing the concentration of hydrochloric acid on the rate of reaction between marble chips and dilute hydrochloric acid$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.16$lit$, $lit$practical: investigate the effect of different solids on the catalytic decomposition of hydrogen peroxide solution$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.17$lit$, $lit$know that some reactions are reversible and this is indicated by the symbol in equations$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.18$lit$, $lit$describe reversible reactions such as the dehydration of hydrated copper(II) sulfate and the effect of heat on ammonium chloride$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.19C$lit$, $lit$know that a reversible reaction can reach dynamic equilibrium in a sealed container$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.20C$lit$, $lit$know that the characteristics of a reaction at dynamic equilibrium are: the forward and reverse reactions occur at the same rate; the concentrations of reactants and products remain constant.$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.21C$lit$, $lit$understand why a catalyst does not affect the position of equilibrium in a reversible reaction$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$3.22C$lit$, $lit$know the effect of changing either temperature or pressure on the position of equilibrium in a reversible reaction: an increase (or decrease) in temperature shifts the position of equilibrium in the direction of the endothermic (or exothermic) reaction; an increase (or decrease) in pressure shifts the position of equilibrium in the direction that produces fewer (or more) moles of gas References to Le Chatelier's principle are not required$lit$, $lit$Physical Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$physical-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.1$lit$, $lit$know that a hydrocarbon is a compound of hydrogen and carbon only$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.2$lit$, $lit$understand how to represent organic molecules using empirical formulae, molecular formulae, general formulae, structural formulae and displayed formulae$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.3$lit$, $lit$know what is meant by the terms homologous series, functional group and isomerism$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.4$lit$, $lit$understand how to name compounds relevant to this specification using the rules of International Union of Pure and Applied Chemistry (IUPAC) nomenclature students will be expected to name compounds containing up to six carbon atoms$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.5$lit$, $lit$understand how to write the possible structural and displayed formulae of an organic molecule given its molecular formula$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.6$lit$, $lit$understand how to classify reactions of organic compounds as substitution, addition and combustion knowledge of reaction mechanisms is not required$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.7$lit$, $lit$know that crude oil is a mixture of hydrocarbons$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.8$lit$, $lit$describe how the industrial process of fractional distillation separates crude oil into fractions$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.9$lit$, $lit$know the names and uses of the main fractions obtained from crude oil: refinery gases, gasoline, kerosene, diesel, fuel oil and bitumen$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.10$lit$, $lit$know the trend in colour, boiling point and viscosity of the main fractions$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.11$lit$, $lit$know that a fuel is a substance that, when burned, releases heat energy$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.12$lit$, $lit$know the possible products of complete and incomplete combustion of hydrocarbons with oxygen in the air$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.13$lit$, $lit$understand why carbon monoxide is poisonous, in terms of its effect on the capacity of blood to transport oxygen references to haemoglobin are not required$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.14$lit$, $lit$know that, in car engines, the temperature reached is high enough to allow nitrogen and oxygen from air to react, forming oxides of nitrogen$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.15$lit$, $lit$explain how the combustion of some impurities in hydrocarbon fuels results in the formation of sulfur dioxide$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.16$lit$, $lit$understand how sulfur dioxide and oxides of nitrogen contribute to acid rain$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.17$lit$, $lit$describe how long-chain alkanes are converted to alkenes and shorter-chain alkanes by catalytic cracking (using silica or alumina as the catalyst and a temperature in the range of 600-700°C)$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.18$lit$, $lit$explain why cracking is necessary, in terms of the balance between supply and demand for different fractions$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.19$lit$, $lit$know the general formula for alkanes$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.20$lit$, $lit$explain why alkanes are classified as saturated hydrocarbons$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.21$lit$, $lit$understand how to draw the structural and displayed formulae for alkanes with up to five carbon atoms in the molecule, and to name the unbranched-chain isomers$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.22$lit$, $lit$describe the reactions of alkanes with halogens in the presence of ultraviolet radiation, limited to mono-substitution knowledge of reaction mechanisms is not required$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.23$lit$, $lit$know that alkenes contain the functional group >C=C<$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.24$lit$, $lit$know the general formula for alkenes$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.25$lit$, $lit$explain why alkenes are classified as unsaturated hydrocarbons$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.26$lit$, $lit$understand how to draw the structural and displayed formulae for alkenes with up to four carbon atoms in the molecule, and name the unbranched-chain isomers knowledge of cis/trans or E/Z notation is not required$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.27$lit$, $lit$describe the reactions of alkenes with bromine to produce dibromoalkanes$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.28$lit$, $lit$describe how bromine water can be used to distinguish between an alkane and an alkene$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.29C$lit$, $lit$know that alcohols contain the functional group -OH$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.30C$lit$, $lit$understand how to draw structural and displayed formulae for methanol, ethanol, propanol (propan-1-ol only) and butanol (butan-1-ol only), and name each compound the names propanol and butanol are acceptable$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.31C$lit$, $lit$know that ethanol can be oxidised by: burning in air or oxygen (complete combustion); reaction with oxygen in the air to form ethanoic acid (microbial oxidation); heating with potassium dichromate(VI) in dilute sulfuric acid to form ethanoic acid$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.32C$lit$, $lit$know that ethanol can be manufactured by: reacting ethene with steam in the presence of a phosphoric acid catalyst at a temperature of about 300°C and a pressure of about 60-70atm; the fermentation of glucose, in the absence of air, at an optimum temperature of about 30°C and using the enzymes in yeast$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.33C$lit$, $lit$understand the reasons for fermentation, in the absence of air, and at an optimum temperature$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.34C$lit$, $lit$know that carboxylic acids contain the functional group$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.35C$lit$, $lit$understand how to draw structural and displayed formulae for unbranched-chain carboxylic acids with up to four carbon atoms in the molecule, and name each compound$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.36C$lit$, $lit$describe the reactions of aqueous solutions of carboxylic acids with metals and metal carbonates$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.37C$lit$, $lit$know that vinegar is an aqueous solution containing ethanoic acid$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.38C$lit$, $lit$know that esters contain the functional group$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.39C$lit$, $lit$know that ethyl ethanoate is the ester produced when ethanol and ethanoic acid react in the presence of an acid catalyst$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.40C$lit$, $lit$understand how to write the structural and displayed formulae of ethyl ethanoate$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.41C$lit$, $lit$understand how to write the structural and displayed formulae of an ester, given the name or formula of the alcohol and carboxylic acid from which it is formed and vice versa$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.42C$lit$, $lit$know that esters are volatile compounds with distinctive smells and are used as food flavourings and in perfumes$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.43C$lit$, $lit$practical: prepare a sample of an ester such as ethyl ethanoate$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.44$lit$, $lit$know that an addition polymer is formed by joining up many small molecules called monomers$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.45$lit$, $lit$understand how to draw the repeat unit of an addition polymer, including poly(ethene), poly(propene), poly(chloroethene) and (poly)tetrafluoroethene$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.46$lit$, $lit$understand how to deduce the structure of a monomer from the repeat unit of an addition polymer and vice versa$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.47$lit$, $lit$explain problems in the disposal of addition polymers, including: their inertness and inability to biodegrade; the production of toxic gases when they are burned.$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.48C$lit$, $lit$know that condensation polymerisation, in which a dicarboxylic acid reacts with a diol, produces a polyester and water$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.49C$lit$, $lit$understand how to write the structural and displayed formula of a polyester, showing the repeat unit, given the formulae of the monomers from which it is formed including the reaction of ethanedioic acid and ethanediol:$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CH1$lit$, 'IGCSE', $lit$4.50C$lit$, $lit$know that some polyesters, known as biopolyesters, are biodegradable$lit$, $lit$Organic Chemistry$lit$, $lit$both$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$chemistry$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$organic-chemistry$lit$;

delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and st.spec_code = $lit$4BI1$lit$
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in ($lit$structure-and-functions-in-living-organisms$lit$, $lit$reproduction-and-inheritance$lit$, $lit$ecology-and-the-environment$lit$, $lit$use-of-biological-resources$lit$)
  );

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.1$lit$, $lit$describe the levels of organisation in organisms: organelles, cells, tissues, organs and systems$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.2$lit$, $lit$describe cell structures, including the nucleus, cytoplasm, cell membrane, cell wall, mitochondria, chloroplasts, ribosomes and vacuole$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.3$lit$, $lit$describe the functions of the nucleus, cytoplasm, cell membrane, cell wall, mitochondria, chloroplasts, ribosomes and vacuole$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.4$lit$, $lit$know the similarities and differences in the structure of plant and animal cells$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.5B$lit$, $lit$explain the importance of cell differentiation in the development of specialised cells$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.6B$lit$, $lit$understand the advantages and disadvantages of using stem cells in medicine$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.7$lit$, $lit$identify the chemical elements present in carbohydrates, proteins and lipids (fats and oils)$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.8$lit$, $lit$describe the structure of carbohydrates, proteins and lipids as large molecules made up from smaller basic units: starch and glycogen from simple sugars, protein from amino acids, and lipid from fatty acids and glycerol$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.9$lit$, $lit$practical: investigate food samples for the presence of glucose, starch, protein and fat$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.10$lit$, $lit$understand the role of enzymes as biological catalysts in metabolic reactions$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.11$lit$, $lit$understand how temperature changes can affect enzyme function, including changes to the shape of active site$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.12$lit$, $lit$practical: investigate how enzyme activity can be affected by changes in temperature$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.13$lit$, $lit$understand how enzyme function can be affected by changes in pH altering the active site$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.14B$lit$, $lit$practical: investigate how enzyme activity can be affected by changes in pH$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.15$lit$, $lit$understand the processes of diffusion, osmosis and active transport by which substances move into and out of cells$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.16$lit$, $lit$understand how factors affect the rate of movement of substances into and out of cells, including the effects of surface area to volume ratio, distance, temperature and concentration gradient$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.17$lit$, $lit$practical: investigate diffusion and osmosis using living and non-living systems$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.18$lit$, $lit$understand the process of photosynthesis and its importance in the conversion of light energy to chemical energy$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.19$lit$, $lit$know the word equation and the balanced chemical symbol equation for photosynthesis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.20$lit$, $lit$understand how varying carbon dioxide concentration, light intensity and temperature affect the rate of photosynthesis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.21$lit$, $lit$describe the structure of the leaf and explain how it is adapted for photosynthesis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.22$lit$, $lit$understand that plants require mineral ions for growth, and that magnesium ions are needed for chlorophyll and nitrate ions are needed for amino acids$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.23$lit$, $lit$practical: investigate photosynthesis, showing the evolution of oxygen from a water plant, the production of starch and the requirements of light, carbon dioxide and chlorophyll$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.24$lit$, $lit$understand that a balanced diet should include appropriate proportions of carbohydrate, protein, lipid, vitamins, minerals, water and dietary fibre$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.25$lit$, $lit$identify the sources and describe the functions of carbohydrate, protein, lipid (fats and oils), vitamins A, C and D, the mineral ions calcium and iron, water and dietary fibre as components of the diet$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.26$lit$, $lit$understand how energy requirements vary with activity levels, age and pregnancy$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.27$lit$, $lit$describe the structure and function of the human alimentary canal, including the mouth, oesophagus, stomach, small intestine (duodenum and ileum), large intestine (colon and rectum) and pancreas$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.28$lit$, $lit$understand how food is moved through the gut by peristalsis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.29$lit$, $lit$understand the role of digestive enzymes, including the digestion of starch to glucose by amylase and maltase, the digestion of proteins to amino acids by proteases and the digestion of lipids to fatty acids and glycerol by lipases$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.30$lit$, $lit$understand that bile is produced by the liver and stored in the gall bladder$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.31$lit$, $lit$understand the role of bile in neutralising stomach acid and emulsifying lipids$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.32$lit$, $lit$understand how the small intestine is adapted for absorption, including the structure of a villus$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.33B$lit$, $lit$practical: investigate the energy content in a food sample$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.34$lit$, $lit$understand how the process of respiration produces ATP in living organisms$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.35$lit$, $lit$know that ATP provides energy for cells$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.36$lit$, $lit$describe the differences between aerobic and anaerobic respiration$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.37$lit$, $lit$know the word equation and the balanced chemical symbol equation for aerobic respiration in living organisms$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.38$lit$, $lit$know the word equation for anaerobic respiration in plants and in animals$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.39$lit$, $lit$practical: investigate the evolution of carbon dioxide and heat from respiring seeds or other suitable living organisms$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.40B$lit$, $lit$understand the role of diffusion in gas exchange$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 40
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.41B$lit$, $lit$understand gas exchange (of carbon dioxide and oxygen) in relation to respiration and photosynthesis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 41
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.42B$lit$, $lit$understand how the structure of the leaf is adapted for gas exchange$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 42
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.43B$lit$, $lit$describe the role of stomata in gas exchange$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 43
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.44B$lit$, $lit$understand how respiration continues during the day and night, but that the net exchange of carbon dioxide and oxygen depends on the intensity of light$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 44
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.45B$lit$, $lit$practical: investigate the effect of light on net gas exchange from a leaf, using hydrogen-carbonate indicator$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 45
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.46$lit$, $lit$describe the structure of the thorax, including the ribs, intercostal muscles, diaphragm, trachea, bronchi, bronchioles, alveoli and pleural membranes$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 46
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.47$lit$, $lit$understand the role of the intercostal muscles and the diaphragm in ventilation$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 47
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.48$lit$, $lit$explain how alveoli are adapted for gas exchange by diffusion between air in the lungs and blood in capillaries$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 48
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.49$lit$, $lit$understand the biological consequences of smoking in relation to the lungs and the circulatory system, including coronary heart disease$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 49
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.50$lit$, $lit$practical: investigate breathing in humans, including the release of carbon dioxide and the effect of exercise$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 50
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.51$lit$, $lit$understand why simple, unicellular organisms can rely on diffusion for movement of substances in and out of the cell$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 51
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.52$lit$, $lit$understand the need for a transport system in multicellular organisms$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 52
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.53$lit$, $lit$describe the role of phloem in transporting sucrose and amino acids between the leaves and other parts of the plant$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 53
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.54$lit$, $lit$describe the role of xylem in transporting water and mineral ions from the roots to other parts of the plant$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 54
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.55B$lit$, $lit$understand how water is absorbed by root hair cells$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 55
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.56B$lit$, $lit$understand that transpiration is the evaporation of water from the surface of a plant$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 56
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.57B$lit$, $lit$understand how the rate of transpiration is affected by changes in humidity, wind speed, temperature and light intensity$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 57
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.58B$lit$, $lit$practical: investigate the role of environmental factors in determining the rate of transpiration from a leafy shoot$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 58
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.59$lit$, $lit$describe the composition of the blood: red blood cells, white blood cells, platelets and plasma$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 59
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.60$lit$, $lit$understand the role of plasma in the transport of carbon dioxide, digested food, urea, hormones and heat energy$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 60
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.61$lit$, $lit$understand how adaptations of red blood cells make them suitable for the transport of oxygen, including shape, the absence of a nucleus and the presence of haemoglobin$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 61
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.62$lit$, $lit$understand how the immune system responds to disease using white blood cells, illustrated by phagocytes ingesting pathogens and lymphocytes releasing antibodies specific to the pathogen$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 62
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.63B$lit$, $lit$understand how vaccination results in the manufacture of memory cells, which enable future antibody production to the pathogen to occur sooner, faster and in greater quantity$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 63
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.64B$lit$, $lit$understand how platelets are involved in blood clotting, which prevents blood loss and the entry of micro-organisms$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 64
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.65$lit$, $lit$describe the structure of the heart and how it functions$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 65
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.66$lit$, $lit$explain how the heart rate changes during exercise and under the influence of adrenaline$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 66
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.67$lit$, $lit$understand how factors may increase the risk of developing coronary heart disease$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 67
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.68$lit$, $lit$understand how the structure of arteries, veins and capillaries relate to their function$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 68
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.69$lit$, $lit$understand the general structure of the circulation system, including the blood vessels to and from the heart and lungs, liver and kidneys$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 69
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.70$lit$, $lit$understand the origin of carbon dioxide and oxygen as waste products of metabolism and their loss from the stomata of a leaf$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 70
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.71$lit$, $lit$know the excretory products of the lungs, kidneys and skin (organs of excretion)$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 71
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.72B$lit$, $lit$understand how the kidney carries out its roles of excretion and osmoregulation$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 72
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.73B$lit$, $lit$describe the structure of the urinary system, including the kidneys, ureters, bladder and urethra$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 73
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.74B$lit$, $lit$describe the structure of a nephron, including the Bowman's capsule and glomerulus, convoluted tubules, loop of Henle and collecting duct$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 74
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.75B$lit$, $lit$describe ultrafiltration in the Bowman's capsule and the composition of the glomerular filtrate$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 75
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.76B$lit$, $lit$understand how water is reabsorbed into the blood from the collecting duct$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 76
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.77B$lit$, $lit$understand why selective reabsorption of glucose occurs at the proximal convoluted tubule$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 77
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.78B$lit$, $lit$describe the role of ADH in regulating the water content of the blood$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 78
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.79B$lit$, $lit$understand that urine contains water, urea and ions$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 79
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.80$lit$, $lit$understand how organisms are able to respond to changes in their environment$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 80
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.81$lit$, $lit$understand that homeostasis is the maintenance of a constant internal environment, and that body water content and body temperature are both examples of homeostasis$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 81
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.82$lit$, $lit$understand that a co-ordinated response requires a stimulus, a receptor and an effector$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 82
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.83$lit$, $lit$understand that plants respond to stimuli$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 83
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.84$lit$, $lit$describe the geotropic and phototropic responses of roots and stems$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 84
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.85$lit$, $lit$understand the role of auxin in the phototropic response of stems$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 85
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.86$lit$, $lit$describe how nervous and hormonal communication control responses and understand the differences between the two systems$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 86
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.87$lit$, $lit$understand that the central nervous system consists of the brain and spinal cord and is linked to sense organs by nerves$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 87
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.88$lit$, $lit$understand that stimulation of receptors in the sense organs sends electrical impulses along nerves into and out of the central nervous system, resulting in rapid responses$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 88
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.89$lit$, $lit$understand the role of neurotransmitters at synapses$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 89
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.90$lit$, $lit$describe the structure and functioning of a simple reflex arc illustrated by the withdrawal of a finger from a hot object$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 90
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.91$lit$, $lit$describe the structure and function of the eye as a receptor$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 91
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.92$lit$, $lit$understand the function of the eye in focusing on near and distant objects, and in responding to changes in light intensity$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 92
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.93$lit$, $lit$describe the role of the skin in temperature regulation, with reference to sweating, vasoconstriction and vasodilation$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 93
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.94$lit$, $lit$understand the sources, roles and effects of the following hormones: adrenaline, insulin, testosterone, progesterone and oestrogen$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 94
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$2.95B$lit$, $lit$understand the sources, roles and effects of the following hormones: ADH, FSH and LH$lit$, $lit$Structure and Functions in Living Organisms$lit$, $lit$both$lit$, sl.id, t.id, 95
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$structure-and-functions-in-living-organisms$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.1$lit$, $lit$understand the differences between sexual and asexual reproduction$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.2$lit$, $lit$understand that fertilisation involves the fusion of a male and female gamete to produce a zygote that undergoes cell division and develops into an embryo$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.3$lit$, $lit$describe the structures of an insect-pollinated and a wind-pollinated flower and explain how each is adapted for pollination$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.4$lit$, $lit$understand that the growth of the pollen tube followed by fertilisation leads to seed and fruit formation$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.5$lit$, $lit$practical: investigate the conditions needed for seed germination$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.6$lit$, $lit$understand how germinating seeds utilise food reserves until the seedling can carry out photosynthesis$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.7$lit$, $lit$understand that plants can reproduce asexually by natural methods (illustrated by runners) and by artificial methods (illustrated by cuttings)$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.8$lit$, $lit$understand how the structure of the male and female reproductive systems are adapted for their functions$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.9$lit$, $lit$understand the roles of oestrogen and progesterone in the menstrual cycle$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.10B$lit$, $lit$understand the roles of FSH and LH in the menstrual cycle$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.11$lit$, $lit$describe the role of the placenta in the nutrition of the developing embryo$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.12$lit$, $lit$understand how the developing embryo is protected by amniotic fluid$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.13$lit$, $lit$understand the roles of oestrogen and testosterone in the development of secondary sexual characteristics$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.14$lit$, $lit$understand that the genome is the entire DNA of an organism and that a gene is a section of a molecule of DNA that codes for a specific protein$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.15$lit$, $lit$understand that the nucleus of a cell contains chromosomes on which genes are located$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.16B$lit$, $lit$describe a DNA molecule as two strands coiled to form a double helix, the strands being linked by a series of paired bases: adenine (A) with thymine (T), and cytosine (C) with guanine (G)$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.17B$lit$, $lit$understand that an RNA molecule is single stranded and contains uracil (U) instead of thymine (T)$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.18B$lit$, $lit$describe the stages of protein synthesis including transcription and translation, including the role of mRNA, ribosomes, tRNA, codons and anticodons$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.19$lit$, $lit$understand how genes exist in alternative forms called alleles which give rise to differences in inherited characteristics$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.20$lit$, $lit$understand the meaning of the terms: dominant, recessive, homozygous, heterozygous, phenotype, and genotype$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.21B$lit$, $lit$understand the meaning of the term codominance$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 21
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.22$lit$, $lit$understand that most phenotypic features are the result of polygenic inheritance rather than single genes$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 22
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.23$lit$, $lit$describe patterns of monohybrid inheritance using a genetic diagram$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 23
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.24$lit$, $lit$understand how to interpret family pedigrees$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 24
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.25$lit$, $lit$predict probabilities of outcomes from monohybrid crosses$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 25
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.26$lit$, $lit$understand how the sex of a person is controlled by one pair of chromosomes, XX in a female and XY in a male$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 26
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.27$lit$, $lit$describe the determination of the sex of offspring at fertilisation, using a genetic diagram$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 27
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.28$lit$, $lit$understand how division of a diploid cell by mitosis produces two cells that contain identical sets of chromosomes$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 28
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.29$lit$, $lit$understand that mitosis occurs during growth, repair, cloning and asexual reproduction$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 29
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.30$lit$, $lit$understand how division of a cell by meiosis produces four cells, each with half the number of chromosomes, and that this results in the formation of genetically different haploid gametes$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 30
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.31$lit$, $lit$understand how random fertilisation produces genetic variation of offspring$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 31
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.32$lit$, $lit$know that in human cells the diploid number of chromosomes is 46 and the haploid number is 23$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 32
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.33$lit$, $lit$understand that variation within a species can be genetic, environmental, or a combination of both$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 33
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.34$lit$, $lit$understand that mutation is a rare, random change in genetic material that can be inherited$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 34
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.35B$lit$, $lit$understand how a change in DNA can affect the phenotype by altering the sequence of amino acids in a protein$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 35
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.36B$lit$, $lit$understand how most genetic mutations have no effect on the phenotype, some have a small effect and rarely do they have a significant effect$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 36
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.37B$lit$, $lit$understand that the incidence of mutations can be increased by exposure to ionising radiation (for example, gamma rays, X-rays and ultraviolet rays) and some chemical mutagens (for example, chemicals in tobacco)$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 37
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.38$lit$, $lit$explain Darwin's theory of evolution by natural selection$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 38
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$3.39$lit$, $lit$understand how resistance to antibiotics can increase in bacterial populations, and appreciate how such an increase can lead to infections being difficult to control$lit$, $lit$Reproduction and Inheritance$lit$, $lit$both$lit$, sl.id, t.id, 39
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$reproduction-and-inheritance$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.1$lit$, $lit$understand the terms population, community, habitat and ecosystem$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.2$lit$, $lit$practical: investigate the population size of an organism in two different areas using quadrats$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.3B$lit$, $lit$understand the term biodiversity$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.4B$lit$, $lit$practical: investigate the distribution of organisms in their habitats and measure biodiversity using quadrats$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.5$lit$, $lit$understand how abiotic and biotic factors affect the population size and distribution of organisms$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.6$lit$, $lit$understand the names given to different trophic levels, including producers, primary, secondary and tertiary consumers and decomposers$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.7$lit$, $lit$understand the concepts of food chains, food webs, pyramids of number, pyramids of biomass and pyramids of energy transfer$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.8$lit$, $lit$understand the transfer of substances and energy along a food chain$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.9$lit$, $lit$understand why only about 10% of energy is transferred from one trophic level to the next$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.10$lit$, $lit$describe the stages in the carbon cycle, including respiration, photosynthesis, decomposition and combustion$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.11B$lit$, $lit$describe the stages in the nitrogen cycle, including the roles of nitrogen fixing bacteria, decomposers, nitrifying bacteria and denitrifying bacteria (specific names of bacteria are not required)$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.12$lit$, $lit$understand the biological consequences of pollution of air by sulfur dioxide and carbon monoxide$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.13$lit$, $lit$understand that water vapour, carbon dioxide, nitrous oxide, methane and CFCs are greenhouse gases$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.14$lit$, $lit$understand how human activities contribute to greenhouse gases$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.15$lit$, $lit$understand how an increase in greenhouse gases results in an enhanced greenhouse effect and that this may lead to global warming and its consequences$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.16$lit$, $lit$understand the biological consequences of pollution of water by sewage$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.17$lit$, $lit$understand the biological consequences of eutrophication caused by leached minerals from fertiliser$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$4.18B$lit$, $lit$understand the effects of deforestation, including leaching, soil erosion, disturbance of evapotranspiration and the carbon cycle, and the balance of atmospheric gases$lit$, $lit$Ecology and the Environment$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$ecology-and-the-environment$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.1$lit$, $lit$describe how glasshouses and polythene tunnels can be used to increase the yield of certain crops$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.2$lit$, $lit$understand the effects on crop yield of increased carbon dioxide and increased temperature in glasshouses$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.3$lit$, $lit$understand how the use of fertiliser can increase crop yield$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.4$lit$, $lit$understand the reasons for pest control and the advantages and disadvantages of using pesticides and biological control with crop plants Micro-organisms$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.5$lit$, $lit$understand the role of yeast in the production of food including bread$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.6$lit$, $lit$practical: investigate the role of anaerobic respiration by yeast in different conditions$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.7$lit$, $lit$understand the role of bacteria (Lactobacillus) in the production of yoghurt$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.8$lit$, $lit$understand the use of an industrial fermenter and explain the need to provide suitable conditions in the fermenter, including aseptic precautions, nutrients, optimum temperature and pH, oxygenation and agitation, for the growth of micro- organisms Fish farming$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.9B$lit$, $lit$understand the methods used to farm large numbers of fish to provide a source of protein, including maintaining water quality, controlling intraspecific and interspecific predation, controlling disease, removing waste products, controlling the quality and frequency of feeding, and selective breeding$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.10$lit$, $lit$understand how selective breeding can develop plants with desired characteristics$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.11$lit$, $lit$understand how selective breeding can develop animals with desired characteristics$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.12$lit$, $lit$understand how restriction enzymes are used to cut DNA at specific sites and ligase enzymes are used to join pieces of DNA together$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.13$lit$, $lit$understand how plasmids and viruses can act as vectors, which take up pieces of DNA, and then insert this recombinant DNA into other cells$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.14$lit$, $lit$understand how large amounts of human insulin can be manufactured from genetically modified bacteria that are grown in a fermenter$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.15$lit$, $lit$understand how genetically modified plants can be used to improve food production$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.16$lit$, $lit$understand that the term transgenic means the transfer of genetic material from one species to a different species$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.17B$lit$, $lit$describe the process of micropropagation (tissue culture) in which explants are grown in vitro$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.18B$lit$, $lit$understand how micropropagation can be used to produce commercial quantities of genetically identical plants with desirable characteristics$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 18
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.19B$lit$, $lit$describe the stages in the production of cloned mammals involving the introduction of a diploid nucleus from a mature cell into an enucleated egg cell, illustrated by Dolly the sheep$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 19
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4BI1$lit$, 'IGCSE', $lit$5.20B$lit$, $lit$understand how cloned transgenic animals can be used to produce human proteins$lit$, $lit$Use of Biological Resources$lit$, $lit$both$lit$, sl.id, t.id, 20
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$biology$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$use-of-biological-resources$lit$;

delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and st.spec_code = $lit$4CP0$lit$
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in ($lit$problem-solving$lit$, $lit$data$lit$, $lit$computers$lit$, $lit$communication-and-the-internet$lit$)
  );

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.1$lit$, $lit$Understand what an algorithm is, what algorithms are used for and be able to interpret algorithms (flowcharts, pseudocode, written descriptions, program code).$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.2$lit$, $lit$Understand how to create an algorithm to solve a particular problem, making use of programming constructs (sequence, selection, iteration) and using appropriate conventions (flowchart, pseudocode, written description, draft program code).$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.3$lit$, $lit$Understand the purpose of a given algorithm and how an algorithm works.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.4$lit$, $lit$Understand how to determine the correct output of an algorithm for a given set of data.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.5$lit$, $lit$Understand how to identify and correct errors in algorithms, including using trace tables.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.6$lit$, $lit$Understand how to code an algorithm in a high-level language.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.7$lit$, $lit$Understand how the choice of algorithm is influenced by the data structures and data values that need to be manipulated.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.8$lit$, $lit$Understand how standard algorithms work (bubble sort, merge sort, linear search, binary search).$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.1.9$lit$, $lit$Be able to evaluate the fitness for purpose of algorithms in meeting specified requirements efficiently, using logical reasoning and test data. 1.2 Decomposition and abstraction$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.2.1$lit$, $lit$Be able to analyse a problem, investigate requirements (inputs, outputs, processing, initialisation) and design solutions.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.2.2$lit$, $lit$Be able to decompose a problem into smaller sub-problems.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.2.3$lit$, $lit$Understand how abstraction can be used effectively to model aspects of the real world.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$1.2.4$lit$, $lit$Be able to program abstractions of real-world examples.$lit$, $lit$Problem Solving$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$problem-solving$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.1.1$lit$, $lit$Understand that computers use binary to represent data (numbers, text, sound, graphics) and program instructions.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.1.2$lit$, $lit$Understand how computers represent and manipulate numbers (unsigned integers, signed integers (sign and magnitude, two's complement)).$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.1.3$lit$, $lit$Be able to convert between binary and denary whole numbers (0-255).$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.1.4$lit$, $lit$Understand how to perform binary arithmetic (add, shifts (logical and arithmetic)) and understand the concept of overflow.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.1.5$lit$, $lit$Understand why hexadecimal notation is used and be able to convert between hexadecimal and binary.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.2.1$lit$, $lit$Understand how computers encode characters using ASCII and Unicode.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.2.2$lit$, $lit$Understand how bitmap images are represented in binary (pixels, resolution, colour depth).$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.2.3$lit$, $lit$Understand how sound, an analogue signal, is represented in binary.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.2.4$lit$, $lit$Understand the limitations of binary representation of data (sampling frequency, resolution) when constructed by the number of available bits. 3.3 Data storage and compression$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.3.1$lit$, $lit$Understand how to use and convert between binary and denary multiples (as defined by the International Electrotechnical Commission (IEC)): bit; nibble; byte; kibibyte (KiB) 210; mebibyte (MiB) 220; gibibyte (GiB) 230; tebibyte (TiB) 240; kilobyte (kB), 103; megabyte (MB) 106; gigabyte (GB) 109; terabyte (TB) 1012.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.3.2$lit$, $lit$Understand the need for data compression and methods of compressing data (lossless, lossy), and that JPEG and MP3 are examples of lossy algorithms.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.3.3$lit$, $lit$Understand how a lossless, run-length encoding (RLE) algorithm works.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.3.4$lit$, $lit$Understand that file storage is measured in bytes and be able to calculate file sizes.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.4.1$lit$, $lit$Understand the need for data encryption.$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$3.4.2$lit$, $lit$Understand how encryption algorithms work (Pigpen cipher, Caesar cipher, Vigenère cipher, Rail Fence cipher).$lit$, $lit$Data$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$data$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.1.1$lit$, $lit$Understand the input-process-output model.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.1.2$lit$, $lit$Understand that there is a range of computational models (sequential, parallel, multi-agent).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.1$lit$, $lit$Understand the function of the hardware components of a computer system (central processing unit (CPU), main memory, secondary storage, input and output devices) and how they work together.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.2$lit$, $lit$Understand the function of different types of memory (random-access memory (RAM), read-only memory (ROM), cache, virtual memory).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.3$lit$, $lit$Understand the concept of a stored program and the role of components of the CPU (control unit (CU), arithmetic/logic unit (ALU), registers, clock, address bus, data bus, control bus) in the fetch-decode- execute cycle (the Von Neumann model).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.4$lit$, $lit$Understand factors that affect the performance of the CPU (clock speed, number of processor cores, size of cache, type of cache).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.5$lit$, $lit$Understand how data is stored on physical devices (magnetic, optical, solid state).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.6$lit$, $lit$Understand the concept of storing data in the `cloud' and other contemporary secondary storage.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.2.7$lit$, $lit$Understand the need for embedded systems and their functions.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.3.1$lit$, $lit$Be able to construct and interpret truth tables for a given logic statement (AND, OR, NOT).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.3.2$lit$, $lit$Be able to produce logic statements for a given problem.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.4.1$lit$, $lit$Know what an operating system is and how it manages files, processes, hardware and the user interface.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.4.2$lit$, $lit$Understand the purpose and functions of utility software (managing, repairing and converting files; compression; defragmentation; backing up; anti-malware (antivirus, anti-spyware)).$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.4.3$lit$, $lit$Understand how software can be used to simulate and model aspects of the real world.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.4.4$lit$, $lit$Understand what is meant by system software and application software.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.5.1$lit$, $lit$Understand what is meant by high-level and low-level programming languages and understand their suitability for a particular task.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$4.5.2$lit$, $lit$Understand what is meant by an assembler, a compiler and an interpreter when translating programming languages and know the advantages and disadvantages of each.$lit$, $lit$Computers$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$computers$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.1$lit$, $lit$Understand why computers are connected in a network.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 1
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.2$lit$, $lit$Understand the different types of networks (local area network (LAN), wide area network (WAN), personal area network (PAN)) and usage models (client-server, peer-to-peer).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 2
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.3$lit$, $lit$Understand wired and wireless connectivity.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 3
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.4$lit$, $lit$Understand that network data speeds are measured in bits per second (Mbps, Gbps).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 4
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.5$lit$, $lit$Understand the role of and need for network protocols (Ethernet, Wi-Fi, TCP/IP, HTTP, HTTPS, FTP, email (POP3, SMTP, IMAP)).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 5
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.6$lit$, $lit$Understand that data can be transmitted in packets using layered protocol stacks and the 4-layer TCP/IP model (application, transport, network, data link).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 6
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.7$lit$, $lit$Understand characteristics of network topologies (bus, ring, star, mesh).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 7
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.1.8$lit$, $lit$Understand the different mobile communication standards (3G, 4G and subsequent generations).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 8
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.2.1$lit$, $lit$Understand the importance of network security and be able to use appropriate validation and authentication techniques (access control, physical security and firewalls).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 9
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.2.2$lit$, $lit$Understand security issues associated with the `cloud' and other contemporary storage.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 10
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.2.3$lit$, $lit$Understand different forms of cyber attack (based on technical weaknesses and behaviour), including social engineering (phishing, shoulder surfing, pharming), unpatched software, USB devices, digital devices and eavesdropping.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 11
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.2.4$lit$, $lit$Understand methods of identifying vulnerabilities, including penetration testing, ethical hacking, commercial analysis tools and review of network and user policies.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 12
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.2.5$lit$, $lit$Understand how to protect software systems from cyber attacks, including considerations at the software (application) design stage, audit trails, securing operating systems, secure coding, code reviews to remove code vulnerabilities in programming languages and bad programming practices, modular testing and effective network security provision. 5.3 The internet and the world wide web$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 13
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.3.1$lit$, $lit$Understand what is meant by the internet and how the internet is structured (IP addressing, domain name service (DNS)).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 14
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.3.2$lit$, $lit$Understand what is meant by the world wide web (WWW) and components of the WWW (web server URLs, ISP, HTTP, HTTPS, HTML).$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 15
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.3.3$lit$, $lit$Understand the need for IP addressing standards and the formats of IPv4 and IPv6.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 16
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', $lit$4CP0$lit$, 'IGCSE', $lit$5.3.4$lit$, $lit$Understand the role of components used to access the internet (modem, router, switch, wireless access point (WAP)) and how these are combined.$lit$, $lit$Communication and the Internet$lit$, $lit$both$lit$, sl.id, t.id, 17
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = $lit$computer-science-edexcel$lit$
  and sl.level = 'IGCSE'
  and t.slug = $lit$communication-and-the-internet$lit$;

commit;
