-- Staleness should answer "is anyone still here?", not "when did this start?".
--
-- The sweep compared `started_at` with a 12-hour cutoff, so it measured the age
-- of the row. Two consequences, both wrong in opposite directions: a student who
-- began at 08:00 and was still working at 20:00 was set aside mid-session, and a
-- card abandoned at 09:00 went on reading "active" for eleven more hours.
--
-- This adds the missing fact. `last_activity_at` is moved forward by a heartbeat
-- from an open, visible tab and by every state change (start, resume), and the
-- sweep now measures inactivity from it. The 12-hour threshold is unchanged:
-- what changed is what it counts from.
--
-- The heartbeat is deliberately unable to do anything else — it moves one column
-- on the caller's own active row and returns. It cannot create a session, cannot
-- touch another account, and cannot resurrect a row the sweep has retired.
--
-- Idempotent; no BEGIN/COMMIT (apply-sql-file.cjs wraps the dry run).

alter table public.study_sessions
  add column if not exists last_activity_at timestamptz;

-- Every existing row's last known activity is its start: inventing an earlier
-- heartbeat would make an abandoned session look fresh.
update public.study_sessions
   set last_activity_at = started_at
 where last_activity_at is null;

alter table public.study_sessions
  alter column last_activity_at set default now(),
  alter column last_activity_at set not null;

comment on column public.study_sessions.last_activity_at is
  'Last sign of life in this session: set at start/resume, moved forward by heartbeat_study_session(). Staleness is measured from here, never from started_at alone.';

-- "Still here." One row, own account, active only.
create or replace function public.heartbeat_study_session()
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

  update public.study_sessions
     set last_activity_at = now()
   where user_id = _uid
     and status = 'active'
  returning * into _row;

  -- No active row is a normal answer, not an error: the session was finished,
  -- paused, or retired by the sweep, and the card should simply stop relying on
  -- it. Reporting it as ok:false keeps a caller from mistaking the silence for
  -- success.
  if _row.id is null then
    return jsonb_build_object('ok', false);
  end if;

  return jsonb_build_object(
    'ok', true,
    'id', _row.id,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds,
    'last_activity_at', _row.last_activity_at
  );
end;
$function$;

comment on function public.heartbeat_study_session() is
  'Moves the caller''s active focus session activity clock forward. Returns {ok:false} when there is no active session.';

revoke all on function public.heartbeat_study_session() from public, anon;
grant execute on function public.heartbeat_study_session() to authenticated;

-- The sweep, now measuring inactivity. The banked seconds are unchanged: the
-- forgotten gap is still capped at the planned session length, so idleness can
-- never be turned into study time.
create or replace function public.set_aside_stale_study_sessions(_uid uuid)
returns integer
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _closed integer := 0;
begin
  if _uid is null then
    return 0;
  end if;

  update public.study_sessions
     set status = 'set_aside',
         ended_at = now(),
         elapsed_seconds = elapsed_seconds + greatest(
           0,
           least(
             greatest(planned_minutes * 60 - elapsed_seconds, 0),
             floor(extract(epoch from (now() - started_at)))::integer
           )
         )
   where user_id = _uid
     and status = 'active'
     -- coalesce is for rows written before the column existed; the backfill
     -- above makes it redundant, and it stays so a restore of older data cannot
     -- turn every session stale at once.
     and coalesce(last_activity_at, started_at) <= now() - interval '12 hours';

  get diagnostics _closed = row_count;
  return _closed;
end;
$function$;

comment on function public.set_aside_stale_study_sessions(uuid) is
  'Sets aside active focus sessions inactive for 12 hours and banks at most the planned session length. Internal only.';

revoke all on function public.set_aside_stale_study_sessions(uuid) from public, anon, authenticated;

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

  perform public.set_aside_stale_study_sessions(_uid);

  update public.study_sessions
     set status = 'set_aside',
         ended_at = now(),
         elapsed_seconds = elapsed_seconds + greatest(
           0,
           least(
             greatest(planned_minutes * 60 - elapsed_seconds, 0),
             floor(extract(epoch from (now() - started_at)))::integer
           )
         )
   where user_id = _uid and status = 'active';

  insert into public.study_sessions (user_id, planned_minutes, last_activity_at)
  values (_uid, _minutes, now())
  returning * into _row;

  return jsonb_build_object(
    'id', _row.id,
    'planned_minutes', _row.planned_minutes,
    'started_at', _row.started_at,
    'elapsed_seconds', _row.elapsed_seconds
  );
end;
$function$;

revoke all on function public.start_study_session(integer) from public, anon;
grant execute on function public.start_study_session(integer) to authenticated;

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

  perform public.set_aside_stale_study_sessions(_uid);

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
         last_activity_at = now(),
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
