#!/usr/bin/env node
/**
 * Build a sanitized, portable copy of this site for security testing.
 *
 *   node scripts/make-test-fixture.cjs                 # write test-fixture/
 *   node scripts/make-test-fixture.cjs --out D:/tf     # custom destination
 *   node scripts/make-test-fixture.cjs --content-only  # skip the fake-user seed
 *
 * Why this and not an in-place sanitizer: `public.profiles`, `auth.users`,
 * `ai_correction`, `notifications` and `admin_audit_log` hold real students'
 * names, emails, answer scripts and audit trails. Rewriting them in the live
 * project would destroy the only copy of that data. So this dumps the
 * *curriculum* from live, and *generates* the population from scratch.
 *
 * Output (all under test-fixture/):
 *
 *   01-schema.sql        exact live schema (copy of supabase/base.sql)
 *   02-content.sql       curriculum rows only: subjects, topics, questions,
 *                        notes, lessons, flashcards, past papers, plans
 *   03-fake-users.sql    auth.users + identities + profiles + roles, fake
 *   04-fake-activity.sql attempts, xp, subscriptions, notifications — fake
 *   security-tests.md    the attack list to run against the copy
 *   README.md            stand-up runbook
 *   .env.test.example    variables to point the app at the test project
 *
 * Nothing personal from production is emitted: the content tables are the ones
 * that hold no user data, and every account/attempt row is generated here.
 */
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.resolve(__dirname, "..");
const { sql: mgmtSql } = require(path.join(ROOT, ".freebuff", "lib", "supabase.cjs"));

const PAGE = 400;
const DOMAIN = "igcse-platform.local";
const TEST_PASSWORD = "Test-only-Passw0rd!";
const SALT = "clutchmarks-test-fixture-salt";

/**
 * Curriculum tables and nothing else. Each entry must be a table that holds no
 * row belonging to a person: if a table can contain a real email, a real name,
 * a student's writing or an audit of their actions, it does not belong here.
 */
const CONTENT_TABLES = [
  "subjects",
  "subject_levels",
  "topics",
  "syllabus_statements",
  "learning_objectives",
  "quizzes",
  "questions",
  "study_materials",
  "lessons",
  "flashcard_sets",
  "flashcards",
  "past_papers",
  "plans",
];

/**
 * Tables that MUST be empty in the fixture. Listed (not hard-deleted from
 * anywhere) so the README can name them and a reviewer can check the output
 * does not quietly grow one later.
 */
const NEVER_DUMP = [
  "auth.users",
  "auth.identities",
  "profiles",
  "user_roles",
  "student_prefs",
  "student_subject_prefs",
  "subscriptions",
  "quiz_attempts",
  "practice_attempts",
  "past_paper_attempts",
  "xp_events",
  "xp_daily",
  "streaks",
  "notifications",
  "admin_audit_log",
  "admin_audit_log_archive",
  "ai_audit_log",
  "ai_correction",
  "mark_disputes",
  "homework",
  "homework_submissions",
  "parent_student_links",
  "parent_link_invites",
  "teacher_subjects",
  "lesson_progress",
  "material_progress",
  "flashcard_progress",
  "question_timings",
  "bookmarks",
  "question_bookmarks",
  "content_feedback",
  "feedback_messages",
  // Not curriculum despite the name: exam_dates.user_id is an auth uid, so a
  // row is one student's private exam calendar. It failed the FK on the copy,
  // which is exactly the check that should have stopped it (2026-11-02).
  "exam_dates",
  "content_revisions",
  "content_file_versions",
  "data_requests",
  "consent_records",
  "weekly_reports",
  "study_plans",
  "study_sessions",
  "objective_reviews",
  "announcement_reads",
  "announcements",
  "email_suppressions",
  "login_lookup_throttle",
  "rate_limit_events",
  "past_paper_link_checks",
];

const argv = process.argv.slice(2);
const OUT = path.resolve(argv.includes("--out") ? argv[argv.indexOf("--out") + 1] : path.join(ROOT, "test-fixture"));
const CONTENT_ONLY = argv.includes("--content-only");
const VERIFY = argv.includes("--verify");

