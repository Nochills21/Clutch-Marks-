#!/usr/bin/env node
/**
 * Seed one Edexcel International GCSE cell at a time.
 *
 *   node .freebuff/seed-edexcel-igcse.cjs mathematics
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-mathematics.sql          # dry run
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-mathematics.sql --apply  # writes
 *   node .freebuff/apply-sql-file.cjs .freebuff/activate-edexcel-mathematics.sql --apply
 *
 * The level is created INACTIVE and activated only after `probe-board-matrix
 * --only`, `gate-notes-depth` and `probe-board-truth --only` all pass. Every
 * insert is guarded by the schema's own natural key, so a re-run updates in
 * place instead of adding a second copy.
 *
 * `chemistry` and `biology` already exist with Edexcel AS/A2 rows; their IGCSE
 * level is added to the existing subject rather than creating a second subject
 * row. The subject's own name and description are left untouched in that case.
 *
 * Topic lists come from `edexcel-igcse-spec.cjs` (the Pearson contents pages).
 * A topic with `previousSlug` renames the four-strand seed row in place, so its
 * notes and syllabus statements keep the same topic id.
 */
const fs = require("node:fs");
const path = require("node:path");
const SPEC = require("./edexcel-igcse-spec.cjs");

const LABELS = {
  mathematics: "Mathematics A",
  physics: "Physics",
  chemistry: "Chemistry",
  biology: "Biology",
  "computer-science": "Computer Science",
};

