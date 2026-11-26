#!/usr/bin/env node
/**
 * Seed OxfordAQA International A-level Biology (9610) into the live database.
 *
 *   node .freebuff/seed-oxfordaqa-ial-biology.cjs            # dry run, writes the SQL
 *   node .freebuff/seed-oxfordaqa-ial-biology.cjs --apply    # sends it
 *
 * OxfordAQA International A-level Biology is a modular qualification:
 *   AS  = Unit 1 (3.1 The diversity of living organisms) + Unit 2 (3.2 Biological systems and disease)
 *   A2  = Unit 3 (3.3 Populations and genes) + Unit 4 (3.4 Control)
 *
 * Each unit's sub-sections (3.N.M, e.g. 3.1.1 Biological molecules) become topics,
 * and each sub-section's numbered items (3.N.M.P, e.g. 3.1.1.1 Monomers and polymers)
 * become syllabus_statements. The spec's item codes are authoritative except where the
 * spec mis-numbers items under 3.2.2 as "3.2.1.x" — those are renumbered to 3.2.2.x by
 * the parser (extract-ial-biology.cjs) so every stored statement carries a unique key.
 *
 * Two subject_level rows: AS and A2, both inactive until notes land. A subject with no
 * notes must not appear in the catalogue, the sitemap or a student's subject picker.
 *
 * Idempotent: upsert on subjects.slug, subject_levels(subject_id, level),
 * topics(subject_level_id, slug) and syllabus_statements(board, spec_code, code).
 */

const fs = require("node:fs");
const path = require("node:path");

const ROOT = path.resolve(__dirname);
const STRUCT_FILE = path.join(process.cwd(), ".freebuff-tmp/oxfordaqa/ial-biology-structure.json");

if (!fs.existsSync(STRUCT_FILE)) {
  console.error(`missing ${path.relative(ROOT, STRUCT_FILE)} — run .freebuff-tmp/oxfordaqa/extract-ial-biology.cjs first`);
  process.exit(1);
}

const units = JSON.parse(fs.readFileSync(STRUCT_FILE, "utf8"));

const SUBJECT_SLUG = "biology-ial";
const SUBJECT_NAME = "Biology (OxfordAQA International A-Level)";
const SPEC_CODE = "9610";
const SPEC_VERSION = "4.2";
const BOARD = "OxfordAQA";
const SPEC_URL =
  "https://www.oxfordaqa.com/wp-content/uploads/2026/07/oxfordaqa-international-as-and-a-level-biology-specification.pdf";
const SPEC_YEARS = "2017 (AS) / 2018 (A-level) onwards";
const SYLLABUS_YEARS = "2017 (AS) / 2018 (A-level) onwards";

// AS = units 3.1 and 3.2; A2 = units 3.3 and 3.4.
const LEVEL_FOR_UNIT = { "1": "AS", "2": "AS", "3": "A2", "4": "A2" };

// A section heading that wraps across two lines in the spec PDF was extracted
// as its first line only, so these topics were stored cut mid-phrase ("… ARE
// CONTROLLED BY", and 3.2.1 lost its opening "TH"). Full headings from the
// specification, v5.1; .freebuff/fix-ial-biology-topic-names.cjs repaired the
// live rows, and this map keeps a re-extract from putting the truncation back.
const TITLE_FIXES = {
  "AS/3.1.3": "BIOCHEMICAL REACTIONS IN CELLS ARE CONTROLLED BY ENZYMES",
  "AS/3.1.5": "GAS EXCHANGE AND THE TRANSPORT OF OXYGEN IN LIVING ORGANISMS",
  "AS/3.2.1": "THE CAUSES OF DISEASE: PATHOGENS, LIFESTYLE AND GENES",
  "AS/3.2.4": "HIV AS AN EXAMPLE OF A HUMAN DISEASE CAUSED BY A VIRUS",
  "AS/3.2.6": "THE CIRCULATION OF BLOOD AND THE STRUCTURE OF THE MAMMALIAN HEART",
  "AS/3.2.7": "HEART DISEASE MAY BE ASSOCIATED WITH SPECIFIC RISK FACTORS",
  "A2/3.3.1": "THE EFFECT OF BIOTIC AND ABIOTIC FACTORS ON POPULATIONS",
};