/**
 * `EXPLAIN` resolves every column, cast and function reference but does not
 * execute, so it catches a fixture that has drifted from the schema without
 * writing a row.
 *
 * Why not just run the seed through `apply-sql-file.cjs` and let it roll back?
 * Because a seed file legitimately carries its own `begin; … commit;`, and until
 * 2026-11-02 that inner `commit` ended the wrapper's transaction, so the
 * trailing `rollback` had nothing left to undo — a `begin; … rollback;` request
 * leaks nothing on its own (measured: the probe table was gone afterwards), it
 * was the file's own `commit` that did it. `apply-sql-file.cjs` now neutralises
 * that control and verifies the database is unchanged, so either check works;
 * this one is kept because it needs no write privilege at all.
 */
async function explainOk(label, statement) {
  try {
    await mgmtSql(`explain ${statement}`);
    return true;
  } catch (error) {
    console.error(`  FAIL ${label}: ${String(error.message).replace(/^SQL failed \(\d+\): /, "").slice(0, 260)}`);
    return false;
  }
}

/** Split generated SQL into statements. Safe here: none of these literals
 *  contain a semicolon, and the jsonb payloads use dollar quoting. */
function statementsOf(sqlText) {
  return sqlText
    .split(/;\s*(?:\r?\n|$)/)
    .map((s) => s.trim())
    .filter((s) => s && !s.startsWith("--") && !/^(begin|commit)$/i.test(s));
}

const q = (value) => `'${String(value).replace(/'/g, "''")}'`;

/** Deterministic per-person values so a re-run produces the same fixture. */
function seedFor(index) {
  return crypto.createHash("sha256").update(`${SALT}:${index}`).digest("hex");
}
function fakeEmail(index) {
  return `student${String(index).padStart(2, "0")}@${DOMAIN}`;
}
function fakeUuid(index) {
  const h = seedFor(index);
  return [
    h.slice(0, 8),
    h.slice(8, 12),
    "4" + h.slice(13, 16),
    "8" + h.slice(17, 20),
    h.slice(20, 32),
  ].join("-");
}

async function fetchAll(table) {
  const rows = [];
  for (let offset = 0; ; offset += PAGE) {
    const batch = await mgmtSql(
      `select coalesce(json_agg(t), '[]'::json) as rows from (select * from public.${table} order by ctid limit ${PAGE} offset ${offset}) t`,
    );
    const page = Array.isArray(batch) && batch[0] ? batch[0].rows : [];
    if (!page.length) break;
    rows.push(...page);
    if (page.length < PAGE) break;
  }
  return rows;
}

async function rowCount(table) {
  const rows = await mgmtSql(`select count(*)::int as n from public.${table}`);
  return rows?.[0]?.n ?? 0;
}

function contentSql(table, rows) {
  if (!rows.length) return `-- ${table}: no rows on the source project\n`;
  // jsonb_populate_recordset lets Postgres do the type coercion, so enums,
  // timestamps, jsonb and arrays all land correctly without a column list that
  // has to be kept in step with every migration.
  return [
    `-- ${table}: ${rows.length} row(s)`,
    `insert into public.${table}`,
    `select * from jsonb_populate_recordset(null::public.${table}, $fixture$${JSON.stringify(rows)}$fixture$::jsonb)`,
    `on conflict do nothing;`,
    "",
  ].join("\n");
}

/** The fake population, in one place: the SQL seeder and the REST loader both
 *  read this, so the two provisioning paths cannot drift apart. */
const POPULATION = [
  { i: 0, role: "admin", name: "Test Owner", approved: true },
  { i: 1, role: "teacher", name: "Test Teacher", approved: true },
  { i: 2, role: "teacher", name: "Test Teacher Two", approved: true },
  { i: 3, role: "student", name: "Test Student One", approved: true },
  { i: 4, role: "student", name: "Test Student Two", approved: true },
  { i: 5, role: "student", name: "Test Student Three", approved: true },
  { i: 6, role: "parent", name: "Test Parent", approved: true },
  { i: 7, role: "student", name: "Test Student Four", approved: true },
];

