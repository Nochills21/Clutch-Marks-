#!/usr/bin/env node
/**
 * Seed one Edexcel International A Level cell at a time.
 *
 *   node .freebuff/seed-edexcel-alevel.cjs maths-as
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-maths-as.sql          # dry run
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-maths-as.sql --apply
 *   node .freebuff/apply-sql-file.cjs .freebuff/activate-edexcel-maths-as.sql --apply
 *
 * The subject rows (`mathematics-edexcel`, `physics-edexcel`,
 * `computer-science-edexcel`) already exist from Wave 1; this adds the AS/A2
 * levels to them. The level starts INACTIVE and is activated only after the
 * matrix, depth and board-truth gates pass. Every insert is guarded by the
 * schema's natural key, so a re-run updates in place.
 */
const fs = require("node:fs");
const path = require("node:path");

const CELLS = {
  "maths-as": {
    subjectSlug: "mathematics-edexcel",
    level: "AS",
    description: "Edexcel International A Level Mathematics (YMA01) — AS",
    code: "YMA01",
    unitCodes: ["WMA11", "WMA12", "WST01"],
    sortOrder: 2,
    topics: [
      {
        slug: "pure-mathematics-1",
        name: "Pure Mathematics 1",
        description:
          "WMA11: algebra and surds, quadratics, functions and graphs, coordinate geometry, sequences, differentiation and integration.",
        sortOrder: 1,
      },
      {
        slug: "pure-mathematics-2",
        name: "Pure Mathematics 2",
        description:
          "WMA12: proof, factor and remainder theorems, functions, exponentials and logarithms, trigonometry, differentiation and integration.",
        sortOrder: 2,
      },
      {
        slug: "statistics-1",
        name: "Statistics 1",
        description:
          "WST01: representing data, averages and spread, probability, correlation and regression, discrete random variables and the normal distribution.",
        sortOrder: 3,
      },
    ],
  },
  "maths-a2": {
    subjectSlug: "mathematics-edexcel",
    level: "A2",
    description: "Edexcel International A Level Mathematics (YMA01) — A2",
    code: "YMA01",
    unitCodes: ["WMA13", "WMA14", "WST02"],
    sortOrder: 3,
    topics: [
      {
        slug: "pure-mathematics-3",
        name: "Pure Mathematics 3",
        description:
          "WMA13: advanced functions, trigonometry, exponentials and logarithms, differentiation techniques, integration techniques and numerical methods.",
        sortOrder: 1,
      },
      {
        slug: "pure-mathematics-4",
        name: "Pure Mathematics 4",
        description:
          "WMA14: proof, partial fractions, parametric equations, sequences and series, implicit differentiation, integration and vectors.",
        sortOrder: 2,
      },
      {
        slug: "statistics-2",
        name: "Statistics 2",
        description:
          "WST02: the binomial and Poisson distributions, the normal distribution, hypothesis testing, chi-squared tests and continuous distributions.",
        sortOrder: 3,
      },
    ],
  },
  "physics-as": {
    subjectSlug: "physics-edexcel",
    level: "AS",
    description: "Edexcel International A Level Physics (YPH01) — AS",
    code: "YPH01",
    unitCodes: ["WPH11", "WPH12", "WPH13"],
    sortOrder: 2,
    topics: [
      {
        slug: "mechanics-and-materials",
        name: "Mechanics and Materials",
        description:
          "WPH11: motion, forces, momentum, energy, stress, strain and the Young modulus, with the practical skills the unit assesses.",
        sortOrder: 1,
      },
      {
        slug: "waves-and-electricity",
        name: "Waves and Electricity",
        description:
          "WPH12: wave properties, superposition, optics, electric current, circuits and electrical energy.",
        sortOrder: 2,
      },
      {
        slug: "practical-skills-1",
        name: "Practical Skills in Physics I",
        description:
          "WPH13: experimental design, measurement uncertainty, graphical analysis and the core practicals assessed in the AS year.",
        sortOrder: 3,
      },
    ],
  },
  "physics-a2": {
    subjectSlug: "physics-edexcel",
    level: "A2",
    description: "Edexcel International A Level Physics (YPH01) — A2",
    code: "YPH01",
    unitCodes: ["WPH14", "WPH15", "WPH16"],
    sortOrder: 3,
    topics: [
      {
        slug: "further-mechanics-and-fields",
        name: "Further Mechanics, Fields and Particles",
        description:
          "WPH14: circular motion, electric and magnetic fields, electromagnetic induction, and nuclear and particle physics.",
        sortOrder: 1,
      },
      {
        slug: "thermodynamics-and-cosmology",
        name: "Thermodynamics, Radiation, Oscillations and Cosmology",
        description:
          "WPH15: thermal energy, radioactive decay, simple harmonic motion, gravitational fields and the expanding universe.",
        sortOrder: 2,
      },
      {
        slug: "practical-skills-2",
        name: "Practical Skills in Physics II",
        description:
          "WPH16: advanced experimental design, uncertainty analysis, evaluating evidence and the A2 core practicals.",
        sortOrder: 3,
      },
    ],
  },
  "cs-as": {
    subjectSlug: "computer-science-edexcel",
    level: "AS",
    description: "Edexcel International A Level Computer Science (YCP01) — AS",
    code: "YCP01",
    unitCodes: ["WCP01", "WCP02"],
    sortOrder: 2,
    topics: [
      {
        slug: "principles-of-computer-science",
        name: "Principles of Computer Science",
        description:
          "WCP01: computer systems, data representation, networks and encryption, structuring data, problem solving, enabling technologies and AI.",
        sortOrder: 1,
      },
      {
        slug: "practical-programming",
        name: "Practical Programming and Problem-solving",
        description:
          "WCP02: Python 3 programming, organising and handling data, best practice, computational thinking and algorithms.",
        sortOrder: 2,
      },
    ],
  },
  "cs-a2": {
    subjectSlug: "computer-science-edexcel",
    level: "A2",
    description: "Edexcel International A Level Computer Science (YCP01) — A2",
    code: "YCP01",
    unitCodes: ["WCP03", "WCP04"],
    sortOrder: 3,
    topics: [
      {
        slug: "advanced-principles",
        name: "Advanced Principles of Computer Science",
        description:
          "WCP03: programming languages and paradigms, abstract data types, graph algorithms, assembly language and advanced problem solving.",
        sortOrder: 1,
      },
      {
        slug: "advanced-practical-programming",
        name: "Advanced Practical Programming and Problem-solving",
        description:
          "WCP04: Python 3 solutions, hash tables and graphs, object-oriented and functional code, testing and evaluation.",
        sortOrder: 2,
      },
    ],
  },
};

