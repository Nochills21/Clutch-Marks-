#!/usr/bin/env node
/**
 * Load the fixture's *data* into the sanitized project over its data plane,
 * using only a secret key — no Management token required.
 *
 *   node scripts/load-fixture-over-rest.cjs \
 *     --ref snrcwcgcwklppwcqondu --secret-file .freebuff/sb-secret.key [--apply]
 *
 * Why this exists: applying the schema is DDL and needs either the dashboard or
 * an `sbp_` personal access token, but inserting rows does not. A secret key
 * bypasses RLS on its own project, so once `01-schema.sql` has been pasted into
 * the SQL editor this script does the other 14,159 rows and the 8 accounts.
 *
 * It reads the same artifacts the SQL path uses:
 *   - 02-content.sql, by extracting each statement's jsonb payload
 *   - population.json, for the accounts (written by make-test-fixture.cjs)
 *
 * Refuses to run against the production project, like provision-test-env.
 */
const fs = require("fs");
const path = require("path");
const https = require("https");

const ROOT = path.resolve(__dirname, "..");
const FIXTURE = path.join(ROOT, "test-fixture");
const BATCH = 200;

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith("--") ? process.argv[i + 1] : null;
}
const REF = arg("ref");
const SECRET_FILE = arg("secret-file") || path.join(ROOT, ".freebuff", "sb-secret.key");
const APPLY = process.argv.includes("--apply");

function liveRef() {
  try {
    return (fs.readFileSync(path.join(ROOT, ".env"), "utf8").match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1] || null;
  } catch {
    return null;
  }
}

function fail(message, code = 1) {
  console.error(`\nABORT: ${message}`);
  process.exit(code);
}

function request({ pathname, method = "GET", headers = {}, body }) {
  return new Promise((resolve, reject) => {
    const payload = body === undefined ? undefined : Buffer.from(typeof body === "string" ? body : JSON.stringify(body), "utf8");
    const req = https.request(
      {
        hostname: `${REF}.supabase.co`,
        path: pathname,
        method,
        headers: { ...headers, ...(payload ? { "Content-Length": payload.length } : {}) },
      },
      (res) => {
        let data = "";
        res.setEncoding("utf8");
        res.on("data", (c) => (data += c));
        res.on("end", () => resolve({ status: res.statusCode, body: data }));
      },
    );
    req.on("error", reject);
    if (payload) req.write(payload);
    req.end();
  });
}

/** Pull `jsonb_populate_recordset(null::public.<table>, $fixture$…$fixture$::jsonb)`
 *  back out of the generated SQL. The marker is written by make-test-fixture.cjs,
 *  so this cannot silently match a hand-written statement. */
function contentPayloads(sqlText) {
  const out = [];
  const pattern = /insert into public\.([a-z_]+)\s*\nselect \* from jsonb_populate_recordset\(null::public\.[a-z_]+, \$fixture\$([\s\S]*?)\$fixture\$::jsonb\)/g;
  for (const match of sqlText.matchAll(pattern)) {
    out.push({ table: match[1], rows: JSON.parse(match[2]) });
  }
  return out;
}

const authHeaders = (secret) => ({ apikey: secret, Authorization: `Bearer ${secret}`, "Content-Type": "application/json" });

async function insertRows(secret, table, rows) {
  let written = 0;
  for (let i = 0; i < rows.length; i += BATCH) {
    const slice = rows.slice(i, i + BATCH);
    const res = await request({
      pathname: `/rest/v1/${table}`,
      method: "POST",
      headers: { ...authHeaders(secret), Prefer: "resolution=merge-duplicates,return=minimal" },
      body: slice,
    });
    if (res.status >= 300) {
      throw new Error(`${table} batch ${i / BATCH}: HTTP ${res.status} ${res.body.slice(0, 300)}`);
    }
    written += slice.length;
  }
  return written;
}