const slugify = (s) =>
  String(s)
    .toLowerCase()
    .replace(/['’]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "")
    .slice(0, 64);

const lit = (value) => {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
};

/** SQL NULL (no quotes) for null/empty topic descriptions; real string otherwise. */
const litOrNull = (value) => (value && String(value).trim()) ? lit(value) : "null";

/* ── validate before any SQL exists ───────────────────────────────────────── */

const problems = [];
const allCodes = new Set();

// Collect every sub-section code and item code; check uniqueness.
for (const unit of units) {
  for (const sub of unit.subs) {
    if (!sub.code) problems.push(`unit 3.${unit.area}: sub-section missing code`);
    if (allCodes.has(sub.code)) problems.push(`duplicate sub-section code ${sub.code}`);
    allCodes.add(sub.code);
    if (!sub.title || sub.title.length < 3) problems.push(`sub ${sub.code}: missing title`);
    for (const it of sub.items || []) {
      if (!it.code) problems.push(`sub ${sub.code}: item missing code`);
      if (allCodes.has(it.code)) problems.push(`duplicate statement code ${it.code}`);
      allCodes.add(it.code);
      if (!it.title || it.title.length < 3) problems.push(`${it.code}: missing title`);
    }
  }
}

if (problems.length) {
  console.error("structure validation failed:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

const totalTopics = units.reduce((n, u) => n + u.subs.length, 0);
const totalStatements = units.reduce(
  (n, u) => n + u.subs.reduce((m, s) => m + (s.items ? s.items.length : 0), 0),
  0,
);

/* ── SQL ──────────────────────────────────────────────────────────────────── */

const sql = [
  `-- OxfordAQA International A-level Biology (${SPEC_CODE}) — specification v${SPEC_VERSION}`,
  `-- ${SPEC_URL}`,
  `-- ${units.length} units · ${totalTopics} topics (3.N.M sub-sections) · ${totalStatements} syllabus_statements (3.N.M.P items). Inactive until notes land.`,
  `-- AS = units 3.1 & 3.2; A2 = units 3.3 & 3.4.`,
  `insert into public.subjects (name, slug, description, icon, color, sort_order, is_active)
values (${lit(SUBJECT_NAME)}, ${lit(SUBJECT_SLUG)}, ${lit(
    `OxfordAQA International A-level Biology (${SPEC_CODE}): cell biology, genetics, evolution, disease, transport, control systems and biotechnology.`,
  )}, 'BookOpen', 'primary', 26, false)
on conflict (slug) do update set
  name = excluded.name,
  description = excluded.description,
  updated_at = now();`,
  `-- AS level (Units 1 & 2)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, ${lit("AS")}, ${lit(`OxfordAQA International AS Biology (${SPEC_CODE})`)}, 1, false
from public.subjects s where s.slug = ${lit(SUBJECT_SLUG)}
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();`,
  `-- A2 level (Units 3 & 4)
insert into public.subject_levels (subject_id, level, description, sort_order, is_active)
select s.id, ${lit("A2")}, ${lit(`OxfordAQA International A2 Biology (${SPEC_CODE})`)}, 2, false
from public.subjects s where s.slug = ${lit(SUBJECT_SLUG)}
on conflict (subject_id, level) do update set
  description = excluded.description, updated_at = now();`,
];

// Topics + statements per sub-section. Each sub-section belongs to one level
// (the unit it sits in), so topics are naturally scoped by (subject_level_id, slug).
let topicIndex = 0;
for (const unit of units) {
  const level = LEVEL_FOR_UNIT[unit.area];
  if (!level) {
    console.warn(`  ! unit 3.${unit.area}: no level mapping — skipping its ${unit.subs.length} sub-sections`);
    continue;
  }
  for (const sub of unit.subs) {
    topicIndex += 1;
    const topicSlug = slugify(sub.code); // "3.1.1" -> "3-1-1"
    const heading = TITLE_FIXES[`${level}/${sub.code}`] ?? sub.title;
    const topicTitle = `${level} Biology (OxfordAQA International A-level): ${heading}`;
    const statementArea = sub.code; // e.g. "3.1.1"
    const description = sub.proseIntro || sub.intro || null;

    // Prose-only sub-section: no items, topic still created (note will be written
    // from the proseIntro once the notes are authored).
    if (!sub.items || !sub.items.length) {
      sql.push(`with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT_SLUG)} and sl.level = ${lit(level)}
)
insert into public.topics (subject_level_id, name, slug, description, sort_order)
select l.id, ${lit(topicTitle)}, ${lit(topicSlug)}, ${litOrNull(description ? description.slice(0, 600) : null)}, ${topicIndex} from l
on conflict (subject_level_id, slug) do update
  set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now();`);
      continue;
    }

    // Topic with statements.
    const values = sub.items
      .map(
        (it, i) =>
          `(${lit(it.code)}, ${lit(it.title)}, ${lit(statementArea)}, ${lit(level)}, ${i + 1})`,
      )
      .join(",\n      ");

    sql.push(`with l as (
  select sl.id from public.subject_levels sl
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT_SLUG)} and sl.level = ${lit(level)}
), t as (
  insert into public.topics (subject_level_id, name, slug, description, sort_order)
  select l.id, ${lit(topicTitle)}, ${lit(topicSlug)}, ${litOrNull(description ? description.slice(0, 600) : null)}, ${topicIndex} from l
  on conflict (subject_level_id, slug) do update
    set name = excluded.name, description = excluded.description, sort_order = excluded.sort_order, updated_at = now()
  returning id
)
insert into public.syllabus_statements (
  board, spec_code, level, code, title, area, tier, subject_level_id, topic_id, source_url, syllabus_years, sort_order
)
select ${lit(BOARD)}, ${lit(SPEC_CODE)}, v.level, v.code, v.title, v.area, 'both', l.id, t.id,
       ${lit(SPEC_URL)}, ${lit(SYLLABUS_YEARS)}, v.sort_order
from l, t, (values
      ${values}
) as v(code, title, area, level, sort_order)
on conflict (board, spec_code, code) do update set
  title = excluded.title, area = excluded.area, level = excluded.level, tier = excluded.tier,
  subject_level_id = excluded.subject_level_id, topic_id = excluded.topic_id,
  source_url = excluded.source_url, syllabus_years = excluded.syllabus_years,
  sort_order = excluded.sort_order, updated_at = now();`);
  }
}

const body = sql.join("\n\n") + "\n";
const outPath = path.join(__dirname, "seed-oxfordaqa-ial-biology.sql");
fs.writeFileSync(outPath, body);

console.log(`wrote ${path.relative(ROOT, outPath)} — ${units.length} units · ${totalTopics} topics · ${totalStatements} syllabus_statements`);
for (const unit of units) {
  const level = LEVEL_FOR_UNIT[unit.area] || "???";
  console.log(`  3.${unit.area} ${unit.title.slice(0, 40)} [${level}] — ${unit.subs.length} topics`);
  for (const sub of unit.subs) {
    const nItems = (sub.items || []).length;
    const flag = nItems === 0 ? "  (prose only)" : "";
    console.log(`      3.${sub.code} ${sub.title.slice(0, 48)}${flag} — ${nItems} statements`);
  }
}

if (!process.argv.includes("--apply")) {
  console.log("dry run: nothing sent. Re-run with --apply to write.");
  process.exit(0);
}

// Reuse the Management API path the existing seeders use.
const TOKEN = (fs.readFileSync(path.join(__dirname, "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const REF = (fs.readFileSync(path.join(process.cwd(), ".env"), "utf8").match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([^"\s]+)"?/) || [])[1];
if (!TOKEN) { console.error("no Management API token found — expecting sbp_ token in .freebuff/get-keys.cjs"); process.exit(1); }
if (!REF) { console.error("no project ref found — expecting VITE_SUPABASE_PROJECT_ID in .env"); process.exit(1); }

const https = require("node:https");
const req = https.request(
  {
    hostname: "api.supabase.com",
    path: `/v1/projects/${REF}/database/query`,
    method: "POST",
    headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json" },
  },
  (res) => {
    let d = "";
    res.on("data", (c) => (d += c));
    res.on("end", () => {
      console.log(`status ${res.statusCode}`);
      console.log(d.slice(0, 500));
      if (res.statusCode >= 300) process.exit(1);
    });
  },
);
req.on("error", (e) => { console.error("FAIL", e.message); process.exit(1); });
req.write(JSON.stringify({ query: body }));
req.end();
