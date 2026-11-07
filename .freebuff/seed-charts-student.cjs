// Seed the chart-verification student. Practice goes through the real
// check_practice_answer() RPC so objective_reviews is written by the trigger;
// the rest are direct rows, which is what a completed quiz / marked script / exam
// date looks like in the tables.
const fs = require("fs");
const { sql } = require("./lib/supabase.cjs");

const env = fs.readFileSync(".env", "utf8");
const REF = (env.match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1];
const KEY = (env.match(/VITE_SUPABASE_PUBLISHABLE_KEY\s*=\s*"?([^"\n]+)"?/) || [])[1];
const student = JSON.parse(fs.readFileSync(".freebuff-tmp/charts-student.json", "utf8"));
const UID = student.userId;
const BASE = `https://${REF}.supabase.co`;
const MATH_OL = "b8100a48-b4f7-414b-a796-528259b28a84";
const MATH_AS = "6eae9fbd-6cf1-4ecb-adaa-d3d9f1cfea5b";

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

async function api(path, { method = "GET", token, body } = {}) {
  // Forty-odd sequential calls are enough for one transient connection reset to
  // lose the run, so a network failure or a 5xx retries with backoff before it
  // is treated as real. A 4xx is a content/authorisation answer and is not retried.
  for (let attempt = 1; attempt <= 4; attempt += 1) {
    let response;
    try {
      response = await fetch(`${BASE}${path}`, {
        method,
        headers: {
          apikey: KEY,
          Authorization: `Bearer ${token ?? KEY}`,
          ...(body ? { "Content-Type": "application/json" } : {}),
        },
        body: body ? JSON.stringify(body) : undefined,
      });
    } catch (error) {
      if (attempt === 4) throw error;
      await sleep(500 * attempt);
      continue;
    }
    const text = await response.text();
    let parsed;
    try {
      parsed = JSON.parse(text);
    } catch {
      parsed = text;
    }
    if ((response.status === 429 || response.status >= 500) && attempt < 4) {
      await sleep(1000 * attempt);
      continue;
    }
    if (!response.ok) throw new Error(`${path} -> ${response.status} ${text.slice(0, 240)}`);
    return parsed;
  }
}