async function main() {
  if (!REF) fail("--ref is required (the sanitized project ref)", 2);
  const live = liveRef();
  if (live && REF === live) fail(`ref "${REF}" IS production. Refusing.`, 3);
  if (!/^[a-z]{20}$/.test(REF)) fail(`"${REF}" is not a project ref`, 2);
  if (!fs.existsSync(SECRET_FILE)) fail(`no secret key at ${path.relative(ROOT, SECRET_FILE)}`, 2);

  const secret = fs.readFileSync(SECRET_FILE, "utf8").trim();
  console.log(`target: ${REF} (production ${live ?? "unknown"} excluded)`);
  console.log(`mode:   ${APPLY ? "APPLY" : "dry plan"}`);

  // Preflight: the key must belong here, and the schema must already exist.
  const probe = await request({ pathname: "/rest/v1/", headers: { apikey: secret } });
  if (probe.status !== 200) fail(`secret key rejected by ${REF}: HTTP ${probe.status} ${probe.body.slice(0, 160)}`);
  const schemaProbe = await request({ pathname: "/rest/v1/topics?select=id&limit=1", headers: { apikey: secret } });
  if (schemaProbe.status === 404) {
    fail(
      "the schema is not there yet. Paste test-fixture/01-schema.sql into this project's SQL editor,\n" +
        "then the five hardening migrations (20261029200000 … 20261101120000), and re-run this.",
      4,
    );
  }
  if (schemaProbe.status >= 300) fail(`schema probe failed: HTTP ${schemaProbe.status} ${schemaProbe.body.slice(0, 160)}`);

  const content = contentPayloads(fs.readFileSync(path.join(FIXTURE, "02-content.sql"), "utf8"));
  const total = content.reduce((n, c) => n + c.rows.length, 0);
  console.log(`\ncontent: ${content.length} table(s), ${total} row(s)`);
  for (const c of content) console.log(`  ${c.table.padEnd(22)} ${c.rows.length}`);

  const population = JSON.parse(fs.readFileSync(path.join(FIXTURE, "population.json"), "utf8"));
  console.log(`\naccounts: ${population.accounts.length}`);

  if (!APPLY) {
    console.log("\nplan only — re-run with --apply to load it");
    return;
  }

  for (const c of content) {
    const written = await insertRows(secret, c.table, c.rows);
    console.log(`  ${c.table.padEnd(22)} ${written} written`);
  }

  // Accounts go through the auth admin endpoint, not a table write: that way
  // GoTrue hashes the password and handle_new_user seeds profile + role.
  const headers = authHeaders(secret);
  for (const account of population.accounts) {
    const create = await request({
      pathname: "/auth/v1/admin/users",
      method: "POST",
      headers,
      body: { id: account.id, email: account.email, password: population.password, email_confirm: true, user_metadata: { full_name: account.name } },
    });
    const already = create.status === 422 || /already|exists|duplicate/i.test(create.body);
    console.log(`  ${create.status} ${account.email}${already ? " (exists)" : ""}${create.status >= 300 && !already ? " " + create.body.slice(0, 120) : ""}`);

    // Correct the rows the signup trigger wrote.
    await request({
      pathname: `/rest/v1/profiles?user_id=eq.${account.id}`,
      method: "PATCH",
      headers: { ...headers, Prefer: "return=minimal" },
      body: { full_name: account.name, username: `test${account.role}${account.i ?? ""}`.replace(/[^a-z0-9]/gi, "").toLowerCase() },
    });
    await request({
      pathname: `/rest/v1/user_roles?user_id=eq.${account.id}`,
      method: "PATCH",
      headers: { ...headers, Prefer: "return=minimal" },
      body: { role: account.role, is_approved: account.approved },
    });
  }

  // --- activity -----------------------------------------------------------
  // Deliberately no `subscriptions` rows: a plan row on a copy whose
  // `plans.stripe_price_id` still points at live prices is one step from a real
  // charge. Billing stays entirely out of the test environment.
  const byRole = (role, n) => population.accounts.filter((a) => a.role === role)[n];
  const students = population.accounts.filter((a) => a.role === "student");
  const teacher = byRole("teacher", 0);
  const teacher2 = byRole("teacher", 1);
  const parent = byRole("parent", 0);

  const subjects = await request({ pathname: "/rest/v1/subjects?select=id,slug&slug=in.(physics,chemistry)", headers });
  let subjectRows = [];
  try {
    subjectRows = JSON.parse(subjects.body);
  } catch {
    /* no activity to add if the catalogue did not load */
  }
  const physics = subjectRows.find((s) => s.slug === "physics");
  const chemistry = subjectRows.find((s) => s.slug === "chemistry");

  const activity = [];
  if (teacher && physics) activity.push(["teacher_subjects", [{ user_id: teacher.id, subject_id: physics.id }]]);
  if (teacher2 && chemistry) activity.push(["teacher_subjects", [{ user_id: teacher2.id, subject_id: chemistry.id }]]);
  if (parent && students[0]) activity.push(["parent_student_links", [{ parent_id: parent.id, student_id: students[0].id }]]);

  const prefs = [];
  for (const student of students.slice(0, 3)) {
    const levels = await request({
      pathname: "/rest/v1/subjects?select=subject_levels(id)&slug=eq.physics",
      headers,
    });
    try {
      const nested = JSON.parse(levels.body)[0]?.subject_levels || [];
      for (const level of nested.slice(0, 1)) prefs.push({ user_id: student.id, subject_level_id: level.id });
    } catch {
      /* skip */
    }
  }
  if (prefs.length) activity.push(["student_subject_prefs", prefs]);

  const xp = [];
  for (const student of students.slice(0, 3)) {
    for (let g = 1; g <= 4; g += 1) xp.push({ user_id: student.id, tool: "fixture", ref: `seed-${g}`, points: 25 });
  }
  if (xp.length) activity.push(["xp_events", xp]);

  const streaks = students.slice(0, 2).map((s) => ({ user_id: s.id, current_streak: 4, longest_streak: 9, last_active: new Date().toISOString().slice(0, 10) }));
  if (streaks.length) activity.push(["streaks", streaks]);

  if (activity.length) {
    console.log("\nactivity");
    for (const [table, rows] of activity) {
      const res = await request({
        pathname: `/rest/v1/${table}`,
        method: "POST",
        headers: { ...headers, Prefer: "resolution=merge-duplicates,return=minimal" },
        body: rows,
      });
      console.log(`  ${table.padEnd(22)} ${res.status >= 300 ? `HTTP ${res.status} ${res.body.slice(0, 120)}` : `${rows.length} written`}`);
    }
  }

  // A quick count so the run ends on evidence rather than optimism.
  const counts = await request({
    pathname: "/rest/v1/topics?select=id",
    headers: { ...headers, Prefer: "count=exact", Range: "0-0" },
  });
  console.log(`\ntopics visible after load: ${counts.status === 206 || counts.status === 200 ? "ok" : "HTTP " + counts.status}`);
  const subs = await request({ pathname: "/rest/v1/subscriptions?select=id", headers });
  console.log(`subscriptions rows (must be 0): ${subs.status === 200 ? JSON.parse(subs.body).length : "table absent"}`);
}

main().catch((error) => fail(error.message || String(error), 1));
