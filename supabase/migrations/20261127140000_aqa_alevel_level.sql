-- UK A-level is linear: neither the AS nor the A2 half of a split A-level.
alter type public.subject_level add value if not exists 'A_LEVEL';
-- One subject_levels row per A-level qualification; the subjects themselves are
-- shared with the GCSE rows, because the unique index is (subject_id, level).
begin;

insert into public.subject_levels (subject_id, level, description, board, sort_order)
select s.id, 'A_LEVEL'::public.subject_level, d.description, 'aqa', d.sort
from public.subjects s
join (values
  ('mathematics-aqa', 'AQA A Level Mathematics (7357): pure mathematics, mechanics and statistics, examined linearly.', 40),
  ('biology-aqa', 'AQA A Level Biology (7402): biological molecules, cells, organisms and their environment, genetics and populations.', 41),
  ('chemistry-aqa', 'AQA A Level Chemistry (7405): physical, inorganic and organic chemistry, practical skills and required apparatus.', 42),
  ('physics-aqa', 'AQA A Level Physics (7408): measurements, particles, mechanics, electricity, fields, nuclear and optional topics.', 43),
  ('computer-science-aqa', 'AQA A Level Computer Science (7517): programming, data structures, algorithms, theory of computation and a practical project.', 44),
  ('english-literature-aqa', 'AQA A Level English Literature A (7712): tragedy, political and social protest writing, and non-exam assessment.', 45)
) as d(slug, description, sort) on s.slug = d.slug
on conflict (subject_id, level) do update
  set board = excluded.board,
      description = excluded.description,
      is_active = true;

commit;
