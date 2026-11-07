// Live end-to-end probe for the English evaluator — both qualifications.
//
//   node .freebuff/probe-english-marker-live.cjs [--only 0500|9280]
//
// Marks one script per qualification through the live `ai-correction` function
// with a throwaway funded student, and asserts that the marker switched regime:
//
//   * the response reports `english_band`, not a mark-scheme marking;
//   * every writing task is band-marked, with the board's own criteria, a band
//     label, quoted evidence and the descriptor wording;
//   * the criteria's marks add up to the task total and none exceeds it;
//   * a placed band carries marks (never a 0-mark script);
//   * no M1/A1/B1 language appears on a writing task;
//   * the stored `ai_correction` row keeps `marking_mode: "band"` and its
//     criteria, and the marking is audit-logged.
//
// WHY THIS NO LONGER USES THE SERVICE KEY
// The previous version resolved `service_role` from `GET /api-keys` and built an
// admin client with it. Legacy keys were disabled on 2026-10-30, that endpoint
// now answers 403 to the Management token, and the project holds no usable
// modern secret key — so the probe died at "Legacy API keys are disabled" before
// it marked anything. Setup and cleanup now go through the Management API
// (`/database/query`, which works), and the only credential the app path needs
// is the publishable key that already signs a student in.
//
// This spends AI credits: one marking call per qualification (2 by default).
// Everything it creates is removed, including the throwaway account.

const fs = require("node:fs");
const path = require("node:path");
const https = require("node:https");

const ROOT = path.resolve(__dirname, "..");
const TOKEN = (fs.readFileSync(path.join(ROOT, ".freebuff/get-keys.cjs"), "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
const ENV = fs.readFileSync(path.join(ROOT, ".env"), "utf8");
const REF = (ENV.match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1];
const ANON = (ENV.match(/VITE_SUPABASE_PUBLISHABLE_KEY\s*=\s*"?([^"\n]+)"?/) || [])[1];
const ORIGIN = `https://${REF}.supabase.co`;

const argv = process.argv.slice(2);
const only = argv.includes("--only") ? argv[argv.indexOf("--only") + 1] : "";

let failures = 0;
const check = (ok, label, detail = "") => {
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? "  — " + detail : ""}`);
  if (!ok) failures += 1;
};

/** The only data path that works without a secret key. */
function sql(query) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify({ query });
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: `/v1/projects/${REF}/database/query`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${TOKEN}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let out = "";
        res.on("data", (c) => (out += c));
        res.on("end", () => {
          if (res.statusCode >= 300) return reject(new Error(`SQL ${res.statusCode}: ${out.slice(0, 400)}`));
          resolve(out ? JSON.parse(out) : []);
        });
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

function jsonPost(url, payload, headers = {}) {
  return new Promise((resolve, reject) => {
    const body = JSON.stringify(payload);
    const req = https.request(
      url,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
          ...headers,
        },
      },
      (res) => {
        let out = "";
        res.on("data", (c) => (out += c));
        res.on("end", () => resolve({ status: res.statusCode, body: out }));
      },
    );
    req.on("error", reject);
    req.end(body);
  });
}

const q = (value) => `'${String(value).replace(/'/g, "''")}'`;

