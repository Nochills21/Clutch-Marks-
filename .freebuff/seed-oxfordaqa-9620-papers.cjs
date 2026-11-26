#!/usr/bin/env node
// Catalogue the five OxfordAQA International AS/A-level Chemistry (9620)
// papers. These are links to the board's own resource page, never hosted PDFs:
// the archive deliberately does not distribute board papers.
const { sql } = require("./lib/supabase.cjs");

const SOURCE = "https://www.oxfordaqa.com/resources-for-teachers?qualification_id=1367";
const YEAR = 2024;
const SESSION = "May/June";

const PAPERS = [
  {
    title: "OxfordAQA International AS Chemistry 9620 — Paper 1 Inorganic 1 and Physical 1",
    paperNumber: "Paper 1",
    level: "AS",
    topicSlug: "3-1-1",
  },
  {
    title: "OxfordAQA International AS Chemistry 9620 — Paper 2 Organic 1 and Physical 1",
    paperNumber: "Paper 2",
    level: "AS",
    topicSlug: "3-3-1",
  },
  {
    title: "OxfordAQA International A-level Chemistry 9620 — Paper 1 Inorganic 2 and Physical 2",
    paperNumber: "Paper 1",
    level: "A2",
    topicSlug: "3-1-8",
  },
  {
    title: "OxfordAQA International A-level Chemistry 9620 — Paper 2 Organic 2 and Physical 2",
    paperNumber: "Paper 2",
    level: "A2",
    topicSlug: "3-3-7",
  },
  {
    title: "OxfordAQA International A-level Chemistry 9620 — Paper 3 Practical and Synoptic",
    paperNumber: "Paper 3",
    level: "A2",
    topicSlug: "3-3-14",
  },
];

const literal = (value) => {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
};

async function main() {
  for (const row of PAPERS) {
    const inserted = await sql(`
      insert into public.past_papers
        (title, year, session, paper_number, topic_id, source_url, subject_slug, level)
      select ${literal(row.title)}, ${YEAR}, ${literal(SESSION)}, ${literal(row.paperNumber)},
             t.id, ${literal(SOURCE)}, 'chemistry-ial', ${literal(row.level)}
      from public.topics t
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
      where s.slug = 'chemistry-ial'
        and sl.level = ${literal(row.level)}
        and t.slug = ${literal(row.topicSlug)}
        and not exists (
          select 1 from public.past_papers p
          where p.subject_slug = 'chemistry-ial'
            and p.level = ${literal(row.level)}
            and p.paper_number = ${literal(row.paperNumber)}
        )
      returning id
    `);
    console.log(`${inserted.length ? "inserted" : "exists"}  ${row.level} ${row.paperNumber}`);
  }

  const rows = await sql(`
    select p.title, p.paper_number, p.level, p.source_url, t.slug
    from public.past_papers p
    join public.topics t on t.id = p.topic_id
    where p.subject_slug = 'chemistry-ial'
    order by p.level, p.paper_number
  `);
  console.log(`VERIFY ${rows.length} paper row(s)`);
  for (const row of rows) console.log(`  ${row.level} ${row.paper_number} -> ${row.slug}`);
  if (rows.length !== 5) throw new Error(`expected 5 paper rows, found ${rows.length}`);
}

main().catch((error) => {
  console.error("FAILED:", error.message);
  process.exit(1);
});
