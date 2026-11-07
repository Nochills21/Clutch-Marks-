// The two rows the first seed pass could not write: ai_correction only accepts
// source paste|upload|mixed, and exam_dates is per student.
const fs = require("fs");
const path = require("path");
const { sql } = require("./lib/supabase.cjs");

const student = JSON.parse(
  fs.readFileSync(path.join(__dirname, "..", ".freebuff-tmp", "charts-student.json"), "utf8"),
);
const UID = student.userId;
const MATH_OL = "b8100a48-b4f7-414b-a796-528259b28a84";
const corrected = JSON.stringify([
  {
    paper: "Paper 4",
    mark_points: [
      { point: "M1", verdict: "PASS" },
      { point: "M2", verdict: "MISS" },
      { point: "A1", verdict: "PASS" },
      { point: "B1", verdict: "PASS" },
    ],
    marks_earned: 3,
    marks_available: 4,
  },
]);

(async () => {
  await sql(`delete from public.ai_correction where user_id = '${UID}'`);
  await sql(`
    insert into public.ai_correction
      (id, user_id, subject_level_id, corrected_papers, total_possible, total_earned, model, source, created_at)
    values (
      gen_random_uuid(), '${UID}', '${MATH_OL}', '${corrected}'::jsonb,
      4, 3, 'charts-seed', 'upload', now() - interval '3 days'
    )`);
  await sql(`delete from public.exam_dates where user_id = '${UID}'`);
  await sql(`
    insert into public.exam_dates (id, user_id, subject_level_id, paper_label, exam_at)
    values (gen_random_uuid(), '${UID}', '${MATH_OL}',
            'Mathematics · Paper 4 (Extended)', now() + interval '28 days')`);
  console.log(
    await sql(`select
      (select count(*)::int from public.quiz_attempts where user_id = '${UID}') as quizzes,
      (select count(*)::int from public.practice_attempts where user_id = '${UID}') as practice,
      (select count(*)::int from public.ai_correction where user_id = '${UID}') as scripts,
      (select count(*)::int from public.exam_dates where user_id = '${UID}' and exam_at > now()) as exams,
      (select count(*)::int from public.student_subject_prefs where user_id = '${UID}') as prefs`),
  );
})().catch((error) => {
  console.error(error.message);
  process.exit(1);
});
