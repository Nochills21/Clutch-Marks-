-- Past-paper rows whose own title and file URL name a paper or board their level
-- does not serve. Measured 2026-11-28: 354 rows, all Edexcel IAL Maths/Physics
-- (URLs under `Edexcel-IAL`) seeded into the Cambridge `mathematics` and `physics`
-- AS/A2 levels, where a Cambridge student saw them as "Paper 1 (12)" etc. No
-- level on the site teaches Edexcel IAL Maths or Physics, so there is nowhere to
-- re-file them; they are hidden rather than deleted, because the row keeps its
-- board file links and `past_paper_attempts` still points at a real row.
--
-- The rows are marked by the generated companion migration; the classification
-- lives in `.freebuff/audit-archive-paper-numbers.cjs` (`--sql` emits it).
--
-- The archive is read as `anon` and this table uses column grants, so the filter
-- column itself has to be selectable. A timestamp is not sensitive; `paper_url`
-- and `mark_scheme_url` remain ungranted to `anon`.
alter table public.past_papers
  add column if not exists quarantined_at timestamptz,
  add column if not exists quarantine_reason text;

comment on column public.past_papers.quarantined_at is
  'Set when the archive hides this row because its own title/URL names a paper or board its level does not serve. Null means visible.';
comment on column public.past_papers.quarantine_reason is
  'Why the row is quarantined. Never rendered; kept so the repair is auditable.';

grant select (quarantined_at) on public.past_papers to anon, authenticated;
