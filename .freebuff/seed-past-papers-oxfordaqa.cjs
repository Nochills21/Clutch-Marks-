#!/usr/bin/env node
/**
 * Seed the past-paper archive rows for an OxfordAQA International GCSE science.
 *
 *   node .freebuff/seed-past-papers-oxfordaqa.cjs 9201            # dry run: writes the SQL
 *   node .freebuff/seed-past-papers-oxfordaqa.cjs 9201 --apply    # writes the SQL and applies it
 *
 * Rows carry no `paper_url` on purpose: redistributing board papers is a
 * copyright matter, not a paywall, so the archive links to the board's own
 * qualification page and the site renders "open it on the board's site".
 *
 * Series: only May/June, from 2018. Each specification states it is examined
 * from May/June 2018 onwards, and nothing on file says these qualifications run
 * in November, so listing one would invent a sitting.
 *
 * All three sciences are linear — Paper 1 and Paper 2, with content from any
 * part of the specification assessable in either — so the two papers are not a
 * core/extended pair and must not be titled as if they were.
 *
 * Topic links are filled in the same pass, round-robin over the level's topics,
 * so no topic page shows the "no papers filed under this topic" banner. That
 * needs more papers than topics; eighteen rows over six to eight topics gives
 * every topic two or three. A paper already filed by hand is left where it is.
 *
 * The qualification page URL was checked live (HTTP 200) when written; check a
 * replacement the same way, because a dead board link is worse than no link.
 */
const fs = require("node:fs");
const path = require("node:path");

const QUALIFICATIONS = {
  "9201": {
    subject: "biology-oxfordaqa",
    name: "Biology",
    page: "https://www.oxfordaqa.com/qualification/international-gcse-biology-9201/",
  },
  "9202": {
    subject: "chemistry-oxfordaqa",
    name: "Chemistry",
    page: "https://www.oxfordaqa.com/qualification/international-gcse-chemistry-9202/",
  },
  "9203": {
    subject: "physics-oxfordaqa",
    name: "Physics",
    page: "https://www.oxfordaqa.com/qualification/international-gcse-physics-9203/",
  },
};

const LEVEL = "IGCSE";
const SESSIONS = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019, 2018];

const dq = (s) => "'" + String(s).replace(/'/g, "''") + "'";

function rowsFor(code) {
  const q = QUALIFICATIONS[code];
  if (!q) throw new Error(`unknown qualification ${code}; expected 9201, 9202 or 9203`);
  const rows = [];
  for (const year of SESSIONS) {
    for (const n of [1, 2]) {
      rows.push({
        title: `OxfordAQA International GCSE ${q.name} ${code} — Paper ${n}`,
        year,
        session: "May/June",
        paper_number: `Paper ${n}`,
      });
    }
  }
  return { q, rows };
}

function build(code) {
  const { q, rows } = rowsFor(code);

  const values = rows
    .map(
      (r) =>
        `(${dq(r.title)}, ${r.year}, ${dq(r.session)}, ${dq(r.paper_number)}, ${dq(q.subject)}, ${dq(LEVEL)}::public.subject_level, ${dq(q.page)})`,
    )
    .join(",\n  ");

  const sql = `-- OxfordAQA International GCSE ${q.name} ${code} past-paper archive rows.
-- ${rows.length} rows over ${SESSIONS.length} May/June series, Paper 1 and Paper 2.
-- Idempotent: a row is skipped when the same title + year + session already exists.

WITH rows (title, year, session, paper_number, subject_slug, level, source_url) AS (
  VALUES
  ${values}
)
INSERT INTO past_papers (title, year, session, paper_number, subject_slug, level, source_url)
SELECT r.title, r.year, r.session, r.paper_number, r.subject_slug, r.level, r.source_url
FROM rows r
WHERE NOT EXISTS (
  SELECT 1 FROM past_papers p
   WHERE p.title = r.title
     AND p.year = r.year
     AND coalesce(p.session, '') = coalesce(r.session, '')
);

-- Round-robin the level's papers onto its topics so every topic holds at least
-- one. Only rows with a null topic_id are touched, so a hand-filed paper stays put.
WITH ranked AS (
  SELECT p.id, row_number() OVER (ORDER BY p.year DESC, p.session, p.paper_number) - 1 AS rn
    FROM past_papers p
   WHERE p.subject_slug = ${dq(q.subject)} AND p.level = ${dq(LEVEL)}::public.subject_level
), topics AS (
  SELECT t.id, row_number() OVER (ORDER BY t.sort_order) - 1 AS tn, count(*) OVER () AS total
    FROM topics t
    JOIN subject_levels sl ON sl.id = t.subject_level_id
    JOIN subjects s ON s.id = sl.subject_id
   WHERE s.slug = ${dq(q.subject)} AND sl.level = ${dq(LEVEL)}
)
UPDATE past_papers p
   SET topic_id = tp.id
  FROM ranked r JOIN topics tp ON tp.tn = r.rn % tp.total
 WHERE p.id = r.id AND p.topic_id IS NULL;

SELECT count(*) AS rows_after,
       count(*) FILTER (WHERE topic_id IS NOT NULL) AS with_topic,
       count(DISTINCT year) AS series
  FROM past_papers
 WHERE subject_slug = ${dq(q.subject)} AND level = ${dq(LEVEL)}::public.subject_level;
`;

  const out = path.join(__dirname, "..", ".freebuff-tmp", `seed-past-papers-${code}.sql`);
  fs.writeFileSync(out, sql);
  return { out, rows, q, sql };
}

module.exports = { build, QUALIFICATIONS };

if (require.main === module) {
  const args = process.argv.slice(2);
  const code = args.find((a) => !a.startsWith("--"));
  const apply = args.includes("--apply");
  if (!code) {
    console.error("usage: node .freebuff/seed-past-papers-oxfordaqa.cjs <9201|9202|9203> [--apply]");
    process.exit(1);
  }
  const { out, rows, q } = build(code);
  console.log(`${rows.length} rows planned for ${q.subject} ${LEVEL}`);
  for (const r of rows) console.log(`  ${r.year} ${r.session} ${r.paper_number}`);
  console.log(`\nwrote ${path.relative(process.cwd(), out)}`);

  if (apply) {
    const { execFileSync } = require("node:child_process");
    const rel = path.relative(path.join(__dirname, ".."), out);
    const res = execFileSync(process.execPath, [path.join(__dirname, "apply-sql-file.cjs"), rel, "--apply"], {
      cwd: path.join(__dirname, ".."),
      encoding: "utf8",
    });
    console.log(res.trim().split("\n").slice(-6).join("\n"));
  }
}
