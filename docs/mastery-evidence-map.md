# Mastery evidence map — design

Status: **implemented (10 November 2026).** The append-only `objective_evidence`
table, the server-only writer and the legacy backfill are live in
`20261110120000` and `20261110121000`. The read RPCs and the UI in §2.5/§3.5 are
live in `20261110130000`: every mastery read reports confidence, the evidence
drawer reads `my_objective_evidence()`, and the topic badge is "Retained" only
when every objective is mastered with medium or high confidence. Sections 1–3
below remain the design record and the 9 November measurements that motivated
it; where they describe pre-implementation behaviour, the current live shape is
the one in §2.4 and §2.5.

Companion reading: [learning-objectives.md](learning-objectives.md) describes the
live objective layer and the 1/3/7/16/35-day review ladder; this document assumes
that model and does not replace it.

> **Source note (9 November 2026).** The connected repository has no issue #8 —
> its issue/PR range is #1–#3, and a search of the accessible GitHub account
> returned no "mastery evidence map" item. This document reconstructs the map from
> the live mastery implementation and labels every proposed change. If #8 exists
> in a private tracker, the evidence tables and RPC shapes below stand on the
> live schema; the thresholds in §5.2 are the part most likely to need
> reconciliation with the original map.

---

## 0. Decisions at a glance

| # | Decision | Why |
| --- | --- | --- |
| 1 | `objective_evidence` becomes the append-only truth for mastery. | `practice_attempts` overwrites the previous answer, so the system cannot explain how a state was reached or whether two results were spaced. |
| 2 | `practice_attempts` and `objective_reviews` stay as projections. | The review queue, practice summary and XP paths already read `practice_attempts`; the schedule is already a projection. Keep both, stop treating them as the evidence of record. |
| 3 | State and confidence are separate fields. | "Mastered" currently means every check is right now. That can be true after one same-day run. Confidence says how much independent, spaced evidence supports the state; it is not a grade prediction. |
| 4 | Evidence is server-written only. | A signed-in student can insert their own `practice_attempts` row today (the live INSERT policy checks only `user_id = auth.uid()`), and the trigger will accept it as mastery evidence. That hole closes with this design. |
| 5 | An unanswered question is not evidence of a wrong answer. | `grade_quiz` currently writes a blank answer (`-1`) as `last_correct = false`, and the trigger can advance the objective's schedule. The review queue should still record the blank; the mastery ledger should not. |
| 6 | Only published checks count. | `checks` currently counts every question carrying an `objective_id`, including questions in draft quizzes. A draft question must not make an objective harder to master or resurface a question a student cannot legitimately open. |
| 7 | The 1/3/7/16/35 ladder is unchanged in this design. | The map is about evidence quality, not a new scheduler. Whether same-session successes should stop advancing the ladder is an open decision (§8.1), not a silent change here. |
| 8 | No second mastery model. | The unit remains the objective (`learning_objectives`), and the existing `my_*` RPCs remain the read surface. |

---

## 1. The live map, measured 9 November 2026

### 1.1 The signal flow (post-implementation)

```text
check_practice_answer() ─┐
                         ├─> record_objective_evidence() ──> objective_evidence
grade_quiz() ────────────┘        (server-only)                 (append-only)
                                                                     │
                                                                     v
                                                             objective_reviews
                                                             (resurfacing schedule)

practice_attempts <── the two answer RPCs (current-state projection)

my_objective_mastery() ── reads objective_evidence + objective_reviews
my_next_objective()    ── ranks the rows from my_objective_mastery()
objective_review_questions() ── reads questions + objective_evidence + objective_reviews
my_objective_evidence() ── returns the caller's own evidence rows
```

The measurements in §1.3 are the 9 November snapshot, not a live claim; the
trigger-based flow described in the original version of this section is gone.

`quiz_attempts` sits beside the loop as the raw submission record. It is not read
by the mastery RPCs.

### 1.2 What each table actually proves

| Signal | Where it lives | Written by | What it proves | What it cannot prove |
| --- | --- | --- | --- | --- |
| Which objective a question checks | `questions.objective_id` | admin content paths | The question is tagged to an objective. | That the tag is current, or that the question was tagged when an old answer was given. |
| Question tier | `questions.difficulty` (`check` / `drill` / `exam` / legacy `medium`) | admin content paths | The question's intended use. | That a `check` is harder or easier than a `drill`; difficulty is a label, not a calibrated scale. |
| Latest answer on one question | `practice_attempts.last_correct` | `check_practice_answer`, `grade_quiz` | The student's most recent result on that question, and `attempts_count` says how many times it was written. | Any earlier result, the selected option, whether the answer was independent, or whether the attempts were spaced. |
| Review schedule | `objective_reviews.stage`, `reviews`, `lapses`, `due_at` | `record_objective_evidence` (server-only) | A schedule was advanced by answers. | That the student retrieved the objective after a delay. Every correct answer can advance a rung, including several in one quiz. |
| Raw quiz submission | `quiz_attempts.answers` | `grade_quiz` | What the client submitted for one quiz attempt, and the score the server computed at that time. | That the submission is trustworthy evidence: `quiz_attempts` also has a student INSERT policy, so it is not the mastery source of truth. |
| Append-only answer history | `objective_evidence` | `check_practice_answer` / `grade_quiz` via `record_objective_evidence` | The exact answer history: source, selected option, correctness, delay and occurrence time. | The student's intent, independent work, or that a question's content has not changed since the answer. |

