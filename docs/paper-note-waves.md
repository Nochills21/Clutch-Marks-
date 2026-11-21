# Paper-note waves

Generated 2026-11-21 by `node .freebuff/plan-paper-waves.cjs --write` from the live
database. Regenerate it rather than editing it: a count nobody produced is a count nobody can trust.

A note unit is one authoring pass. It is one note per (paper, topic) where a paper owns
part of the specification, one note per topic where the board examines the whole
specification on each paper (the IGCSE pairs therefore share a note), and one note per
practical paper. A cell marked blocked needs map or cell work before any note can start.

A blocked cell's unit count is provisional: duplicate paper links inflate it, and the
number will fall once the map is repaired. It is shown rather than hidden so the shape of
the work is visible, not so it can be added to a total and called progress.

**330 units across 48 cells: 11 done, 319 remaining. Of the remainder, 300 can start from an existing topic note, 7 need authoring fresh, and 12 are practical papers. 17 cells are blocked.**

## Waves

| Wave | Batch | Cells | Units | Done | Remaining | From a topic note | Fresh | Practical |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| 1 | Finish the exemplar cell | 1 | 11 | 11 | 0 | 0 | 0 | 0 |
| 2 | Edexcel International A Level sciences with an exact unit map | 3 | 21 | 0 | 21 | 18 | 0 | 3 |
| 3 | OxfordAQA International A Level with an exact unit map | 6 | 92 | 0 | 92 | 92 | 0 | 0 |
| 4 | Edexcel IAL Mathematics modules | 0 | 0 | 0 | 0 | 0 | 0 | 0 |
| 5 | Cambridge IGCSE: whole specification on every paper | 5 | 80 | 0 | 80 | 74 | 0 | 6 |
| 6 | Edexcel IGCSE: whole specification on every paper | 5 | 20 | 0 | 20 | 20 | 0 | 0 |
| 7 | OxfordAQA IGCSE: whole specification on every paper | 5 | 35 | 0 | 35 | 35 | 0 | 0 |
| 8 | Cambridge AS and A2: map rebuilt from syllabus sections | 6 | 71 | 0 | 71 | 61 | 7 | 3 |
| 9 | Cannot produce a unit yet: cell, map or statement missing | 17 | 0 | 0 | 0 | 0 | 0 | 0 |

## Wave 1: Finish the exemplar cell

Edexcel IAL Chemistry AS has Unit 1 at the bar, so the remaining units reuse the same shape and the same gate.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chemistry | edexcel | AS | 3 | 10 | 157 | 11 | 11 | 0 | 0 | 0 | 0 |  |

## Wave 2: Edexcel International A Level sciences with an exact unit map

paper-units.cjs maps every topic to its unit, so the paper boundary is already decided.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology | edexcel | A2 | 3 | 4 | 90 | 5 | 0 | 4 | 0 | 1 | 5 |  |
| biology | edexcel | AS | 3 | 4 | 80 | 5 | 0 | 4 | 0 | 1 | 5 |  |
| chemistry | edexcel | A2 | 3 | 10 | 162 | 11 | 0 | 10 | 0 | 1 | 11 |  |

## Wave 3: OxfordAQA International A Level with an exact unit map

ial-units.cjs maps topic sections to Paper 1, 2 and the synoptic 3 for Biology, Mathematics and Physics.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology-ial | oxfordaqa | A2 | 3 | 18 | 43 | 16 | 0 | 16 | 0 | 0 | 16 |  |
| biology-ial | oxfordaqa | AS | 2 | 22 | 50 | 21 | 0 | 21 | 0 | 0 | 21 |  |
| mathematics-ial | oxfordaqa | A2 | 3 | 21 | 59 | 21 | 0 | 21 | 0 | 0 | 21 |  |
| mathematics-ial | oxfordaqa | AS | 2 | 17 | 46 | 17 | 0 | 17 | 0 | 0 | 17 |  |
| physics-ial | oxfordaqa | A2 | 3 | 7 | 26 | 7 | 0 | 7 | 0 | 0 | 7 |  |
| physics-ial | oxfordaqa | AS | 2 | 10 | 38 | 10 | 0 | 10 | 0 | 0 | 10 |  |

## Wave 4: Edexcel IAL Mathematics modules

P1 to M2 are mapped in TOPIC_MODULES and the modules partition cleanly.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |

## Wave 5: Cambridge IGCSE: whole specification on every paper

One note per topic serves its whole-spec paper group, so the count is the topic count and the existing topic note is the starting point.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology | cambridge | OL | 6 | 21 | 61 | 23 | 0 | 21 | 0 | 2 | 23 |  |
| chemistry | cambridge | OL | 6 | 12 | 49 | 14 | 0 | 12 | 0 | 2 | 14 |  |
| computer-science | cambridge | OL | 2 | 11 | 24 | 11 | 0 | 11 | 0 | 0 | 11 |  |
| mathematics | cambridge | OL | 4 | 20 | 72 | 20 | 0 | 20 | 0 | 0 | 20 |  |
| physics | cambridge | OL | 6 | 10 | 24 | 12 | 0 | 10 | 0 | 2 | 12 |  |

