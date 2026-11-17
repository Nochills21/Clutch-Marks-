-- 20261117120000_subject_level_board.sql
--
-- A subject row is not a board. The live estate already proves it: `biology`
-- and `chemistry` carry Cambridge IGCSE topics beside Edexcel A-level topics,
-- and `mathematics`/`physics` were labelled "Edexcel" in the picker while every
-- one of their statements cites CAIE (0580/9709, 0625/9702). The interface had
-- one label per `subjects` row, so eight cells advertised the wrong board.
--
-- The board belongs to the cell a student actually chooses: subject + level.
-- `subject_levels` is that cell, so the column goes here.
--
--   board  'cambridge' | 'edexcel' | 'oxfordaqa' | null
--
-- It is nullable on purpose. There are 529 scripts under `.freebuff/` that
-- insert subject_levels rows, and a NOT NULL column would turn every one of
-- them into a runtime failure the next time it runs. A null is not silently
-- acceptable: `.freebuff/probe-board-matrix.cjs` refuses a cell whose board is
-- null, so a future qualification cannot ship unlabelled by accident.
--
-- Backfill source is the row's own syllabus statements, which already record
-- the board and the specification code — not a hand-kept map that can drift.
-- The two English qualifications have no statements, so their subject name is
-- the source; they are the only exceptions and they are named explicitly.

begin;

alter table public.subject_levels
  add column if not exists board text;

comment on column public.subject_levels.board is
  'Exam board for this subject+level cell: cambridge | edexcel | oxfordaqa. Nullable for old seeders; the board-matrix probe refuses a null cell.';

update public.subject_levels sl
set board = case b.board
    when 'CAIE' then 'cambridge'
    when 'Edexcel' then 'edexcel'
    when 'OxfordAQA' then 'oxfordaqa'
  end
from (
  select subject_level_id, min(board) as board
  from public.syllabus_statements
  where subject_level_id is not null
    and board in ('CAIE', 'Edexcel', 'OxfordAQA')
  group by subject_level_id
) b
where b.subject_level_id = sl.id
  and sl.board is null;

update public.subject_levels sl
set board = case s.slug
    when 'english-first-language-cambridge' then 'cambridge'
    when 'english-as-a-second-language-oxford' then 'oxfordaqa'
  end
from public.subjects s
where s.id = sl.subject_id
  and sl.board is null
  and s.slug in ('english-first-language-cambridge', 'english-as-a-second-language-oxford');

do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conname = 'subject_levels_board_check'
      and conrelid = 'public.subject_levels'::regclass
  ) then
    alter table public.subject_levels
      add constraint subject_levels_board_check
      check (board is null or board in ('cambridge', 'edexcel', 'oxfordaqa'));
  end if;
end $$;

notify pgrst, 'reload schema';

commit;
