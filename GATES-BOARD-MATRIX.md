# GATES — three boards per subject and level

Programme: Mathematics, Physics, Chemistry, Biology and Computer Science at
IGCSE/AS/A2, and English at IGCSE, each under Cambridge, Edexcel and OxfordAQA.
48 cells. Established 2026-11-17 against the live database.

Each gate is observable. Runnable gates carry `CHECK:` and `EXPECT:`; a manual
gate is used only where no command can decide the outcome.

## G0.1 · Every subject_level carries a board

`subject_levels.board` exists, all 30 pre-existing rows are backfilled from their
own syllabus statements (English from its subject name), and the CHECK accepts
only `cambridge`, `edexcel`, `oxfordaqa`.

```
CHECK: node .freebuff/probe-board-matrix.cjs --spine
EXPECT: null: 0
```

Measured 2026-11-17: `subject_levels rows: 30 · with a board: 30 · null: 0`.
Dry run before apply: `dry run clean — nothing kept` (206 relations, 166
policies, 102 functions unchanged). `supabase/base.sql` regenerated and the
BEGIN…ROLLBACK smoke test passed.

## G0.2 · The matrix probe can fail

```
CHECK: node .freebuff/probe-board-matrix.cjs --self-test
EXPECT: self-test: 5/5
```

Measured: 5/5 (complete catalogue reads 48/48; a removed cell is reported; a
null board, a topic without notes and an inactive level are each refused).

## G0.3 · The board-truth probe can fail

```
CHECK: node .freebuff/probe-board-truth.cjs --self-test
EXPECT: self-test: 6/6
```

Measured: 6/6 (own board passes; a foreign board, a foreign code, no board and a
null board each fail; a comparison after the opening is allowed).

## G0.4 · The picker shows three board rows per subject

```
CHECK: "$BUN" node_modules/vitest/vitest.mjs run frontend/src/lib/subjectCards.test.ts frontend/src/lib/questionProvenance.test.ts
EXPECT: Tests  .*passed
```

Measured: 17/17. The tests cover the merged OxfordAQA row (IGCSE + IAL on one
row, both subject slugs preserved), a mixed `biology` row split into Cambridge
IGCSE and Edexcel AS, and the slug fallback for rows that predate the column.

## G0.5 · The picker is readable and operable at three boards

**Manual — the rendered check is not run.** The picker is behind the sign-in
wall, and no browser pass was made at 390 px with nine chips. The contrast
values are computed from the live HSL tokens with the WCAG relative-luminance
formula; the ring is opaque, so the token ratio is the rendered ratio.

- Board label (`text-muted-foreground`, 11 px): 5.74:1 on the card.
- Selected chip label (`text-foreground` on `bg-primary/10`): the old
  `text-primary` measured 3.08:1; the foreground token is far above the 4.5:1
  text threshold.
- Focus ring: now `ring-2 ring-foreground ring-offset-2
  ring-offset-background` — an opaque dark ring plus a 2 px background gap, so
  it is a two-tone indicator that adapts to the theme. Measured against the
  adjacent surfaces: **17.91:1** on `--background` (`40 33% 99%`) and 18.26:1 on
  `--card` (`0 0% 100%`) in light mode; 17.79:1 and 17.06:1 in dark mode; 15.53:1
  in the exam theme. The previous solid `ring-ring` (`40 92% 42%`) measured
  **2.80:1** on the same background — below the 3:1 non-text requirement, which
  is why it was replaced rather than kept.

Chips carry `cursor-pointer`, `aria-pressed` and the existing `focus-visible`
classes. A human should still open the picker to confirm the wrap at 390 px, the
200% zoom and the keyboard toggle.

## G0.6 · The shared focus ring is theme-aware across the component library and CSS fallback

