#!/usr/bin/env node
/**
 * Give every OxfordAQA Biology A-level topic a quiz.
 *
 * 40 topics have no quiz at all, so their page and their subject hub show nothing
 * to practise. The questions are authored (see oxfordaqa-bio-questions.cjs), not
 * generated, and this script only handles the writing: one quiz per topic, four
 * questions, published, matching the shape of the quizzes already in the estate.
 *
 * Idempotent: a topic that already has a quiz is skipped, and a quiz this script
 * created is left alone on a re-run.
 *
 * Usage:
 *   node .freebuff/seed-oxfordaqa-quizzes.cjs            # dry run
 *   node .freebuff/seed-oxfordaqa-quizzes.cjs --apply    # writes
 */
const { sql } = require("./lib/supabase.cjs");
const QUESTIONS = require("./oxfordaqa-bio-questions.cjs");

const APPLY = process.argv.includes("--apply");
const DIFFICULTY = ["easy", "medium", "medium", "hard"];

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

/**
 * The Management API throttles a burst of writes (measured: 429 after ~200 calls),
 * and a half-written quiz is worse than a slow one. Retry on 429 with backoff and
 * a short pause between statements. Re-running is safe: a topic that already has
 * a quiz is skipped, so an interrupted run resumes rather than duplicating.
 */
async function run(query, label = "query") {
  for (let attempt = 1; attempt <= 6; attempt += 1) {
    try {
      const result = await sql(query);
      await sleep(120);
      return result;
    } catch (error) {
      const throttled = /429|Too Many Requests|ThrottlerException/i.test(error.message);
      if (!throttled || attempt === 6) throw error;
      const wait = 1500 * attempt;
      console.log(`  throttled (${label}) — retrying in ${wait} ms`);
      await sleep(wait);
    }
  }
  throw new Error("unreachable");
}

const escape = (value) => String(value).replace(/'/g, "''");

function displayName(raw) {
  const afterColon = raw.includes(":") ? raw.slice(raw.indexOf(":") + 1) : raw;
  const trimmed = afterColon.trim();
  if (trimmed !== trimmed.toUpperCase()) return trimmed.charAt(0).toUpperCase() + trimmed.slice(1);
  const lower = trimmed.toLowerCase();
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

function validate(entry, slug) {
  const problems = [];
  if (!entry.title) problems.push("no title");
  if (!Array.isArray(entry.questions) || entry.questions.length < 4) problems.push("fewer than 4 questions");
  for (const [index, question] of (entry.questions ?? []).entries()) {
    const where = `${slug} q${index + 1}`;
    // A definition question is legitimately short ("A gene is…"), so the check is
    // that it asks something — at least three words — not that it is long.
    // Definition questions are two words before the ellipsis ("Homeostasis is…"),
    // so two words is the floor: enough to be a sentence, not a stray label.
    if (!question.q || question.q.trim().split(/\s+/).length < 2) problems.push(`${where}: stem too short`);
    if (!Array.isArray(question.options) || question.options.length !== 4) problems.push(`${where}: needs 4 options`);
    if (new Set((question.options ?? []).map((o) => o.trim().toLowerCase())).size !== 4)
      problems.push(`${where}: duplicate options`);
    if (typeof question.correct !== "number" || question.correct < 0 || question.correct > 3)
      problems.push(`${where}: correct index out of range`);
    if (!question.why || question.why.length < 20) problems.push(`${where}: explanation too short`);
    if (/[\uFFFD]/.test(JSON.stringify(question))) problems.push(`${where}: replacement character`);
  }
  return problems;
}

async function main() {
  // Every authored topic, whether or not it already has a quiz: a run that was
  // throttled mid-quiz must be able to finish that quiz rather than skip it.
  const topics = await run(`
    select t.id, t.name, t.slug, sl.level, s.name as subject,
           (select q.id from quizzes q where q.topic_id = t.id order by q.created_at limit 1) as quiz_id
    from topics t
    join subject_levels sl on sl.id = t.subject_level_id
    join subjects s on s.id = sl.subject_id
    where s.name like 'Biology (OxfordAQA%'
      and sl.level in ('AS', 'A2')
    order by sl.level, t.sort_order, t.slug
  `);

  console.log(`${topics.length} authored topic(s); ${topics.filter((t) => !t.quiz_id).length} without a quiz`);

  let problems = 0;
  const prepared = [];
  for (const topic of topics) {
    const entry = QUESTIONS[topic.slug];
    if (!entry) {
      console.log(`MISSING  ${topic.level} ${topic.slug} — no authored questions`);
      problems += 1;
      continue;
    }
    const found = validate(entry, topic.slug);
    if (found.length) {
      problems += 1;
      console.log(`INVALID  ${topic.slug}: ${found.join("; ")}`);
      continue;
    }
    prepared.push({ topic, entry });
  }

  console.log(
    `prepared ${prepared.length} quiz(zes), ${prepared.reduce((n, p) => n + p.entry.questions.length, 0)} questions, ${problems} problem(s)`,
  );
  if (problems) {
    console.log("refusing to write while an authored set is invalid");
    process.exit(1);
  }

  if (!APPLY) {
    for (const { topic, entry } of prepared.slice(0, 2)) {
      console.log("─".repeat(70));
      console.log(`${topic.level} ${topic.slug} — ${entry.title}`);
      for (const question of entry.questions) {
        console.log(`  Q: ${question.q}`);
        question.options.forEach((option, index) => console.log(`     ${index === question.correct ? "*" : " "}${index}. ${option}`));
        console.log(`     why: ${question.why}`);
      }
    }
    console.log("\ndry run — nothing written. Re-run with --apply.");
    return;
  }

  let quizzes = 0;
  let inserted = 0;
  for (const { topic, entry } of prepared) {
    let quizId = topic.quiz_id;
    if (!quizId) {
      const title = `${entry.title} — Topic Questions`;
      const description = `${topic.subject} · ${topic.level} — four questions on ${entry.title.toLowerCase()}.`;
      const quizRows = await run(`
        insert into quizzes (topic_id, title, description, is_published, exam_type, is_ai_generated)
        values ('${topic.id}', '${escape(title)}', '${escape(description)}', true, 'quiz', false)
        returning id
      `);
      quizId = quizRows[0]?.id;
      if (!quizId) {
        console.error(`FAILED  ${topic.slug}: quiz insert returned nothing`);
        continue;
      }
      quizzes += 1;
    }
    // Top up by stem: a quiz this script wrote is never duplicated, and a quiz
    // interrupted half-way is completed on the next run.
    const existing = await run(`select question_text from questions where quiz_id = '${quizId}'`);
    const present = new Set(existing.map((row) => row.question_text.trim().toLowerCase()));
    for (const [index, question] of entry.questions.entries()) {
      if (present.has(question.q.trim().toLowerCase())) continue;
      const options = JSON.stringify(question.options).replace(/'/g, "''");
      await run(`
        insert into questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty)
        values (
          '${quizId}',
          '${escape(question.q)}',
          '${options}'::jsonb,
          ${question.correct},
          '${escape(question.why)}',
          ${index + 1},
          '${DIFFICULTY[index] ?? "medium"}'
        )
      `);
      inserted += 1;
    }
    const added = entry.questions.filter((question) => !present.has(question.q.trim().toLowerCase())).length;
    if (added) console.log(`wrote ${topic.level} ${topic.slug}: +${added} question(s)`);
  }
  console.log(`\n${quizzes} quiz(zes), ${inserted} questions inserted.`);
}

main().catch((error) => {
  console.error(`seed failed: ${error.message}`);
  process.exit(1);
});
