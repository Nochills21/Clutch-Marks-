// Live verifier for file-backed study-material entitlement.
//
//   node .freebuff/probe-material-gate-live.cjs
//
// A study material's bytes are supposed to follow the same rule as a note body:
// an active plan, an admin, or the teacher whose subject owns the topic. The
// rule is enforced at two independent doors:
//
//   * serve-material, which serves the watermarked bytes to the app;
//   * the study-materials Storage policy, which stops a caller signing a URL for
//     an object they can name but are not entitled to.
//
// This probe creates a temporary material row that points at a real object in
// the bucket, then measures both doors with throwaway free, paid and teacher
// accounts. It never uploads, replaces or downloads a production object: the
// row is metadata only and is removed in the finally block.
//
// Credentials: the throwaway accounts arrive through GoTrue signup with the
// publishable key, the same path a student takes. Grants, the paid subscription
// and the temporary material are written through Management API `sql()`, which
// needs no project key. Nothing here asks for the retired legacy service key.
const crypto = require("crypto");
const { sql, publishable, PROJECT_REF } = require("./lib/supabase.cjs");

const ORIGIN = `https://${PROJECT_REF}.supabase.co`;
const ANON = publishable();
const stamp = crypto.randomUUID().slice(0, 8);
const prefix = `probe-material-${stamp}`;
const password = `Probe-Mat-${stamp}-Aa1!`;

const results = [];
function check(label, ok, detail = "") {
  results.push({ label, ok });
  console.log(`${ok ? "PASS" : "FAIL"}  ${label}${detail ? `  - ${detail}` : ""}`);
}

const quote = (value) => `'${String(value).replace(/'/g, "''")}'`;

async function readBody(res) {
  return res.json().catch(() => null);
}

async function signUp(email) {
  const res = await fetch(`${ORIGIN}/auth/v1/signup`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: ANON },
    body: JSON.stringify({
      email,
      password,
      data: { full_name: "Material gate probe" },
    }),
  });
  const body = await readBody(res);
  const userId = body?.user?.id ?? body?.id ?? null;
  if (!res.ok || !userId) {
    throw new Error(`signup ${email} -> HTTP ${res.status}: ${JSON.stringify(body).slice(0, 200)}`);
  }
  return userId;
}

async function signIn(email) {
  const res = await fetch(`${ORIGIN}/auth/v1/token?grant_type=password`, {
    method: "POST",
    headers: { "Content-Type": "application/json", apikey: ANON },
    body: JSON.stringify({ email, password }),
  });
  const body = await readBody(res);
  if (!res.ok || !body?.access_token) {
    throw new Error(`sign-in ${email} -> HTTP ${res.status}: ${JSON.stringify(body).slice(0, 200)}`);
  }
  return body.access_token;
}

