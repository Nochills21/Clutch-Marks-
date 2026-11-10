# Past-paper mastery evidence — server verification and question mapping

Status: **design, not applied**. This document changes no schema, function or
production row. It is the design for making a saved past-paper attempt count as
objective mastery evidence only after three things are true:

1. the marking was written by the AI marker's server path, not by a browser;
2. the marking was grounded in the paper's mark scheme or, for English, the
   band rubric; and
3. every counted question has a **verified canonical mapping** from that paper's
   question to a `learning_objectives` row.

The live database was inspected read-only on 9 November 2026. The counts in §1
are measured, not estimates.

Companion reading:

- [mastery-evidence-map.md](mastery-evidence-map.md) — the objective evidence
  ledger and confidence model. This design **amends** its §2.2 table before that
  table is applied; do not apply the two designs separately.
- [past-papers.md](past-papers.md) — the archive, the private paper/mark-scheme
  bucket, and the current timed-practice flow.

---

## 0. Decisions at a glance

| # | Decision | Why |
| --- | --- | --- |
| 1 | The browser no longer sends `score`, `total_marks`, `corrected_papers`, or paper metadata to the save RPC. | The current RPC trusts all of them, so a client can mint a perfect paper attempt and XP. |
| 2 | The new save RPC takes an `audit_ref` and timing only, then reads the persisted correction. | The marker row is the only score record the server can verify. It must be looked up by an unguessable reference owned by the caller. |
| 3 | `ai_correction` becomes **server-write only**. | It has a live student INSERT policy today. A browser could insert a forged correction that the new verifier would otherwise trust. Closing this is a prerequisite, not a nice-to-have. |
| 4 | The edge function canonicalises `paperRef` against `past_papers` and ignores client-supplied paper titles, years, sessions and mark-scheme paths. | `paper_ref` is currently stored exactly as the browser sent it; six existing paper references do not resolve to a paper. |
| 5 | A new `paper_questions` table maps `(paper_id, question_ref)` to one objective, marks and a verification status. | `questions` is a multiple-choice bank. There is no paper-question record to link to, and `past_papers.topic_id` is archive filing, not the scope of the paper. |
| 6 | Only `mapping_status = 'verified'` mappings count. | Model-assisted and imported candidates are useful for review, but they are not evidence. |
| 7 | Paper evidence lives in the same append-only `objective_evidence` ledger, with `question_id` null and `paper_question_id` set. | One mastery model, one evidence table. A separate table would create a second truth and a second set of read paths. |
| 8 | Paper evidence does **not** increase `checks`, change `state`, or change the bank confidence band. | `checks` is a fixed denominator of bank questions. Adding optional papers would make mastery depend on how many papers happen to be mapped. Paper evidence gets its own `exam_confirmed` signal. |
| 9 | Old corrections are not backfilled as mastery evidence. | 155 existing marked items have no structured question reference, 6 paper references do not resolve, and there are 0 saved paper attempts. There is nothing to backfill and no user-visible loss. |
| 10 | The save is idempotent per `(user_id, audit_ref)` and pays XP once. | Network retries must not create duplicate attempts or duplicate XP. |
| 11 | The server verifies **provenance, arithmetic, grounding and mapping**, not the pedagogical correctness of the AI mark. | A second mark or human review is a different feature. Calling an AI mark "verified" is only honest if the claim is stated precisely. |

---

## 1. What exists today, and what is wrong with it

### 1.1 The current write path

```text
PaperPractice.tsx
  ├─ callPaperCorrector(paper, subjectLevelId, paperRef)
  │     └─ ai-correction (edge, service role)
  │           ├─ marks the script
  │           └─ inserts ai_correction (audit_ref, paper_ref as sent, corrected_papers)
  │
  └─ record_paper_attempt(
        p_paper_id, p_paper_title, p_score, p_total_marks, ...,
        p_corrected_papers
      )
        └─ inserts past_paper_attempts and awards 20 XP
```

The client computes the score, sends it with the paper metadata and the full
correction payload, and the RPC clamps it to the total. Nothing reads
`ai_correction`. A browser can therefore call the RPC with a perfect score and
an arbitrary payload.

Separately, `ai_correction` has a live student INSERT policy
(`user_id = auth.uid()` plus an active plan) and authenticated INSERT/UPDATE/DELETE
grants. The client helper `persistCorrection()` exists but has no call site, so
closing the browser write path costs no working feature. It is still a live
forgery path for any script that uses the publishable key.

### 1.2 Measured state, 9 November 2026

| Measure | Live value | Consequence |
| --- | ---: | --- |
| `past_papers` rows | 1,631 | — |
| Papers with a question-paper file | 1,047 | The paper text is available for admin mapping. |
| Papers with a mark-scheme file | 1,048 | The grounding gate can cover almost the same set. |
| Papers with both files | 1,047 | 584 papers are catalogue-only. |
| `ai_correction` rows | 106 | The marker has real use, but only a small pilot. |
| Marked items in those rows | 155 | — |
| Rows with a `paper_ref` | 25 | Only 25 markings name a paper. |
| Distinct paper ids in those refs | 10 | A small, tractable mapping pilot. |
| Rows whose `paper_ref.id` does not resolve | 6 | The marker happily stores an unknown paper. |
| Rows with no paper reference | 81 | Generic marking; cannot be paper mastery. |
| Rows with a null `audit_ref` | 1 | A unique reference is not yet guaranteed. |
| Items with a structured question number | **0** | `question` is free text; 24 begin with a number, which is not a structure. |
| `past_paper_attempts` rows | **0** | No historical mastery claim to preserve. |
| `paper_questions` table | **does not exist** | There is no canonical paper-question map. |
| `objective_evidence` table | **exists, but has no paper columns** | The mastery ledger was applied 10 November 2026; paper identity is a separate extension. |
| Objectives | 160 | The mastery unit. |
| Objectives with `drill`/`exam` bank evidence | 119 | Paper evidence can supplement a real bank. |

The 10 paper ids in the existing `paper_ref`s are the natural pilot. Their 25
markings cannot produce paper evidence retroactively because none of the 155
items carries a question reference, but new markings on those papers can.

### 1.3 The integrity findings

1. **The save RPC is client-authoritative.** `p_score`, `p_total_marks`,
   `p_paper_title`, `p_session`, `p_year`, `p_paper_number` and
   `p_corrected_papers` are all supplied by the browser. Clamping `p_score` to
   `p_total_marks` prevents a percentage above 100; it does not make the score
   true.

2. **The correction row is client-writable.** A student can insert an
   `ai_correction` row with any `corrected_papers`, any totals and any
   `paper_ref`. Even a perfect new save RPC would be reading an attacker-written
   source until that policy is removed.

3. **The paper reference is not canonical.** `ai-correction` stores `paperRef`
   as sent and uses the client `markSchemeUrl` before it consults
   `past_papers.mark_scheme_url`. A client can name a different paper, or point
   the service role at another object in the private `past-papers` bucket.
   `paperRef.title`, `session`, `year` and `paperNumber` are also used in the
   prompt.

4. **The subject level is client-supplied.** `subjectLevelId` decides the
   English/band-marking branch. A paper-scoped marking must derive the subject
   from the paper, or a client can make a non-English paper look like an English
   band task.

5. **There is no paper-question identity.** The marker returns a free-text
   `question` field and an item `audit_ref`. `questions` is a multiple-choice
   bank with `options` and `correct_option`; it has no paper reference. Mapping a
   paper question to a bank `questions.id` would be a false identity.

6. **The paper's `topic_id` is not the paper's objective scope.** Every paper row
   is filed under one topic so the archive has a filter, but a paper examines
   many topics. A paper-level topic cannot be copied onto every question.

7. **Old metadata is already unreliable.** Six of the 25 paper references do not
   resolve, one correction has a null `audit_ref`, and none of the 155 items has
   a question number. These are reasons to fail closed on old rows, not reasons
   to guess.

