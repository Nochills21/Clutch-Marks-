# GATES: a specification per paper, and a note per paper

Programme from `PLAN-PAPER-SPECS.md`. Established 2026-11-20 against the live
database.

This ledger is pre-execution. The baseline gates below run today and were
measured today. The planned gates name scripts that do not exist yet, so they
carry no `CHECK:` line until the script lands; each one gets its command and its
`EXPECT:` in the same commit that adds the script, which is what keeps a planned
gate from reading as a passing one.

## Baseline, measured 2026-11-20

### B1 · The board matrix is 42 of 48

```
CHECK: node .freebuff/probe-board-matrix.cjs
EXPECT: 42/48 cells covered
```

Measured: `42/48 cells covered · 6 missing`, naming Chemistry AS/A2 Cambridge,
Biology AS/A2 Cambridge, and Computer Science AS/A2 OxfordAQA.

### B2 · Every existing topic has a note

```
CHECK: node .freebuff/probe-board-matrix.cjs
EXPECT: no topic without notes
```

Measured: 406 topics, 406 notes, one per topic, across 42 cells.

### B3 · No cell can answer "which statements are in Paper 3"

Manual, and the reason this programme exists. `syllabus_statements` has no paper
column, `study_materials` has no paper column, and 10 of the 42 cells hold no past
papers at all, so the derived paper membership in `PLAN-NOTES.md` cannot reach
them. Measured today: 2,086 statements, 0 of them attached to a paper.

## Gates, with what has been measured

| Gate | Outcome | Command | Measured 2026-11-20 |
| --- | --- | --- | --- |
| P0.1 | Both migrations apply after a clean dry run | `.freebuff/apply-sql-file.cjs <file.sql>` then `--apply` | `dry run clean — nothing kept` (29 statements; rollback verified) |
| P0.2 | `base.sql` still smoke-tests | `node .freebuff/smoke-base.cjs` | `SMOKE TEST PASSED`, 65 tables |
| P0.3 | Types match the live tables | `tsc --noEmit -p tsconfig.app.json` | exit 0 after `AdminMaterials` selected `paper_id` |
| P1.1 | The registry resolves a paper list per cell | `.freebuff/spec-papers.cjs --check` | **31/42 resolved**, 89 papers written |
| P1.2 | Unresolved cells name their reason | same command | 11 unresolved: 2 need a unit map (OxfordAQA Chemistry IAL), 3 are skill-based English with no statements, 6 have no statements at all |
| P2.1 | Every statement sits in one `owns` paper, or in every `whole-spec` twin | `.freebuff/probe-paper-map.cjs` | **still red, by 69**: 69 unplaced, 0 duplicate, 0 scope (measured 2026-11-21 after the Cambridge repair; was 103 / 86 / 0). The 69 are OxfordAQA IAL A2 papers whose whole-spec Paper 3 omits some statements |
| P2.2 | The map probe can fail | `--self-test` | **7/7** |
| P3.1 | The paper-note gate rejects every broken rule | `gate-paper-notes.cjs --self-test` | **11/11** (8 statement rules, plus the three practical-paper cases added with P4.2) |
| P3.2 | A real paper note passes | `seed-paper-note-alkenes.cjs --check` | pass: 17,052 characters, 13 sections, 8/8 statements |
| P3.3 | Coverage is read from anchors, not word overlap | `gate-paper-notes.cjs chemistry AS --paper "Unit 1" --strict` | **1/1 papers at the bar**, 78/78 statements, 5 notes, 93,289 characters |
| P4.1 | Every paper of every cell is complete | `gate-paper-notes.cjs --all --strict` | **5 cells green, 15/15 papers** (all five strict runs exit 0, measured 2026-11-21): Chemistry AS 78/78 93,289 · 79/79 129,327 · practical 19,122; Biology AS 38/38 86,126 · 42/42 79,970 · practical 13,473; Biology A2 46/46 98,106 · 44/44 107,877 · practical 13,488; Chemistry A2 87/87 90,046 · 75/75 78,201 · practical 14,585; OxfordAQA IAL Mathematics A2 36/36 121,004 · 12/12 45,862 · 11/11 64,591. 23 paper notes in the estate; 17/90 papers complete estate-wide, and 2 of those are `whole-spec` papers that map no statements (Biology IAL A2 Paper 3, Physics IAL A2 Paper 3), so the gate passes them with no note at all — the old practical-paper hole, still open for a statement-less `whole-spec` row |
| P4.2 | A practical paper's note is gated without statements | `gate-paper-notes.cjs chemistry AS --strict` | **3 practical notes, all four cells green**: Chemistry AS Unit 3 19,122 over 13 sections (smallest 911, 13/13 deep); Biology AS Unit 3 13,473 over 13 (smallest 909, 13/13); Biology A2 Unit 6 13,488 over 12 (smallest 904, 12/12); Chemistry A2 Unit 6 14,585 over 13 (smallest 904, 13/13). Every one anchors 0 statements. Nine practical papers still carry no note |
| P5.1 | The built app lists each cell's papers | `node .freebuff/probe-paper-page.cjs` | **pass, 11/11** (2026-11-21, built app on 127.0.0.1:4173, chemistry AS): the hub renders a Specification papers card listing Unit 1 (5 notes), Unit 2 (5) and Unit 3 (1); Unit 1's page names the paper, reports 78 specification points and lists its five notes, and a note opens to the plan card for the free verification account. Route `/study/:slug/:level/paper/:paper`, declared SPA-only and noindex |

