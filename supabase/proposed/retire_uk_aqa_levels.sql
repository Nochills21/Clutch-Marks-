-- HELD BACK (2026-12-19): not applied anywhere. The past-papers page lists only
-- active subject levels, so retiring these rows could hide the UK AQA papers.
-- Move back into supabase/migrations/ with a new timestamp once that is decided.
-- Phase 4 / M7: retire the UK AQA subject rows (outside the international scope).
--
-- 13 subject_levels rows (board 'aqa', levels GCSE and A_LEVEL) under 7
-- subjects (*-aqa). None has topics or content. They are marked inactive with a
-- reason and timestamp; nothing is deleted. The 365 UK AQA past_papers rows that
-- point at these subjects through past_papers.subject_slug are NOT changed here:
-- that decision is pending with the owner.
-- Rollback: supabase/rollbacks/20261219100400_retire_uk_aqa_levels.down.sql

begin;

alter table public.subjects       add column if not exists retired_reason text, add column if not exists retired_at timestamptz;
alter table public.subject_levels add column if not exists retired_reason text, add column if not exists retired_at timestamptz;

update public.subject_levels
   set is_active = false,
       retired_reason = 'UK AQA qualification: outside the international scope (Phase 4, 2026-12-19)',
       retired_at = now()
 where board = 'aqa' and is_active;

update public.subjects s
   set is_active = false,
       retired_reason = 'UK AQA qualification: outside the international scope (Phase 4, 2026-12-19)',
       retired_at = now()
 where s.slug like '%-aqa' and s.is_active
   and not exists (select 1 from public.subject_levels l where l.subject_id = s.id and l.board is distinct from 'aqa');

commit;
