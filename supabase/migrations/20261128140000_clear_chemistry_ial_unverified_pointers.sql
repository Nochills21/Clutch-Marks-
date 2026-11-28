-- Chemistry (OxfordAQA IAL 9620): drop the five archive pointers that were the
-- only support for its paper filter.
--
-- What was there: each of the level's five papers (AS Papers 1-2, A2 Papers 1-3)
-- had exactly one `past_papers` row carrying a topic_id — the survivor of the
-- round robin in `.freebuff/link-past-paper-topics.sql`, which filed paper #k
-- under topic #k by sort order. Those five pointers were the only reason ten
-- library rows (five notes and five summaries) showed a paper label:
--
--   AS Paper 1 -> 3.1.1  Atomic structure
--   AS Paper 2 -> 3.3.1  Introduction to organic chemistry
--   A2 Paper 1 -> 3.1.8  Thermodynamics
--   A2 Paper 2 -> 3.3.7  Optical isomerism
--   A2 Paper 3 -> 3.3.14 Organic synthesis
--
-- Why they go: this level has no `spec_papers` and no statements, so there is
-- nothing that says which topics a paper examines, and OxfordAQA serves its
-- resource pages only to a browser (403 to any other client) — the check cannot
-- be run. A position in a round robin is not evidence, and four of the five
-- merely happen to sit in the right inorganic/organic paper, which is the
-- coincidence a sort-order assignment produces. The fifth is worse: A2 Paper 3
-- is "Practical and Synoptic", and a practical examines skills across the whole
-- course, so no topic pointer from it is true — the same reason 165 practical
-- pointers were cleared on 2026-11-28.
--
-- What the level gets instead: no paper filter, stated rather than guessed —
-- exactly what the six Edexcel AS/A2 levels do (`Notes.tsx` already renders the
-- "no papers" state per level), and consistent with the rule that a library
-- label must be supported by the specification.
begin;

update public.past_papers
   set topic_id = null
 where subject_slug = 'chemistry-ial'
   and topic_id is not null;

commit;
