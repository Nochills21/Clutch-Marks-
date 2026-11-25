-- Marking a topic submission was one grade_quiz call per quiz, so it was not
-- atomic: the client looped over the quizzes in a bank (the paper, checkpoints,
-- drills), and a failure on the third call left the first two quizzes'
-- quiz_attempts rows, practice_attempts upserts and XP committed — while the
-- page showed "Submission failed". A retry then marked those quizzes again
-- (a second attempt row, attempts_count + 1 on every question), so one failed
-- submission could read as two sittings.
--
-- One RPC call is one transaction, so grading every quiz of the submission in
-- one call makes it all-or-nothing. grade_quizzes takes the quiz ids; grade_quiz
-- stays the single-quiz entry point (every other surface uses it) and is now a
-- one-line wrapper, so there is exactly one grading rule.

begin;

create or replace function public.grade_quizzes(
  _quiz_ids uuid[],
  _answers jsonb,
  _submission_file_url text default null
)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _user_id uuid := auth.uid();
  _correct integer := 0;
  _total integer := 0;
  _quiz_correct integer;
  _quiz_total integer;
  _quiz_id uuid;
  _q record;
  _selected integer;
  _attempt_id uuid := null;
  _results jsonb := '[]'::jsonb;
  _xp integer := 0;
  _rl record;
begin
  if _user_id is null then raise exception 'Not authenticated'; end if;
  if _quiz_ids is null or coalesce(array_length(_quiz_ids, 1), 0) = 0 then
    raise exception 'No quizzes to mark';
  end if;

  -- One submission is one submission: the whole thing costs one unit of the
  -- hourly budget, not one per quiz.
  select * into _rl
    from public.consume_rate_limit('quiz_grade', _user_id, 60, 3600);
  if not _rl.allowed then
    raise exception 'You have submitted 60 quizzes this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  -- `distinct` because a caller that passes one id twice must not be charged
  -- twice or write two attempt rows for the same quiz.
  for _quiz_id in select distinct t.qid from unnest(_quiz_ids) as t(qid) loop
    _quiz_correct := 0;
    _quiz_total := 0;

    -- First pass: grade this quiz and collect its results.
    for _q in
      select q.id, q.correct_option, q.explanation, q.options, q.objective_id
      from public.questions q
      join public.quizzes z on z.id = q.quiz_id
      where q.quiz_id = _quiz_id
        and (z.is_published = true or public.has_role(_user_id, 'admin'))
      order by q.sort_order
    loop
      _quiz_total := _quiz_total + 1;
      _selected := (_answers->>(_q.id::text))::integer;
      if _selected = _q.correct_option then
        _quiz_correct := _quiz_correct + 1;
        if public.award_xp(_user_id, 'quiz', _q.id::text, 20, 200) then
          _xp := _xp + 20;
        end if;
      end if;
      _results := _results || jsonb_build_object(
        'question_id', _q.id,
        'selected', _selected,
        'correct_option', _q.correct_option,
        'explanation', _q.explanation,
        'options', _q.options
      );
    end loop;

    _correct := _correct + _quiz_correct;
    _total := _total + _quiz_total;

    if _quiz_total > 0 then
      insert into public.quiz_attempts (
        quiz_id, user_id, score, total_questions, submission_file_url, answers, completed_at
      )
      values (
        _quiz_id, _user_id, _quiz_correct, _quiz_total, _submission_file_url,
        -- This quiz's own submitted keys, so a multi-quiz submission does not
        -- copy the other quizzes' answers into every attempt row.
        (select jsonb_agg(jsonb_build_object('question_id', k, 'selected', (_answers->>k)::integer))
           from jsonb_object_keys(_answers) k
          where k in (select q.id::text from public.questions q where q.quiz_id = _quiz_id)),
        now()
      )
      returning id into _attempt_id;
      perform public.touch_streak(_user_id);

      -- Second pass: write the review projection for every answered question,
      -- and the mastery ledger only for answered questions in a published quiz.
      -- A blank (-1) remains in practice_attempts but produces no evidence.
      for _q in
        select q.id, q.correct_option, q.objective_id
        from public.questions q
        join public.quizzes z on z.id = q.quiz_id
        where q.quiz_id = _quiz_id
          and (z.is_published = true or public.has_role(_user_id, 'admin'))
        order by q.sort_order
      loop
        _selected := (_answers->>(_q.id::text))::integer;
        if _selected is not null then
          insert into public.practice_attempts (user_id, question_id, last_correct, attempts_count, last_attempt_at)
          values (_user_id, _q.id, (_selected = _q.correct_option), 1, now())
          on conflict (user_id, question_id) do update
            set last_correct = excluded.last_correct,
                attempts_count = public.practice_attempts.attempts_count + 1,
                last_attempt_at = now();

          if _selected >= 0 then
            perform public.record_objective_evidence(
              _user_id, _q.id, (_selected = _q.correct_option), 'quiz',
              _selected, true, _attempt_id, now()
            );
          end if;
        end if;
      end loop;
    end if;
  end loop;

  return jsonb_build_object(
    'correct', _correct,
    'total', _total,
    'attempt_id', _attempt_id,
    'xp_earned', _xp,
    'results', _results
  );
end;
$function$;

revoke all on function public.grade_quizzes(uuid[], jsonb, text) from public, anon;
grant execute on function public.grade_quizzes(uuid[], jsonb, text) to authenticated;

-- The single-quiz signature every other surface calls, unchanged in behaviour.
create or replace function public.grade_quiz(
  _quiz_id uuid,
  _answers jsonb,
  _submission_file_url text default null
)
returns jsonb
language sql
security definer
set search_path to 'public'
as $function$
  select public.grade_quizzes(array[_quiz_id], _answers, _submission_file_url);
$function$;

-- CREATE OR REPLACE re-adds the default PUBLIC grant, so re-state the throttle
-- surface's grants after the replace.
revoke execute on function public.grade_quiz(uuid, jsonb, text) from public, anon;
grant execute on function public.grade_quiz(uuid, jsonb, text) to authenticated;

commit;