// ── the two scripts ─────────────────────────────────────────────────────────
// Both are mid-band on purpose: competent, clear, thin on development. A marker
// that returns a top-band mark for these is inflating, which is the failure this
// probe is most interested in.
const SCENARIOS = [
  {
    key: "0500",
    board: "Cambridge",
    slug: "english-first-language-cambridge",
    paperNumber: "Paper 2 (22)",
    expectCriteria: ["content and structure", "style and accuracy"],
    script: [
      {
        question:
          "0500/22 Question 2 (Composition, 25 marks): Describe a place that matters to you and explain why it is memorable.",
        answer:
          "The market opens before the sun is properly up. My grandfather takes me there on Fridays and we always go the same way, past the bakery and down the narrow street where the shutters are still closed. The market is loud. There are people shouting about the price of tomatoes and people shouting about the price of fish, and the noise goes up and hits the metal roof and comes back down again. It smells of cardamom and old wood and sometimes of the drains.\n\n" +
          "The tiles are cool even in August. I know this because I used to sit on them when I was small, near the man who sells lemons, and wait for my grandfather to finish talking to everyone he has ever met. He talks to everyone. He talks to the man who sells lemons and the man who sells nothing at all, who just sits there with a chair and an opinion.\n\n" +
          "It is memorable because it is the same every week and because one day it will not be. My grandfather is old now and he walks slower than the shutters opening. I still go on Fridays. I buy the lemons myself and I say good morning to the man with the chair, and I sit on the cool tiles for a minute before I go home.",
      },
    ],
  },
  {
    key: "9280",
    board: "OxfordAQA",
    slug: "english-as-a-second-language-oxford",
    paperNumber: "Paper 1",
    expectCriteria: ["content and communication", "language"],
    script: [
      {
        question:
          "9280/W Question 2 (Letter, 12 marks): Your school is organising a charity week to raise money for a local hospital. Write a letter to parents explaining what will happen during the week and asking them to help. You should write 200-250 words.",
        answer:
          "Dear Parents,\n\nI am writing to tell you about our charity week, which will take place from 12 to 16 May. All the money we collect will go to the city hospital, because they helped many families in our town last year.\n\nOn Monday we will have a cake sale in the main hall. Students and teachers will bring cakes and biscuits, and we will sell them at break time. On Wednesday there will be a football match between Year 10 and Year 11. The tickets cost two pounds. Finally, on Friday we will have a non-uniform day. Students can wear their own clothes if they pay one pound.\n\nWe would be very grateful if you could help us. We need parents to give cakes for the sale and to come and watch the match. If you can help, please send a message to your child’s teacher before Friday.\n\nThank you for reading this letter. We hope you will support our charity week and help us to raise as much money as possible for the hospital.\n\nYours faithfully,\nStudent Council",
      },
    ],
  },
];

