-- Activate Edexcel International GCSE Chemistry (4CH1) only after the matrix, depth and board-truth gates pass.
begin;
update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = $lit$chemistry$lit$
  and sl.level = $lit$IGCSE$lit$;
commit;
