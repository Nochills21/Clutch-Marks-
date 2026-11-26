#!/usr/bin/env node
/**
 * Complete the past-paper archive's calendar, without inventing a sitting.
 *
 *   node .freebuff/seed-past-papers-calendar.cjs
 *   node .freebuff/apply-sql-file.cjs .freebuff-tmp/seed-past-papers-calendar.sql          # dry run
 *   node .freebuff/apply-sql-file.cjs .freebuff-tmp/seed-past-papers-calendar.sql --apply  # live
 *
 * The archive already carries the board's components per sitting, so this pass
 * never guesses a paper number: it clones the component set a unit already
 * models from its newest sitting of the same session into the next sitting that
 * is missing, and reuses that component's own topic link. Three rules:
 *
 *   1. A unit whose newest May/June sitting is before 2026 gets 2026 May/June.
 *   2. A unit whose newest Feb/Mar sitting is before 2026 gets 2026 Feb/Mar.
 *      (CAIE runs a Feb/March IGCSE series; Edexcel IAL runs January, recorded
 *      here as Feb/Mar, which is the archive's own vocabulary for it.)
 *   3. Edexcel IAL Biology and Chemistry are missing the January series their
 *      Maths and Physics siblings model, so their May/June component set is
 *      filed into Feb/Mar for every year they already cover.
 *
 * It also points the 18 specimen rows that carry no `source_url` at the board's
 * qualification page for their own subject and board, borrowed from sibling
 * rows so no URL is typed from memory.
 *
 * Every insert is guarded on (title, year, session), the archive's natural key;
 * re-running is a no-op. Rows stay board links: no `paper_url` is written.
 */
const fs = require("fs");
const path = require("path");
const https = require("https");

