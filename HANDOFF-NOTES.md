# HANDOFF — notes library + per-paper filter

Status: implemented, tested, reviewed. **Nothing committed, pushed or deployed.**
Ledger `GATES.md` · plan `PLAN-NOTES.md` · tests `TEST-PLAN.md` / `TEST-REPORT.md` ·
review `SECURITY-REVIEW.md` (Round 8).

## What a student gets

On `/notes`, once exactly one subject+level is in scope, a **Paper** selector
lists that level's exam papers with a count per option and narrows the shelf to
notes whose topic that paper examines. On an unfiltered shelf every row names the
paper(s) that examine its topic, so "what do I revise for Paper 2?" is answerable
without switching the filter on.

## Files

| File | Role |
| --- | --- |
| `scripts/generate-paper-manifest.cjs` | `past_papers` → manifest, with `--check` drift detection |
| `frontend/src/lib/paperManifest.generated.ts` | generated: 28 subject-levels, 78 papers, 553 topic links |
| `frontend/src/lib/paperFilter.ts` | one label rule + filter, counts, inverse lookup |
| `frontend/src/lib/paperFilter.test.ts` | 26 tests, incl. both directions agreeing |
| `src/pages/Notes.tsx` | selector, per-row badges, empty states |
| `.freebuff/probe-notes-paper-filter.cjs` | 7 built-artifact checks |

## Why the data is derived

`study_materials` has no paper column. A `past_papers.topic_id`-derived manifest
means no row is hand-tagged and a stale tag is impossible: regenerate and
`--check` fails the moment the database disagrees.

## Verify

```bash
BUN="$LOCALAPPDATA/Programs/@codebufffreebuff-desktop/resources/bun/bun.exe"
"$BUN" node_modules/vitest/vitest.mjs run frontend/src/lib/paperFilter.test.ts
node scripts/generate-paper-manifest.cjs --check
"$BUN" node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
npm run build && node .freebuff/probe-notes-paper-filter.cjs
```

Measured: 26/26 · in sync · 0 errors · build 0 · 7/7. Full suite 893/893.

## Known limits (do not read as done)

- **Note prose was not rewritten.** "Improve all notes" landed as the reading
  surface — library, filter, per-row paper labels, reader, empty states — not 589
  edited bodies. A prose pass needs an authored draft plus review per note.
- **2 A2 Maths IAL topics have no past paper**, so they appear only under
  "All papers" and carry no label.
- **Signed-in surfaces were not browser-tested**: no test account can be created
  while the legacy keys are disabled.
- **Firefox/WebKit, axe, Lighthouse, responsive sweep and link check were not
  run**; see `TEST-REPORT.md`.
- **hallmark sloplint** reports 276 app-wide design failures that predate this
  change; none comes from it (it adds no CSS).
- The paper control stays disabled when one subject **and** level still spans two
  qualifications (Cambridge A2 and OxfordAQA A2 share the level code), because
  "Paper 2" means different exams in each. The helper copy says so in general
  terms; it does not name the qualification.

## Review pass (stage 6)

Reviewed the diff and the code it touches, in the order the review skill asks
for: correct, safe, holds under load, tested, fast, lean.

- **Correct, and pinned from both ends.** Membership is tested in the filter
direction and again in the label direction, with a test asserting the two
disagree on nothing; unknown paper fails closed; a note with no topic never
matches; the input shelf is not mutated.
- **Secure.** No new surface, and the free-note picker reads the unfiltered
shelf, so filtering cannot unlock a row (`SECURITY-REVIEW.md` Round 8).
- **Holds under load.** The topic→papers index is built once per shelf change
  (~O(papers × topics + notes)), not per row.
- **Fast enough, and now leaner.** The first version built that index even when
  the rows hide the labels, i.e. on every keystroke with a paper selected; that
  work is now skipped in exactly that case.
- **Lean.** No new dependency, no new CSS, no dead exports — every helper in
  `paperFilter.ts` has a caller, and there is no logging or TODO left behind.
- **Main maintenance hazard, named:** the label rule exists twice, once in the
  TypeScript lib the app runs and once in the Node generator, because a build
  script cannot import a Vite module. That divergence is exactly the bug that
  failed two tests during this work. It is now guarded by a test that every
  manifest label must be a fixed point of `normalisePaper`, plus `--check`
  against the database. If a third copy is ever added, this is where it will bite.
- **Behaviour worth knowing:** the "one subject+level" scope is computed from the
  rows currently **visible** (after search, type and topic filters), not from the
  whole shelf. So a search that leaves a single level on screen enables the
  control, and the per-option counts describe the matched rows. That is deliberate
  — the numbers then always agree with what is displayed — but it means the
  control can appear while a search is active.

Nothing was committed, pushed or deployed.