function fakeUsersSql() {
  const users = POPULATION;

  const lines = [
    "-- Fake population. Every address is on the reserved *.local domain, so",
    "-- nothing here can receive mail or collide with a real signup.",
    `-- Password for every account: ${TEST_PASSWORD}`,
    "",
    "begin;",
    "",
  ];

  for (const u of users) {
    const id = fakeUuid(u.i);
    const email = fakeEmail(u.i);
    lines.push(
      `-- ${email} (${u.role})`,
      `insert into auth.users (`,
      `  instance_id, id, aud, role, email, encrypted_password,`,
      `  email_confirmed_at, created_at, updated_at,`,
      `  raw_app_meta_data, raw_user_meta_data,`,
      // GoTrue scans these into non-nullable fields: NULL means the sign-in
      // endpoint answers 500 "Database error querying schema", not a 401.
      `  confirmation_token, recovery_token, email_change, email_change_token_new,`,
      `  is_sso_user, is_anonymous`,
      `) values (`,
      `  '00000000-0000-0000-0000-000000000000', '${id}', 'authenticated', 'authenticated',`,
      `  '${email}', extensions.crypt(${q(TEST_PASSWORD)}, extensions.gen_salt('bf')),`,
      `  now(), now(), now(),`,
      `  '{"provider":"email","providers":["email"]}'::jsonb,`,
      `  ${q(JSON.stringify({ email, email_verified: true, full_name: u.name, sub: id }))}::jsonb,`,
      `  '', '', '', '', false, false`,
      `) on conflict (id) do nothing;`,
      "",
      // A hand-made auth.users row also needs its identity row: provider_id is
      // the user id, and `email` on this table is GENERATED so it is omitted.
      `insert into auth.identities (id, user_id, provider_id, provider, identity_data, last_sign_in_at, created_at, updated_at)`,
      `values ('${id}', '${id}', '${id}', 'email',`,
      `  ${q(JSON.stringify({ email, sub: id, email_verified: true, phone_verified: false }))}::jsonb,`,
      `  now(), now(), now()) on conflict do nothing;`,
      "",
      // handle_new_user() already made the profile + student role row; correct
      // them rather than inserting a second time. profiles.id is the profile's
      // own row id and profiles.user_id is the auth uid — only user_id joins.
      `update public.profiles set full_name = ${q(u.name)}, username = ${q(`test${u.role}${u.i}`)}, email = '${email}' where user_id = '${id}';`,
      `update public.user_roles set role = '${u.role}'::public.app_role, is_approved = ${u.approved} where user_id = '${id}';`,
      "",
    );
  }

  // teacher_subjects is one row per teacher (user_id is the primary key).
  lines.push(
    `insert into public.teacher_subjects (user_id, subject_id)`,
    `select '${fakeUuid(1)}', s.id from public.subjects s where s.slug = 'physics'`,
    `on conflict (user_id) do nothing;`,
    "",
    `insert into public.teacher_subjects (user_id, subject_id)`,
    `select '${fakeUuid(2)}', s.id from public.subjects s where s.slug = 'chemistry'`,
    `on conflict (user_id) do nothing;`,
    "",
    // Parent → student link, so the parent dashboard has something to render.
    `insert into public.parent_student_links (parent_id, student_id)`,
    `values ('${fakeUuid(6)}', '${fakeUuid(3)}')`,
    `on conflict do nothing;`,
    "",
    "commit;",
    "",
  );
  return lines.join("\n");
}

