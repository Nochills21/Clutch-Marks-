# PLAN — notes reading surface + per-paper filtering

Pipeline `prj_8b0e54da75ceeea24e2a` (Convо "Add a feature"). Contract agreed at
stage 1; this file is stage 2's ordered plan. Each task is independently
verifiable and carries the test that decides it. Ledger: `GATES.md`.

Constraint that shaped everything: `study_materials` has **no paper column**, and
`past_papers.paper_number` holds **41 distinct raw strings** for four or five
papers. So paper membership is *derived* from `past_papers.topic_id` through a
generated manifest, and one function owns the label rule.

## Tasks, in order

| # | Task | Test that decides it | Gate | Status |
| --- | --- | --- | --- | --- |
| 1 | One normalisation rule for paper labels (`Paper 4 (42)`→`Paper 4`, `U6`→`Unit 6`, `Paper 1C` kept, unknown kept verbatim) | `normalisePaper` cases incl. idempotence | G1 | done |
| 2 | Generator: `past_papers` → `paperManifest.generated.ts`, with `--check` drift detection and the *same* rule as task 1 | `--check` prints "matches the database" | G2 | done |
| 3 | Filter lib: options in paper order, fail-closed membership, counts, inverse lookup | `paperFilter.test.ts`, incl. both directions agreeing | G3 | done |
| 4 | Library selector: appears only when exactly one subject+level is in scope; counts per option; resets when the scope changes | lib tests + probe: selector and manifest in the shipped bundle | G4 | done |
| 5 | Per-row paper labels on an unfiltered shelf, from the same manifest | `papersForNotes` tests + probe: `data-paper-tags` shipped | G7 | done |
| 6 | Regression pass: full suite, typecheck, production build | 893/893, tsc 0, build 0 (1,019 pages) | G5 | done |
| 7 | Read one filtered note in a real browser | manual | G6 | **not run** |

## Why the store is derived rather than a column

A `study_materials.paper` column would mean hand-tagging 589 rows and re-tagging
every new one, with no way to tell a stale tag from a correct one. `past_papers`
already says which topics a paper examines, so a note belongs to a paper exactly
when its topic does. The manifest is regenerated from the database and `--check`
fails the moment it drifts — the tags cannot go stale silently.

## Boundary decisions

- **One subject+level only.** "Paper 1" is a different examination in Physics
  than in Maths, so a paper selector over a mixed shelf would filter by a label
  that means two things. The control is disabled with a title explaining why.
- **Unknown paper fails closed.** An empty shelf with an explanation, never the
  whole library — a fail-open filter would tell a student every note is on a
  paper none of them are on.
- **Per-row labels only when unfiltered.** With Paper 2 selected, every row
  carries "Paper 2" and the label says nothing.
- **No prose rewrite.** "Improve all notes" was delivered as the reading
  surface, not 589 edited bodies; see the handoff note in `GATES.md`.
