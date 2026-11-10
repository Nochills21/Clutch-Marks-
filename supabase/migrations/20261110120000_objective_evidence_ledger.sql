-- The append-only objective evidence ledger.
--
-- `practice_attempts` is a projection: one row per (student, question), so every
-- new answer overwrites the previous one. This table keeps the answers that
-- produced the projection, including the option chosen, the path that produced
-- it and whether it was late against the review schedule.
--
-- Writes are server-only. The two answer RPCs call the definer writer; browser
-- roles have SELECT only, and the old `practice_attempts` INSERT path is closed.
-- The old AFTER trigger is removed in the same migration, so there is no
-- dual-write window and no duplicate schedule update.
--
-- Backfill is deliberately separate (`20261110121000`): it imports one legacy
-- snapshot per tagged practice row, not one row per historical attempt, because
-- the projection never stored the earlier attempts.
--
-- Idempotent; no BEGIN/COMMIT (apply-sql-file.cjs wraps the dry run).

create table if not exists public.objective_evidence (
  id uuid primary key default gen_random_uuid(),

  -- Supplied by a definer RPC, never by the browser.
  user_id uuid not null references auth.users(id) on delete cascade,
  objective_id uuid not null references public.learning_objectives(id) on delete cascade,
  question_id uuid not null references public.questions(id) on delete cascade,

  -- A quiz answer links to the submission; practice answers leave this null.
  -- ON DELETE SET NULL keeps the evidence if the raw submission is removed.
  quiz_attempt_id uuid references public.quiz_attempts(id) on delete set null,

  source text not null,
  selected_option integer,
  answered boolean not null default true,
  is_correct boolean not null,

  -- Snapshot of the question's tier at answer time.
  difficulty text,

  -- First answer to this question by this account, as observed at write time.
  first_attempt boolean not null default false,

  -- Facts the current projection loses: whether the answer was at/after due_at,
  -- and by how many whole days.
  delayed boolean not null default false,
  days_since_due integer not null default 0,

  -- A backfilled latest-state snapshot, never a timed attempt.
  legacy boolean not null default false,

  occurred_at timestamptz not null default now(),
  created_at timestamptz not null default now(),

  constraint objective_evidence_source_check
    check (source in ('practice', 'quiz')),
  constraint objective_evidence_selected_option_check
    check (selected_option is null or selected_option >= 0),
  -- A legacy snapshot has an answered latest state but no stored option. That is
  -- the one case where answered = true and selected_option is legitimately null.
  constraint objective_evidence_answered_check
    check (
      (answered and selected_option is not null)
      or (not answered and selected_option is null)
      or (legacy and answered and selected_option is null)
    ),
  constraint objective_evidence_unanswered_not_correct_check
    check (answered or not is_correct),
  constraint objective_evidence_days_since_due_check
    check (days_since_due >= 0)
);

comment on table public.objective_evidence is
  'Append-only answers that support objective mastery. Server-written; one row per answered question.';

create index if not exists idx_objective_evidence_user_objective_time
  on public.objective_evidence (user_id, objective_id, occurred_at desc);

create index if not exists idx_objective_evidence_user_time
  on public.objective_evidence (user_id, occurred_at desc);

create index if not exists idx_objective_evidence_user_question_time
  on public.objective_evidence (user_id, question_id, occurred_at desc);

-- One quiz submission can answer a question once. Repeated practice answers are
-- intentionally not unique: each is a separate evidence row.
create unique index if not exists objective_evidence_quiz_question_key
  on public.objective_evidence (quiz_attempt_id, question_id)
  where quiz_attempt_id is not null;

alter table public.objective_evidence enable row level security;

drop policy if exists "Students can view their own objective evidence"
  on public.objective_evidence;
create policy "Students can view their own objective evidence"
  on public.objective_evidence for select to authenticated
  using (auth.uid() = user_id);

drop policy if exists "Admins can view objective evidence"
  on public.objective_evidence;
create policy "Admins can view objective evidence"
  on public.objective_evidence for select to authenticated
  using (public.is_admin(auth.uid()));

-- No INSERT/UPDATE/DELETE policy and no write grant: the definer writer is the
-- only write path. The explicit revoke is what keeps a later restore or a broad
-- default from turning this into a client-writable table.
revoke all on table public.objective_evidence from public, anon, authenticated;
grant select on table public.objective_evidence to authenticated;

-- ---------------------------------------------------------------- write path

-- The trigger was the right shape when practice_attempts was the only evidence.
-- It cannot carry source, selected option or quiz attempt, and it made a direct
-- practice_attempts insert a mastery writer. Remove it before replacing the
-- writer below.
drop trigger if exists practice_attempts_objective_review on public.practice_attempts;
drop function if exists public.trg_practice_attempt_objective();

-- The old three-argument writer is replaced, not overloaded. Dropping it avoids
-- leaving a second callable path with no evidence insert.
drop function if exists public.record_objective_evidence(uuid, uuid, boolean);

create or replace function public.record_objective_evidence(
  _user_id uuid,
  _question_id uuid,
  _is_correct boolean,
  _source text,
  _selected_option integer default null,
  _answered boolean default true,
  _quiz_attempt_id uuid default null,
  _occurred_at timestamptz default now()
)
returns void
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  _objective uuid;
  _difficulty text;
  _due_at timestamptz;
  _delayed boolean := false;
  _days_since_due integer := 0;
  _first_attempt boolean := false;
  _inserted integer := 0;