const key = process.argv[2];
if (!key || !CELLS[key]) {
  console.error(`usage: node .freebuff/seed-edexcel-alevel.cjs <${Object.keys(CELLS).join("|")}>`);
  process.exit(1);
}

const cell = CELLS[key];
const { topics } = cell;
const notes = require(path.join(__dirname, `content-edexcel-${key}.cjs`));

if (notes.length !== topics.length) {
  throw new Error(`${notes.length} notes for ${topics.length} topics — one note per topic is required`);
}
for (const topic of topics) {
  const hits = notes.filter((note) => note.topicSlug === topic.slug);
  if (hits.length !== 1) throw new Error(`${topic.slug} has ${hits.length} notes, expected exactly one`);
}
for (const note of notes) {
  if (!topics.some((topic) => topic.slug === note.topicSlug)) {
    throw new Error(`note ${note.topicSlug} has no topic definition`);
  }
  const opening = `${note.title} ${note.html.slice(0, 1600)}`;
  if (!/edexcel/i.test(opening)) throw new Error(`note ${note.topicSlug} does not name Edexcel in the opening`);
  if (!opening.includes(cell.code)) throw new Error(`note ${note.topicSlug} does not name ${cell.code} in the opening`);
  if (/cambridge|oxfordaqa|oxford aqa/i.test(opening)) {
    throw new Error(`note ${note.topicSlug} names another board in the opening`);
  }
  const text = note.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  if (text.length < 8500) throw new Error(`note ${note.topicSlug} has only ${text.length} characters of text`);
}

/** Dollar-quote a value with a tag the text does not contain. */
function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

const statements = [
  `-- ${cell.description}; ${topics.length} topics, ${notes.length} notes.
-- Generated by .freebuff/seed-edexcel-alevel.cjs; the level starts inactive.

begin;`,
  `insert into public.subject_levels (subject_id, level, description, is_active, sort_order, board)
select s.id, ${lit(cell.level)}, ${lit(cell.description)}, false, ${cell.sortOrder}, 'edexcel'
from public.subjects s
where s.slug = ${lit(cell.subjectSlug)}
  and not exists (
    select 1 from public.subject_levels sl
     where sl.subject_id = s.id and sl.level = ${lit(cell.level)}
  );`,
  `update public.subject_levels sl
set description = ${lit(cell.description)},
    board = 'edexcel',
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = ${lit(cell.subjectSlug)}
  and sl.level = ${lit(cell.level)};`,
];

for (const topic of topics) {
  statements.push(`insert into public.topics (subject_level_id, slug, name, description, sort_order)
select sl.id, ${lit(topic.slug)}, ${lit(topic.name)}, ${lit(topic.description)}, ${topic.sortOrder}
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
where s.slug = ${lit(cell.subjectSlug)}
  and sl.level = ${lit(cell.level)}
  and not exists (
    select 1 from public.topics t
     where t.subject_level_id = sl.id and t.slug = ${lit(topic.slug)}
  );`);
}

for (const note of notes) {
  statements.push(`with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(cell.subjectSlug)}
    and sl.level = ${lit(cell.level)}
    and t.slug = ${lit(note.topicSlug)}
), upd as (
  update public.study_materials sm
  set content = ${lit(note.html)}, material_type = 'notes', updated_at = now()
  from t
  where sm.topic_id = t.id and sm.title = ${lit(note.title)}
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, ${lit(note.title)}, ${lit(note.html)}, 'notes'
from t
where not exists (select 1 from upd);`);
}

const sql = statements.join("\n\n") + "\n\ncommit;\n";
const outSql = path.join(__dirname, `seed-edexcel-${key}.sql`);
fs.writeFileSync(outSql, sql);

const activate = `-- Activate ${cell.description} only after the matrix, depth and board-truth gates pass.
begin;
update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = ${lit(cell.subjectSlug)}
  and sl.level = ${lit(cell.level)};
commit;
`;
const outActivate = path.join(__dirname, `activate-edexcel-${key}.sql`);
fs.writeFileSync(outActivate, activate);

console.log(`built ${topics.length} topics and ${notes.length} notes, ${sql.length} chars of SQL`);
for (const note of notes) {
  const text = note.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  console.log(`  ${note.topicSlug}: ${text.length} chars text / ${note.html.length} chars HTML · ${note.title}`);
}
console.log(`wrote ${outSql} and ${outActivate}`);
