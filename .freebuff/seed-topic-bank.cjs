#!/usr/bin/env node
/**
 * Seed a topic question bank from content modules, one quiz per topic, every
 * question linked to the syllabus statement it tests.
 *
 *   node .freebuff/seed-topic-bank.cjs <module.cjs> [more.cjs ...] [--apply]
 *
 * Each module names its own subject, level, topic slug and title, so this one
 * script serves every qualification:
 *
 *   module.exports = {
 *     subject: "biology", level: "AS",
 *     topicSlug: "molecules-transport-and-health",
 *     title: "Molecules, Transport and Health — Topic Questions",
 *     questions: [{ st: "1.2", d: "check", q: "...", o: [4 options], c: 2, e: "..." }],
 *   };
 *
 * Same reasoning as seed-oxfordaqa-9202-bank.cjs: it is handed statement codes
 * rather than drafted by a model, so questions.statement_id is never null and
 * syllabus_coverage() can see the bank.
 *
 * Idempotent twice over: the quiz is matched on (topic_id, title) and each
 * question on (quiz_id, question_text). Questions removed from a module are
 * deleted only if no bookmark or timing row points at them.
 */
const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");

const ROOT = path.join(__dirname, "..");
const argv = process.argv.slice(2);
const APPLY = argv.includes("--apply");
const paths = argv.filter((a) => !a.startsWith("--"));
if (!paths.length) {
  console.error("usage: node .freebuff/seed-topic-bank.cjs <module.cjs> [...] [--apply]");
  process.exit(1);
}

const MODULES = paths.map((p) => {
  const resolved = path.isAbsolute(p) ? p : path.join(process.cwd(), p);
  return require(resolved);
});

