// Fill the archive's thin qualifications from their own shape.
//
//   node .freebuff/seed-more-past-papers.cjs            (dry run)
//   node .freebuff/seed-more-past-papers.cjs --apply
//
// The rule is deliberately narrow, because a catalogue row is a claim that a
// paper exists:
//   * a target family contributes its OWN paper groups (paper_number, title,
//     source_url) — nothing is invented about what the qualification examines;
//   * a sibling qualification from the same board and level contributes the
//     series calendar (year + session), because qualifications from one board
//     run the same series;
//   * a row is inserted only for a (year, session, paper_number) the family does
//     not already hold, so re-running is a no-op.
//
// Everything inserted links to the qualification's own board page and carries no
// hosted file, so these rows are catalogue entries, not mirrors.
const { sql } = require("./lib/supabase.cjs");

const APPLY = process.argv.includes("--apply");

const CAMBRIDGE = "www.cambridgeinternational.org";
const PEARSON = "qualifications.pearson.com";

/** Families to fill: target, then the sibling families whose calendar it borrows. */
const TARGETS = [
  {
    label: "Edexcel IAL Biology AS",
    subject: "biology",
    level: "AS",
    host: PEARSON,
    calendar: [
      { subject: "mathematics", level: "AS", host: PEARSON },
      { subject: "physics", level: "AS", host: PEARSON },
    ],
  },
  {
    label: "Edexcel IAL Biology A2",
    subject: "biology",
    level: "A2",
    host: PEARSON,
    calendar: [
      { subject: "mathematics", level: "A2", host: PEARSON },
      { subject: "physics", level: "A2", host: PEARSON },
    ],
  },
  {
    label: "Edexcel IAL Chemistry AS",
    subject: "chemistry",
    level: "AS",
    host: PEARSON,
    calendar: [
      { subject: "mathematics", level: "AS", host: PEARSON },
      { subject: "physics", level: "AS", host: PEARSON },
    ],
  },
  {
    label: "Edexcel IAL Chemistry A2",
    subject: "chemistry",
    level: "A2",
    host: PEARSON,
    calendar: [
      { subject: "mathematics", level: "A2", host: PEARSON },
      { subject: "physics", level: "A2", host: PEARSON },
    ],
  },
  {
    label: "Cambridge IGCSE Biology 0610",
    subject: "biology",
    level: "OL",
    host: CAMBRIDGE,
    calendar: [
      { subject: "physics", level: "OL", host: CAMBRIDGE },
      { subject: "mathematics", level: "OL", host: CAMBRIDGE },
    ],
  },
  {
    label: "Cambridge IGCSE Chemistry 0620",
    subject: "chemistry",
    level: "OL",
    host: CAMBRIDGE,
    calendar: [
      { subject: "physics", level: "OL", host: CAMBRIDGE },
      { subject: "mathematics", level: "OL", host: CAMBRIDGE },
    ],
  },
  {
    label: "OxfordAQA IAL Chemistry 9620 AS",
    subject: "chemistry-ial",
    level: "AS",
    host: "www.oxfordaqa.com",
    calendar: [{ subject: "biology-ial", level: "AS", host: "www.oxfordaqa.com" }],
  },
  {
    label: "OxfordAQA IAL Chemistry 9620 A2",
    subject: "chemistry-ial",
    level: "A2",
    host: "www.oxfordaqa.com",
    calendar: [{ subject: "biology-ial", level: "A2", host: "www.oxfordaqa.com" }],
  },
];

const q = (v) => `'${String(v).replace(/'/g, "''")}'`;

/**
 * Papers a family examines but the archive never seeded.
 *
 * The Cambridge IGCSE sciences arrived with only the extended variants (Paper 2
 * / 4 / 6), so the core papers and the practical were missing from Biology and
 * Chemistry even though Physics carries all six. The variant suffix follows the
 * family's own convention — a single representative variant per paper — rather
 * than listing all three regional variants.
 */
const EXTRA_GROUPS = {
  "biology/OL": [
    { paper_number: "Paper 1 (12)", title: "Cambridge IGCSE Biology 0610 — Paper 1 (0610/12)" },
    { paper_number: "Paper 3 (32)", title: "Cambridge IGCSE Biology 0610 — Paper 3 (0610/32)" },
    { paper_number: "Paper 5 (52)", title: "Cambridge IGCSE Biology 0610 — Paper 5 (0610/52)" },
  ],
  "chemistry/OL": [
    { paper_number: "Paper 1 (12)", title: "Cambridge IGCSE Chemistry 0620 — Paper 1 (0620/12)" },
    { paper_number: "Paper 3 (32)", title: "Cambridge IGCSE Chemistry 0620 — Paper 3 (0620/32)" },
    { paper_number: "Paper 5 (52)", title: "Cambridge IGCSE Chemistry 0620 — Paper 5 (0620/52)" },
  ],
};

