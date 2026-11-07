#!/usr/bin/env node
/**
 * Coverage report across the whole estate.
 *
 * Two questions, both needed before "finish the study materials" can be judged:
 *   1. per subject-level, how many topics have notes, lessons and a question bank;
 *   2. does the note/lesson/question text actually mention each item the published
 *      syllabus content lists? Keyword sets come from the 2026 exam cycles.
 *
 * Rewritten 2026-11-01: the previous version fetched `/api-keys` and then queried
 * PostgREST with the legacy anon/service keys, which were disabled that day, so it
 * died with 401 and nobody could measure anything. Everything now goes through the
 * Management API's SQL endpoint, which needs no project key at all.
 *
 *   node .freebuff/content-coverage.cjs            report
 *   node .freebuff/content-coverage.cjs --strict   exit 1 when a syllabus item is uncovered
 */
// One credential path for the whole repo: .freebuff/lib/supabase.cjs owns the token lookup
// and the SQL call. This file used to carry its own copy of the regex, and that copy captured
// three characters instead of the token — every query then failed as
// 401 JWT could not be decoded, which reads like a permissions problem rather than a bug.
const { sql: query } = require("./lib/supabase.cjs");

/**
 * Requirements taken from the official syllabus content lists:
 *  • 0478 Computer Science 2026-2028  (10 groups / 34 sub-topics)
 *  • 0625 Physics 2026-2028          (6 groups)
 *  • 0580 Mathematics 2025-2027
 *  • 9709 Mathematics 2026-2027, 9702 Physics, 9618 CS 2027-2029
 * Each entry: [item label, [acceptable phrasings]]
 */
const REQUIREMENTS = {
  "Computer Science OL": [
    ["digital currency", ["digital currency", "cryptocurrency", "crypto-currency", "blockchain"]],
    ["cyber security", ["cyber security", "cybersecurity", "cyber-security"]],
    ["network security", ["network security", "firewall", "encryption"]],
    ["data transmission methods", ["packet switching", "packet-switched", "circuit switching", "serial", "parallel"]],
    ["automated systems", ["automated system", "automation", "automatic"]],
    ["robotics", ["robotic"]],
    ["artificial intelligence", ["artificial intelligence", "machine learning", "expert system"]],
    ["arrays", ["array"]],
    ["file handling", ["file handling", "open a file", "read from a file", "write to a file"]],
    ["IDE", ["integrated development environment", "ide"]],
    ["testing / test data", ["test data", "trace table", "validation", "verification"]],
    ["SQL", ["select", "sql", "structured query language"]],
    ["logic expressions", ["boolean expression", "logic expression", "karnaugh", "simplif"]],
    ["input and output devices", ["input device", "output device", "sensor", "actuator"]],
    ["data compression", ["compression", "lossy", "lossless"]],
    ["hexadecimal", ["hexadecimal", "denary", "binary"]],
  ],
  "Physics OL": [
    ["momentum", ["momentum"]],
    ["electrical safety", ["fuse", "earth wire", "circuit breaker", "electrical safety"]],
    ["space physics / solar system", ["solar system", "planet", "satellite", "orbit"]],
    ["stars and the universe", ["star", "galax", "universe", "big bang", "red shift", "redshift"]],
    ["electromagnetic spectrum", ["electromagnetic spectrum", "infrared", "ultraviolet", "microwave"]],
    ["light / refraction", ["refract", "reflection", "lens", "total internal"]],
    ["pressure", ["pressure"]],
    ["density", ["density"]],
    ["kinetic particle model", ["particle model", "kinetic", "molecul"]],
    ["radioactivity", ["radioactiv", "half-life", "half life", "alpha", "beta", "gamma"]],
    ["electromagnetic effects", ["induction", "transformer", "motor", "generator"]],
    ["specific heat capacity / latent heat", ["specific heat capacity", "latent heat", "specific latent"]],
  ],
  "Mathematics OL": [
    ["surds", ["surd"]],
    ["domain and range", ["domain", "range"]],
    ["exact trig values", ["exact value", "exact trig"]],
    ["vectors", ["vector"]],
    ["functions", ["function"]],
    ["scatter diagrams", ["scatter", "correlation", "line of best fit"]],
    ["histograms", ["histogram"]],
    ["cumulative frequency", ["cumulative frequency", "quartile", "interquartile"]],
    ["circle theorems", ["circle theorem", "cyclic quadrilateral", "tangent"]],
    ["bearings", ["bearing"]],
    ["standard form", ["standard form"]],
    ["sets", ["venn", "set notation", "subset"]],
  ],
};

