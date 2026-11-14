-- 20261114120000_past_paper_scheme_state.sql
--
-- A paper with no stored mark scheme was indistinguishable, in the interface,
-- from one that has a scheme. Every card and every paper page said "Submit your
-- solved script — marked against this paper's mark scheme", while 588 of the
-- archive's 1,636 rows carry `mark_scheme_url = null`; the marker answered
-- `mark_scheme.status = "missing"` only after the student had uploaded a script
-- and waited for a reply.
--
-- The browser cannot decide this from `mark_scheme_url`: that column is granted
-- to `authenticated` but not to `anon`, and the archive is readable with no
-- account at all. It also should not be readable just to answer a yes/no
-- question about a board file path.
--
-- So the yes/no question gets its own column, computed by the table itself so it
-- cannot disagree with the path it describes:
--
--   has_mark_scheme  generated always as (mark_scheme_url is not null) stored
--
-- A generated column cannot be written by a client, so this leaks nothing and
-- cannot drift. It is granted to `anon` as well, because a visitor browsing the
-- free archive is exactly who needs to know that a paper will be marked without
-- a scheme.
--
-- Measured when this was written: 1,048 rows true, 588 false. The 588 are not a
-- gap the interface can close — their board sources are catalogue and landing
-- pages (Pearson, Cambridge, OxfordAQA) that publish the scheme behind a portal,
-- not a file we can store — and the marker's `ungrounded` path is honest about
-- it. This column only makes that state visible before the upload instead of
-- after the result.

begin;

alter table public.past_papers
  add column if not exists has_mark_scheme boolean
  generated always as (mark_scheme_url is not null) stored;

grant select (has_mark_scheme) on public.past_papers to anon, authenticated;

commit;
