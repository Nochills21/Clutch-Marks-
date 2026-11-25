-- The board's own URL for one exact paper.
--
-- The archive could only open a qualification's landing page because no
-- per-paper URL was stored: `paper_url` is a private bucket path an admin
-- uploads, and it is not a public link. This column holds the board's own file
-- for that paper (Cambridge /Images/…pdf, Pearson /content/dam/…pdf), found and
-- verified by `.freebuff/harvest-official-paper-urls.cjs`. It stays null where
-- the board publishes no public per-paper file for that sitting — a null is the
-- truth, not a gap to fill with a mirror.
begin;

alter table public.past_papers
  add column if not exists official_paper_url text;

comment on column public.past_papers.official_paper_url is
  'Board''s own URL for this exact paper, verified to answer a PDF. Null when the board does not publish that sitting publicly (Cambridge exposes only the current sitting; OxfordAQA past papers need a teacher login).';

grant select (official_paper_url) on public.past_papers to anon;
grant select (official_paper_url) on public.past_papers to authenticated;

commit;
