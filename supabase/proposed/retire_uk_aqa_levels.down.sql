begin;
update public.subject_levels set is_active = true, retired_reason = null, retired_at = null
 where board = 'aqa' and retired_reason like 'UK AQA qualification:%';
update public.subjects set is_active = true, retired_reason = null, retired_at = null
 where slug like '%-aqa' and retired_reason like 'UK AQA qualification:%';
alter table public.subject_levels drop column if exists retired_reason, drop column if exists retired_at;
alter table public.subjects drop column if exists retired_reason, drop column if exists retired_at;
commit;
