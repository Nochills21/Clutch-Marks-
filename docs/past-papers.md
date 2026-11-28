# Past papers: how files get attached

The archive (`past_papers`, 1,631 rows) covers all six subjects: Mathematics,
Physics and Computer Science at OL / AS / A2 with files attached, and Biology
(0610), Chemistry (0620), both English qualifications (Cambridge 0500, OxfordAQA
9280) and Edexcel IAL Biology / Chemistry (WBI11-16, WCH11-16) as metadata rows
that carry the board's `source_url` but no PDF — the `past-papers` bucket holds
nothing for those codes. Those rows carry only the board's `source_url`, which is
now what every row uses — adding a row has never been a claim that we host the
file. They were seeded by
`.freebuff/seed-past-papers-bio-chem-eng.cjs`, whose series lists are sized so
every subject-level has at least as many rows as topics. Every row is filed
under a topic of its own subject-level (see
`.freebuff/link-past-paper-topics.sql`). The archive's topic filter uses the same
`relatedTopicPapers` helper as the per-topic page, so it returns every sitting of
the topic's unit/paper group rather than only the rows tagged to that exact
topic. It holds one file reference per slot: a path inside the
private `past-papers` bucket (`papers/…` / `mark-schemes/…`, UUID filenames),
attached either by an admin through the Past Papers Bank or by the bulk ingest
that downloaded the sourced PDFs (see below).

## Papers: hosted copies first, board links second

**Changed 2026-11-26: the archive now hosts question papers of its own.** The
licensing analysis in `docs/past-papers-licensing.md` did not change — all three
boards refuse third-party website hosting — so read it before staging a folder.
This section describes the mechanism, not a permission.

Every card — on `/past-papers` and on each per-topic papers page — opens the
first destination that exists, in this order (`paperDestination` in
`frontend/src/lib/pastPaperFiles.ts`):

1. **`drive_file_id`** — the paper's own Google Drive file
   (`https://drive.google.com/file/d/<id>/view`). Column-granted to `anon`;
   `drivePaperUrl()` accepts only a bare id, never a URL.
2. **`hosted_paper_key`** — a same-origin copy under `/papers/`, staged by
   `scripts/stage-past-papers.ts`. `hostedPaperUrl()` refuses anything that is
   not a flat `papers/<file>.pdf`, so a row can never point the app at another
   origin.
3. **`official_paper_url`** — the board's own file for that paper.
4. **`officialPaperPage`** — the board's page for the qualification, keyed
   `subject/LEVEL/board` because Physics AS is Cambridge 9702 for some rows and
   Edexcel IAL for others.

A row's `source_url` is used only when it is already an official board URL, so a
third-party mirror can never be linked.

### Staging a folder of papers

```sh
# dry run: matches filenames to rows, copies nothing, writes the SQL plan
"$BUN" scripts/stage-past-papers.ts --dir <folder-of-pdfs>

# copy into public/papers/ and write the rows
"$BUN" scripts/stage-past-papers.ts --dir <folder-of-pdfs> --apply
```

The matcher is the app's own `matchPaperFiles`, so a filename means the same
thing here as in the admin bulk attach. Ambiguous and unmatched files are listed
and skipped, never guessed; a file whose bytes do not start `%PDF-` is refused.
Each file becomes `papers/<row id>-<sha256 prefix>.pdf`, and the row stores that
key. Re-running is idempotent: a row already pointing at the same key is skipped.

The SQL plan lands in `.freebuff-tmp/hosted-past-papers.sql`; `--apply` runs it
through the Management API in 50-row batches (the API throttles a long series of
single writes).

`public/papers/*` is gitignored; the PDFs ship inside `dist/papers/`, so **each
add needs a rebuild and a redeploy**. `/papers/(.*)` carries
`Cache-Control: public, max-age=31536000, immutable` in both `vercel.json` and
`cloudflare/_worker.js` (the two copies must stay identical —
`prepare-cloudflare-pages.cjs` fails the build otherwise), which the
content-hashed filename makes safe.

After staging, regenerate the page manifest so the prerendered paper pages know
about the hosted copy too: `node scripts/generate-past-paper-page-manifest.cjs`.
The React pages read the column live and do not need it, but the static body (and
its crawler-facing wording) comes from the manifest.

