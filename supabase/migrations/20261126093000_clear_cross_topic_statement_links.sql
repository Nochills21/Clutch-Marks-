-- Clear question→statement links whose statement lives in another topic.
--
-- Measured 2026-11-26: 63 of the live questions carry a `statement_id` whose
-- `syllabus_statements.topic_id` is not the topic of the quiz the question sits
-- in. The link is invisible on the question page but `syllabus_coverage()` reads
-- `statement_questions`, so each one credits a subsection of a topic that does
-- not contain the question and hides the gap in the topic that does. Four
-- groups (the twenty mathematics A2 `permutations-and-combinations` rows, the
-- sixteen A2 `abstract-data-types` and sixteen `databases-and-data-definition`
-- rows, the ten AS `hardware-and-logic-gates` rows whose statements sit in
-- `boolean-algebra-and-logic-circuits`, and one physics A2 `nuclear-physics`
-- row pointing at `particle-physics`) are all questions that were copied into a
-- newer topic while the copied `statement_id` came with them.
--
-- Re-pointing is not possible: none of the 63 topics has a statement with the
-- same code (measured), so a null is the honest state and the backfill in
-- `.freebuff/link-question-statements.cjs` can re-derive them from the topic's
-- own statements on its next run.
update public.questions q
set statement_id = null
from public.quizzes z, public.syllabus_statements s
where q.quiz_id = z.id
  and s.id = q.statement_id
  and s.topic_id is distinct from z.topic_id;
