#!/usr/bin/env node
// Project-ref guard: every tracked copy of the project ref must agree.
//
// The ref is written down in four places, and nothing reads more than one of
// them at a time:
//
//   supabase/config.toml         what `supabase` CLI commands from the repo root target
//   backend/supabase/config.toml the same for the backend/ tree (it once held a
//                                different, wrong ref)
//   .env                         what the dev server and most scripts use
//   .env.production              what `build:single` / the production pair bakes in
//
// A drift between any two is silent: the app keeps working against one project
// while a CLI command, a deploy or the single-file build is aimed at another.
// This check resolves the ref from every copy and fails if they disagree.
//
// The ref is not a secret — it is in the tracked config files, .env.example and
// supabase/base.sql. Only VITE_SUPABASE_PROJECT_ID and VITE_SUPABASE_URL are read
// out of the env files, and no value from them is printed.
//
// Exit codes: 0 agree, 1 disagree or malformed, 2 could not determine (no ref
// anywhere, or no config file to compare against). 2 is never a pass.
const fs = require("fs");
const path = require("path");

const ROOT = path.join(__dirname, "..");
const DEFAULT_CONFIGS = [
  path.join(ROOT, "supabase", "config.toml"),
  path.join(ROOT, "backend", "supabase", "config.toml"),
];
const DEFAULT_ENVS = [path.join(ROOT, ".env"), path.join(ROOT, ".env.production")];
const REF_RE = /^[a-z0-9]{20}$/;

const HELP = `usage: node scripts/check-project-ref.cjs [options]

  (no options)   compare both config.toml files with .env and .env.production
  --config FILE  config.toml to check (repeatable; replaces the default pair)
  --env FILE     env file to read (repeatable; replaces the default pair)
  --ref REF      expected ref instead of the env files; configs are still checked
  --self-test    prove every branch fires, then exit
  --json         machine-readable summary on stdout
`;

function parseArgs(argv) {
  const opts = { configs: [], envs: [], ref: null, selfTest: false, json: false, help: false };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--self-test") opts.selfTest = true;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--help" || arg === "-h") opts.help = true;
    else if (arg === "--config") opts.configs.push(path.resolve(argv[(i += 1)]));
    else if (arg === "--env") opts.envs.push(path.resolve(argv[(i += 1)]));
    else if (arg === "--ref") opts.ref = argv[(i += 1)];
    else throw new Error(`unknown option ${arg}`);
  }
  return opts;
}

/** KEY=value pairs, ignoring comments, `export` and surrounding quotes. */
function readEnv(text) {
  const map = new Map();
  for (const line of text.split(/\r?\n/)) {
    const match = /^\s*(?:export\s+)?([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*)$/.exec(line);
    if (!match) continue;
    let value = match[2].trim();
    if (value.startsWith("#")) continue;
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    } else {
      value = value.replace(/\s+#.*$/, "").trim();
    }
    map.set(match[1], value);
  }
  return map;
}

/** The ref inside https://<ref>.supabase.co — .env.production carries only this. */
function refFromUrl(value) {
  if (!value) return null;
  const withScheme = /^[a-z]+:\/\//i.test(value) ? value : `https://${value}`;
  let host;
  try {
    host = new URL(withScheme).hostname;
  } catch {
    return null;
  }
  const match = /^([a-z0-9]{20})\.supabase\.(co|in)$/.exec(host);
  return match ? match[1] : null;
}

/** The top-level project_id, skipping anything inside a [section]. */
function configProjectId(text, label) {
  const findings = [];
  const values = [];
  let inSection = false;
  for (const line of text.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    if (trimmed.startsWith("[")) {
      inSection = true;
      continue;
    }
    if (inSection) continue;
    const match = /^project_id\s*=\s*(.*)$/.exec(trimmed);
    if (!match) continue;
    const raw = match[1].trim().replace(/\s+#.*$/, "");
    const quoted = /^"([^"]*)"$|^'([^']*)'$/.exec(raw);
    if (!quoted) {
      findings.push(`${label}: project_id must be a quoted string, found ${raw.slice(0, 40) || "(empty)"}`);
      continue;
    }
    values.push(quoted[1] === undefined ? quoted[2] : quoted[1]);
  }
  if (!values.length && !findings.length) findings.push(`${label}: no top-level project_id`);
  const distinct = [...new Set(values)];
  if (distinct.length > 1) {
    findings.push(`${label}: project_id is set ${values.length} times with different values (${distinct.join(", ")})`);
  }
  return { id: values.length ? values[0] : null, findings };
}

/**
 * Pure decision function so --self-test can drive every branch without I/O.
 *
 * `configs` and `envSources` are the files that exist, in display order. The
 * first ref found (a --ref, then an env file, then the process environment)
 * becomes the expected one; every other copy, and every config's project_id,
 * must match it.
 */
