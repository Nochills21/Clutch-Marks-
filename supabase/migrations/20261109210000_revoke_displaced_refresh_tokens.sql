-- Single-session enforcement terminates the displaced GoTrue session.
--
-- The previous `claim_live_session` moved only `public.user_sessions`. That left
-- the old refresh token alive: GoTrue permits a revoked token to be reused for
-- its 10-second reuse interval, and the old session could keep rotating. The
-- reliable revocation point is `auth.sessions` itself. GoTrue's own sign-out
-- removes the session row, and `auth.refresh_tokens.session_id` has
-- `ON DELETE CASCADE`, so deleting the displaced session immediately removes
-- all of its refresh tokens.
--
-- Scope:
--   * a new claim deletes every other GoTrue session on the account;
--   * a displaced session deletes its own auth session, leaving the newer one;
--   * an inactivity/absolute expiry deletes the expired auth session;
--   * `claim_live_session` refuses a JWT whose auth session row is already gone,
--     so an old access token cannot reclaim the slot before it expires.
--
-- An already-issued access token still works against non-session RPCs until its
-- own `exp`. That is a property of signed JWTs, not something this function can
-- change; `jwt_exp` is 1800 seconds on this project. Session-aware checks such as
-- `is_live_session` and the claim/session-state RPCs reject it.
--
-- The helper writes GoTrue-owned tables because this project has no usable
-- service-role credential outside the functions (see 20261107100000). It is
-- internal: no client role can execute it.
--
-- Idempotent; no BEGIN/COMMIT (apply-sql-file.cjs wraps the dry run).

create or replace function public.revoke_auth_sessions(
  _uid uuid,
  _keep_session_id uuid default null,
  _only_session_id uuid default null
)
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _deleted integer := 0;
begin
  if _uid is null then
    return 0;
  end if;

  -- `base.sql` does not preserve function grants, so a restore recreates this
  -- helper with Postgres's default PUBLIC EXECUTE. Keep the ownership check here
  -- as well: a signed-in caller may only terminate its own sessions, and anon is
  -- refused even when the grant is wrong. Service-role callers have no uid.
  if coalesce(auth.role(), '') <> 'service_role'
     and (auth.uid() is null or auth.uid() <> _uid) then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- `auth.refresh_tokens.session_id` and `auth.mfa_amr_claims.session_id` both
  -- cascade from this table. Deleting the session is GoTrue's own sign-out
  -- shape, and it avoids the refresh-token reuse interval entirely.
  delete from auth.sessions s
   where s.user_id = _uid
     and case
           when _only_session_id is not null then s.id = _only_session_id
           else _keep_session_id is null or s.id is distinct from _keep_session_id
         end;

  get diagnostics _deleted = row_count;
  return _deleted;
end;
$function$;

comment on function public.revoke_auth_sessions(uuid, uuid, uuid) is
  'Deletes GoTrue sessions for one account, optionally keeping or targeting one session. Refresh tokens cascade. Internal only.';

revoke all on function public.revoke_auth_sessions(uuid, uuid, uuid) from public, anon, authenticated;

comment on table public.user_sessions is
  'One live session per account. claim_live_session()/my_session_state() terminate displaced or expired GoTrue sessions; see 20261109210000.';

create or replace function public.claim_live_session()
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_uid uuid := auth.uid();
  v_session uuid := public.current_session_id();
  v_replaced integer := 0;
  v_sessions_deleted integer := 0;
  v_live public.user_sessions;
  v_blocked public.user_sessions;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;
  if v_session is null then
    -- A token without a session claim cannot be told apart from a token minted
    -- before this feature existed; refuse rather than invent a session id.
    return jsonb_build_object('ok', false, 'reason', 'no_session_claim');
  end if;

  -- A session that already hit a hard limit stays dead. A displaced session is
  -- dead too: letting it re-claim would let an old tab kick out the newer one.
  select * into v_blocked
    from public.user_sessions
   where user_id = v_uid
     and session_id = v_session
     and revoked_at is not null
     and revoked_reason in ('inactivity_timeout', 'session_timebox', 'replaced_by_new_sign_in')
   limit 1;
  if found then
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    if v_blocked.revoked_reason = 'replaced_by_new_sign_in' then
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'displaced');
    end if;
    return jsonb_build_object('ok', false, 'live', false, 'reason', v_blocked.revoked_reason);
  end if;

  -- The JWT can outlive the GoTrue session it names. If the session row is
  -- gone, this token was displaced or signed out; it must never claim again.
  if not exists (
    select 1 from auth.sessions s
     where s.id = v_session and s.user_id = v_uid
  ) then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    return jsonb_build_object('ok', false, 'live', false, 'reason', 'displaced');
  end if;

  -- Re-claiming the tab that is already live is a touch, not a replacement, but
  -- only while both clocks are still inside their limits. Check before touching
  -- `last_seen_at`, otherwise every focus would renew an idle session forever.
  select * into v_live
    from public.user_sessions
   where user_id = v_uid and revoked_at is null
   for update;

  if found and v_live.session_id = v_session then
    if v_live.created_at <= now() - interval '30 days' then
      update public.user_sessions
         set revoked_at = now(), revoked_reason = 'session_timebox'
       where id = v_live.id;
      perform public.revoke_auth_sessions(v_uid, null, v_session);
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'session_timebox');
    end if;
    if v_live.last_seen_at <= now() - interval '14 days' then
      update public.user_sessions
         set revoked_at = now(), revoked_reason = 'inactivity_timeout'
       where id = v_live.id;
      perform public.revoke_auth_sessions(v_uid, null, v_session);
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'inactivity_timeout');
    end if;
    update public.user_sessions
       set last_seen_at = now()
     where id = v_live.id;
    return jsonb_build_object('ok', true, 'session_id', v_session, 'replaced', 0, 'already_live', true);
  end if;

  -- A revoked row for this same session id would collide with the
  -- (user_id, session_id) index below; it carries no history worth keeping.
  -- Policy-expired and displaced rows were returned above, so this only removes
  -- a row that was revoked for another reason.
  delete from public.user_sessions
   where user_id = v_uid and session_id = v_session and revoked_at is not null;

  update public.user_sessions
     set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
   where user_id = v_uid and revoked_at is null;
  get diagnostics v_replaced = row_count;

  begin
    insert into public.user_sessions (user_id, session_id)
    values (v_uid, v_session)
    on conflict (user_id) where revoked_at is null
    do update set session_id = excluded.session_id,
                  created_at = now(),
                  last_seen_at = now(),
                  revoked_at = null,
                  revoked_reason = null;
  exception when unique_violation then
    -- Two claims raced; the loser revokes and retries once. One row survives.
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and revoked_at is null and session_id <> v_session;
    update public.user_sessions set last_seen_at = now()
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    if not found then
      insert into public.user_sessions (user_id, session_id)
      values (v_uid, v_session);
    end if;
  end;

  -- Keep the claiming session; every other GoTrue session on this account is
  -- terminated, and its refresh tokens disappear through the FK cascade.
  v_sessions_deleted := public.revoke_auth_sessions(v_uid, v_session, null);

  return jsonb_build_object(
    'ok', true,
    'session_id', v_session,
    'replaced', v_replaced,
    'sessions_revoked', v_sessions_deleted
  );