### 1.3 Live volume

Read from the live database (Management API, read-only):

| Measure | Live value |
| --- | ---: |
| Objectives | 160 |
| Topics with at least one objective | 31 |
| Questions | 6,701 |
| Questions tagged to an objective | 388 (5.8%) |
| `practice_attempts` rows | 257 |
| Students with a practice row | 19 |
| Practice rows on tagged questions | 162 |
| `objective_reviews` rows | 39 |
| Students with a review row | 2 |
| Review stages present | 1: 6, 2: 25, 3: 8 |
| Review rows at stage 4 or 5 | 0 |
| Review rows with `reviews >= 3` | 10 |
| Review rows with a lapse | 7 |
| `quiz_attempts` rows | 17 (all completed) |
| Practice rows with `attempts_count > 1` | 33 |
| Highest `attempts_count` | 3 |

Two things follow. The loop is real, but it is still small enough that the
confidence thresholds are starting values, not calibrated science. And the live
stage distribution stops at 3: nobody has yet produced a long delayed history, so
a "high confidence" band will be rare at first. That is the honest behaviour, not
a bug.

### 1.4 The gaps this design closes

1. **No history.** `practice_attempts` is one row per `(user, question)`. A
   correct answer overwrites a wrong one; the number of attempts is reduced to a
   counter. The system can say *what is true now* but not *why*, or whether the
   student ever retrieved it after a gap.
2. **No source or context.** A `practice` answer and a `quiz` answer produce the
   same row. There is no link from a mastery answer back to the quiz submission,
   and no record of which option was chosen.
3. **No delayed-retrieval marker.** `due_at` is overwritten on every answer, so
   by the time the report is read there is no way to tell whether a success came
   on time, early, or after the objective was due. `objective_reviews` is a
   schedule snapshot, not a history of due-date crossings.
4. **No independence signal.** The app has no server-visible hint path. Opening
   the `teach` block is a client-side toggle and is not recorded. The design
   therefore does **not** claim to measure independence; §5 uses only signals the
   server can verify.
5. **No content version.** `questions` has `created_at` but no `updated_at`, and
   evidence rows would point at a question that can be edited later. Delaying
   content versioning is a known limitation, not a claim that a question never
   changed.
6. **A skipped question is treated as wrong.** `grade_quiz` writes
   `practice_attempts` for a blank (`-1`) as not correct, and the trigger can
   fold that into the objective's schedule. The blank belongs in the review
   queue; it does not belong in mastery evidence.
7. **Draft questions count.** `checks` in `topic_objective_mastery`,
   `my_objective_mastery` and `objective_review_questions` has no published-quiz
   filter. A tagged question in an unpublished quiz can set `checks` above what a
   student can actually answer.
8. **The client could forge evidence.** At measurement time the catalog had:
   - `practice_attempts`: an INSERT policy `with check (user_id = auth.uid())`
     and an authenticated INSERT grant;
   - `practice_attempts_objective_review`: an AFTER INSERT OR UPDATE trigger that
     calls `record_objective_evidence`.

   No client code inserted into `practice_attempts` directly — both answer paths
   are `SECURITY DEFINER` RPCs — but the capability was live. A student who
   inserted their own rows with `last_correct = true` could have moved the
   schedule and the mastery state without answering a question. This was the
   most important integrity finding in this document; it is now closed by the
   writer migration and the probe, not by policy review alone.
9. **"Mastered" is a current-correctness claim, not a retention claim.** The
   state is `mastered` when `correct >= checks`; because `practice_attempts`
   holds only the latest result, two correct answers in one sitting can produce
   `mastered` and a 3-day due date. That is useful for "you can do this now", but
   it must not be presented as exam readiness.

All nine gaps above are now closed live: evidence and its RLS/writer in
`20261110120000`, legacy import in `20261110121000`, and the published-only
confidence reads plus evidence drawer in `20261110130000`. The pre-implementation
notes are kept because they explain why the table and the published filter exist.

### 1.5 What must not change

- The unit is the **objective**, not the topic and not the statement.
  `my_statement_mastery()` is a separate statement-level coverage view; it is not
  the confidence surface and must not be folded into it.
- `objective_reviews` has no student INSERT/UPDATE policy. The schedule is
  server-written. Keep that.
- `my_objective_mastery()`, `my_next_objective()` and
  `objective_review_questions()` take no uid parameter and are authenticated-only.
  Keep that shape; it prevents enumeration.
- `objective_review_questions()` never returns `correct_option`. Keep that.
- The review ladder stays 1, 3, 7, 16, 35 days.
- `practice_attempts` remains the source for the review queue, the practice
  summary and the mistake-fixed reward. This design does not move those surfaces.
- XP, streaks and quiz scoring do not depend on confidence.

---

## 2. The proposed evidence model

### 2.1 Principles

1. **Evidence is append-only.** One row per answered question; no row is updated
   to point at a later answer.
2. **State is derived.** `practice_attempts` and `objective_reviews` remain
   projections. A bug in a projection can be rebuilt from evidence; a bug in the
   evidence cannot be reconstructed from a projection.
3. **The server writes first.** The two answer RPCs are the only clients of the
   evidence writer. No browser table grant, no client-supplied `user_id`.