Every remaining `ring-ring` in the source is replaced. The canonical treatment
is the picker's: `focus-visible:outline-none focus-visible:ring-2
focus-visible:ring-foreground focus-visible:ring-offset-2
focus-visible:ring-offset-background`. It is applied to the shadcn primitives
(button, input, textarea, password input, checkbox, radio, select, dialog,
sheet, slider, switch, tabs, toggle, badge, toast, resizable, input-otp), the
paper desk rows, the theme toggle, the downloads page and the static downloads
body. The badge, dialog, select, sheet and toast controls moved from `focus:` to
`focus-visible:` so the ring does not paint on mouse clicks, and the resizable
handle's 1 px ring was normalised to 2 px with the same 2 px offset.

The element-level `:focus-visible` fallback in `src/index.css` was the remaining
consumer of `hsl(var(--ring))`, so it inherited the classic-light failure even
after the component classes passed. It now paints `hsl(var(--foreground))` as
well; the global `--ring` accent is unchanged.

With the ring opaque, the token ratio is the rendered ratio. Measured with the
WCAG relative-luminance formula against the adjacent surfaces:

| Theme | Foreground / background | Foreground / card | Old ring / background |
| --- | --- | --- | --- |
| classic light | **17.91:1** | **18.26:1** | 2.80:1 |
| classic dark | **17.79:1** | **17.06:1** | 11.23:1 |
| studio light | **16.39:1** | **18.14:1** | 5.39:1 |
| studio dark | **16.40:1** | **15.44:1** | 5.91:1 |
| exam light | **15.53:1** | **16.77:1** | 6.90:1 |
| exam dark | **15.77:1** | **14.58:1** | 7.45:1 |

The fallback's measured ratio is the foreground column: **17.91:1** against
classic-light paper and **18.26:1** against a classic-light card. Across all six
themes the lowest is **16.39:1** (studio light, page), so every case clears 3:1
by a wide margin. The old solid ring fails only in classic light (2.80:1 on the
page, 2.85:1 on the card); the dark and skinned themes already passed, but they
now use the same foreground ring so the indicator is consistent.

`grep -rn "ring-ring" frontend/src src --include=*.tsx --include=*.ts` returns
nothing, and all 29 `ring-foreground` lines carry both `ring-offset-2` and
`ring-offset-background`. Build: `verified 2922 pages: 7 indexable, 2915
noindex`; CSS check passed with 1,871 classes, and the compiled CSS contains
`:focus-visible{outline:2px solid hsl(var(--foreground));outline-offset:2px}`.
The generated `.focus-visible\:ring-foreground:focus-visible` rule still sets
`--tw-ring-color: hsl(var(--foreground))`. Typecheck exit 0. Vitest **106/106
files and 1,044/1,044 tests passed**. No browser-rendered focus pass was run.

## G1.1 · Edexcel IGCSE English Language A (4EA1) is a real cell

```
CHECK: node .freebuff/probe-board-matrix.cjs --only english/IGCSE/edexcel
EXPECT: OK  english/IGCSE/edexcel
```

Measured: `OK english/IGCSE/edexcel — 5 topics / 5 notes`.

```
CHECK: node .freebuff/probe-board-truth.cjs --only english/IGCSE/edexcel
EXPECT: 5/5 notes name their own board and no other
```

Measured: 5/5.

## G1.2 · Those notes meet the house bar

```
CHECK: node .freebuff/gate-notes-depth.cjs english-edexcel IGCSE --strict
EXPECT: 5/5 at the bar
```

Measured: `English Language A (Edexcel) IGCSE 5/5 at the bar`; text lengths
8,538–9,555 characters.

## G1.3 · Nothing else regressed

```
CHECK: "$BUN" node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
EXPECT: exit 0
```

Measured: exit 0.

```
CHECK: "$BUN" node_modules/vitest/vitest.mjs run
EXPECT: Tests  .*passed
```

Measured: 106 files, 1,044 tests passed.

```
CHECK: npm run build
EXPECT: built in|verified
```

Measured: `verified 2776 pages: 7 indexable, 2769 noindex`; CSS class check
passed. The 2,776 is 2,760 + five topic pages + one hub.

## Wave 1 · the five Edexcel IGCSE cells

Each cell now carries the specification's full numbered topic list, taken from
the Pearson contents pages: 4MA1 **6**, 4PH1 **8**, 4CH1 **4**, 4BI1 **5**, 4CP0
**6** — **29 topics**. The four-strand seed rows were renamed in place, so their
notes and syllabus statements stayed attached to the same topic id, and the nine
topics the seed never had were added with a new note. The lists live in
`.freebuff/edexcel-igcse-spec.cjs`; `probe-board-matrix.cjs` now requires that
manifest for these five cells and refuses a cell with a missing or extra topic,
so the old four-topic seed can no longer pass as coverage.

| Cell | Topics | Notes | Depth | Board truth | Matrix |
| --- | --- | --- | --- | --- | --- |
| mathematics/IGCSE/edexcel (4MA1) | 6 | 6 | 6/6 | 6/6 | OK |
| physics/IGCSE/edexcel (4PH1) | 8 | 8 | 8/8 | 8/8 | OK |
| chemistry/IGCSE/edexcel (4CH1) | 4 | 4 | 4/4 | 4/4 | OK |
| biology/IGCSE/edexcel (4BI1) | 5 | 5 | 5/5 | 5/5 | OK |
| computer-science/IGCSE/edexcel (4CP0) | 6 | 6 | 6/6 | 6/6 | OK |

All twenty-nine notes are 10,341–14,501 characters of text, clear the house bar,
and name Edexcel and their own 4MA1/4PH1/4CH1/4BI1/4CP0 code in the opening with
no other board. The two cells whose subject already existed (`chemistry`,
`biology`) reuse that subject and add an IGCSE level; the other three add a new
`-edexcel` subject row. Every level was seeded inactive and gated; the levels
were already active from Wave 1.

**Statement coverage.** The **101 synthetic, note-shaped rows were deleted** and
replaced with **719 statements taken from the Pearson specifications**: 4MA1 191,
4PH1 112, 4CH1 182, 4BI1 172, 4CP0 62. Physics, Chemistry, Biology and Computer
Science use one row per official numbered point, including the `P`/`C`/`B`
extension points. 4MA1 uses one row per official lettered statement. The split
replaced the 33 combined Maths summaries with 191 rows: 137 Foundation and 54
Higher. Pearson reuses the same number and letter in both tiers, so the table's
unique `(board, spec_code, code)` key is satisfied by a tier suffix — `1.3.A-F`
for Foundation, `1.3.A-H` for Higher — and the `tier` column carries the board's
tier name. The suffix is not part of Pearson's code. The seeder's note-evidence
pre-check is gone, so a statement is stored even when its note does not contain
its words.

The depth gate now scores every row and prints the real gaps on the group line:

| Cell | Statements | Not evidenced |
| --- | --- | --- |
| 4MA1 | 191 | 37 |
| 4PH1 | 112 | 4 |
| 4CH1 | 182 | 28 |
| 4BI1 | 172 | 31 |
| 4CP0 | 62 | 13 |
| **Total** | **719** | **113** |

All five cells still pass the depth bar because its documented coverage rule
fails a note only when it misses more than half its own statements. The gaps are
not hidden: the gate now appends a per-subject count (`37/191` for Maths,
`4/112` for Physics, and so on; `113/719` across the five). The largest are
Maths Numbers and the number system 17/65, Maths Geometry and trigonometry
13/57, Biology Structure and functions 20/95 (`2.6B, 2.26, 2.28, 2.30, 2.31 …`),
Chemistry Principles 11/60 and Inorganic 11/50, and Biology Reproduction 10/39.
No question links were lost: **0 questions** referenced the 33 deleted Maths
rows. The nine newly added topics still have no statements, including the two
Maths topics `sequences-functions-and-graphs` and
`vectors-and-transformation-geometry`; this pass covers the twenty topics named
in the request. The SQL was dry-run first (`dry run clean — nothing kept`) and
then applied.

### Wave 1 gate commands and measured output

```
node .freebuff/probe-board-matrix.cjs --only mathematics/IGCSE/edexcel
OK   mathematics/IGCSE/edexcel — 6 topics / 6 notes

