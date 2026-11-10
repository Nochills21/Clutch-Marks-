-- Admin authority is time-bounded to 24 hours from sign-in.
--
-- The managed GoTrue session settings (14 days inactive, 30 days absolute) are
-- project-wide and the project's current plan rejects them with a 402. This
-- migration therefore enforces both policies against the existing
-- `public.user_sessions` record, which the client already claims and polls:
--
--   * `created_at` is the sign-in time; 30 days is the absolute limit.
--   * `last_seen_at` is the last claim/check; 14 days is the inactivity limit.
--
-- This is an application/session-table policy, not a GoTrue refresh-token
-- revocation: the ordinary token can still be refreshed outside the app. The
-- client signs out when the session state reports an expiry, and `is_live_session`
-- refuses expired rows for the value-bearing RPCs that consult it.
--
-- The role-specific half is separate: `is_admin` also requires a sign-in within
-- the last 24 hours, using `auth.users.last_sign_in_at`. A refresh does not advance
-- that timestamp, so admin reauthentication means a real password + TOTP sign-in.
--
-- Idempotent; no BEGIN/COMMIT (apply-sql-file.cjs wraps the dry run).

-- ── admin reauthentication ──────────────────────────────────────────────────

create or replace function public.admin_reauth_valid(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $function$
  select exists (
    select 1
      from auth.users u
     where u.id = _user_id
       and u.last_sign_in_at is not null
       and u.last_sign_in_at > now() - interval '24 hours'
  )
$function$;

comment on function public.admin_reauth_valid(uuid) is
  'True when the account signed in within the last 24 hours. Admin-only freshness clock; no direct client access.';

revoke all on function public.admin_reauth_valid(uuid) from public, anon, authenticated;

create or replace function public.is_admin(_user_id uuid)
returns boolean
language sql
stable
security definer
set search_path to 'public'
as $function$
  select public.has_role(_user_id, 'admin'::app_role)
     and public.is_aal2()
     and public.admin_reauth_valid(_user_id)
$function$;

comment on function public.is_admin(uuid) is
  'Admin authority: admin role AND a verified second factor AND a sign-in within 24 hours.';

grant execute on function public.is_admin(uuid) to authenticated, anon;

-- ── 14-day inactivity / 30-day absolute session limits ──────────────────────

-- Claim the caller's session. A different session already live on this account
-- is revoked first, so the most recent sign-in wins and the previous tab learns
-- it is displaced on its next call. A tab claiming itself is only a touch if the
-- session is still inside both limits; otherwise the row is revoked and the
-- client is told why, so a focus event cannot keep an idle session alive.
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

  -- A session that already hit a hard limit stays dead. Without this check the
  -- same token could re-claim its revoked row and restart the clock.
  select * into v_blocked
    from public.user_sessions
   where user_id = v_uid
     and session_id = v_session
     and revoked_at is not null
     and revoked_reason in ('inactivity_timeout', 'session_timebox')
   limit 1;
  if found then
    return jsonb_build_object('ok', false, 'live', false, 'reason', v_blocked.revoked_reason);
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
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'session_timebox');
    end if;
    if v_live.last_seen_at <= now() - interval '14 days' then
      update public.user_sessions
         set revoked_at = now(), revoked_reason = 'inactivity_timeout'
       where id = v_live.id;
      return jsonb_build_object('ok', false, 'live', false, 'reason', 'inactivity_timeout');
    end if;
    update public.user_sessions
       set last_seen_at = now()
     where id = v_live.id;
    return jsonb_build_object('ok', true, 'session_id', v_session, 'replaced', 0, 'already_live', true);
  end if;

  -- A revoked row for this same session id would collide with the
  -- (user_id, session_id) index below; it carries no history worth keeping.
  -- Policy-expired rows were returned above, so this only removes displaced rows.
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

  return jsonb_build_object('ok', true, 'session_id', v_session, 'replaced', v_replaced);
end;
$function$;

revoke all on function public.claim_live_session() from public, anon;
grant execute on function public.claim_live_session() to authenticated, service_role;

-- Is the calling token a live, non-expired session for its account?
--
-- Fail-open only when there is nothing to compare: no end user (service role), no
-- session claim, or no live row on the account. A displaced or policy-expired
-- session is `false`.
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
      not exists (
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

-- What the client polls on focus to notice a displacement or a policy expiry.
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
    return jsonb_build_object('ok', true, 'live', false, 'reason', v_blocked.revoked_reason);
  end if;

  select * into v_live
    from public.user_sessions
   where user_id = v_uid and revoked_at is null
   limit 1;

  if not found then
    return jsonb_build_object('ok', true, 'live', true, 'unclaimed', true);
  end if;

  if v_live.session_id <> v_session then
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
  end if;

  if v_live.created_at <= now() - interval '30 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'session_timebox'
     where id = v_live.id;
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'session_timebox');
  end if;

  if v_live.last_seen_at <= now() - interval '14 days' then
    update public.user_sessions
       set revoked_at = now(), revoked_reason = 'inactivity_timeout'
     where id = v_live.id;
    return jsonb_build_object('ok', true, 'live', false, 'reason', 'inactivity_timeout');
  end if;

  update public.user_sessions set last_seen_at = now()
   where id = v_live.id;
  return jsonb_build_object('ok', true, 'live', true);
end;
$function$;

revoke all on function public.my_session_state() from public, anon;
grant execute on function public.my_session_state() to authenticated, service_role;
