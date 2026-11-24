-- A paper's topic has to belong to the paper's own subject-level. Fourteen
-- physics AS rows pointed at `quantum-physics`, which is an A2 topic.
--
-- Measured 2026-11-24. The archive links every paper to one topic
-- (`past_papers.topic_id` is the only attribution, and it is what the marker
-- queues revision cards against), and a calendar pass clones a paper per topic
-- so no topic is left without one. In these fourteen rows that clone landed on
-- the wrong level: they are Cambridge International AS Level Physics 9702
-- Papers 1–3 and Edexcel IAL Unit 2/Unit 3 papers, 2017–2024, and every one of
-- them claims to be A2 quantum physics. A Cambridge AS Paper 2 does not test A2
-- quantum physics at all, so the attribution was false in both directions — an
-- AS student's missed waves question queued a "Marking misses: Quantum Physics"
-- card, and the A2 topic's own page offered AS papers as its practice.
--
-- None of the fourteen had an A2-level sibling for its sitting (checked per
-- year/session: zero), and none has a student attempt, so nothing was lost by
-- clearing the link. `null` is the archive's documented state for "this paper
-- has no single topic" — a paper with no topic queues nothing rather than
-- guessing one — and it is the honest answer for a paper that covers a whole
-- syllabus. The rows themselves stay in the archive under physics/AS.
--
-- This is a rule about level, not a list of ids: any future physics AS paper
-- pointed at an A2 topic is cleared the same way. It is deliberately not a
-- trigger, because an admin may legitimately file a cross-level paper and the
-- guard would then refuse the edit at the form instead of here.

update public.past_papers p
set topic_id = null,
    updated_at = now()
from public.topics t
join public.subject_levels sl on sl.id = t.subject_level_id
where p.topic_id = t.id
  and p.subject_slug = 'physics'
  and p.level = 'AS'
  and sl.level::text = 'A2';