node .freebuff/gate-notes-depth.cjs mathematics-edexcel IGCSE --strict
Mathematics A (Edexcel) IGCSE  6/6 at the bar · 37/191 statements not evidenced

node .freebuff/probe-board-truth.cjs --only mathematics/IGCSE/edexcel
mathematics/IGCSE/edexcel — 6 notes, 0 wrong-board
```

The same three commands pass for physics (8/8), chemistry (4/4), biology (5/5)
and computer science (6/6) with the corresponding keys and subject slugs. The
whole Wave 1 set is green; the matrix still reports **42/48** because the six
unrelated Wave 2 cells below are missing, not because of these five.

The manifest regeneration grew the site from 397 to **406 topics (338 with
statements)**. Build: `verified 2922 pages: 7 indexable, 2915 noindex`;
1,871 CSS classes. Typecheck exit 0. Vitest: **106/106 files and 1,044/1,044
tests passed**.

## Wave 2 · the six Edexcel International A Level cells

Each cell seeds the assessed units, not the full specification topic list. The
matrix gate requires every seeded topic to have notes; it does not require the
seed to enumerate every specification topic. Full-spec topic coverage remains
distinct work.

| Cell | Topics | Notes | Depth | Board truth | Matrix |
| --- | --- | --- | --- | --- | --- |
| mathematics/AS/edexcel (YMA01, WMA11/WMA12/WST01) | 3 | 3 | 3/3 | 3/3 | OK |
| mathematics/A2/edexcel (YMA01, WMA13/WMA14/WST02) | 3 | 3 | 3/3 | 3/3 | OK |
| physics/AS/edexcel (YPH01, WPH11–WPH13) | 3 | 3 | 3/3 | 3/3 | OK |
| physics/A2/edexcel (YPH01, WPH14–WPH16) | 3 | 3 | 3/3 | 3/3 | OK |
| computer-science/AS/edexcel (YCP01, WCP01/WCP02) | 2 | 2 | 2/2 | 2/2 | OK |
| computer-science/A2/edexcel (YCP01, WCP03/WCP04) | 2 | 2 | 2/2 | 2/2 | OK |

All sixteen notes are 12,852–22,412 characters of text, clear the house bar,
and name Edexcel and their own YMA01/YPH01/YCP01 code in the opening with no
other board. The three subjects already existed from Wave 1; each AS/A2 level
was seeded inactive, dry-run and applied, gated, then activated separately.

### Wave 2 gate commands and measured output

```
node .freebuff/probe-board-matrix.cjs --only mathematics/AS/edexcel
OK   mathematics/AS/edexcel — 3 topics / 3 notes