### 1.4 What "server-verified" can and cannot mean

This design uses **verified** for four things the server can actually check:

- **Provenance:** the correction row exists, belongs to the caller, carries the
  `audit_ref`, and was written by the service-role marker path.
- **Arithmetic:** every item's marks are integers within its own total, and the
  stored totals equal the sum of the items.
- **Grounding:** the marking declares that it used the paper's mark scheme or the
  English band rubric, and the declaration was written by the edge function, not
  the browser.
- **Mapping:** the item's canonical question reference resolves to a verified
  `paper_questions` row whose marks match the marked item.

It does **not** mean a second examiner agreed with the AI. The AI mark can still
be wrong; a mark dispute or a second-marker feature is out of scope. The UI must
not turn "verified" into "examiner-approved".

---

## 2. The trust boundary

### 2.1 New flow

```text
Browser
  └─ ai-correction (edge, service role)
        ├─ resolve paperRef.id against past_papers
        ├─ load the mark scheme from the paper row (never a client path)
        ├─ mark
        ├─ persist ai_correction with paper_id, grounding, audit_ref
        └─ return audit_ref + corrected_papers

Browser
  └─ record_verified_paper_attempt(audit_ref, duration, time_limit)
        ├─ load ai_correction WHERE audit_ref = ? AND user_id = auth.uid()
        ├─ require paper_id, grounding, valid item totals
        ├─ match each question_ref to a verified paper_questions row
        ├─ insert past_paper_attempts (score/total/paper metadata from the row)
        ├─ insert objective_evidence rows for matched, answered items
        ├─ award 20 XP once
        └─ return the verified score and mapping summary
```

The browser never supplies a score, a paper title, a paper id, a corrected
payload, or a question-to-objective mapping.

### 2.2 Close the correction write path

`ai_correction` is a service-role audit/result table. The browser may read its
own rows; it may not insert, update or delete them.

```sql
-- The exact live policy name.
drop policy if exists "Students can insert own AI corrections"
  on public.ai_correction;

revoke insert, update, delete on public.ai_correction from authenticated;

-- Existing own-row and admin SELECT policies stay.
-- The admin read policy should ask is_admin(auth.uid()), i.e. role + AAL2,
-- not bare has_role(), when this table is touched.
```

The edge function already writes with the service role, so this changes no
working path. Remove the unused `persistCorrection()` helper from
`frontend/src/lib/ai.ts` in the same change; a dead client write is a future
foot-gun.

### 2.3 Canonicalise the paper in `ai-correction`

When `paperRef.id` is present:

1. Parse it as a UUID and select the row from `past_papers`.
2. If no row exists, return `400` (`unknown_paper`) rather than storing an
   unresolvable reference.
3. Build a canonical object from the row: `id`, `title`, `session`, `year`,
   `paper_number`, `mark_scheme_url`.
4. Derive `subject_level_id` from `past_papers.topic_id → topics.subject_level_id`.
   Do not use the client's `subjectLevelId` for a paper-scoped marking.
5. Load the mark scheme from `past_papers.mark_scheme_url`; ignore the client's
   `markSchemeUrl`.
6. Persist both `paper_id` (the FK) and a canonical `paper_ref` snapshot.
7. For a paper-scoped marking, make the persistence insert **fatal on failure**.
   A returned `audit_ref` with no row cannot be saved or verified; returning a
   success screen and then failing the save is worse than a 503.

When `paperRef.id` is absent, generic AI marking remains possible. It stores
`paper_id = null` and can never produce mastery evidence. The client-provided
`subjectLevelId` may still be used for the generic prompt, but not for a paper.

### 2.4 Grounding is a server-written fact

Add `ai_correction.grounding` with one of:

| Value | Set when | Mastery eligible? |
| --- | --- | --- |
| `mark_scheme` | A non-English paper's mark scheme was downloaded and had usable text. | Yes |
| `band_rubric` | The paper was detected as English and the band rubric was used. | Yes |
| `model_memory` | No paper, no scheme, or the scheme could not be read. | **No** |

The edge function sets it; the browser cannot. The verifier requires
`mark_scheme` or `band_rubric`. A non-English paper without a readable scheme is
therefore saved as an AI correction but never becomes paper mastery evidence.
That is the correct trade-off: the mark may be useful feedback, but it is not
grounded enough for the mastery ledger.

### 2.5 The `audit_ref` contract

- The edge function generates a UUID per marking and writes it on the row and on
  each corrected item.
- `ai_correction.audit_ref` gets a unique index. The one existing null row is
  allowed; new rows must not be null.
- `record_verified_paper_attempt` looks up by `(audit_ref, user_id)` and returns
  the same "marking not found" error for a missing ref and for another user's
  ref. It must not reveal that a reference exists elsewhere.
- The item `audit_ref`s must all equal the row's `audit_ref`; otherwise the
  payload is internally inconsistent and the save is refused.

---

## 3. The canonical paper-question map

### 3.1 Table: `public.paper_questions`

```sql
create or replace function public.paper_question_key(_ref text)
returns text
language sql
immutable
strict
parallel safe
set search_path = ''
as $$
  select nullif(
    btrim(
      regexp_replace(
        regexp_replace(lower(btrim(_ref)), '^q(uestion)?[[:space:]]*', ''),
        '[^a-z0-9]+', '-', 'g'
      ),
      '-'
    ),
    ''
  );
$$;

revoke all on function public.paper_question_key(text) from public, anon;
grant execute on function public.paper_question_key(text) to authenticated;

create table if not exists public.paper_questions (
  id uuid primary key default gen_random_uuid(),

  paper_id uuid not null references public.past_papers(id) on delete cascade,

  -- As printed in the paper/mark scheme, e.g. "2(a)(i)".
  question_ref text not null,
  -- Generated, never supplied by a client. "2(a)(i)" -> "2-a-i".
  question_key text generated always as
    (public.paper_question_key(question_ref)) stored,

  marks_available integer not null,

  -- One primary objective per marking unit. Null on an unclassified candidate.
  objective_id uuid references public.learning_objectives(id) on delete restrict,

  mapping_status text not null default 'candidate',
  mapping_method text not null default 'manual',
  source_ref text,
  notes text,

  verified_by uuid references auth.users(id) on delete restrict,
  verified_at timestamptz,

  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  constraint paper_questions_ref_check check (
    btrim(question_ref) <> ''
    and char_length(question_ref) <= 64
    and question_ref ~* '[a-z0-9]'
    -- A bare "Q" or "Question" would normalise to null; reject it here rather
    -- than letting the unique index treat null keys as distinct.
    and public.paper_question_key(question_ref) is not null
  ),
  constraint paper_questions_marks_check check (
    marks_available > 0 and marks_available <= 100
  ),
  constraint paper_questions_status_check check (
    mapping_status in ('candidate', 'verified', 'rejected', 'retired')
  ),
  constraint paper_questions_method_check check (
    mapping_method in ('manual', 'mark_scheme_import', 'model_assisted')
  ),
  constraint paper_questions_verified_check check (
    mapping_status <> 'verified'
    or (objective_id is not null and verified_by is not null and verified_at is not null)
  ),

  unique (paper_id, question_key)
);

create index if not exists paper_questions_paper_status_idx
  on public.paper_questions (paper_id, mapping_status);
create index if not exists paper_questions_objective_idx
  on public.paper_questions (objective_id)
  where mapping_status = 'verified';

alter table public.paper_questions enable row level security;

drop policy if exists "Admins manage paper questions" on public.paper_questions;
create policy "Admins manage paper questions"
  on public.paper_questions for all to authenticated
  using (public.is_admin(auth.uid()))
  with check (public.is_admin(auth.uid()));

revoke all on public.paper_questions from anon;
grant select, insert, update, delete on public.paper_questions to authenticated;
```