**P5.1 (2026-11-21).** The first gate in this file that runs the built app instead of
the database. Paper notes carry a `paper_id` and a null `topic_id`, and every topic
surface asks for `paper_id is null`, so the hub and the library were hiding them:
Unit 2 and Unit 3 of the exemplar cell were gated and unreachable. Each paper now
has its own page at `/study/:slug/:level/paper/:paper`, with the slug derived from
the paper's `code` (`Unit 1` -> `unit-1`), because `spec_papers` is unique on
`(subject_level_id, code)` and a rename then cannot break a shared link. The subject
hub grows a Specification papers card that lists each paper with its note count.

The route is declared SPA-only in `frontend/src/lib/spaRoutes.ts`: the papers are
rows, not a build manifest, so the prerenderer cannot enumerate them, and the page
is behind the sign-in wall and carries `noindex`. `.freebuff/probe-paper-page.cjs`
signs in as the throwaway student against the built app, walks hub -> Unit 1 -> a
note, and fails on any of it. That account is on the free plan, so it asserts the
plan card on the note rather than the body: the listing is what P5.1 measures, and
the paywall is measured by the plan gates instead.

The same pass fixed a way the gate could lie: `chemistry as` (lowercase) matched no
papers because levels are stored as `AS`, and printed `0/0 papers complete` with exit
0. A cell filter that matches nothing now exits 2 and says so.

**Every read of `study_materials`, and which side it falls on (2026-11-21).** The
rule: a query that lists or counts the shelf a student browses by subject and
topic asks for `paper_id is null`; a query that reads one row by id, or follows
what the student did, may see paper notes. Measured: 904 rows, 877 with a null
`paper_id` (27 paper notes).

| Read | Place | Paper notes |
| --- | --- | --- |
| `Subject.tsx` hub materials | subject hub | filtered |
| `Subject.tsx` papers card count | subject hub | by `paper_id in (...)`, which is the card's subject |
| `TopicNotes.tsx` | topic page | filtered |
| `LessonNotes.tsx` | lesson page notes | filtered |
| `Lessons.tsx` | lessons index counts | filtered |
| `Notes.tsx` `fetchNotes` | library shelf | filtered |
| `Notes.tsx` `search_note_ids` | library search | ids intersected with the filtered shelf, so nothing is listed |
| `NoteView.tsx` by id | the reader | included — this is the note itself |
| `NoteView.tsx` next/previous | the reader | filtered |
| `ProgressPage.tsx` id→topic map | Progress | included — it attributes *completed* notes, and a finished paper note is real work |
| `SpecPaper.tsx` | the paper page | by `paper_id = <paper>`, which is the page's subject |
| `get_subject_progress()` | dashboard subject cards, Progress | filtered for students |
| `get_dashboard_counts()` | dashboard tiles | filtered for students |
| `note_bodies`, `note_body_presence`, `material_file_entitlement` | reader, downloads | by id |
| `content_integrity_findings`, admin stats, `restore_content_revision` | console | untouched (admin) |
| `AdminMaterials`, `AdminTopics`, `ContentEditor`, `FileVersionHistory`, `AdminDashboard` | console | untouched (admin) |

