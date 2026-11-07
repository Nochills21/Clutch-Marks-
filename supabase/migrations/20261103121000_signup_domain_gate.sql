-- Tier 2: a speed bump on signup, not a gate.
--
-- Measured 2026-11-03: `/auth/v1/signup` accepted `example.com`, `gmail.com` and
-- `mailinator.com` alike, returning a live access token each time. Email
-- confirmation is off, there is no captcha and no before-user-created hook, so
-- any script can mint accounts at will — and the AI marker and the planner are
-- the two paths those accounts can spend real money on.
--
-- This closes only the lazy half: a fixed list of disposable domains is refused.
-- It is deliberately not an allowlist, because the product sells to anyone with
-- an address, and a random real domain still works. The honest description is
-- "a script pointed at a throwaway-mail site stops working"; it is not an
-- anti-bot control, and the real answers are a captcha or email confirmation,
-- both of which change onboarding and so are the owner's call.
--
-- The list is a table rather than a literal so it can be edited without a
-- migration: `insert into public.blocked_signup_domains (domain, reason) ...`.
--
-- The refusal is opaque on purpose. GoTrue turns any error raised inside the
-- signup transaction into "Database error saving new user" (500), which is what
-- the duplicate-username race already produces; there is no user-facing wording
-- to choose here, and a 200-with-error JSON would have meant trusting GoTrue to
-- pass a body it does not pass.

begin;

create table if not exists public.blocked_signup_domains (
  domain text primary key,
  reason text,
  added_at timestamptz not null default now()
);

-- Written and read by nobody but the trigger below and SQL. RLS with no
-- policies plus no grants: a client that could insert here could unblock itself.
alter table public.blocked_signup_domains enable row level security;
revoke all on public.blocked_signup_domains from anon, authenticated;

/**
 * Refuse a signup from a blocked domain.
 *
 * A separate trigger rather than a change to `handle_new_user`: that function
 * owns the profile/role seeding and the username-race retry, and folding a
 * domain test into it would have put new logic on the one path whose failure
 * mode is "signup dies".
 */
create or replace function public.reject_blocked_signup_domain()
returns trigger
language plpgsql
security definer
set search_path = public, pg_temp
as $function$
declare
  _domain text;
begin
  if new.email is null then
    return new;
  end if;
  _domain := lower(btrim(split_part(new.email, '@', 2)));
  if _domain = '' then
    return new;
  end if;
  if exists (select 1 from public.blocked_signup_domains d where d.domain = _domain) then
    raise exception 'signups from % are not accepted', _domain
      using errcode = '42501';
  end if;
  return new;
end;
$function$;

-- Trigger firing does not check EXECUTE (the same reason the other definer
-- trigger bodies lost theirs), so revoking here costs nothing and keeps the
-- function out of the RPC surface.
revoke all on function public.reject_blocked_signup_domain() from public;
revoke all on function public.reject_blocked_signup_domain() from anon;
revoke all on function public.reject_blocked_signup_domain() from authenticated;

drop trigger if exists before_auth_user_created_domain on auth.users;
create trigger before_auth_user_created_domain
  before insert on auth.users
  for each row execute function public.reject_blocked_signup_domain();

comment on table public.blocked_signup_domains is
  'Disposable signup domains refused by reject_blocked_signup_domain(). A speed bump, not a signup allowlist.';

insert into public.blocked_signup_domains (domain, reason) values
  ('mailinator.com', 'disposable'),
  ('guerrillamail.com', 'disposable'),
  ('guerrillamail.info', 'disposable'),
  ('guerrillamail.biz', 'disposable'),
  ('guerrillamail.de', 'disposable'),
  ('guerrillamail.net', 'disposable'),
  ('guerrillamail.org', 'disposable'),
  ('sharklasers.com', 'disposable'),
  ('grr.la', 'disposable'),
  ('10minutemail.com', 'disposable'),
  ('tempmail.com', 'disposable'),
  ('temp-mail.org', 'disposable'),
  ('throwawaymail.com', 'disposable'),
  ('throwaway.email', 'disposable'),
  ('trashmail.com', 'disposable'),
  ('yopmail.com', 'disposable'),
  ('getnada.com', 'disposable'),
  ('dispostable.com', 'disposable'),
  ('maildrop.cc', 'disposable'),
  ('mailnesia.com', 'disposable'),
  ('mintemail.com', 'disposable'),
  ('mohmal.com', 'disposable'),
  ('discard.email', 'disposable'),
  ('emailondeck.com', 'disposable'),
  ('fakeinbox.com', 'disposable'),
  ('inboxkitten.com', 'disposable'),
  ('tempr.email', 'disposable'),
  ('tempmailo.com', 'disposable'),
  ('mailcatch.com', 'disposable'),
  ('spam4.me', 'disposable'),
  ('example.com', 'reserved — can never receive mail'),
  ('example.org', 'reserved — can never receive mail'),
  ('example.net', 'reserved — can never receive mail')
on conflict (domain) do nothing;

commit;