Question papers hosted this way are **free and unwatermarked**, like the mark
schemes: the plan gate stays entirely on the AI marker, which is our own work.
There is still no download button distinct from opening the paper.

### Google Drive files (2026-11-26)

The owner keeps the papers in Google Drive, so a row can carry the file id of its
own paper instead of a hosted copy. One file per paper is what makes "exact URL
for this paper" true; a compilation covering several papers must not be linked to
one row.

```sh
# map a Drive listing to rows (dry run, then write)
"$BUN" scripts/link-drive-papers.ts --files drive-files.json
"$BUN" scripts/link-drive-papers.ts --files drive-files.json --apply
```

`--files` takes `[{ "id": "…", "name": "…" }]` or a Drive API listing
(`{ "files": [...] }`). Matching is `matchPaperFiles`, so a file name must carry
the board code, paper number and (for an unambiguous match) the year/session.
Ambiguous, unmatched and non-id entries are listed and skipped.

Access: the file must be shared **anyone with the link → Viewer**. Sharing the
parent folder is enough — Drive grants it to the children — and withdrawing that
folder share breaks every paper beneath it at once. A signed-out student who
opens an unshared file gets Google's sign-in page, not the paper.

`drive_file_id` has a shape check (`^[A-Za-z0-9_-]{10,}$`) so a pasted URL cannot
land in it. The column and the Google link are the only Drive-specific parts: the
mark-scheme flow, the timer, XP and the AI marker are unchanged.

Drive is not a CDN: a widely opened file can answer "too many users have viewed
or downloaded this file recently" for up to a day, and nothing we control changes
that. The copy is also still a third-party reproduction of a board paper, which
is the risk `docs/past-papers-licensing.md` describes.

**The mark scheme is unchanged** (2026-11-16): the private `past-papers` bucket
holds nothing but schemes at `mark-schemes/…`, and `serve-material` hands them to
any signed-in account with no plan check and no admin check. The bytes are
streamed exactly as stored, and `mark_scheme_url` stays column-granted to
`authenticated`; the archive, topic and paper pages expose a "Mark scheme"
button when `has_mark_scheme` is true.

## Sittings the board has not published (2026-11-26)

The archive may only list a sitting a student can open at the board. It used to
list Cambridge rows through June 2026 while **every** Cambridge
`/past-papers/` page published only June 2024 question papers (checked on 0610,
0580, 0620 and 9702), so those cards were dead ends. One of them was worse: a
`2026` row whose own `source_url` named a June 2025 file, because
`.freebuff/seed-past-papers-calendar.cjs` cloned a unit into `TARGET_YEAR = 2026`
without asking whether the sitting existed.

`npm run check:paper-availability` reads the boards live — Cambridge from the
`/Images/<id>-<session>-<year>-question-paper-<n>.pdf` links on each
qualification page, Pearson from its own exam-materials index (the one behind
its past-paper search) — and compares each subject-level's **newest published
sitting** with the rows. Rows that sit after it are printed, and `--sql <file>`
writes the deletes for `.freebuff/apply-sql-file.cjs`.

The rule is deliberately one-sided: only rows *newer* than the newest published
sitting are ever removed, because an older sitting was published when it was sat
and our own copies of it are real. Measured 2026-11-26: **226 Cambridge rows
removed** (2,105 → 1,879), Pearson untouched (its index publishes through
Oct/Nov 2026), zero `past_paper_attempts` rows referencing anything deleted;
the FK is `on delete set null` for attempts and `cascade` for link checks.

OxfordAQA is reported and never deleted: its resource pages answer 403 to a
non-browser client and its papers sit behind a teacher login, so its 2025/2026
rows cannot be verified from here. Both seeders that produced the phantom
sittings now stop at 2024 (`TARGET_YEAR` in the calendar pass, and a Cambridge
filter in `seed-past-papers-bio-chem-eng.cjs`); raise them only when the board's
own page shows that sitting, then re-run the check.

## Exact board URLs (2026-11-25)

`official_paper_url` (`20261125170000`) holds the board's own per-paper link. It
is set on **298 of 2,105 rows** — 266 Pearson Edexcel, 32 Cambridge
International. Every URL was read from the board and stored only after it
answered `%PDF-`: Pearson from the public index behind its own past-paper search
(`qualifications-uk_LIVE_master-content`, question papers only, filenames shaped
`<code>-<variant>-que-<yyyymmdd>.pdf`), Cambridge by parsing each qualification's
`/past-papers/` page for
`/Images/<id>-<session>-question-paper-<paper>.pdf`.
`.freebuff/harvest-official-paper-urls.cjs` repeats the sweep (dry run prints
coverage per board; `--apply` writes, in 150-row batches).

