-- Phase 4 / M4 + M5: official specification sources and statements, kept apart
-- from Clutch Marks' own teaching content, with links for traceability.
--
-- spec_sources     one row per official specification document (board, code,
--                  version, URL, sha256, retrieval date, exam years).
-- spec_statements  every official statement in the board's order. Verbatim
--                  wording is stored in wording_internal for traceability and is
--                  never exposed to students; display_text holds the student-facing
--                  text, which by default is a Clutch Marks paraphrase and is
--                  labelled as such (display_text_kind).
-- content_spec_links  which official statements a note, lesson, question set,
--                  catalogue statement or objective covers.
-- Rollback: supabase/rollbacks/20261219100300_official_specifications.down.sql

begin;

create table if not exists public.spec_sources (
  id uuid primary key default gen_random_uuid(),
  inventory_key text not null unique,          -- e.g. 9702, 4MA1F, E_YEN01
  board text not null check (board in ('cambridge','edexcel','oxfordaqa')),
  subject text not null,
  spec_code text not null,
  qualification_title text not null,
  version_label text not null,
  exam_years text,
  source_url text not null,
  sha256 text not null,
  retrieved_at timestamptz not null,
  content_pages text,
  notes text,
  is_current boolean not null default true,
  superseded_by uuid references public.spec_sources(id),
  created_at timestamptz not null default now()
);

create table if not exists public.spec_statements (
  id uuid primary key default gen_random_uuid(),
  spec_source_id uuid not null references public.spec_sources(id),
  record_key text not null unique,             -- inventory record id, e.g. 9702:0001
  level public.subject_level,                  -- null = applies to the whole qualification (e.g. assessment objectives)
  sort_order integer not null,
  unit_type text not null default 'statement', -- statement | assessment objective | content paragraph | content bullet | prescribed text
  topic text,
  subtopic text,
  sub_heading text,
  tier_or_route text,
  official_ref text,
  ref_is_official boolean not null default true,
  wording_internal text not null,              -- verbatim extract; staff only
  guidance_internal text,
  display_text text,                           -- what students see
  display_text_kind text not null default 'paraphrase'
    check (display_text_kind in ('paraphrase', 'official_permitted')),
  pdf_page integer,
  flags text,
  status public.content_status not null default 'draft',
  submitted_by uuid, submitted_at timestamptz,
  reviewed_by uuid, reviewed_at timestamptz, review_notes text,
  published_at timestamptz, published_by uuid,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists spec_statements_source_order_idx on public.spec_statements (spec_source_id, sort_order);
create index if not exists spec_statements_status_idx on public.spec_statements (status);

create table if not exists public.content_spec_links (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null check (entity_type in
    ('topics','study_materials','lessons','quizzes','questions','flashcard_sets','syllabus_statements','learning_objectives')),
  entity_id uuid not null,
  spec_statement_id uuid not null references public.spec_statements(id),
  coverage text not null default 'covers' check (coverage in ('covers','partially_covers','prerequisite')),
  created_by uuid,
  created_at timestamptz not null default now(),
  unique (entity_type, entity_id, spec_statement_id)
);
create index if not exists content_spec_links_stmt_idx on public.content_spec_links (spec_statement_id);

alter table public.syllabus_statements add column if not exists spec_statement_id uuid references public.spec_statements(id);

-- Explicit grants (Supabase's default privileges would also grant these; RLS below decides rows).
revoke all on public.spec_statements, public.content_spec_links from anon;
grant select on public.spec_sources to anon, authenticated;
grant select, insert, update on public.spec_sources, public.spec_statements to authenticated;
grant select, insert, update, delete on public.content_spec_links to authenticated;
-- Students never need the verbatim columns, even for staff-only rows.
revoke select (wording_internal, guidance_internal) on public.spec_statements from anon;

alter table public.spec_sources enable row level security;
alter table public.spec_statements enable row level security;
alter table public.content_spec_links enable row level security;

-- Sources are public reference data (title, version, official link).
create policy "Anyone can view spec sources" on public.spec_sources for select to anon, authenticated using (true);
create policy "Admins manage spec sources" on public.spec_sources for all to authenticated
  using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

-- Statements: staff read everything; students never read the table directly.
create policy "Content staff read spec statements" on public.spec_statements for select to authenticated
  using (public.is_content_staff(auth.uid()));
create policy "Admins manage spec statements" on public.spec_statements for all to authenticated
  using (public.is_admin(auth.uid())) with check (public.is_admin(auth.uid()));

create policy "Content staff read links" on public.content_spec_links for select to authenticated
  using (public.is_content_staff(auth.uid()));
create policy "Content staff manage links" on public.content_spec_links for all to authenticated
  using (public.is_content_staff(auth.uid())) with check (public.is_content_staff(auth.uid()));

-- Student-facing view: published statements only, without the verbatim column.
create or replace view public.spec_statements_public with (security_barrier = true) as
  select s.id, s.spec_source_id, s.level, s.sort_order, s.unit_type, s.topic, s.subtopic,
         s.sub_heading, s.tier_or_route, s.official_ref, s.ref_is_official,
         s.display_text, s.display_text_kind, s.pdf_page
    from public.spec_statements s
   where s.status = 'published' and s.display_text is not null;
grant select on public.spec_statements_public to anon, authenticated;

drop trigger if exists spec_statements_guard_status on public.spec_statements;
create trigger spec_statements_guard_status before insert or update on public.spec_statements
  for each row execute function public.guard_content_status();

create or replace function public.lifecycle_tables() returns text[] language sql immutable as $$
  select array['topics','study_materials','lessons','syllabus_statements',
               'learning_objectives','flashcard_sets','quizzes','spec_statements']
$$;

commit;
