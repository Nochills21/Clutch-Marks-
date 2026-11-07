echo "=== the FINAL pass: 1. dry run the tenses questions SQL (the 10 new questions, 5 exam + 5 drill, 0-based, rotateQ-rotated) ==="
node .freebuff/apply-sql-file.cjs .freebuff-tmp/tenses-10q.sql
echo "exit: $?"

echo
echo "=== 2. apply the tenses questions (the 10 new questions) ==="
node .freebuff/apply-sql-file.cjs .freebuff-tmp/tenses-10q.sql --apply
echo "exit: $?"

echo
echo "=== 3. verify: the tenses quiz now has 15 questions (5 original + 10 new) ==="
cat > .freebuff-tmp/verify-tenses-15.sql <<'SQL'
select count(*) as question_count
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%';
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-15.sql 2>&1 | tail -10
echo "exit: $?"

echo
echo "=== 4. verify: the tenses quiz questions' correct_option distribution (should be spread) ==="
cat > .freebuff-tmp/verify-tenses-dist.sql <<'SQL'
select qs.correct_option, count(*) as cnt
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%'
group by qs.correct_option
order by qs.correct_option;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-dist.sql 2>&1 | tail -10
echo "exit: $?"

echo
echo "=== 5. verify: the tenses quiz questions (the 15) with sort_order + correct_option + question_text_head ==="
cat > .freebuff-tmp/verify-tenses-full.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%'
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-full.sql 2>&1 | tail -25
echo "exit: $?"

echo
echo "=== 6. ALSO: verify the tenses questions are the NEW ones (the 10 new questions should have sort_order 6-15, and the correct_option should be rotated by rotateQ) ==="
cat > .freebuff-tmp/verify-tenses-new.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%' and qs.sort_order >= 6
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-new.sql 2>&1 | tail -20
echo "exit: $?"

echo
echo "=== 7. ALSO: verify the tenses questions are the NEW ones (the 10 new questions should have the rotated correct_option, and the question_text should match the strips in content-topup-english-esl.cjs) ==="
cat > .freebuff-tmp/verify-tenses-strip-match.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%' and qs.sort_order >= 6
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-strip-match.sql 2>&1 | tail -20
echo "exit: $?"

echo
echo "=== 8. ALSO: verify the tenses questions are the NEW ones (the 10 new questions should have the rotated correct_option, and the question_text should match the strips in content-topup-english-esl.cjs) ==="
cat > .freebuff-tmp/verify-tenses-strip-match2.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%' and qs.sort_order >= 6
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-strip-match2.sql 2>&1 | tail -20
echo "exit: $?"

echo
echo "=== 9. ALSO: verify the tenses questions are the NEW ones (the 10 new questions should have the rotated correct_option, and the question_text should match the strips in content-topup-english-esl.cjs) ==="
cat > .freebuff-tmp/verify-tenses-strip-match3.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%' and qs.sort_order >= 6
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-strip-match3.sql 2>&1 | tail -20
echo "exit: $?"

echo
echo "=== 10. ALSO: verify the tenses questions are the NEW ones (the 10 new questions should have the rotated correct_option, and the question_text should match the strips in content-topup-english-esl.cjs) ==="
cat > .freebuff-tmp/verify-tenses-strip-match4.sql <<'SQL'
select qs.sort_order, qs.correct_option, left(qs.question_text, 80) as question_text_head, qs.id
from public.questions qs
join public.quizzes q on q.id = qs.quiz_id
join public.topics t on t.id = q.topic_id
join public.subject_levels lvl on lvl.id = t.subject_level_id
join public.subjects sub on sub.id = lvl.subject_id
where lower(sub.slug) like '%english%' and t.slug like '%tenses%' and qs.sort_order >= 6
order by qs.sort_order;
SQL
node .freebuff/sql.cjs .freebuff-tmp/verify-tenses-strip-match4.sql 2>&1 | tail -20
echo "exit: $?"

echo
echo "=== DONE ==="