function fakeActivitySql() {
  return [
    "-- Fake activity so the dashboards, grade book and analytics render with data.",
    "-- Deliberately narrow: no answer scripts, no AI marking rows, no audit trail.",
    "",
    "begin;",
    "",
    // No subscription rows on purpose. A plan row on a copy whose
    // `plans.stripe_price_id` still points at live prices is one webhook away
    // from a real charge, and billing is excluded from the test environment
    // entirely. The free-tier student is therefore genuinely free here.
    "",
    // Subject picks, so the notes/questions shelves are not empty.
    `insert into public.student_subject_prefs (user_id, subject_level_id)`,
    `select u.id, sl.id`,
    `  from (values ('${fakeUuid(3)}'), ('${fakeUuid(4)}'), ('${fakeUuid(5)}')) as t(uid)`,
    `  join auth.users u on u.id = t.uid::uuid`,
    `  join public.subject_levels sl on true`,
    ` where sl.level = 'OL'::public.subject_level`,
    `on conflict do nothing;`,
    "",
    // XP + streak, which the dashboard and leaderboard read.
    `insert into public.xp_events (user_id, tool, ref, points, created_at)`,
    `select u.id, 'fixture', 'seed-' || g, 25, now() - (g * interval '1 hour')`,
    `  from (values ('${fakeUuid(3)}'), ('${fakeUuid(4)}'), ('${fakeUuid(5)}')) as t(uid)`,
    `  join auth.users u on u.id = t.uid::uuid`,
    `  cross join generate_series(1, 4) as g;`,
    "",
    `insert into public.streaks (user_id, current_streak, longest_streak, last_active)`,
    `select u.id, 4, 9, current_date`,
    `  from (values ('${fakeUuid(3)}'), ('${fakeUuid(4)}')) as t(uid)`,
    `  join auth.users u on u.id = t.uid::uuid`,
    `on conflict do nothing;`,
    "",
    "commit;",
    "",
  ].join("\n");
}

const SECURITY_TESTS = `# Attack list for the test copy

Run every one of these against the **test** project. If the copy is stood up
correctly, a success here is a real finding — you cannot be misled by a live
student's data, and a mistake cannot delete a real account.

## 1. Answer-key extraction (the one that has been found before)

\`\`\`
GET /rest/v1/questions?select=id,correct_option
GET /rest/v1/questions?select=*
\`\`\`

Both must answer **42501**, using only the publishable key. \`correct_option\` is a
column-level restriction, so \`select=*\` must fail even though \`select=id,stem\`
succeeds. The admin path is \`rpc/admin_quiz_questions\` and requires AAL2.

## 2. RLS bypass by identity

For each of these, sign in as the seeded student, then as the seeded parent,
then anonymously, and repeat:

- \`GET /rest/v1/profiles?select=email,username\` — student must see only their
  own row; parent only their linked child; anon nothing.
- \`GET /rest/v1/subscriptions\` — only own rows.
- \`PATCH /rest/v1/profiles?id=eq.<other-user>\` — must change 0 rows.
- \`PATCH /rest/v1/profiles?id=eq.<self>\` with \`email\` — must be refused
  (\`protect_profile_identity_fields\`).

## 3. Privilege escalation

- \`POST /rest/v1/user_roles\` with \`role: admin\` as a student → refused.
- \`PATCH /rest/v1/user_roles?user_id=eq.<self>\` → refused by
  \`enforce_user_roles_writer\`.
- The seeded **admin** signs in with a password only (AAL1): every
  \`/admin/*\` read and every admin RPC must still refuse until a TOTP code is
  presented.

## 4. SQL injection through PostgREST

PostgREST parameterises values, so the interesting surface is **filters and
operator strings**, not \`data\`:

- \`?username=eq.sam_1\` — the underscore is a LIKE wildcard if any code builds
  an \`ilike\` from user input; confirm a handle like \`sam_1\` cannot match
  \`samx1\`.
- \`?select=*,profiles(*)\` chained embeds — must not widen what is readable.
- \`?order=id;drop table questions--\` — must 400, not execute.
- The RPCs that take text (\`lookup_student_for_linking\`,
  \`set_my_username\`, \`link_student_by_email\`) with quotes, semicolons and
  \`%_\` payloads — all must be refused or treated literally.

## 5. Object-level authorisation

- \`/storage/v1/object/homework-uploads/<other-uid>/...\` → 403. The bucket
  policy keys on \`storage.foldername(name)[1] = auth.uid()\`.
- \`ai-correction\` with \`answerFiles\` pointing outside the caller's folder → 403.
- \`serve-material\` for a \`study-materials\` file without a plan → \`403 plan_required\`.
  (A \`past-papers\` mark scheme is the exception: 200 for any signed-in account.)

## 6. Rate limits and cost

- Six \`ai-correction\` calls in an hour, then a seventh → 503 with the
  \`rate_limit_events\` row charged, **not** a \`plan_required\` card.
- Ten \`billing\` Checkout starts, then an eleventh → 503.
- Neither limit may fail open, and neither may be chargeable to another uid.

## 7. Payments

- \`POST /functions/v1/billing\` for the comped student (active row, **no**
  \`stripe_subscription_id\`) → must start Checkout, never \`already_subscribed\`.
- The same account's "Manage billing" must not call the portal (404
  \`no_customer\`).
- \`stripe-webhook\` with a forged or absent signature → 400, and no row written.

## 8. Transport and headers

- CSP present, \`script-src 'self'\`, no inline script; HSTS; COOP; no
  \`X-Powered-By\`.
- Login response is not cacheable and carries no token in a URL.

## 9. Destructive-surface check

- \`TRUNCATE public.questions\` with the publishable key and a student token →
  must fail. RLS does not filter TRUNCATE, so this is a GRANT check, not a
  policy check.
- \`DELETE /rest/v1/questions\` as a student → 0 rows.
`;

