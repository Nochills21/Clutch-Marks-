# PLAN: a specification per paper, and a note per paper

Written 2026-11-20. Every number in the first section was read from the live
database this session.

## What was measured before planning

| Measure | Value |
| --- | --- |
| Board cells (`subject_levels` with a `board`) | 42 of 48 |
| Missing cells | Chemistry AS/A2 Cambridge, Biology AS/A2 Cambridge, Computer Science AS/A2 OxfordAQA |
| Topics | 406 |
| Notes (`study_materials.material_type = 'notes'`) | 406, one per topic |
| Syllabus statements | 2,086 |
| Cells with at least one statement | 33 of 42 |
| Cells with zero statements | 9 |
| Past papers | 2,003 |
| Distinct raw `past_papers.paper_number` strings | 41 |
| Cells with no past papers at all | 11 |

`node .freebuff/probe-board-matrix.cjs` reports **42/48 cells covered** and names
the six missing ones. `GATES-BOARD-MATRIX.md` records how the 42 got there.

The nine cells with no statements are: Edexcel AS and A2 Computer Science, all
three English cells (Cambridge First Language, Edexcel Language A, OxfordAQA
ESL), and Edexcel AS and A2 Mathematics and Physics. Ten of the 42 cells have no
past papers.

## What the request means in this codebase

The request is three things stacked:

1. For each board, each subject, each level, and each paper, extract the
   specification content that paper examines.
2. Craft a note per paper.
3. Make each paper's note cover that paper's specification.

Points 1 and 3 are new. Point 2 exists today only in topic form: a note per
topic, not per paper.

Three schema facts constrain all of it:

- `syllabus_statements` has `board`, `spec_code`, `level`, `code`, `title`,
  `area`, `tier`, `subject_level_id` and `topic_id`. It has **no paper column**.
- `study_materials` has `topic_id`, `title`, `content`, `material_type`. It has
  **no paper column**.
- `PLAN-NOTES.md` records that paper membership was deliberately derived from
  `past_papers.topic_id` rather than stored, and that derivation only works where
  the archive holds papers. That covers 31 cells, and the archive carries 41 raw
  paper strings for what are four or five papers in most qualifications.

So "the specification in Paper 3" cannot be answered by the database today, and
cannot be answered for ten cells by the archive either. Paper has to become a
real row before a note can belong to one.

## The decision that shapes everything: does a paper own content?

The boards do not publish papers the same way, and this is the finding that
should decide the design rather than any preference of mine.

**Papers that partition the content.** Edexcel International A Level units
(Unit 1 topics 1 and 2, Unit 2 topics 3 and 4), Edexcel IAL Mathematics modules
(P1, P2, S1, M1, P3, S2), Cambridge 9709 (P1 pure, P3 pure, S1, S2, M1),
Cambridge 9702 and 9701 and 9700 (P1 to P5), Cambridge 9618 (P1 to P4), OxfordAQA
International A Level (Paper 1, Paper 2, synoptic Paper 3). Here each paper
examines a distinct subset, and a paper note is genuinely a different note from
its siblings.

**Papers that do not partition the content.** Cambridge IGCSE Physics 0625
(P2 and P4 both examine the whole syllabus; P2 is multiple choice, P4 is
structured), Chemistry 0620 and Biology 0610 the same, Computer Science 0478
(P1 and P2 both cover everything), English 0500 (P1 reading, P2 writing, same
skill set examined twice). Edexcel IGCSE 4PH1, 4CH1, 4BI1 and 4MA1 (two papers
over the same specification, the second more demanding). OxfordAQA IGCSE
qualifications (Paper 1 and Paper 2 over the same content, Paper 2 harder).

For the second group, a note per paper is either a duplicate of its sibling or a
difference in demand alone. Doing it literally would double the IGCSE estate for
no teaching gain, and it would make the coverage report meaningless because every
statement would sit in two papers.

So a paper needs a `scope`:

- `partition`: the paper owns a subset. Each statement belongs to exactly one
  paper.
- `whole-spec`: the paper examines everything at its own demand. Every statement
  belongs to it, and papers that share a statement are siblings, not duplicates.

`paper_statements` carries that link explicitly, with `role` = `owns` or
`whole-spec`, so a query can tell "only Paper 3 asks this" from "every paper
asks this".

## Approaches

### A. Paper as a first-class row, notes attached to it (recommended)

New `spec_papers` table (one row per paper of a qualification), new
`paper_statements` join, and a nullable `study_materials.paper_id`. Paper notes
are written per paper and carry one `<h3 data-statement="<code>">` per statement
the paper examines, so coverage is read off the markup instead of guessed from
word overlap.

