-- The XP ledger, made impossible to replay or farm.
--
-- `xp_events` already had the two things a replay-proof ledger needs: a unique
-- index on (user_id, tool, ref) and an `award_xp` that inserts with
-- `on conflict do nothing` and returns false when nothing was inserted. Two gaps
-- remained, and they are what this migration closes:
--
--   1. **Direct execution.** `award_xp` is security definer and the student
--      supplies `p_ref`. If `authenticated` can execute it, any student can mint
--      XP for invented refs — `select award_xp(auth.uid(),'quiz','made-up-1',20,200)`
--      — up to the daily cap per tool, with no question answered. The function is
--      only ever called from inside other definer functions (grade_quiz,
--      check_practice_answer, finish_study_session), where EXECUTE is checked as
--      the owner, so revoking it from clients removes nothing the app uses.
--
--   2. **A displaced session.** Workstream B's one-live-session rule is only
--      real where value is handed out. `award_xp` is that place: a tab that has
--      been displaced keeps its token until it expires, but it stops earning as
--      soon as the account's live session moved. It returns false rather than
--      raising, so grading still reports marks to that tab while paying nothing.
--
-- Idempotent; no BEGIN/COMMIT. Depends on 20261107100000_one_live_session.sql.

create or replace function public.award_xp(
  p_user_id uuid,
  p_tool text,
  p_ref text,
  p_points integer,
  p_daily_cap integer,
  p_min_gap_seconds integer default 0
)
returns boolean
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_today date := current_date;
  v_today_points integer;
  v_last_event timestamptz;
  v_paid integer;
begin
  if p_user_id is null or p_points is null or p_points <= 0 then
    return false;
  end if;
  if p_tool is null or p_ref is null or length(btrim(p_ref)) = 0 then
    return false;
  end if;
  -- Admins never earn XP: they aren't students and it blocks self-farming.
  if exists (select 1 from public.user_roles r where r.user_id = p_user_id and r.role = 'admin') then
    return false;
  end if;
  -- A displaced session earns nothing. A service-role caller (no auth.uid()) and
  -- an unclaimed account are unaffected, so this cannot lock anyone out.
  if auth.uid() is not null and p_user_id = auth.uid() and not public.is_live_session() then
    return false;
  end if;

  -- Dedupe: identical (user, tool, ref) already paid → no-op. The unique index,
  -- not a SELECT-then-INSERT, is what makes a simultaneous replay safe.
  insert into public.xp_events (user_id, tool, ref, points)
  values (p_user_id, p_tool, p_ref, p_points)
  on conflict (user_id, tool, ref) do nothing;

  if not found then
    return false;
  end if;

  -- Burst guard: too soon after the previous event of this tool.
  if p_min_gap_seconds > 0 then
    select max(created_at) into v_last_event from public.xp_events e
    where e.user_id = p_user_id and e.tool = p_tool and e.created_at < (select created_at from public.xp_events x where (x.user_id, x.tool, x.ref) = (p_user_id, p_tool, p_ref));
    if v_last_event is not null and now() - v_last_event < make_interval(secs => p_min_gap_seconds) then
      delete from public.xp_events where user_id = p_user_id and tool = p_tool and ref = p_ref;
      return false;
    end if;
  end if;

  -- Daily cap (points, not events — students can't game small awards).
  insert into public.xp_daily (user_id, day, tool, points) values (p_user_id, v_today, p_tool, 0)
  on conflict (user_id, day, tool) do nothing;
  select points into v_today_points from public.xp_daily
    where user_id = p_user_id and day = v_today and tool = p_tool for update;

  if v_today_points >= p_daily_cap then
    delete from public.xp_events where user_id = p_user_id and tool = p_tool and ref = p_ref;
    return false;
  end if;

  v_paid := least(p_points, p_daily_cap - v_today_points);
  update public.xp_daily set points = points + v_paid
    where user_id = p_user_id and day = v_today and tool = p_tool;
  update public.xp_events set points = v_paid
    where user_id = p_user_id and tool = p_tool and ref = p_ref;
  return v_paid > 0;
end;
$function$;

-- Clients never call this directly; the definer functions that do keep working.
revoke all on function public.award_xp(uuid, text, text, integer, integer, integer) from public, anon, authenticated;
grant execute on function public.award_xp(uuid, text, text, integer, integer, integer) to service_role;

-- A table an operator can read instead of guessing why XP looks wrong.
create or replace function public.xp_ledger_integrity()
returns table (
  user_id uuid,
  total_points bigint,
  events integer,
  duplicate_refs integer,
  orphan_daily_rows integer
)
language sql
stable
security definer
set search_path to 'public'
as $function$
  select
    e.user_id,
    coalesce(sum(e.points), 0)::bigint as total_points,
    count(*)::integer as events,
    (select count(*)::integer from (
       select 1 from public.xp_events x
        where x.user_id = e.user_id
        group by x.user_id, x.tool, x.ref
       having count(*) > 1
     ) d) as duplicate_refs,
    (select count(*)::integer from public.xp_daily y
      where y.user_id = e.user_id
        and y.points > 0
        and not exists (
          select 1 from public.xp_events x
           where x.user_id = y.user_id
             and x.tool = y.tool
             and x.created_at::date = y.day
        )) as orphan_daily_rows
  from public.xp_events e
  group by e.user_id;
$function$;

revoke all on function public.xp_ledger_integrity() from public, anon, authenticated;
grant execute on function public.xp_ledger_integrity() to service_role;
