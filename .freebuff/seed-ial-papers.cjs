#!/usr/bin/env node
/**
 * Deepen the OxfordAQA International A-level past-paper archive: Biology
 * (9610), Mathematics (9660) and Physics (9630).
 *
 *   node .freebuff/seed-ial-papers.cjs           # dry run
 *   node .freebuff/seed-ial-papers.cjs --apply   # writes
 *
 * First pass (2026-11-06) added eight sittings and left seven topics (six
 * Biology AS, one Mathematics AS) with no row filed under themselves — their
 * pages still listed the level's papers through the app's level fallback, but
 * the archive check, and the promise of an archive per topic, wanted a row of
 * their own. This pass adds the sittings each subject's own past-paper library
 * lists and files every row under a topic of the paper that examines it,
 * balancing within that unit (see `group-ial-papers-by-unit.cjs`).
 *
 * Sittings, evidenced from the board's resources pages (search index,
 * 2026-11-06):
 *   Biology  Jan 2026, May/June 2025, Jan 2025, May/June 2024, Jan 2024,
 *            May/June 2023, Jan 2023, May/June 2022, Jan 2022, Jan 2021,
 *            Jan 2020, May/June 2019   (9610: AS from May/June 2017,
 *            A-level from May/June 2018 — specification 5.1)
 *   Physics  Jan 2026, May/June 2025, Jan 2025, May/June 2024, Jan 2024,
 *            May/June 2023, Jan 2023, May/June 2022, Jan 2022, Jan 2021
 *            (9630: exams from May/June 2020; Jan 2021 is the earliest
 *            sitting this qualification's library lists)
 *   Maths    Jan 2026, May/June 2025, Jan 2025, May/June 2024, Jan 2024,
 *            May/June 2023, Jan 2023, May/June 2022, Jan 2022, Jan 2021
 *
 * May/June 2020 is deliberately absent: no listing for it was found, and a
 * row claiming a sitting that did not happen is worse than a shorter archive.
 *
 * Paper components are the published assessment structure read from the
 * qualification pages. Rows link the board's own qualification page and never
 * a PDF. Idempotent on (title, year, session).
 */
const { sql } = require("./lib/supabase.cjs");
const { paperForTopic } = require("./lib/ial-units.cjs");

