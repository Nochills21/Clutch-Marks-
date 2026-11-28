#!/usr/bin/env node
/**
 * The bare-`<` shelf-note gate, made safe to run from `verify` on any checkout.
 *
 *   npm run check:note-angles                     # same as: --check
 *   npm run check:note-angles -- --allow-unavailable
 *   node scripts/check-note-angles.cjs --apply [--subject maths,physics]
 *
 * The gate itself lives in `.freebuff/escape-bare-angles-in-notes.cjs`, which is
 * untracked because it reads the live database through `.freebuff/get-keys.cjs`.
 * A tracked `package.json` cannot depend on a file that only exists on the
 * machine where the credentials do, so this wrapper is the dependency: it runs
 * the real gate when the file is there, and reports that it was skipped when it
 * is not. Skipping is honest rather than silent — the line prints in `verify`,
 * and the gate still runs on every machine that has the corpus (which is where a
 * bare `<` could actually be introduced).
 */
const { spawnSync } = require("child_process");
const fs = require("fs");
const path = require("path");

const gate = path.join(__dirname, "..", ".freebuff", "escape-bare-angles-in-notes.cjs");
const args = process.argv.slice(2);

if (!fs.existsSync(gate)) {
  console.log(
    "note-angles: skipped — .freebuff/escape-bare-angles-in-notes.cjs is not in this checkout " +
      "(it is untracked because it needs live database credentials).",
  );
  process.exit(0);
}

const hasMode = args.some((a) => ["--check", "--apply", "--self-test"].includes(a));
const runArgs = hasMode ? args : ["--check", ...args];
const result = spawnSync(process.execPath, [gate, ...runArgs], { stdio: "inherit" });
if (result.error) {
  console.error(`note-angles: FAILED to start the gate — ${result.error.message}`);
  process.exit(1);
}
process.exit(result.status == null ? 1 : result.status);