function evaluate({ configs = [], envSources = [], envVars = {}, cliRef = null }) {
  const findings = [];

  const parsedConfigs = configs.map((config) => {
    const parsed = configProjectId(config.text || "", config.label);
    return { label: config.label, id: parsed.id, findings: parsed.findings };
  });
  for (const config of parsedConfigs) findings.push(...config.findings);

  const copies = [];
  if (cliRef) copies.push({ label: "--ref", ref: String(cliRef).trim() });

  if (!cliRef) {
    for (const source of envSources) {
      const map = readEnv(source.text || "");
      const id = map.get("VITE_SUPABASE_PROJECT_ID");
      const urlRef = refFromUrl(map.get("VITE_SUPABASE_URL"));
      if (id && urlRef && id !== urlRef) {
        findings.push(`${source.label}: VITE_SUPABASE_PROJECT_ID is ${id} but VITE_SUPABASE_URL names ${urlRef}`);
      }
      if (id) copies.push({ label: `${source.label}:VITE_SUPABASE_PROJECT_ID`, ref: id.trim() });
      else if (urlRef) copies.push({ label: `${source.label}:VITE_SUPABASE_URL`, ref: urlRef });
    }

    const envId = envVars.VITE_SUPABASE_PROJECT_ID;
    const envUrlRef = refFromUrl(envVars.VITE_SUPABASE_URL);
    if (envId && envUrlRef && envId !== envUrlRef) {
      findings.push(`environment: VITE_SUPABASE_PROJECT_ID is ${envId} but VITE_SUPABASE_URL names ${envUrlRef}`);
    }
    if (envId) copies.push({ label: "environment:VITE_SUPABASE_PROJECT_ID", ref: envId.trim() });
    else if (envVars.SUPABASE_PROJECT_REF) {
      copies.push({ label: "environment:SUPABASE_PROJECT_REF", ref: envVars.SUPABASE_PROJECT_REF.trim() });
    } else if (envUrlRef) {
      copies.push({ label: "environment:VITE_SUPABASE_URL", ref: envUrlRef });
    }
  }

  for (const copy of copies) {
    if (!REF_RE.test(copy.ref)) findings.push(`${copy.label}: "${copy.ref}" is not a 20-character project ref`);
  }
  for (const config of parsedConfigs) {
    if (config.id && !REF_RE.test(config.id)) {
      findings.push(`${config.label}: project_id "${config.id}" is not a 20-character project ref`);
    }
  }

  if (!parsedConfigs.length) {
    return {
      status: 2,
      findings,
      configs: parsedConfigs,
      copies,
      ref: copies.length ? copies[0].ref : null,
      detail: "no config file was found to compare against",
    };
  }
  if (!copies.length) {
    return {
      status: 2,
      findings,
      configs: parsedConfigs,
      copies,
      ref: null,
      detail: `no ref found in ${envSources.map((s) => s.label).join(", ") || "any env file"} or the environment`,
    };
  }

  const expected = copies[0];
  for (const copy of copies.slice(1)) {
    if (copy.ref !== expected.ref) {
      findings.push(`${copy.label} is ${copy.ref} but ${expected.label} is ${expected.ref}`);
    }
  }
  for (const config of parsedConfigs) {
    if (config.id && config.id !== expected.ref) {
      findings.push(`${config.label} project_id is ${config.id} but ${expected.label} is ${expected.ref}`);
    }
  }

  return { status: findings.length ? 1 : 0, findings, configs: parsedConfigs, copies, ref: expected.ref, detail: null };
}