node .freebuff/gate-notes-depth.cjs mathematics-edexcel AS --strict
Mathematics A (Edexcel) AS  3/3 at the bar

node .freebuff/probe-board-truth.cjs --only mathematics/AS/edexcel
mathematics/AS/edexcel — 3 notes, 0 wrong-board
```

The same three commands return 3/3 and 0 wrong-board for mathematics A2,
physics AS, physics A2, and 2/2 for computer-science AS and A2. Every seed SQL
file was dry-run first (`dry run clean — nothing kept`) and applied only after
the dry run.

### Wave 2 build, manifest and tests

```
CHECK: node scripts/generate-topic-manifest.cjs
EXPECT: wrote .* topics
```

Measured: `wrote 397 topics ... (318 with statements)` — 16 more than the 381 at
Wave 1 close. `public/llms.txt` gained one Edexcel International A Level line
with the six AS/A2 hub links.

```
CHECK: npm run build
EXPECT: verified .* pages
```

Measured: `verified 2922 pages: 7 indexable, 2915 noindex`; CSS check passed
with 1,871 classes. Typecheck exit 0. Vitest: **106/106 files and 1,044/1,044
tests passed** on the parallel run; the former 15 s timeout in
`seoConsistency.test.ts` is fixed by reading the pages with bounded-concurrency
async I/O instead of a synchronous loop that blocked the timer.

## Measured state at Wave 2 close (2026-11-17)

- Matrix: **42/48 cells covered · 6 missing** — the six Edexcel International
  A Level cells now pass.
- Depth: **356/406 notes at the bar · 50 below** (the same legacy debt:
  Chemistry IAL 34, Maths IAL 10, Physics IAL 6).
- Board truth: **313/406 notes name their own board and no other**. The 93
  failures are unchanged in kind: **42 are wrong-board** and **51 are
  board-agnostic** (mostly legacy Cambridge notes that never name a board).
  These are Wave 3 repair work; all 29 Wave 1 notes pass.
- The remaining 6 cells: Chemistry Cambridge AS/A2, Biology Cambridge AS/A2,
  and Computer Science OxfordAQA AS/A2.
- The picker's board labels are driven by the cell, which fixes the eight cells
  that advertised the wrong board before this change (maths ×3, physics ×3,
  biology IGCSE, chemistry IGCSE).

## Wave ledger

| Wave | Cells | State |
| --- | --- | --- |
| 0 | spine + english/IGCSE/edexcel | **done** except G0.5 (rendered measurement, not run) |
| 1 | Edexcel IGCSE: maths, physics, chemistry, biology, computer-science | **done** — 5 cells, 20 notes, four strands each |
| 2 | Edexcel A-level: maths IAL AS/A2, physics AS/A2, computer-science AS/A2 | **done** — 6 cells, 16 notes, all three gates |
| 3 | Cambridge A-level: chemistry 9701 AS/A2, biology 9700 AS/A2, + CS 9618 / Physics AS board repairs | not started |
| 4 | OxfordAQA IAL Computer Science 9645 AS/A2 + 50 Oxford IAL notes to the bar | not started |
| 5 | close-out: manifest, copy, build, route health | not started |
