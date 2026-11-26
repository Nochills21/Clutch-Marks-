-- Activate Edexcel International A Level Mathematics (YMA01) — AS only after the matrix, depth and board-truth gates pass.
begin;
update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = $lit$AS$lit$;
commit;
