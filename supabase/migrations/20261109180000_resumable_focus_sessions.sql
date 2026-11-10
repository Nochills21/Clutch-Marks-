-- Paused focus sessions are resumable.
--
-- `set_aside` already kept the row, but nothing could turn it back into an
-- active session, and the UI's copy promised the student could pick it up
-- later. This adds the missing half: elapsed active seconds are accumulated
-- across pauses, a resume RPC re-opens the same row, and my_xp_summary exposes
-- the most recent paused session to the dashboard.
--
-- Pause time is deliberately excluded from elapsed_seconds. A student who sets
-- a session aside at 10 minutes and returns tomorrow still has 10 minutes done,
-- not 24 hours.
alter table public.study_sessions
  add column if not exists elapsed_seconds integer not null default 0
  check (elapsed_seconds >= 0);

-- Rows paused before this migration have their whole wall-clock interval as
-- their active time (there was no prior resume feature to introduce gaps).
update public.study_sessions
   set elapsed_seconds = greatest(0, floor(extract(epoch from (ended_at - started_at))))::integer
 where ended_at is not null
   and elapsed_seconds = 0;

create or replace function public.start_study_session(_minutes integer default 20)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;
  if _minutes not in (10, 20, 30) then raise exception 'Choose a 10, 20 or 30 minute session'; end if;

  update public.study_sessions
     set status = 'set_aside',
         ended_at = now(),
         elapsed_seconds = elapsed_seconds
           + greatest(0, floor(extract(epoch from (now() - started_at))))::integer
   where user_id = _uid and status = 'active';

  insert into public.study_sessions (user_id, planned_minutes)
  values (_uid, _minutes)
  returning * into _row;

  return jsonb_build_object(
    'id', _row.id,
    'planned_minutes', _row.planned_minutes,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds
  );
end;
$function$;

create or replace function public.finish_study_session(_session_id uuid, _completed boolean default true)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
  _xp integer := 0;
  _week_days integer;
  _goal integer;
  _goal_met boolean;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;

  select * into _row from public.study_sessions
   where id = _session_id and user_id = _uid;
  if not found then raise exception 'Session not found'; end if;

  update public.study_sessions
     set status = case when _completed then 'completed' else 'set_aside' end,
         ended_at = now(),
         elapsed_seconds = elapsed_seconds
           + case
               when status = 'active'
                 then greatest(0, floor(extract(epoch from (now() - started_at))))::integer
               else 0
             end
   where id = _session_id and user_id = _uid;

  if _completed and _row.status = 'active' then
    if public.award_xp(_uid, 'session', _session_id::text, 20, 40, 600) then
      _xp := 20;
    end if;
    perform public.touch_streak(_uid);
  end if;

  select count(distinct created_at::date) into _week_days
  from public.xp_events
  where user_id = _uid and created_at >= date_trunc('week', current_date)::date
    and created_at < date_trunc('week', current_date)::date + 7;

  _goal := coalesce((select weekly_goal_days from public.student_prefs where user_id = _uid), 3);
  _goal_met := public.today_goal_met(_uid);

  return jsonb_build_object(
    'xp_earned', _xp,
    'days_this_week', coalesce(_week_days, 0),
    'weekly_goal_days', _goal,
    'weekly_goal_met', coalesce(_week_days, 0) >= _goal,
    'today_goal_met', _goal_met
  );
end;
$function$;

create or replace function public.resume_study_session(_session_id uuid)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _uid uuid := auth.uid();
  _row public.study_sessions;
begin
  if _uid is null then raise exception 'Not authenticated'; end if;

  select * into _row
    from public.study_sessions
   where id = _session_id and user_id = _uid
   for update;
  if not found then raise exception 'Session not found'; end if;
  if _row.status <> 'set_aside' then
    raise exception 'Only a paused session can be resumed';
  end if;
  if exists (
    select 1 from public.study_sessions
     where user_id = _uid and status = 'active'
  ) then
    raise exception 'Another focus session is already in progress';
  end if;

  update public.study_sessions
     set status = 'active',
         started_at = now(),
         ended_at = null
   where id = _session_id and user_id = _uid
   returning * into _row;

  return jsonb_build_object(
    'id', _row.id,
    'planned_minutes', _row.planned_minutes,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds
  );
end;
$function$;

revoke all on function public.resume_study_session(uuid) from public, anon;
grant execute on function public.resume_study_session(uuid) to authenticated;

create or replace function public.my_xp_summary()
returns jsonb
language sql
security definer
set search_path to 'public'
as $function$
  with me as (select auth.uid() as uid),
  wk as (select date_trunc('week', current_date)::date as ws),
  days as (
    select distinct e.created_at::date as d
    from public.xp_events e, me
    where e.user_id = me.uid and e.created_at >= (select ws from wk)
  ),
  prefs as (select p.* from public.student_prefs p, me where p.user_id = me.uid)
  select jsonb_build_object(
    'xp_all_time', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me)), 0),
    'xp_today', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me) and created_at >= current_date), 0),
    'xp_30d', coalesce((select sum(points) from public.xp_events where user_id = (select uid from me) and created_at >= now() - interval '30 days'), 0),
    'caps_used', (select jsonb_object_agg(tool, points) from public.xp_daily where user_id = (select uid from me) and day = current_date),
    -- Repurposed, and now non-punishing: days studied this week.
    'streak', (select count(*) from days),
    'longest_streak', coalesce((select longest_streak from public.streaks where user_id = (select uid from me)), 0),
    'days_this_week', (select count(*) from days),
    'week_days', coalesce((select jsonb_agg(distinct extract(isodow from d)) from days), '[]'::jsonb),
    'weekly_goal_days', coalesce((select weekly_goal_days from prefs), 3),
    'weekly_goal_met', (select count(*) from days) >= coalesce((select weekly_goal_days from prefs), 3),
    'session_minutes', coalesce((select session_minutes from prefs), 20),
    'leaderboard_visible', coalesce((select leaderboard_visible from prefs), true),
    'reminders_enabled', coalesce((select reminders_enabled from prefs), true),
    'animations_enabled', coalesce((select animations_enabled from prefs), true),
    'encouragement_enabled', coalesce((select encouragement_enabled from prefs), true),
    'today_goal_met', public.today_goal_met((select uid from me)),
    'today_active_session', coalesce((
      select jsonb_build_object(
        'id', s.id,
        'planned_minutes', s.planned_minutes,
        'started_at', s.started_at,
        'elapsed_seconds', s.elapsed_seconds
      )
      from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'active'
      limit 1
    ), 'null'::jsonb),
    'paused_session', coalesce((
      select jsonb_build_object(
        'id', s.id,
        'planned_minutes', s.planned_minutes,
        'started_at', s.started_at,
        'elapsed_seconds', s.elapsed_seconds
      )
      from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'set_aside'
      order by s.ended_at desc nulls last
      limit 1
    ), 'null'::jsonb),
    'sessions_this_week', (
      select count(*) from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'completed'
        and s.started_at >= (select ws from wk)
    )
  );
$function$;

revoke all on function public.my_xp_summary() from public, anon;
grant execute on function public.my_xp_summary() to authenticated;
