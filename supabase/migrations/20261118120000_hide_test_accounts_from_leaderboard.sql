-- Hide test and probe accounts from the student leaderboard.
--
-- Every automated account created by the repo's probes uses a reserved,
-- non-routable domain: @igcse-platform.local, plus the seeded
-- student@clutchmarks.test fixture. Those are not real students, but they have
-- XP from verification runs and were outranking real accounts.
--
-- Filtering lives in the view, not the page, so a test account can never reach
-- a browser through leaderboard_public. A null profile email is kept: OAuth
-- profiles are not guaranteed to carry one, and only the reserved domains are
-- test accounts.
--
-- This migration also carries the leaderboard guarantees from
-- 20261007140000_gamification_wellbeing_rework.sql, which the live view never
-- received:
--
--   a) The view runs with owner rights (security_invoker = false). Under the
--      invoker's rights a student's deny-all RLS on xp_events makes every row
--      read as 0 XP and the HAVING clause then drops it, so the board was empty
--      for everyone. The view exposes only aggregates plus a display name.
--   b) display_name comes from full_name / username / 'Student' and never falls
--      back to the email local part, which published half of every address.
--   c) Students who turned student_prefs.leaderboard_visible off are excluded.
--
-- CREATE OR REPLACE is deliberate: it keeps the view's existing grants while
-- replacing the definition, so a re-run only changes what is written here.

create or replace view public.leaderboard_public
with (security_invoker = false) as
select
  p.user_id,
  coalesce(
    nullif(btrim(p.full_name), ''),
    nullif(btrim(p.username), ''),
    'Student'
  ) as display_name,
  coalesce(sum(e.points), 0)::integer as xp_all_time,
  coalesce(
    sum(
      case
        when e.created_at >= now() - interval '30 days' then e.points
        else null::integer
      end
    ),
    0::bigint
  )::integer as xp_30d
from public.profiles p
join public.user_roles r
  on r.user_id = p.user_id
  and r.role in ('student', 'parent')
  and r.is_approved
left join public.student_prefs sp on sp.user_id = p.user_id
left join public.xp_events e on e.user_id = p.user_id
where coalesce(sp.leaderboard_visible, true)
  and (
    p.email is null
    or (
      p.email not ilike '%@igcse-platform.local'
      and p.email not ilike '%@clutchmarks.test'
    )
  )
group by p.user_id, display_name
having coalesce(sum(e.points), 0::bigint) > 0;

grant select on public.leaderboard_public to authenticated;
grant select on public.leaderboard_public to service_role;
