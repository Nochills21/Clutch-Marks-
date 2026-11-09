-- Appearance follows the account: the vibrant mode and the accent axis.
--
-- `20261107130000_profile_appearance` added `theme` and `skin`, but the check it
-- left behind only accepts system | light | dark — while the app has shipped a
-- *vibrant* mode (src/App.css themes, lib/themeMode.ts, ThemeToggle). A student
-- who picked Vibrant therefore had it silently dropped by
-- `isThemePreference`, so it never reached the profile and never came back on
-- another device. The constraint is widened rather than replaced with a shorter
-- list, because existing rows may legitimately hold `system` (an older build
-- stored it, and public/theme-boot.js still honours it).
--
-- `accent` is new. It was device-local on purpose until now, which made "the
-- look follows you" false: mode and skin travelled, the signature colour did
-- not. The allowed values mirror ACCENT_IDS in frontend/src/lib/accent.ts.
--
-- All three stay nullable: NULL means "never chosen", and the device's stored
-- choice wins in that case. A NOT NULL default would overwrite a returning
-- student on their first fresh browser.
alter table public.profiles
  add column if not exists accent text;

-- Re-adding is idempotent without `add constraint if not exists`, which
-- Postgres does not offer for constraints.
alter table public.profiles drop constraint if exists profiles_theme_valid;
alter table public.profiles
  add constraint profiles_theme_valid
  check (theme is null or theme in ('system', 'light', 'dark', 'vibrant'));

alter table public.profiles drop constraint if exists profiles_accent_valid;
alter table public.profiles
  add constraint profiles_accent_valid
  check (accent is null or accent in ('gold', 'crimson', 'emerald', 'royal'));

comment on column public.profiles.theme is
  'Chosen appearance mode: system | light | dark | vibrant. NULL = never chosen.';
comment on column public.profiles.accent is
  'Chosen accent: gold | crimson | emerald | royal. NULL = never chosen.';
