# OxfordAQA Mathematics (9260) and Computer Science (9210)

Two OxfordAQA International GCSE qualifications with no content before 2026-11-01,
built the same way as the sciences: the board's own specification PDF is parsed
into topics and syllabus statements, and the notes are written against those
parsed statements rather than against a remembered syllabus.

Both qualifications are **inactive** (`subjects.is_active = false`,
`subject_levels.is_active = false`) and absent from `topicManifest.generated.ts`,
so neither appears in the catalogue, the sitemap or a student's subject picker.
Activation is a separate step, taken once the content gates pass and someone
decides the qualification should be sold.

## Source documents

| Qualification | Code | Specification | Version |
|---|---|---|---|
| International GCSE Mathematics | 9260 | `oxfordaqa-gcse-mathematics-specification.pdf` (2026/07 upload) | 5.1 |
| International GCSE Computer Science | 9210 | `oxfordaqa-gcse-computer-science-specification.pdf` (2025/02 upload) | 3.3 |

Download them, then extract the text locally — nothing was retyped:

```
cd .freebuff-tmp/oxfordaqa
pdftotext -layout maths-spec.pdf maths-spec.txt
pdftotext -layout cs-spec.pdf cs-spec.txt
node .freebuff/extract-oxfordaqa-subject.cjs maths
node .freebuff/extract-oxfordaqa-subject.cjs cs
```

The extractor writes `.freebuff/oxfordaqa-<name>-structure.json` beside the
seeder, so a fresh clone can re-seed without `pdftotext`.

## What the parse produced

| | Topics | Syllabus statements |
|---|---|---|
| Mathematics 9260 | 4 | 13 |
| Computer Science 9210 | 8 | 36 |

9260's four topics are Number, Algebra, Geometry and measures, and Statistics and
probability, with 3 to 4 statements each. 9210's eight run from Algorithms to Web
page design; Programming alone carries 13 statements, which is why that note is
the longest in the pair.

### Two things the sciences' parser could not handle

1. **The right-hand column shares a line with the heading.** `pdftotext -layout`
   prints `3.3.1 Number bases        Students should be familiar…` on one line, and
   the first version of the extractor took the whole line as the title. The
   column gap is now the cut point, and the column labels (`Additional
   information`, `Extension content`) are stripped as a second guard.
2. **One heading wraps, and only one.** 9210 prints `3.7 Relational databases and
   structured query language` with `(SQL)` on the next line. The join is limited
   to a parenthesised continuation, so no body line or column can be swallowed
   into a title. The sciences needed a broader join rule than this; do not
   generalise this one back.

### 3.5 Computer networks carries no statements

The board prints 3.5 as a single flat `Content` table with no `3.5.N` headings.
The seeder accepts that for this one section (`allowEmptySubs`) and logs it, and
the topic is created with zero `syllabus_statements` rows. Inventing codes would
put numbering in front of students that the specification never printed. The
consequence is recorded rather than hidden: `syllabus_coverage()` reports 3.5
with no statements, and a statement-coverage check has nothing to test there.

## Seeding

```
node .freebuff/seed-oxfordaqa-science.cjs maths            # writes seed-oxfordaqa-maths.sql
node .freebuff/seed-oxfordaqa-science.cjs maths --apply
node .freebuff/seed-oxfordaqa-science.cjs cs --apply
```

Idempotent on the schema's own natural keys — `subjects.slug`,
`subject_levels(subject_id, level)`, `topics(subject_level_id, slug)` and
`syllabus_statements(board, spec_code, code)` — so a re-run updates in place. The
statement code is the board's (`3.2.10`), the area is the section (`3.2`) and the
tier is recorded as `both`: 9260 prints core and extension columns on the same
page, so the tier is a property of individual content clauses rather than of a
statement, and a note covers both.

## Notes

| Subject | Notes | At the depth bar |
|---|---|---|
| Mathematics (OxfordAQA) | 4 (one per topic) | 4/4 |
| Computer Science (OxfordAQA) | 8 (one per topic) | 8/8 |

