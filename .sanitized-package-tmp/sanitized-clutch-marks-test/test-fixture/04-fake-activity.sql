-- Fake activity so the dashboards, grade book and analytics render with data.
-- Deliberately narrow: no answer scripts, no AI marking rows, no audit trail.

begin;


insert into public.student_subject_prefs (user_id, subject_level_id)
select u.id, sl.id
  from (values ('cca8b2c1-fffc-40b0-88b4-cdad55a25413'), ('30ea91a8-8b5b-438f-8701-c8320328ac92'), ('66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76')) as t(uid)
  join auth.users u on u.id = t.uid::uuid
  join public.subject_levels sl on true
 where sl.level = 'OL'::public.subject_level
on conflict do nothing;

insert into public.xp_events (user_id, tool, ref, points, created_at)
select u.id, 'fixture', 'seed-' || g, 25, now() - (g * interval '1 hour')
  from (values ('cca8b2c1-fffc-40b0-88b4-cdad55a25413'), ('30ea91a8-8b5b-438f-8701-c8320328ac92'), ('66fa1f5a-a2b1-4c23-8cb1-4282e80a1b76')) as t(uid)
  join auth.users u on u.id = t.uid::uuid
  cross join generate_series(1, 4) as g;

insert into public.streaks (user_id, current_streak, longest_streak, last_active)
select u.id, 4, 9, current_date
  from (values ('cca8b2c1-fffc-40b0-88b4-cdad55a25413'), ('30ea91a8-8b5b-438f-8701-c8320328ac92')) as t(uid)
  join auth.users u on u.id = t.uid::uuid
on conflict do nothing;

commit;