`TopicQuiz.tsx` never reads `study_materials` (it reads `subjects`,
`subject_levels`, `topics` and the `browse_questions`/`grade_quiz` RPCs), and
`TopicPapers.tsx` does not either: its "Read the notes for this topic" link goes
to the topic-notes route, which is filtered. `StudyPlanner.tsx` reads
`study_plans`, `quiz_attempts` and `homework` only. `note_is_free()` does look at
`study_materials`, but no client and no other function calls it any more (the
notes paywall replaced it on 2026-11-11); it was left alone rather than given a
filter nobody reads.

The two counts were the real defect, and both are now measured in
`20261121120000_paper_notes_excluded_from_counts.sql`. A student's dashboard tile
"Notes studied X/Y" links to `/notes` and used to count paper notes its own page
would not list; Chemistry AS read 30 against the 20 the hub lists. Biology A2
read 12 against 8, and Chemistry A2 is unchanged at 20 because its paper notes
carry no `topic_id` and never entered the count. Both functions exempt an admin
(`OR public.is_admin(auth.uid())`), because `get_dashboard_counts` also feeds the
admin home's "Notes & summaries" and "All materials" tiles, which link to
`/admin/materials` and list every row; `is_admin(NULL)` is false, so a request
with no JWT still counts the shelf. Verified by dry run, apply, a live
`pg_get_functiondef` check on both functions, and the count measurement above;
`supabase/base.sql` regenerated and `smoke-base.cjs` passed.

A caller-dependent branch is only as good as the callers that were tried, so
`.freebuff/probe-admin-counts.cjs` (**8/8**) proves the admin side with a real
session rather than a simulated claim: it signs up a throwaway admin, grants the
role through SQL (user_roles has no write policy for end-user sessions), signs
in with a password, enrolls a TOTP factor, verifies a code computed in the probe,
asserts the session's JWT says `aal=aal2`, and then calls the RPCs with that
token. Measured: admin Chemistry AS `notes 30/30` and `materials 30` against the
20 the shelf holds; Biology A2 12 against 8; `get_subject_progress` 30 against
20; the all-subjects tiles `776/891`. A second throwaway account, same JWT shape
but no admin row at `aal1`, reads 20 and `762/877` — the branch, not the data,
is what moved. Those whole-estate figures are smaller than the 904 rows for two
reasons worth keeping in mind: the function only reaches materials whose topic
belongs to an active level (13 paper notes carry no topic and never counted),
and `notes_total` counts the library's two types, where 115 rows are others.
The probe deletes both accounts and asserts none are left.

The rule is enforced by `frontend/src/lib/paperNoteSurfaces.test.ts` (7 tests), because
finding the two count holes took reading code and a search whose output was
truncated twice. It reads every tracked `.ts`/`.tsx` query on `study_materials`
plus every function in `supabase/base.sql`, and fails on a topic-scoped read with
no `paper_id` predicate. Reads that may ignore the rule are a short, reasoned
allowance list: the Progress completion map (matched on its exact query, so
adding a filter or an order stops the allowance applying), `material_file_entitlement`,
`note_is_free`, `search_note_ids` and `content_integrity_findings`.
The test carries its own negative controls — a synthetic unfiltered topic query
must be reported, the same query with `.is("paper_id", null)` must not, an
unfiltered count in SQL must be reported and a guarded one must not — and its
first run caught two scanner bugs that would have made it decorative: comments
between chained calls ended the chain before `.is("paper_id", null)`, and a
by-column allowance matched any query with those columns. Proven against the real
tree by deleting the filter from `TopicNotes.tsx`, which failed the test by file
and line, then restoring the file.