// Subject/level metadata only. The `topics` arrays still inside these objects
// are the original four-strand seed and are not read; SPEC.TOPICS is the
// authoritative list. They are left untouched rather than rewritten in the same
// change that replaces their contents in the database.
const CELLS = {
  mathematics: {
    file: "maths",
    subject: {
      slug: "mathematics-edexcel",
      name: "Mathematics A (Edexcel)",
      description:
        "Edexcel International GCSE Mathematics A (4MA1): numbers, equations, sequences and graphs, geometry, vectors and transformations, statistics and probability.",
      icon: "Sigma",
      color: "primary",
      sortOrder: 31,
      existing: false,
    },
    level: {
      level: "IGCSE",
      description: "Edexcel International GCSE Mathematics A (4MA1)",
      board: "edexcel",
      sortOrder: 1,
    },
    code: "4MA1",
    topics: [
      {
        slug: "number-and-ratio",
        name: "Number and Ratio",
        description:
          "4MA1 number: rounding and bounds, fractions and percentages, ratio and proportion, standard form and surds.",
        sortOrder: 1,
      },
      {
        slug: "algebra-and-sequences",
        name: "Algebra and Sequences",
        description:
          "4MA1 algebra: expressions, equations, inequalities, simultaneous and quadratic equations, sequences, functions and proof.",
        sortOrder: 2,
      },
      {
        slug: "geometry-and-trigonometry",
        name: "Geometry and Trigonometry",
        description:
          "4MA1 geometry: angle rules, circle theorems, Pythagoras, trigonometry, sine and cosine rules, mensuration and vectors.",
        sortOrder: 3,
      },
      {
        slug: "statistics-and-probability",
        name: "Statistics and Probability",
        description:
          "4MA1 statistics: averages, cumulative frequency and box plots, histograms, scatter graphs, probability trees and Venn diagrams.",
        sortOrder: 4,
      },
    ],
  },
  physics: {
    file: "physics",
    subject: {
      slug: "physics-edexcel",
      name: "Physics (Edexcel)",
      description:
        "Edexcel International GCSE Physics (4PH1): forces and motion, electricity, waves, energy resources, solids/liquids/gases, magnetism, radioactivity and astrophysics.",
      icon: "Atom",
      color: "purple",
      sortOrder: 32,
      existing: false,
    },
    level: {
      level: "IGCSE",
      description: "Edexcel International GCSE Physics (4PH1)",
      board: "edexcel",
      sortOrder: 1,
    },
    code: "4PH1",
    topics: [
      {
        slug: "forces-and-motion",
        name: "Forces and Motion",
        description:
          "4PH1 forces and motion: vectors, Newton's laws, stopping distances, momentum and the equations of motion.",
        sortOrder: 1,
      },
      {
        slug: "electricity-and-circuits",
        name: "Electricity and Circuits",
        description:
          "4PH1 electricity: charge and current, potential difference, resistance, series and parallel circuits, and electrical power.",
        sortOrder: 2,
      },
      {
        slug: "waves-and-light",
        name: "Waves and Light",
        description:
          "4PH1 waves: wave properties, reflection and refraction, the electromagnetic spectrum, lenses and sound.",
        sortOrder: 3,
      },
      {
        slug: "energy-and-particles",
        name: "Energy, Solids, Liquids and Gases",
        description:
          "4PH1 energy and particles: energy stores and transfers, specific heat capacity, states of matter and gas pressure.",
        sortOrder: 4,
      },
    ],
  },
  chemistry: {
    file: "chemistry",
    subject: {
      slug: "chemistry",
      name: "Chemistry",
      description: "",
      icon: "BookOpen",
      color: "primary",
      sortOrder: 20,
      existing: true,
    },
    level: {
      level: "IGCSE",
      description: "Edexcel International GCSE Chemistry (4CH1)",
      board: "edexcel",
      sortOrder: 1,
    },
    code: "4CH1",
    topics: [
      {
        slug: "atomic-structure-and-bonding",
        name: "Atomic Structure and Bonding",
        description:
          "4CH1 atomic structure: subatomic particles, isotopes, the periodic table, ionic, covalent and metallic bonding, and giant structures.",
        sortOrder: 1,
      },
      {
        slug: "quantitative-chemistry",
        name: "Quantitative Chemistry",
        description:
          "4CH1 calculations: relative formula mass, moles, reacting masses, concentration, percentage yield and atom economy.",
        sortOrder: 2,
      },
      {
        slug: "chemical-reactions-and-energy",
        name: "Chemical Reactions and Energy",
        description:
          "4CH1 reactions: rates, reversible reactions and equilibrium, acids and bases, electrolysis, and energy changes.",
        sortOrder: 3,
      },
      {
        slug: "organic-chemistry-and-polymers",
        name: "Organic Chemistry and Polymers",
        description:
          "4CH1 organic chemistry: alkanes, alkenes, alcohols, carboxylic acids, polymers, crude oil and the atmosphere.",
        sortOrder: 4,
      },
    ],
  },
  biology: {
    file: "biology",
    subject: {
      slug: "biology",
      name: "Biology",
      description: "",
      icon: "BookOpen",
      color: "primary",
      sortOrder: 21,
      existing: true,
    },
    level: {
      level: "IGCSE",
      description: "Edexcel International GCSE Biology (4BI1)",
      board: "edexcel",
      sortOrder: 1,
    },
    code: "4BI1",
    topics: [
      {
        slug: "cells-and-transport",
        name: "Cells and Transport",
        description:
          "4BI1 cells: cell structure, microscopy, diffusion, osmosis, active transport, mitosis and the organisation of organisms.",
        sortOrder: 1,
      },
      {
        slug: "enzymes-and-nutrition",
        name: "Enzymes and Nutrition",
        description:
          "4BI1 enzymes and nutrition: enzyme action, digestion, balanced diets, energy requirements and the effects of deficiency.",
        sortOrder: 2,
      },
      {
        slug: "genetics-and-reproduction",
        name: "Genetics and Reproduction",
        description:
          "4BI1 genetics: DNA, inheritance, genetic diagrams, mutation, reproduction, variation and selection.",
        sortOrder: 3,
      },
      {
        slug: "ecology-and-human-impact",
        name: "Ecology and Human Impact",
        description:
          "4BI1 ecology: ecosystems, food chains, the carbon and nitrogen cycles, biodiversity and human effects on the environment.",
        sortOrder: 4,
      },
    ],
  },
  "computer-science": {
    file: "cs",
    subject: {
      slug: "computer-science-edexcel",
      name: "Computer Science (Edexcel)",
      description:
        "Edexcel International GCSE Computer Science (4CP0): problem solving, programming, data, computers, communication and the internet, and the wider impacts of technology.",
      icon: "Cpu",
      color: "cyan",
      sortOrder: 33,
      existing: false,
    },
    level: {
      level: "IGCSE",
      description: "Edexcel International GCSE Computer Science (4CP0)",
      board: "edexcel",
      sortOrder: 1,
    },
    code: "4CP0",
    topics: [
      {
        slug: "algorithms-and-programming",
        name: "Algorithms and Programming",
        description:
          "4CP0 algorithms: decomposition, flowcharts and pseudocode, searching and sorting, programming constructs and validation.",
        sortOrder: 1,
      },
      {
        slug: "data-representation",
        name: "Data Representation",
        description:
          "4CP0 data: binary, denary and hexadecimal, units, character sets, images, sound, compression and data storage.",
        sortOrder: 2,
      },
      {
        slug: "computer-systems-and-networks",
        name: "Computer Systems and Networks",
        description:
          "4CP0 systems: the CPU, memory and storage, operating systems, networks, protocols and the internet.",
        sortOrder: 3,
      },
      {
        slug: "databases-and-cyber-security",
        name: "Databases and Cyber Security",
        description:
          "4CP0 databases and security: relational tables, SQL, threats, social engineering and defensive measures.",
        sortOrder: 4,
      },
    ],
  },
};

