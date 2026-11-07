-- ai-explain: one new audit action, plus the lookup index the worker uses.
--
-- The worker resolves a marked paper by `audit_ref` — the uuid the student
-- already receives on every corrected paper — and scopes that lookup by
-- `user_id`. `mark_explanation` has to join `ai_audit_log_action_check` or every
-- successful explanation fails its audit insert, which is the same trap that
-- omitted `paper_correction` before 20261008140000.
--
-- Applied live 2026-11-07. `supabase/base.sql` was deliberately NOT regenerated
-- in this change because another task holds uncommitted edits to it; it must be
-- regenerated once both migrations have landed. See docs/explain-this-mark.md.

alter table public.ai_audit_log drop constraint if exists ai_audit_log_action_check;
alter table public.ai_audit_log add constraint ai_audit_log_action_check
  check (action = any (array['plan','correction','paper_correction','quota_exhausted','mark_explanation']));

create index if not exists ai_correction_audit_ref_idx on public.ai_correction (audit_ref);