There is deliberately **no student SELECT policy**. The paper-question map is
internal content metadata; the user-facing evidence read exposes only the paper
title, question reference and marks, never the board question text or answer key.

### 3.2 Key normalisation

`paper_question_key` lower-cases, strips a leading `Q`/`Question`, replaces every
run of non-alphanumerics with a hyphen and trims hyphens. Examples:

| `question_ref` | `question_key` |
| --- | --- |
| `1` | `1` |
| `2(a)(i)` | `2-a-i` |
| `Question 2(a)(i)` | `2-a-i` |
| `Q3 b` | `3-b` |
| `4.2` | `4-2` |
| `21` | `21` |

`4.2` and `21` stay distinct. The marker must copy the `question_ref` from the
canonical list given to it; it must not invent `2ai` when the map says `2(a)(i)`.
The same rule must exist in SQL and TypeScript if the frontend ever displays a
key; the SQL function is the matching authority.

### 3.3 Mapping lifecycle

```text
candidate ──(admin verifies)──> verified ──(retire)──> retired
    │
    └──(admin rejects)──> rejected
```

- `candidate` may have an `objective_id` (a proposal) but never counts.
- `verified` requires an objective, a verifier and a timestamp. Only this state
  is read by `record_verified_paper_attempt`.
- `rejected` keeps the row and the reason in `notes`; it never counts.
- `retired` means no new evidence may use it. Evidence already written remains;
  the objective snapshot on those evidence rows is not rewritten.
- A mapping is **frozen** after its first evidence row. Changing its paper,
  question reference, marks or objective would make old and new evidence mean
  different things. The trigger below refuses those changes; retire the row
  instead. Correcting a mapping before evidence exists is allowed.

```sql
create or replace function public.validate_paper_question()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
begin
  -- A verified mapping must point at an objective in the paper's subject-level.
  if new.objective_id is not null then
    if not exists (
      select 1
        from public.past_papers p
        join public.topics pt on pt.id = p.topic_id
        join public.learning_objectives o on o.id = new.objective_id
        join public.topics ot on ot.id = o.topic_id
       where p.id = new.paper_id
         and pt.subject_level_id = ot.subject_level_id
    ) then
      raise exception 'Objective % is outside the paper subject-level', new.objective_id
        using errcode = '23514';
    end if;
  end if;

  if new.mapping_status = 'verified'
     and (new.objective_id is null or new.verified_by is null or new.verified_at is null) then
    raise exception 'A verified paper question needs an objective and a verifier'
      using errcode = '23514';
  end if;

  if tg_op = 'UPDATE'
     and exists (
       select 1 from public.objective_evidence e
        where e.paper_question_id = old.id
     )
     and (
       new.paper_id is distinct from old.paper_id
       or new.question_ref is distinct from old.question_ref
       or new.marks_available is distinct from old.marks_available
       or new.objective_id is distinct from old.objective_id
     ) then
    raise exception 'Paper question mapping is frozen after evidence exists'
      using errcode = '23514';
  end if;

  new.updated_at := now();
  return new;
end;
$$;

drop trigger if exists validate_paper_question_trg on public.paper_questions;
create trigger validate_paper_question_trg
  before insert or update on public.paper_questions
  for each row execute function public.validate_paper_question();
```

The trigger touches `objective_evidence`; apply the mastery evidence table before
this trigger, or create the trigger after both tables exist. It is shown here as
part of the combined design.

### 3.4 How an item is matched

For each corrected item, the verifier:

1. Computes `paper_question_key(item.question_ref)`.
2. Looks up one `paper_questions` row with `paper_id = correction.paper_id` and
   the same `question_key`.
3. Refuses the item if no row exists, if the row is not `verified`, or if
   `marks_available` does not equal the item's `total_marks`.
4. Refuses the whole attempt if two items resolve to the same `question_key`.
5. Reads the objective, marks and paper title; it does **not** trust those from
   the item.

The marker's `question` text is not used for matching. It is prose, can be
paraphrased, and is the field most likely to contain a model error. The
canonical reference and the mark total are the identity; the objective on the
verified mapping is the authority.

### 3.5 Mapping workflow

A mapping is a content-review task, not an automation:

1. Choose a pilot paper with both a question paper and a mark scheme. The 10
   papers named by existing corrections are the starting set.
2. Read the mark scheme's question numbering and per-question totals.
3. Add one `paper_questions` row per marking unit:
   `paper_id`, exact `question_ref`, `marks_available`, proposed `objective_id`,
   `source_ref` (mark-scheme page/question) and `mapping_status = 'candidate'`.
4. An admin checks the question paper and mark scheme and sets `verified`,
   `verified_by = auth.uid()` and `verified_at = now()`.
5. Only then can a new marking on that paper produce evidence.

For sub-parted questions, map each part that the marker returns as a separate
item. If the marker returns a whole question while the map has parts, the totals
will not match and the item is not counted. Do not add a whole-question row as a
fallback; that would double-count the parts.

A model may **propose** candidates from the mark scheme, with
`mapping_method = 'model_assisted'` and `mapping_status = 'candidate'`. It may
never write `verified`. The verification step is a human reading the paper.

### 3.6 Why not map to `questions.id`, `statement_id`, or `paper.topic_id`?

- **`questions.id`:** the bank is multiple-choice (`options`,
  `correct_option`). A past-paper free-response item is not the same question,
  even when it tests the same objective. A nullable `bank_question_id` could be
  added later as a cross-reference, but it must never be the mastery source.
- **`statement_id`:** the mastery unit is the objective. A statement link is
  useful for syllabus coverage but does not allocate marks to an objective, and
  the existing statement links already have known disagreements.
- **`past_papers.topic_id`:** it is archive filing. A paper covers many topics;
  copying the row's topic to every question would over-credit one topic and
  under-credit the rest.

### 3.7 Coverage is deliberately partial

1,047 papers have both files, but mapping every question is a large content
project. The design does not require full coverage to ship:

- A paper with no verified mappings still saves a **verified score** and XP; it
  simply produces no objective evidence.
- A question with no `question_ref` is `unmapped`; it still contributes to the
  paper score.
- A question whose mapping is `candidate`, `rejected` or `retired` is
  `rejected`; it contributes to the score but not the evidence.
- The UI must say which case applies. "Your score is saved" and "this counted
  toward mastery" are different statements.

---

## 4. Evidence model

### 4.1 The same ledger, not a second one

`objective_evidence` remains the append-only mastery ledger. Paper rows are
distinguished by `source = 'past_paper'`; bank rows keep
`source in ('practice', 'quiz')`.

Amend the `objective_evidence` table in
[mastery-evidence-map.md](mastery-evidence-map.md) §2.2 **before it is applied**:

| Column | Change |
| --- | --- |
| `question_id` | Drop `not null`; nullable. |
| `paper_question_id` | New, `uuid references paper_questions(id) on delete restrict`. |
| `past_paper_attempt_id` | New, `uuid references past_paper_attempts(id) on delete restrict`. |
| `paper_title` | New, text; snapshot of the paper title at verification. |
| `paper_question_ref` | New, text; snapshot of the printed question reference. |
| `marks_earned` | New, integer. |
| `marks_available` | New, integer. |
| `outcome` | New, `full` / `partial` / `zero`. |
| `source` | Check now includes `'past_paper'`. |

The `alter table` forms below are the delta for a table created from
mastery-evidence-map.md §2.2. `objective_evidence` is live but has no paper
columns; add a new migration rather than editing the applied create. If the
table had already been created, also run
`alter table public.objective_evidence alter column question_id drop not null;`,
then drop each named constraint before replacing it.