const key = process.argv[2];
if (!key || !CELLS[key]) {
  console.error(`usage: node .freebuff/seed-edexcel-igcse.cjs <${Object.keys(CELLS).join("|")}>`);
  process.exit(1);
}

const cell = CELLS[key];
const { subject, level } = cell;
const topics = SPEC.TOPICS[key];
const label = LABELS[key];
const baseNotes = require(path.join(__dirname, `content-edexcel-${cell.file}-igcse.cjs`));
const extras = require("./content-edexcel-igcse-extras.cjs")[key] || [];

// The seed notes still carry their old topic slugs. Follow the same rename the
// topic row follows, then let an extra note replace a seed note in place (the
// Biology seed's enzymes note becomes the Use of Biological Resources note).
const renamed = new Map(
  topics.filter((topic) => topic.previousSlug).map((topic) => [topic.previousSlug, topic.slug]),
);
const bySlug = new Map();
for (const note of [...baseNotes, ...extras]) {
  const slug = renamed.get(note.topicSlug) || note.topicSlug;
  if (!topics.some((topic) => topic.slug === slug)) continue;
  bySlug.set(slug, { ...note, topicSlug: slug });
}

const notes = topics.map((topic) => {
  const note = bySlug.get(topic.slug);
  if (!note) throw new Error(`${topic.slug} has no note`);
  const html = note.html.replace(
    /<h2\b[^>]*>[\s\S]*?<\/h2>/i,
    `<h2>IGCSE ${label} (Edexcel): ${topic.name}</h2>`,
  );
  return { ...note, title: `IGCSE ${label} (Edexcel): ${topic.name}`, html };
});

for (const note of notes) {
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
  `-- ${level.description}; ${topics.length} topics, ${notes.length} notes.
-- Generated by .freebuff/seed-edexcel-igcse.cjs; the level starts inactive.

begin;`,
];

if (!subject.existing) {
  statements.push(
    `insert into public.subjects (slug, name, description, icon, color, sort_order, is_active)
select ${lit(subject.slug)}, ${lit(subject.name)}, ${lit(subject.description)}, ${lit(subject.icon)}, ${lit(subject.color)}, ${subject.sortOrder}, true
where not exists (select 1 from public.subjects where slug = ${lit(subject.slug)});`,
    `update public.subjects
set name = ${lit(subject.name)},
    description = ${lit(subject.description)},
    icon = ${lit(subject.icon)},
    color = ${lit(subject.color)},
    sort_order = ${subject.sortOrder},
    is_active = true,
    updated_at = now()
where slug = ${lit(subject.slug)};`,
  );
}