Cost: a migration, a registry per qualification, an extractor run per spec, and
~126 new notes. Benefit: the claim "this note covers every point in Paper 3" is a
query, the report works for cells with no past papers, and the shelf can list
papers without depending on the archive.

### B. Keep deriving paper membership from `past_papers`

No schema change. Extend the existing manifest so each paper lists its
statements through its topics, and generate a per-paper digest from the topic
notes already written.

Cost: small, days not weeks. Fails the request twice over: ten cells have no
papers, and a digest of existing notes is a table of contents, not a note crafted
for a paper. `docs/notes-depth.md` rejected that shape for topic notes already.

### C. Paper overview note beside the topic notes

Keep topic notes as the teaching unit and add one paper-overview note per paper:
what the paper asks, in the board's order, with the traps and timing.

Cost: ~126 shorter notes (3,000 to 5,000 characters), no duplication of teaching
content. Cheapest honest option. Weakness: at that length a paper covering 60
statements gets about 60 characters per statement, which does not cover the
specification in any sense a student or an inspector would accept.

### D. Re-key content to papers instead of topics

Each paper becomes a topic and the topic layer is retired.

Cost: destructive. It would strand 406 notes, 2,086 statements, the question
banks, the flashcard decks and every student's progress rows. Not recommended.

## Recommended approach

A, with one refinement from C: **one note per paper where the paper owns its
content, one note per paper *group* where the board examines the same content at
a higher demand.** A Cambridge IGCSE Physics cell then has P2 and P4 pointing at
one note (both `whole-spec`), and P6 (practical skills) at its own. An Edexcel
IAL Chemistry cell has five distinct unit notes.

That gives an honest count rather than a literal one. Provisional target, to be
replaced by the extractor's own figures in G2:

| Family | Papers |
| --- | --- |
| Cambridge IGCSE (6 subject cells) | 26 |
| Cambridge AS/A2 (5 subject cells, 9 levels) | 24 |
| Edexcel IGCSE (6 cells) | 12 |
| Edexcel International A Level (5 subjects, 10 levels) | 28 |
| OxfordAQA IGCSE (6 cells) | 12 |
| OxfordAQA International A Level (5 subjects, 10 levels) | 24 |
| **Total** | **~126** |

Under the refinement the note count is lower, roughly 85 to 95, because the
whole-spec IGCSE pairs share one note. At 8,500 characters minimum and the depth
bar's 36 sections, that is still 0.7 to 1.5 million characters of new content to
the same standard as the 406 notes that exist. It is a programme of the same size
as the one in `GATES-BOARD-MATRIX.md`, not a single pass.

## Schema

```sql
create table public.spec_papers (
  id uuid primary key default gen_random_uuid(),
  subject_level_id uuid not null references public.subject_levels(id) on delete cascade,
  code text not null,            -- 'Paper 3', 'Unit 4 (WCH14/01)', 'P2'
  name text not null,            -- 'Pure Mathematics 3', 'Physics Unit 4'
  scope text not null,           -- 'partition' | 'whole-spec'
  tier text,                     -- 'Core' | 'Extended' | 'Foundation' | 'Higher' | null
  duration_minutes int,
  marks int,
  weight_percent numeric,
  spec_url text not null,
  syllabus_years text,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (subject_level_id, code)
);

create table public.paper_statements (
  paper_id uuid not null references public.spec_papers(id) on delete cascade,
  statement_id uuid not null references public.syllabus_statements(id) on delete cascade,
  role text not null,            -- 'owns' | 'whole-spec'
  primary key (paper_id, statement_id)
);

alter table public.study_materials
  add column paper_id uuid references public.spec_papers(id) on delete set null;
```

Read access follows `subject_levels` (public content, readable signed in).
Writes stay admin-only through `public.is_admin(auth.uid())`, per the AAL2 rule
in AGENTS.md. `frontend/src/integrations/supabase/types.ts` gets the new shapes
by hand, and `supabase/base.sql` is regenerated after the migration.

## Coverage is read from the note, not guessed

The existing depth gate checks statement coverage by looking for the statement's
words in the body, and `GATES-BOARD-MATRIX.md` records what that costs: 113 of
719 Edexcel IGCSE statements are "not evidenced" while every note passes. As a
coverage claim that is too weak to publish.

A paper note instead carries its statements as structure:

```html
<h3 data-statement="9709 3.8">Differential equations</h3>
```

