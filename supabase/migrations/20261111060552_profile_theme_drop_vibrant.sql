-- Retire the Vibrant theme at the table (2026-11-11).
--
-- The app no longer offers Vibrant as a mode: `THEMES` in
-- frontend/src/lib/appearance.ts is system/light/dark, the boot script paints a
-- stored `vibrant` as dark, and `coerceThemePreference()` maps it to dark. The
-- CHECK still allowed it, though, so a browser holding the old value (or a
-- restore of a pre-removal backup) could write it back and the app would
-- silently coerce it for ever. This closes that door.
--
-- Order matters: rewrite first, then tighten. Adding the CHECK first would fail
-- on any `vibrant` row, forcing `NOT VALID` plus a later VALIDATE.
--
-- `theme IS NULL` stays allowed, as in every previous version of this
-- constraint: null means "use the app default", and 75 of the 80 profiles are
-- null. Nothing is defaulted here; only the retired value is rewritten.
begin;

update public.profiles
   set theme = 'dark'
 where theme = 'vibrant';

alter table public.profiles
  drop constraint if exists profiles_theme_valid;

alter table public.profiles
  add constraint profiles_theme_valid
  check (theme is null or theme in ('system', 'light', 'dark'));

commit;
