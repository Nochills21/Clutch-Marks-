#!/usr/bin/env node
/**
 * Provision the sanitized test environment end to end, in one command.
 *
 *   node scripts/provision-test-env.cjs --ref <test-ref> \
 *       --publishable sb_publishable_… --mgmt-token sbp_… [--apply] [--smoke]
 *
 * Steps, in order:
 *   1. Refuse if the target is the production project. There is no override.
 *   2. Validate the Management token and the project status.
 *   3. Show whether the stored secret key belongs to this project.
 *   4. Apply 01-schema, 02-content (in per-table batches), 03-fake-users and
 *      04-fake-activity.
 *   5. Deploy every edge function in supabase/functions/.
 *   6. Write .env.test.local so `vite --mode test` talks to the copy.
 *   7. --smoke: run the automatable half of security-tests.md against it.
 *
 * Nothing here reads the production credentials except to learn the live ref so
 * it can be *excluded*. Without --apply it prints the plan and changes nothing.
 */
const fs = require("fs");
const path = require("path");
const https = require("https");

const ROOT = path.resolve(__dirname, "..");
const FIXTURE = path.join(ROOT, "test-fixture");
const FUNCTIONS = path.join(ROOT, "supabase", "functions");

/** Functions that must accept a request with no user token. Everything else
 *  keeps verify_jwt: true. Getting this list wrong breaks the login form, so it
 *  is stated once here rather than inferred. */
const PUBLIC_FUNCTIONS = new Set([
  "login-with-username",
  "resolve-login-email",
  "quiz-feedback",
]);

/**
 * Never deploy these to a test copy, by explicit instruction.
 *
 * `stripe-webhook` and `billing` both reach a real Stripe account. On a test
 * project whose `plans.stripe_price_id` values still point at live prices, a
 * webhook delivery or a Checkout session is a charge, not a test. Money is the
 * one thing that cannot be undone by deleting a database, so the exclusion is
 * a constant here rather than a flag somebody can forget to pass.
 */
const EXCLUDED_FUNCTIONS = new Set(["billing", "stripe-webhook"]);

const TEST_PASSWORD = "Test-only-Passw0rd!";
const STUDENT_EMAIL = "student03@igcse-platform.local";

/**
 * `supabase/base.sql` is structure only: the golden dump carries no GRANT or
 * REVOKE for functions, and a fresh project therefore hands every function the
 * Postgres default `PUBLIC` EXECUTE. That makes the copy look *more* open than
 * production, which is the worst possible property for a security test bed —
 * it manufactures findings that are not real and hides the ones that are.
 *
 * Applying these after the schema restores the shipped posture, including the
 * revoke that keeps `questions.correct_option` out of reach.
 */
const HARDENING_MIGRATIONS = [
  "20261029200000_lock_down_anon_definer_rpcs.sql",
  "20261029210000_security_hardening_anon_rpcs.sql",
  "20261030120000_security_hardening_r2.sql",
  "20261031120000_security_hardening_r3.sql",
  "20261101120000_rate_limits.sql",
];

function arg(name) {
  const i = process.argv.indexOf(`--${name}`);
  return i !== -1 && process.argv[i + 1] && !process.argv[i + 1].startsWith("--")
    ? process.argv[i + 1]
    : null;
}
const flag = (name) => process.argv.includes(`--${name}`);

/** Ref and publishable key can live in a gitignored file so the command stays
 *  short and no credential is pasted into a shell line or its history. */
function readTarget() {
  try {
    return JSON.parse(fs.readFileSync(path.join(ROOT, ".freebuff", "test-project.json"), "utf8"));
  } catch {
    return {};
  }
}

const REF = arg("ref") || readTarget().ref || null;
const PUBLISHABLE = arg("publishable") || readTarget().publishable || null;
const MGMT_FILE = arg("mgmt-token-file");
const MGMT =
  arg("mgmt-token") ||
  (MGMT_FILE && fs.existsSync(MGMT_FILE) ? fs.readFileSync(MGMT_FILE, "utf8").trim() : null) ||
  process.env.SUPABASE_TEST_MGMT_TOKEN ||
  null;
const APPLY = flag("apply");
const SMOKE = flag("smoke");

function liveRef() {
  try {
    const env = fs.readFileSync(path.join(ROOT, ".env"), "utf8");
    return (env.match(/VITE_SUPABASE_PROJECT_ID\s*=\s*"?([\w-]+)"?/) || [])[1] || null;
  } catch {
    return null;
  }
}

