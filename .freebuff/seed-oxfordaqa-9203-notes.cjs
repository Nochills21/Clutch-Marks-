#!/usr/bin/env node
/**
 * Write the OxfordAQA 9203 Physics notes into the live database.
 *
 *   node .freebuff/seed-oxfordaqa-9203-notes.cjs            # dry run, writes the SQL
 *   node .freebuff/seed-oxfordaqa-9203-notes.cjs --apply    # sends it
 *
 * Same contract as the 9201 and 9202 seeders: one note per topic, matched on
 * (topic_id, title) so a re-run updates in place rather than adding a second
 * copy. A topic with no module is skipped, which is what lets the notes land
 * topic by topic while the qualification stays inactive.
 */
const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");

const ROOT = path.resolve(__dirname, "..");
const OUT = path.join(__dirname, "seed-oxfordaqa-9203-notes.sql");

const SUBJECT_SLUG = "physics-oxfordaqa";
const LEVEL = "IGCSE";

const NOTES = [
  require("./content-oxfordaqa-9203-forces.cjs"),
  require("./content-oxfordaqa-9203-energy.cjs"),
  require("./content-oxfordaqa-9203-waves.cjs"),
  require("./content-oxfordaqa-9203-particle-model.cjs"),
  require("./content-oxfordaqa-9203-electricity-magnetism.cjs"),
  require("./content-oxfordaqa-9203-generating-electricity.cjs"),
  require("./content-oxfordaqa-9203-nuclear-physics.cjs"),
  require("./content-oxfordaqa-9203-space-physics.cjs"),
];

const TOKEN = (fs.readFileSync(path.join(__dirname, "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const REF = (fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1];

/** Dollar-quote a value, choosing a tag the text does not contain. */
function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

const statements = [];
for (const note of NOTES) {
  statements.push(`with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT_SLUG)} and sl.level = ${lit(LEVEL)} and t.slug = ${lit(note.topicSlug)}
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

const sql = statements.join("\n\n") + "\n";
fs.writeFileSync(OUT, sql);
console.log(`built ${NOTES.length} note(s), ${sql.length} chars of SQL`);

// Report the two numbers the depth gate measures, so a thin or over-long note is
// visible before anything is written: text length and "reading html" (the body
// with SVG figures removed, which is the number the page budget counts).
const textOf = (html) =>
  String(html)
    .replace(/<[^>]+>/g, " ")
    .replace(/&(?:nbsp|amp|lt|gt|quot|#39);/g, " ")
    .replace(/\s+/g, " ")
    .trim();
for (const note of NOTES) {
  const reading = note.html.replace(/<svg\b[\s\S]*?<\/svg>/gi, "");
  const text = textOf(note.html).length;
  const h3 = (note.html.match(/<h3\b/gi) || []).length;
  const flags = [];
  if (text < 8500) flags.push("TEXT BELOW BAR");
  if (reading.length > 26000) flags.push("READING HTML OVER CAP");
  if (h3 < 8) flags.push("FEWER THAN 8 H3");
  console.log(
    `  ${note.topicSlug}: ${note.html.length} html · ${reading.length} reading · ${text} text · ${h3} h3${flags.length ? "  ← " + flags.join(", ") : ""}`,
  );
}

if (!process.argv.includes("--apply")) {
  console.log("dry run: nothing sent. Re-run with --apply to write.");
  process.exit(0);
}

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
      console.log(d.slice(0, 300));
      if (res.statusCode >= 300) process.exit(1);
    });
  },
);
req.on("error", (e) => {
  console.error("FAIL", e.message);
  process.exit(1);
});
req.write(JSON.stringify({ query: sql }));
req.end();