The other 1,807 rows keep the qualification page because the board publishes no
public per-paper file, not because the sweep stopped early:

- **Cambridge, 1,017 rows** — the public `/past-papers/` page lists only the
  current sitting and specimens (0625 showed June 2024 and the 2023 specimens on
two cache-busted fetches); older sessions have no public URL.
- **OxfordAQA, 372 rows** — past papers are behind a teacher login; public
  resource pages answer 403 to non-browser clients and derived file URLs 404
  except for the current series.
- **Pearson, 418 rows** — that qualification/series is absent from the public
  index (generally a retired sitting).

Never close those gaps with a mirror or a guessed filename. The label follows
the destination: "Open the paper" only when the stored URL is the board's file,
the board-page label and access note otherwise, and the access note is dropped
when the reader is opening the paper itself.

## Coverage fill (2026-11-16)

The archive went from 1,636 to **2,003 rows** by filling the qualifications that
had been seeded thinly. The rule is narrow on purpose: a family keeps its **own**
paper groups (nothing is invented about what a qualification examines) and borrows
only the **series calendar** from a sibling qualification from the same board at
the same level. Inserted rows are catalogue entries — they carry the board's own
qualification page and no hosted file.

`node .freebuff/seed-more-past-papers.cjs [--apply]` is idempotent on
`(subject_slug, level, year, session, paper_number)`.

| Qualification | Before | After |
|---|---|---|
| Cambridge IGCSE Biology 0610 | 21 | 108 (6 papers × 18 series) |
| Cambridge IGCSE Chemistry 0620 | 15 | 108 |
| Edexcel IAL Biology AS / A2 | 24 / 24 | 57 / 57 |
| Edexcel IAL Chemistry AS / A2 | 24 / 24 | 57 / 57 |
| OxfordAQA IAL Chemistry 9620 AS / A2 | 2 / 3 | 24 / 36 |

The Cambridge sciences had arrived with only the extended variants (Paper 2 / 4 /
6); the core papers and the practical (Paper 1 / 3 / 5) are now in the archive
too, with one representative variant per paper, which is the convention the rest
of the archive already used.

## Which rows have a stored file

`20261002120000_past_papers_pmt_urls.sql` fills question-paper URLs on 330 rows
and mark-scheme URLs on 331 (every URL HEAD-checked to return `application/pdf`).
`20261002121000_past_papers_specimens.sql` adds 43 specimen rows.
`20261003120000_past_papers_ingest_external.sql` then downloads every source URL
(331 question papers + 332 mark schemes, deduplicated), uploads it to the private
bucket, and repoints the rows at the storage path — after it runs, no row carries
a public URL. The remaining rows (2020 June sittings were cancelled; 2025 Oct/Nov
is not published yet, and some 2019/2020 Edexcel sittings are not carried by the
source) keep only `source_url`. All three migrations match on exact values, so
re-running them is safe.

## Keeping links healthy (recurring job)

Links rot: a bucket object can be deleted out of band and an external URL can
start 404ing, and the only previous signal was a student clicking into an error.
The **`past-papers-harvest`** edge function runs on a pg_cron schedule (Mondays
06:00 UTC via pg_net, guarded by the `HARVEST_SECRET` shared secret) and does
two things each run:

1. **Re-verifies** every link the archive uses — bucket objects via a storage
   existence check, external URLs via `HEAD` — and upserts the result into
   `public.past_paper_link_checks`, one row per `(slot, url)`. Dead links are
   then a single query:

   ```sql
   select * from public.past_paper_link_checks where not ok order by checked_at desc;
   ```

2. **Re-harvests** the PhysicsAndMathsTutor index pages and flags any sitting
   *newer* than the newest one the archive already sources for that subject
   code (`0625`, `0580`, `0478`, `9618`, the Edexcel IAL WPH/WMA/WME/WST units).
   Those land as `slot = 'candidate'` rows, so a newly published session is
   visible before an admin adds the row. Older unsourced years are a curation
   choice and deliberately stay out of the list.

