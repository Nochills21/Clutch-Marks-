-- Four of the anon-executable definer functions are trigger bodies, not callable
-- APIs: snapshot_content_revision, write_admin_audit_log,
-- protect_profile_identity_fields and enforce_user_roles_writer all return
-- `trigger` and read TG_OP / TG_TABLE_NAME. Postgres does not check EXECUTE when
-- a trigger fires, so the PUBLIC grant bought nothing but callable surface —
-- and `revoke ... on function` is the only way to take it back, since Postgres
-- re-grants EXECUTE to PUBLIC for every newly created function.
--
-- Deliberately NOT revoked: has_role / is_admin / is_linked_parent / i_am_parent.
-- RLS policies call them as the querying role, so revoking EXECUTE from anon
-- would turn a public read into "permission denied for function" instead of
-- returning false. Their exposure is an oracle that answers whether a given uid
-- holds a role, not a way in.

begin;

revoke all on function public.snapshot_content_revision() from public, anon, authenticated;
revoke all on function public.write_admin_audit_log() from public, anon, authenticated;
revoke all on function public.protect_profile_identity_fields() from public, anon, authenticated;
revoke all on function public.enforce_user_roles_writer() from public, anon, authenticated;

commit;