function readme() {
  return `# Sanitized test copy

Generated by \`node scripts/make-test-fixture.cjs\`.

## What is in here

| file | contents |
| --- | --- |
| \`01-schema.sql\` | exact live schema, copied from \`supabase/base.sql\` |
| \`02-content.sql\` | curriculum rows only — subjects, topics, questions, notes, lessons, flashcards, past papers, plans |
| \`03-fake-users.sql\` | 8 generated accounts: 1 admin, 2 teachers, 4 students, 1 parent |
| \`04-fake-activity.sql\` | attempts, XP, streaks, subject picks, a comped plan |
| \`security-tests.md\` | the attack list |

**Nothing from production that belongs to a person is in this bundle.** The
content tables hold curriculum; every account, attempt and subscription row is
generated. There are no real emails, names, answer scripts, AI markings,
notifications or audit rows, and no password hashes from live accounts.

## Stand it up

1. Create a **new, separate** Supabase project. Never apply this to the live one.
2. Read that project's connection details and put them in a test env file:
   \`\`\`
   cp .env.test.example .env.test.local
   # fill in VITE_SUPABASE_PROJECT_ID / _URL / _PUBLISHABLE_KEY
   \`\`\`
3. Provision it with one command — this applies the schema, the grant
   hardening, the content and the fake population, deploys every edge function,
   and writes \`.env.test.local\`:
   \`\`\`
   node scripts/provision-test-env.cjs \\
     --ref <test-ref> --publishable <sb_publishable_…> --mgmt-token <sbp_…> --apply --smoke
   \`\`\`
   It **refuses to run against the production project** (exit 3) and does
   nothing at all without \`--apply\`. Run it without \`--apply\` first to see the
   plan.

   **No personal access token?** Only the *schema* actually needs one. Paste
   \`01-schema.sql\` plus the five migrations into the project's SQL editor, then
   load every row and account over the data plane with the secret key:
   \`\`\`
   node scripts/load-fixture-over-rest.cjs --ref <test-ref> --apply
   \`\`\`
   That inserts the 14,159 content rows in batches and creates the 8 accounts
   through \`/auth/v1/admin/users\`, so GoTrue hashes the password and
   \`handle_new_user\` seeds the profile and role. Edge functions are the one part
   that stays unavailable without a Management token; the app runs without them
   except for username login, the AI marker and billing.
   Only the OpenAPI root at \`/rest/v1/\` needs a secret key — real table paths
   accept the publishable one, so pointing the browser here is fine.

   Never skip the five hardening migrations: without them the copy inherits
   Postgres's default \`PUBLIC\` EXECUTE on every function, which makes the copy
   look more open than production.

   > **These files carry their own \`begin; … commit;\`.** Until 2026-11-02 that
   > inner \`commit\` defeated \`apply-sql-file.cjs\`'s dry run, and the whole fake
   > population landed in production. It now neutralises the file's transaction
   > control and verifies the schema and row counts are unchanged afterwards, so
   > a dry run is safe again — but prefer
   > \`node scripts/make-test-fixture.cjs --verify\`, which plans every statement
   > with \`EXPLAIN\` and needs no write privilege at all.
   >
   > Re-check the tool with \`node .freebuff/apply-sql-file.cjs --self-test\` before
   > trusting it with a new kind of file.
4. Point the app at it and run the dev server:
   \`\`\`
   vite --mode test
   \`\`\`

## Accounts

Password is the same for all eight: \`${TEST_PASSWORD}\`

| email | role |
| --- | --- |
| \`student00@${DOMAIN}\` | admin (owner) |
| \`student01@${DOMAIN}\` | teacher — Physics, all levels |
| \`student02@${DOMAIN}\` | teacher — Chemistry, all levels |
| \`student03@${DOMAIN}\` | student, active comped plan |
| \`student04@${DOMAIN}\` | student, active comped plan |
| \`student05@${DOMAIN}\` | student, free tier |
| \`student06@${DOMAIN}\` | parent of \`student03\` |
| \`student07@${DOMAIN}\` | student, free tier |

The admin signs in at AAL1 and therefore has **no** admin power until a TOTP
code is presented — that is the intended behaviour, and one of the tests.

## Two things to keep true

- \`01-schema.sql\` is a copy, not the source. Regenerate it from
  \`supabase/base.sql\` (which is itself regenerated by
  \`.freebuff/golden-dump.cjs\` after every schema change) rather than editing
  it here.
- Function \`EXECUTE\` grants are **not** in \`base.sql\` — the golden dump omits
  them, so a fresh schema gets Postgres's default \`PUBLIC\` grant on every
  function. Re-apply the grant-hardening migrations (\`20261029200000\`,
  \`20261029210000\`, \`20261031120000\`) on the test project before concluding
  anything from a GRANT test, or the copy will look more open than production.
`;
}

