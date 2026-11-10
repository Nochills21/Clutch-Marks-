-- One dashboard request instead of two.
--
-- The student home asked for `my_xp_summary` and then, when encouragement was on,
-- `my_wins` — two round trips to paint one card. The summary already reads the
-- student's prefs, so it can answer that itself: the wins ride along when
-- encouragement is enabled, and are null when it is not, which also skips the
-- heavier aggregates for a student who turned the feature off.
--
-- The original body is kept rather than copied: it is renamed to
-- `my_xp_summary_base` and the public name becomes a thin wrapper, so there is
-- still exactly one implementation of the summary. Every key the old function
-- returned is still there, plus `wins`.
do $$
begin
  if to_regprocedure('public.my_xp_summary_base()') is null then
    alter function public.my_xp_summary() rename to my_xp_summary_base;
  end if;
end;
$$;

create or replace function public.my_xp_summary()
returns jsonb
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_summary jsonb;
begin
  v_summary := public.my_xp_summary_base();

  -- `wins` is decoration, not data the page depends on, so it is only computed
  -- for a student who asked to see encouragement lines.
  if coalesce((v_summary ->> 'encouragement_enabled')::boolean, true) then
    v_summary := v_summary || jsonb_build_object('wins', public.my_wins(7));
  else
    v_summary := v_summary || jsonb_build_object('wins', null);
  end if;

  return v_summary;
end;
$function$;

-- The base is an implementation detail now. A caller must not be able to reach a
-- summary that silently lacks the key the dashboard reads.
revoke all on function public.my_xp_summary_base() from public;
revoke all on function public.my_xp_summary_base() from anon, authenticated;
revoke all on function public.my_xp_summary() from public;
revoke all on function public.my_xp_summary() from anon;
grant execute on function public.my_xp_summary() to authenticated;
grant execute on function public.my_xp_summary() to service_role;