statements.push(
  `insert into public.subject_levels (subject_id, level, description, is_active, sort_order, board)
select s.id, ${lit(level.level)}, ${lit(level.description)}, false, ${level.sortOrder}, ${lit(level.board)}
from public.subjects s
where s.slug = ${lit(subject.slug)}
  and not exists (
    select 1 from public.subject_levels sl
     where sl.subject_id = s.id and sl.level = ${lit(level.level)}
  );`,
  `update public.subject_levels sl
set description = ${lit(level.description)},
    board = ${lit(level.board)},
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = ${lit(subject.slug)}
  and sl.level = ${lit(level.level)};`,
);

for (const topic of topics) {
  if (topic.previousSlug && topic.previousSlug !== topic.slug) {
    statements.push(`update public.topics t
set slug = ${lit(topic.slug)},
    name = ${lit(topic.name)},
    description = ${lit(topic.description)},
    sort_order = ${topic.sortOrder},
    updated_at = now()
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
where t.subject_level_id = sl.id
  and s.slug = ${lit(subject.slug)}
  and sl.level = ${lit(level.level)}
  and t.slug = ${lit(topic.previousSlug)}
  and not exists (
    select 1 from public.topics x
     where x.subject_level_id = t.subject_level_id and x.slug = ${lit(topic.slug)}
  );`);
  }

  statements.push(`update public.topics t
set name = ${lit(topic.name)},
    description = ${lit(topic.description)},
    sort_order = ${topic.sortOrder},
    updated_at = now()
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
where t.subject_level_id = sl.id
  and s.slug = ${lit(subject.slug)}
  and sl.level = ${lit(level.level)}
  and t.slug = ${lit(topic.slug)};`);

  statements.push(`insert into public.topics (subject_level_id, slug, name, description, sort_order)
select sl.id, ${lit(topic.slug)}, ${lit(topic.name)}, ${lit(topic.description)}, ${topic.sortOrder}
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
where s.slug = ${lit(subject.slug)}
  and sl.level = ${lit(level.level)}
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
  where s.slug = ${lit(subject.slug)}
    and sl.level = ${lit(level.level)}
    and t.slug = ${lit(note.topicSlug)}
), upd as (
  update public.study_materials sm
  set title = ${lit(note.title)},
      content = ${lit(note.html)},
      material_type = 'notes',
      updated_at = now()
  from t
  where sm.topic_id = t.id and sm.material_type = 'notes'
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, ${lit(note.title)}, ${lit(note.html)}, 'notes'
from t
where not exists (select 1 from upd);`);
}

const sql = statements.join("\n\n") + "\n\ncommit;\n";
const outSql = path.join(__dirname, `seed-edexcel-${cell.file}.sql`);
fs.writeFileSync(outSql, sql);

const activate = `-- Activate ${level.description} only after the matrix, depth and board-truth gates pass.
begin;
update public.subject_levels sl
set is_active = true,
    updated_at = now()
from public.subjects s
where s.id = sl.subject_id
  and s.slug = ${lit(subject.slug)}
  and sl.level = ${lit(level.level)};
commit;
`;
const outActivate = path.join(__dirname, `activate-edexcel-${cell.file}.sql`);
fs.writeFileSync(outActivate, activate);

console.log(`built ${topics.length} topics and ${notes.length} notes, ${sql.length} chars of SQL`);
for (const note of notes) {
  const text = note.html.replace(/<[^>]+>/g, " ").replace(/\s+/g, " ").trim();
  console.log(`  ${note.topicSlug}: ${text.length} chars text / ${note.html.length} chars HTML · ${note.title}`);
}
console.log(`wrote ${outSql} and ${outActivate}`);