```sql
-- The §2.2 inline source check admits only practice/quiz. Replace it.
alter table public.objective_evidence
  drop constraint if exists objective_evidence_source_check;
alter table public.objective_evidence
  add constraint objective_evidence_source_check check (
    source in ('practice', 'quiz', 'past_paper')
  );

-- Exactly one source identity, and the identity must agree with `source`.
alter table public.objective_evidence
  add constraint objective_evidence_source_identity_check check (
    (source = 'past_paper'
      and question_id is null
      and paper_question_id is not null)
    or
    (source in ('practice', 'quiz')
      and question_id is not null
      and paper_question_id is null)
  );

-- A paper row carries a complete, internally consistent mark bundle.
alter table public.objective_evidence
  add constraint objective_evidence_paper_bundle_check check (
    (paper_question_id is null
      and past_paper_attempt_id is null
      and paper_title is null
      and paper_question_ref is null
      and marks_earned is null
      and marks_available is null
      and outcome is null)
    or
    (paper_question_id is not null
      and past_paper_attempt_id is not null
      and paper_title is not null
      and paper_question_ref is not null
      and marks_earned is not null
      and marks_available is not null
      and outcome in ('full', 'partial', 'zero')
      and marks_available > 0
      and marks_earned between 0 and marks_available)
  );

-- The existing answered/selected check must admit a paper row, where there is
-- no selected option. Replace the §2.2 check with this form.
alter table public.objective_evidence
  add constraint objective_evidence_answered_check check (
    (source = 'past_paper' and answered and selected_option is null)
    or
    (source <> 'past_paper'
      and ((answered and selected_option is not null)
        or (not answered and selected_option is null)))
  );

-- A paper row is correct only at full marks. Partial is evidence, not "correct".
alter table public.objective_evidence
  add constraint objective_evidence_paper_correct_check check (
    source <> 'past_paper' or is_correct = (outcome = 'full')
  );

-- A paper is not a scheduled review; it has no due date to be early or late for.
alter table public.objective_evidence
  add constraint objective_evidence_paper_review_check check (
    source <> 'past_paper' or (delayed = false and days_since_due = 0 and legacy = false)
  );

create unique index if not exists objective_evidence_paper_question_key
  on public.objective_evidence (past_paper_attempt_id, paper_question_id)
  where paper_question_id is not null;

create index if not exists idx_objective_evidence_user_paper_question_time
  on public.objective_evidence (user_id, paper_question_id, occurred_at desc)
  where paper_question_id is not null;
```

The existing `objective_evidence` SELECT policies stay: own rows and admin
(`is_admin`, role + AAL2). There is no INSERT/UPDATE/DELETE policy and no write
grant.

### 4.2 Write rules for a paper evidence row

| Field | Value |
| --- | --- |
| `user_id` | `auth.uid()` inside the definer RPC. |
| `objective_id` | `paper_questions.objective_id` at write time. |
| `question_id` | `null`. |
| `paper_question_id` | The matched verified mapping. |
| `past_paper_attempt_id` | The attempt just inserted. |
| `quiz_attempt_id` | `null`. |
| `source` | `'past_paper'`. |
| `selected_option` | `null`. |
| `answered` | `true`; blank items are skipped, not stored as wrong. |
| `is_correct` | `outcome = 'full'`. |
| `difficulty` | `'exam'` (a paper question is exam-tier by construction). |
| `first_attempt` | No earlier paper evidence for this user and paper question. |
| `delayed` | `false`; paper evidence does not advance the 1/3/7/16/35 schedule. |
| `days_since_due` | `0`. |
| `legacy` | `false`. |
| `paper_title` | Snapshot of `past_papers.title`. |
| `paper_question_ref` | Snapshot of the printed reference. |
| `marks_earned` / `marks_available` | From the verified item and mapping. |
| `outcome` | `full`, `partial` or `zero`. |
| `occurred_at` | `now()` at verification. |

Paper evidence deliberately does **not** write `objective_reviews`. The review
ladder is a bank-question schedule. A full paper is a separate exam event; using
it to jump the ladder would make the schedule claim something it did not
measure. This is a v1 choice, not a claim that paper performance is irrelevant
to review.

### 4.3 Read model

`my_objective_mastery()` gains six columns:

| Column | Definition |
| --- | --- |
| `paper_questions_seen` | Distinct `paper_question_id` with any paper evidence for this objective. |
| `paper_full` | Paper questions whose **latest** paper evidence has `outcome = 'full'`. |
| `paper_partial` | Paper questions whose latest outcome is `partial`. |
| `paper_zero` | Paper questions whose latest outcome is `zero`. |
| `paper_last_at` | Latest paper evidence timestamp for the objective. |
| `exam_confirmed` | `paper_full > 0 and paper_zero = 0`. |

"Latest" is ordered by `(occurred_at, id)` per paper question, the same stable
ordering the bank evidence uses. A later zero replaces an earlier full for that
question; a later full replaces an earlier zero.

`topic_objective_mastery()` stays bank-only. It is the per-topic summary; adding
an optional paper stream there would force it to read the admin-only mapping
table and would make two surfaces disagree about what "the topic" contains.
`my_next_objective()` also stays bank-only; paper evidence is a confirmation
surface, not a scheduling input in v1.

`my_objective_evidence()` extends its union:

- Bank rows: as designed in the mastery map.
- Paper rows: `source = 'past_paper'`, `paper_title`, `paper_question_ref`,
  `marks_earned`, `marks_available`, `outcome`, `is_correct`, `difficulty`,
  `occurred_at`.
- Paper rows do **not** return `question_text` (board content), `correct_option`
  or the mapping's internal notes. The reference and paper title are enough for
  the student to recognise the attempt.

### 4.4 State and confidence stay bank-only

This is the most important boundary in the design:

- `checks` remains the count of published bank questions tagged to the
  objective.
- `state` remains `not_started` / `working` / `mastered` from the bank checks.
- `confidence` remains the four-band bank-evidence rule in
  [mastery-evidence-map.md](mastery-evidence-map.md) §3.
- Paper evidence does **not** increase `seen`, `evidence_count`, `days`,
  `span_days`, `spaced_correct_checks` or `delayed_correct`. The confidence
  query must filter to bank rows (`question_id is not null` or
  `source <> 'past_paper'`) even where a null `question_id` would make the count
  harmless by accident. An explicit filter is the only version that stays
  correct after a later query edit.
- `exam_confirmed` is a separate badge. It never promotes `working` to
  `mastered`, and it never raises a confidence band.

Why not let one paper make an objective `mastered`? Because papers are optional,
coverage is partial, and the denominator of "all exam questions in the estate"
would be unknown. A student who has done one paper and no bank checks has not
demonstrated the same thing as a student who has answered every check. The
concept is defensible as **exam confirmation alongside** mastery, not as a
replacement for it.

### 4.5 UI copy

- Bank state: unchanged labels from `STATE_META`.
- Bank confidence: unchanged `CONFIDENCE_META`.
- Paper badge: **"Exam paper confirmed"** when `exam_confirmed` is true;
  otherwise omit the badge rather than saying "not exam-ready".
- Drawer heading: **"Exam paper evidence"**, with paper title, question reference,
  marks and full/partial/zero.
- If a paper was saved but has no verified mapping:
  **"Score saved. This paper is not mapped to objectives yet, so it is not
  mastery evidence."**
- If a question was mapped but the item's marks did not match:
  **"One question's marks did not match the verified map, so it was not counted."**
  Do not silently drop it; the student should see why the count is lower.
- Never say "examiner-verified". Say "AI-marked against the mark scheme; mapping
  verified" only where the data supports each clause.

---

## 5. Marker changes

### 5.1 Add a structured question reference

The current `CorrectedPaper` item has `question` (free text), `original_answer`,
`correct_answer`, `marks_earned`, `total_marks`, `feedback`, `grade`, `comment`,
`mark_points`, `watermark` and `audit_ref`. It has no question number.

Add:

```ts
interface CorrectedPaper {
  // ...existing fields...
  /** Printed paper reference, copied from the canonical map; null if unknown. */
  question_ref: string | null;
}
```

The model prompt gains one instruction and a per-paper list:

```text
- question_ref: the paper's printed question reference, copied exactly from the
  "Question map" list below. Use null if you cannot identify the question. Never
  invent a reference and never use the item's position in the array as one.

## Question map for this paper
- 1 [2 marks]
- 2(a)(i) [3 marks]
- 2(a)(ii) [2 marks]
```

The list contains only `question_ref` and `marks_available`, not objective names
or answer keys. It is drawn from `paper_questions` for the resolved paper,
including `candidate` rows (so the marker can label an answer before the mapping
is verified) but the save still requires `verified`.

The server normalises the returned string with `paper_question_key` and stores
the printed `question_ref` in `corrected_papers`. If the marker returns a
reference not in the list, the save will not find a mapping; that is a visible
`unmapped` count, not a guessed objective.

### 5.2 Canonical paper context

Replace every client-supplied paper field in the prompt with the canonical row:

- title, session, year, paper number: from `past_papers`;
- mark scheme: from `past_papers.mark_scheme_url`, downloaded from the private
  bucket;
- subject/level: from the paper's topic, not `subjectLevelId`;
- `paper_ref` stored: the canonical snapshot, not the browser object.

`loadMarkScheme()` currently accepts `paperRef.markSchemeUrl` from the client.
That parameter must be removed or ignored. The function should take the resolved
paper id (or the canonical row) and read only the database path. This closes
both the wrong-paper path and the arbitrary-object path inside the private
bucket.

### 5.3 Persist the new fields

```ts
await admin.from("ai_correction").insert({
  user_id: user.id,
  subject_level_id: canonicalSubjectLevelId, // derived from the paper
  paper_id: canonicalPaper?.id ?? null,
  paper_text: typedText.slice(0, 20_000) || null,
  corrected_papers: corrected,
  overall_grade: overallGrade,
  total_possible: totalPossible,
  total_earned: totalEarned,
  audit_ref: auditRef,
  model: modelName,
  source,
  grounding: english ? "band_rubric" : (markScheme ? "mark_scheme" : "model_memory"),
  paper_ref: canonicalPaper ?? null,
  answer_files: acceptedFiles.length
    ? acceptedFiles.map((f) => ({ bucket: f.bucket, path: f.path, name: f.name ?? null }))
    : null,
});
```

For a paper-scoped marking, treat an insert error as fatal. For a generic
marking, the existing non-fatal behaviour can stay, but it can never produce
mastery evidence.

### 5.4 Existing corrections

- 19 of the 25 paper refs resolve; backfill `paper_id` only for those.
- The 6 unresolved refs stay `paper_id = null`.
- The 81 no-paper refs stay `paper_id = null`.
- All 106 rows have `grounding = null` and no structured question refs. They are
  legacy AI corrections; none is eligible for paper mastery.
- Do **not** parse the 24 items that begin with a number. A leading digit is not
  a structured question reference and could map a subpart to the wrong marks.

---

## 6. Schema and RPC sketches

### 6.1 `ai_correction`

```sql
alter table public.ai_correction
  add column if not exists paper_id uuid
    references public.past_papers(id) on delete set null,
  add column if not exists grounding text;

alter table public.ai_correction
  add constraint ai_correction_grounding_check check (
    grounding is null
    or grounding in ('mark_scheme', 'band_rubric', 'model_memory')
  );

create unique index if not exists ai_correction_audit_ref_key
  on public.ai_correction (audit_ref);

create index if not exists ai_correction_user_paper_idx
  on public.ai_correction (user_id, paper_id, created_at desc)
  where paper_id is not null;

-- Backfill only the refs that resolve. No mastery is produced by this update.
update public.ai_correction c
   set paper_id = p.id
  from public.past_papers p
 where c.paper_id is null
   and c.paper_ref->>'id' = p.id::text;
```

The unique index permits the one existing null because PostgreSQL treats nulls
as distinct. New rows must set `audit_ref`.

### 6.2 `past_paper_attempts`

```sql
alter table public.past_paper_attempts
  add column if not exists audit_ref uuid,
  add column if not exists source_correction_id uuid
    references public.ai_correction(id) on delete set null,
  add column if not exists verified_at timestamptz,
  add column if not exists verification_status text not null default 'verified',
  add column if not exists mapping_summary jsonb not null default '{}'::jsonb;

alter table public.past_paper_attempts
  add constraint past_paper_attempts_verification_check check (
    verification_status in ('verified')
  );

create unique index if not exists past_paper_attempts_user_audit_key
  on public.past_paper_attempts (user_id, audit_ref);

create index if not exists past_paper_attempts_correction_idx
  on public.past_paper_attempts (source_correction_id)
  where source_correction_id is not null;
```

`audit_ref` is nullable only because the table already exists and the design
does not assume a zero-row table at apply time. The measured live count is 0, so
the migration is trivial; the RPC always sets it. `verification_status` is
`verified` for rows this design writes; there is no "rejected attempt" row,
because a rejected save writes nothing and awards nothing.

### 6.3 Save RPC

Name it **`record_verified_paper_attempt`**, not an overload of
`record_paper_attempt`. The old ten-argument function must be removed, not left
callable: it is a score-forging path even if the new UI ignores it. A new name
also makes the rollout observable in function logs.