async function markScenario(student, scenario) {
  console.log(`\n=== ${scenario.key} — ${scenario.board} ===`);
  const rows = await sql(`
    select p.id, p.title, p.session, p.year, p.paper_number, p.subject_slug,
           t.name as topic_name, t.id as topic_id, sl.id as subject_level_id, s.name as subject_name
      from public.past_papers p
      join public.topics t on t.id = p.topic_id
      join public.subject_levels sl on sl.id = t.subject_level_id
      join public.subjects s on s.id = sl.subject_id
     where p.subject_slug = ${q(scenario.slug)}
       and p.paper_number = ${q(scenario.paperNumber)}
     order by p.year desc limit 1`);
  const paper = rows[0];
  if (!paper) { check(false, `${scenario.key}: a ${scenario.paperNumber} paper row exists`); return; }
  console.log(`paper: ${paper.title}`);
  console.log(`topic: ${paper.topic_name}`);

  const setTitle = `Marking misses: ${paper.topic_name}`.slice(0, 120);
  const preSet = await sql(
    `select id from public.flashcard_sets where topic_id = ${q(paper.topic_id)} and title = ${q(setTitle)}`,
  );
  const preCards = preSet.length
    ? new Set((await sql(`select id from public.flashcards where set_id = ${q(preSet[0].id)}`)).map((r) => r.id))
    : new Set();

  let marked;
  try {
    const res = await fetch(`${ORIGIN}/functions/v1/ai-correction`, {
      method: "POST",
      headers: { "Content-Type": "application/json", apikey: ANON, Authorization: `Bearer ${student.accessToken}` },
      body: JSON.stringify({
        paper: scenario.script,
        subjectLevelId: paper.subject_level_id,
        paperRef: {
          id: paper.id, title: paper.title, session: paper.session,
          year: paper.year, paperNumber: paper.paper_number, markSchemeUrl: null,
        },
      }),
    });
    marked = await res.json();
    check(res.status === 200, "marking returned 200", `${res.status}${res.status === 200 ? "" : " " + JSON.stringify(marked).slice(0, 220)}`);
    if (res.status !== 200) return;
  } finally {
    // Cards are cleaned per scenario even when the marking failed.
    const nowSet = await sql(
      `select id from public.flashcard_sets where topic_id = ${q(paper.topic_id)} and title = ${q(setTitle)}`,
    );
    if (nowSet.length) {
      const nowCards = (await sql(`select id from public.flashcards where set_id = ${q(nowSet[0].id)}`)).map((r) => r.id);
      const made = nowCards.filter((id) => !preCards.has(id));
      if (made.length) await sql(`delete from public.flashcards where id in (${made.map(q).join(",")})`);
      if (!preSet.length) await sql(`delete from public.flashcard_sets where id = ${q(nowSet[0].id)}`);
      console.log(`  cleanup: removed ${made.length} queued card(s)${preSet.length ? "" : " and the set"}`);
    }
  }

  // ── the regime ──────────────────────────────────────────────────────────
  check(marked.marking?.regime === "english_band", "reports the English band regime", JSON.stringify(marked.marking?.regime));
  check(marked.mark_scheme?.loaded === false, "no mark scheme claimed (English is catalogue-only)", JSON.stringify(marked.mark_scheme));

  const papers = marked.corrected_papers ?? [];
  check(papers.length === scenario.script.length, "one result per task", `${papers.length}/${scenario.script.length}`);
  const banded = papers.filter((p) => p.marking_mode === "band");
  check(banded.length === papers.length && banded.length > 0, "every task band-marked, none point-marked", banded.map((p) => p.marking_mode).join(","));

  for (const task of banded) {
    const criteria = task.criteria ?? [];
    check(criteria.length >= 2, `two or more criteria returned (${criteria.length})`);
    const names = criteria.map((c) => String(c.name || "").toLowerCase());
    for (const expected of scenario.expectCriteria) {
      check(names.some((n) => n.includes(expected)), `criterion "${expected}" is the board's own`, names.join(" / "));
    }
    const sumAvailable = criteria.reduce((s, c) => s + Number(c.marks_available ?? 0), 0);
    check(sumAvailable === task.total_marks, `criteria add up to the total (${sumAvailable}/${task.total_marks})`);
    check(Number(task.marks_earned) > 0, `a placed band carries marks (${task.marks_earned}/${task.total_marks} in ${task.band})`);
    check(Number(task.marks_earned) <= Number(task.total_marks), "no mark above the task total");
    check(criteria.every((c) => Number(c.marks_awarded) >= 0 && Number(c.marks_awarded) <= Number(c.marks_available)),
      "no criterion awarded above its own maximum");
    check(criteria.every((c) => String(c.band || "").trim()), "every criterion carries a band label", criteria.map((c) => c.band).join(" / "));
    check(criteria.every((c) => String(c.evidence || "").trim().length > 12), "every placement quotes the student's writing",
      String(criteria[0]?.evidence ?? "").slice(0, 70));
    check(criteria.every((c) => String(c.descriptor || "").trim().length > 12), "every criterion quotes its descriptor");
    check(Boolean(String(task.band ?? "").trim()), "the task has a question-level band", String(task.band));

    const labels = (task.mark_points ?? []).map((p) => String(p.point));
    check(labels.every((l) => !/^(M|A|B)\d+\b/.test(l.trim())), "no M1/A1/B1 language on a writing task", labels[0]?.slice(0, 60));
    check(labels.some((l) => /band/i.test(l)), "the checklist names the band", labels.find((l) => /band/i.test(l))?.slice(0, 70));

    console.log(`  ${task.marks_earned}/${task.total_marks}  ${task.band}`);
    for (const c of criteria) {
      console.log(`    ${c.name} — ${c.band} ${c.marks_awarded}/${c.marks_available}`);
      console.log(`      next: ${String(c.next_step).slice(0, 90)}`);
    }
  }

  // ── what was stored ─────────────────────────────────────────────────────
  const stored = await sql(
    `select corrected_papers from public.ai_correction where user_id = ${q(student.id)} order by created_at desc limit 1`,
  );
  const first = stored[0]?.corrected_papers?.[0];
  check(first?.marking_mode === "band", "the stored marking keeps the band mode", String(first?.marking_mode));
  check(Array.isArray(first?.criteria) && first.criteria.length > 0, "the stored marking keeps its criteria");
  const audit = await sql(
    `select id from public.ai_audit_log where user_id = ${q(student.id)} and action = 'paper_correction' limit 1`,
  );
  check(audit.length > 0, "the marking is audit-logged");
}

