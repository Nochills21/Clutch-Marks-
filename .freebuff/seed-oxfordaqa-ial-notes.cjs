#!/usr/bin/env node
/**
 * Write the OxfordAQA IAL 9610 Biology notes into the live database.
 *
 *   node .freebuff/seed-oxfordaqa-ial-notes.cjs            # dry run, prints the plan
 *   node .freebuff/seed-oxfordaqa-ial-notes.cjs --apply    # sends it
 *
 * Reads one HTML file per topic from .freebuff-tmp/ial-notes/<topic-slug>.html. The
 * first line of each file is `<!-- title: ... -->`, which becomes the note title.
 * Matched on (topic_id, title) so a re-run updates in place. Topics with no file are
 * skipped, so the notes can land a few at a time.
 */
const fs = require("node:fs");
const path = require("node:path");
const { sql } = require("./lib/supabase.cjs");

const DIR = path.join(__dirname, "..", ".freebuff-tmp", "ial-notes");
const SUBJECT_SLUG = "biology-ial";

/** Dollar-quote a value, choosing a tag the text does not contain. */
function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

const files = fs.existsSync(DIR) ? fs.readdirSync(DIR).filter((f) => f.endsWith(".html")).sort() : [];
const notes = files.map((file) => {
  const html = fs.readFileSync(path.join(DIR, file), "utf8");
  const m = html.match(/^<!--\s*title:\s*(.*?)\s*-->/);
  if (!m) throw new Error(`${file}: first line must be <!-- title: ... -->`);
  return { topicSlug: file.replace(/\.html$/, ""), title: m[1], html: html.replace(/^<!--.*?-->\r?\n?/, "") };
});

const statements = notes.map(
  (note) => `with t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(SUBJECT_SLUG)} and t.slug = ${lit(note.topicSlug)}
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
where not exists (select 1 from upd);`,
);

console.log(`built ${notes.length} note(s)`);
for (const n of notes) console.log(`  ${n.topicSlug}: ${n.html.length} chars HTML · ${n.title}`);

if (!process.argv.includes("--apply")) {
  console.log("dry run: nothing sent. Re-run with --apply to write.");
  process.exit(0);
}
if (!notes.length) {
  console.log("nothing to write");
  process.exit(0);
}

sql(statements.join("\n\n"))
  .then(() => console.log(`applied ${notes.length} note(s)`))
  .catch((e) => {
    console.error("FAIL", e.message);
    process.exit(1);
  });