```sql
create or replace function public.record_verified_paper_attempt(
  p_audit_ref uuid,
  p_duration_seconds integer default null,
  p_time_limit_seconds integer default null
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  _uid uuid := auth.uid();
  _c public.ai_correction%rowtype;
  _paper public.past_papers%rowtype;
  _paper_title text;
  _attempt public.past_paper_attempts%rowtype;
  _attempt_id uuid;
  _item jsonb;
  _pq public.paper_questions%rowtype;
  _key text;
  _seen_keys text[] := '{}';
  _score integer := 0;
  _total integer := 0;
  _mapped integer := 0;
  _unmapped integer := 0;
  _rejected integer := 0;
  _skipped integer := 0;
  _full integer := 0;
  _partial integer := 0;
  _zero integer := 0;
  _earned integer;
  _possible integer;
  _outcome text;
  _first boolean;
  _xp integer := 0;
  _streak integer := 0;
  _percentage integer;
  _mapping jsonb;
begin
  if _uid is null then
    raise exception 'Not authenticated' using errcode = '28000';
  end if;
  if p_audit_ref is null then
    raise exception 'Missing marking reference' using errcode = '22023';
  end if;
  if p_duration_seconds is not null
     and (p_duration_seconds < 0 or p_duration_seconds > 86400) then
    raise exception 'Invalid duration' using errcode = '22023';
  end if;
  if p_time_limit_seconds is not null
     and (p_time_limit_seconds < 0 or p_time_limit_seconds > 86400) then
    raise exception 'Invalid time limit' using errcode = '22023';
  end if;

  -- Idempotent retry: return the existing attempt, never a second XP payment.
  select * into _attempt
    from public.past_paper_attempts
   where user_id = _uid and audit_ref = p_audit_ref;
  if found then
    return jsonb_build_object(
      'attempt_id', _attempt.id,
      'percentage', _attempt.percentage,
      'xp_earned', _attempt.xp_earned,
      'streak', coalesce((select current_streak from public.streaks where user_id = _uid), 0),
      'mapping', _attempt.mapping_summary,
      'idempotent', true
    );
  end if;

  select * into _c
    from public.ai_correction
   where audit_ref = p_audit_ref and user_id = _uid;
  if not found then
    -- Same message for missing and foreign refs: do not reveal another account's ref.
    raise exception 'Marking not found' using errcode = 'P0002';
  end if;
  if _c.paper_id is null then
    raise exception 'Marking is not linked to a past paper' using errcode = '22023';
  end if;
  -- `null not in (...)` is null, and `if null then` does not raise. The
  -- explicit null test is what makes an old or malformed row fail closed.
  if _c.grounding is null
     or _c.grounding not in ('mark_scheme', 'band_rubric') then
    raise exception 'Marking was not grounded in a mark scheme or rubric' using errcode = '22023';
  end if;
  if _c.corrected_papers is null
     or jsonb_typeof(_c.corrected_papers) <> 'array' then
    raise exception 'Invalid correction payload' using errcode = '22023';
  end if;
  if jsonb_array_length(_c.corrected_papers) = 0
     or jsonb_array_length(_c.corrected_papers) > 200 then
    raise exception 'Invalid correction payload' using errcode = '22023';
  end if;

  select * into _paper from public.past_papers where id = _c.paper_id;
  if not found then
    raise exception 'Paper not found' using errcode = 'P0002';
  end if;
  _paper_title := coalesce(_paper.title, 'Past paper');
  if _c.grounding = 'mark_scheme'
     and coalesce(btrim(_paper.mark_scheme_url), '') = '' then
    raise exception 'Marking claims a mark scheme the paper does not have'
      using errcode = '22023';
  end if;
  if _c.grounding = 'band_rubric'
     and coalesce(_paper.subject_slug, '') not in (
       'english-first-language-cambridge',
       'english-as-a-second-language-oxford'
     ) then
    raise exception 'Band-rubric grounding is only valid for an English paper'
      using errcode = '22023';
  end if;

  -- Pass 1: shape, bounds, sums and duplicate keys. No mapping yet.
  for _item in select value from jsonb_array_elements(_c.corrected_papers)
  loop
    if jsonb_typeof(_item) <> 'object'
       or (_item->>'marks_earned') !~ '^[0-9]+$'
       or (_item->>'total_marks') !~ '^[0-9]+$' then
      raise exception 'Invalid marks in correction item' using errcode = '22023';
    end if;
    if coalesce(_item->>'audit_ref', '') <> _c.audit_ref::text then
      raise exception 'Correction item audit reference does not match the marking'
        using errcode = '22023';
    end if;

    _earned := (_item->>'marks_earned')::integer;
    _possible := (_item->>'total_marks')::integer;
    if _possible < 0 or _possible > 100 or _earned < 0 or _earned > _possible then
      raise exception 'Marks outside the item total' using errcode = '22023';
    end if;

    if _possible = 0 then
      if _earned <> 0 then
        raise exception 'A zero-mark item cannot earn marks' using errcode = '22023';
      end if;
      _skipped := _skipped + 1;
      continue;
    end if;

    if coalesce(btrim(_item->>'question_ref'), '') <> '' then
      _key := public.paper_question_key(_item->>'question_ref');
      if _key is null then
        raise exception 'Invalid question reference' using errcode = '22023';
      end if;
      if _key = any(_seen_keys) then
        raise exception 'Duplicate question reference %', _item->>'question_ref'
          using errcode = '22023';
      end if;
      _seen_keys := array_append(_seen_keys, _key);
    end if;

    _score := _score + _earned;
    _total := _total + _possible;
  end loop;

  if _total <= 0 or _score > _total then
    raise exception 'Invalid paper totals' using errcode = '22023';
  end if;
  -- `<> null` is null, so plain inequality would let a correction with a null
  -- total through. `is distinct from` is the fail-closed comparison.
  if _score is distinct from _c.total_earned
     or _total is distinct from _c.total_possible then
    raise exception 'Stored marking totals do not match the correction items'
      using errcode = '22023';
  end if;

  _percentage := round(_score::numeric / _total * 100)::integer;

  insert into public.past_paper_attempts (
    user_id, paper_id, paper_title, session, year, paper_number,
    score, total_marks, percentage, duration_seconds, time_limit_seconds,
    corrected_papers, audit_ref, source_correction_id, verified_at,
    verification_status, mapping_summary
  ) values (
    _uid, _paper.id, _paper_title, _paper.session,
    _paper.year, _paper.paper_number, _score, _total, _percentage,
    p_duration_seconds, p_time_limit_seconds, _c.corrected_papers,
    p_audit_ref, _c.id, now(), 'verified', '{}'::jsonb
  )
  on conflict (user_id, audit_ref) do nothing
  returning id into _attempt_id;

  if _attempt_id is null then
    -- A concurrent retry won the insert; return its result, not a second one.
    select * into _attempt
      from public.past_paper_attempts
     where user_id = _uid and audit_ref = p_audit_ref;
    return jsonb_build_object(
      'attempt_id', _attempt.id,
      'percentage', _attempt.percentage,
      'xp_earned', _attempt.xp_earned,
      'streak', coalesce((select current_streak from public.streaks where user_id = _uid), 0),
      'mapping', _attempt.mapping_summary,
      'idempotent', true
    );
  end if;

  -- Pass 2: match verified mappings and write only answered, matched items.
  for _item in select value from jsonb_array_elements(_c.corrected_papers)
  loop
    _possible := (_item->>'total_marks')::integer;
    if _possible = 0 then
      continue; -- counted as skipped in pass 1
    end if;

    -- Blank first: a blank needs no mapping and must not be reported as an
    -- unmapped question.
    if coalesce(btrim(_item->>'original_answer'), '') = '' then
      _skipped := _skipped + 1;
      continue;
    end if;

    if coalesce(btrim(_item->>'question_ref'), '') = '' then
      _unmapped := _unmapped + 1;
      continue;
    end if;

    _key := public.paper_question_key(_item->>'question_ref');
    select * into _pq
      from public.paper_questions
     where paper_id = _paper.id and question_key = _key;

    if not found then
      _unmapped := _unmapped + 1;
      continue;
    end if;
    if _pq.mapping_status <> 'verified' then
      _rejected := _rejected + 1;
      continue;
    end if;
    if _pq.marks_available <> _possible then
      _rejected := _rejected + 1;
      continue;
    end if;

    _earned := (_item->>'marks_earned')::integer;
    _outcome := case
      when _earned = _possible then 'full'
      when _earned = 0 then 'zero'
      else 'partial'
    end;

    select not exists (
      select 1 from public.objective_evidence e
       where e.user_id = _uid and e.paper_question_id = _pq.id
    ) into _first;

    insert into public.objective_evidence (
      user_id, objective_id, question_id, paper_question_id,
      past_paper_attempt_id, quiz_attempt_id, source, selected_option,
      answered, is_correct, difficulty, first_attempt, delayed,
      days_since_due, legacy, paper_title, paper_question_ref,
      marks_earned, marks_available, outcome, occurred_at
    ) values (
      _uid, _pq.objective_id, null, _pq.id,
      _attempt_id, null, 'past_paper', null,
      true, _outcome = 'full', 'exam', _first, false,
      0, false, _paper_title, _pq.question_ref,
      _earned, _possible, _outcome, now()
    );

    _mapped := _mapped + 1;
    if _outcome = 'full' then _full := _full + 1;
    elsif _outcome = 'partial' then _partial := _partial + 1;
    else _zero := _zero + 1;
    end if;
  end loop;

  _mapping := jsonb_build_object(
    'mapped', _mapped,
    'unmapped', _unmapped,
    'rejected', _rejected,
    'skipped', _skipped,
    'full', _full,
    'partial', _partial,
    'zero', _zero
  );

  update public.past_paper_attempts
     set mapping_summary = _mapping
   where id = _attempt_id;

  if public.award_xp(_uid, 'paper', _attempt_id::text, 20, 150) then
    perform public.touch_streak(_uid);
  end if;

  select points into _xp
    from public.xp_events
   where user_id = _uid and tool = 'paper' and ref = _attempt_id::text;

  update public.past_paper_attempts
     set xp_earned = coalesce(_xp, 0)
   where id = _attempt_id;

  select current_streak into _streak
    from public.streaks
   where user_id = _uid;

  return jsonb_build_object(
    'attempt_id', _attempt_id,
    'percentage', _percentage,
    'xp_earned', coalesce(_xp, 0),
    'streak', coalesce(_streak, 0),
    'mapping', _mapping,
    'exam_confirmed', (_full > 0 and _zero = 0),
    'idempotent', false
  );
end;
$$;

revoke all on function public.record_verified_paper_attempt(uuid, integer, integer)
  from public, anon;
grant execute on function public.record_verified_paper_attempt(uuid, integer, integer)
  to authenticated;
```

