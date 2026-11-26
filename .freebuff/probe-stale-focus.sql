-- Live, rollback-only proof of automatic stale focus-session set-aside.
--
-- Run with:
--   node .freebuff/apply-sql-file.cjs .freebuff/probe-stale-focus.sql
--
-- The dry-run wrapper executes this in one transaction and rolls it back. It
-- uses one existing account as a fixture and deletes/replaces only that
-- account's study_sessions inside the transaction.

begin;

do $probe$
declare
  v_uid uuid;
  v_session uuid;
  v_row public.study_sessions;
  v_summary jsonb;
  v_result jsonb;
begin
  select id into v_uid from auth.users order by created_at limit 1;
  if v_uid is null then
    raise exception 'probe needs one account fixture';
  end if;

  perform set_config(
    'request.jwt.claims',
    jsonb_build_object('sub', v_uid::text, 'role', 'authenticated')::text,
    true
  );

  delete from public.study_sessions where user_id = v_uid;

  -- 1. A 13-hour-old active row is set aside and the dashboard reports it as
  --    resumable rather than active. The unseen gap is capped at 20 minutes.
  insert into public.study_sessions (user_id, planned_minutes, status, started_at, elapsed_seconds)
  values (v_uid, 20, 'active', now() - interval '13 hours', 0)
  returning id into v_session;

  v_summary := public.my_xp_summary();
  select * into v_row from public.study_sessions where id = v_session;

  if v_row.status <> 'set_aside' then
    raise exception 'stale session should be set aside, got %', v_row.status;
  end if;
  if v_row.elapsed_seconds <> 1200 then
    raise exception 'stale session should bank 20 capped minutes, got % seconds', v_row.elapsed_seconds;
  end if;
  if v_summary->'today_active_session' <> 'null'::jsonb then
    raise exception 'stale session must not remain today_active_session: %', v_summary;
  end if;
  if v_summary->'paused_session'->>'id' is distinct from v_session::text then
    raise exception 'stale session should surface as paused_session: %', v_summary;
  end if;

  -- 2. It stays resumable, and resume preserves the banked time.
  v_result := public.resume_study_session(v_session);
  select * into v_row from public.study_sessions where id = v_session;
  if v_row.status <> 'active' then
    raise exception 'set-aside session should resume, got %', v_row.status;
  end if;
  if v_row.elapsed_seconds <> 1200 then
    raise exception 'resume should preserve 1200 seconds, got %', v_row.elapsed_seconds;
  end if;

  -- 3. A stale Finish click does not reward the idle gap or count as completed.
  delete from public.study_sessions where user_id = v_uid;
  insert into public.study_sessions (user_id, planned_minutes, status, started_at, elapsed_seconds)
  values (v_uid, 20, 'active', now() - interval '13 hours', 0)
  returning id into v_session;

  v_result := public.finish_study_session(v_session, true);
  select * into v_row from public.study_sessions where id = v_session;
  if v_row.status <> 'set_aside' then
    raise exception 'stale finish should remain set aside, got %', v_row.status;
  end if;
  if v_row.elapsed_seconds <> 1200 then
    raise exception 'stale finish should keep 1200 seconds, got %', v_row.elapsed_seconds;
  end if;
  if (v_result->>'xp_earned')::integer <> 0 then
    raise exception 'stale finish should award no XP, got %', v_result;
  end if;

  -- 4. A fresh active row (inside the 12-hour window) is not swept.
  delete from public.study_sessions where user_id = v_uid;
  insert into public.study_sessions (user_id, planned_minutes, status, started_at, elapsed_seconds)
  values (v_uid, 20, 'active', now() - interval '11 hours', 0)
  returning id into v_session;

  v_summary := public.my_xp_summary();
  select * into v_row from public.study_sessions where id = v_session;
  if v_row.status <> 'active' then
    raise exception 'fresh active session should remain active, got %', v_row.status;
  end if;
  if v_summary->'today_active_session'->>'id' is distinct from v_session::text then
    raise exception 'fresh session should remain today_active_session: %', v_summary;
  end if;
  if v_summary->'paused_session' <> 'null'::jsonb then
    raise exception 'fresh session should not create a paused_session: %', v_summary;
  end if;

  -- 5. Already-banked progress is not lost, and the total never exceeds the
  --    planned length when the sweep banks the current run.
  delete from public.study_sessions where user_id = v_uid;
  insert into public.study_sessions (user_id, planned_minutes, status, started_at, elapsed_seconds)
  values (v_uid, 20, 'active', now() - interval '13 hours', 300)
  returning id into v_session;

  perform public.my_xp_summary();
  select * into v_row from public.study_sessions where id = v_session;
  if v_row.status <> 'set_aside' then
    raise exception 'banked stale session should be set aside, got %', v_row.status;
  end if;
  if v_row.elapsed_seconds <> 1200 then
    raise exception 'banked 5 + capped 15 should be 1200 seconds, got %', v_row.elapsed_seconds;
  end if;

  delete from public.study_sessions where user_id = v_uid;

  raise notice 'stale focus session probe passed';
end
$probe$;

rollback;
