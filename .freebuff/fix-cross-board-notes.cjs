#!/usr/bin/env node
/**
 * Re-home content filed under the wrong exam board.
 *
 * The audit (`.freebuff/audit-cross-board-content.cjs`) finds rows whose title or
 * opening paragraph claims a board other than the one on their subject level.
 * Those rows belong on the level that actually carries that board: the same
 * subject's `-edexcel` / `-oxfordaqa` sibling, same level, same topic slug when
 * it exists, otherwise the sibling level's first topic.
 *
 * Nothing is deleted: the move keeps every row, and the mapping it wrote is
 * printed (and optionally saved with --json) so it can be reversed.
 *
 *   node .freebuff/fix-cross-board-notes.cjs            # dry run
 *   node .freebuff/fix-cross-board-notes.cjs --apply    # move the rows
 *
 * A row whose board has no sibling subject is reported as unrepairable rather
 * than moved somewhere merely plausible.
 */
const fs = require("node:fs");
const { sql } = require("./lib/supabase.cjs");
const { checkRow, htmlToText } = require("./board-match.cjs");

const apply = process.argv.includes("--apply");
const jsonOut = process.argv.includes("--json")
  ? process.argv[process.argv.indexOf("--json") + 1]
  : null;

const SIBLING_SUFFIX = { edexcel: "-edexcel", oxfordaqa: "-oxfordaqa" };

function baseSlug(slug) {
  return String(slug).replace(/-(edexcel|oxfordaqa|ial)$/, "");
}

async function main() {
  const rows = await sql(`
    with rows as (
      select 'study_materials'::text as table_name, s.slug as subject_slug, s.name as subject_name,
             sl.id as level_id, sl.level, sl.board, sl.subject_id, t.id as topic_id, t.slug as topic_slug,
             m.id, m.title, left(coalesce(m.content, ''), 1200) as body
      from public.study_materials m
      join public.topics t on t.id = m.topic_id
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
      where m.paper_id is null
      union all
      select 'lessons', s.slug, s.name, sl.id, sl.level, sl.board, sl.subject_id, t.id, t.slug,
             l.id, l.title, left(coalesce(l.content, ''), 1200)
      from public.lessons l
      join public.topics t on t.id = l.topic_id
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
      union all
      select 'quizzes', s.slug, s.name, sl.id, sl.level, sl.board, sl.subject_id, t.id, t.slug,
             z.id, z.title, left(coalesce(z.description, ''), 1200)
      from public.quizzes z
      join public.topics t on t.id = z.topic_id
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
    )
    select * from rows`);

  const findings = [];
  for (const row of rows) {
    const verdict = checkRow({
      subjectSlug: row.subject_slug,
      board: row.board,
      title: row.title,
      lead: htmlToText(row.body),
    });
    if (!verdict.ok) findings.push({ ...row, declared: verdict.declared, own: verdict.own, where: verdict.where });
  }
  if (!findings.length) {
    console.log("nothing to re-home");
    return 0;
  }

  const subjects = await sql(`select id, slug, name from public.subjects`);
  const levels = await sql(`select id, subject_id, level, board from public.subject_levels`);
  const topics = await sql(`select id, subject_level_id, slug, name, sort_order from public.topics order by sort_order`);

  const moves = [];
  const unrepairable = [];
  for (const row of findings) {
    const suffix = SIBLING_SUFFIX[row.declared];
    const target = suffix
      ? subjects.find((s) => s.slug === baseSlug(row.subject_slug) + suffix)
      : null;
    const targetLevel = target
      ? levels.find((l) => l.subject_id === target.id && l.level === row.level && l.board === row.declared)
      : null;
    if (!targetLevel) {
      unrepairable.push(row);
      continue;
    }
    const levelTopics = topics.filter((t) => t.subject_level_id === targetLevel.id);
    const topic = levelTopics.find((t) => t.slug === row.topic_slug) || levelTopics[0];
    if (!topic) {
      unrepairable.push(row);
      continue;
    }
    moves.push({
      table: row.table_name,
      id: row.id,
      title: row.title,
      from: `${row.subject_slug} ${row.level} · ${row.topic_slug}`,
      to: `${target.slug} ${row.level} · ${topic.slug}`,
      topic_id: topic.id,
      declared: row.declared,
      where: row.where,
    });
  }

  console.log(`${findings.length} rows on the wrong board · ${moves.length} move, ${unrepairable.length} unrepairable`);
  for (const move of moves) console.log(`  ${move.table === "study_materials" ? "note" : move.table}  ${move.from}  ->  ${move.to}  ::  ${move.title}`);
  for (const row of unrepairable) {
    console.log(`  UNREPAIRABLE  ${row.subject_slug} ${row.level} · ${row.topic_slug} :: ${row.title} (no ${row.declared} level for ${baseSlug(row.subject_slug)})`);
  }

  if (jsonOut) {
    fs.writeFileSync(jsonOut, JSON.stringify({ moves, unrepairable: unrepairable.map(({ body, ...rest }) => rest) }, null, 2));
    console.log(`wrote ${jsonOut}`);
  }

  if (!apply) {
    console.log("\ndry run — re-run with --apply to move these rows");
    return unrepairable.length ? 1 : 0;
  }

  // One statement per row: the Management API runs each request as its own
  // transaction, so a partial failure still leaves every completed move valid.
  for (const move of moves) {
    await sql(
      `update public.${move.table} set topic_id = '${move.topic_id}'::uuid where id = '${move.id}'::uuid`,
    );
  }
  console.log(`\nmoved ${moves.length} rows`);
  return unrepairable.length ? 1 : 0;
}

main()
  .then((code) => process.exit(code))
  .catch((error) => {
    console.error(error.message);
    process.exit(2);
  });
