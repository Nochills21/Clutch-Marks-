-- One live session per account.
--
-- What this can and cannot do, measured rather than assumed:
--
--   * `auth.sessions` (the GoTrue table) has no `revoked_at` column on this
--     project — its columns are id, user_id, created_at, updated_at, factor_id,
--     aal, not_after, refreshed_at, user_agent, ip, tag, oauth_client_id,
--     refresh_token_hmac_key, refresh_token_counter, scopes. So an access token
--     cannot be invalidated by touching a flag there, and the service-role key
--     that would let an edge function call GoTrue's admin API is not usable on
--     this project (the modern secret key comes back masked). Real token
--     revocation is therefore **not** claimed here.
--
--   * What is enforced: the account has exactly one live session row. A new
--     sign-in moves it, and `public.is_live_session()` answers false for the
--     displaced one. The RPCs that pay out value (XP) consult it, so a displaced
--     tab stops earning, and the client signs it out on its next check.
--
-- The session id comes from the JWT's own `session_id` claim, which GoTrue sets
-- and a browser cannot forge (the token is signed). No client-supplied id is
-- trusted anywhere in this file.
--
-- Idempotent; no BEGIN/COMMIT (apply-sql-file.cjs wraps the dry run).

create table if not exists public.user_sessions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  session_id uuid not null,
  created_at timestamptz not null default now(),
  last_seen_at timestamptz not null default now(),
  revoked_at timestamptz,
  revoked_reason text
);

-- At most one live row per account. A partial index (not a check) is what makes
-- two simultaneous claims resolve to one row instead of two.
create unique index if not exists user_sessions_one_live
  on public.user_sessions (user_id) where revoked_at is null;

-- A session id may appear once per account, so re-claiming the same tab is an
-- update rather than a second row.
create unique index if not exists user_sessions_session_idx
  on public.user_sessions (user_id, session_id);

create index if not exists user_sessions_user_time
  on public.user_sessions (user_id, last_seen_at desc);

alter table public.user_sessions enable row level security;
-- No policies and no client grants on purpose: these rows are reached only
-- through the security-definer functions below.
revoke all on public.user_sessions from public, anon, authenticated;
grant all on public.user_sessions to service_role;

comment on table public.user_sessions is
  'One live session per account. Written only by claim_live_session(); read by is_live_session()/my_session_state(). Not a token revocation mechanism — see the migration header.';

-- The caller's GoTrue session id, from the signed token rather than the body.
create or replace function public.current_session_id()
returns uuid
language sql
stable
as $function$
  select nullif(auth.jwt() ->> 'session_id', '')::uuid
$function$;

revoke all on function public.current_session_id() from public, anon;
grant execute on function public.current_session_id() to authenticated, service_role;

-- Claim the caller's session. A different session already live on this account
-- is revoked first, so the most recent sign-in wins and the previous tab learns
-- it is displaced on its next call.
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
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;
  if v_session is null then
    -- A token without a session claim cannot be told apart from a token minted
    -- before this feature existed; refuse rather than invent a session id.
    return jsonb_build_object('ok', false, 'reason', 'no_session_claim');
  end if;

  -- Re-claiming the tab that is already live is a touch, not a replacement.
  update public.user_sessions
     set last_seen_at = now()
   where user_id = v_uid and session_id = v_session and revoked_at is null;

  if found then
    return jsonb_build_object('ok', true, 'session_id', v_session, 'replaced', 0, 'already_live', true);
  end if;

  -- A revoked row for this same session id would collide with the
  -- (user_id, session_id) index below; it carries no history worth keeping.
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

-- Is the calling token the live session for its account?
--
-- Fail-open by design, and only in the cases where there is nothing to compare:
-- no end user (service role), no session claim, or no live row on the account
-- (an account that has never claimed). A displaced session is the only `false`.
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
         where s.user_id = auth.uid() and s.revoked_at is null
      )
      or exists (
        select 1 from public.user_sessions s
         where s.user_id = auth.uid()
           and s.revoked_at is null
           and s.session_id = public.current_session_id()
      )
  end
$function$;

revoke all on function public.is_live_session() from public, anon;
grant execute on function public.is_live_session() to authenticated, service_role;

-- What the client polls (on focus) to notice it has been displaced.
create or replace function public.my_session_state()
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_uid uuid := auth.uid();
  v_session uuid := public.current_session_id();
  v_live uuid;
begin
  if v_uid is null then
    return jsonb_build_object('ok', false, 'reason', 'not_signed_in');
  end if;

  select s.session_id into v_live
    from public.user_sessions s
   where s.user_id = v_uid and s.revoked_at is null
   limit 1;

  if v_live is null then
    return jsonb_build_object('ok', true, 'live', true, 'unclaimed', true);
  end if;

  if v_live = v_session then
    update public.user_sessions set last_seen_at = now()
     where user_id = v_uid and session_id = v_session and revoked_at is null;
    return jsonb_build_object('ok', true, 'live', true);
  end if;

  return jsonb_build_object('ok', true, 'live', false, 'reason', 'displaced');
end;
$function$;

revoke all on function public.my_session_state() from public, anon;
grant execute on function public.my_session_state() to authenticated, service_role;
