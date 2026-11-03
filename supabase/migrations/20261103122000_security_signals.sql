-- Tier 3: the detection half.
--
-- Everything an attack would leave behind is already recorded and was being
-- read by nobody: `rate_limit_events` holds every charge of every budget,
-- `quiz_attempts` holds every graded submission, `email_suppressions` holds
-- bounces and complaints, `admin_audit_log` holds every privileged action, and
-- `auth.users.created_at` holds every account. This function turns them into one
-- admin-gated report so "someone was poking at it" is something you can see
-- rather than infer after the fact.
--
-- Same shape and the same rule as `content_integrity_findings()`: computed live
-- on every call (a stale all-clear is worse than no panel), and gated on
-- `is_admin(auth.uid())`, which means role **and** AAL2.
--
-- Severity is a threshold, not a verdict: a busy hour is not an attack, it is a
-- reason to look. The numbers are chosen to sit well above a real cohort and
-- well below a script.

begin;

create or replace function public.security_signals()
returns table (
  section text,
  label text,
  detail text,
  metric bigint,
  severity text
)
language plpgsql
stable
security definer
set search_path = public, pg_temp
as $function$
declare
  _uid uuid := auth.uid();
begin
  if not public.is_admin(_uid) then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- Accounts created per hour. A launch day looks like a spike here, which is
  -- why the wording is "warn" and not "blocked" — it is a prompt to look at the
  -- domains, not an alarm on its own.
  return query
    select 'signup'::text,
           to_char(h.hour, 'Mon DD HH24:00')::text,
           'accounts created',
           coalesce(c.n, 0)::bigint,
           case when coalesce(c.n, 0) >= 20 then 'warn' else 'info' end
      from generate_series(
             date_trunc('hour', now()) - interval '23 hours',
             date_trunc('hour', now()),
             interval '1 hour'
           ) as h(hour)
      left join (
        select date_trunc('hour', u.created_at) as hour, count(*) as n
          from auth.users u
         where u.created_at > now() - interval '24 hours'
         group by 1
      ) c on c.hour = h.hour
     order by h.hour desc;

  -- Who is spending throttled budgets. This is the table that would have shown
  -- the bulk answer-key extraction: one account with an outlier count on
  -- quiz_grade, or on practice_check, which is four calls per question.
  return query
    select 'throttle'::text,
           e.bucket,
           coalesce(p.username, '(no username)') || ' · ' || left(e.subject::text, 8),
           count(*)::bigint,
           case when count(*) >= 50 then 'warn' else 'info' end
      from public.rate_limit_events e
      left join public.profiles p on p.user_id = e.subject
     where e.created_at > now() - interval '24 hours'
     group by e.bucket, e.subject, p.username
     order by count(*) desc, e.bucket
     limit 15;

  -- Quiz submissions per account, which is the observable side of grading.
  return query
    select 'grading'::text,
           coalesce(p.username, '(no username)') || ' · ' || left(qa.user_id::text, 8),
           count(distinct qa.quiz_id) || ' distinct quizzes',
           count(*)::bigint,
           case when count(*) >= 25 then 'warn' else 'info' end
      from public.quiz_attempts qa
      left join public.profiles p on p.user_id = qa.user_id
     where qa.completed_at > now() - interval '24 hours'
     group by qa.user_id, p.username
     order by count(*) desc
     limit 10;

  -- Deliverability: a bounce spike usually means someone is signing up with
  -- addresses they do not own, or a sender is misconfigured.
  return query
    select 'email'::text,
           s.reason,
           'suppressed recipients, 7 days',
           count(*)::bigint,
           'info'::text
      from public.email_suppressions s
     where s.created_at > now() - interval '7 days'
     group by s.reason
     order by count(*) desc;

  -- Privileged activity, by action, so an unexpected one is visible without
  -- opening the audit log and paging.
  return query
    select 'audit'::text,
           a.action,
           'admin actions, 7 days',
           count(*)::bigint,
           'info'::text
      from public.admin_audit_log a
     where a.created_at > now() - interval '7 days'
     group by a.action
     order by count(*) desc
     limit 12;
end;
$function$;

revoke all on function public.security_signals() from public;
revoke all on function public.security_signals() from anon;
grant execute on function public.security_signals() to authenticated;
grant execute on function public.security_signals() to service_role;

comment on function public.security_signals() is
  'Admin-only (role + AAL2) live view of signups, throttled actions, grading volume, email suppressions and privileged actions.';

commit;