Each run also writes one `past_paper_link_check` summary row to the admin audit
trail (counts plus up to 20 dead links), so health shows up next to the other
system activity without opening the table. As of the last run PMT offers nothing
past June 2025, so there are no candidates from 2026 yet — candidates are the
forward-looking signal for when the source publishes.

**Candidates are never written into `past_papers` automatically.** A public URL
in `paper_url` would bypass the watermark/entitlement gate, so sourcing stays a
deliberate ingest — this job only observes and reports.

### Reviewing the findings

Both kinds of finding are triaged from **Admin → Past Papers Bank → “Needs
review”**, which lists the pending candidates and any unresolved dead links.
Decisions go through admin-only RPCs that audit-log the choice:

| Action | RPC | Effect |
| --- | --- | --- |
| Approve a new sitting | `approve_paper_candidate` | Creates a **hidden draft** `past_papers` row (no topic/level, `source_url` = the found URL, title from code + filename) and marks the check `approved`. Students never see untagged rows, so nothing unwatermarked is exposed — the admin then attaches the real file and tags it. |
| Dismiss a candidate | `dismiss_paper_candidate` | Marks the check `dismissed` without touching the archive. The job's upsert never writes `review_status`, so it does not reappear. |
| Resolve a dead link | `resolve_paper_link` | Marks the check `resolved`, clearing it from the queue after the file/link is fixed. If the link later comes back healthy the job records `ok = true` and it drops out anyway. |

`past_paper_link_checks.review_status` (`pending` / `approved` / `dismissed` /
`resolved`) is the queue state. The “Needs review” list is the union of
`slot = 'candidate' AND review_status = 'pending'` (new sittings) and
`ok = false AND slot <> 'candidate' AND review_status <> 'resolved'` (dead links).

## Attaching files

Admin → **Past Papers Bank**. The **Archive health** panel shows coverage at a
glance — how many rows have a question paper, how many have a mark scheme, and
how many links the recurring check has found dead (with the last-checked time) —
and the header repeats the counts inline. Two tools sit alongside:

- **Needs a file (N)** — toggles the table down to the rows still missing a PDF,
  which is the worklist to chip away at.
- **Bulk attach** — pick a folder of PDFs straight from the board's site and the
  filenames are matched to rows automatically.

Single rows can also be given a question paper and/or mark scheme through the
edit dialog (Add Paper / pencil icon).

## Filename conventions the matcher understands

`frontend/src/lib/pastPaperFiles.ts` parses both sides — the board code and paper
number baked into the row title (`… (0580/22)`) and the filename — then requires
code **and** paper number to agree before a row is offered.

| Board | Example | Meaning |
| --- | --- | --- |
| Cambridge | `0580_s24_qp_22.pdf` | 0580, May/June 2024, question paper 22 |
| Cambridge | `0478_w23_ms_12.pdf` | 0478, Oct/Nov 2023, mark scheme 12 |
| Edexcel IAL | `WMA12_01_que_20240118.pdf` | WMA12, paper 01, January 2024 sitting |
| Edexcel IAL | `WMA12_01_msc_20240307.pdf` | same paper, mark scheme |

`qp`/`que`/`question` → question paper; `ms`/`msc`/`msd`/`rms` → mark scheme.

The archive keeps one row per year and session, so a filename with no year token
(`0580_qp_22.pdf`) cannot be placed on its own: those files are listed as
"need a paper picked" with a dropdown of the candidate rows, and nothing is
uploaded until the admin chooses. Unmatched files are reported by name and
skipped — the tool never guesses.

## What happens to an attached file

Both slots upload to the private `past-papers` bucket (`papers/…` and
`mark-schemes/…`, UUID filenames) and the row keeps only the storage path — as do
the bulk-ingested sourced papers. The **question papers** have no student route
(see "Papers are linked, never served" above); the **mark schemes** do —
`serve-material` serves the `past-papers` bucket to any signed-in account, free
and byte-for-byte, and the archive, topic and paper pages carry the button.

The bucket itself has no SELECT policy, so a Storage signed URL still 400s for a
student and the edge function is the only reader; keep it that way, because the
function is where the audit row is written. Both function copies (`backend/` and
`supabase/`, the tree that ships) must stay identical — `diff` them after any
edit.

