-- Appearance follows the account.
--
-- The chosen skin and light/dark mode were device-local (localStorage), so a
-- student who signed in on another browser got that machine's leftover choice.
-- These two columns are the account's copy. Both are nullable on purpose: NULL
-- means "never chosen", and the app keeps the device's stored choice in that
-- case. A NOT NULL default of 'classic' would overwrite a studio student the
-- first time they opened a fresh browser, which is exactly the bug this fixes.
--
-- Writes go through the existing "Users can update own profile" RLS policy; no
-- new policy or RPC is needed, and `protect_profile_identity_fields` only
-- inspects user_id/username/email, so an appearance update passes untouched.
alter table public.profiles
  add column if not exists theme text,
  add column if not exists skin text;

-- Re-adding is idempotent without relying on `add constraint if not exists`
-- (which Postgres does not offer for constraints).
alter table public.profiles drop constraint if exists profiles_theme_valid;
alter table public.profiles
  add constraint profiles_theme_valid
  check (theme is null or theme in ('system', 'light', 'dark'));

alter table public.profiles drop constraint if exists profiles_skin_valid;
alter table public.profiles
  add constraint profiles_skin_valid
  check (skin is null or skin in ('classic', 'studio'));

comment on column public.profiles.theme is
  'Chosen appearance mode: system | light | dark. NULL = never chosen.';
comment on column public.profiles.skin is
  'Chosen appearance skin: classic | studio. NULL = never chosen.';