That run also surfaced a genuine P5.1 defect: `/study/:slug/:level/paper/:paper`
was in `SPA_ONLY_ROUTES` but in neither rewrite list, so `seoRobots.test.ts` and
`cloudflarePages.test.ts` were red and a production deep link would have missed
the noindex fallback. `vercel.json` and `cloudflare/_worker.js` now both carry it;
the suite is 107 files / 1,052 tests green and `tsc` exits 0.

P3.2 and P3.3 now both pass. Unit 1 of the exemplar cell is complete: five
(paper, topic) notes, 78 of 78 statements anchored, 93,289 characters of reading
text against a 70,200 floor. The gate was given `--paper <code>` so a paper can
be decided without pretending its sibling units are written; the cell-level run
still reports 1/3, which is the honest figure.

P4.1 is the estate gate and the last one to go green. It is the gate that makes
"every paper's note covers that paper's specification" a measured statement
rather than a claim, and it cannot pass while any cell's statement list is
incomplete.

**Wave 2 (2026-11-21).** Four cells are green, not one. Edexcel IAL Biology AS,
Biology A2 and Chemistry A2 were authored from the cells' own topic notes rather
than written from scratch: each of the six partition papers is one note made of an
intro, one `h3` per topic carrying that topic's statement codes, a specification
checklist, the topic note's own body, and one authored model answer for the paper.
Three practical papers (Biology AS Unit 3, Biology A2 Unit 6, Chemistry A2 Unit 6)
have no topic to compose from, so they are written for the paper and held to P4.2.
Measured: 12/12 papers at the bar, strict exit 0 in all four cells, the two wave-1
Chemistry AS rows unchanged by the re-run. **Re-cut at the planner's unit grain
(2026-11-21):** the wave-2 notes are paper-wide, and `plan-paper-waves.cjs` counts
units as (paper, topic), so it read those cells as 0 done apart from their
practical. Biology A2 was completed at that grain with four notes, one per
(paper, topic) — 69,092, 30,300, 60,576 and 48,970 characters — which takes the
cell from 1/5 to 5/5 units with the gate still at 3/3. Its superseded paper-wide
Unit 4 and Unit 5 notes (112,030 and 120,675 characters) **were removed on
2026-11-21** by `.freebuff/remove-paper-wide-notes.cjs --apply`, after the check
that decision needed. Both anchored their paper's whole statement list (46 and
44 codes), but so do the per-topic notes (46 and 44 exactly, measured as a
union), no row pointed at either (0 progress, 0 bookmarks, 0 revisions, 0 file
versions), and a block-by-block comparison against the topic notes found one
piece of teaching they alone held: a 6-mark osmoregulation model answer. That
answer now lives in the Unit 5 Respiration note (67,614 characters, 39 sections)
and in the builder's `EXTRA` map, so a rebuild keeps it; both deleted bodies are
backed up with their sha256 in `.freebuff-tmp/superseded-paper-notes/`.
Verified: gate `biology A2 --strict` 3/3, the Unit 4 and Unit 5 pages list two
notes each, the estate reads 902 materials (877 shelf, 25 paper notes), and the
counts a student sees are unchanged (Biology A2 8, estate 762/877) because those
never counted paper notes. The four older topic notes from 2026-10-18
(33,089–69,154 characters, `paper_id` null) are a different case — they are shelf
notes, so each Biology A2 topic still lists two — and were left in place.

**Biology AS at unit grain (2026-11-21).** The next wave-2 cell took the same four
steps with no new machinery: the builder's `CELLS` gained
`{ biology, AS, edexcel }` and its `MODEL` gained one worked answer per AS topic
(the cardiac cycle, a substitution mutation, meiosis, and the transpiration
stream), because the unit note is composed from the topic's own teaching plus one
model answer. Four notes were written and applied:

| Paper | Topic note | Text | h3 | li |
| --- | --- | --- | --- | --- |
| Unit 1 | Molecules, Transport and Health | 51,405 | 38 | 52 |
| Unit 1 | Membranes, Proteins, DNA and Gene Expression | 36,387 | 38 | 34 |
| Unit 2 | Cell Structure, Reproduction and Development | 36,877 | 38 | 44 |
| Unit 2 | Plant Structure and Function, Biodiversity and Conservation | 44,785 | 38 | 40 |

