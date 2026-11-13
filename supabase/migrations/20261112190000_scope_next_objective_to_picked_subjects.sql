-- The dashboard's "next objective" card and the Mastery tab must follow the
-- same subject filter as every other page. my_next_objective() previously
-- ranked every objective in the catalogue, so a student who had picked only
-- Chemistry AS was offered a Computer Science 0478 objective under a notice
-- saying only their subjects were showing.
--
-- Keep the existing behaviour for an account with no picks (and for admins):
-- no prefs means no filter. Once a student has picked, only objectives in a
-- picked subject-level are eligible.

create or replace function public.my_next_objective()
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
     and (
       not exists (
         select 1
           from public.student_subject_prefs p
          where p.user_id = auth.uid()
       )
       or exists (
         select 1
           from public.student_subject_prefs p
           join public.topics t on t.subject_level_id = p.subject_level_id
          where p.user_id = auth.uid()
            and t.id = m.topic_id
       )
     )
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
  'The caller''s single weakest objective in a picked subject-level, including its evidence confidence.';

revoke all on function public.my_next_objective() from public, anon;
grant execute on function public.my_next_objective() to authenticated;
