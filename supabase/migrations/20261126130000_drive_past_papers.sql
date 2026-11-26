-- Google Drive question papers (2026-11-26).
--
-- One Drive file per paper, so each archive row has its own exact URL. The
-- column stores the file id only, never a URL: a pasted `https://…` is refused
-- by the check below and by `drivePaperUrl()` in
-- `frontend/src/lib/pastPaperFiles.ts`, which builds
-- `https://drive.google.com/file/d/<id>/view`.
--
-- The archive is readable signed-out and a shared Drive file opens the same way,
-- so the column is granted to `anon` as well.
--
-- A Drive link works only while the file stays shared "anyone with the link".
-- Sharing the parent folder is enough: Drive grants it to the children, and
-- revoking it breaks every paper beneath it at once.
alter table public.past_papers
  add column if not exists drive_file_id text;

alter table public.past_papers
  add constraint past_papers_drive_file_id_shape
  check (drive_file_id is null or drive_file_id ~ '^[A-Za-z0-9_-]{10,}$');

comment on column public.past_papers.drive_file_id is
  'Google Drive file id for this exact paper (not a URL). Public: the archive is readable signed-out.';

grant select (drive_file_id) on public.past_papers to anon, authenticated;
