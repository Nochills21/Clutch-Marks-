-- Round 3 security hardening (2026-10-31).
--
-- H-7  anon AND authenticated held SELECT on public.questions.correct_option
--      (and on `explanation`, which states the answer). The table-level SELECT
--      grant made RLS irrelevant for the one column that must never reach a
--      browser: any visitor with the publishable key could read the answer key
--      for all 4,373 questions with one PostgREST request, which defeats
--      grade_quiz entirely. A column-level REVOKE cannot subtract from a
--      table-level GRANT in Postgres, so the table grant is dropped and the
--      safe columns are granted back explicitly.
--
-- H-7b The two admin screens that legitimately need the key read it through
--      is_admin()-gated definer functions instead of the table.
--
-- M-9  Twelve SECURITY DEFINER functions -- every one of them a trigger or
--      event-trigger body -- were executable by anon/authenticated. They cannot
--      be called through PostgREST (a RETURNS trigger function refuses a plain
--      CALL), but they are internal machinery and the default PUBLIC EXECUTE is
--      exactly how the notify_admins_of_sensitive_event class of bug returns.
--      get_profile_id is an unused uid-existence oracle and loses its browser
--      grant too.
--
-- L-4  storage.buckets 'lesson-resources' was public with 0 objects and no code
--      reference. A public bucket serves any object to anyone with the path and
--      bypasses the lesson sales gate, so it is private now.

begin;

-- ── H-7: the answer key stops being a readable column ──────────────────────
revoke select on public.questions from anon, authenticated;
revoke select (correct_option, explanation) on public.questions from anon, authenticated;

grant select (
  id, quiz_id, question_text, options, difficulty,
  objective_id, statement_id, sort_order, created_at
) on public.questions to authenticated;

-- ── H-7b: the admin read path, gated on role AND AAL2 ─────────────────────
create or replace function public.admin_quiz_questions(_quiz_id uuid)
returns setof public.questions
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select q.* from public.questions q
    where q.quiz_id = _quiz_id
    order by q.sort_order, q.created_at;
end;
$$;

create or replace function public.admin_question_bank(_limit integer default 5000)
returns setof public.questions
language plpgsql
stable
security definer
set search_path = public
as $$
begin
  if not public.is_admin(auth.uid()) then
    raise exception 'not authorized' using errcode = '42501';
  end if;
  return query
    select q.* from public.questions q
    order by q.created_at desc
    limit greatest(1, least(coalesce(_limit, 5000), 10000));
end;
$$;

revoke all on function public.admin_quiz_questions(uuid) from public, anon;
revoke all on function public.admin_question_bank(integer) from public, anon;
grant execute on function public.admin_quiz_questions(uuid) to authenticated, service_role;
grant execute on function public.admin_question_bank(integer) to authenticated, service_role;

-- ── M-9: internal definer functions stop being browser-callable ────────────
do $$
declare
  f regprocedure;
begin
  for f in
    select p.oid::regprocedure
    from pg_proc p
    join pg_namespace n on n.oid = p.pronamespace
    where n.nspname = 'public'
      and p.proname in (
        'handle_new_user',
        'log_student_activity',
        'notify_admins_error_feedback',
        'notify_admins_new_feedback',
        'notify_feedback_reply',
        'pdpl_notify_admins_of_request',
        'pdpl_snapshot_request_email',
        'send_welcome_email',
        'trg_practice_attempt_objective',
        'xp_on_flashcard_review',
        'xp_on_lesson_complete',
        'xp_on_material_complete',
        'rls_auto_enable'
      )
  loop
    execute format('revoke all on function %s from public, anon, authenticated', f);
  end loop;
end;
$$;

-- Unused uid → profile-id oracle; no client or function calls it.
revoke all on function public.get_profile_id(uuid) from public, anon, authenticated;
grant execute on function public.get_profile_id(uuid) to service_role;

-- ── L-4: a public bucket bypasses the lesson gate ──────────────────────────
update storage.buckets set public = false where id = 'lesson-resources';

commit;
