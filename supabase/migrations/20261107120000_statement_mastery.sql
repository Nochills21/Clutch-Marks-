-- Statement-level mastery: the coverage heatmap's square is a specification
-- statement, not a topic.
--
-- `my_objective_mastery()` reports the teaching objectives; the board's own
-- statements are a different layer (`syllabus_statements`, linked to questions
-- through `questions.statement_id`). A topic heatmap cannot say which sentence
-- of the specification is weak, so this returns one row per statement with the
-- same evidence every other mastery surface uses: `practice_attempts`, which
-- both grade_quiz() and check_practice_answer() write (20261026120000).
--
-- `mastery` is `correct / questions`, matching masteryPercent() on the objective
-- page: a statement with 21 linked questions and 3 currently right is 14%,
-- because the other 18 have not been answered. An unanswered statement is 0,
-- never a guess. Statements with no linked questions report 0/0; the page drops
-- those rather than drawing a square that cannot mean anything.
--
-- The array argument scopes the grid to the student's picked subject levels:
-- 1,280 statements is ~394 kB of JSON and no student needs another
-- qualification's specification. NULL means "everything" (what an admin gets);
-- an empty array means nothing, not everything.
--
-- Security invoker and no uid parameter: `practice_attempts` is RLS-scoped to
-- its owner, so this cannot report anybody else's mastery. Granted to
-- authenticated only.
create or replace function public.my_statement_mastery(
  _subject_level_ids uuid[] default null
)
returns table (
  statement_id uuid,
  subject_level_id uuid,
  spec_code text,
  code text,
  title text,
  questions integer,
  attempted integer,
  correct integer,
  mastery numeric,
  last_attempt_at timestamp with time zone
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  with per_statement as (
    select ss.id,
           ss.subject_level_id,
           ss.spec_code,
           ss.code,
           ss.title,
           ss.sort_order,
           count(q.id)::int as questions,
           count(pa.question_id)::int as attempted,
           count(pa.question_id) filter (where coalesce(pa.last_correct, false))::int as correct,
           max(pa.last_attempt_at) as last_attempt_at
      from public.syllabus_statements ss
      left join public.questions q on q.statement_id = ss.id
      left join public.practice_attempts pa
        on pa.question_id = q.id and pa.user_id = auth.uid()
     where _subject_level_ids is null
        or ss.subject_level_id = any(_subject_level_ids)
     group by ss.id, ss.subject_level_id, ss.spec_code, ss.code, ss.title, ss.sort_order
  )
  select id,
         subject_level_id,
         spec_code,
         code,
         title,
         questions,
         attempted,
         correct,
         case when questions > 0 then correct::numeric / questions else 0 end as mastery,
         last_attempt_at
    from per_statement
   order by spec_code, sort_order, code;
$function$;

comment on function public.my_statement_mastery(uuid[]) is
  'The caller''s mastery per specification statement, optionally scoped to subject levels; security invoker, no uid parameter.';

revoke all on function public.my_statement_mastery(uuid[]) from public, anon;
grant execute on function public.my_statement_mastery(uuid[]) to authenticated;
