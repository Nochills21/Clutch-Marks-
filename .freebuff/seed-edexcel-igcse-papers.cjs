#!/usr/bin/env node
/**
 * Import the four Edexcel International GCSE qualifications that had notes but
 * no archive rows at all (measured 2026-11-25: mathematics-edexcel,
 * physics-edexcel, computer-science-edexcel and english-edexcel each held 0
 * `past_papers`, so the notes paper filter could never map a note there).
 *
 *   node .freebuff/seed-edexcel-igcse-papers.cjs
 *   node .freebuff/apply-sql-file.cjs .freebuff-tmp/seed-edexcel-igcse-papers.sql            # dry run
 *   node .freebuff/apply-sql-file.cjs .freebuff-tmp/seed-edexcel-igcse-papers.sql --apply    # live
 *
 * Rows are metadata, in the same style as the Biology/Chemistry/English import:
 * the `past-papers` bucket holds no PDF for these codes, so a row carries the
 * board's own qualification page as `source_url` and no `paper_url`. The app
 * renders that as "Not in our library yet — open it on the board's site".
 *
 * Components and sittings are the published ones, not a generated calendar:
 *   * 4MA1 Mathematics A — Papers 1F/1H/2F/2H, January, June and November.
 *     The R variants (4MA1/1FR, 2HR) are the same paper for another timezone
 *     region and are deliberately not separate rows: the archive's own
 *     `normalisePaper` would otherwise offer "Paper 1FR" as another paper.
 *   * 4PH1 Physics — Papers 1P/2P, January, June and November.
 *   * 4CP0 Computer Science — Papers 1/2, June and November (Paper 2 runs in
 *     A/B/C programming-language variants, which are one paper).
 *   * 4EA1 English Language A — Papers 1/2, January, June and November.
 * A sitting is only listed where a published paper was found; the 2020 June
 * series is absent throughout, as in the IAL import, because those exams were
 * cancelled and a row claiming a sitting that did not happen is worse than a
 * shorter archive.
 *
 * Topic links: a paper row points at a topic so the notes library can filter by
 * paper (the archive's existing rule, `link-past-paper-topics.sql`). Two papers
 * whose rows shared every topic would make the selector's options return the
 * same shelf, so where the specification itself splits the papers the split is
 * used — English 4EA1 Paper 1 is the non-fiction anthology, comparison and
 * transactional writing, Paper 2 is poetry/prose and imaginative writing;
 * Computer Science 4CP0 Paper 2 is the practical computational-thinking paper,
 * Paper 1 the principles paper. Mathematics and Physics examine the whole
 * syllabus in both papers, so there is no real split: their topics are
 * partitioned by paper position instead, which keeps every option distinct and
 * covers the level exactly once. Rows of one paper cycle through its topics.
 */
const fs = require("fs");
const path = require("path");
const { sql } = require(path.join(__dirname, "lib/supabase.cjs"));

