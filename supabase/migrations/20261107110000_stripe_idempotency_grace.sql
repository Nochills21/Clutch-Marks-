-- Stripe delivery is at-least-once, and a lapsed payment is not an instant lockout.
--
-- Two changes, deliberately in one migration because they meet at the same
-- predicate:
--
--   1. `stripe_events` records every event id Stripe delivers. The webhook
--      claims the id before it writes anything, so a redelivery (Stripe retries
--      for up to three days, and the dashboard can replay on demand) is answered
--      `duplicate: true` without touching a subscription row. The existing
--      "re-read the subscription from Stripe" design already made *state*
--      idempotent; this makes *processing* idempotent too, and leaves a table an
--      operator can read when asking "did we see that event?".
--
--   2. Three days of grace. `has_active_plan` used to require `ends_at > now()`,
--      so the minute a renewal failed the student lost every paid surface — while
--      Stripe was still retrying the card. Grace covers `past_due` (the shape a
--      failed renewal takes) and a short overrun on `active`/`trialing`, which is
--      what a late webhook looks like. `has_active_plan`, the plain twin, the
--      ai_correction insert policy that inlines the rule, and
--      `frontend/src/lib/subscriptionState.ts` must all carry the same 3 days.
--
-- Idempotent; no BEGIN/COMMIT.

create table if not exists public.stripe_events (
  event_id text primary key,
  event_type text not null,
  received_at timestamptz not null default now(),
  processed_at timestamptz,
  outcome text
);

create index if not exists stripe_events_received_idx
  on public.stripe_events (received_at desc);

alter table public.stripe_events enable row level security;
revoke all on public.stripe_events from public, anon, authenticated;
grant all on public.stripe_events to service_role;

comment on table public.stripe_events is
  'Claimed Stripe event ids. A row with processed_at set was handled; a row without it is being retried, and the webhook deletes it on failure so Stripe''s next attempt can run.';

-- ── grace ────────────────────────────────────────────────────────────────────
-- The window is written as one interval literal in each place that needs it so a
-- future change is a search for `3 days`, not a hunt through expressions.
create or replace function public.has_active_plan(_user_id uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
  select
    exists (
      select 1 from public.user_roles
       where user_id = _user_id
         and role = 'admin'
         and is_approved = true
    )
    or exists (
      select 1 from public.subscriptions
       where user_id = _user_id
         and (
           -- Access as normal, plus a short overrun so a webhook that arrives a
           -- few hours late cannot lock a paying student out mid-evening.
           (status in ('active', 'trialing')
             and (ends_at is null or ends_at > now() - interval '3 days'))
           -- A failed renewal Stripe is still retrying. Capped, so a card that
           -- never recovers does eventually end the plan.
           or (status = 'past_due'
             and coalesce(ends_at, updated_at) > now() - interval '3 days')
         )
    );
$function$;

create or replace function public.has_active_subscription(p_user_id uuid)
returns boolean
language sql
stable security definer
set search_path to 'public'
as $function$
  select exists (
    select 1 from public.subscriptions
    where user_id = p_user_id
      and (
        (status in ('active', 'trialing')
          and (ends_at is null or ends_at > now() - interval '3 days'))
        or (status = 'past_due'
          and coalesce(ends_at, updated_at) > now() - interval '3 days')
      )
  );
$function$;

-- The one RLS policy that inlines the predicate instead of calling the function.
drop policy if exists "Students can insert own AI corrections" on public.ai_correction;
create policy "Students can insert own AI corrections"
  on public.ai_correction
  for insert
  to authenticated
  with check (
    user_id = auth.uid()
    and (
      exists (
        select 1 from public.user_roles
        where user_roles.user_id = auth.uid()
          and user_roles.role = 'admin'::app_role
          and user_roles.is_approved = true
          and public.is_aal2()
      )
      or exists (
        select 1 from public.subscriptions
        where subscriptions.user_id = auth.uid()
          and (
            (subscriptions.status in ('active', 'trialing')
              and (subscriptions.ends_at is null or subscriptions.ends_at > now() - interval '3 days'))
            or (subscriptions.status = 'past_due'
              and coalesce(subscriptions.ends_at, subscriptions.updated_at) > now() - interval '3 days')
          )
      )
    )
  );