## OxfordAQA International A-level: papers are filed by unit

The three OxfordAQA International A-level qualifications are modular: every
paper examines one unit, and every topic belongs to exactly one of them.
`frontend/src/lib/ialPaperUnits.ts` holds that map — Biology 9610 Units 1–4 →
AS Paper 1, AS Paper 2, A-level Paper 1, A-level Paper 2; Mathematics 9660 P1 /
PSM1 / P2 / S2 / M2 → AS Paper 1, AS Paper 2, A-level Paper 1, A-level Paper 2
(Option A), (Option B); Physics 9630 by content paper. Both the per-topic page and the archive's topic
filter read the paper from the topic, not from whichever rows happen to be
tagged to it, so a Unit 2 topic lists Unit 2 sittings and a Maths S2 topic never
shows an M2 paper. That also works for a topic with no row of its own.

Rows are filed under a topic of their own unit by
`.freebuff/group-ial-papers-by-unit.cjs` (idempotent, dry-run by default), and
`.freebuff/seed-ial-papers.cjs` files new sittings the same way. The two maps
(`ialPaperUnits.ts` and `.freebuff/lib/ial-units.cjs`) must change together.
A-level Paper 3 is synoptic/practical and examines the whole level, so it stays
in the archive but is not the paper a topic page shows.

Run the read-only `node .freebuff/audit-paper-units.cjs` after any paper import
or re-filing. It checks every row's qualification/level, enforces the exact
OxfordAQA paper map (Paper 3 exempt), and enforces the exact Edexcel IAL map in
`scripts/paper-units.cjs` (`.freebuff/lib/paper-units.cjs` is an untracked shim
that re-exports it): Biology, Chemistry and Physics topics map to
their content unit(s), and Maths topics map to their named module(s) (P1/P2/M1/
S1/P3/S2 in this archive). Units 3/6 and OxfordAQA Paper 3 are practical or
synoptic and are exempt. Physics topics that genuinely span units list every
valid unit — circular motion/SHM, nuclear/particle and nuclear decay, and
circular motion/gravitational fields.

Linear Cambridge and OxfordAQA IGCSE qualifications have no unit map: a topic
can legitimately appear in more than one paper, so the audit checks their
qualification/level only rather than inventing a single paper.

The map is shared with `node .freebuff/group-edexcel-papers-by-unit.cjs`, which
dry-runs by default and writes its rollback plan to
`.freebuff/edexcel-refile-plan.json` before `--apply` writes anything. The
2026-11-06 pass re-filed 175 Edexcel rows; the audit and self-test both pass.

## Browsing & filtering the archive

The **Past Papers** list filters on level, board, paper and session, plus a
year-chip row and a free-text search. The board and paper labels are derived from
the row (see `archiveBoard` / `archivePaperGroup` in
`frontend/src/lib/pastPaperFiles.ts`): most titles lead with the board
("Cambridge IGCSE …", "Edexcel IAL …"), the 9600-series AS/A Level rows fall
back to the source host, and the paper name is the text after the title's em dash
with the board code stripped — "Paper 1: Core (0580/12)" collapses to "Paper 1",
while named Edexcel modules stay whole ("Mechanics M1", "Pure Mathematics P1").
The session list always carries the full board calendar including `Specimen`, so
the sample papers are reachable.

All filters — **search included** — run over the whole subject-scoped archive,
and **there is no preview slice**: reading papers is free, so every matching row
is shown to every reader, signed in or not. (The list used to be cut to
`FREE_PREVIEW_LIMIT` rows; that was removed with the move to board links. The
`usePreviewSliceWithLimit` hook still governs notes and quizzes.)

Every card's primary action is **Get the paper**, a plain external link to the
board's page for that qualification — nothing is fetched from our storage, and,
because the link is a board page rather than a file, it works for a signed-out
visitor too.

## Timed practice on a paper

Every card in the **Past Papers** list has a **Practise** button that opens a
paper-scoped sitting:

- **Exam timer** — pick 15/30/45/60/90 minutes; the countdown reads a wall-clock
  deadline (so a backgrounded tab does not drift) and shows “Time’s up” when it
  expires, while still letting the student submit.