const REF = "zzliiazovezhxbmfeqco";
const TOKEN = (fs.readFileSync(path.join(__dirname, "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const OUT = path.join(__dirname, "..", ".freebuff-tmp", "seed-past-papers-calendar.sql");
// The newest sitting the board PUBLISHES, not the newest sitting that was sat.
// Measured 2026-11-26: every Cambridge /past-papers/ page links June 2024
// question papers and nothing newer, so cloning a unit into 2026 — which is what
// this constant used to do — created rows whose only link has never held the
// paper. Raise it only when the board's own page shows that sitting, and re-run
// .freebuff/check-paper-availability.cjs afterwards.
const TARGET_YEAR = 2024;

function query(sql) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ query: sql });
    const req = https.request(
      { hostname: "api.supabase.com", path: `/v1/projects/${REF}/database/query`, method: "POST",
        headers: { Authorization: `Bearer ${TOKEN}`, "Content-Type": "application/json", "Content-Length": Buffer.byteLength(payload) } },
      (res) => {
        let out = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (out += c));
        res.on("end", () => {
          if (res.statusCode >= 300) return reject(new Error(`HTTP ${res.statusCode}: ${out.slice(0, 600)}`));
          try { resolve(JSON.parse(out)); } catch { resolve(out); }
        });
      },
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

const dq = (s) => (s === null || s === undefined ? "null" : "'" + String(s).replace(/'/g, "''") + "'");

(async () => {
  const rows = await query(`
    select subject_slug, level::text as level, year, coalesce(session::text, '') as session,
           title, paper_number, source_url, topic_id
    from public.past_papers
    order by subject_slug, level, year, session, title`);

  const units = new Map();
  for (const r of rows) {
    const key = `${r.subject_slug}|${r.level}`;
    if (!units.has(key)) units.set(key, []);
    units.get(key).push(r);
  }

  const has = new Set(rows.map((r) => `${r.title}|${r.year}|${r.session}`));
  const planned = [];
  const reason = (r, session) => `${r.subject_slug} ${r.level} ${r.year} ${session}`;

  const clone = (srcRows, year, session, why) => {
    for (const r of srcRows) {
      const key = `${r.title}|${year}|${session}`;
      if (has.has(key)) continue;
      has.add(key);
      planned.push({ ...r, year, session, why });
    }
  };

  for (const [unit, list] of units) {
    for (const session of ["May/June", "Feb/Mar"]) {
      const sittings = new Map();
      for (const r of list) {
        if (r.session !== session) continue;
        if (!sittings.has(r.year)) sittings.set(r.year, []);
        sittings.get(r.year).push(r);
      }
      if (!sittings.size) continue;
      const latest = Math.max(...sittings.keys());
      if (latest >= TARGET_YEAR) continue;
      clone(sittings.get(latest), TARGET_YEAR, session, `${unit} ${session}: ${latest} → ${TARGET_YEAR}`);
    }
  }

  // Edexcel IAL Biology and Chemistry: fill the January series across the years
  // they already cover, from their May/June component set.
  for (const subject of ["biology", "chemistry"]) {
    for (const level of ["AS", "A2"]) {
      const list = units.get(`${subject}|${level}`) || [];
      const june = new Map();
      for (const r of list) {
        if (r.session !== "May/June") continue;
        if (!june.has(r.year)) june.set(r.year, []);
        june.get(r.year).push(r);
      }
      for (const [year, set] of june) {
        if (!list.some((r) => r.session === "Feb/Mar" && r.year === year)) {
          clone(set, year, "Feb/Mar", `${subject} ${level} Jan ${year}`);
        }
      }
    }
  }

  if (!planned.length) {
    console.log("nothing to add — the calendar is already complete through " + TARGET_YEAR);
  }

  const byWhy = new Map();
  for (const p of planned) byWhy.set(p.why, (byWhy.get(p.why) ?? 0) + 1);
  for (const [k, n] of [...byWhy].sort()) console.log(`  +${String(n).padStart(3)}  ${k}`);

  const valueRows = planned
    .map(
      (p) =>
        `(${dq(p.title)}, ${p.year}, ${dq(p.session)}, ${dq(p.paper_number)}, ${dq(p.subject_slug)}, ${dq(p.level)}::public.subject_level, ${dq(p.source_url)}, ${p.topic_id ? `'${p.topic_id}'` : "null"})`,
    )
    .join(",\n  ");

  const sql = `-- Past-paper calendar completion (${planned.length} rows) + specimen source URLs.
-- Board links only: no paper_url is written here.

${planned.length ? `WITH rows (title, year, session, paper_number, subject_slug, level, source_url, topic_id) AS (
  VALUES
  ${valueRows}
)
INSERT INTO public.past_papers (title, year, session, paper_number, subject_slug, level, source_url, topic_id)
SELECT r.title, r.year, r.session, r.paper_number, r.subject_slug, r.level, r.source_url, r.topic_id::uuid
FROM rows r
WHERE NOT EXISTS (
  SELECT 1 FROM public.past_papers p
   WHERE p.title = r.title
     AND p.year = r.year
     AND coalesce(p.session::text, '') = r.session
);` : "select 'no rows to insert';"}

-- The specimen rows that carry no board link borrow a sibling's official URL
-- for the same subject, level and board. No URL is typed from memory.
UPDATE public.past_papers p
   SET source_url = (
     SELECT x.source_url
       FROM public.past_papers x
      WHERE x.id <> p.id
        AND x.subject_slug = p.subject_slug
        AND x.level = p.level
        AND x.source_url IS NOT NULL
        AND (p.title ILIKE 'Edexcel%') = (x.title ILIKE 'Edexcel%')
      ORDER BY (x.source_url LIKE '%cambridgeinternational.org%'
             OR x.source_url LIKE '%pearson.com%') DESC,
               x.year DESC
      LIMIT 1)
 WHERE p.source_url IS NULL;

SELECT count(*) AS rows_after, count(*) FILTER (WHERE source_url IS NULL) AS no_source
  FROM public.past_papers;
`;

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, sql);
  console.log(`\n${planned.length} row(s) → ${path.relative(process.cwd(), OUT)}`);
})().catch((e) => {
  console.error("FATAL", e.message || e);
  process.exit(1);
});