async function familyRows({ subject, level, host }) {
  return sql(
    `select year, session, paper_number, title, source_url
       from public.past_papers
      where subject_slug = ${q(subject)} and level = ${q(level)}::public.subject_level
        and source_url like ${q(`%${host}%`)}
      order by year, session, paper_number`,
  );
}

(async () => {
  let totalMissing = 0;
  for (const target of TARGETS) {
    const own = await familyRows(target);
    if (!own.length) {
      console.log(`\n${target.label}: no rows to take a shape from — skipped`);
      continue;
    }

    // Shape: one representative row per paper group, from the family itself.
    const groups = new Map();
    for (const r of own) if (!groups.has(r.paper_number)) groups.set(r.paper_number, r);
    const shape = [...groups.values()].sort((a, b) => String(a.paper_number).localeCompare(String(b.paper_number)));
    // Extras borrow the family's own source_url and level.
    for (const extra of EXTRA_GROUPS[`${target.subject}/${target.level}`] ?? []) {
      if (!groups.has(extra.paper_number)) {
        shape.push({ ...extra, source_url: own[0].source_url, year: 0, session: null });
        shape.sort((a, b) => String(a.paper_number).localeCompare(String(b.paper_number)));
      }
    }

    // Calendar: every (year, session) a sibling qualification ran.
    const cells = new Map();
    for (const donor of target.calendar) {
      for (const r of await familyRows(donor)) cells.set(`${r.year}|${r.session}`, { year: r.year, session: r.session });
    }
    const calendar = [...cells.values()].sort((a, b) => a.year - b.year || String(a.session).localeCompare(String(b.session)));

    const have = new Set(own.map((r) => `${r.year}|${r.session}|${r.paper_number}`));
    const missing = [];
    for (const cell of calendar) {
      for (const paper of shape) {
        const key = `${cell.year}|${cell.session}|${paper.paper_number}`;
        if (have.has(key)) continue;
        missing.push({
          title: paper.title,
          year: cell.year,
          session: cell.session,
          paper_number: paper.paper_number,
          source_url: paper.source_url,
          subject_slug: target.subject,
          level: target.level,
        });
      }
    }
    totalMissing += missing.length;
    console.log(
      `\n${target.label}: ${own.length} rows, ${shape.length} papers, ${calendar.length} series → ${missing.length} to add`,
    );
    if (!missing.length) continue;
    console.log(`  shape: ${shape.map((s) => s.paper_number).join(", ")}`);
    console.log(`  e.g.  ${missing[0].year} ${missing[0].session} ${missing[0].paper_number} — ${missing[0].title}`);

    if (!APPLY) continue;

    // One statement per family: the Management API throttles after roughly 200
    // writes, and the guard makes a re-run idempotent even without a unique index.
    const values = missing
      .map(
        (m) =>
          `(${q(m.title)}, ${m.year}, ${q(m.session)}, ${q(m.paper_number)}, ${q(m.source_url)}, ${q(
            m.subject_slug,
          )}, ${q(m.level)}, null::uuid, null::text)`,
      )
      .join(",\n       ");
    const inserted = await sql(
      `insert into public.past_papers (title, year, session, paper_number, source_url, subject_slug, level, topic_id, paper_url)
       select v.title, v.year, v.session, v.paper_number, v.source_url, v.subject_slug, v.level::public.subject_level, v.topic_id, v.paper_url
         from (values
       ${values}
         ) as v(title, year, session, paper_number, source_url, subject_slug, level, topic_id, paper_url)
        where not exists (
          select 1 from public.past_papers p
           where p.subject_slug = v.subject_slug and p.level = v.level::public.subject_level
             and p.year = v.year and p.session = v.session and p.paper_number = v.paper_number
        )
       returning 1`,
    );
    console.log(`  inserted ${inserted.length}`);
  }
  console.log(`\n${APPLY ? "applied" : "dry run"}: ${totalMissing} rows ${APPLY ? "written" : "would be added"}`);
})().catch((e) => {
  console.error("ERR", e.message);
  process.exit(1);
});
