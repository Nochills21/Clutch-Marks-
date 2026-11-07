#!/usr/bin/env node
/**
 * Fill the ten Physics practice quizzes that were seeded as drafts and never
 * given questions (the AI drafting run hit its daily neuron cap).
 *
 *   node .freebuff/seed-physics-practice.cjs           # dry run
 *   node .freebuff/seed-physics-practice.cjs --apply   # writes and publishes
 *
 * The questions come from .freebuff/physics-practice-questions.cjs, keyed by
 * "<level>|<topic slug>" because slugs repeat across levels. Nothing is generated:
 * every item was written against the topic's own specification content.
 *
 * Idempotent: a quiz is matched on (topic_id, title), questions are topped up by
 * stem, and the quiz is published only after its questions are in place, so a run
 * that is interrupted cannot leave a published but empty quiz.
 */
const { sql } = require("./lib/supabase.cjs");
const QUESTIONS = require("./physics-practice-questions.cjs");

const APPLY = process.argv.includes("--apply");

const escape = (value) => String(value).replace(/'/g, "''");
const json = (value) => `${JSON.stringify(value)}`;

function validate(key, entry) {
  const problems = [];
  const seen = new Set();
  const list = entry.questions ?? [];
  if (list.length !== 4) problems.push(`${key}: ${list.length} question(s), expected 4`);
  for (const [index, question] of list.entries()) {
    const where = `${key} q${index + 1}`;
    if (!question.q || question.q.trim().split(/\s+/).length < 3) problems.push(`${where}: stem too short`);
    if (!Array.isArray(question.options) || question.options.length !== 4) problems.push(`${where}: needs 4 options`);
    if (new Set((question.options ?? []).map((o) => o.trim().toLowerCase())).size !== (question.options ?? []).length)
      problems.push(`${where}: duplicate option`);
    if (!Number.isInteger(question.correct) || question.correct < 0 || question.correct > 3)
      problems.push(`${where}: correct must be 0-3`);
    if (!question.why || question.why.length < 40) problems.push(`${where}: explanation too thin`);
    const stem = question.q?.trim().toLowerCase();
    if (stem && seen.has(stem)) problems.push(`${where}: duplicate stem`);
    if (stem) seen.add(stem);
  }
  return problems;
}

async function main() {
  const quizzes = await sql(`
    select q.id, q.title, t.slug, sl.level, t.id as topic_id,
           (select count(*) from questions qq where qq.quiz_id = q.id)::int as questions
    from quizzes q
    join topics t on t.id = q.topic_id
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    where not exists (select 1 from questions qq where qq.quiz_id = q.id)
    order by s.slug, sl.level, t.slug
  `);

  console.log(`${quizzes.length} empty quiz(zes)`);
  const problems = [];
  const prepared = [];
  for (const quiz of quizzes) {
    const key = `${quiz.level}|${quiz.slug}`;
    const entry = QUESTIONS[key];
    if (!entry) {
      problems.push(`${key}: no authored set for "${quiz.title}"`);
      continue;
    }
    problems.push(...validate(key, entry));
    prepared.push({ quiz, key, entry });
  }

  for (const { quiz, key, entry } of prepared) {
    console.log(`  ${key.padEnd(42)} ${entry.questions.length} question(s) → ${quiz.title}`);
  }

  if (problems.length) {
    console.error("\nvalidation failed:");
    for (const problem of problems) console.error("  - " + problem);
    process.exit(1);
  }

  const total = prepared.reduce((n, item) => n + item.entry.questions.length, 0);
  console.log(`\nprepared ${prepared.length} quiz(zes), ${total} questions`);

  if (!APPLY) {
    console.log("dry run — nothing written. Re-run with --apply.");
    return;
  }

  let inserted = 0;
  for (const { quiz, entry } of prepared) {
    const existing = await sql(`select question_text from questions where quiz_id = '${quiz.id}'`);
    const present = new Set(existing.map((row) => row.question_text.trim().toLowerCase()));
    for (const [index, question] of entry.questions.entries()) {
      if (present.has(question.q.trim().toLowerCase())) continue;
      for (let attempt = 1; ; attempt += 1) {
        try {
          await sql(`
            insert into questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty)
            values ('${quiz.id}', '${escape(question.q)}', '${escape(json(question.options))}'::jsonb, ${question.correct},
                    '${escape(question.why)}', ${index + 1}, '${index < 2 ? "easy" : "medium"}')
          `);
          inserted += 1;
          break;
        } catch (error) {
          const throttled = /429|Too Many Requests|ThrottlerException/i.test(error.message);
          if (!throttled || attempt === 5) throw error;
          await new Promise((resolve) => setTimeout(resolve, 1500 * attempt));
        }
      }
    }
    // Publish only once the quiz holds questions: an empty published quiz is what
    // this script exists to remove, not to create by another route.
    await sql(`update quizzes set is_published = true where id = '${quiz.id}'`);
  }

  console.log(`inserted ${inserted} question(s); ${prepared.length} quiz(zes) published.`);
  const check = await sql(`
    select count(*)::int as empty
    from quizzes q
    where not exists (select 1 from questions qq where qq.quiz_id = q.id)
  `);
  console.log(`empty quizzes remaining: ${check[0].empty}`);
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
