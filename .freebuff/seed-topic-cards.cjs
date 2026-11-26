#!/usr/bin/env node
/**
 * Seed a topic's recall deck from content modules.
 *
 *   node .freebuff/seed-topic-cards.cjs <module.cjs> [more.cjs ...] [--apply]
 *
 * Each module names its own subject, level, topic and set title:
 *
 *   module.exports = {
 *     subject: "physics", level: "IGCSE", specCode: "9203",
 *     topicSlug: "forces-and-their-effects",
 *     setTitle: "Forces and their Effects — Key Terms & Definitions",
 *     cards: [{ t: "3.1.1", f: "Vector", b: "A quantity with size and direction …" }],
 *   };
 *
 * The card's `t` is the statement code, and the seeder appends the Tag line the
 * deck gate looks for: "<br><strong>Tag:</strong> 3.1.1 · 9203". Writing it from
 * one place is why a 40-card deck cannot end up with 39 tags.
 *
 * Idempotent twice over: the set is matched on (topic_id, title) and each card on
 * (set_id, front). A card removed from a module is deleted only when no student's
 * flashcard_progress row points at it, because deleting one would erase their
 * review history.
 */
const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");

const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2);
const APPLY = argv.includes("--apply");
// The generated SQL goes to .freebuff-tmp, not to the tracked
// .freebuff/seed-topic-cards.sql: a dry run used to overwrite the committed
// file, so merely previewing a deck rewrote a repo artefact. `--out <path>`
// still writes wherever a caller asks.
const OUT_AT = argv.indexOf("--out");
const OUT = path.join(ROOT, OUT_AT === -1 ? ".freebuff-tmp/seed-topic-cards.sql" : argv[OUT_AT + 1]);
const paths = argv.filter((a, i) => !a.startsWith("--") && argv[i - 1] !== "--out");
if (!paths.length) {
  console.error("usage: node .freebuff/seed-topic-cards.cjs <module.cjs> [...] [--apply]");
  process.exit(1);
}

// A module file may export one deck or an array of decks, so a subject can be seeded
// from one file and a 29-topic run stays a handful of files, not 29.
const MODULES = paths.map((p) => require(path.isAbsolute(p) ? p : path.join(process.cwd(), p))).flat();

