#!/usr/bin/env node
/**
 * Content filed under the wrong exam board.
 *
 * Measured 2026-11-25: 31 rows in Cambridge levels named another board in their
 * title or opening paragraph — 27 Edexcel IAL Computer Science notes and one
 * lesson in `computer-science` AS/A2, and three Edexcel IAL Physics notes in
 * `physics` AS. The content passes were written from Edexcel specs and applied
 * to the Cambridge level's topic ids, so a student studying Cambridge AS
 * Computer Science was reading Edexcel IAL notes.
 *
 * The owning board is the subject level's `board` column, not the subject name:
 * Biology and Chemistry legitimately carry Edexcel AS/A2 levels next to a
 * Cambridge OL level.
 *
 * This checks notes, lessons and quizzes: the title first, then the lead of the
 * body. Run it after any content import:
 *
 *   node .freebuff/audit-cross-board-content.cjs [--json out.json] [--limit 5]
 *
 * Exits 1 when anything is filed under the wrong board, so it can gate a pass.
 */
const fs = require("node:fs");
const { sql } = require("./lib/supabase.cjs");
const { checkRow, htmlToText } = require("./board-match.cjs");

const argv = process.argv.slice(2);
const jsonOut = argv.includes("--json") ? argv[argv.indexOf("--json") + 1] : null;
const limitArg = argv.includes("--limit") ? Number(argv[argv.indexOf("--limit") + 1]) : 5;
const perGroup = Number.isFinite(limitArg) && limitArg > 0 ? limitArg : 5;

async function main() {
  // Notes carry the most content, so they get the widest lead; a lesson or quiz
  // states its qualification in the first sentence too.
  const rows = await sql(`
    select 'note' as kind, s.slug as subject_slug, sl.level, sl.board, t.slug as topic_slug,
           m.id, m.title, left(coalesce(m.content, ''), 4000) as body
    from public.study_materials m
    join public.topics t on t.id = m.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    where m.paper_id is null
    union all
    select 'lesson', s.slug, sl.level, sl.board, t.slug, l.id, l.title, left(coalesce(l.content, ''), 4000)
    from public.lessons l
    join public.topics t on t.id = l.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id
    union all
    select 'quiz', s.slug, sl.level, sl.board, t.slug, z.id, z.title, left(coalesce(z.description, ''), 4000)
    from public.quizzes z
    join public.topics t on t.id = z.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects s on s.id = sl.subject_id`);

  const findings = [];
  for (const row of rows) {
    const verdict = checkRow({
      subjectSlug: row.subject_slug,
      board: row.board,
      title: row.title,
      lead: htmlToText(row.body),
    });
    if (!verdict.ok) {
      findings.push({
        kind: row.kind,
        subject: row.subject_slug,
        level: row.level,
        topic: row.topic_slug,
        id: row.id,
        title: row.title,
        own: verdict.own,
        declared: verdict.declared,
        where: verdict.where,
      });
    }
  }

  const groups = new Map();
  for (const finding of findings) {
    const key = `${finding.kind} · ${finding.subject} ${finding.level} (${finding.own})`;
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key).push(finding);
  }

  console.log(`scanned ${rows.length} rows (${rows.filter((r) => r.kind === "note").length} notes, ` +
    `${rows.filter((r) => r.kind === "lesson").length} lessons, ${rows.filter((r) => r.kind === "quiz").length} quizzes)`);
  if (!findings.length) {
    console.log("cross-board: 0 rows filed under the wrong board");
  } else {
    console.log(`cross-board: ${findings.length} rows filed under the wrong board`);
    for (const [key, items] of [...groups.entries()].sort()) {
      console.log(`\n  ${key} — ${items.length}`);
      for (const item of items.slice(0, perGroup)) {
        console.log(`    ${item.title}`);
        console.log(`      says ${item.declared} (${item.where}), filed under ${item.own} · ${item.topic} · ${item.id}`);
      }
      if (items.length > perGroup) console.log(`    … ${items.length - perGroup} more`);
    }
    console.log("\nRepair: node .freebuff/fix-cross-board-notes.cjs [--apply]");
  }

  if (jsonOut) {
    fs.writeFileSync(jsonOut, JSON.stringify({ scanned: rows.length, findings }, null, 2));
    console.log(`wrote ${jsonOut}`);
  }
  return findings.length;
}

main()
  .then((count) => process.exit(count ? 1 : 0))
  .catch((error) => {
    console.error(error.message);
    process.exit(2);
  });