function selfTest() {
  const A = "aaaabbbbccccddddeeee";
  const B = "fffggghhhiiijjjkkkll";
  const cfg = (ref) => `project_id = "${ref}"\n`;
  const env = (ref) => `VITE_SUPABASE_PROJECT_ID="${ref}"\n`;
  const cases = [];
  const check = (label, expected, input) => {
    const result = evaluate(input);
    cases.push({ label, expected, actual: result.status, findings: result.findings });
  };

  check("two configs and two env files agree", 0, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }, { label: "backend/supabase/config.toml", text: cfg(A) }],
    envSources: [{ label: ".env", text: env(A) }, { label: ".env.production", text: `VITE_SUPABASE_URL="https://${A}.supabase.co"\n` }],
  });
  check("backend config disagrees", 1, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }, { label: "backend/supabase/config.toml", text: cfg(B) }],
    envSources: [{ label: ".env", text: env(A) }],
  });
  check(".env.production disagrees", 1, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }],
    envSources: [
      { label: ".env", text: env(A) },
      { label: ".env.production", text: `VITE_SUPABASE_URL="https://${B}.supabase.co"\n` },
    ],
  });
  check("ref derived from VITE_SUPABASE_URL only", 0, {
    configs: [{ label: "supabase/config.toml", text: cfg(B) }],
    envSources: [{ label: ".env.production", text: `VITE_SUPABASE_URL="https://${B}.supabase.co"\n` }],
  });
  check("no ref anywhere is undetermined, not clean", 2, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }],
    envSources: [{ label: ".env", text: `VITE_SUPABASE_PUBLISHABLE_KEY="sb_publishable_notaref"\n` }],
  });
  check("no config file is undetermined, not clean", 2, {
    configs: [],
    envSources: [{ label: ".env", text: env(A) }],
  });
  check("unquoted project_id", 1, {
    configs: [{ label: "supabase/config.toml", text: `project_id = ${A}\n` }],
    envSources: [{ label: ".env", text: env(A) }],
  });
  check("config with no project_id", 1, {
    configs: [{ label: "backend/supabase/config.toml", text: "# nothing here\n[db]\nport = 5432\n" }],
    envSources: [{ label: ".env", text: env(A) }],
  });
  check("env file disagreeing with itself", 1, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }],
    envSources: [{ label: ".env", text: `${env(A)}VITE_SUPABASE_URL="https://${B}.supabase.co"\n` }],
  });
  check("whitespace, quotes, comments and sections", 0, {
    configs: [
      { label: "supabase/config.toml", text: `# comment\nproject_id   =   '${A}'   # inline\n[db]\nproject_id = "${B}"\n` },
    ],
    envSources: [{ label: ".env", text: `  export VITE_SUPABASE_PROJECT_ID = "${A}"  \n` }],
  });
  check("process env disagreeing with the tracked copies", 1, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }],
    envSources: [{ label: ".env", text: env(A) }],
    envVars: { VITE_SUPABASE_PROJECT_ID: B },
  });
  check("--ref overrides the env files, configs still checked", 0, {
    configs: [{ label: "supabase/config.toml", text: cfg(A) }, { label: "backend/supabase/config.toml", text: cfg(A) }],
    envSources: [{ label: ".env", text: env(B) }],
    cliRef: A,
  });

  let failed = 0;
  for (const item of cases) {
    const pass = item.actual === item.expected;
    if (!pass) failed += 1;
    console.log(`${pass ? "PASS" : "FAIL"}  ${item.label} — status ${item.actual} (expected ${item.expected})`);
    if (!pass) for (const finding of item.findings) console.log(`        ${finding}`);
  }
  console.log(
    failed === 0
      ? `self-test: all ${cases.length} cases behaved as expected`
      : `self-test: ${failed} of ${cases.length} cases did not behave as expected`,
  );
  return failed === 0 ? 0 : 1;
}

function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    process.stdout.write(HELP);
    return 0;
  }
  if (opts.selfTest) return selfTest();

  // Forward slashes on every platform, so log lines and gate EXPECT strings
  // read the same on Windows and on a runner.
  const posix = (value) => value.split(path.sep).join("/");
  const configPaths = opts.configs.length ? opts.configs : DEFAULT_CONFIGS;
  const envPaths = opts.envs.length ? opts.envs : DEFAULT_ENVS;

  const configs = [];
  const envSources = [];
  const notes = [];
  for (const file of configPaths) {
    const label = posix(path.relative(ROOT, file) || file);
    if (!fs.existsSync(file)) {
      notes.push(`${label} is not present, skipped`);
      continue;
    }
    configs.push({ label, text: fs.readFileSync(file, "utf8") });
  }
  for (const file of envPaths) {
    const label = posix(path.relative(ROOT, file) || file);
    if (!fs.existsSync(file)) {
      notes.push(`${label} is not present, skipped`);
      continue;
    }
    envSources.push({ label, text: fs.readFileSync(file, "utf8") });
  }

  const result = evaluate({ configs, envSources, envVars: process.env, cliRef: opts.ref });

  // Under --json, stdout carries the JSON and nothing else.
  const say = opts.json ? (line) => console.error(line) : (line) => console.log(line);
  for (const note of notes) say(`NOTE  ${note}`);

  const display = [
    ...result.configs.map((config) => ({ label: config.label, ref: config.id ?? "(none)" })),
    ...result.copies,
  ];
  if (display.length) {
    say(`project ref sources (${display.length}): ${display.map((item) => `${item.label} = ${item.ref}`).join("; ")}`);
  }
  for (const finding of result.findings) say(`FAIL  ${finding}`);

  if (result.status === 2) {
    console.error(
      `\ncannot determine the project ref: ${result.detail}.\n` +
        "Pass --ref, or check that a config file and an env file exist, to compare one explicitly.",
    );
    return 2;
  }

  if (opts.json) {
    console.log(
      JSON.stringify(
        {
          status: result.status,
          ref: result.ref,
          sources: display,
          findings: result.findings,
          notes,
        },
        null,
        2,
      ),
    );
    return result.status;
  }

  if (result.status === 1) {
    console.log(`\nproject ref: ${result.findings.length} finding(s)`);
    return 1;
  }
  console.log(`\nproject ref: every copy agrees (${result.ref})`);
  return 0;
}

// main() is synchronous (no network call), so it must not be chained with
// .then — doing that threw before any exit code could be returned, which read
// as failure even for a clean comparison.
try {
  process.exit(main());
} catch (error) {
  console.error(`check-project-ref: ${error.message}`);
  process.exit(2);
}
