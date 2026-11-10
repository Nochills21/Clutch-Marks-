-- Restore the weekly XP summary that the dashboard reads.
--
-- The supporting objects from 20261007140000 (student_prefs, study_sessions,
-- the session RPCs and today_goal_met) are live, but my_xp_summary was still the
-- legacy six-key body from 20260923150000. The dashboard therefore saw no
-- days_this_week, week_days, weekly_goal_*, session_minutes, today_goal_met,
-- today_active_session or sessions_this_week.
--
-- Keep this definition in step with the one in
-- 20261007140000_gamification_wellbeing_rework.sql. The only additional
-- statement here is the anonymous-execute revocation already required by
-- 20261103130000_content_paywall.sql.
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
      select jsonb_build_object('id', s.id, 'planned_minutes', s.planned_minutes, 'started_at', s.started_at)
      from public.study_sessions s, me
      where s.user_id = me.uid and s.status = 'active'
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
