#!/usr/bin/env node
/**
 * Replace the Edexcel International GCSE syllabus statements for the twenty
 * Wave 1 topics (4MA1, 4PH1, 4CH1, 4BI1, 4CP0) with the specification's own
 * numbered points.
 *
 * Source: the Pearson Edexcel International GCSE specifications downloaded
 * from qualifications.pearson.com. Physics, Chemistry, Biology and Computer
 * Science use one row per numbered point, including the P/C/B extension points.
 * 4MA1 uses one row per official lettered statement. Because Pearson reuses the
 * same number and letter in Foundation and Higher, the code carries a tier
 * suffix (1.3.A-F / 1.3.A-H) to satisfy the live table's unique key
 * (board, spec_code, code); the tier column stores the board's tier name.
 *
 * This seeder deliberately does NOT check whether a statement's words appear in
 * its note. The depth gate owns that comparison; making the write conditional on
 * it hid the real gaps by only ever storing titles the notes already contained.
 *
 *   node .freebuff/seed-edexcel-igcse-statements.cjs
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-igcse-statements.sql          # dry run
 *   node .freebuff/apply-sql-file.cjs .freebuff/seed-edexcel-igcse-statements.sql --apply
 */
const fs = require("node:fs");
const path = require("node:path");

const CELLS = require("./content-edexcel-igcse-statements.cjs");

/** Dollar-quote a value with a tag the text does not contain. */
function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

const codesSeen = new Set();
let total = 0;
for (const [specCode, cell] of Object.entries(CELLS)) {
  if (!cell.topics.length) throw new Error(`${specCode} has no topics`);
  for (const topic of cell.topics) {
    if (!topic.slug || !topic.name) throw new Error(`${specCode} has a topic without a slug or name`);
    if (!topic.statements.length) throw new Error(`${specCode}/${topic.slug} has no statements`);
    for (const statement of topic.statements) {
      if (!statement.code || !statement.title) throw new Error(`${specCode}/${topic.slug} has a statement without code or title`);
      const tier = statement.tier || "both";
      if (!["Foundation", "Higher", "both"].includes(tier)) throw new Error(`${specCode}/${topic.slug}/${statement.code} has invalid tier ${tier}`);
      const key = `${specCode}:${statement.code}`;
      if (codesSeen.has(key)) throw new Error(`duplicate statement code ${key}`);
      codesSeen.add(key);
      total += 1;
    }
  }
}

const statements = [
  `-- Edexcel International GCSE syllabus statements for the twenty Wave 1 topics.
-- Generated from the Pearson 4MA1/4PH1/4CH1/4BI1/4CP0 specifications by
-- .freebuff/seed-edexcel-igcse-statements.cjs. Official codes, with -F/-H tier
-- suffixes on 4MA1 where Pearson reuses a code across tiers; no note-evidence
-- pre-check. Existing rows on these topics are removed first so a code that the
-- old synthetic set used cannot survive beside the new list.

begin;`,
];

for (const [specCode, cell] of Object.entries(CELLS)) {
  const slugs = cell.topics.map((topic) => lit(topic.slug)).join(", ");
  statements.push(`delete from public.syllabus_statements st
using public.subject_levels sl, public.subjects s
where st.subject_level_id = sl.id
  and sl.subject_id = s.id
  and s.slug = ${lit(cell.subjectSlug)}
  and sl.level = 'IGCSE'
  and st.spec_code = ${lit(specCode)}
  and st.topic_id in (
    select t.id from public.topics t
    where t.subject_level_id = sl.id
      and t.slug in (${slugs})
  );`);

  for (const topic of cell.topics) {
    let sortOrder = 0;
    for (const statement of topic.statements) {
      sortOrder += 1;
      statements.push(`insert into public.syllabus_statements
  (board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, sort_order)
select 'Edexcel', ${lit(specCode)}, 'IGCSE', ${lit(statement.code)}, ${lit(statement.title)}, ${lit(topic.name)}, ${lit(statement.tier || "both")}, sl.id, t.id, ${sortOrder}
from public.subject_levels sl
join public.subjects s on s.id = sl.subject_id
join public.topics t on t.subject_level_id = sl.id
where s.slug = ${lit(cell.subjectSlug)}
  and sl.level = 'IGCSE'
  and t.slug = ${lit(topic.slug)};`);
    }
  }
}

const sql = statements.join("\n\n") + "\n\ncommit;\n";
const out = path.join(__dirname, "seed-edexcel-igcse-statements.sql");
fs.writeFileSync(out, sql);

console.log(`built ${total} statements across ${Object.values(CELLS).reduce((n, cell) => n + cell.topics.length, 0)} topics, ${sql.length} chars of SQL`);
for (const [specCode, cell] of Object.entries(CELLS)) {
  console.log(`  ${specCode}: ${cell.topics.map((topic) => `${topic.slug} ${topic.statements.length}`).join(" · ")}`);
}
console.log(`wrote ${out}`);
