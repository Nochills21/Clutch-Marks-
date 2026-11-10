-- Confidence is a read-time property of the append-only evidence, not a stored
-- score. This migration replaces the four mastery read RPCs, adds the private
-- per-objective statistics helper, and exposes the student's own evidence rows.
--
-- The review ladder is unchanged: these functions report confidence and never
-- advance objective_reviews.
--
-- Only published quizzes count. Evidence for an unpublished quiz stays stored
-- (history is not deleted by an unpublish) but is dormant in every metric here,
-- so unpublishing content cannot leave a student at "2 of 1 checks".
--
-- Idempotent by drop/recreate: PostgreSQL will not change a table-returning
-- function's OUT columns in place. No BEGIN/COMMIT.

-- One place for the confidence rule. This is security invoker and uses auth.uid()
-- like the other my_* functions; it never accepts a uid parameter.
drop function if exists public.my_objective_evidence_stats();

create function public.my_objective_evidence_stats()
returns table (
  objective_id uuid,
  checks integer,
  evidence_count integer,
  seen integer,
  current_correct integer,
  days_with_evidence integer,
  span_days integer,
  spaced_correct_checks integer,
  delayed_correct integer,
  first_evidence_at timestamptz,
  last_evidence_at timestamptz,
  confidence text,
  confidence_rank integer
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  with published_questions as (
    select q.id as question_id, q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
     where z.is_published = true
       and q.objective_id is not null
  ),
  checks as (
    select objective_id, count(*)::integer as checks
      from published_questions
     group by objective_id
  ),
  evidence as (
    select e.id,
           e.objective_id,
           e.question_id,
           e.is_correct,
           e.legacy,
           e.delayed,
           e.occurred_at
      from public.objective_evidence e
      join published_questions p on p.question_id = e.question_id
     where e.user_id = auth.uid()
  ),
  aggregate as (
    select objective_id,
           count(*)::integer as evidence_count,
           count(distinct question_id)::integer as seen,
           count(*) filter (
             where not legacy and delayed and is_correct
           )::integer as delayed_correct,
           min(occurred_at) as first_evidence_at,
           max(occurred_at) as last_evidence_at,
           count(distinct ((occurred_at at time zone 'UTC')::date)) filter (
             where not legacy
           )::integer as days_with_evidence,
           coalesce(
             max((occurred_at at time zone 'UTC')::date) filter (where not legacy)
             - min((occurred_at at time zone 'UTC')::date) filter (where not legacy),
             0
           )::integer as span_days
      from evidence
     group by objective_id
  ),
  latest as (
    select distinct on (question_id)
           question_id, objective_id, is_correct
      from evidence
     order by question_id, occurred_at desc, id desc
  ),
  current as (
    select objective_id, count(*) filter (where is_correct)::integer as current_correct
      from latest
     group by objective_id
  ),
  spaced as (
    select distinct e.objective_id, e.question_id
      from evidence e
      join evidence previous
        on previous.question_id = e.question_id
       and previous.occurred_at < e.occurred_at
     where e.is_correct
       and not e.legacy
       and not previous.legacy
       and e.occurred_at - previous.occurred_at >= interval '24 hours'
  ),
  spaced_counts as (
    select objective_id, count(*)::integer as spaced_correct_checks
      from spaced
     group by objective_id
  ),
  metrics as (
    select o.id as objective_id,
           coalesce(c.checks, 0)::integer as checks,
           coalesce(a.evidence_count, 0)::integer as evidence_count,
           coalesce(a.seen, 0)::integer as seen,
           coalesce(cur.current_correct, 0)::integer as current_correct,
           coalesce(a.days_with_evidence, 0)::integer as days_with_evidence,
           coalesce(a.span_days, 0)::integer as span_days,
           coalesce(sc.spaced_correct_checks, 0)::integer as spaced_correct_checks,
           coalesce(a.delayed_correct, 0)::integer as delayed_correct,
           a.first_evidence_at,
           a.last_evidence_at
      from public.learning_objectives o
      left join checks c on c.objective_id = o.id
      left join aggregate a on a.objective_id = o.id
      left join current cur on cur.objective_id = o.id
      left join spaced_counts sc on sc.objective_id = o.id
  ),
  bands as (
    select m.*,
           case
             when m.evidence_count = 0 then 'none'
             when m.seen = m.checks
               and m.current_correct = m.checks
               and m.days_with_evidence >= 3
               and m.span_days >= 7
               and m.spaced_correct_checks = m.checks
               and m.delayed_correct >= 1 then 'high'
             when m.seen = m.checks
               and m.days_with_evidence >= 2
               and m.spaced_correct_checks >= 1 then 'medium'
             else 'low'
           end as confidence
      from metrics m
  )
  select objective_id, checks, evidence_count, seen, current_correct,
         days_with_evidence, span_days, spaced_correct_checks, delayed_correct,
         first_evidence_at, last_evidence_at, confidence,
         case confidence
           when 'none' then 0
           when 'low' then 1
           when 'medium' then 2
           else 3
         end as confidence_rank
    from bands;
$function$;

comment on function public.my_objective_evidence_stats() is
  'Caller-only, published-quiz-only confidence metrics derived from objective_evidence. No uid parameter.';

revoke all on function public.my_objective_evidence_stats() from public, anon;
grant execute on function public.my_objective_evidence_stats() to authenticated;

-- ---------------------------------------------------------------- report RPCs

drop function if exists public.my_next_objective();
drop function if exists public.objective_review_questions(uuid, integer);
drop function if exists public.topic_objective_mastery(uuid);
drop function if exists public.my_objective_mastery();

create function public.topic_objective_mastery(_topic_id uuid)
returns table (
  objective_id uuid,
  code text,
  statement text,
  sort_order integer,
  checks integer,
  attempted integer,
  correct integer,
  state text,
  evidence_count integer,
  days_with_evidence integer,
  confidence text,
  confidence_rank integer
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  select o.id,
         o.code,
         o.statement,
         o.sort_order,
         coalesce(s.checks, 0),
         coalesce(s.seen, 0),
         coalesce(s.current_correct, 0),
         case
           when coalesce(s.seen, 0) = 0 then 'not_started'
           when coalesce(s.checks, 0) > 0
             and coalesce(s.current_correct, 0) >= s.checks then 'mastered'
           else 'working'
         end,
         coalesce(s.evidence_count, 0),
         coalesce(s.days_with_evidence, 0),
         coalesce(s.confidence, 'none'),
         coalesce(s.confidence_rank, 0)
    from public.learning_objectives o
    left join public.my_objective_evidence_stats() s on s.objective_id = o.id
   where o.topic_id = _topic_id
   order by o.sort_order, o.code;
$function$;

comment on function public.topic_objective_mastery(uuid) is
  'Per-objective state and evidence confidence for one topic, caller-only.';

revoke all on function public.topic_objective_mastery(uuid) from public, anon;
grant execute on function public.topic_objective_mastery(uuid) to authenticated;

create function public.my_objective_mastery()
returns table (
  subject_slug text,
  level text,
  topic_id uuid,
  topic_slug text,
  topic_name text,
  objective_id uuid,
  code text,
  statement text,
  sort_order integer,
  checks integer,
  attempted integer,
  correct integer,
  state text,
  stage integer,
  due_at timestamptz,
  overdue boolean,
  last_reviewed_at timestamptz,
  evidence_count integer,
  spaced_correct_checks integer,
  days_with_evidence integer,
  first_evidence_at timestamptz,
  last_evidence_at timestamptz,
  delayed_correct integer,
  confidence text,
  confidence_rank integer
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  select s.slug as subject_slug,
         sl.level::text as level,
         t.id as topic_id,
         t.slug as topic_slug,
         t.name as topic_name,
         o.id as objective_id,
         o.code,
         o.statement,
         o.sort_order,
         coalesce(st.checks, 0),
         coalesce(st.seen, 0),
         coalesce(st.current_correct, 0),
         case
           when coalesce(st.seen, 0) = 0 then 'not_started'
           when coalesce(st.checks, 0) > 0
             and coalesce(st.current_correct, 0) >= st.checks then 'mastered'
           else 'working'
         end,
         coalesce(r.stage, 0),
         r.due_at,
         (r.due_at is not null and r.due_at <= now()),
         r.last_reviewed_at,
         coalesce(st.evidence_count, 0),
         coalesce(st.spaced_correct_checks, 0),
         coalesce(st.days_with_evidence, 0),
         st.first_evidence_at,
         st.last_evidence_at,
         coalesce(st.delayed_correct, 0),
         coalesce(st.confidence, 'none'),
         coalesce(st.confidence_rank, 0)
    from public.learning_objectives o
    join public.topics t on t.id = o.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    left join public.my_objective_evidence_stats() st on st.objective_id = o.id
    left join public.objective_reviews r
      on r.objective_id = o.id and r.user_id = auth.uid()
   order by s.slug, sl.level, t.name, o.sort_order, o.code;
$function$;

comment on function public.my_objective_mastery() is
  'The caller''s per-objective state, schedule and evidence confidence.';

revoke all on function public.my_objective_mastery() from public, anon;
grant execute on function public.my_objective_mastery() to authenticated;

create function public.my_next_objective()
returns table (
  action text,
  subject_slug text,
  level text,
  topic_id uuid,
  topic_slug text,
  topic_name text,
  objective_id uuid,
  code text,
  statement text,
  checks integer,
  attempted integer,
  correct integer,
  state text,
  stage integer,
  due_at timestamptz,
  overdue boolean,
  confidence text,
  confidence_rank integer,
  evidence_count integer,
  days_with_evidence integer
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  select case
           when m.overdue then 'review'
           when m.state = 'working' then 'practise'
           when m.state = 'not_started' then 'start'
           else 'review'
         end as action,
         m.subject_slug, m.level, m.topic_id, m.topic_slug, m.topic_name,
         m.objective_id, m.code, m.statement,
         m.checks, m.attempted, m.correct, m.state, m.stage, m.due_at, m.overdue,
         m.confidence, m.confidence_rank, m.evidence_count, m.days_with_evidence
    from public.my_objective_mastery() m
   where m.checks > 0
   order by (case when m.overdue then 0 else 1 end),
            (case when m.overdue then now() - m.due_at else interval '0' end) desc,
            (case m.state when 'working' then 0 when 'not_started' then 1 else 2 end),
            (case when m.state = 'mastered' then m.confidence_rank else 0 end),
            (case when m.attempted > 0 then m.correct::numeric / greatest(m.checks, 1) else 1 end),
            m.last_reviewed_at asc nulls first,
            m.code
   limit 1;
$function$;

comment on function public.my_next_objective() is
  'The caller''s single weakest objective, including its evidence confidence.';

revoke all on function public.my_next_objective() from public, anon;
grant execute on function public.my_next_objective() to authenticated;

create function public.objective_review_questions(
  _objective_id uuid,
  _limit integer default 5
)
returns table (
  question_id uuid,
  question_text text,
  options jsonb,
  difficulty text,
  sort_order integer,
  attempts_count integer,
  last_correct boolean,
  last_attempt_at timestamptz,
  next_due_at timestamptz,
  stage integer,
  evidence_count integer,
  last_evidence_at timestamptz
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  with published as (
    select q.id,
           q.question_text,
           q.options,
           q.difficulty,
           q.sort_order,
           q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
     where q.objective_id = _objective_id
       and z.is_published = true
  ),
  evidence as (
    select e.question_id,
           count(*)::integer as evidence_count,
           max(e.occurred_at) as last_evidence_at,
           (array_agg(e.is_correct order by e.occurred_at desc, e.id desc))[1] as is_correct
      from public.objective_evidence e
      join published p on p.id = e.question_id
     where e.user_id = auth.uid()
     group by e.question_id
  )
  select q.id,
         q.question_text,
         q.options,
         q.difficulty,
         q.sort_order,
         coalesce(pa.attempts_count, 0),
         coalesce(ev.is_correct, pa.last_correct),
         pa.last_attempt_at,
         r.due_at,
         coalesce(r.stage, 0),
         coalesce(ev.evidence_count, 0),
         ev.last_evidence_at
    from published q
    left join public.practice_attempts pa
      on pa.question_id = q.id and pa.user_id = auth.uid()
    left join public.objective_reviews r
      on r.objective_id = q.objective_id and r.user_id = auth.uid()
    left join evidence ev on ev.question_id = q.id
   order by coalesce(ev.is_correct, pa.last_correct, false) asc,
            ev.last_evidence_at asc nulls first,
            q.sort_order
   limit greatest(1, least(20, coalesce(_limit, 5)));
$function$;

comment on function public.objective_review_questions(uuid, integer) is
  'The caller''s published checks for one objective, with evidence timestamps and no answer key.';

revoke all on function public.objective_review_questions(uuid, integer) from public, anon;
grant execute on function public.objective_review_questions(uuid, integer) to authenticated;

create function public.my_objective_evidence(
  _objective_id uuid,
  _limit integer default 20
)
returns table (
  question_id uuid,
  question_text text,
  difficulty text,
  source text,
  selected_option integer,
  is_correct boolean,
  delayed boolean,
  legacy boolean,
  occurred_at timestamptz
)
language sql
stable
security invoker
set search_path to 'public'
as $function$
  select e.question_id,
         q.question_text,
         e.difficulty,
         e.source,
         e.selected_option,
         e.is_correct,
         e.delayed,
         e.legacy,
         e.occurred_at
    from public.objective_evidence e
    join public.questions q on q.id = e.question_id
    join public.quizzes z on z.id = q.quiz_id
   where e.user_id = auth.uid()
     and e.objective_id = _objective_id
     and z.is_published = true
   order by e.occurred_at desc, e.id desc
   limit greatest(1, least(50, coalesce(_limit, 20)));
$function$;

comment on function public.my_objective_evidence(uuid, integer) is
  'The caller''s own evidence rows for one objective. Never returns correct_option.';

revoke all on function public.my_objective_evidence(uuid, integer) from public, anon;
grant execute on function public.my_objective_evidence(uuid, integer) to authenticated;