Measured after applying: the four unit notes alone anchor **38/38** codes of
Unit 1 and **42/42** of Unit 2 (checked as a union, without the paper-wide notes),
`gate-paper-notes.cjs biology AS --strict` reports 3/3 exit 0, and the planner
reads the cell **5/5 units** — its four per-topic units plus the existing
practical. `docs/paper-note-waves.md` now reads 22 done of 330. The superseded
paper-wide AS notes (99,485 and 92,146 characters) are still in the table, so each
AS paper page lists three notes; retiring them is the decision Biology A2's took
above, and was not part of this pass.

**Chemistry A2 at unit grain (2026-11-21), closing wave 2.** The planner's only
remaining wave-2 cell was the largest it still listed, so it was taken next: two
papers of five topics each (Unit 6 is practical and already done). Ten model
answers were written, one per topic — initial-rate orders, total entropy,
temperature and Kc, a buffer pH, the Fehling's/Tollens' distinction, cell EMF,
d-orbital splitting and ligand substitution, substitution in benzene, azo-dye
coupling, and a two-step ester synthesis — and each note composed from its own
topic shelf note. Unlike Biology, the Chemistry shelf notes are 11.6k–19.0k
characters, so these notes sit just above the bar rather than far above it:

| Paper | Topic note | Text | h3 | li |
| --- | --- | --- | --- | --- |
| Unit 4 | Kinetics | 18,988 | 13 | 64 |
| Unit 4 | Entropy and Energetics | 20,226 | 27 | 74 |
| Unit 4 | Chemical Equilibria | 16,280 | 18 | 57 |
| Unit 4 | Acid-base Equilibria | 16,591 | 11 | 71 |
| Unit 4 | Organic: Carbonyls, Carboxylic Acids and Chirality | 23,681 | 28 | 88 |
| Unit 5 | Redox Equilibria | 15,819 | 13 | 58 |
| Unit 5 | Transition Metals and their Chemistry | 22,902 | 12 | 93 |
| Unit 5 | Organic: Arenes | 13,897 | 11 | 36 |
| Unit 5 | Organic Nitrogen Compounds | 17,157 | 15 | 63 |
| Unit 5 | Organic Synthesis | 14,156 | 11 | 49 |

Measured after applying: the unit notes alone cover **87/87** codes of Unit 4 and
**75/75** of Unit 5, and their reading text meets the density floor without the
paper-wide notes behind it (95,766 vs 78,300; 83,931 vs 67,500).
`gate-paper-notes.cjs chemistry A2 --strict` reports 3/3 exit 0 and the planner
reads **11/11 units**. Wave 2 is therefore complete — 21 of 21 units across
biology AS, biology A2 and chemistry A2 — and the estate stands at 32 done of 330.
The superseded paper-wide AS and A2 notes are still in the table, as with Biology
AS above; retiring them is a separate pass.