4. **A blank is not an answer.** `answered = false` rows are not written to the
   mastery ledger. The review queue can still record the blank in
   `practice_attempts`.
5. **Only published material is evidence.** `checks` counts tagged questions in
   published quizzes, joined through `quizzes.is_published`.
6. **Confidence is computed, never edited.** It is a deterministic function of
   the evidence rows, not a column a student or admin can set.
7. **No grades, no probabilities.** Confidence is an evidence label. It never
   claims a predicted exam grade or a probability of mastery.

### 2.2 New table: `public.objective_evidence`

```sql
create table if not exists public.objective_evidence (
  id uuid primary key default gen_random_uuid(),

  -- The account that answered. A definer RPC supplies this; the browser never does.
  user_id uuid not null references auth.users(id) on delete cascade,

  -- Resolved from questions.objective_id at write time. If null, no row is written.
  objective_id uuid not null references public.learning_objectives(id) on delete cascade,

  question_id uuid not null references public.questions(id) on delete cascade,

  -- Set for a quiz answer; null for a practice answer. on delete set null keeps
  -- the evidence even if the submission row is removed, so a quiz row can
  -- outlive its submission. The link is provenance, not a required field.
  quiz_attempt_id uuid references public.quiz_attempts(id) on delete set null,

  -- Server-decided path. 'review' is not a source: the mastery panel answers
  -- through check_practice_answer(), so it is a practice answer.
  source text not null check (source in ('practice', 'quiz')),

  -- The chosen option, 0-based. Null when the question was left blank.
  selected_option integer,
  answered boolean not null default true,
  is_correct boolean not null,

  -- Copied from the question at write time so a later retag does not silently
  -- change what an old row means.
  difficulty text,

  -- First answer to this question by this account, as observed at write time.
  first_attempt boolean not null default false,

  -- True when the answer was given at or after the objective's due_at at the
  -- moment it was written. This is the fact the current schema loses.
  delayed boolean not null default false,
  days_since_due integer not null default 0,

  -- Backfilled from a one-row-per-question projection: a historical snapshot,
  -- never a timed attempt.
  legacy boolean not null default false,

  occurred_at timestamp with time zone not null default now(),
  created_at timestamp with time zone not null default now(),

  constraint objective_evidence_selected_option_check
    check (selected_option is null or selected_option >= 0),
  constraint objective_evidence_answered_check
    check ((answered and selected_option is not null) or (not answered and selected_option is null)),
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

-- One quiz submission can answer a question once. Practice attempts are
-- intentionally not unique: a later practice answer is a second evidence row.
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
  using (is_admin(auth.uid()));

-- There is deliberately no INSERT, UPDATE or DELETE policy. The writes come
-- from SECURITY DEFINER functions owned by the database owner.
revoke all on table public.objective_evidence from public, anon, authenticated;
grant select on table public.objective_evidence to authenticated;
```

Notes:

- `objective_id` is resolved at write time. If a question is untagged, the
  writer returns without inserting. This mirrors today's
  `record_objective_evidence` early return.
- `on delete cascade` for the objective and question means deleting content
  deletes its evidence. That is a deliberate trade-off: an evidence row with no
  objective cannot support a mastery claim, and keeping it would leave a growing
  orphan table. If the estate later needs forensic retention, change this to
  `set null` and snapshot the code; do not do both silently.
- `selected_option` is not the answer key. Showing a student their own choice is
  safe; returning `correct_option` is not.
- `difficulty` is a copy, not a foreign key. A question's tier can change; an old
  evidence row should say what it was when answered.
- `legacy` exists so a backfilled snapshot can never masquerade as a timed
  attempt. §5 treats it conservatively.

### 2.3 Keep the projections, change their role

| Object | New role | What changes |
| --- | --- | --- |
| `practice_attempts` | Current-state projection for the review queue, practice summary and mistake-fixed reward. | Stop using it as mastery truth. Keep its rows and reads. Close direct student INSERT. |
| `objective_reviews` | Schedule projection, rebuilt from evidence. | Keep the table and ladder. It is written by `record_objective_evidence`, never by the client. |
| `quiz_attempts` | Raw quiz submission and score record. | Keep. `objective_evidence.quiz_attempt_id` links an evidence row to the submission that produced it. |
| `question_timings` | Unused for mastery. | Do not read it as confidence evidence. It is per-question timing without a guaranteed link to a specific mastery answer. |
| `xp_events` | Reward ledger. | Not evidence. A student can earn XP without mastery, and mastery can grow without XP. |

There is no `mastery_scores` table and no stored percentage. A stored score
becomes a second source of truth the moment one answer path forgets to update it.
The score is a read-time derivation from evidence.

### 2.4 The write path

The trigger is removed in the same migration that makes both answer RPCs write
evidence. There is no dual-write window with duplicate rows.

```text
check_practice_answer()
  -> upsert practice_attempts (review queue / current state)
  -> record_objective_evidence(..., source = 'practice', selected, quiz_attempt_id = null)

grade_quiz()
  -> grade all questions, collect results
  -> insert quiz_attempts, get attempt_id
  -> upsert practice_attempts for every answered question (including blanks, for review)
  -> record_objective_evidence(..., source = 'quiz', selected, quiz_attempt_id = attempt_id)
       for answered questions only
```

`record_objective_evidence` keeps its name and its job, but takes the facts the
projection cannot hold:

