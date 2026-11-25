-- Formula-sheet email captures.
--
-- The downloads page asked for an address and wrote it to localStorage, so the
-- visitor got the sheets and nobody got the address: every lead was lost on the
-- visitor's own device, and the card promised a signup link that has no account
-- behind it. This table is the server-side copy, written only after the page
-- says what the address is for.
--
-- `anon` may INSERT and nothing else. There is no SELECT grant for anyone but
-- `authenticated`, and the only read policy is an admin one, so a lead list
-- cannot be enumerated with the publishable key that ships in the bundle.
begin;

create table if not exists public.download_leads (
  id uuid primary key default gen_random_uuid(),
  email text not null,
  -- Lower-cased and trimmed once, at write time, so the unique index dedupes
  -- "Student@Example.com" against "student@example.com" without a functional
  -- index that a granting mistake could expose.
  email_normalized text generated always as (lower(btrim(email))) stored,
  source text not null default 'formula-sheets',
  consented_at timestamptz not null default now(),
  constraint download_leads_email_length check (char_length(email) between 3 and 254),
  constraint download_leads_email_shape
    check (email_normalized ~ '^[^[:space:]@]+@[^[:space:]@]+\.[^[:space:]@]+$'),
  constraint download_leads_email_no_replacement_character
    check (position(chr(65533) in email) = 0)
);

comment on table public.download_leads is
  'Addresses entered on /downloads to unlock the formula sheets. Public INSERT, admin-only SELECT; used only for sheet updates.';

create unique index if not exists download_leads_email_source_key
  on public.download_leads (email_normalized, source);

alter table public.download_leads enable row level security;

-- Supabase grants `all` on a new public table to `anon` and `authenticated` by
-- default privilege, and a `SELECT` grant with no policy still answers `200 []`
-- rather than `permission denied` — measured on this table, so the grant is
-- wider than RLS makes visible. Take it back and hand out only what is used.
revoke all on public.download_leads from anon, authenticated;

-- Column-level INSERT: a visitor cannot set `id`, `consented_at` or a different
-- `email_normalized`, and `source` is the only label they choose. The admin
-- policy needs the table-level SELECT for `authenticated`.
grant insert (email, source) on public.download_leads to anon, authenticated;
grant select on public.download_leads to authenticated;

drop policy if exists download_leads_public_insert on public.download_leads;
create policy download_leads_public_insert
  on public.download_leads
  for insert
  to anon, authenticated
  with check (true);

drop policy if exists download_leads_admin_read on public.download_leads;
create policy download_leads_admin_read
  on public.download_leads
  for select
  to authenticated
  using (public.is_admin(auth.uid()));

commit;