const TOKEN = (fs.readFileSync(path.join(__dirname, "get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const REF = (fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1];

/* ── validate before any SQL exists ──────────────────────────────────────── */

const problems = [];
const seenStems = new Map();
for (const m of MODULES) {
  const name = `${m.subject}/${m.level}/${m.topicSlug || "(no slug)"}`;
  if (!m.subject || !m.level || !m.topicSlug || !m.title) problems.push(`${name}: module needs subject, level, topicSlug and title`);
  if (!Array.isArray(m.questions) || m.questions.length === 0) problems.push(`${name}: no questions`);
  const stems = new Set();
  for (const [i, q] of (m.questions || []).entries()) {
    const where = `${name} q${i + 1}`;
    // Up to four numeric parts: OxfordAQA's International A-Level specifications
    // number statements 3.1.1.1, one level deeper than the three-part codes the
    // IGCSE tables use. The pattern only rejects malformed codes; the real check
    // is the join against this topic's own statements after validation.
    if (!q.st || !/^\d+(\.\d+){1,3}$/.test(q.st)) problems.push(`${where}: bad statement code ${JSON.stringify(q.st)}`);
    if (!q.q || q.q.length < 20) problems.push(`${where}: stem too short`);
    if (!Array.isArray(q.o) || q.o.length !== 4) problems.push(`${where}: needs exactly 4 options`);
    else if (new Set(q.o.map((o) => String(o).trim().toLowerCase())).size !== 4) problems.push(`${where}: duplicate options`);
    if (!Number.isInteger(q.c) || q.c < 0 || q.c > 3) problems.push(`${where}: correct_option ${q.c} cannot point at an option`);
    if (!q.e || q.e.length < 40) problems.push(`${where}: explanation too short`);
    if (!["check", "drill", "exam"].includes(q.d)) problems.push(`${where}: bad difficulty ${q.d}`);
    if (/[<>]|&#|\\uFFFD/.test(q.q + q.e + (q.o || []).join(""))) problems.push(`${where}: markup or U+FFFD in text`);
    if (stems.has(q.q)) problems.push(`${where}: duplicate stem inside the topic`);
    stems.add(q.q);
    const key = q.q.trim().toLowerCase();
    if (seenStems.has(key)) problems.push(`${where}: stem duplicates ${seenStems.get(key)}`);
    else seenStems.set(key, where);
  }
  // A top-up module adds the statements a topic was missing on top of a bank
  // that already exists, so it need not carry all three tiers itself; the gate
  // checks tiers per topic, not per quiz.
  if (!m.topUp) {
    const tiers = new Set((m.questions || []).map((q) => q.d));
    for (const tier of ["check", "drill", "exam"]) if (!tiers.has(tier)) problems.push(`${name}: no ${tier} questions`);
  }
}
if (problems.length) {
  console.error("module validation failed:");
  for (const p of problems) console.error("  - " + p);
  process.exit(1);
}

/* ── SQL ─────────────────────────────────────────────────────────────────── */

function lit(value) {
  let tag = "lit";
  let n = 0;
  while (String(value).includes(`$${tag}$`)) tag = `lit${++n}`;
  return `$${tag}$${value}$${tag}$`;
}

const topicCte = (m) => `t as (
  select t.id from public.topics t
  join public.subject_levels sl on sl.id = t.subject_level_id
  join public.subjects s on s.id = sl.subject_id
  where s.slug = ${lit(m.subject)} and sl.level = ${lit(m.level)} and t.slug = ${lit(m.topicSlug)}
)`;

const statements = [];

for (const m of MODULES) {
  const description = `Practice questions for ${m.title.replace(/ — Topic Questions$/, "")}, each linked to the specification statement it tests.`;

  statements.push(`with ${topicCte(m)},
upd as (
  update public.quizzes z
  set description = ${lit(description)}, is_published = true, exam_type = 'quiz', updated_at = now()
  from t
  where z.topic_id = t.id and z.title = ${lit(m.title)}
  returning z.id
)
insert into public.quizzes (topic_id, title, description, is_published, exam_type)
select t.id, ${lit(m.title)}, ${lit(description)}, true, 'quiz'
from t
where not exists (select 1 from upd);`);

  m.questions.forEach((q, index) => {
    const options = lit(JSON.stringify(q.o));
    statements.push(`with ${topicCte(m)},
z as (select z.id from public.quizzes z join t on t.id = z.topic_id where z.title = ${lit(m.title)}),
st as (select s.id from public.syllabus_statements s join t on t.id = s.topic_id where s.code = ${lit(q.st)}),
upd as (
  update public.questions q
  set options = ${options}::jsonb, correct_option = ${q.c}, explanation = ${lit(q.e)},
      sort_order = ${index + 1}, difficulty = ${lit(q.d)}, statement_id = (select id from st)
  from z
  where q.quiz_id = z.id and q.question_text = ${lit(q.q)}
  returning q.id
)
insert into public.questions (quiz_id, question_text, options, correct_option, explanation, sort_order, difficulty, statement_id)
select z.id, ${lit(q.q)}, ${options}::jsonb, ${q.c}, ${lit(q.e)}, ${index + 1}, ${lit(q.d)}, (select id from st)
from z
where not exists (select 1 from upd);`);
  });

  const stemList = m.questions.map((q) => lit(q.q)).join(",\n      ");
  statements.push(`delete from public.questions q
using public.quizzes z, public.topics t, public.subject_levels sl, public.subjects s
where q.quiz_id = z.id and z.topic_id = t.id and sl.id = t.subject_level_id and s.id = sl.subject_id
  and s.slug = ${lit(m.subject)} and sl.level = ${lit(m.level)} and z.title = ${lit(m.title)}
  and q.question_text not in (
      ${stemList})
  and not exists (select 1 from public.question_bookmarks b where b.question_id = q.id)
  and not exists (select 1 from public.question_timings tm where tm.question_id = q.id);`);
}

// No BEGIN/COMMIT wrapper: the Management API runs each statement in its own
// transaction, so a wrapper would only open one nothing closes.
const sql = statements.join("\n\n") + "\n";
const sqlPath = path.join(__dirname, "seed-topic-bank.sql");
fs.writeFileSync(sqlPath, sql);
console.log(`built ${MODULES.length} quiz(zes), ${MODULES.reduce((n, m) => n + m.questions.length, 0)} questions, ${sql.length} chars of SQL`);
for (const m of MODULES) {
  const counts = { check: 0, drill: 0, exam: 0 };
  for (const q of m.questions) counts[q.d]++;
  const sts = new Set(m.questions.map((q) => q.st));
  console.log(`  ${m.subject}/${m.level}/${m.topicSlug}: ${m.questions.length} questions · ${sts.size} statements · ${counts.check}/${counts.drill}/${counts.exam}`);
}

if (!APPLY) {
  console.log("dry run: nothing sent. Re-run with --apply to write.");
  process.exit(0);
}

/* ── preflight: every statement code must exist inside its topic ──────────── */

function query(text) {
  return new Promise((resolve, reject) => {
    const payload = JSON.stringify({ query: text });
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: `/v1/projects/${REF}/database/query`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(payload),
        },
      },
      (res) => {
        let out = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (out += c));
        res.on("end", () => {
          if (res.statusCode >= 300) return reject(new Error(`HTTP ${res.statusCode}: ${out.slice(0, 600)}`));
          try {
            resolve(JSON.parse(out));
          } catch {
            resolve(out);
          }
        });
      },
    );
    req.on("error", reject);
    req.write(payload);
    req.end();
  });
}

(async () => {
  const wanted = [...new Set(MODULES.flatMap((m) => m.questions.map((q) => `${m.subject}|${m.level}|${m.topicSlug}|${q.st}`)))];
  const rows = await query(`select su.slug as subject, sl.level, t.slug as topic, s.code
    from public.syllabus_statements s
    join public.topics t on t.id = s.topic_id
    join public.subject_levels sl on sl.id = t.subject_level_id
    join public.subjects su on su.id = sl.subject_id
    where su.slug in (${[...new Set(MODULES.map((m) => lit(m.subject)))].join(", ")})`);
  const have = new Set(rows.map((r) => `${r.subject}|${r.level}|${r.topic}|${r.code}`));
  const missing = wanted.filter((w) => !have.has(w));
  if (missing.length) {
    console.error(`preflight failed: ${missing.length} topic/statement pair(s) not found — ${missing.slice(0, 8).join(", ")}`);
    process.exit(1);
  }
  console.log(`preflight: all ${wanted.length} topic/statement pairs exist`);

  await query(sql);
  const check = await query(`select t.slug as topic, z.title, count(*)::int as questions,
      count(q.statement_id)::int as linked
    from public.questions q join public.quizzes z on z.id = q.quiz_id join public.topics t on t.id = z.topic_id
    where z.title like '%Topic Questions'
    group by t.slug, z.title order by t.slug`);
  for (const r of check) console.log(`  ${r.topic}: ${r.questions} questions, ${r.linked} linked (${r.title})`);
})().catch((e) => {
  console.error("FAIL", e.message);
  process.exit(1);
});
