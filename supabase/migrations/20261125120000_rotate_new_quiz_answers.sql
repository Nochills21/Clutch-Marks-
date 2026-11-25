-- Every quiz authored on 2026-11-24 stored the correct option first: all 456
-- questions in the 57 "Exam-style questions on …" quizzes carried
-- correct_option = 0. The quiz page renders options in stored order and
-- grade_quiz marks by index, so a student who noticed the pattern could answer
-- without reading.
--
-- Reorder those questions by md5 of each option's text. The correct option
-- keeps its identity, its position becomes content-derived, and a second run is
-- a no-op: sorting the same four strings always yields the same order.
-- Measured before applying: 456 rows, spread 119 / 107 / 111 / 119.
with target as (
  select q.id, q.options, q.options ->> q.correct_option as correct_text
  from public.questions q
  where q.quiz_id in (
    select z.id
    from public.quizzes z
    where z.title like '% quiz'
      and z.description like 'Exam-style questions on %'
      and (select count(*) from public.questions x where x.quiz_id = z.id) = 8
  )
    and q.correct_option between 0 and 3
    and jsonb_typeof(q.options) = 'array'
    and jsonb_array_length(q.options) = 4
), ranked as (
  select t.id, t.correct_text,
    (select jsonb_agg(elem order by md5(elem #>> '{}'))
       from jsonb_array_elements(t.options) elem) as new_options
  from target t
)
update public.questions q
set options = r.new_options,
    correct_option = (
      select (ord - 1)::int
      from jsonb_array_elements(r.new_options) with ordinality as x(elem, ord)
      where elem #>> '{}' = r.correct_text
      limit 1
    )
from ranked r
where q.id = r.id
  and (select count(*) from jsonb_array_elements(r.new_options) e
        where e #>> '{}' = r.correct_text) = 1;