```sql
create or replace function public.record_objective_evidence(
  _user_id uuid,
  _question_id uuid,
  _is_correct boolean,
  _source text,
  _selected_option integer default null,
  _answered boolean default true,
  _quiz_attempt_id uuid default null,
  _occurred_at timestamptz default now()
) returns void
language plpgsql
security definer
set search_path to 'public'
as $$
declare
  _objective uuid;
  _due_at timestamptz;
  _delayed boolean := false;
  _days_since_due integer := 0;
  _first_attempt boolean;
  _inserted integer;
begin
  if not _answered then
    return;
  end if;

  -- Only a question in a published quiz can be mastery evidence. A later
  -- unpublish leaves the history in place; the read RPCs filter to current
  -- publication separately.
  select q.objective_id
    into _objective
    from public.questions q
    join public.quizzes z on z.id = q.quiz_id
   where q.id = _question_id
     and z.is_published;

  if _objective is null then
    return;
  end if;

  -- Serialise the schedule update for this (user, objective). It also makes the
  -- delayed read the same due_at the update will replace.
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
  select
    _user_id, _objective, q.id, _quiz_attempt_id, _source,
    _selected_option, true, _is_correct, q.difficulty,
    _first_attempt, _delayed, _days_since_due, _occurred_at
    from public.questions q
   where q.id = _question_id
  on conflict do nothing;

  get diagnostics _inserted = row_count;
  if _inserted = 0 then
    return;
  end if;

  -- The schedule remains the existing five-rung ladder. The evidence row is what
  -- makes a later confidence decision possible; it does not change the ladder.
  insert into public.objective_reviews as r (
    user_id, objective_id, stage, reviews, lapses, last_correct, last_reviewed_at, due_at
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
$$;

revoke all on function public.record_objective_evidence(
  uuid, uuid, boolean, text, integer, boolean, uuid, timestamptz
) from public, anon, authenticated;
```

The function is called only from other `SECURITY DEFINER` functions owned by the
same role, so revoking EXECUTE from browser roles does not break the answer
paths. The unique quiz index makes a repeated write for the same
`(quiz_attempt_id, question_id)` idempotent; the `row_count` check returns before
the schedule is touched. A fresh submission gets a fresh `quiz_attempts` row and
therefore a fresh evidence row. `check_practice_answer` already gates on
`quizzes.is_published`; the writer repeats that gate, so an admin's draft-quiz
preview in `grade_quiz` still grades but produces no mastery evidence.

### 2.5 RPC changes (implemented)

| Function | Before | After | Compatibility |
| --- | --- | --- | --- |
| `check_practice_answer(uuid, integer)` | Upserts `practice_attempts`; trigger advances the schedule. | Same signature and return shape. Writes `practice_attempts`, then calls `record_objective_evidence` with `source='practice'`, the chosen option and `answered=true`. No trigger. | Drop-in; existing client calls need no change. |
| `grade_quiz(uuid, jsonb, text)` | Upserts `practice_attempts` inside the grading loop; trigger advances the schedule; then inserts `quiz_attempts`. | Two-pass: grade and collect, insert `quiz_attempts`, then write `practice_attempts` and evidence with `quiz_attempt_id`. Blank answers still reach `practice_attempts` (review queue) but are not written to `objective_evidence`. | Same signature and return shape. |
| `record_objective_evidence(uuid, uuid, boolean)` | Internal; three arguments; resolves the objective and upserts `objective_reviews`. | Internal; eight arguments as above; inserts `objective_evidence` and upserts `objective_reviews`. | Internal only; the trigger is dropped, so no external caller remains. |
| `topic_objective_mastery(uuid)` | Returns `checks`, `attempted`, `correct`, `state` from `practice_attempts`. | Adds `evidence_count`, `days_with_evidence`, `confidence`, `confidence_rank`. `checks` counts published tagged questions; `attempted` counts distinct checks with evidence; `correct` counts checks whose latest evidence is correct. | Additive columns; existing frontend reads still typecheck. |
| `my_objective_mastery()` | Returns the whole objective report plus the schedule. | Adds `evidence_count`, `spaced_correct_checks`, `days_with_evidence`, `first_evidence_at`, `last_evidence_at`, `delayed_correct`, `confidence`, `confidence_rank`. | Additive; the Mastery panel can adopt the fields progressively. |
| `my_next_objective()` | One row, `action` ∈ `review`/`practise`/`start`. | Adds `confidence`, `confidence_rank`, `evidence_count`, `days_with_evidence`. Keeps the same action vocabulary and the same overdue-first rule. Within `mastered`, low confidence sorts before medium and high. | Additive; no client action rename. |
| `objective_review_questions(uuid, integer)` | Returns checks without `correct_option`, ordered by current correctness and last practice time. | Adds `evidence_count`, `last_evidence_at`; filters to published quizzes; orders by current correctness, then oldest evidence, then question order. | Additive columns and a stricter published filter. |
| `my_objective_evidence(uuid, integer)` | **new** | Returns the caller's own evidence rows for one objective: question text, difficulty, source, selected option, correctness, delayed flag, occurrence time. It never returns `correct_option`. | New authenticated-only read. |

The `my_*` functions remain `security invoker` and take no uid parameter. The
new evidence read is the same shape: it filters on `auth.uid()` inside the
function, so a caller cannot ask for another account's rows.