(async () => {
  fs.mkdirSync(OUT, { recursive: true });
  const summary = [];

  // 1. Schema — a straight copy, so the copy cannot drift in shape.
  const base = fs.readFileSync(path.join(ROOT, "supabase", "base.sql"), "utf8");
  fs.writeFileSync(path.join(OUT, "01-schema.sql"), base);

  // 2. Content.
  const contentParts = [
    "-- Curriculum rows only, dumped from the live project.",
    "-- No table here holds a row belonging to a person.",
    "",
    "begin;",
    "",
  ];
  let verifyFailures = 0;
  const damaged = [];
  for (const table of CONTENT_TABLES) {
    const all = await fetchAll(table);
    // The live table carries pre-existing rows with a U+FFFD replacement
    // character, which survive only because its CHECK constraint was added as
    // NOT VALID. A fresh project enforces it on INSERT, so those rows cannot
    // be copied — measured 2026-11-02 on `questions` (an option read
    // "Fe³���"). Dropping them is preferable to inventing replacement text in
    // a quiz answer; the count is reported so the loss is visible.
    const rows = all.filter((row) => !JSON.stringify(row).includes("\uFFFD"));
    if (rows.length !== all.length) damaged.push(`${table}: ${all.length - rows.length} dropped`);
    contentParts.push(contentSql(table, rows));
    summary.push(`${table.padEnd(22)} ${rows.length}`);
    if (VERIFY && rows.length) {
      // Plan a two-row sample rather than the whole payload: it exercises the
      // same column list and types at a fraction of the size.
      const sample = `insert into public.${table} select * from jsonb_populate_recordset(null::public.${table}, $v$${JSON.stringify(rows.slice(0, 2))}$v$::jsonb)`;
      if (!(await explainOk(`content:${table}`, sample))) verifyFailures++;
    }
  }
  contentParts.push("commit;", "");
  fs.writeFileSync(path.join(OUT, "02-content.sql"), contentParts.join("\n"));

  // 3. Fake users. Checked before writing: if a never-dump table slipped into
  //    the content list, the fixture would carry real personal data.
  const overlap = CONTENT_TABLES.filter((t) => NEVER_DUMP.includes(t));
  if (overlap.length) throw new Error(`content/never-dump overlap: ${overlap.join(", ")}`);
  const usersSqlOut = fakeUsersSql();
  fs.writeFileSync(path.join(OUT, "03-fake-users.sql"), usersSqlOut);

  // 4. Fake activity.
  const usersSql = usersSqlOut;
  const activitySql = fakeActivitySql();
  fs.writeFileSync(path.join(OUT, "04-fake-activity.sql"), activitySql);

  if (VERIFY) {
    // The population runs against a project where the schema exists, so the
    // planning check has to happen against the same schema. Planning does not
    // execute, so this is read-only even though it is the live project.
    for (const statement of statementsOf(usersSql)) {
      if (!(await explainOk(`users:${statement.slice(0, 40)}…`, statement))) verifyFailures++;
    }
    for (const statement of statementsOf(activitySql)) {
      if (!(await explainOk(`activity:${statement.slice(0, 40)}…`, statement))) verifyFailures++;
    }
    if (verifyFailures) {
      throw new Error(`${verifyFailures} fixture statement(s) do not plan against the current schema`);
    }
    console.log("Verified: every generated statement plans against the live schema.\n");
  }
  fs.writeFileSync(path.join(OUT, "security-tests.md"), SECURITY_TESTS);
  fs.writeFileSync(path.join(OUT, "README.md"), readme());  // The REST loader's input: same accounts, same deterministic ids.
  fs.writeFileSync(
    path.join(OUT, "population.json"),
    JSON.stringify(
      {
        password: TEST_PASSWORD,
        accounts: POPULATION.map((u) => ({
          id: fakeUuid(u.i),
          email: fakeEmail(u.i),
          role: u.role,
          name: u.name,
          approved: u.approved,
        })),
      },
      null,
      2,
    ) + "\n",
  );
  fs.writeFileSync(path.join(OUT, ".env.test.example"),
    [
      "# Point the app at the TEST project. Never commit the filled-in file.",
      "VITE_SUPABASE_PROJECT_ID=",
      "VITE_SUPABASE_URL=",
      "VITE_SUPABASE_PUBLISHABLE_KEY=",
      "",
    ].join("\n"),
  );

  const total = summary.reduce((n, line) => n + Number(line.split(/\s+/).pop()), 0);
  console.log("Wrote", path.relative(ROOT, OUT) + "/");
  console.log("");
  console.log("Curriculum rows:");
  for (const line of summary) console.log("  " + line);
  console.log(`  ${"TOTAL".padEnd(22)} ${total}`);
  console.log("");
  if (damaged.length) {
    console.log("Dropped rows the schema refuses (U+FFFD in content):");
    for (const line of damaged) console.log(`  ${line}`);
    console.log("  These are real defects in the live data — see content_integrity_findings().");
    console.log("");
  }
  console.log("Generated population: 8 accounts (1 admin, 2 teachers, 4 students, 1 parent)");
  console.log(`Password for all of them: ${TEST_PASSWORD}`);
  console.log("");
  console.log("Never dumped: " + NEVER_DUMP.length + " personal/tenant tables, including");
  console.log("  auth.users, profiles, ai_correction, notifications, admin_audit_log.");
  if (CONTENT_ONLY) console.log("\n(--content-only: fake user + activity seeds were still written as files)");
})().catch((e) => {
  console.error("FATAL", e.message || e);
  process.exit(1);
});
