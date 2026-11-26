#!/usr/bin/env node
/**
 * Seed OxfordAQA International AS/A-level Chemistry (9620).
 *
 *   node .freebuff/seed-oxfordaqa-9620.cjs           # dry run: validate and report
 *   node .freebuff/seed-oxfordaqa-9620.cjs --apply   # write through the Management API
 *
 * Subject slug: chemistry-ial. 34 official sections (16 AS, 18 A2), one note
 * per section, and the 87 numbered specification statements. The seed is
 * idempotent: subject/levels/topics/statements upsert on their natural keys,
 * and each topic's note is updated in place instead of being inserted again.
 */
const fs = require("node:fs");
const path = require("node:path");
const { sql } = require("./lib/supabase.cjs");

const MODULES = [
  "./content-9620-as-physical.cjs",
  "./content-9620-as-inorganic-organic.cjs",
  "./content-9620-a2-physical-inorganic.cjs",
  "./content-9620-a2-organic.cjs",
];
const SUBJECT = {
  name: "Chemistry (OxfordAQA International A-Level)",
  slug: "chemistry-ial",
  description:
    "OxfordAQA International A-level Chemistry (9620): physical, inorganic and organic chemistry across atomic structure, bonding, energetics, equilibria, transition metals, organic mechanisms and analysis.",
  icon: "BookOpen",
  color: "primary",
  sortOrder: 27,
};
const SOURCE_URL =
  "https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-a-level-chemistry-specification.pdf";
const SPEC_CODE = "9620";
const SYLLABUS_YEARS = "2019 onwards";

function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

function slugFor(code) {
  return code.replace(/\./g, "-");
}

const topics = MODULES.flatMap((relative) => {
  const mod = require(path.join(__dirname, relative));
  return mod.topics.map((topic) => ({ ...topic, level: mod.level }));
});