const APPLY = process.argv.includes("--apply");
const escape = (value) => String(value).replace(/'/g, "''");

const SITTINGS_2026 = [
  { year: 2026, session: "January" },
  { year: 2025, session: "May/June" },
  { year: 2025, session: "January" },
  { year: 2024, session: "May/June" },
  { year: 2024, session: "January" },
  { year: 2023, session: "May/June" },
  { year: 2023, session: "January" },
  { year: 2022, session: "May/June" },
  { year: 2022, session: "January" },
  { year: 2021, session: "January" },
];

const SUBJECTS = [
  {
    slug: "biology-ial",
    code: "9610",
    name: "Biology",
    page: "https://www.oxfordaqa.com/qualification/international-as-and-a-level-biology-9610/",
    sittings: [...SITTINGS_2026, { year: 2020, session: "January" }, { year: 2019, session: "May/June" }],
    as: [
      { paper_number: "Paper 1", name: "Paper 1: The Diversity of Living Organisms" },
      { paper_number: "Paper 2", name: "Paper 2: Biological Systems and Disease" },
    ],
    a2: [
      { paper_number: "Paper 1", name: "Paper 1: Populations and Genes" },
      { paper_number: "Paper 2", name: "Paper 2: Control" },
      { paper_number: "Paper 3", name: "Paper 3: Synoptic Paper" },
    ],
  },
  {
    slug: "physics-ial",
    code: "9630",
    name: "Physics",
    page: "https://www.oxfordaqa.com/qualification/international-as-and-a-level-physics-9630/",
    sittings: SITTINGS_2026,
    as: [
      { paper_number: "Paper 1", name: "Paper 1: Mechanics, Materials and Atoms" },
      { paper_number: "Paper 2", name: "Paper 2: Electricity, Waves and Particles" },
    ],
    a2: [
      { paper_number: "Paper 1", name: "Paper 1: Fields and Their Consequences" },
      { paper_number: "Paper 2", name: "Paper 2: Energy and Energy Resources" },
      { paper_number: "Paper 3", name: "Paper 3: Physics in Practice" },
    ],
  },
  {
    slug: "mathematics-ial",
    code: "9660",
    name: "Mathematics",
    page: "https://www.oxfordaqa.com/qualification/international-as-and-a-level-mathematics-9660/",
    sittings: SITTINGS_2026,
    as: [
      { paper_number: "Paper 1", name: "Paper 1: Unit P1" },
      { paper_number: "Paper 2", name: "Paper 2: Unit PSM1" },
    ],
    a2: [
      { paper_number: "Paper 1", name: "Paper 1: Unit P2" },
      { paper_number: "Paper 2 (Option A)", name: "Paper 2 (Option A): Unit S2" },
      { paper_number: "Paper 2 (Option B)", name: "Paper 2 (Option B): Unit M2" },
    ],
  },
];

const title = (subject, paper) => `OxfordAQA International A-level ${subject.name} ${subject.code} — ${paper.name}`;

async function main() {
  const plan = [];
  const problems = [];

  for (const subject of SUBJECTS) {
    for (const level of ["AS", "A2"]) {
      const topics = await sql(`
        select t.id, t.slug, t.sort_order,
               (select count(*) from past_papers p where p.topic_id = t.id)::int as own
        from topics t
        join subject_levels sl on sl.id = t.subject_level_id
        join subjects s on s.id = sl.subject_id
        where s.slug = '${subject.slug}' and sl.level = '${level}'
        order by t.sort_order, t.slug`);
      if (!topics.length) {
        problems.push(`${subject.slug} ${level}: no topics`);
        continue;
      }
      const components = level === "AS" ? subject.as : subject.a2;
      const rows = [];
      for (const sitting of subject.sittings) {
        for (const paper of components) rows.push({ ...sitting, ...paper });
      }
      plan.push({ subject, level, topics, rows });
    }
  }

  if (problems.length) {
    console.error("\n" + problems.join("\n"));
    process.exit(1);
  }

  const existing = await sql(`select title, year, session from past_papers`);
  const seen = new Set(existing.map((r) => `${r.title}|${r.year}|${r.session}`));

  const inserts = [];
  for (const { subject, level, topics, rows } of plan) {
    // File each sitting under a topic of the paper that examines it, balancing
    // within that paper. The topic page reads a topic's unit from
    // `frontend/src/lib/ialPaperUnits.ts`; a row filed under another unit's
    // topic puts a paper on the page that does not examine the topic — that is
    // what `.freebuff/group-ial-papers-by-unit.cjs` repaired.
    const unitTopics = new Map();
    for (const t of topics) {
      const unit = paperForTopic(subject.slug, level, t.slug);
      if (!unit) continue;
      if (!unitTopics.has(unit.paperNumber)) unitTopics.set(unit.paperNumber, []);
      unitTopics.get(unit.paperNumber).push(t);
    }
    const counts = new Map(
      [...unitTopics].map(([paperNumber, list]) => [paperNumber, list.map((t) => t.own)]),
    );
    const allCounts = topics.map((t) => t.own);
    for (const row of rows) {
      const t = title(subject, row);
      if (seen.has(`${t}|${row.year}|${row.session}`)) continue;
      seen.add(`${t}|${row.year}|${row.session}`);
      const list = unitTopics.get(row.paper_number) ?? topics;
      const c = counts.get(row.paper_number) ?? allCounts;
      let pick = 0;
      for (let i = 1; i < c.length; i += 1) if (c[i] < c[pick]) pick = i;
      c[pick] += 1;
      inserts.push({ ...row, title: t, subject, level, topic: list[pick] });
    }
    const uncovered = topics.filter((_, i) => counts[i] === 0);
    console.log(
      `${subject.slug} ${level}: ${topics.length} topics, ${rows.length} sittings×papers, ` +
        `${topics.length - uncovered.length}/${topics.length} topics with their own papers` +
        (uncovered.length ? ` — uncovered: ${uncovered.map((t) => t.slug).join(", ")}` : ""),
    );
  }

  console.log(`\n${inserts.length} new row(s) to add`);

  if (!APPLY) {
    console.log("dry run — nothing written. Re-run with --apply.");
    return;
  }

  let inserted = 0;
  for (const row of inserts) {
    const statement = `
      insert into past_papers (title, year, session, paper_number, topic_id, paper_url, mark_scheme_url, source_url, subject_slug, level)
      values ('${escape(row.title)}', ${row.year}, '${escape(row.session)}', '${escape(row.paper_number)}',
              '${row.topic.id}', null, null, '${escape(row.subject.page)}', '${escape(row.subject.slug)}', '${row.level}')`;
    for (let attempt = 1; ; attempt += 1) {
      try {
        await sql(statement);
        inserted += 1;
        break;
      } catch (error) {
        const throttled = /429|Too Many Requests|ThrottlerException/i.test(error.message);
        if (!throttled || attempt === 5) throw error;
        await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
      }
    }
  }
  console.log(`inserted ${inserted} paper row(s).`);

  const check = await sql(`
    select s.slug, sl.level, count(p.id)::int as rows,
           count(distinct p.topic_id)::int as topics_with_own_papers,
           (select count(*) from topics t2 where t2.subject_level_id = sl.id)::int as topics
    from topics t
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    left join past_papers p on p.topic_id = t.id
    where s.slug in ('biology-ial','mathematics-ial','physics-ial')
    group by 1,2, sl.id order by 1,2`);
  for (const row of check) {
    console.log(
      `${row.slug} ${row.level}: ${row.rows} rows, ${row.topics_with_own_papers}/${row.topics} topics with own papers`,
    );
  }
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
