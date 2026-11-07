-- Tier 1 security hardening, 2026-11-03.
--
-- Three findings from the live-surface audit, all of them reportable by anyone
-- holding a free account:
--
--   1. `grade_quiz` reached every question of any quiz by id, with no
--      `is_published` check, and returned `correct_option` and `explanation` for
--      each — including questions the caller never answered, because the loop
--      grades every row and `-1` simply never matches. A blank answer map was
--      therefore a free copy of the quiz's answer key and its prose.
--   2. `check_practice_answer` answers one yes/no per call, so four calls per
--      question recover the key by brute force. Nothing slowed that down.
--   3. Neither path was throttled at all, so bulk extraction cost only time.
--
-- The limits are deliberately high enough that no real student meets them: a
-- 10-question quiz takes about ten minutes, so sixty submissions an hour is
-- already an outlier; practice checks are one per answer submit, and two hundred
-- an hour is more than a cramming session. They are an abuse damper, not a
-- paywall — nothing here asks whether the account has paid.
--
-- Refusal is an exception, not a jsonb `{error}`: the client treats any
-- successful response as a graded result, so a soft error object would have been
-- read as "0 questions, no results" by the results screen.

begin;

-- ── 1 + 3. grade_quiz: published quizzes only, sixty submissions an hour ─────

create or replace function public.grade_quiz(
  _quiz_id uuid,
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
  _q record;
  _selected integer;
  _attempt_id uuid;
  _results jsonb := '[]'::jsonb;
  _xp integer := 0;
  _rl record;
begin
  if _user_id is null then raise exception 'Not authenticated'; end if;

  -- Before the loop, so a refused call reads nothing. An admin keeps the ability
  -- to grade a draft: the console's quiz preview is the only caller that needs
  -- an unpublished quiz, and has_role is a membership test, not a plan test.
  select * into _rl
    from public.consume_rate_limit('quiz_grade', _user_id, 60, 3600);
  if not _rl.allowed then
    raise exception 'You have submitted 60 quizzes this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  for _q in
    select q.id, q.correct_option, q.explanation, q.options, q.objective_id
    from public.questions q
    join public.quizzes z on z.id = q.quiz_id
    where q.quiz_id = _quiz_id
      and (z.is_published = true or public.has_role(_user_id, 'admin'))
    order by q.sort_order
  loop
    _total := _total + 1;
    _selected := (_answers->>(_q.id::text))::integer;
    if _selected = _q.correct_option then
      _correct := _correct + 1;
      if public.award_xp(_user_id, 'quiz', _q.id::text, 20, 200) then
        _xp := _xp + 20;
      end if;
    end if;
    -- The review ledger: get_review_questions('incorrect'), the practice
    -- summary and the mistake-fixed reward all read practice_attempts, so every
    -- answered question records here — tagged or not. A blank (-1) records as
    -- not-correct, because unanswered work belongs in the review queue too.
    -- Mastery is a side effect only for tagged questions: the trigger forwards
    -- the row to record_objective_evidence, which no-ops when objective_id is
    -- null, so untagged rows move nothing on the ladder.
    if _selected is not null then
      insert into public.practice_attempts (user_id, question_id, last_correct, attempts_count, last_attempt_at)
      values (_user_id, _q.id, (_selected = _q.correct_option), 1, now())
      on conflict (user_id, question_id) do update
        set last_correct = excluded.last_correct,
            attempts_count = public.practice_attempts.attempts_count + 1,
            last_attempt_at = now();
    end if;
    _results := _results || jsonb_build_object(
      'question_id', _q.id,
      'selected', _selected,
      'correct_option', _q.correct_option,
      'explanation', _q.explanation,
      'options', _q.options
    );
  end loop;

  if _total > 0 then
    insert into public.quiz_attempts (
      quiz_id, user_id, score, total_questions, submission_file_url, answers, completed_at
    )
    values (
      _quiz_id, _user_id, _correct, _total, _submission_file_url,
      (select jsonb_agg(jsonb_build_object('question_id', k, 'selected', (_answers->>k)::integer))
         from jsonb_object_keys(_answers) k),
      now()
    )
    returning id into _attempt_id;
    perform public.touch_streak(_user_id);
  end if;

  return jsonb_build_object(
    'correct', _correct,
    'total', _total,
    'attempt_id', _attempt_id,
    'xp_earned', _xp,
    'results', _results
  );
end;
$function$;

-- ── 2 + 3. check_practice_answer: two hundred checks an hour ─────────────────

create or replace function public.check_practice_answer(
  _question_id uuid,
  _selected integer
)
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _q record;
  _is_correct boolean;
  _prev_correct boolean;
  _first_try boolean;
  _xp integer := 0;
  _corrected boolean := false;
  _rl record;
begin
  if auth.uid() is null then raise exception 'Not authenticated'; end if;

  -- One call answers one option, so the key is four calls away; the limit is
  -- what stops that being four calls times every question in the bank.
  select * into _rl
    from public.consume_rate_limit('practice_check', auth.uid(), 200, 3600);
  if not _rl.allowed then
    raise exception 'You have checked 200 answers this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  select q.correct_option, q.explanation
    into _q
  from public.questions q
  join public.quizzes z on z.id = q.quiz_id
  where q.id = _question_id and z.is_published = true;

  if not found then
    raise exception 'Question not found';
  end if;

  _is_correct := _selected = _q.correct_option;

  select pa.last_correct into _prev_correct
  from public.practice_attempts pa
  where pa.user_id = auth.uid() and pa.question_id = _question_id;

  insert into public.practice_attempts (user_id, question_id, last_correct, attempts_count, last_attempt_at)
  values (auth.uid(), _question_id, _is_correct, 1, now())
  on conflict (user_id, question_id) do update
    set last_correct = excluded.last_correct,
        attempts_count = public.practice_attempts.attempts_count + 1,
        last_attempt_at = now();

  _first_try := _prev_correct is null;

  if _is_correct then
    if public.award_xp(auth.uid(), 'practice', _question_id::text, 10, 100) then
      _xp := _xp + 10;
    end if;
    -- Turned a previous mistake around (never counted on a first attempt).
    if _prev_correct is false
       and public.award_xp(auth.uid(), 'mistake_fixed', _question_id::text, 15, 150) then
      _xp := _xp + 15;
      _corrected := true;
    end if;
    perform public.touch_streak(auth.uid());
  end if;

  return jsonb_build_object(
    'correct', _is_correct,
    'correct_option', _q.correct_option,
    'explanation', _q.explanation,
    'xp_earned', _xp,
    'corrected_mistake', _corrected,
    'first_attempt', _first_try
  );
end;
$function$;

commit;