async function main() {
  const email = `english-band-${crypto.randomUUID().slice(0, 8)}@igcse-platform.local`;
  const password = `En_${crypto.randomUUID()}`;

  // Create the account in SQL: GoTrue's admin API needs a secret key this
  // project does not have. The auth trigger seeds profile + student role.
  const created = await sql(`
    insert into auth.users (instance_id, id, aud, role, email, encrypted_password,
                            email_confirmed_at, last_sign_in_at, created_at, updated_at,
                            confirmation_token, recovery_token, email_change, email_change_token_new,
                            raw_app_meta_data, raw_user_meta_data, is_sso_user, is_anonymous)
    values ('00000000-0000-0000-0000-000000000000', gen_random_uuid(), 'authenticated', 'authenticated',
            ${q(email)}, crypt(${q(password)}, gen_salt('bf')), now(), now(), now(), now(), '', '', '', '',
            '{"provider":"email","providers":["email"]}'::jsonb, '{"full_name":"English band probe"}'::jsonb,
            false, false)
    returning id`);
  const uid = created[0].id;

  // GoTrue needs the email identity as well as the user row: without it the
  // password grant answers 500 "Database error querying schema" (measured), not
  // a clean 400. provider_id is the user id for the email provider.
  await sql(`
    insert into auth.identities (id, provider_id, user_id, identity_data, provider, last_sign_in_at, created_at, updated_at)
    values (gen_random_uuid(), ${q(uid)}::text, ${q(uid)},
            jsonb_build_object('sub', ${q(uid)}::text, 'email', ${q(email)}),
            'email', now(), now(), now())`);

  try {
    await sql(`insert into public.subscriptions (user_id, plan_id, status, starts_at, ends_at)
               values (${q(uid)}, 'monthly', 'active', now(), now() + interval '30 days')`);

    const signIn = await jsonPost(
      `${ORIGIN}/auth/v1/token?grant_type=password`,
      { email, password },
      { apikey: ANON },
    );
    if (signIn.status !== 200) throw new Error(`sign-in ${signIn.status}: ${signIn.body.slice(0, 200)}`);
    const token = JSON.parse(signIn.body).access_token;
    check(Boolean(token), "throwaway student signed in through GoTrue (no service key)");

    const student = { id: uid, email, accessToken: token };
    for (const scenario of SCENARIOS) {
      if (only && only !== scenario.key) continue;
      await markScenario(student, scenario);
    }
  } finally {
    const del = await sql(`delete from auth.users where id = ${q(uid)} returning id`);
    console.log(del.length ? "\ncleanup: throwaway account removed" : "\ncleanup: WARNING account not removed");
  }

  console.log(failures === 0 ? "\nALL CHECKS PASSED" : `\n${failures} CHECK(S) FAILED`);
  process.exit(failures === 0 ? 0 : 1);
}

main().catch((e) => {
  console.error("PROBE ERROR:", e.message);
  process.exit(1);
});