`my_statement_mastery()` is unchanged. It aggregates by statement and is used by
the coverage surfaces; it is not a replacement for objective confidence and must
not be relabelled as one.

### 2.6 Why not keep the trigger?

The trigger was the right shape when `practice_attempts` was the only answer
ledger: every future answer path fed the loop without remembering to call
anything. Once evidence has fields the projection does not hold (source, selected
option, quiz attempt, delayed flag), the trigger would either:

- write an impoverished evidence row and lose the fields, or
- require adding five `last_*` columns to `practice_attempts` so the trigger can
  copy them.

The first defeats the design. The second turns a current-state projection into a
carrier for transient evidence metadata, and still leaves the direct-insert hole
open. The explicit calls are two code paths, both `SECURITY DEFINER`, both
covered by the same probe. A future answer path that bypasses them is caught by
the invariant query in §7.1 (`every tagged practice_attempts row has a matching
evidence row since the migration`), not assumed away.

---

## 3. Confidence rules

### 3.1 Definitions

For one `(student, objective)`. All metrics below are restricted to questions
whose quiz is currently published: evidence for an unpublished quiz stays stored
but is dormant, so unpublishing content cannot leave a student with "2 of 1
checks" or a state built on a question they can no longer open.

| Name | Definition |
| --- | --- |
| `checks` | Count of `questions` with this `objective_id` whose quiz is published. |
| `seen` | Count of distinct `question_id` in `objective_evidence` for this objective. |
| `evidence_count` | Count of answered rows in `objective_evidence`; repeats on one question count separately. |
| `days` | Count of distinct UTC dates in `occurred_at` among non-legacy evidence. Legacy snapshots do not contribute. |
| `span_days` | `max(UTC date) - min(UTC date)` among non-legacy evidence; 0 when there is one date. |
| `current_correct` | Count of checks whose **latest** evidence row is correct. Latest is ordered by `(occurred_at, id)`. |
| `spaced_correct_checks` | Count of distinct questions that have a correct evidence row at least 24 hours after a previous evidence row for that same question. |
| `delayed_correct` | Count of correct, non-legacy evidence rows written with `delayed = true`. |
| `legacy` | A backfilled row that represents a one-row projection, not a timed attempt. It contributes to `seen` and `current_correct`; it contributes to none of `days`, `span_days`, `spaced_correct_checks` or `delayed_correct`. |

The 24-hour rule is deliberately measured per question, not per objective. Two
different checks answered an hour apart are breadth, not spacing. Seeing the
same question again a day later is the smallest thing that can be called
retrieval.

### 3.2 The four bands

| Band | Rule | What it means | What it does not mean |
| --- | --- | --- | --- |
| `none` | `evidence_count = 0` | No answered evidence in currently published checks. | The objective is easy, hard, or untaught. |
| `low` | Not `high` or `medium`, and either `seen < checks`, `spaced_correct_checks = 0`, `days < 2`, or `evidence_count < 2`. | The state is based on a small or unspaced sample. | The student is weak. A mastered objective can be low confidence. |
| `medium` | `seen = checks`, `days >= 2`, `spaced_correct_checks >= 1`, and not `high`. | Every check has been seen, and at least one check has been retrieved after a day. | Every check has been retained, or the student is exam-ready. |
| `high` | `seen = checks`, `current_correct = checks`, `days >= 3`, `span_days >= 7`, `spaced_correct_checks = checks`, `delayed_correct >= 1`. | Every check is currently right, each has been retrieved after a gap, the evidence spans at least a week, and at least one success came after the schedule said it was due. | A predicted grade, a guarantee of retention, or a claim that the intervals are optimal. |

`confidence_rank` is `0` for `none`, `1` for `low`, `2` for `medium`, `3` for
`high`. It exists only to sort rows deterministically. The UI shows the band, not
a percentage.

The band is a claim about **how well the current state is evidenced**, not about
whether the state is good. A `working` objective with one check retrieved
correctly after a gap and the other still wrong is well evidenced as working; it
can reach `medium` but not `high`, because `high` requires
`current_correct = checks`. This is intentional: "high" is reserved for a
currently correct, retained objective.

### 3.3 State × confidence

| State | Possible confidence | Example |
| --- | --- | --- |
| `not_started` | `none` | No answered evidence. |
| `working` | `low`, `medium` | One check wrong today (`low`); one check right today and right again a week later while the second check is still wrong (`medium`). |
| `mastered` | `low`, `medium`, `high` | Both checks right in one quiz (`low`); both right again the next day (`medium`); both right again eight days later, one after the due date (`high`). |

The state rule stays the same: `not_started` when `attempted = 0`, `mastered`
when `checks > 0` and `current_correct >= checks`, otherwise `working`.
Confidence
does not promote or demote the state. It stops the UI from calling a low-confidence
`mastered` objective "exam-ready".

### 3.4 Worked examples

The reference topic (`algebra-equations`) has five objectives with two or three
published checks each: 2, 2, 2, 3, 3. The examples below use a two-check
objective; the rules scale directly to three.

1. **Both right in one quiz.**
   `checks=2`, `seen=2`, `evidence_count=2`, `days=1`, `spaced_correct_checks=0`,
   `current_correct=2`.
   State `mastered`; confidence `low`. Copy: "Both checks are right. Seen once —
   a later retrieval will make this durable."

