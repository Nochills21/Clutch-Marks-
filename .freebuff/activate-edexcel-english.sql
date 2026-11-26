-- 2026-11-17: activate English Language A (Edexcel) IGCSE.
--
-- The cell was seeded inactive so a half-built qualification could not reach
-- the picker, the catalogue or the sitemap. This runs only after:
--   node .freebuff/gate-notes-depth.cjs english-edexcel IGCSE --strict   -> 5/5
--   node .freebuff/probe-board-truth.cjs --only english/IGCSE/edexcel    -> 5/5
-- Re-running is harmless: the update sets the same value.

begin;

update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = 'english-edexcel'
  and sl.level = 'IGCSE';

notify pgrst, 'reload schema';

commit;