Written as `.freebuff/content-oxfordaqa-9260-*.cjs` and
`.freebuff/content-oxfordaqa-9210-*.cjs`, seeded by
`seed-oxfordaqa-9260-notes.cjs` / `seed-oxfordaqa-9210-notes.cjs` and matched on
`(topic_id, title)` so a re-run updates rather than duplicating.

Each note opens with an `<h2>` and a real introduction, carries 8 to 17 `<h3>`
sections, a worked example, a typical-mistakes section, exam-style questions and
a revision checklist. Formula notation is Unicode throughout (`πr²`, `dy/dx`,
`Δ`, `≤`), with a `where …` key under each relation, because the mark scheme
rewards the symbol and the audit rejects spelled-out notation.

Verify with:

```
node .freebuff/gate-notes-depth.cjs mathematics-oxfordaqa IGCSE --strict
node .freebuff/gate-notes-depth.cjs computer-science-oxfordaqa IGCSE --strict
node .freebuff/audit-note-formulas.cjs "Mathematics (OxfordAQA)"
node .freebuff/audit-note-formulas.cjs "Computer Science (OxfordAQA)"
```

The depth gate is scored per row against the statements attached to its topic, so
a note that ignores a board statement fails even when it is long enough. Both
gates are read-only; drafting and applying are separate steps.

## Phase 4 complete — all five qualifications activated (2026-11-01)

The activation step this page used to defer has been taken. What is true now:

| | 9201 Biology | 9202 Chemistry | 9203 Physics | 9260 Maths | 9210 Computer Science |
|---|---|---|---|---|---|
| `subjects.is_active` / `subject_levels.is_active` | true | true | true | true | true |
| Topics | 6 | 10 | 8 | 4 | 8 |
| Notes | 6 | 10 | 8 | 8 | 16 |
| Questions | 144 | 150 | 193 | 58 | 119 |
| Flashcard cards | 240 | 120 | 321 | 61 | 115 |
| Paper rows (board-linked) | 18 | 18 | 18 | 36 | 18 |
| In `topicManifest.generated.ts` | yes | yes | yes | yes | yes |

`mathematics-oxfordaqa` has four papers per May/June series (Paper 1C/2C Core,
Paper 1E/2E Extension, 80 marks each) and `computer-science-oxfordaqa` two
(Paper 1 Programming, Paper 2 Concepts and principles), both read from the
board's own specification text rather than assumed. Every `paper_url` stays
null: the rows are board links, and `pastPaperFiles.ts` now maps all five
board-qualified `subject/LEVEL/oxfordaqa` keys to their qualification pages,
each opened and confirmed 200 before being written.

Three things had to change for activation to be safe:

1. **`scripts/generate-topic-manifest.cjs` ignored `is_active`.** It selected
   every topic in the database, so regenerating the manifest while these five
   were still hidden would have published 36 hidden topics into
   `topicManifest.generated.ts`, the sitemap and the prerendered routes. It now
   filters `s.is_active and sl.is_active`.
2. **`subjectCatalogue.ts` would have invented names.** `familyOf` returned the
   slug, so copy would have read "Chemistry Oxfordaqa" beside "Chemistry" and
   counted both. A `-oxfordaqa` suffix now folds into the base family, which
   keeps the public subject list at six and leaves the picker untouched — it
   lists `subject_levels`, so both qualifications stay choosable.
3. **`public/llms.txt` must link every hub.** The SEO suite fails if a
   subject+level hub is missing, so the five IGCSE hubs were added.

Measured after activation: `npm run build` prerendered **703 study pages** and
wrote a **715-URL sitemap** (from 590 and 602), `tsc` clean, and the SEO,
global-search and past-paper suites pass 78/78.

## Not done, deliberately

- **No question bank and no flashcards** for either qualification. The sciences
  have both; these two have notes only, and a topic bank is a separate pass
  (`build-topic-bank.cjs` / `seed-topic-bank.cjs`).
- **No past-paper rows.** Board papers are linked rather than served, and the
  catalogue rows for 9260 and 9210 do not exist yet; adding them without the
  paper inventory would produce empty topic pages.
- **Still inactive.** Nothing here is reachable by a student until the subject
  and level rows are switched on.