async function serveMaterial(path, token) {
  const headers = { "Content-Type": "application/json", apikey: ANON };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${ORIGIN}/functions/v1/serve-material`, {
    method: "POST",
    headers,
    body: JSON.stringify({ bucket: "study-materials", path }),
  });
  if (res.ok) {
    const bytes = await res.arrayBuffer();
    return { status: res.status, bytes: bytes.byteLength, body: null, contentType: res.headers.get("content-type") };
  }
  return { status: res.status, bytes: 0, body: await readBody(res), contentType: res.headers.get("content-type") };
}

async function signStorageUrl(path, token) {
  const encoded = path.split("/").map(encodeURIComponent).join("/");
  const headers = { "Content-Type": "application/json", apikey: ANON };
  if (token) headers.Authorization = `Bearer ${token}`;
  const res = await fetch(`${ORIGIN}/storage/v1/object/sign/study-materials/${encoded}`, {
    method: "POST",
    headers,
    body: JSON.stringify({ expiresIn: 60 }),
  });
  const body = await readBody(res);
  return {
    status: res.status,
    body,
    signedURL: body?.signedURL ?? body?.signedUrl ?? null,
  };
}

async function fetchSignedUrl(signedURL) {
  // The Storage API returns a path relative to its /storage/v1 mount (e.g.
  // /object/sign/...), while supabase-js normally prepends that mount for the
  // browser. Try both shapes so the probe measures the URL the API actually
  // returned instead of failing on its own path join.
  const path = signedURL.startsWith("/") ? signedURL : `/${signedURL}`;
  const candidates = /^https?:\/\//i.test(signedURL)
    ? [signedURL]
    : [`${ORIGIN}/storage/v1${path}`, `${ORIGIN}${path}`];
  let last = { status: 0, bytes: 0 };
  for (const candidate of candidates) {
    const res = await fetch(candidate, { headers: { apikey: ANON } });
    if (res.ok) {
      const bytes = await res.arrayBuffer();
      return { status: res.status, bytes: bytes.byteLength };
    }
    last = { status: res.status, bytes: 0 };
  }
  return last;
}

let fixtureMaterialId = null;
let objectPath = null;
const accounts = {};
const accountIds = [];
let fatal = null;
let cleanupProblems = [];

async function cleanup() {
  const attempt = async (label, fn) => {
    try {
      await fn();
    } catch (error) {
      cleanupProblems.push(`${label}: ${error.message}`);
      console.error(`cleanup failed (${label}): ${error.message}`);
    }
  };

  const ids = [...new Set(accountIds)].filter(Boolean);
  const inList = ids.map(quote).join(", ");

  if (objectPath && ids.length) {
    await attempt("audit rows", () =>
      sql(`delete from public.admin_audit_log
             where actor_id in (${inList})
               and entity = 'study-materials'
               and details->>'path' = ${quote(objectPath)}`),
    );
  }
  if (fixtureMaterialId) {
    await attempt("material row", () =>
      sql(`delete from public.study_materials where id = ${quote(fixtureMaterialId)}`),
    );
  }
  if (ids.length) {
    await attempt("accounts", () => sql(`delete from auth.users where id in (${inList})`));
  }

  let remaining = null;
  try {
    const rows = await sql(`
      select
        (select count(*)::int from auth.users where id in (${inList || "null"})) as users,
        (select count(*)::int from public.study_materials where id = ${fixtureMaterialId ? quote(fixtureMaterialId) : "null"}) as materials,
        (select count(*)::int from public.admin_audit_log
          where actor_id in (${inList || "null"})
            and entity = 'study-materials'
            and details->>'path' = ${objectPath ? quote(objectPath) : "null"}) as audits
    `);
    remaining = rows[0] ?? null;
  } catch (error) {
    cleanupProblems.push(`verification: ${error.message}`);
    console.error(`cleanup verification failed: ${error.message}`);
  }

  const clean = Boolean(remaining) && remaining.users === 0 && remaining.materials === 0 && remaining.audits === 0;
  check(
    "temporary material, accounts and audit rows removed",
    clean && cleanupProblems.length === 0,
    clean ? "0 fixtures left" : JSON.stringify({ remaining, cleanupProblems }),
  );
}

(async () => {
  try {
    for (const role of ["free", "paid", "teacher"]) {
      const email = `${prefix}-${role}@igcse-platform.local`;
      const userId = await signUp(email);
      accounts[role] = { email, userId };
      accountIds.push(userId);
    }
    check("three throwaway accounts created", accountIds.length === 3, accountIds.join(", "));

    const [topic] = await sql(`
      select t.id, t.subject_level_id, sl.subject_id, sl.level, s.name as subject_name
        from public.topics t
        join public.subject_levels sl on sl.id = t.subject_level_id
        join public.subjects s on s.id = sl.subject_id
       where t.subject_level_id is not null
       order by t.id
       limit 1
    `);
    const [object] = await sql(`
      select name
        from storage.objects
       where bucket_id = 'study-materials'
       order by name
       limit 1
    `);
    if (!topic) throw new Error("no topic with a subject level was found");
    if (!object) throw new Error("study-materials has no object to point the fixture at");
    objectPath = object.name;

    const [inserted] = await sql(`
      insert into public.study_materials (topic_id, title, file_url)
      values (
        ${quote(topic.id)},
        ${quote(`Probe material gate ${stamp}`)},
        ${quote(objectPath)}
      )
      returning id
    `);
    fixtureMaterialId = inserted?.id ?? null;
    if (!fixtureMaterialId) throw new Error("temporary study_materials row was not created");

    await sql(`
      insert into public.user_roles (user_id, role, is_approved)
      values (${quote(accounts.teacher.userId)}, 'teacher', true)
      on conflict do nothing
    `);
    await sql(`
      insert into public.teacher_subjects (user_id, subject_id)
      values (${quote(accounts.teacher.userId)}, ${quote(topic.subject_id)})
    `);
    await sql(`
      insert into public.subscriptions (user_id, plan_id, status, starts_at, ends_at)
      values (
        ${quote(accounts.paid.userId)},
        'monthly',
        'active',
        now(),
        now() + interval '1 day'
      )
    `);

    check("temporary material is file-backed and linked to a topic", Boolean(fixtureMaterialId), objectPath);
    check(
      "teacher grant covers the fixture topic",
      (
        await sql(`select public.teacher_covers_level(${quote(accounts.teacher.userId)}, ${quote(topic.subject_level_id)}) as ok`)
      )[0]?.ok === true,
      `${topic.subject_name} ${topic.level}`,
    );
    check(
      "free/paid fixtures have the expected plan states",
      (await sql(`select public.has_active_plan(${quote(accounts.free.userId)}) as free, public.has_active_plan(${quote(accounts.paid.userId)}) as paid`))[0]
        ?.free === false &&
        (await sql(`select public.has_active_plan(${quote(accounts.paid.userId)}) as paid`))[0]?.paid === true,
    );

    for (const role of ["free", "paid", "teacher"]) {
      accounts[role].token = await signIn(accounts[role].email);
    }
    check("all three accounts signed in", ["free", "paid", "teacher"].every((role) => Boolean(accounts[role].token)));

    const entitlement = (
      await sql(`
        select
          public.material_file_entitlement(${quote(accounts.free.userId)}, ${quote(objectPath)}) as free,
          public.material_file_entitlement(${quote(accounts.paid.userId)}, ${quote(objectPath)}) as paid,
          public.material_file_entitlement(${quote(accounts.teacher.userId)}, ${quote(objectPath)}) as teacher
      `)
    )[0];
    check("entitlement function refuses the free account", entitlement?.free === false);
    check("entitlement function allows the paid account", entitlement?.paid === true);
    check("entitlement function allows the subject teacher", entitlement?.teacher === true);

    const anonymousServe = await serveMaterial(objectPath, null);
    check("signed-out serve-material is refused", anonymousServe.status === 401, `HTTP ${anonymousServe.status}`);

    const freeServe = await serveMaterial(objectPath, accounts.free.token);
    check(
      "free serve-material is refused with plan_required",
      freeServe.status === 403 && freeServe.body?.code === "plan_required" && freeServe.body?.upgrade === true,
      `HTTP ${freeServe.status} ${freeServe.body?.code ?? ""}`,
    );

    const freeStorage = await signStorageUrl(objectPath, accounts.free.token);
    check(
      "free Storage signing is refused",
      freeStorage.status >= 400 && !freeStorage.signedURL,
      `HTTP ${freeStorage.status}`,
    );

    const paidServe = await serveMaterial(objectPath, accounts.paid.token);
    check(
      "paid serve-material streams the file",
      paidServe.status === 200 && paidServe.bytes > 0,
      `HTTP ${paidServe.status} ${paidServe.bytes} bytes`,
    );

    const paidStorage = await signStorageUrl(objectPath, accounts.paid.token);
    check(
      "paid Storage signing succeeds",
      paidStorage.status === 200 && Boolean(paidStorage.signedURL),
      `HTTP ${paidStorage.status}`,
    );
    if (paidStorage.signedURL) {
      const fetched = await fetchSignedUrl(paidStorage.signedURL);
      check(
        "paid signed URL returns the file",
        fetched.status === 200 && fetched.bytes > 0,
        `HTTP ${fetched.status} ${fetched.bytes} bytes`,
      );
    }

    const teacherServe = await serveMaterial(objectPath, accounts.teacher.token);
    check(
      "teacher serve-material streams the file",
      teacherServe.status === 200 && teacherServe.bytes > 0,
      `HTTP ${teacherServe.status} ${teacherServe.bytes} bytes`,
    );

    const teacherStorage = await signStorageUrl(objectPath, accounts.teacher.token);
    check(
      "teacher Storage signing succeeds",
      teacherStorage.status === 200 && Boolean(teacherStorage.signedURL),
      `HTTP ${teacherStorage.status}`,
    );
    if (teacherStorage.signedURL) {
      const fetched = await fetchSignedUrl(teacherStorage.signedURL);
      check(
        "teacher signed URL returns the file",
        fetched.status === 200 && fetched.bytes > 0,
        `HTTP ${fetched.status} ${fetched.bytes} bytes`,
      );
    }
  } catch (error) {
    fatal = error;
    console.error(`probe setup/run error: ${error.message}`);
  } finally {
    await cleanup();
  }

  if (fatal) check("probe completed without a setup error", false, fatal.message);

  const failed = results.filter((result) => !result.ok).length;
  console.log(`\n${failed ? "FAIL" : "PASS"}  ${results.length - failed}/${results.length} checks`);
  process.exitCode = failed ? 1 : 0;
})();