Notes on the sketch:

- `award_xp` and `touch_streak` are existing single award paths. The attempt id
  is the XP reference, so the same attempt cannot pay twice.
- A paper with no verified mappings still inserts an attempt, returns a verified
  score and pays XP. `mapping.mapped = 0`; no evidence row. The UI must say so.
- `exam_confirmed` in the return is **attempt-level** and only a convenience for
  the results screen. The objective-level field is computed by
  `my_objective_mastery()`.
- A blank item (`original_answer` empty) is skipped, not stored as a wrong
  answer. The paper score still includes its zero.
- `rejected` counts an existing mapping that is not verified or whose marks do
  not match. `unmapped` counts no reference or no row at all. They are separate
  so the UI can explain the difference.
- The `objective_evidence` insert is constrained by the unique
  `(past_paper_attempt_id, paper_question_id)` index, so a retry cannot duplicate
  evidence even if a future code path forgets the idempotency check.

### 6.3.1 Retire the old RPC

```sql
revoke all on function public.record_paper_attempt(
  uuid, text, integer, integer, text, integer, text, integer, integer, jsonb
) from public, anon, authenticated;

-- Drop after the new client is deployed and the old call has drained.
-- The old function trusts the browser's score and must not remain callable.
drop function if exists public.record_paper_attempt(
  uuid, text, integer, integer, text, integer, text, integer, integer, jsonb
);
```

Do not leave the old function as a compatibility wrapper. A wrapper cannot make
the browser's score verifiable, and keeping it would keep the forgery path open.

### 6.4 Grants and RLS summary

| Object | Student | Admin | Service role |
| --- | --- | --- | --- |
| `ai_correction` | SELECT own | SELECT all (`is_admin`) | ALL |
| `paper_questions` | none | ALL (`is_admin`) | ALL |
| `past_paper_attempts` | SELECT own | SELECT all | ALL |
| `objective_evidence` | SELECT own | SELECT all | ALL |
| `record_verified_paper_attempt` | EXECUTE | EXECUTE | EXECUTE |
| `record_paper_attempt` | **revoked/dropped** | — | — |

`paper_questions` has no student SELECT, so the board question text is not
exposed by this table. `my_objective_evidence` exposes only the paper title,
printed reference and marks, not the question text or answer key.

While touching `past_paper_attempts` and `ai_correction`, change their admin
SELECT branches to `public.is_admin(auth.uid())` as well. Their current
`has_role(...,'admin')` branches let an AAL1 admin read paper scores and
corrections; the evidence surfaces should follow the same role-plus-AAL2 rule as
every other admin policy.

---

## 7. Rollout and rollback

### 7.1 Order

1. **Read-only preflight.** Confirm 0 `past_paper_attempts`, 105 distinct
   non-null `audit_ref`s, and no duplicate `(user_id, audit_ref)`. All three hold
   at the time of writing.
2. **Schema.** Create `paper_question_key`, `paper_questions` and its admin RLS.
   Add `ai_correction.paper_id` / `grounding` and the unique audit index. Add the
   `past_paper_attempts` columns. If `objective_evidence` does not exist, create
   it with the amended shape from §4; if the mastery design is being applied
   separately, apply that table and this delta in the same migration.
3. **Backfill only the resolving paper refs.** 19 rows get `paper_id`; 6 unknown
   and 81 no-paper rows stay null. Do not create evidence.
4. **Lock the correction write path.** Drop the student INSERT policy and revoke
   browser writes. This is safe because `persistCorrection()` is unused; verify
   with a live student probe before relying on it.
5. **Deploy the edge function.** Canonical paper resolution, scheme load from the
   row, derived subject level, `question_ref`, `grounding`, `paper_id`, fatal
   persistence for paper-scoped markings.
6. **Deploy the new RPC.** Revoke the old one immediately; drop it after the
   client no longer calls it. The new client calls
   `record_verified_paper_attempt` with `audit_ref` and timings only.
7. **Map the pilot papers.** Start with the 10 papers already named by an
   `ai_correction.paper_ref`. Add candidates, verify after reading the paper and
   mark scheme. Until at least one mapping is verified, the feature has no
   evidence to show.
8. **Ship the read fields and UI.** Add the paper columns to
   `my_objective_mastery` and the union to `my_objective_evidence`; add
   `EXAM_EVIDENCE_META` and the drawer. No state or confidence rule changes.
9. **Regenerate the snapshot.** `"$BUN" .freebuff/golden-dump.cjs`, then
   `node .freebuff/smoke-base.cjs`; add the new tables/functions to
   `.freebuff/probe-security-hardening.cjs` and run it.

### 7.2 Backfill and legacy

- `past_paper_attempts` is empty; there is no historical score to migrate.
- 155 existing marked items have no structured question reference; they remain
  legacy AI corrections and never produce evidence.
- 6 existing `paper_ref`s are unresolved; they stay null.
- 1 correction has a null `audit_ref`; it cannot be saved through the new RPC.
- Do not infer a question number from `question` text. If a legacy correction is
  reopened, show it as a score, not as mastery.

### 7.3 Rollback

- **Before any evidence exists:** drop `paper_questions`, the new
  `objective_evidence` columns/table, and the new `past_paper_attempts` columns;
  restore the old RPC only if the app is also rolled back. The old RPC is still
  a forgery path, so prefer disabling paper saves over restoring it.
- **After evidence exists:** do not delete evidence to roll back. Disable the new
  RPC and hide the paper badge/drawer; keep the tables and the lockdown on
  `ai_correction`. The old `record_paper_attempt` must not be restored.
- Wrong mappings are retired, not deleted. Evidence rows keep their objective
  and mark snapshot.

---

## 8. Verification plan

### 8.1 SQL invariants

1. Every `objective_evidence` paper row has `question_id is null`,
   `paper_question_id` and `past_paper_attempt_id` non-null, a full mark bundle,
   `source = 'past_paper'`, `answered = true`, `is_correct = (outcome = 'full')`,
   `delayed = false`, `days_since_due = 0` and `legacy = false`.
2. Every paper evidence row's `objective_id` equals the objective on its
   `paper_questions` row at write time; a retired mapping may differ only if the
   mapping was changed before evidence, which the freeze trigger forbids.
3. No paper evidence row exists for a question whose mapping is not `verified`
   at the time of the attempt. If a mapping is later retired, the row stays.
4. Every `past_paper_attempts` row has a non-null `audit_ref`, a
   `source_correction_id`, `verification_status = 'verified'`, and
   `score`/`total_marks` equal to the sum of its correction items.
5. `(user_id, audit_ref)` is unique in `past_paper_attempts`;
   `(past_paper_attempt_id, paper_question_id)` is unique in
   `objective_evidence`.
6. `paper_questions` has no duplicate `(paper_id, question_key)`; every
   `verified` row has an objective, `verified_by` and `verified_at`; every
   non-null objective belongs to the paper's subject-level.
7. No student INSERT/UPDATE/DELETE policy or grant exists on
   `ai_correction`, `paper_questions`, `past_paper_attempts` or
   `objective_evidence`.
8. `ai_correction.paper_id` is null or resolves; `grounding` is one of the three
   values; no new row has a null `audit_ref`.

### 8.2 Live probe cases

Use a throwaway student and a throwaway admin, then delete only those accounts'
rows. Do not use a real student's correction.