end;
$function$;

revoke all on function public.claim_live_session() from public, anon;
grant execute on function public.claim_live_session() to authenticated, service_role;

create or replace function public.my_session_state()
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_uid uuid := auth.uid();
  v_session uuid := public.current_session_id();
  v_live public.user_sessions;
  v_blocked public.user_sessions;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;
  if v_session is null then
    return jsonb_build_object('ok', false, 'reason', 'no_session_claim');
  end if;

  select * into v_blocked
    from public.user_sessions
   where user_id = v_uid
     and session_id = v_session
     and revoked_at is not null
     and revoked_reason in ('inactivity_timeout', 'session_timebox')
   limit 1;
  if found then
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', v_blocked.revoked_reason);
  end if;

  -- A signed-out or displaced JWT can still poll with its access token. If the
  -- GoTrue session is gone, report the displacement and retire any stale row.
  if not exists (
    select 1 from auth.sessions s
     where s.id = v_session and s.user_id = v_uid
  ) then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'replaced_by_new_sign_in'
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
  end if;

  select * into v_live
    from public.user_sessions
   where user_id = v_uid and revoked_at is null
   limit 1;

  if not found then
    return jsonb_build_object('ok', true, 'live', true, 'unclaimed', true);
  end if;

  if v_live.session_id <> v_session then
    -- Keep the newer live session; terminate only this displaced tab's.
    perform public.revoke_auth_sessions(v_uid, v_live.session_id, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
  end if;

  if v_live.created_at <= now() - interval '30 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'session_timebox'
     where id = v_live.id;
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'session_timebox');
  end if;

  if v_live.last_seen_at <= now() - interval '14 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'inactivity_timeout'
     where id = v_live.id;
    perform public.revoke_auth_sessions(v_uid, null, v_session);
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'inactivity_timeout');
  end if;

  update public.user_sessions set last_seen_at = now()
   where id = v_live.id;
  return jsonb_build_object('ok', true, 'live', true);
end;
$function$;

revoke all on function public.my_session_state() from public, anon;
grant execute on function public.my_session_state() to authenticated, service_role;

-- `is_live_session` is the value-RPC guard. Include the GoTrue session row so a
-- JWT whose session was signed out or displaced cannot read paid content after
-- the newer session has itself gone away.
create or replace function public.is_live_session()
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $function$
  select case
    when auth.uid() is null then true
    when public.current_session_id() is null then true
    else
      exists (
        select 1 from auth.sessions s
         where s.id = public.current_session_id()
           and s.user_id = auth.uid()
      )
      and not exists (
        select 1 from public.user_sessions s
         where s.user_id = auth.uid()
           and s.session_id = public.current_session_id()
           and s.revoked_at is not null
           and s.revoked_reason in ('inactivity_timeout', 'session_timebox')
      )
      and (
        not exists (
          select 1 from public.user_sessions s
           where s.user_id = auth.uid() and s.revoked_at is null
        )
        or exists (
          select 1 from public.user_sessions s
           where s.user_id = auth.uid()
             and s.revoked_at is null
             and s.session_id = public.current_session_id()
             and s.created_at > now() - interval '30 days'
             and s.last_seen_at > now() - interval '14 days'
        )
      )
  end
$function$;

revoke all on function public.is_live_session() from public, anon;
grant execute on function public.is_live_session() to authenticated, service_role;

-- The previous version marked `auth.refresh_tokens` rows, which GoTrue can
-- still reuse inside its 10-second reuse interval. Nothing references it now.
drop function if exists public.revoke_refresh_tokens(uuid, uuid, uuid);
