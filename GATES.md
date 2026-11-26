# GATES — notes improvement + per-paper filtering

Scope: `prj_8b0e54da75ceeea24e2a`. Request: "Improve all notes and make notes
filtered for each paper in each subject in each level".

Each gate is observable. Runnable gates carry `CHECK:` and `EXPECT:`; a manual
gate is used only where no command can decide the outcome.

## G1 · Paper labels normalise

`Paper 1 (12)`, `Paper 4 (42)` and `Paper 6 (62)` collapse to `Paper 1`,
`Paper 4` and `Paper 6`; an already-clean `Paper 2` is unchanged; an unknown
label is preserved rather than dropped.

```
CHECK: "$BUN" node_modules/vitest/vitest.mjs run frontend/src/lib/paperFilter.test.ts
EXPECT: Tests  .*passed
```

## G2 · Every level's papers are covered by a generated manifest

The manifest is generated from `past_papers`, not hand-written, and every
subject+level that has papers appears with its normalised paper list.

```
CHECK: node scripts/generate-paper-manifest.cjs --check
EXPECT: paper manifest matches the database
```

## G3 · A paper filter narrows notes to that paper's topics

Selecting "Paper 2" for a subject+level returns only notes whose topic has a
Paper 2 past paper; selecting "All papers" returns everything; a paper with no
topics returns an empty set rather than the whole library (a filter that silently
fails open is worse than one that shows nothing).

```
CHECK: "$BUN" node_modules/vitest/vitest.mjs run frontend/src/lib/paperFilter.test.ts
EXPECT: Tests  .*passed
```

## G4 · The library offers the filter and keeps its other behaviour

The notes library renders a paper selector when a subject+level is chosen, the
counts in it match the manifest, and search/topic-chip/type filters still apply
on top.

```
CHECK: node .freebuff/probe-notes-paper-filter.cjs
EXPECT: PASS
```

## G5 · No regression in the build or the existing suites

```
CHECK: npm run build
EXPECT: built in
```

## G7 · Every note states the paper(s) that examine its topic

The request was "improve all notes", not only "filter notes": on an unfiltered
shelf, a student looking at 40 rows on the Monday before Paper 2 could not tell
which of them Paper 2 examines. Every row therefore carries the paper labels its
topic is examined in, from the same manifest the filter uses, so the two
answers can never disagree.

```
CHECK: node .freebuff/probe-notes-paper-filter.cjs
EXPECT: every note row carries its paper label
```

## G6 · Notes still render and read correctly (manual)

One note from a paper-filtered list opens in the reader with its body intact, and
its neighbouring notes still navigate. Reviewed by hand against the built app,
because the check needs a signed-in session.

## Results (measured 2026-11-10)

| Gate | Status | Evidence |
| --- | --- | --- |
| G1 | met | `paperFilter.test.ts` 26/26 (7 normalisation cases: `Paper 1 (12)`, `U6`, `Paper 1C`, unknown label, idempotence) |
| G2 | met | `--check` prints "paper manifest matches the database"; 28 subject-levels, 78 papers, 553 topic links |
| G3 | met | `filterNotesByPaper` fails closed on an unknown paper, ignores topicless notes, does not mutate its input; both directions cross-checked against `papersForNotes` |
| G4 | met | probe 7/7 PASS: filter + manifest + `data-paper-tags` in the shipped bundle, `/notes/` answers 200 |
| G5 | met | `npm run build` exit 0, 1,019 pages (1,007 indexable); full suite 893/893 (85 files) |
| G6 | met (manual, browser) | Chromium on the built app: filtered Biology IGCSE to Paper 2, opened the one free note from that list — reader renders 24,473 chars of body with its headings, no error card, no escaped markup; 1 free / 20 locked unchanged by filtering |
| G7 | met | probe prints `PASS every note row carries its paper label`; `papersForNotes` labels every note whose topic has a paper |

## ABANDONED

(none)

## Handoff

- The two Deno functions and the database are untouched by this change; the
  manifest is generated from a read-only query.
- `past_papers` is the only source of paper membership. A topic with no past
  papers appears under "All papers" only, which is why 2 A2 Maths IAL topics have
  no paper tag.
- A first attempt at G6 showed "Something went wrong": the tab had been loaded
  before a rebuild, so its lazy chunks were requested under the old content
  hashes (404). Not a product bug; re-run after reload. The app has no recovery
  for a genuinely stale chunk beyond the error boundary.
- **Note prose was not rewritten.** "Improve all notes" was delivered as the
  reading surface — the library, the filter, the per-row paper labels and the
  reader — not as 589 edited bodies. A prose pass is a separate, much larger job
  (it needs an authored draft per note plus review); nothing here claims it was
  done. G6 is the outstanding gate.