| # | Case | Expected |
| --- | --- | --- |
| 1 | Student POSTs directly to `/rest/v1/ai_correction` with their own `user_id` | 401/403; no row |
| 2 | Student POSTs directly to `/rest/v1/past_paper_attempts` | 401/403; no row |
| 3 | Student POSTs to `/rest/v1/objective_evidence` | 401/403; no row |
| 4 | Student POSTs to `/rest/v1/paper_questions` | 401/403; no row |
| 5 | Student calls old `record_paper_attempt` with a perfect score | 404/revoked; no attempt, no XP |
| 6 | Student calls new RPC with their own `audit_ref` | attempt saved; server score |
| 7 | Same call again | same `attempt_id`, no second XP/evidence |
| 8 | Student calls with another user's `audit_ref` | "Marking not found"; no attempt |
| 9 | Correction has `paper_id = null` | 422; no attempt |
| 10 | Correction has `grounding = 'model_memory'` or null | 422; no attempt |
| 11 | Correction totals do not equal item sums | 422; no attempt |
| 12 | Item `marks_earned > total_marks` or negative | 422; no attempt |
| 13 | Duplicate `question_ref` in the payload | 422; no attempt |
| 14 | Item has no `question_ref` | attempt saved; `unmapped`; no evidence |
| 15 | Question maps to `candidate` | attempt saved; `rejected`; no evidence |
| 16 | Mapping marks differ from item total | attempt saved; `rejected`; no evidence |
| 17 | Verified mapping, full marks | evidence `outcome='full'`, `exam_confirmed` true |
| 18 | Verified mapping, partial marks | evidence `outcome='partial'`, `is_correct=false`, not confirmed |
| 19 | Verified mapping, zero | evidence `outcome='zero'`, no confirmation |
| 20 | Unanswered item | no evidence; `skipped`; score still zero for it |
| 21 | Student reads another account's evidence | no rows |
| 22 | Anonymous calls new RPC/read | 401 |
| 23 | Admin changes a mapping after evidence | trigger refuses |
| 24 | Verified mapping to an objective in another subject-level | trigger refuses at write |
| 25 | `paper_question_key` vectors | `1→1`, `2(a)(i)→2-a-i`, `Question 2(a)(i)→2-a-i`, `Q3 b→3-b`, `4.2→4-2`, `21→21`; bare `Q` is rejected |
| 26 | `grounding='band_rubric'` on a non-English paper | 422; no attempt |
| 27 | `grounding='mark_scheme'` with an empty `mark_scheme_url` | 422; no attempt |
| 28 | One item's `audit_ref` differs from the correction row | 422; no attempt |

Also re-run the existing security probe and confirm `ai_correction` no longer
appears with a browser INSERT policy. The current `paper_questions` admin policy
must ask `is_admin`, not bare `has_role`, so an AAL1 admin cannot edit the
mapping.

### 8.3 Read and UI checks

- `my_objective_mastery()` returns the same `checks`, `state` and `confidence`
  as before for a student with no paper evidence; only the new paper columns are
  zero/false.
- A student with paper evidence sees `exam_confirmed` independently of the bank
  state. A `working` objective can be exam-confirmed on one question and still
  be `working`; the UI must not call that mastered.
- The evidence drawer shows paper title, reference, marks and outcome, and never
  shows `correct_option` or board question text.
- A paper with no verified map shows the "score saved, not mastery evidence"
  copy, not an empty or broken drawer.
- A partial item is visible as partial; it is not rounded to correct.
- A mapping rejected for marks mismatch is explained, not silently omitted.

### 8.4 Performance

- The per-item match uses the unique `(paper_id, question_key)` index; a paper
  with 200 items is a small loop.
- `my_objective_mastery` should read `idx_objective_evidence_user_objective_time`
  and the new `(user_id, paper_question_id, occurred_at desc)` index for the
  latest-per-paper-question window. Measure with `EXPLAIN (ANALYZE, BUFFERS)` on
  a fixture student; do not add paper evidence to the bank confidence CTE.
- No claim of a speedup is made until measured.

---

## 9. Open decisions and limitations

1. **AI marking accuracy.** The verifier proves the mark is the marker's saved
   output, not that it is right. A second marker, a human review queue, or an
   appeal that can change evidence is a separate feature. If one is added, it
   must write a new evidence row, not mutate the old one.
2. **One objective per question.** A question that genuinely tests two
   objectives is either split into parts or left unmapped. A many-to-many map
   would need a mark split, which this design does not invent.
3. **`exam_confirmed` threshold.** "At least one latest-full question and no
   latest-zero question" is a starting, deliberately weak badge. It is not an
   exam-readiness claim. A future rule could require two full questions, a
   minimum mark value, or a second paper.
4. **English.** `band_rubric` is eligible without a mark-scheme PDF because the
   English marker uses the code's band descriptors. If the product wants more
   assurance for English, it needs a reviewed rubric version, not a fake mark
   scheme.
5. **Papers without a mark scheme.** Non-English papers with no readable scheme
   are `model_memory` and cannot produce mastery evidence. This is intentional.
6. **Mapping coverage.** 1,047 papers have both files; mapping all of them is a
   content project. The feature must ship useful with 10 pilot papers and grow.
7. **Mark disputes.** A dispute can change what the student sees; it does not
   automatically rewrite objective evidence. A re-mark would need a new verified
   attempt or an explicit evidence correction design.
8. **Content versioning.** Past papers are static, but a mark scheme can be
   replaced. The mapping is frozen after use; a replacement scheme should be a
   new mapping version, not a silent file swap.
9. **Self-reported timing.** `duration_seconds` and `time_limit_seconds` remain
   client-supplied and are stored for display only. They are not evidence of
   timed conditions.
10. **Does paper evidence ever move `state`?** Not in this design. If it should,
    the denominator problem must be solved first; do not simply count paper
    questions into `checks`.

---

## 10. Acceptance criteria

- [ ] A student cannot insert, update or delete `ai_correction`,
      `paper_questions`, `past_paper_attempts` or `objective_evidence` directly.
- [ ] The old `record_paper_attempt` accepts no browser score because it is
      revoked and dropped, not wrapped.
- [ ] `record_verified_paper_attempt` takes only `audit_ref` and timing, and
      returns the server-computed score.
- [ ] A correction with no paper, no grounding, invalid totals, a duplicate
      reference, or another user's `audit_ref` produces no attempt and no XP.
- [ ] A correction with a verified mapping produces exactly one evidence row per
      paper question, with the mapping's objective and marks.
- [ ] Partial marks are recorded as partial, not as correct.
- [ ] A mapping that is not `verified` produces no evidence.
- [ ] A paper with no mappings still saves its verified score and XP, and the UI
      says it is not mastery evidence.
- [ ] `checks`, `state`, `confidence`, `topic_objective_mastery` and
      `my_next_objective` are unchanged by paper evidence.
- [ ] `exam_confirmed` is separate from state and confidence and is never
      rendered as "exam-ready".
- [ ] The marker stores a canonical `paper_id` and a structured `question_ref`;
      it never uses a client mark-scheme path or client paper metadata.
- [ ] `paper_question_key` normalisation is tested in SQL and matches the
      frontend's display logic.
- [ ] The SQL invariants and live probes pass; `base.sql` is regenerated and
      smoke-tested; the security probe includes the new tables and functions.

---

## 11. Non-goals

- No second mastery model and no new percentage or grade prediction.
- No automatic verification of AI-assisted mappings.
- No backfill of legacy `ai_correction` rows into mastery evidence.
- No change to the 1/3/7/16/35 review ladder.
- No change to XP, streaks or the existing quiz/practice scoring.
- No student access to board question text, mark schemes or answer keys.
- No schema or data change in this document. The DDL and RPC are design drafts;
  they are not applied to the live database.
