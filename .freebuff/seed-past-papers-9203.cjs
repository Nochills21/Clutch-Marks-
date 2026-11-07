#!/usr/bin/env node
/**
 * The documented entry point for the 9203 Physics paper archive.
 *
 * The implementation is `seed-past-papers-oxfordaqa.cjs`, which serves 9201,
 * 9202 and 9203 from one table so the three sciences cannot drift apart (same
 * series, same paper numbering, same idempotency rule, same round-robin topic
 * filing). This file exists so the command in the docs and in AGENTS.md keeps
 * working unchanged.
 *
 *   node .freebuff/seed-past-papers-9203.cjs            # dry run
 *   node .freebuff/seed-past-papers-9203.cjs --apply    # write and apply
 */
const path = require("node:path");
const { spawnSync } = require("node:child_process");

const result = spawnSync(
  process.execPath,
  [path.join(__dirname, "seed-past-papers-oxfordaqa.cjs"), "9203", ...process.argv.slice(2)],
  { stdio: "inherit" },
);
process.exit(result.status ?? 1);
