-- Phase 4 / M3: review workflow, version snapshots and unpublish.
--
-- * Two new roles for content staff: content_editor and content_reviewer.
--   Publishing and unpublishing stay with admins.
-- * Status may only change through public.set_content_status(), which enforces
--   the allowed transitions and who may make them (a reviewer cannot approve
--   their own submission). A guard trigger rejects any other status change, so
--   a seeder or script can no longer insert content straight into 'published'.
-- * Every publish writes an immutable snapshot to public.content_versions.
--   public.restore_content_version() copies a snapshot back into the same row
--   (row ids never change, so student progress stays attached).
-- Requires M1, M2. Rollback: supabase/rollbacks/20261219100200_content_review_workflow.down.sql

alter type public.app_role add value if not exists 'content_editor';
alter type public.app_role add value if not exists 'content_reviewer';

begin;

create table if not exists public.content_versions (
  id uuid primary key default gen_random_uuid(),
  entity_type text not null,
  entity_id uuid not null,
  version integer not null,
  status public.content_status not null,
  snapshot jsonb not null,
  note text,
  created_by uuid,
  reviewed_by uuid,
  created_at timestamptz not null default now(),
  unique (entity_type, entity_id, version)
);
alter table public.content_versions enable row level security;
create policy "Content staff can read versions" on public.content_versions for select to authenticated
  using (public.is_content_staff(auth.uid()));
-- no insert/update/delete policies: rows are written only by the functions below.
revoke all on public.content_versions from anon;
grant select on public.content_versions to authenticated;

create or replace function public.lifecycle_tables() returns text[] language sql immutable as $$
  select array['topics','study_materials','lessons','syllabus_statements',
               'learning_objectives','flashcard_sets','quizzes']
$$;

create or replace function public.guard_content_status()
returns trigger language plpgsql set search_path = public as $$
begin
  if coalesce(current_setting('clutch.lifecycle', true), '') = 'on'
     or current_user in ('postgres', 'supabase_admin') then
    return new;
  end if;
  if tg_op = 'INSERT' then
    if new.status is distinct from 'draft' then
      raise exception 'New % rows must start as draft (got %). Use set_content_status() to move them on.', tg_table_name, new.status
        using errcode = 'check_violation';
    end if;
  elsif new.status is distinct from old.status then
    raise exception 'Change % status with set_content_status(), not a direct update.', tg_table_name
      using errcode = 'check_violation';
  end if;
  return new;
end $$;

do $$
declare t text;
begin
  foreach t in array public.lifecycle_tables() loop
    execute format('drop trigger if exists %I on public.%I', t || '_guard_status', t);
    execute format('create trigger %I before insert or update on public.%I for each row execute function public.guard_content_status()', t || '_guard_status', t);
  end loop;
end $$;

create or replace function public.set_content_status(
  _entity text, _id uuid, _to public.content_status, _note text default null)
returns public.content_status
language plpgsql security definer set search_path = public as $$
declare
  uid uuid := auth.uid();
  is_adm boolean := public.is_admin(uid);
  is_rev boolean := is_adm or public.has_role(uid, 'content_reviewer');
  is_ed  boolean := is_rev or public.has_role(uid, 'content_editor');
  cur public.content_status;
  submitter uuid;
  row_json jsonb;
  nextv integer;
  ok boolean := false;
begin
  if not (_entity = any (public.lifecycle_tables())) then
    raise exception 'Unknown content table %', _entity;
  end if;
  if not is_ed then raise exception 'Not allowed' using errcode = 'insufficient_privilege'; end if;

  execute format('select status, submitted_by from public.%I where id = $1 for update', _entity)
    into cur, submitter using _id;
  if cur is null then raise exception '% % not found', _entity, _id; end if;

  ok := case
    when _to = 'archived'                                   then is_adm
    when cur = 'draft'        and _to = 'under_review'      then is_ed
    when cur = 'under_review' and _to = 'draft'             then is_rev or submitter = uid
    when cur = 'under_review' and _to = 'approved'          then is_rev and (submitter is distinct from uid or is_adm)
    when cur = 'approved'     and _to = 'draft'             then is_rev
    when cur = 'approved'     and _to = 'published'         then is_adm
    when cur = 'published'    and _to = 'unpublished'       then is_adm
    when cur = 'unpublished'  and _to = 'published'         then is_adm
    when cur = 'unpublished'  and _to = 'draft'             then is_ed
    when cur = 'archived'     and _to = 'draft'             then is_adm
    else false end;
  if not ok then
    raise exception 'Transition % -> % not allowed for this user', cur, _to using errcode = 'insufficient_privilege';
  end if;

  perform set_config('clutch.lifecycle', 'on', true);
  execute format($f$
    update public.%I set status = $2,
      submitted_by = case when $2 = 'under_review' then $3 else submitted_by end,
      submitted_at = case when $2 = 'under_review' then now() else submitted_at end,
      reviewed_by  = case when $2 in ('approved') or ($2 = 'draft' and status = 'under_review') then $3 else reviewed_by end,
      reviewed_at  = case when $2 in ('approved') or ($2 = 'draft' and status = 'under_review') then now() else reviewed_at end,
      review_notes = coalesce($4, review_notes),
      published_at = case when $2 = 'published' then now() else published_at end,
      published_by = case when $2 = 'published' then $3 else published_by end
    where id = $1 returning to_jsonb(%I.*)$f$, _entity, _entity)
    into row_json using _id, _to, uid, _note;

  if _to = 'published' then
    select coalesce(max(version), 0) + 1 into nextv from public.content_versions
     where entity_type = _entity and entity_id = _id;
    insert into public.content_versions (entity_type, entity_id, version, status, snapshot, note, created_by, reviewed_by)
    values (_entity, _id, nextv, _to, row_json, _note, uid, (row_json ->> 'reviewed_by')::uuid);
  end if;
  perform set_config('clutch.lifecycle', 'off', true);
  return _to;
end $$;

create or replace function public.restore_content_version(_version_id uuid)
returns uuid language plpgsql security definer set search_path = public as $$
declare v public.content_versions; cols text;
begin
  if not public.is_admin(auth.uid()) then raise exception 'Not allowed' using errcode = 'insufficient_privilege'; end if;
  select * into v from public.content_versions where id = _version_id;
  if v.id is null then raise exception 'Version not found'; end if;
  -- copy every snapshot column back except identity, lifecycle and audit columns;
  -- the row returns to draft so the restored text is reviewed before republishing.
  select string_agg(format('%I = r.%I', c.column_name, c.column_name), ', ')
    into cols
    from information_schema.columns c
   where c.table_schema = 'public' and c.table_name = v.entity_type
     and c.column_name not in ('id','status','created_at','updated_at','submitted_by','submitted_at',
                               'reviewed_by','reviewed_at','review_notes','published_at','published_by')
     and v.snapshot ? c.column_name;
  perform set_config('clutch.lifecycle', 'on', true);
  execute format('update public.%I t set %s, status = %L from jsonb_populate_record(null::public.%I, $1) r where t.id = $2',
                 v.entity_type, cols, 'draft', v.entity_type)
    using v.snapshot, v.entity_id;
  perform set_config('clutch.lifecycle', 'off', true);
  return v.entity_id;
end $$;

revoke all on function public.set_content_status(text, uuid, public.content_status, text) from public, anon;
revoke all on function public.restore_content_version(uuid) from public, anon;
grant execute on function public.set_content_status(text, uuid, public.content_status, text) to authenticated;
grant execute on function public.restore_content_version(uuid) to authenticated;

commit;