- **AI correction against that paper** — the student writes/pastes their answers
  and submits; the flow reuses the existing `callPaperCorrector` and passes a
  `paperRef` (title, session, year, paper number) so marking is anchored to that
  specific paper. The worker is `ai-correction` (see `docs/deploy.md` — it must be
  deployed, with a provider key, for marking to work).
- **Saved score** — the attempt is written to `past_paper_attempts` (score,
  total, percentage, duration, and the per-question payload). RLS lets a student
  read only their own attempts; admins can read all. Each card then shows the
  best percentage and number of sittings.
- **XP + streak** — saving goes through `record_paper_attempt()` (SECURITY
  DEFINER), which inserts the row and pays 20 XP via `award_xp()` with tool
  `paper` (150 XP/day cap, ref = the attempt id so each sitting pays once), then
  keeps the streak alive with `touch_streak()`. This is the same machinery
  quizzes, practice, lessons and flashcards use — `award_xp`/`touch_streak` are
  revoked from clients, so the client can never mint XP directly.

## Replacing or removing a file

Re-uploading through the edit dialog replaces the path (the old object is left in
storage; remove it with the Storage API if the file was wrong). To take a file
back out, clear the slot in the edit dialog.

## The calendar, completed 2026-10-31

Every row is a board link, never a hosted file, and the archive now covers the
sittings each unit's board actually runs through **May/June 2026**: **1,381
rows, 0 with no board link, 0 with no topic**, and no duplicate
`(title, year, session)`.

What was missing was calendar, not coverage: every topic already held a paper.

- **CAIE Mathematics, Physics and Computer Science (OL/AS/A2)** stopped at 2025.
  They gained 2026 May/June, plus 2026 Feb/Mar where the unit already models
  the February series (CAIE runs one for IGCSE in India).
- **Edexcel IAL Biology and Chemistry** carried May/June and Oct/Nov but no
  January series, although their Maths and Physics siblings model it as
  Feb/Mar. Their May/June component set is now filed into Feb/Mar for 2024,
  2025 and 2026 — the years those subjects already cover.
- **18 specimen rows** had no `source_url` at all, so their card had no board
  link. Each now borrows a sibling row's official qualification page for the
  same subject, level and board; no URL was typed from memory.

Nothing was invented: the pass clones the component set a unit already models
from its newest sitting of the same session, keeps that component's own
`paper_number`, `source_url` and `topic_id`, and is guarded on
`(title, year, session)`, so re-running it adds nothing.
`.freebuff/seed-past-papers-calendar.cjs` generates the SQL and
`apply-sql-file.cjs` applies it after a rollback dry run. No `paper_url` was
written: the archive still points at the board, and `serve-material` keeps
refusing the bucket to non-admins.

## UK AQA (added 2026-11-27)

AQA publishes every past paper and mark scheme openly on its own site, so the
archive now carries UK AQA GCSE as its own level. Three schema facts made that
more than a row insert:

- `subject_level` was `IGCSE | OL | AS | A2`; a UK GCSE is none of them, so
  `20261127120000_aqa_gcse_level.sql` adds `GCSE` (its own transaction: PostgreSQL
  will not let a statement use an enum value it adds in the same transaction).
- `subject_levels` is unique on `(subject_id, level)`, so each qualification is a
  new subject (`mathematics-aqa`, `physics-aqa`, …) rather than a level on the
  existing ones — the same split `physics-edexcel` and `physics-oxfordaqa` use.
- `subject_levels_board_check` allowed only cambridge/edexcel/oxfordaqa; it now
  allows `aqa` as well.

234 papers, 2017–2025, across Mathematics 8300, Physics 8463, Chemistry 8462,
Biology 8461, Computer Science 8525, English Language 8700 and English Literature
8702. The plan is built by `.freebuff/aqa-uk-harvest.cjs`, which verifies every
URL answers `%PDF-` before the row is written.

**The assessment-resources page is paginated, so it is the wrong source.** It
renders ten results at a time ("Showing 142 results") and only ships the current
page's records, which is how a first pass recorded one paper of a four-paper
series. The page is backed by a public search endpoint that takes `limit` and
`page`, and its `references` map carries each resource's title (tier, paper,
series) and sanity URL:

```
/api/search?type=aqaResource&location=biology-8461/resources&page=1&limit=100
  &subject=Biology&resourceType=assessment&specificationNumber=8461
  &prefilter=subject,resourceType,specificationNumber&sort=relevance
```