function validate() {
  if (topics.length !== 34) throw new Error(`expected 34 topics, got ${topics.length}`);
  const as = topics.filter((t) => t.level === "AS");
  const a2 = topics.filter((t) => t.level === "A2");
  if (as.length !== 16 || a2.length !== 18) throw new Error(`expected 16 AS / 18 A2, got ${as.length} / ${a2.length}`);
  const codes = new Set();
  const statementCodes = new Set();
  const titles = new Set();
  for (const topic of topics) {
    if (!/^3\.\d+\.\d+$/.test(topic.code)) throw new Error(`bad section code: ${topic.code}`);
    if (codes.has(topic.code)) throw new Error(`duplicate section code: ${topic.code}`);
    codes.add(topic.code);
    if (!topic.name || !topic.note || topic.note.trim().length < 1000) throw new Error(`empty/short note: ${topic.code}`);
    if (topic.note.includes("\uFFFD")) throw new Error(`replacement character in ${topic.code}`);
    if (/TODO|placeholder|lorem ipsum|coming soon/i.test(topic.note)) throw new Error(`placeholder text in ${topic.code}`);
    const title = `OxfordAQA IAL ${SPEC_CODE} Chemistry: ${topic.code} ${topic.name}`;
    if (titles.has(title)) throw new Error(`duplicate note title: ${title}`);
    titles.add(title);
    for (const [code, titleText] of topic.statements) {
      if (!/^3\.\d+\.\d+\.\d+$/.test(code)) throw new Error(`bad statement code ${code} in ${topic.code}`);
      if (!code.startsWith(`${topic.code}.`)) throw new Error(`statement ${code} is outside ${topic.code}`);
      if (statementCodes.has(code)) throw new Error(`duplicate statement code: ${code}`);
      if (!titleText || /&[a-z]+;|&#\d+;/i.test(titleText)) throw new Error(`bad statement title: ${code}`);
      statementCodes.add(code);
    }
  }
  if (statementCodes.size !== 87) throw new Error(`expected 87 statements, got ${statementCodes.size}`);
  return { as, a2 };
}

function structureSql() {
  const statements = [
    `insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values (${lit(SUBJECT.name)}, ${lit(SUBJECT.slug)}, ${lit(SUBJECT.description)}, ${lit(SUBJECT.icon)}, ${lit(SUBJECT.color)}, ${SUBJECT.sortOrder}, true)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  icon = excluded.icon,
  color = excluded.color,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active,
  updated_at = now();`,
    `insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select id, 'AS', ${lit("OxfordAQA International AS Chemistry (9620)")}, 1, true
from public.subjects where slug = ${lit(SUBJECT.slug)}
on conflict (subject_id, level) do update set
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active,
  updated_at = now();`,
    `insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select id, 'A2', ${lit("OxfordAQA International A2 Chemistry (9620)")}, 2, true
from public.subjects where slug = ${lit(SUBJECT.slug)}
on conflict (subject_id, level) do update set
  description = excluded.description,
  sort_order = excluded.sort_order,
  is_active = excluded.is_active,
  updated_at = now();`,
  ];

  const counters = { AS: 0, A2: 0 };
  for (const topic of topics) {
    counters[topic.level] += 1;
    const sortOrder = counters[topic.level];
    const topicName = `${topic.code} ${topic.name}`;
    const topicSlug = slugFor(topic.code);
    const topicInsert = `
with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT.slug)} and sl.level = ${lit(topic.level)}
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, ${lit(topicName)}, ${lit(topicSlug)}, null, ${sortOrder} from l
  on conflict (subject_level_id, slug) do update set
    name = excluded.name,
    description = excluded.description,
    sort_order = excluded.sort_order,
    updated_at = now()
  returning id
)
`;
    const topicOnly = `${topicInsert} select 1;`;
    if (!topic.statements.length) {
      statements.push(topicOnly);
      continue;
    }
    const values = topic.statements
      .map(
        ([code, title], index) =>
          `(${lit(code)}, ${lit(title)}, ${lit(topic.code)}, ${lit(topic.level)}, ${index + 1})`,
      )
      .join(",\n       ");
    const statementInsert = `
insert into public.syllabus_statements (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order)
select 'OxfordAQA', ${lit(SPEC_CODE)}, v.level, v.code, v.title, v.area, 'both', sl.id, t.id,
       ${lit(SOURCE_URL)}, ${lit(SYLLABUS_YEARS)}, v.sort_order
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
cross join t
cross join (values
       ${values}
) as v(code, title, area, level, sort_order)
where s.slug = ${lit(SUBJECT.slug)} and sl.level = ${lit(topic.level)}
on conflict (board, spec_code, code) do update set
  title = excluded.title,
  area = excluded.area,
  level = excluded.level,
  tier = excluded.tier,
  subject_level_id = excluded.subject_level_id,
  topic_id = excluded.topic_id,
  source_url = excluded.source_url,
  syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order,
  updated_at = now();`;
    statements.push(`${topicInsert}\n${statementInsert}`);
  }
  return statements;
}

function noteSql() {
  const statements = [];
  for (const topic of topics) {
    const title = `OxfordAQA IAL ${SPEC_CODE} Chemistry: ${topic.code} ${topic.name}`;
    const note = topic.note.trim();
    statements.push(`
with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT.slug)}
    and sl.level = ${lit(topic.level)}
    and t.slug = ${lit(slugFor(topic.code))}
), upsert as (
  update public.study_materials sm
  set content = ${lit(note)}, title = ${lit(title)}, updated_at = now()
  from t
  where sm.id = (
    select sm2.id
    from public.study_materials sm2
    where sm2.topic_id = t.id and sm2.material_type = 'notes'
    order by sm2.created_at, sm2.id
    limit 1
  )
  returning sm.id
)
insert into public.study_materials (topic_id, title, content, material_type)
select t.id, ${lit(title)}, ${lit(note)}, 'notes'
from t
where not exists (select 1 from upsert);`);
  }
  return statements;
}

function chunk(items, size) {
  const out = [];
  for (let i = 0; i < items.length; i += size) out.push(items.slice(i, i + size).join("\n"));
  return out;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function runWithRetry(query, label) {
  for (let attempt = 1; attempt <= 3; attempt += 1) {
    try {
      await sql(query);
      console.log(`  ${label}: written (batch ${attempt})`);
      return;
    } catch (error) {
      const message = String(error.message || error);
      if (attempt === 3 || (!/429|ThrottlerException|502|503|504/.test(message) && attempt > 1)) throw error;
      console.warn(`  ${label}: ${message.slice(0, 160)} — retrying`);
      await sleep(1500 * attempt);
    }
  }
}

async function verify() {
  const summary = await sql(`
    select
      (select count(*)::int from public.subjects where slug = 'chemistry-ial' and is_active) as subject_rows,
      (select count(*)::int from public.subject_levels sl join public.subjects s on s.id = sl.subject_id where s.slug = 'chemistry-ial' and sl.level in ('AS','A2') and sl.is_active) as level_rows,
      (select count(*)::int from public.topics t join public.subject_levels sl on sl.id = t.subject_level_id join public.subjects s on s.id = sl.subject_id where s.slug = 'chemistry-ial') as topic_rows,
      (select count(*)::int from public.syllabus_statements where spec_code = '9620') as statement_rows,
      (select count(*)::int from public.study_materials m join public.topics t on t.id = m.topic_id join public.subject_levels sl on sl.id = t.subject_level_id join public.subjects s on s.id = sl.subject_id where s.slug = 'chemistry-ial' and m.material_type = 'notes') as note_rows,
      (select count(*)::int from public.topics t join public.subject_levels sl on sl.id = t.subject_level_id join public.subjects s on s.id = sl.subject_id where s.slug = 'chemistry-ial' and not exists (select 1 from public.study_materials m where m.topic_id = t.id and m.material_type = 'notes')) as topics_without_notes,
      (select count(*)::int from (select m.topic_id from public.study_materials m join public.topics t on t.id = m.topic_id join public.subject_levels sl on sl.id = t.subject_level_id join public.subjects s on s.id = sl.subject_id where s.slug = 'chemistry-ial' and m.material_type = 'notes' group by m.topic_id having count(*) <> 1) x) as topics_with_duplicate_notes`);
  const row = summary[0];
  console.log("VERIFY", row);
  if (row.subject_rows !== 1 || row.level_rows !== 2 || row.topic_rows !== 34) throw new Error("subject/level/topic verification failed");
  if (row.statement_rows !== 87 || row.note_rows !== 34 || row.topics_without_notes !== 0 || row.topics_with_duplicate_notes !== 0) throw new Error("content verification failed");
  const bad = await sql(`
    select count(*)::int as n from public.study_materials m
    join public.topics t on t.id = m.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    where s.slug = 'chemistry-ial' and m.material_type = 'notes'
      and (m.title not like 'OxfordAQA IAL 9620 Chemistry:%' or m.content like '%\uFFFD%')`);
  if (bad[0].n !== 0) throw new Error("note title/encoding verification failed");
  console.log("VERIFIED: chemistry-ial is active with 34 topics, 87 statements and 34 notes");
}

(async () => {
  validate();
  const as = topics.filter((t) => t.level === "AS").length;
  const a2 = topics.filter((t) => t.level === "A2").length;
  const statements = topics.reduce((n, t) => n + t.statements.length, 0);
  console.log(`Validated ${topics.length} topics (${as} AS, ${a2} A2), ${statements} statements, ${topics.length} notes.`);
  if (!process.argv.includes("--apply")) {
    console.log("Dry run only. Add --apply to write the subject, topics, statements and notes.");
    return;
  }

  const structure = structureSql();
  const notes = noteSql();
  console.log(`Writing subject/levels and ${structure.length} topic/statement statements...`);
  await runWithRetry(structure[0], "chemistry-ial subject");
  await runWithRetry(structure[1], "AS level");
  await runWithRetry(structure[2], "A2 level");
  const structureBatches = chunk(structure.slice(3), 8);
  for (let i = 0; i < structureBatches.length; i += 1) {
    await runWithRetry(structureBatches[i], `topics/statements ${i + 1}/${structureBatches.length}`);
  }
  const noteBatches = chunk(notes, 5);
  for (let i = 0; i < noteBatches.length; i += 1) {
    await runWithRetry(noteBatches[i], `notes ${i + 1}/${noteBatches.length}`);
  }
  await verify();
})().catch((error) => {
  console.error("FAILED:", error.message);
  process.exit(1);
});
