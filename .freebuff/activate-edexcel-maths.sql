-- Activate Edexcel International GCSE Mathematics A (4MA1) only after the matrix, depth and board-truth gates pass.
begin;
update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = $lit$mathematics-edexcel$lit$
  and sl.level = $lit$IGCSE$lit$;
commit;
