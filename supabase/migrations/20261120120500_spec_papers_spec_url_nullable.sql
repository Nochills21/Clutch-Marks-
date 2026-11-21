-- 20261120120500_spec_papers_spec_url_nullable.sql
--
-- `spec_papers.spec_url not null` was wrong for the first pass and would have
-- forced a bad choice: a paper row either carries a URL somebody copied from
-- memory, or it cannot be written at all. Ten cells have no extracted
-- specification in the repo, so the honest state for their rows is "paper known,
-- source not yet read".
--
-- Making the column nullable lets the seeder write the paper inventory first and
-- the extractor fill the source when it actually opens the board's PDF. The map
-- probe reports how many papers still have no source, so a null is visible work
-- rather than a silent gap.

begin;

alter table public.spec_papers
  alter column spec_url drop not null;

commit;