Harvest from that, paging until `page × limit ≥ hits`. Two traps come with it.
AQA's own titles are inconsistent — some question papers omit the tier that their
mark scheme names, so pair by exact token first and fall back to
the single unpaired scheme sharing a paper number, never when two schemes share
it. And a title's `(Option A/B/C)` is a real distinct paper for Computer Science
8525, while `(Option F/H)` is the parser mistaking a tier for an option.

The library is also not complete for older sittings: Biology 8461's June 2018
entry holds only Paper 1 (one Foundation question paper, one Higher mark scheme,
plus a modified paper and reports), so the series' Paper 2 cannot be sourced
from AQA at all.

**AQA moved its recent papers off filestore.** `filestore.aqa.org.uk` still
serves 2017–2023 (a 2024 path answers 404); from 2024 the files are CMS assets on
`cdn.sanity.io/files/p28bar15/green/<hash>.pdf`, whose hash cannot be derived from
a filename, so those URLs must be read from the page rather than constructed.
`isOfficialBoardUrl` accepts that host only under AQA's own project id, and
`archiveBoard` reads the board from the `AQA …` title prefix, because otherwise an
AQA row with no `source_url` would be filed as Cambridge.

### UK AQA A-level (added 2026-11-27)

Six linear qualifications — Mathematics 7357, Biology 7402, Chemistry 7405,
Physics 7408, Computer Science 7517 and English Literature A 7712 — 131 papers,
2017–2025, every one with a mark scheme.

`A_LEVEL` is its own `subject_level` value: a UK A-level is examined linearly,
so it is neither Cambridge's/Edexcel's AS nor A2. The subjects are **shared with
the GCSE rows** (`mathematics-aqa` etc.) because `subject_levels` is unique on
`(subject_id, level)` — one subject, two levels — which is also why no new
`subjects` rows were needed.

`/a-level/` used to mean A2. It now asks for both codes, `A_LEVEL` first and `A2`
second, and `pickLevelRow` prefers the row whose own canonical segment matches
the address: an AQA A-level page resolves to `/a-level/`, a Cambridge A2 page
still lands on `/a2/`, and every existing `/study/<subject>/a-level/` link keeps
working. `levelSlug.test.ts` pins that order.

### Cambridge: which rows can open the board's own PDF (2026-11-27)

Cambridge's free inventory is smaller than any other board's, and it is the same
on every qualification page: the **current sitting** (June 2024) as question
paper + mark scheme + examiner report, then the **specimen set** for the current
specification (2020 for 9709, 2021 for 9618, 2022 for 9702, 2023 for 0625,
2025 for 0580, 2027 for 9709's next syllabus). Nothing older is published
anonymously; 2015–2023 sits behind the School Support Hub login, so those rows
correctly open the qualification page.

`.freebuff/harvest-cambridge-pdfs.cjs [--apply] [--only 9709,9618]` reads those
nine pages and matches a row by **syllabus code + sitting + paper number**,
because the AS/A2 rows seeded from the calendar often carry neither a code nor a
variant in their title. It refuses to guess between zones: when a page publishes
several variants of one paper, only a row that names one of them is linked; when
it publishes exactly one, that is the component's only public file. (26 IGCSE
rows carry a calendar-seeder token such as `(0610/42)` while Cambridge publishes
`-41.pdf`; those rows name the same paper and sitting, and the token is not a
real variant — every June 2024 paper is published as zone 1 only.) Every URL is
fetched and must answer `%PDF-` first, and a row whose title names another board
(Edexcel content sits on a few Cambridge levels) is skipped rather than given
the wrong board's paper.

Measured after the run: **60 Cambridge rows** open the board's own file (was 32)
and every one has a mark scheme, so `has_mark_scheme` is true on all 60. All 56
June 2024 rows now have an exact file — 44 from Cambridge, the other 12 being
Edexcel IAL rows filed on a Cambridge level, which keep their Pearson link. The
remaining 972 Cambridge rows open the qualification page, broken down as 2015
6, 2016 23, 2017 106, 2018 128, 2019 149, 2020 147, 2021 138, 2022 119, 2023 110,
2024 22 (Feb/Mar and Oct/Nov) and 2026 24. Regenerate
`pastPaperPageManifest.generated.ts` after any run: the per-paper pages read
`official_paper_url`.