(async () => {
  const session = await api("/auth/v1/token?grant_type=password", {
    method: "POST",
    body: { email: student.email, password: student.password },
  });
  const token = session.access_token;
  console.log(`signed in ${student.email}`);

  const [role] = await sql(`select role, is_approved from public.user_roles where user_id = '${UID}' limit 1`);
  console.log("role", role);
  if (!role) {
    await sql(`insert into public.user_roles (id, user_id, role, is_approved) values (gen_random_uuid(), '${UID}', 'student', true)`);
  }

  await sql(`
    insert into public.student_subject_prefs (user_id, subject_level_id)
    values ('${UID}', '${MATH_OL}'), ('${UID}', '${MATH_AS}')
    on conflict do nothing;
    update public.profiles set skin = 'classic', theme = 'dark' where user_id = '${UID}';
  `);
  console.log("prefs + classic profile set");

  await sql(`delete from public.quiz_attempts where user_id = '${UID}'`);
  await sql(`
    insert into public.quiz_attempts (id, user_id, quiz_id, score, total_questions, started_at, completed_at)
    values
      (gen_random_uuid(), '${UID}', '5203e0bf-1fa0-4002-8ca7-847ab681f5a6', 3, 5, now() - interval '21 days', now() - interval '21 days'),
      (gen_random_uuid(), '${UID}', '711aab8a-1c44-4fb4-a4ab-8d0842565e6b', 4, 5, now() - interval '14 days', now() - interval '14 days'),
      (gen_random_uuid(), '${UID}', 'b2bced9f-1a78-46c9-b911-75419bbb1a18', 2, 5, now() - interval '7 days',  now() - interval '7 days'),
      (gen_random_uuid(), '${UID}', 'a86af7b4-d4a0-4784-adf5-1406f554240b', 5, 5, now() - interval '2 days',  now() - interval '2 days');
  `);
  console.log("4 quiz attempts");

  // Start from a clean slate so the seed is deterministic: the attempts drive
  // the mastery report, and the review rows are the schedule the trigger writes.
  await sql(`delete from public.objective_reviews where user_id = '${UID}'`);
  await sql(`delete from public.practice_attempts where user_id = '${UID}'`);

  // The mastery charts need more than one topic's evidence: some objectives are
  // answered entirely right (mastered), some carry one deliberate miss
  // (working), and the rest stay untouched so "not started" is real.
  const MASTERED = [
    "0580 2.5a", "0580 2.6b", "0580 1.2a", "0580 1.4a", "0580 2.1a",
    "0580 9.1a", "0580 8.1a", "0580 7.1a", "0580 6.1a", "0580 6.5a",
  ];
  const WORKING = [
    "0580 2.6a", "0580 1.1a", "0580 2.9a", "0580 4.1a",
    "0580 5.1a", "0580 9.5a", "0580 6.2a",
  ];
  // One more objective per topic that would otherwise have no mastered row:
  // the mastery bars show the weakest twelve topics, so a topic stuck at 0%
  // crowds out the topics that do have evidence. One mastered objective in
  // every topic keeps the bars honest without pretending the topic is finished.
  const COVER = [
    "0478 7c", "0478 1.1b", "0478 9a", "0478 5.3a", "0478 3.1b", "0478 10a",
    "0478 2.1a", "0478 4.1c", "0478 4.2b", "0478 6.1b", "0478 5.1b",
    "0580 1.1c", "0580 2.10a", "0580 4.6b", "0580 5.2a", "0580 9.5b",
    "0580 2.7a", "0580 4.4a", "0580 4.2a", "0580 1.3a", "0580 1.11a",
  ];
  const codes = [...MASTERED, ...COVER, ...WORKING];
  const questions = await sql(`
    select q.id, q.correct_option, coalesce(jsonb_array_length(q.options), 4) as option_count, o.code
      from public.questions q
      join public.learning_objectives o on o.id = q.objective_id
     where o.code in (${codes.map((code) => `'${code}'`).join(", ")})
     order by o.code, q.sort_order`);
  const missed = new Set();
  let asked = 0;
  for (const question of questions) {
    const working = WORKING.includes(question.code);
    const wrong = (question.correct_option + 1) % Math.max(2, question.option_count);
    // One wrong answer per objective is enough to make it working; every
    // question is still answered, so attempted agrees with the objective's checks.
    const selected = working && !missed.has(question.code) ? wrong : question.correct_option;
    if (working && !missed.has(question.code)) missed.add(question.code);
    await api("/rest/v1/rpc/check_practice_answer", {
      method: "POST",
      token,
      body: { _question_id: question.id, _selected: selected },
    });
    asked += 1;
    await sleep(100);
  }
  console.log(`${asked} objective checks answered across ${codes.length} objectives`);

  await sql(`delete from public.ai_correction where user_id = '${UID}'`);
  await sql(`
    insert into public.ai_correction
      (id, user_id, subject_level_id, corrected_papers, total_possible, total_earned, model, source, created_at)
    values (
      gen_random_uuid(), '${UID}', '${MATH_OL}',
      '[{"paper":"Paper 4","mark_points":[
          {"point":"M1","verdict":"PASS"},{"point":"M2","verdict":"MISS"},
          {"point":"A1","verdict":"PASS"},{"point":"B1","verdict":"PASS"}
        ],"marks_earned":3,"marks_available":4}]'::jsonb,
      4, 3, 'charts-seed', 'paste', now() - interval '3 days'
    );
  `);
  console.log("1 marked script");

  await sql(`delete from public.exam_dates where user_id = '${UID}'`);
  await sql(`
    insert into public.exam_dates (id, user_id, subject_level_id, paper_label, exam_at)
    values (gen_random_uuid(), '${UID}', '${MATH_OL}', 'Mathematics · Paper 4 (Extended)', now() + interval '28 days');
  `);
  console.log("1 future exam");

  const counts = await sql(`
    select
      (select count(*)::int from public.quiz_attempts where user_id = '${UID}') as quizzes,
      (select count(*)::int from public.practice_attempts where user_id = '${UID}') as practice,
      (select count(*)::int from public.ai_correction where user_id = '${UID}') as scripts,
      (select count(*)::int from public.exam_dates where user_id = '${UID}' and exam_at > now()) as exams,
      (select count(*)::int from public.student_subject_prefs where user_id = '${UID}') as prefs`);
  console.log("counts", counts[0]);
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