The next cells the planner offers are wave 3's OxfordAQA units, of which
`mathematics-ial/A2/oxfordaqa` and `biology-ial/AS/oxfordaqa` are the largest at
21 units each and compose from 9.9k–16.8k character shelf notes, comfortably over
the 8,500-character bar. Note that OxfordAQA Maths A2 being green refers to the
paper gate only: the planner still reads that cell 0 of 21 units, because its
notes are paper-wide and carry no per-topic anchor. Composing surfaced two defects in the
inputs, both now handled rather than copied: thirteen syllabus statement titles
were extracted with `` `term' `` quoting, which the hygiene rule refuses outright
(the builders render a left single quote instead), and the Management-API helper
decoded each TCP chunk on its own, turning one multi-byte character into one
U+FFFD per byte (`MnO` + three U+FFFD for `MnO4-`, two for `Δ`). The second one
was intermittent: the first build of the same Chemistry A2 Unit 5 note wrote a
clean body and a later rebuild produced three U+FFFD in `MnO4-`. The helper now
concatenates Buffers and decodes once, and both builders refuse to write a note
that still carries a refused character, so a recurrence fails loudly instead of
reaching the database.

**Wave 3 (2026-11-21).** OxfordAQA International A-level Mathematics A2 is the
fifth green cell, picked as the remaining cell with the most composable papers:
three of three, 59 statements, and no practical paper to write. The composition is
the same, but the builder had `board = 'edexcel'` hardcoded in its cell query, its
module payload and its title; it now takes the board from the cell and the paper
label from the row. That matters because OxfordAQA keeps the code and the name
apart (`Paper 1` / `Pure Mathematics 3`) where an Edexcel name already begins with
its code (`Unit 1 (WBI11: …)`), so a title built from the name alone would have
dropped `Paper 1`. Measured: Paper 1 36/36 statements, 121,004 characters against
a 32,400 floor; Statistics 2 12/12, 45,862 against 10,800; Mechanics 2 11/11,
64,591 against 9,900; strict run exit 0 at 3/3. The three model answers are
authored for the paper (integration by parts, a one-tailed Poisson test, a
projectile) because the topic notes carry none. Depth here comes from the source
notes rather than from many topics: the papers group 4–12 topics but each topic
note brings its own `h3` structure, so the three notes have 199, 65 and 82
headings and 11, 10 and 16 sections at the 900-character mark against the 8
required. The six wave-2 modules rebuild byte-identical to their rows.

## Practical papers: what replaces the density floor (P4.2)

There are 13 practical papers and nine of them still owe a note (Cambridge Biology,
Chemistry and Physics Papers 5 and 6, Physics AS Paper 3, Physics A2 Paper 5,
Computer Science A2 Paper 4); the four Edexcel science practicals — Biology and
Chemistry Units 3 and 6 — have theirs. A practical
paper maps no statements by design — it examines skills, so `paper_statements`
holds nothing for it — which means the two things the ordinary gate leans on have
no input: `data-statement` coverage has no expected set, and the 900-chars-per-
statement density floor has no denominator. Until P4.2 existed the gate passed a
practical paper on the sole condition that a note row existed (`practical, no
note` was the only failure), so a 200-word page would have cleared it.

**The rule.** A practical paper's note is held to the same structural rubric as
any other paper note — 8,500 characters of reading text, at least 8 `h3` sections,
a table or 15 list items, a worked example, a mistakes section, an exam-practice
section, its own board named and no other, no hygiene violations, a non-generic
title — and to two substitutes for statement coverage:

1. **Depth, charged per section.** At least 8 sections of 900 characters each,
   the same 900 the statement floor charges per statement, now charged per
   teaching section. A total-characters bar alone cannot see the failure this
   catches: 13 headings arranged around one long appendix clears 8,500 and
   teaches once. Eight sections at 900 is 7,200, so the 8,500 house bar still
   binds, exactly as it does for an 8-statement note.
2. **No coverage claim.** Zero `data-statement` anchors. Anchoring statements on
   a paper that maps none is the false claim the scope rule exists to prevent,
   and `probe-paper-map.cjs` already reports any link on a practical paper as a
   scope finding.

The floor is measured against the one real example rather than preferred: Edexcel
Chemistry AS Unit 3 is 19,122 characters over 13 sections, its smallest section is
911, and it anchors nothing. It passes on all counts. `--self-test` adds three
cases — a practical note that passes, one that carries a `data-statement` anchor,
and a heading skeleton around one long blob — and is 11/11.

**What P4.2 does not claim.** It does not say a practical note covers the paper's
skills. Nothing in the database enumerates practical skills, so any claim to have
covered them would be prose overlap dressed as coverage. What it does say is that
the note is long enough to teach, spread across enough sections to teach more than
one thing, carries the worked-example and exam-practice sections a candidate needs,
and does not pretend to own statements it cannot own.

## What this ledger will not let me do

- Report P4.1 met on a subset. It reads every paper of every cell.
- Count a note as covering a paper because its words overlap the statement. P3.1
  reads `data-statement` attributes and compares them with `paper_statements`.
- Leave the six missing cells out of the count. P1.1 and P4.1 both enumerate 48
  cells, so a cell with no papers fails rather than disappearing.
- Charge the per-statement density floor to a paper that maps no statements, or
  pass a practical note because a row exists. P4.2 replaces the density floor with
  section depth for those papers and forbids a coverage claim they cannot make.
