-- Hosted question papers (2026-11-26).
--
-- The archive is readable signed-out, and `paper_url` is a private bucket path
-- that is deliberately not granted to `anon`. A staged question paper is public
-- reading, so it gets its own column and its own grant.
--
-- The value is a flat filename under the site's own `/papers/` folder, written
-- by `scripts/stage-past-papers.ts` as `<row id>-<content hash>.pdf`. It is
-- never a third-party URL: `hostedPaperUrl()` in `frontend/src/lib/pastPaperFiles.ts`
-- refuses anything that is not a plain `papers/<file>.pdf`.
--
-- Content-hashed names are what make the one-year immutable cache header
-- (`vercel.json` and `cloudflare/_worker.js`) safe: replacing a file changes
-- its name, so a stale copy is never served under a live URL.
alter table public.past_papers
  add column if not exists hosted_paper_key text;

comment on column public.past_papers.hosted_paper_key is
  'Flat file under the site''s /papers/ folder (papers/<row id>-<hash>.pdf), staged by scripts/stage-past-papers.ts. Public: the archive is readable signed-out.';

grant select (hosted_paper_key) on public.past_papers to anon, authenticated;
