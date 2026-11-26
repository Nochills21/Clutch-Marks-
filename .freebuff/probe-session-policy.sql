-- Live, rollback-only proof of the session policy.
--
-- Run with:
--   node .freebuff/apply-sql-file.cjs .freebuff/probe-session-policy.sql
--
-- The dry run wraps this file in one transaction and rolls it back. It picks an
-- existing admin as a fixture, replaces its session rows and sign-in timestamp
-- inside the transaction, and restores everything by rollback.

begin;

do $probe$
declare
  v_uid uuid;
  v_session uuid := gen_random_uuid();
  v_result jsonb;
begin
  select ur.user_id
    into v_uid
    from public.user_roles ur
   where ur.role = 'admin'::public.app_role
   order by ur.user_id
   limit 1;

  if v_uid is null then
    raise exception 'probe needs one admin fixture';
  end if;

  perform set_config(
    'request.jwt.claims',
    jsonb_build_object(
      'sub', v_uid::text,
      'role', 'authenticated',
      'aal', 'aal2',
      'session_id', v_session::text
    )::text,
    true
  );

  -- Absolute limit: 30 days + 1 second.
  -- The token's GoTrue session must exist. claim_live_session() refuses a JWT
  -- whose auth.sessions row is gone with reason 'displaced' *before* it looks at
  -- either clock (base.sql:1458), so without this fixture the expiry branches are
  -- unreachable and the probe reads 'displaced' for every case.
  delete from auth.sessions where id = v_session;
  insert into auth.sessions (id, user_id, created_at, updated_at)
  values (v_session, v_uid, now(), now());

  delete from public.user_sessions where user_id = v_uid;
  insert into public.user_sessions (user_id, session_id, created_at, last_seen_at)
  values (v_uid, v_session, now() - interval '30 days 1 second', now() - interval '1 hour');

  v_result := public.claim_live_session();
  if v_result->>'reason' is distinct from 'session_timebox' then
    raise exception 'timebox claim should refuse, got %', v_result;
  end if;
  v_result := public.my_session_state();
  if v_result->>'reason' is distinct from 'session_timebox' then
    raise exception 'timebox state should report expiry, got %', v_result;
  end if;
  if public.is_live_session() then
    raise exception 'timebox session should not be live';
  end if;

  -- Inactivity limit: 14 days without a claim.
  -- The token's GoTrue session must exist. claim_live_session() refuses a JWT
  -- whose auth.sessions row is gone with reason 'displaced' *before* it looks at
  -- either clock (base.sql:1458), so without this fixture the expiry branches are
  -- unreachable and the probe reads 'displaced' for every case.
  delete from auth.sessions where id = v_session;
  insert into auth.sessions (id, user_id, created_at, updated_at)
  values (v_session, v_uid, now(), now());

  delete from public.user_sessions where user_id = v_uid;
  insert into public.user_sessions (user_id, session_id, created_at, last_seen_at)
  values (v_uid, v_session, now() - interval '1 day', now() - interval '14 days 1 second');

  v_result := public.claim_live_session();
  if v_result->>'reason' is distinct from 'inactivity_timeout' then
    raise exception 'inactivity claim should refuse, got %', v_result;
  end if;
  v_result := public.my_session_state();
  if v_result->>'reason' is distinct from 'inactivity_timeout' then
    raise exception 'inactivity state should report expiry, got %', v_result;
  end if;
  if public.is_live_session() then
    raise exception 'inactive session should not be live';
  end if;

  -- Fresh session: claim succeeds and both RPCs agree it is live.
  -- The token's GoTrue session must exist. claim_live_session() refuses a JWT
  -- whose auth.sessions row is gone with reason 'displaced' *before* it looks at
  -- either clock (base.sql:1458), so without this fixture the expiry branches are
  -- unreachable and the probe reads 'displaced' for every case.
  delete from auth.sessions where id = v_session;
  insert into auth.sessions (id, user_id, created_at, updated_at)
  values (v_session, v_uid, now(), now());

  delete from public.user_sessions where user_id = v_uid;
  insert into public.user_sessions (user_id, session_id, created_at, last_seen_at)
  values (v_uid, v_session, now(), now());

  v_result := public.claim_live_session();
  if coalesce((v_result->>'ok')::boolean, false) is not true then
    raise exception 'fresh claim should succeed, got %', v_result;
  end if;
  v_result := public.my_session_state();
  if coalesce((v_result->>'live')::boolean, false) is not true then
    raise exception 'fresh state should be live, got %', v_result;
  end if;
  if not public.is_live_session() then
    raise exception 'fresh session should be live';
  end if;

  -- Admin freshness: 24 hours + 1 second is stale; now is fresh.
  update auth.users
     set last_sign_in_at = now() - interval '24 hours 1 second'
   where id = v_uid;
  if public.is_admin(v_uid) then
    raise exception 'stale admin should not pass is_admin';
  end if;

  update auth.users set last_sign_in_at = now() where id = v_uid;
  if not public.is_admin(v_uid) then
    raise exception 'fresh AAL2 admin should pass is_admin';
  end if;

  raise notice 'session policy probe passed';
end
$probe$;

rollback;