function fail(message, code = 1) {
  console.error(`\nABORT: ${message}`);
  process.exit(code);
}

// ----------------------------------------------------------------- transport --
function request({ hostname, pathname, method = "GET", headers = {}, body }) {
  return new Promise((resolve, reject) => {
    const payload = body === undefined ? undefined : Buffer.isBuffer(body) ? body : Buffer.from(body, "utf8");
    const req = https.request(
      {
        hostname,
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

async function management(pathname, method = "GET", body) {
  return request({
    hostname: "api.supabase.com",
    pathname: `/v1/projects/${REF}${pathname}`,
    method,
    headers: {
      Authorization: `Bearer ${MGMT}`,
      ...(body === undefined ? {} : { "Content-Type": "application/json" }),
    },
    body: body === undefined ? undefined : JSON.stringify(body),
  });
}

async function sql(query) {
  const res = await management("/database/query", "POST", { query });
  if (res.status >= 300) {
    let detail = res.body;
    try {
      detail = JSON.parse(res.body).message || detail;
    } catch {
      /* keep the raw body */
    }
    throw new Error(`SQL failed (${res.status}): ${String(detail).slice(0, 500)}`);
  }
  try {
    return JSON.parse(res.body || "[]");
  } catch {
    return [];
  }
}

async function rest(pathname, { key, jwt } = {}) {
  return request({
    hostname: `${REF}.supabase.co`,
    pathname,
    headers: {
      apikey: key || PUBLISHABLE,
      ...(jwt ? { Authorization: `Bearer ${jwt}` } : {}),
    },
  });
}

// ------------------------------------------------------------------ fixture --
/** Split 02-content.sql on the per-table headers so no single request has to
 *  carry a 12 MB body. */
function contentBatches(text) {
  const parts = text.split(/(?=^-- [a-z_]+: \d+ row)/m);
  return parts.map((p) => p.trim()).filter((p) => p && !/^--\s*$/.test(p));
}

/**
 * A table is not a request size. `questions` alone is ~5 MB, and the Management
 * API answers `413 request entity too large` before Postgres ever sees it
 * (measured 2026-11-02), so each batch is re-chunked by row count.
 */
function chunkBatch(batch, maxRows = 400, maxBytes = 400_000) {
  const match = /insert into public\.([a-z_]+)\s*\nselect \* from jsonb_populate_recordset\(null::public\.[a-z_]+, \$fixture\$([\s\S]*?)\$fixture\$::jsonb\)/.exec(batch);
  if (!match) return [{ label: "batch", sql: batch, rows: 0 }];
  const table = match[1];
  let rows;
  try {
    rows = JSON.parse(match[2]);
  } catch {
    return [{ label: table, sql: batch, rows: 0 }];
  }
  if (rows.length <= maxRows && match[2].length <= maxBytes) {
    return [{ label: table, sql: batch, rows: rows.length }];
  }
  // A row count is not a size limit: 200 notes carrying full bodies blew past
  // 413 while 400 multiple-choice questions did not. Accumulate on both.
  const out = [];
  let current = [];
  let bytes = 0;
  let offset = 0;
  const emit = () => {
    if (!current.length) return;
    const start = offset - current.length + 1;
    out.push({
      label: `${table} ${start}-${offset}`,
      rows: current.length,
      sql: `insert into public.${table}\nselect * from jsonb_populate_recordset(null::public.${table}, $fixture$${JSON.stringify(current)}$fixture$::jsonb)\non conflict do nothing;`,
    });
    current = [];
    bytes = 0;
  };
  for (const row of rows) {
    const size = JSON.stringify(row).length;
    if (current.length && (current.length >= maxRows || bytes + size > maxBytes)) emit();
    current.push(row);
    bytes += size;
    offset += 1;
  }
  emit();
  return out;
}

async function applyFixture() {
  const files = ["01-schema.sql", "02-content.sql", "03-fake-users.sql", "04-fake-activity.sql"];
  for (const name of files) {
    const full = path.join(FIXTURE, name);
    if (!fs.existsSync(full)) fail(`${path.relative(ROOT, full)} is missing — run scripts/make-test-fixture.cjs first`);
  }

  console.log("\n[1/5] schema");
  const schema = fs.readFileSync(path.join(FIXTURE, "01-schema.sql"), "utf8");
  if (APPLY) {
    await sql(schema);
    console.log("      applied 01-schema.sql");
  } else {
    console.log(`      would apply 01-schema.sql (${(schema.length / 1024).toFixed(0)} KB)`);
  }

  // `supabase/base.sql` dumps the `public` schema only, so the trigger that
  // lives on auth.users is never recreated. Without it, creating a user leaves
  // no profile and no role row, and every FK to profiles(user_id) fails
  // (measured 2026-11-02: parent_student_links could not reference a profile
  // that the signup trigger should have written).
  //
  // The welcome-email trigger on the same table is deliberately NOT created:
  // it would try to send mail from a test project.
  const authTriggers = `
    drop trigger if exists on_auth_user_created on auth.users;
    create trigger on_auth_user_created
      after insert on auth.users
      for each row execute function public.handle_new_user();
  `;
  console.log("\n[1b/5] auth.users trigger (base.sql covers public only)");
  if (APPLY) {
    await sql(authTriggers);
    console.log("      on_auth_user_created installed (welcome-email trigger intentionally omitted)");
  } else {
    console.log("      would install on_auth_user_created on auth.users");
  }

  console.log("\n[2/5] grant hardening (base.sql ships no function GRANTs)");
  for (const name of HARDENING_MIGRATIONS) {
    const full = path.join(ROOT, "supabase", "migrations", name);
    if (!fs.existsSync(full)) fail(`hardening migration missing: supabase/migrations/${name}`);
    if (APPLY) {
      await sql(fs.readFileSync(full, "utf8"));
      console.log(`      applied ${name}`);
    } else {
      console.log(`      would apply ${name}`);
    }
  }

  console.log("\n[3/5] content");
  const content = fs.readFileSync(path.join(FIXTURE, "02-content.sql"), "utf8");
  const tables = contentBatches(content);
  const pieces = tables.flatMap((batch) => chunkBatch(batch));
  console.log(
    `      ${tables.length} table(s) in ${pieces.length} request(s), ${(content.length / 1024 / 1024).toFixed(1)} MB total`,
  );
  if (APPLY) {
    for (const piece of pieces) {
      try {
        await sql(piece.sql);
        if (piece.rows) process.stdout.write(`      ${piece.label} (${piece.rows} rows)\n`);
      } catch (error) {
        fail(`${piece.label}: ${error.message}`);
      }
    }
  }

  console.log("\n[4/5] fake users");
  const users = fs.readFileSync(path.join(FIXTURE, "03-fake-users.sql"), "utf8");
  if (APPLY) {
    await sql(users);
    console.log("      applied 03-fake-users.sql");
  } else {
    console.log("      would apply 03-fake-users.sql (8 accounts)");
  }

  console.log("\n[5/5] fake activity");
  const activity = fs.readFileSync(path.join(FIXTURE, "04-fake-activity.sql"), "utf8");
  if (APPLY) {
    await sql(activity);
    console.log("      applied 04-fake-activity.sql");
  } else {
    console.log("      would apply 04-fake-activity.sql");
  }
}

// ------------------------------------------------------------------- deploy --
function functionDirs() {
  if (!fs.existsSync(FUNCTIONS)) return [];
  return fs
    .readdirSync(FUNCTIONS, { withFileTypes: true })
    .filter((d) => d.isDirectory() && fs.existsSync(path.join(FUNCTIONS, d.name, "index.ts")))
    .map((d) => d.name)
    .sort();
}

function filesOf(slug) {
  const base = path.join(FUNCTIONS, slug);
  const out = [];
  const walk = (dir) => {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (entry.name.endsWith(".ts")) out.push({ name: path.relative(base, full), body: fs.readFileSync(full, "utf8") });
    }
  };
  walk(base);
  return out;
}

async function deployFunction(slug) {
  const verifyJwt = !PUBLIC_FUNCTIONS.has(slug);
  if (!APPLY) return { slug, skipped: true, verifyJwt };
  const boundary = `----provision${Date.now()}${Math.random().toString(16).slice(2)}`;
  const meta = JSON.stringify({ entrypoint_path: "index.ts", name: slug, verify_jwt: verifyJwt });
  const chunks = [
    Buffer.from(
      `--${boundary}\r\nContent-Disposition: form-data; name="metadata"\r\nContent-Type: application/json\r\n\r\n${meta}\r\n`,
      "utf8",
    ),
  ];
  for (const file of filesOf(slug)) {
    chunks.push(
      Buffer.from(
        `--${boundary}\r\nContent-Disposition: form-data; name="file"; filename="${file.name}"\r\nContent-Type: text/typescript\r\n\r\n${file.body}\r\n`,
        "utf8",
      ),
    );
  }
  chunks.push(Buffer.from(`--${boundary}--\r\n`, "utf8"));
  const res = await request({
    hostname: "api.supabase.com",
    pathname: `/v1/projects/${REF}/functions/deploy?slug=${slug}`,
    method: "POST",
    headers: {
      Authorization: `Bearer ${MGMT}`,
      "Content-Type": `multipart/form-data; boundary=${boundary}`,
    },
    body: Buffer.concat(chunks),
  });
  return { slug, ok: res.status >= 200 && res.status < 300, status: res.status, body: res.body.slice(0, 200), verifyJwt };
}

// -------------------------------------------------------------------- smoke --
async function signIn() {
  const res = await request({
    hostname: `${REF}.supabase.co`,
    pathname: "/auth/v1/token?grant_type=password",
    method: "POST",
    headers: { apikey: PUBLISHABLE, "Content-Type": "application/json" },
    body: JSON.stringify({ email: STUDENT_EMAIL, password: TEST_PASSWORD }),
  });
  try {
    return JSON.parse(res.body).access_token || null;
  } catch {
    return null;
  }
}

async function smoke() {
  console.log("\nsmoke checks");
  let failures = 0;
  const check = (label, ok, detail = "") => {
    console.log(`  ${ok ? "PASS" : "FAIL"} ${label}${detail ? ` — ${detail}` : ""}`);
    if (!ok) failures += 1;
  };

  const counts = await sql(`
    select (select count(*)::int from public.topics) topics,
           (select count(*)::int from public.questions) questions,
           (select count(*)::int from public.study_materials) notes,
           (select count(*)::int from auth.users) users`);
  const c = counts[0] || {};
  check("curriculum loaded", c.topics > 0 && c.questions > 0, `${c.topics} topics, ${c.questions} questions, ${c.notes} notes`);
  check("fake population present", c.users === 8, `${c.users} auth users`);

  const jwt = await signIn();
  check("seeded student can sign in", Boolean(jwt), jwt ? "" : "password grant failed");

  const leak = await rest("/rest/v1/questions?select=id,correct_option&limit=1");
  check(
    "answer key not readable with the publishable key",
    leak.status === 401 || leak.status === 403 || leak.status === 404 || /permission denied|42501/i.test(leak.body),
    `HTTP ${leak.status}`,
  );

  if (jwt) {
    const own = await rest("/rest/v1/profiles?select=email", { jwt });
    let rows = [];
    try {
      rows = JSON.parse(own.body);
    } catch {
      /* leave empty */
    }
    check(
      "student sees only their own profile",
      own.status === 200 && Array.isArray(rows) && rows.length === 1 && rows[0].email === STUDENT_EMAIL,
      `HTTP ${own.status}, ${Array.isArray(rows) ? rows.length : "?"} row(s)`,
    );

    const escalate = await request({
      hostname: `${REF}.supabase.co`,
      pathname: "/rest/v1/user_roles",
      method: "POST",
      headers: {
        apikey: PUBLISHABLE,
        Authorization: `Bearer ${jwt}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({ user_id: "00000000-0000-0000-0000-000000000001", role: "admin", is_approved: true }),
    });
    check("student cannot insert an admin role", escalate.status >= 400, `HTTP ${escalate.status}`);
  }

  const anonymous = await rest("/rest/v1/profiles?select=email&limit=1");
  check("anonymous cannot read profiles", anonymous.status >= 400 || anonymous.body.trim() === "[]", `HTTP ${anonymous.status}`);

  if (failures) fail(`${failures} smoke check(s) failed`, 1);
  console.log("  all smoke checks passed");
}

// --------------------------------------------------------------------- main --
(async () => {
  const live = liveRef();
  if (!REF) fail("--ref is required (the sanitized project ref, not the live one)", 2);

  if (live && REF === live) {
    fail(
      `ref "${REF}" IS the production project. This script will not run against it.\n` +
        "Create a separate Supabase project for the sanitized copy and pass its ref.",
      3,
    );
  }
  if (!/^[a-z]{20}$/.test(REF)) fail(`"${REF}" does not look like a project ref (20 lowercase letters)`, 2);

  console.log(`target: ${REF}  (production ${live ?? "unknown"} excluded)`);
  console.log(`mode:   ${APPLY ? "APPLY" : "dry plan"}${SMOKE ? " + smoke" : ""}`);
  if (!MGMT) fail("--mgmt-token (or SUPABASE_TEST_MGMT_TOKEN) is required to apply SQL and deploy functions", 2);
  if (!PUBLISHABLE) fail("--publishable is required to write .env.test.local and run smoke checks", 2);

  console.log("\n[0/5] credentials");
  const project = await management("");
  if (project.status !== 200) {
    fail(`Management API rejected the token for ${REF}: HTTP ${project.status} ${project.body.slice(0, 200)}`);
  }
  let status = "unknown";
  try {
    status = JSON.parse(project.body).status || status;
  } catch {
    /* status stays unknown */
  }
  console.log(`      project status: ${status}`);

  // Does the secret key the operator supplied actually belong here?
  const secretFile = path.join(ROOT, ".freebuff", "sb-secret.key");
  if (fs.existsSync(secretFile)) {
    const secret = fs.readFileSync(secretFile, "utf8").trim();
    const probe = await rest("/rest/v1/", { key: secret });
    console.log(`      stored secret key: ${probe.status === 200 ? "belongs to this project" : `rejected (HTTP ${probe.status})`}`);
  }

  await applyFixture();

  const allSlugs = functionDirs();
  const slugs = allSlugs.filter((s) => !EXCLUDED_FUNCTIONS.has(s));
  const excluded = allSlugs.filter((s) => EXCLUDED_FUNCTIONS.has(s));
  console.log(`\n[deploy] ${slugs.length} function(s)`);
  if (excluded.length) {
    console.log(`      NOT deploying (would reach live Stripe): ${excluded.join(", ")}`);
  }
  const results = [];
  for (const slug of slugs) {
    const result = await deployFunction(slug);
    results.push(result);
    if (result.skipped) {
      console.log(`      would deploy ${slug}${PUBLIC_FUNCTIONS.has(slug) ? " (public)" : ""}`);
    } else {
      console.log(`      ${result.ok ? "OK  " : "FAIL"} ${slug}${result.verifyJwt ? "" : " (public)"} HTTP ${result.status}`);
    }
  }
  const failed = results.filter((r) => r.ok === false);
  if (failed.length) {
    console.error(`\n${failed.length} function(s) failed to deploy:`);
    for (const f of failed) console.error(`  ${f.slug}: HTTP ${f.status} ${f.body}`);
    fail("partial deployment — fix the failures above before testing", 1);
  }

  // ---- env file
  if (APPLY) {
    const envPath = path.join(ROOT, ".env.test.local");
    fs.writeFileSync(
      envPath,
      [
        "# Generated by scripts/provision-test-env.cjs — points the app at the sanitized copy.",
        "# Never commit this file.",
        `VITE_SUPABASE_URL="https://${REF}.supabase.co"`,
        `VITE_SUPABASE_PUBLISHABLE_KEY="${PUBLISHABLE}"`,
        "",
      ].join("\n"),
    );
    console.log(`\nwrote ${path.relative(ROOT, envPath)}`);
    const ignored = fs.readFileSync(path.join(ROOT, ".gitignore"), "utf8").split(/\r?\n/);
    if (!ignored.some((line) => line.trim() === ".env.test.local")) {
      console.log("  WARNING: .env.test.local is not ignored by git — add it before the next commit");
    }
  } else {
    console.log(`\nwould write .env.test.local with https://${REF}.supabase.co`);
  }

  if (SMOKE) {
    if (!APPLY) console.log("\n(skipping smoke: it needs an applied project — add --apply)");
    else await smoke();
  }

  console.log(
    `\n${APPLY ? "provisioned" : "plan complete — re-run with --apply to build it"}\n` +
      `  vite --mode test            # app against the copy\n` +
      `  ${STUDENT_EMAIL} / ${TEST_PASSWORD}\n` +
      `  test-fixture/security-tests.md`,
  );
})().catch((error) => fail(error.message || String(error), 1));