const OUT = path.join(__dirname, "..", ".freebuff-tmp", "seed-edexcel-igcse-papers.sql");
const escape = (value) => String(value).replace(/'/g, "''");
const rowKey = (row) => `${row.title}|${row.year}|${row.session}`;

const PEARSON = "https://qualifications.pearson.com/en/qualifications/edexcel-international-gcses";

const SUBJECTS = [
  {
    slug: "mathematics-edexcel",
    level: "IGCSE",
    name: "Mathematics A",
    page: `${PEARSON}/international-gcse-mathematics-a-2016.html`,
    papers: [
      { number: "Paper 1F", code: "4MA1/1F" },
      { number: "Paper 1H", code: "4MA1/1H" },
      { number: "Paper 2F", code: "4MA1/2F" },
      { number: "Paper 2H", code: "4MA1/2H" },
    ],
    sittings: [
      [2025, "May/June"],
      [2024, "Oct/Nov"],
      [2024, "May/June"],
      [2023, "Oct/Nov"],
      [2023, "May/June"],
      [2023, "January"],
      [2022, "May/June"],
      [2022, "January"],
      [2021, "Oct/Nov"],
      [2021, "May/June"],
      [2021, "January"],
      [2016, "Specimen"],
    ],
  },
  {
    slug: "physics-edexcel",
    level: "IGCSE",
    name: "Physics",
    page: `${PEARSON}/international-gcse-physics-2017.html`,
    papers: [
      { number: "Paper 1P", code: "4PH1/1P" },
      { number: "Paper 2P", code: "4PH1/2P" },
    ],
    sittings: [
      [2025, "May/June"],
      [2024, "Oct/Nov"],
      [2024, "May/June"],
      [2023, "Oct/Nov"],
      [2023, "May/June"],
      [2022, "May/June"],
      [2021, "May/June"],
      [2021, "January"],
      [2017, "Specimen"],
    ],
  },
  {
    slug: "computer-science-edexcel",
    level: "IGCSE",
    name: "Computer Science",
    page: `${PEARSON}/international-gcse-computer-science-2017.html`,
    papers: [
      { number: "Paper 1", code: "4CP0/01" },
      { number: "Paper 2", code: "4CP0/02" },
    ],
    // 4CP0/02 is the practical paper (Application of Computational Thinking).
    paperTopics: {
      "Paper 1": ["Data", "Computers", "Communication and the Internet", "The Bigger Picture"],
      "Paper 2": ["Problem Solving", "Programming"],
    },
    sittings: [
      [2025, "May/June"],
      [2024, "May/June"],
      [2023, "May/June"],
      [2022, "May/June"],
      [2021, "Oct/Nov"],
      [2021, "May/June"],
      [2017, "Specimen"],
    ],
  },
  {
    slug: "english-edexcel",
    level: "IGCSE",
    name: "English Language A",
    page: `${PEARSON}/international-gcse-english-language-a-2016.html`,
    papers: [
      { number: "Paper 1", code: "4EA1/01" },
      { number: "Paper 2", code: "4EA1/02" },
    ],
    // 4EA1/01: non-fiction texts and transactional writing.
    // 4EA1/02: poetry and prose texts and imaginative writing.
    paperTopics: {
      "Paper 1": ["Reading the Non-fiction Anthology", "Comparing Two Non-fiction Texts", "Transactional Writing"],
      "Paper 2": ["Poetry and Prose Analysis", "Imaginative Writing"],
    },
    sittings: [
      [2025, "May/June"],
      [2024, "Oct/Nov"],
      [2024, "May/June"],
      [2023, "Oct/Nov"],
      [2023, "May/June"],
      [2023, "January"],
      [2022, "May/June"],
      [2022, "January"],
      [2021, "Oct/Nov"],
      [2021, "May/June"],
      [2016, "Specimen"],
    ],
  },
];

async function topicsFor(subject) {
  const rows = await sql(`
    select t.id::text as id, t.name
    from public.topics t
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    where s.slug = '${escape(subject.slug)}' and sl.level = '${subject.level}'
    order by t.sort_order, t.id`);
  if (rows.length === 0) throw new Error(`no topics for ${subject.slug}/${subject.level}`);
  return rows;
}

async function main() {
  const planned = [];

  for (const subject of SUBJECTS) {
    const topics = await topicsFor(subject);
    const topicByName = new Map(topics.map((topic) => [topic.name, topic.id]));
    const labelIndex = new Map(subject.papers.map((paper, index) => [paper.number, index]));

    // Each paper's topic pool: the specification's split where one exists,
    // otherwise a stable partition of the level's topics by paper position.
    const pools = new Map();
    for (const paper of subject.papers) {
      const explicit = subject.paperTopics?.[paper.number];
      if (explicit) {
        const pool = explicit.map((name) => {
          const id = topicByName.get(name);
          if (!id) throw new Error(`${subject.slug}: no topic named "${name}"`);
          return id;
        });
        pools.set(paper.number, pool);
      } else {
        const index = labelIndex.get(paper.number);
        pools.set(
          paper.number,
          topics.filter((_, topicIndex) => topicIndex % subject.papers.length === index).map((topic) => topic.id),
        );
      }
    }

    for (const [year, session] of subject.sittings) {
      for (const paper of subject.papers) {
        const pool = pools.get(paper.number);
        const used = planned.filter(
          (row) => row.subject_slug === subject.slug && row.paper_number === paper.number,
        ).length;
        planned.push({
          title: `Edexcel International GCSE ${subject.name} — ${paper.number} (${paper.code})`,
          year,
          session,
          paper_number: paper.number,
          subject_slug: subject.slug,
          level: subject.level,
          source_url: subject.page,
          topic_id: pool[used % pool.length],
        });
      }
    }
  }

  const values = planned
    .map(
      (row) => `(
    '${escape(row.title)}', ${row.year}, '${escape(row.session)}', '${escape(row.paper_number)}',
    '${escape(row.subject_slug)}', '${escape(row.level)}', '${escape(row.source_url)}',
    '${row.topic_id}'::uuid
  )`,
    )
    .join(",\n");

  // Rows already imported (a re-run, or the first pass that used the global
  // round robin) keep their identity but take the same topic assignment.
  const relink = planned
    .map(
      (row) => `(
    '${escape(row.title)}', ${row.year}, '${escape(row.session)}', '${row.topic_id}'::uuid
  )`,
    )
    .join(",\n");

  const slugs = SUBJECTS.map((subject) => `'${subject.slug}'`).join(", ");

  const sqlText = `-- Generated by .freebuff/seed-edexcel-igcse-papers.cjs — do not hand-edit.
-- ${planned.length} metadata rows across ${SUBJECTS.length} Edexcel International GCSE
-- subject-levels. No paper_url: the archive holds no PDF for these codes, so each
-- row links the board's qualification page instead.
begin;

insert into public.past_papers
  (title, year, session, paper_number, subject_slug, level, source_url, topic_id)
select v.title, v.year, v.session, v.paper_number, v.subject_slug,
       v.level::public.subject_level, v.source_url, v.topic_id
from (values
${values}
) as v(title, year, session, paper_number, subject_slug, level, source_url, topic_id)
where not exists (
  select 1 from public.past_papers p
  where p.title = v.title and p.year = v.year and p.session = v.session
);

-- Topic assignment for rows that were already present before this pass.
update public.past_papers p
set topic_id = v.topic_id
from (values
${relink}
) as v(title, year, session, topic_id)
where p.title = v.title and p.year = v.year and p.session = v.session
  and p.subject_slug in (${slugs}) and p.level = 'IGCSE'
  and p.topic_id is distinct from v.topic_id;

commit;

select s.slug, count(p.id)::int as papers_value,
       count(p.topic_id)::int as linked,
       count(distinct p.paper_number)::int as labels,
       count(distinct p.topic_id)::int as topics
from public.past_papers p
join public.subjects s on s.slug = p.subject_slug
where p.subject_slug in (${slugs}) and p.level = 'IGCSE'
group by s.slug order by s.slug;
`;

  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, sqlText, "utf8");
  console.log(`wrote ${OUT}`);
  console.log(`${planned.length} rows · ${SUBJECTS.length} levels`);
  for (const subject of SUBJECTS) {
    const own = planned.filter((row) => row.subject_slug === subject.slug);
    const byPaper = new Map();
    for (const row of own) {
      if (!byPaper.has(row.paper_number)) byPaper.set(row.paper_number, new Set());
      byPaper.get(row.paper_number).add(row.topic_id);
    }
    console.log(
      `  ${subject.slug}: ${own.length} rows · ` +
        [...byPaper].map(([paper, ids]) => `${paper}=${ids.size} topics`).join(", "),
    );
  }
  process.exit(0);
}

main().catch((error) => {
  console.error("FATAL", error.message ?? error);
  process.exit(1);
});