2. **Both right again the next day.**
   `days=2`, `spaced_correct_checks=2`, `span_days=1`, no delayed success.
   State `mastered`; confidence `medium`. Copy: "Both checks retrieved a day
   later. Not yet a week apart."

3. **Both right eight days later, one after the due date.**
   `days=3`, `span_days=8`, `spaced_correct_checks=2`, `delayed_correct=1`,
   `current_correct=2`.
   State `mastered`; confidence `high`. Copy: "Retained across a week and
   retrieved after the scheduled review."

4. **One right, one wrong.**
   `seen=2`, `current_correct=1`, `days=1`, `spaced_correct_checks=0`.
   State `working`; confidence `low`. Copy: "One check is still wrong; one
   attempt is not enough to call the weakness stable."

5. **One check answered ten times in one session.**
   `checks=1`, `seen=1`, `evidence_count=10`, `days=1`,
   `spaced_correct_checks=0`.
   State `mastered` (the latest result is correct); confidence `low`. Copy:
   "Right now, but all evidence is from one session."

6. **A legacy backfill.**
   `seen=checks` from backfilled rows, `days=0`, `spaced=0`, `delayed=0`.
   State preserved; confidence `low` at best. Copy: "Imported from earlier
   practice; a fresh retrieval is needed for confidence to rise."

### 3.5 What the UI says

The existing `STATE_META` copy in
[frontend/src/lib/objectiveMastery.ts](../frontend/src/lib/objectiveMastery.ts)
stays the source for state labels. `CONFIDENCE_META` is now the separate
confidence vocabulary:

| Band | Short label | Blurb |
| --- | --- | --- |
| `none` | No evidence | "Nothing answered yet." |
| `low` | Thin evidence | "Too few answers, or all from one session, to call this settled." |
| `medium` | Repeated | "Seen more than once, including after a gap." |
| `high` | Retained | "Right now, and retrieved after a scheduled gap." |

Rules for rendering:

- Always render the state and the confidence as text. Do not use colour alone.
- Never render a confidence percentage. A 2-check objective at "50%" looks like a
  grade and is not one.
- A `mastered` row with `low` confidence is not counted toward the "Retained"
  badge. The badge is a product claim; the evidence does not support it yet.
- A `working` row with `medium` confidence can say "well evidenced working
  state", but the CTA is still practice, not a warning.
- The "why" drawer reads `my_objective_evidence()` and shows the last few
  answers: date, check, right/wrong, practice or quiz, and whether it was
  delayed. It never shows the correct option.

`topicMasterySummary()` now returns `retained` when every objective is `mastered`
**and** every confidence is `medium` or `high`, and the label is "Retained" (not
"Exam-ready"). The topic page and the Mastery panel both use that predicate, so a
single lucky pass cannot turn a topic green.

### 3.6 Determinism and tests

- All dates are UTC dates from server timestamps. No client clock participates.
- `delayed` and `days_since_due` are written once, using the `due_at` that was in
  force at answer time. A later schedule change cannot rewrite history.
- `current_correct` uses the latest row by `(occurred_at, id)`, so two answers
  with the same timestamp still have a stable order.
- A pure SQL function or a `CASE` in `my_objective_mastery()` implements the
  bands. Keep the rule in one place; do not duplicate it in the frontend.
- Test fixtures must cover: no evidence; one check; two checks one day; two
  checks two days; two checks eight days with a delayed success; a wrong answer
  resetting the state; a blank quiz answer; a legacy row; two accounts; an
  objective with no published checks; a question in a draft quiz; and a
  same-session repeat that must not become `high`.

---

## 4. Backfill and rollout

### 4.1 Backfill rules

The live projection had 257 `practice_attempts` rows, 162 of them on tagged
questions. Backfill conservatively:

```sql
insert into public.objective_evidence (
  user_id, objective_id, question_id, source, selected_option, answered,
  is_correct, difficulty, first_attempt, delayed, days_since_due, legacy,
  occurred_at
)
select
  pa.user_id,
  q.objective_id,
  q.id,
  'practice',
  null,                       -- the projection does not store the chosen option
  true,
  pa.last_correct,
  q.difficulty,
  false,                      -- not knowable from a latest-state row
  false,                      -- not knowable: due_at has already been overwritten
  0,
  true,
  pa.last_attempt_at
from public.practice_attempts pa
join public.questions q on q.id = pa.question_id
where q.objective_id is not null
  and not exists (
    select 1 from public.objective_evidence e
     where e.user_id = pa.user_id
       and e.question_id = pa.question_id
  );
```

- Do **not** invent one row per `attempts_count`; the projection only knows the
  latest result. One snapshot per question is the truthful ceiling.
- Do **not** backfill `quiz_attempts` as mastery evidence. The `answers` payload
  is client-submitted, the current objective tag may differ from the tag at
  submission time, and the answer key may have changed. It remains raw data.
- Leave `objective_reviews` alone. Its 39 rows are the current schedule; the
  backfilled evidence explains the current state, not a reconstructed history.
- After backfill, the counts should satisfy: the number of legacy rows plus the
  number of post-migration non-legacy rows covers every tagged `practice_attempts`
  question that still exists. The applied run wrote **87** legacy rows; the
  tagged projection rows whose user no longer exists in `auth.users` were
  deliberately excluded rather than imported as evidence for a missing account.
- Legacy rows never produce `high` confidence. A student with only backfilled
  evidence starts at `low` and earns confidence with new answers.