`gate-paper-notes.cjs` extracts every `data-statement` value, compares it with
`paper_statements` for that paper, and fails on a missing statement, an invented
code, a code from another board, or a section shorter than its share of the note.
That makes "this note covers Paper 3's specification" a parse, not a similarity
score, and it fails honestly when a note is padded instead of written.

## Phases

Each phase has a gate in `GATES-PAPER-SPECS.md`. Nothing in a later phase starts
before its predecessor's gate is measured.

| Phase | Work | Ends when |
| --- | --- | --- |
| P0 | Migration, types, base.sql regeneration, empty tables | dry run clean, base.sql smoke test passes |
| P1 | `spec-papers.cjs` registry: every cell's papers, with source URL, scope, tier, and the board's own paper codes | registry resolves a paper list for all 42 cells, and names what the 6 missing cells will need |
| P2 | Extractor: paper to statement map per qualification, written to `spec_papers` and `paper_statements` | every statement sits in exactly one `owns` paper or in every `whole-spec` paper of its cell; zero orphans |
| P3 | `gate-paper-notes.cjs` with `--self-test`, and one exemplar cell end to end (Edexcel IAL Chemistry AS, four units, already has 157 statements) | exemplar notes at the bar, coverage exact, board truth clean |
| P4 | Waves by family: Edexcel IAL, OxfordAQA IAL, Cambridge AS/A2, then the IGCSE families | every paper of every cell has a note that passes P3's gate |
| P5 | Shelf and report: papers listed on the subject hub, admin coverage report per paper, manifest and prerender | built app lists each cell's papers and opens a paper note; route health clean |

The six missing cells are their own wave inside P1 and P4, because a paper cannot
hang off a `subject_level` that does not exist. Chemistry and Biology Cambridge
AS/A2 (9701, 9700) and Computer Science OxfordAQA AS/A2 (9645) each need the cell,
its topics, its statements and then its paper notes.

## What I will not do without being asked

- Publish anything. The migration is applied to the live database, which is
  production, so it gets the dry run and the operator's `--apply`, not a push.
- Delete or rewrite the 406 topic notes. Paper notes sit beside them; the topic
  note stays the teaching unit until someone decides otherwise.
- Claim coverage the gate cannot see. Where a paper's statement list is
  incomplete, the note says so and the report shows the gap.

## Measured progress, 2026-11-20

P0 to P3 of the phase table were built and measured the same day the plan was
written, after the three approach decisions were taken.

| Piece | State |
| --- | --- |
| Migration `20261120120000_spec_papers` | applied after a clean dry run (29 statements, rollback verified) |
| Migration `20261120120500_spec_papers_spec_url_nullable` | applied; a paper row may record no source until its PDF is read |
| `supabase/base.sql` | regenerated, 65 tables, smoke test passed |
| `spec_papers` rows | 89, across 31 cells |
| `paper_statements` links | 3,969 |
| `gate-paper-notes.cjs --self-test` | 8/8, each rule rejected in turn |
| `probe-paper-map.cjs --self-test` | 7/7 |
| Live paper map | 103 unplaced and 86 duplicate statements, all in the archive-derived Cambridge and OxfordAQA cells |
| Paper notes written | 5: all of Edexcel IAL Chemistry AS Unit 1, 93,289 characters, 78/78 statements anchored |

### The authoring unit is (paper, topic), not paper

Measuring the exemplar cell changed the design in one place. Edexcel IAL
Chemistry AS carries **157 statements in two assessed units**, 78 and 79. A
single note per unit would need about 70,000 characters to clear the
characters-per-statement floor, which is a booklet, not a revision page. The
statement density per topic is 6 to 28, which is exactly the band the house notes
already occupy (8,500 to 26,000 characters).

So a paper note is scoped to **one topic within one paper**, and it carries both
`paper_id` and `topic_id`. Coverage is then judged per paper over the union of its
notes: Unit 1 passes when its five topic notes together anchor all 78 statements.
This costs nothing in the schema and it keeps every note inside the depth band.

It also means the estate target is larger than the paper count: about 600
(paper, topic) notes for the 42 existing cells, many of which can start from the
topic note that already exists and add paper framing plus statement anchors.

## The open decision

Approach A with the whole-spec refinement is what I recommend. It changes the
build in four ways that are hard to reverse later: a schema migration, ~90 notes
instead of ~126, paper notes that coexist with topic notes rather than replacing
them, and an estate-wide authoring programme rather than one pass. Those are the
four things worth your answer before I write the migration.