const TOKEN = (fs.readFileSync(path.join(__dirname, "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const REF = (fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1];

/* ── validate ────────────────────────────────────────────────────────────── */

const problems = [];
for (const m of MODULES) {
  const name = `${m.subject}/${m.level}/${m.topicSlug || "(no slug)"}`;
  if (!m.subject || !m.level || !m.topicSlug || !m.setTitle) problems.push(`${name}: needs subject, level, topicSlug and setTitle`);
  if (!Array.isArray(m.cards) || !m.cards.length) problems.push(`${name}: no cards`);
  const fronts = new Set();
  for (const [i, c] of (m.cards || []).entries()) {
    const where = `${name} card ${i + 1}`;
    // A tag is optional: the ESL, A2 AI / Medical Physics and AS measurement topics have no
    // syllabus statements at all, so a deck there cannot cite one. A code that IS given must
    // still be well formed, or the Tag line ships a typo.
    // Up to four numeric parts, matching the IAL specifications' 3.1.1.1 numbering.
    if (c.t !== undefined && !/^\d+(\.\d+){1,3}$/.test(String(c.t))) problems.push(`${where}: bad statement code ${JSON.stringify(c.t)}`);
    if (!c.f || String(c.f).trim().length < 6) problems.push(`${where}: front too short`);
    if (!c.b || String(c.b).trim().length < 10) problems.push(`${where}: back too short`);
    if (/[<>]|&#|\\uFFFD/.test(String(c.f) + String(c.b))) problems.push(`${where}: markup or U+FFFD in text`);
    const key = String(c.f).trim().toLowerCase();
    if (fronts.has(key)) problems.push(`${where}: duplicate front`);
    fronts.add(key);
  }
}
if (problems.length) {
  console.error("module validation failed:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

/* ── SQL ─────────────────────────────────────────────────────────────────── */

function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

// Only claim a tag when the deck actually carries one: several subjects have no
// syllabus statements at all, and a deck whose copy promises a Tag line it does not
// show is a small lie in the student's face.
const description = (m) =>
  m.cards.some((c) => c.t)
    ? `Recall cards for ${m.setTitle.replace(/ — Key Terms & Definitions$/, "")}, each tagged with the specification statement it covers.`
    : `Recall cards for ${m.setTitle.replace(/ — Key Terms & Definitions$/, "")}, drawn from this topic's notes.`;

const topicCte = (m) => `t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(m.subject)} and sl.level = ${lit(m.level)} and t.slug = ${lit(m.topicSlug)}
)`;

const statements = [];
for (const m of MODULES) {
  statements.push(`with ${topicCte(m)},
upd as (
  update public.flashcard_sets fs
  set description = ${lit(description(m))}, updated_at = now()
  from t
  where fs.topic_id = t.id and fs.title = ${lit(m.setTitle)}
  returning fs.id
)
insert into public.flashcard_sets (topic_id, title, description)
select t.id, ${lit(m.setTitle)}, ${lit(description(m))}
from t
where not exists (select 1 from upd);`);

  m.cards.forEach((c, index) => {
    const back = c.t ? `${c.b}<br><strong>Tag:</strong> ${c.t} · ${m.specCode || ""}` : c.b;
    statements.push(`with ${topicCte(m)},
s as (select fs.id from public.flashcard_sets fs join t on t.id = fs.topic_id where fs.title = ${lit(m.setTitle)}),
upd as (
  update public.flashcards f
  set "back" = ${lit(back)}, sort_order = ${index + 1}
  from s
  where f.set_id = s.id and f.front = ${lit(c.f)}
  returning f.id
)
insert into public.flashcards (set_id, front, "back", sort_order)
select s.id, ${lit(c.f)}, ${lit(back)}, ${index + 1}
from s
where not exists (select 1 from upd);`);
  });

  const frontList = m.cards.map((c) => lit(c.f)).join(",\n      ");
  statements.push(`delete from public.flashcards f
using public.flashcard_sets fs, public.topics t, public.subject_levels sl, public.subjects s
where f.set_id = fs.id and fs.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = ${lit(m.subject)} and sl.level = ${lit(m.level)} and fs.title = ${lit(m.setTitle)}
  and f.front not in (
      ${frontList})
  and not exists (select 1 from public.flashcard_progress fp where fp.flashcard_id = f.id);`);
}

const sql = statements.join("\n\n") + "\n";
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, sql);
const total = MODULES.reduce((n, m) => n + m.cards.length, 0);
console.log(`built ${MODULES.length} deck(s), ${total} cards, ${sql.length} chars of SQL → ${path.relative(ROOT, OUT) || OUT}`);
for (const m of MODULES) console.log(`  ${m.subject}/${m.level}/${m.topicSlug}: ${m.cards.length} cards · ${m.setTitle}`);

if (!APPLY) {
  console.log("dry run: nothing sent. Re-run with --apply to write.");
  process.exit(0);
}

function query(text) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ query: text });
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: `/v1/projects/${REF}/database/query`,
        method: "POST",
        headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) },
      },
      (res) => {
        let out = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (out += c));
        res.on("end", () => {
          if (res.statusCode >= 300) return reject(new Error(`HTTP ${res.statusCode}: ${out.slice(0, 600)}`));
          try {
            resolve(JSON.parse(out));
          } catch {
            resolve(out);
          }
        });
      },
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

(async () => {
  const wanted = [...new Set(MODULES.map((m) => `${m.subject}|${m.level}|${m.topicSlug}`))];
  const rows = await query(`select s.slug as subject, sl.level, t.slug as topic
    from public.topics t
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    where s.slug in (${[...new Set(MODULES.map((m) => lit(m.subject)))].join(", ")})`);
  const have = new Set(rows.map((r) => `${r.subject}|${r.level}|${r.topic}`));
  const missing = wanted.filter((w) => !have.has(w));
  if (missing.length) {
    console.error(`preflight failed: topic not found — ${missing.join(", ")}`);
    process.exit(1);
  }

  await query(sql);
  const check = await query(`select t.slug as topic, fs.title, count(f.id)::int as cards
    from public.flashcard_sets fs join public.flashcards f on f.set_id = fs.id join public.topics t on t.id = fs.topic_id
    where t.slug in (${[...new Set(MODULES.map((m) => lit(m.topicSlug)))].join(", ")})
    group by t.slug, fs.title order by t.slug`);
  for (const r of check) console.log(`  ${r.topic}: ${r.cards} cards (${r.title})`);
})().catch((e) => {
  console.error("FAIL", e.message);
  process.exit(1);
});