### 4.2 Migration order

1. **Evidence table.** Create `objective_evidence`, indexes, RLS, policies,
   grants, and the `legacy` marker. No RPC reads it yet.
2. **Writer and lockdown.** In one migration, replace
   `record_objective_evidence` with the new signature, update
   `check_practice_answer` and `grade_quiz`, drop
   `practice_attempts_objective_review`, and revoke the direct
   `practice_attempts` INSERT policy/grant. This closes the forgery path before
   any backfill runs; the writer is live against the new table.
3. **Backfill.** Run the insert in batches through the Management API. Record the
   before/after counts. This is a data write to production; it needs explicit
   approval and the usual dry-run/apply workflow. New answers written since step
   2 are skipped by the `not exists` guard and stay non-legacy.
4. **Reads — done in `20261110130000`.** Replace `topic_objective_mastery`, `my_objective_mastery`,
   `my_next_objective` and `objective_review_questions`; add
   `my_objective_evidence`. Add the new fields to
   `frontend/src/integrations/supabase/types.ts`.
5. **UI — done.** Add `CONFIDENCE_META` and the evidence drawer; update the
   `examReady` predicate. The state labels and the review ladder do not change.
6. **Snapshot — done.** Regenerate `supabase/base.sql` with
   `"$BUN" .freebuff/golden-dump.cjs`,
   run `node .freebuff/smoke-base.cjs`, and run the live probes.

The new read columns can ship before the UI uses them. The published-check filter
is not merely additive — it can change a count or a state where a draft question
was previously included — so call it out in the release note. The writer and
trigger removal must be one migration, because a half-applied state either writes
no evidence or writes it twice.

### 4.3 Rollback

- Before the UI reads `objective_evidence`, the table can be dropped with no
  effect on the product. The backfill is reproducible from
  `practice_attempts`.
- After the UI ships, do not drop the table to "roll back"; restore the previous
  RPC bodies and leave the evidence in place. The projections still work, and the
  evidence remains available for a second attempt.
- Never delete real evidence to make a probe pass. Use a throwaway account and
  clean up only that account's rows.

---

## 5. Security and integrity

### 5.1 The direct-write hole

The live policy set is:

```text
practice_attempts:
  INSERT  authenticated  with check (user_id = auth.uid())
  SELECT  authenticated  using (user_id = auth.uid()) or is_admin(auth.uid())
  grants: anon SELECT; authenticated DELETE, INSERT, SELECT, UPDATE
```

`practice_attempts_objective_review` fires on INSERT, so a forged row is accepted
as evidence even though `objective_reviews` has no student write policy. Dropping
the INSERT policy and revoking INSERT/UPDATE/DELETE from `authenticated` closes
the direct path. The RPCs are `SECURITY DEFINER`, so they continue to write as the
owner.

The same review should check `quiz_attempts`: it also has a student INSERT
policy. It is not mastery truth in this design, but a forged submission can
mislead admin reports and the weekly digest. Closing it is a separate hardening
item; do not let it become a second mastery path.

### 5.2 Evidence access

- `objective_evidence`: SELECT own rows; SELECT all only for `is_admin`
  (role **and** AAL2). No write policy, and no write grant.
- `objective_reviews`: unchanged — SELECT own; no student write policy.
- `practice_attempts`: SELECT own and admin SELECT; no student write after this
  design. The review queue and Progress reads keep working.
- `objective_evidence` contains a student's chosen options but not the answer
  key. The answer key remains behind `check_practice_answer()` and the admin
  RPCs.
- `my_objective_evidence()` filters on `auth.uid()`, takes no uid parameter, and
  is granted to `authenticated` only.
- `record_objective_evidence` is not executable by browser roles. It is called
  from definer functions owned by the same role.

### 5.3 Content integrity

- `checks` joins `quizzes` and requires `is_published = true`. A draft question
  cannot inflate `checks`.
- `objective_review_questions` applies the same published filter. Serving a
  question from a draft quiz would leak unfinished content and make the answer
  count against an objective the student cannot legitimately study.
- No evidence row is written for an untagged question. This preserves the
  current "untagged legacy bank stays out of mastery" rule.
- Evidence copies `difficulty` and the objective id at write time. A later retag
  changes future evidence, not past evidence.

---

## 6. Verification plan

### 6.1 SQL invariants

Run as read-only checks after the migration and backfill:

1. Every non-legacy evidence row has a non-null `objective_id`, points at a
   question, and has `answered = true`. The writer only accepts questions in a
   published quiz at write time; a later unpublish leaves the history in place
   and the read RPCs filter it out. A `source = 'quiz'` row may have a null
   `quiz_attempt_id` after its submission is deleted; that is valid provenance
   loss, not a malformed evidence row.
2. No evidence row has `selected_option` outside `0..jsonb_array_length(options)-1`
   for its question.
3. `objective_evidence` has no rows for untagged questions.
4. The number of legacy rows equals the tagged `practice_attempts` snapshot
   count, minus rows whose question/objective was deleted.
5. Every `objective_reviews` row has at least one evidence row for the same
   `(user_id, objective_id)` after backfill, or is explicitly recognised as a
   pre-existing schedule with no surviving attempt.
6. `practice_attempts` still has one row per `(user_id, question_id)`; its
   `attempts_count` is not used by the mastery RPCs.
