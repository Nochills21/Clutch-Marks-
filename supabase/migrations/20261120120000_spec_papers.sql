-- 20261120120000_spec_papers.sql
--
-- A paper, before this migration, was a string on somebody else's row.
--
--   * `syllabus_statements` records what a qualification must teach, but has no
--     paper column, so "which statements does Paper 3 examine?" had no answer.
--   * `study_materials` has a topic but no paper, so a note could only ever be
--     topic-shaped.
--   * `PLAN-NOTES.md` derives paper membership from `past_papers.topic_id`, which
--     reaches 31 cells and none of the ten with no papers in the archive. The
--     archive also stores 41 distinct raw `paper_number` strings for what are
--     four or five papers in most qualifications.
--
-- Measured before writing this: 42 of 48 board cells exist, 2,086 statements are
-- loaded, and zero of them are attached to a paper.
--
-- Three additions:
--
--   spec_papers       one row per paper of a qualification, with the board's own
--                     code, its scope, tier and assessment shape, and the URL of
--                     the specification the row was read from.
--   paper_statements  which statements a paper examines, and in what role.
--   study_materials.paper_id
--                     the note written for a paper. Nullable: the 406 existing
--                     topic notes keep theirs.
--
-- `scope` is the column that keeps this honest. The boards publish two shapes:
--
--   partition  the paper owns a subset (Edexcel IAL units, IAL Mathematics
--              modules P1/S1/M1, Cambridge 9709/9702/9701/9700/9618, OxfordAQA
--              International A Level). Each statement sits in exactly one paper.
--   whole-spec the paper examines the whole specification at its own demand
--              (Cambridge IGCSE 0625 P2 and P4, 4PH1 Paper 1 and Paper 2,
--              OxfordAQA IGCSE Paper 1 and Paper 2). Every statement sits in each
--              paper, and papers sharing a statement are siblings, not
--              duplicates, so one note can serve both.
--   practical  a practical or synoptic unit that examines skills rather than
--              content sections (Edexcel Units 3 and 6, OxfordAQA Paper 3). It
--              carries no statements and owes a practical note, not coverage.
--
-- Without that column a coverage query could not tell "only Paper 3 asks this"
-- from "both papers ask this", and a per-paper note would silently double the
-- IGCSE estate.

begin;

create table if not exists public.spec_papers (
  id uuid primary key default gen_random_uuid(),
  subject_level_id uuid not null references public.subject_levels(id) on delete cascade,
  code text not null,
  name text not null,
  scope text not null,
  tier text,
  duration_minutes integer,
  marks integer,
  weight_percent numeric(5, 2),
  spec_url text not null,
  syllabus_years text,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  constraint spec_papers_scope_check check (scope in ('partition', 'whole-spec', 'practical')),
  constraint spec_papers_code_not_blank check (length(btrim(code)) > 0),
  constraint spec_papers_name_not_blank check (length(btrim(name)) > 0),
  constraint spec_papers_duration_positive check (duration_minutes is null or duration_minutes > 0),
  constraint spec_papers_marks_positive check (marks is null or marks > 0),
  constraint spec_papers_weight_range check (weight_percent is null or (weight_percent > 0 and weight_percent <= 100)),
  unique (subject_level_id, code)
);

create index if not exists spec_papers_subject_level_idx
  on public.spec_papers (subject_level_id, sort_order);

alter table public.spec_papers enable row level security;
alter table public.spec_papers force row level security;

grant select on public.spec_papers to anon, authenticated;
grant insert, update, delete on public.spec_papers to authenticated;
grant all on public.spec_papers to service_role;

drop policy if exists "Anyone can view spec papers" on public.spec_papers;
create policy "Anyone can view spec papers" on public.spec_papers
  for select using (true);

drop policy if exists "Admins manage spec papers" on public.spec_papers;
create policy "Admins manage spec papers" on public.spec_papers
  for all to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

drop trigger if exists update_spec_papers_updated_at on public.spec_papers;
create trigger update_spec_papers_updated_at
  before update on public.spec_papers
  for each row execute function public.update_updated_at();

create table if not exists public.paper_statements (
  paper_id uuid not null references public.spec_papers(id) on delete cascade,
  statement_id uuid not null references public.syllabus_statements(id) on delete cascade,
  role text not null,
  created_at timestamptz not null default now(),
  primary key (paper_id, statement_id),
  constraint paper_statements_role_check check (role in ('owns', 'whole-spec'))
);

create index if not exists paper_statements_statement_idx
  on public.paper_statements (statement_id);

alter table public.paper_statements enable row level security;
alter table public.paper_statements force row level security;

grant select on public.paper_statements to anon, authenticated;
grant insert, update, delete on public.paper_statements to authenticated;
grant all on public.paper_statements to service_role;

drop policy if exists "Anyone can view paper statements" on public.paper_statements;
create policy "Anyone can view paper statements" on public.paper_statements
  for select using (true);

drop policy if exists "Admins manage paper statements" on public.paper_statements;
create policy "Admins manage paper statements" on public.paper_statements
  for all to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

alter table public.study_materials
  add column if not exists paper_id uuid references public.spec_papers(id) on delete set null;

create index if not exists study_materials_paper_idx
  on public.study_materials (paper_id)
  where paper_id is not null;

-- `study_materials.content` is deliberately not readable by a browser session,
-- so the column grant is made explicitly rather than assumed from the table.
grant select (paper_id) on public.study_materials to authenticated;

commit;
