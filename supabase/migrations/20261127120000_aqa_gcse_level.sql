-- AQA GCSE is its own level: the archive's other codes are IGCSE/OL/AS/A2 and
-- a UK GCSE paper is none of them. This statement must commit on its own
-- before a row may carry the value.
alter type public.subject_level add value if not exists 'GCSE';
-- `board` is constrained to the boards the archive carried when the column was
-- added; UK AQA is a fourth. Widening the check is required before a row may
-- name it, and the values stay a whitelist rather than free text.
alter table public.subject_levels drop constraint subject_levels_board_check;
alter table public.subject_levels add constraint subject_levels_board_check
  check (board is null or board = any (array['cambridge', 'edexcel', 'oxfordaqa', 'aqa']));
