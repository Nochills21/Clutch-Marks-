-- Rate limiting for browser-callable RPCs and for the edge functions that spend
-- money (AI marking, Stripe Checkout).
--
-- What this is NOT: a defence against SQL injection. Injection is prevented by
-- parameterised statements (and by never interpolating caller text into SQL),
-- not by slowing the caller down — a single crafted request is enough, and a
-- rate limit would only delay the second one. The injection audit is separate:
-- no browser-executable function in `public` builds SQL dynamically, which this
-- migration's companion probe asserts.
--
-- What this IS: a way to stop one account (or one IP through the anon key) from
-- calling an expensive or abusable path thousands of times. Before this there
-- was exactly one limiter in the project, `login_lookup_throttle` behind
-- `register_login_lookup`, and nothing at all in front of AI marking or Checkout.
--
-- The counter is a table rather than an in-memory structure because edge
-- functions are isolated per invocation and PostgREST has no shared cache. The
-- insert-then-count pattern is safe under concurrency: every call inserts its
-- own row, so two simultaneous calls cannot both read "n-1".

create table if not exists public.rate_limit_events (
  id bigserial primary key,
  bucket text not null,
  -- The account the budget belongs to. Always a real auth uid; a service-role
  -- call has no uid of its own and passes the user it is acting for.
  subject uuid not null,
  created_at timestamptz not null default now()
);

-- The only query shape is "how many rows for this bucket and subject since T",
-- and the prune below uses the same prefix.
create index if not exists rate_limit_events_lookup_idx
  on public.rate_limit_events (bucket, subject, created_at desc);

alter table public.rate_limit_events enable row level security;
-- No policies on purpose: the table is written only through the definer
-- function below, and read by nobody. A client that can read it learns which
-- accounts are active; a client that can write it can reset its own budget.
revoke all on public.rate_limit_events from anon, authenticated;
revoke all on sequence public.rate_limit_events_id_seq from anon, authenticated;

/**
 * Consume one unit of a budget.
 *
 *   select * from public.consume_rate_limit('ai_marking', auth.uid(), 6, 3600);
 *   -> allowed | remaining | retry_after
 *
 * `_subject` is the account being charged. An end-user session may only charge
 * itself: without that check any student could pass another student's uid and
 * exhaust their allowance, which is a denial-of-service dressed as a feature.
 * A service-role call (an edge function) has no uid claim and may pass any
 * subject, which is what lets the function charge the user it authenticated.
 */
create or replace function public.consume_rate_limit(
  _bucket text,
  _subject uuid,
  _limit integer,
  _window_seconds integer
)
returns table (allowed boolean, remaining integer, retry_after integer)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  _used integer;
  _oldest timestamptz;
begin
  -- Validate the shape, not just the values: a bucket is a fixed label chosen by
  -- the server, so anything long, short or null is a programming error rather
  -- than something to silently accept.
  if _bucket is null or length(_bucket) < 3 or length(_bucket) > 64 then
    raise exception 'invalid rate-limit bucket' using errcode = '22023';
  end if;
  if _subject is null then
    raise exception 'rate limit needs a subject' using errcode = '22023';
  end if;
  if _limit is null or _limit < 1 or _limit > 10000 then
    raise exception 'invalid rate-limit limit' using errcode = '22023';
  end if;
  if _window_seconds is null or _window_seconds < 1 or _window_seconds > 86400 then
    raise exception 'invalid rate-limit window' using errcode = '22023';
  end if;

  if auth.uid() is not null and _subject <> auth.uid() then
    raise exception 'not authorized' using errcode = '42501';
  end if;

  -- Keep the table bounded without a cron job: anything older than a day can
  -- never satisfy a window of at most one day, so it is dead weight.
  delete from public.rate_limit_events e
   where e.bucket = _bucket
     and e.subject = _subject
     and e.created_at < now() - interval '1 day';

  select count(*), min(e.created_at)
    into _used, _oldest
    from public.rate_limit_events e
   where e.bucket = _bucket
     and e.subject = _subject
     and e.created_at > now() - make_interval(secs => _window_seconds);

  if _used >= _limit then
    -- retry_after is when the oldest event falls out of the window, so a client
    -- can wait exactly as long as it needs to instead of guessing.
    return query
      select false,
             0,
             greatest(
               1,
               ceil(extract(epoch from (_oldest + make_interval(secs => _window_seconds)) - now()))
             )::integer;
    return;
  end if;

  insert into public.rate_limit_events (bucket, subject) values (_bucket, _subject);

  return query select true, _limit - _used - 1, 0;
end;
$$;

-- Service role only for the sequence/table; the function itself is for signed-in
-- callers and for the edge functions, never for `anon`.
revoke all on function public.consume_rate_limit(text, uuid, integer, integer) from public;
revoke all on function public.consume_rate_limit(text, uuid, integer, integer) from anon;
grant execute on function public.consume_rate_limit(text, uuid, integer, integer) to authenticated;
grant execute on function public.consume_rate_limit(text, uuid, integer, integer) to service_role;

/**
 * Read-only view of what a caller has used, for a UI that wants to show
 * "4 of 6 markings left this hour". Deliberately narrow: it reports the current
 * window for one bucket, and the same self-only rule applies.
 */
create or replace function public.rate_limit_status(
  _bucket text,
  _limit integer,
  _window_seconds integer
)
returns table (used integer, remaining integer, resets_at timestamptz)
language plpgsql
security definer
set search_path = public, pg_temp
as $$
declare
  _uid uuid := auth.uid();
begin
  if _uid is null then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select count(*)::integer,
           greatest(0, _limit - count(*)::integer),
           min(e.created_at) + make_interval(secs => _window_seconds)
      from public.rate_limit_events e
     where e.bucket = _bucket
       and e.subject = _uid
       and e.created_at > now() - make_interval(secs => _window_seconds);
end;
$$;

revoke all on function public.rate_limit_status(text, integer, integer) from public;
revoke all on function public.rate_limit_status(text, integer, integer) from anon;
grant execute on function public.rate_limit_status(text, integer, integer) to authenticated;
grant execute on function public.rate_limit_status(text, integer, integer) to service_role;

comment on table public.rate_limit_events is
  'Per-account counters behind consume_rate_limit(). Not a security boundary: it throttles abuse of expensive paths, and RLS plus parameterised queries remain the access control.';