7. The direct insert test: a real student session's `POST /rest/v1/practice_attempts`
   with `user_id = self` and `last_correct = true` is refused (a 403 carrying
   SQLSTATE 42501, not a 2xx), and a follow-up `my_objective_mastery()` does not
   change.

### 6.2 Live probe cases

Use a throwaway account, as the existing mastery probe does:

- Fresh account: no evidence, `state = not_started`, `confidence = none`.
- Two-check objective, one correct answer: `working`, `low`.
- Both checks correct in one quiz: `mastered`, `low`; not `high`.
- Both checks correct again on a second UTC day: `mastered`, `medium`.
- Set the objective's `due_at` into the past for the fixture, answer both
  correctly: `mastered`, `high` after the span reaches seven days (use three
  fixture days; do not wait a week).
- Blank answer in a quiz: no new evidence row; `practice_attempts` still records
  the blank for the review queue; the mastery state does not move.
- Wrong answer after a mastered state: state becomes `working`, stage resets to
  0, confidence does not become `high`.
- Second account: sees none of the first account's evidence; cannot call
  `my_objective_evidence` for the first account's objective and receive rows.
- Anonymous caller: 401 on the new read.
- `objective_review_questions`: no `correct_option`, no draft question.
- `grade_quiz`: still returns the same result shape, writes one `quiz_attempts`
  row, and links each answered tagged question to it.

### 6.3 Performance

The live estate is small enough that the first version should be measured, not
assumed. Run `EXPLAIN (ANALYZE, BUFFERS)` for `my_objective_mastery()` on a
student with evidence and one without. The grouped CTE over
`(user_id, objective_id, occurred_at)` should use
`idx_objective_evidence_user_objective_time`; the latest-per-question CTE should
use `idx_objective_evidence_user_question_time`. Record the measured time and
buffer counts in the implementation PR. Do not claim a speedup without a
before/after number.

### 6.4 Snapshot and smoke

After any schema change:

```bash
"$BUN" .freebuff/golden-dump.cjs
node .freebuff/smoke-base.cjs
```

`supabase/base.sql` does not capture function EXECUTE grants, so the migration
must contain the `revoke`/`grant` lines and a restore must reapply them. Add the
new function and table to the security probe so a later migration cannot re-grant
PUBLIC by accident.

---

## 7. Acceptance criteria

- [ ] A student can see, for any objective, the state, the confidence band and
      the last few answers that produced them.
- [ ] Every `mastered` state with `low` confidence is visibly distinct from a
      retained one; no surface calls it exam-ready.
- [ ] A signed-in student cannot insert, update or delete mastery evidence
      directly, and the direct-insert probe proves it.
- [ ] An unanswered quiz question creates no mastery evidence and does not move
      the schedule.
- [ ] `checks` counts only published tagged questions everywhere.
- [ ] Same-session repeats cannot produce a `high` confidence band.
- [ ] Backfilled evidence is labelled `legacy` and cannot alone produce `high`.
- [ ] `my_objective_mastery()`, `my_next_objective()`,
      `objective_review_questions()` and `my_objective_evidence()` remain
      authenticated-only, uid-free and own-row scoped.
- [ ] `objective_review_questions()` still never returns `correct_option`.
- [ ] The 1/3/7/16/35 ladder and the existing state labels are unchanged.
- [ ] The live probe and the SQL invariants pass; `base.sql` is regenerated and
      smoke-tested.

---

## 8. Open decisions

1. **Should same-session correct answers advance the ladder?** This design keeps
   the current behaviour: every correct answer can advance a rung. That means a
   three-check objective answered correctly in one sitting can jump to stage 3 and
   disappear for 7 days. Confidence will call that `low`, but the schedule still
   waits. The alternative is to advance at most one rung per UTC day per
   objective, or only on a delayed answer. That is a scheduler change and should
   be decided separately; do not smuggle it into the evidence table.
2. **What is the exact high-confidence span?** Three days across seven is a
   starting rule chosen to be reachable and conservative. It is not calibrated
   against exam outcomes. Put the thresholds in one function and revisit after
   there is enough live evidence.
3. **Do we need a content version?** `questions` has no `updated_at`. Evidence
   points at a question id, so an edit can change what an old correct answer
   means. The minimal mitigation is to stop editing published questions in place;
   the stronger one is a question-version column. Out of scope here.
4. **Do we ever measure independence?** There is no server-visible hint path
   today. Do not label a row "independent" until the server can observe a hint
   or support action. The current evidence rows say `source` (practice/quiz), not
   "independent".
5. **Should `quiz_attempts` lose its student INSERT policy?** It is not a mastery
   source in this design, but it is still a client-writable score record. Treat
   that as the next hardening item, not as part of this map.
6. **What does "Exam-ready" mean?** If the product keeps the label, require
   `medium` or `high` confidence on every objective. If it cannot support that
   promise, rename it to "Retained" or "Evidence-backed". The data can support
   the latter; it cannot support the former.

## 9. Non-goals

- No predictive knowledge tracing, machine-learned memory estimates, or
  probability of mastery.
- No topic-level percentage presented as an exam grade.
- No public ranks or leaderboard changes.
- No XP or streak changes.
- No new hint system; without one, independence is not measured.
- No rewrite of the review queue, practice summary or quiz scoring.
- No schema change in this document. The DDL above is a design draft; it is not
  applied to the live database.
