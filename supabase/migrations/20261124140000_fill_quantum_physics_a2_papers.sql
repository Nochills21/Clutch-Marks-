-- `20261124130000` cleared fourteen AS physics papers that were linked to an A2
-- topic. That removed a false claim, but it left two holes, and this migration
-- closes both:
--
--   1. the A2 `quantum-physics` topic held no papers at all, although the
--      archive's rule (`.freebuff/link-past-paper-topics.sql`) is that every
--      topic gets a share of the real archive — the link is a "practise this
--      topic" pointer, not a claim that a paper is *about* the subtopic;
--   2. the fourteen cleared AS rows had no topic, where the same file's method
--      is to re-file a cross-level row inside its own level, not to unlink it.
--
-- Measured 2026-11-24. Every cleared sitting has an A2 paper from the same board
-- (Cambridge 9702 Paper 4, or Edexcel IAL Unit 4), and the papers are already
-- rows under other A2 topics. They are **moved, not cloned**: the archive keeps
-- one row per paper (0 duplicate `(subject, level, year, session, paper_number)`
-- groups, and each row generates its own permanent page), so a second row for
-- the same paper would duplicate both the row and the page. After the move the
-- donors still hold 6–29 A2 papers each, so no topic is emptied (measured after
-- the apply):
--
--   electric-fields-and-capacitance 26 → 21, circular-motion-and-shm 13 → 10,
--   astronomy-and-cosmology 14 → 13, motion-in-a-circle-and-gravity 11 → 10,
--   magnetic-fields-and-electromagnetism 11 → 10, oscillations-and-waves-ii
--   9 → 8, further-mechanics 8 → 6; quantum-physics 0 → 14.
--
-- Step 2 files the fourteen AS rows back into `physics/AS` by the same round
-- robin as `.freebuff/link-past-paper-topics.sql` Step 2, so that file's own
-- closing check (0 unlinked, 0 cross-level, every topic holding papers of its
-- own level) holds again.

-- Step 1 — the A2 paper of each cleared sitting, by board, preferring the
-- structured paper (Cambridge Paper 4 / Edexcel Unit 4) when the sitting has
-- several. `distinct on` keeps one target per cleared row.
with cleared as (
  select p.id,
         p.year,
         coalesce(p.session, '') as session,
         case when p.title ~* '^edexcel' then 'edexcel' else 'cambridge' end as board
  from public.past_papers p
  where p.subject_slug = 'physics'
    and p.level = 'AS'
    and p.topic_id is null
),
targets as (
  select distinct on (c.id) c.id as cleared_id, a.id as a2_id
  from cleared c
  join public.past_papers a
    on a.subject_slug = 'physics'
   and a.level = 'A2'
   and a.year = c.year
   and coalesce(a.session, '') = c.session
   and (case when a.title ~* '^edexcel' then 'edexcel' else 'cambridge' end) = c.board
  order by c.id,
           (a.title ~* 'Paper 4\b|Unit 4\b') desc,
           a.paper_number,
           a.id
)
update public.past_papers p
set topic_id = (select t.id from public.topics t where t.slug = 'quantum-physics'),
    updated_at = now()
from targets
where p.id = targets.a2_id;

-- Step 2 — the cleared AS rows go back inside physics/AS, round robin over that
-- level's ten topics (four of them gain a second paper). Nothing is invented:
-- each row keeps its own title, paper number and board.
with topic_list as (
  select t.id as topic_id,
         row_number() over (order by t.sort_order, t.id) as rn,
         count(*) over () as n
  from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = 'physics' and sl.level::text = 'AS'
),
unlinked as (
  select p.id,
         row_number() over (
           order by p.year desc, coalesce(p.session, ''), coalesce(p.paper_number, ''), p.id
         ) as paper_rn
  from public.past_papers p
  where p.subject_slug = 'physics'
    and p.level = 'AS'
    and p.topic_id is null
)
update public.past_papers p
set topic_id = tl.topic_id,
    updated_at = now()
from unlinked u
join topic_list tl on tl.rn = ((u.paper_rn - 1) % tl.n) + 1
where p.id = u.id;