begin
  -- A blank is not evidence of a wrong answer. It still belongs in
  -- practice_attempts for the review queue, but never in this ledger.
  if not _answered then
    return;
  end if;

  -- Only a question in a published quiz can be mastery evidence. An admin's
  -- draft preview still grades and writes the review projection, but cannot
  -- create evidence for content a student cannot legitimately open.
  select q.objective_id, q.difficulty
    into _objective, _difficulty
    from public.questions q
    join public.quizzes z on z.id = q.quiz_id
   where q.id = _question_id
     and z.is_published = true;

  if not found or _objective is null then
    return;
  end if;

  -- Serialise this account's schedule update. Reading due_at under the same lock
  -- makes the delayed flag describe the due date this answer was actually
  -- answering against, not a value another answer replaced concurrently.
  select r.due_at
    into _due_at
    from public.objective_reviews r
   where r.user_id = _user_id
     and r.objective_id = _objective
   for update;

  if _due_at is not null then
    _delayed := _occurred_at >= _due_at;
    _days_since_due := greatest(
      0,
      floor(extract(epoch from (_occurred_at - _due_at)) / 86400)::integer
    );
  end if;

  select not exists (
    select 1
      from public.objective_evidence e
     where e.user_id = _user_id
       and e.question_id = _question_id
  ) into _first_attempt;

  insert into public.objective_evidence (
    user_id, objective_id, question_id, quiz_attempt_id, source,
    selected_option, answered, is_correct, difficulty,
    first_attempt, delayed, days_since_due, occurred_at
  )
  values (
    _user_id, _objective, _question_id, _quiz_attempt_id, _source,
    _selected_option, true, _is_correct, _difficulty,
    _first_attempt, _delayed, _days_since_due, _occurred_at
  )
  on conflict do nothing;

  get diagnostics _inserted = row_count;
  if _inserted = 0 then
    return;
  end if;

  -- The 1/3/7/16/35 ladder is unchanged. The evidence row is what makes a later
  -- confidence decision possible; it does not alter the scheduler here.
  insert into public.objective_reviews as r (
    user_id, objective_id, stage, reviews, lapses, last_correct,
    last_reviewed_at, due_at
  )
  values (
    _user_id,
    _objective,
    case when _is_correct then 1 else 0 end,
    1,
    case when _is_correct then 0 else 1 end,
    _is_correct,
    _occurred_at,
    _occurred_at + public.objective_review_interval(case when _is_correct then 1 else 0 end)
  )
  on conflict (user_id, objective_id) do update
    set stage = case when _is_correct then least(5, r.stage + 1) else 0 end,
        reviews = r.reviews + 1,
        lapses = r.lapses + (case when _is_correct then 0 else 1 end),
        last_correct = excluded.last_correct,
        last_reviewed_at = excluded.last_reviewed_at,
        updated_at = now(),
        due_at = excluded.last_reviewed_at + public.objective_review_interval(
          case when _is_correct then least(5, r.stage + 1) else 0 end
        );
end;
$function$;

comment on function public.record_objective_evidence(uuid, uuid, boolean, text, integer, boolean, uuid, timestamptz) is
  'Internal append-only evidence writer. Called only by the server-side answer RPCs; no browser role may execute it.';

revoke all on function public.record_objective_evidence(
  uuid, uuid, boolean, text, integer, boolean, uuid, timestamptz
) from public, anon, authenticated;

-- ---------------------------------------------------------------- practice RPC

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

  -- The evidence row is written only for a real option, not a blank or negative
  -- sentinel. The projection above still records the attempt for review.
  if _selected is not null and _selected >= 0 then
    perform public.record_objective_evidence(
      auth.uid(), _question_id, _is_correct, 'practice', _selected, true, null, now()
    );
  end if;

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

-- ---------------------------------------------------------------- quiz RPC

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

  select * into _rl
    from public.consume_rate_limit('quiz_grade', _user_id, 60, 3600);
  if not _rl.allowed then
    raise exception 'You have submitted 60 quizzes this hour. Try again in about % minutes.',
      greatest(1, ceil(_rl.retry_after / 60.0))
      using errcode = '53400';
  end if;

  -- First pass: grade and build the response. The submission row is inserted
  -- before any evidence so every quiz evidence row can point at it.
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

    -- Second pass: write the review projection for every answered question, and
    -- the mastery ledger only for answered questions in a published quiz. A
    -- blank (-1) remains in practice_attempts but produces no evidence.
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

  return jsonb_build_object(
    'correct', _correct,
    'total', _total,
    'attempt_id', _attempt_id,
    'xp_earned', _xp,
    'results', _results
  );
end;
$function$;

-- ---------------------------------------------------------------- close writes

-- The client never needed to write this projection: both answer paths are
-- definer RPCs. Removing the INSERT policy and all write grants closes the
-- forgery path that made a direct practice_attempts row look like mastery.
drop policy if exists "Users can insert own practice_attempts" on public.practice_attempts;
drop policy if exists "Users can update own practice_attempts" on public.practice_attempts;
drop policy if exists "Users can delete own practice_attempts" on public.practice_attempts;
revoke insert, update, delete on table public.practice_attempts from anon, authenticated;