const strip = (s) =>
  (s || "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z]+;/g, " ")
    .replace(/\s+/g, " ")
    .toLowerCase();

const PER_SUBJECT = `
select s.name || ' ' || sl.level as label,
       count(distinct t.id)::int as topics,
       count(distinct sm.id)::int as materials,
       count(distinct l.id)::int  as lessons
  from topics t
  join subject_levels sl on sl.id = t.subject_level_id
  join subjects s        on s.id  = sl.subject_id
  left join study_materials sm on sm.topic_id = t.id
  left join lessons l          on l.topic_id  = t.id
 group by 1
 order by 1`;

// questions reach their topic through quizzes, not a topic_id of their own.
const QUESTIONS_PER_SUBJECT = `
select s.name || ' ' || sl.level as label, count(*)::int as questions
  from questions q
  join quizzes z          on z.id  = q.quiz_id
  join topics t           on t.id  = z.topic_id
  join subject_levels sl  on sl.id = t.subject_level_id
  join subjects s         on s.id  = sl.subject_id
 group by 1
 order by 1`;

const TEXT_CORPUS = `
select label, string_agg(body, ' ') as text, count(*)::int as parts
  from (
    select s.name || ' ' || sl.level as label,
           coalesce(sm.title, '') || ' ' || coalesce(sm.content, '') as body
      from study_materials sm
      join topics t          on t.id  = sm.topic_id
      join subject_levels sl on sl.id = t.subject_level_id
      join subjects s        on s.id  = sl.subject_id
    union all
    select s.name || ' ' || sl.level,
           coalesce(l.title, '') || ' ' || coalesce(l.content, '')
      from lessons l
      join topics t          on t.id  = l.topic_id
      join subject_levels sl on sl.id = t.subject_level_id
      join subjects s        on s.id  = sl.subject_id
    union all
    select s.name || ' ' || sl.level,
           coalesce(q.question_text, '') || ' ' || coalesce(q.options::text, '') || ' ' || coalesce(q.explanation, '')
      from questions q
      join quizzes z         on z.id  = q.quiz_id
      join topics t          on t.id  = z.topic_id
      join subject_levels sl on sl.id = t.subject_level_id
      join subjects s        on s.id  = sl.subject_id
  ) x
 group by 1
 order by 1`;

(async () => {
  const [perSubject, questionRows, corpusRows] = await Promise.all([
    query(PER_SUBJECT),
    query(QUESTIONS_PER_SUBJECT),
    query(TEXT_CORPUS),
  ]);

  const questions = new Map(questionRows.map((r) => [r.label, Number(r.questions)]));
  const corpus = new Map(corpusRows.map((r) => [r.label, strip(r.text)]));

  console.log("ESTATE COVERAGE (per subject-level)");
  console.log("label".padEnd(34), "topics".padStart(7), "notes".padStart(7), "lessons".padStart(8), "questions".padStart(10), "gaps".padStart(6));
  let emptyTopics = 0;
  for (const row of perSubject) {
    const notes = Number(row.materials);
    const lessons = Number(row.lessons);
    const qs = questions.get(row.label) || 0;
    const gaps = [notes === 0 ? "notes" : null, lessons === 0 ? "lessons" : null, qs === 0 ? "questions" : null].filter(Boolean);
    if (gaps.length) emptyTopics += 1;
    console.log(
      String(row.label).padEnd(34),
      String(row.topics).padStart(7),
      String(notes).padStart(7),
      String(lessons).padStart(8),
      String(qs).padStart(10),
      (gaps.join("+") || "-").padStart(6)
    );
  }
  const totalTopics = perSubject.reduce((n, r) => n + Number(r.topics), 0);
  console.log(`\n${perSubject.length} subject-levels, ${totalTopics} topics, ${emptyTopics} with a missing layer.`);

  let uncoveredTotal = 0;
  for (const [group, items] of Object.entries(REQUIREMENTS)) {
    const text = corpus.get(group) || "";
    console.log(`\n${group} — syllabus items (text corpus ${text.length.toLocaleString()} chars)`);
    if (!text) {
      console.log("   ! no text at all for this subject-level — every item reads as uncovered");
    }
    const missing = [];
    for (const [name, variants] of items) {
      const hit = variants.find((v) => text.includes(v.toLowerCase()));
      if (hit) console.log(`   ok  ${name}`);
      else {
        console.log(`   GAP ${name}`);
        missing.push(name);
      }
    }
    uncoveredTotal += missing.length;
    console.log(`   ${missing.length} uncovered of ${items.length}${missing.length ? `: ${missing.join(", ")}` : ""}`);
  }

  if (process.argv.includes("--strict") && uncoveredTotal > 0) {
    console.error(`\n${uncoveredTotal} syllabus items uncovered`);
    process.exit(1);
  }
})().catch((e) => {
  console.error("FAILED:", e.message);
  process.exit(1);
});
