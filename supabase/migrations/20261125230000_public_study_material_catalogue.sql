-- The study-material catalogue is public (2026-11-25); the material itself is not.
--
-- /study/:subject/:level and its notes pages became indexable, so a signed-out
-- reader has to be able to open them. Two things stopped that, both measured in
-- a clean profile: the hub's query filters `paper_id is null` (a column `anon`
-- had no SELECT grant on), and the anon policy only allowed rows with
-- `file_url is null`, which is almost none of them — so the hub answered 401 and
-- the notes pages showed their empty state.
--
-- What a guest needs is the catalogue: title, type, page count, source range, the
-- topic it belongs to. Not the note body (`content` has no SELECT grant to
-- `anon`, and that stays true), and not the file: `serve-material` is what hands
-- out a PDF, and it checks a session and a plan before it streams a byte. The
-- storage path in `file_url` is useless without that function.
--
-- `Authenticated can view study materials` already allows every row, so this
-- does not widen what a signed-in student sees.
drop policy if exists "Anyone can view study materials" on public.study_materials;

create policy "Anyone can view the study-material catalogue"
  on public.study_materials
  for select
  to anon
  using (true);

-- The last column a guest query needs: the hub asks for paper-scoped rows only.
grant select (paper_id) on public.study_materials to anon;