## Wave 6: Edexcel IGCSE: whole specification on every paper

Two papers over one specification per subject, so one note per topic covers both.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology | edexcel | IGCSE | 2 | 5 | 172 | 4 | 0 | 4 | 0 | 0 | 4 |  |
| chemistry | edexcel | IGCSE | 2 | 4 | 182 | 4 | 0 | 4 | 0 | 0 | 4 |  |
| computer-science-edexcel | edexcel | IGCSE | 2 | 6 | 62 | 4 | 0 | 4 | 0 | 0 | 4 |  |
| mathematics-edexcel | edexcel | IGCSE | 4 | 6 | 191 | 4 | 0 | 4 | 0 | 0 | 4 |  |
| physics-edexcel | edexcel | IGCSE | 2 | 8 | 112 | 4 | 0 | 4 | 0 | 0 | 4 |  |

## Wave 7: OxfordAQA IGCSE: whole specification on every paper

Paper 1 and Paper 2 examine the same content with Paper 2 harder, so one note per topic serves both.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| biology-oxfordaqa | oxfordaqa | IGCSE | 2 | 6 | 29 | 6 | 0 | 6 | 0 | 0 | 6 |  |
| chemistry-oxfordaqa | oxfordaqa | IGCSE | 2 | 10 | 30 | 10 | 0 | 10 | 0 | 0 | 10 |  |
| computer-science-oxfordaqa | oxfordaqa | IGCSE | 2 | 8 | 36 | 7 | 0 | 7 | 0 | 0 | 7 |  |
| mathematics-oxfordaqa | oxfordaqa | IGCSE | 4 | 4 | 13 | 4 | 0 | 4 | 0 | 0 | 4 |  |
| physics-oxfordaqa | oxfordaqa | IGCSE | 2 | 8 | 33 | 8 | 0 | 8 | 0 | 0 | 8 |  |

## Wave 8: Cambridge AS and A2: map rebuilt from syllabus sections

Each statement is now owned by the paper that examines its syllabus section, so the paper boundary is decided and the notes can follow it.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| computer-science | cambridge | A2 | 2 | 12 | 15 | 10 | 0 | 6 | 3 | 1 | 10 |  |
| computer-science | cambridge | AS | 2 | 9 | 29 | 9 | 0 | 9 | 0 | 0 | 9 |  |
| mathematics | cambridge | A2 | 2 | 20 | 14 | 14 | 0 | 13 | 1 | 0 | 14 |  |
| mathematics | cambridge | AS | 4 | 19 | 24 | 17 | 0 | 15 | 2 | 0 | 17 |  |
| physics | cambridge | A2 | 2 | 11 | 44 | 11 | 0 | 10 | 0 | 1 | 11 |  |
| physics | cambridge | AS | 3 | 10 | 32 | 10 | 0 | 8 | 1 | 1 | 10 |  |

## Wave 9: Cannot produce a unit yet: cell, map or statement missing

These need map or cell work before any note can be authored. Listed so the gap is visible, never so it is counted as progress.

| Cell | Board | Level | Papers | Topics | Statements | Units | Done | From a topic note | Fresh | Practical | Remaining | Blocked by |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| chemistry-ial | oxfordaqa | A2 | 0 | 18 | 37 | 0 | 0 | 0 | 0 | 0 | 0 | no papers seeded |
| chemistry-ial | oxfordaqa | AS | 0 | 16 | 50 | 0 | 0 | 0 | 0 | 0 | 0 | no papers seeded |
| computer-science-edexcel | edexcel | A2 | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| computer-science-edexcel | edexcel | AS | 0 | 2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| english-as-a-second-language-oxford | oxfordaqa | IGCSE | 0 | 9 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: skill-based notes, not counted here |
| english-edexcel | edexcel | IGCSE | 0 | 5 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: skill-based notes, not counted here |
| english-first-language-cambridge | cambridge | IGCSE | 0 | 6 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: skill-based notes, not counted here |
| mathematics-edexcel | edexcel | A2 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| mathematics-edexcel | edexcel | AS | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| physics-edexcel | edexcel | A2 | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| physics-edexcel | edexcel | AS | 0 | 3 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | no syllabus statements: specification not extracted |
| chemistry | cambridge | AS | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
| chemistry | cambridge | A2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
| biology | cambridge | AS | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
| biology | cambridge | A2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
| computer-science | oxfordaqa | AS | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
| computer-science | oxfordaqa | A2 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | 0 | cell does not exist |
