#!/usr/bin/env bun
/**
 * Stage a folder of board PDFs into the site's hosted papers folder.
 *
 * Run with Bun (`"$BUN" scripts/stage-past-papers.ts …`), because the filename
 * matcher is the app's own TypeScript module — one parser for the admin bulk
 * attach and for this script, so the two can never disagree about which file is
 * paper 22 of 0580 in May/June 2024.
 *
 *   bun scripts/stage-past-papers.ts --dir <folder> [--apply] [--sql <file>]
 *
 * What it does:
 *   1. reads every .pdf in the folder (recursively) and matches it to archive
 *      rows with `matchPaperFiles` — ambiguous and unmatched files are listed
 *      and skipped, never guessed;
 *   2. with `--apply`, copies each matched file to `public/papers/` as
 *      `<row id>-<sha256 prefix>.pdf` after checking the bytes start `%PDF-`;
 *   3. writes `update` statements for `past_papers.hosted_paper_key` (dry run
 *      prints them and writes the SQL file; `--apply` also runs them).
 *
 * Content-hashed filenames are what let `/papers/(.*)` carry an immutable
 * one-year cache header: new bytes always get a new URL. Re-running is safe —
 * a row already pointing at the same key is skipped, and only the changed rows
 * are written.
 *
 * This is a hosting step, not a licensing one. The boards do not grant
 * permission to redistribute their papers; read `docs/past-papers-licensing.md`
 * before staging a folder you do not have the right to serve.
 */
import { createHash } from "node:crypto";
import { copyFileSync, existsSync, mkdirSync, readdirSync, readFileSync, statSync, writeFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { createRequire } from "node:module";
import { matchPaperFiles, type ArchivePaper } from "../frontend/src/lib/pastPaperFiles";

const require = createRequire(import.meta.url);
const { sql } = require("../.freebuff/lib/supabase.cjs") as {
  sql: (query: string) => Promise<unknown[]>;
};

type PastPaperRow = ArchivePaper & { hosted_paper_key: string | null };

const argv = process.argv.slice(2);
const flag = (name: string): string | null => {
  const index = argv.indexOf(name);
  return index === -1 ? null : (argv[index + 1] ?? null);
};

const dirArg = flag("--dir");
const apply = argv.includes("--apply");
const sqlPath = resolve(flag("--sql") ?? ".freebuff-tmp/hosted-past-papers.sql");

if (!dirArg) {
  console.error("usage: bun scripts/stage-past-papers.ts --dir <folder> [--apply] [--sql <file>]");
  process.exit(2);
}

const sourceDir = resolve(dirArg);
if (!existsSync(sourceDir) || !statSync(sourceDir).isDirectory()) {
  console.error(`not a folder: ${sourceDir}`);
  process.exit(2);
}

function pdfFiles(folder: string): string[] {
  const found: string[] = [];
  for (const entry of readdirSync(folder, { withFileTypes: true })) {
    const full = join(folder, entry.name);
    if (entry.isDirectory()) found.push(...pdfFiles(full));
    else if (entry.isFile() && entry.name.toLowerCase().endsWith(".pdf")) found.push(full);
  }
  return found.sort();
}

function sha256Prefix(file: string): string {
  return createHash("sha256").update(readFileSync(file)).digest("hex").slice(0, 12);
}

function isPdf(file: string): boolean {
  const handle = readFileSync(file).subarray(0, 5).toString("latin1");
  return handle === "%PDF-";
}

function quote(value: string): string {
  return `'${value.replace(/'/g, "''")}'`;
}

async function main() {
  const files = pdfFiles(sourceDir);
  if (files.length === 0) {
    console.error(`no .pdf files in ${sourceDir}`);
    process.exit(1);
  }

  const rows = (await sql(
    "select id, title, year, session, paper_number, hosted_paper_key from public.past_papers order by year desc nulls last, id",
  )) as PastPaperRow[];

  const byId = new Map(rows.map((row) => [row.id, row]));
  const matches = matchPaperFiles(files.map((file) => basename(file)), rows);

  const updates: { id: string; key: string }[] = [];
  const copied: string[] = [];
  const invalid: string[] = [];
  const ambiguous: string[] = [];
  const unmatched: string[] = [];

  const papersDir = resolve("public/papers");

  for (let index = 0; index < matches.length; index += 1) {
    const match = matches[index];
    const file = files[index];
    if (match.status === "ambiguous") {
      ambiguous.push(`${match.file.fileName} — ${match.reason}`);
      continue;
    }
    if (match.status === "unmatched" || !match.row) {
      unmatched.push(`${match.file.fileName} — ${match.reason}`);
      continue;
    }
    if (!file || !isPdf(file)) {
      invalid.push(`${match.file.fileName} — not a PDF (%PDF- header missing)`);
      continue;
    }

    const row = byId.get(match.row.id);
    if (!row) {
      unmatched.push(`${match.file.fileName} — row ${match.row.id} disappeared`);
      continue;
    }

    const key = `papers/${row.id}-${sha256Prefix(file)}.pdf`;
    if (row.hosted_paper_key === key) continue;

    updates.push({ id: row.id, key });
    if (apply) {
      mkdirSync(papersDir, { recursive: true });
      copyFileSync(file, join(papersDir, basename(key)));
      copied.push(basename(key));
    }
  }

  const statements = updates.map(
    ({ id, key }) => `update public.past_papers set hosted_paper_key = ${quote(key)} where id = ${quote(id)};`,
  );
  mkdirSync(resolve(sqlPath, ".."), { recursive: true });
  writeFileSync(
    sqlPath,
    [
      "-- Generated by scripts/stage-past-papers.ts.",
      "-- Apply with: node .freebuff/apply-sql-file.cjs " + sqlPath + " --apply",
      "",
      ...statements,
      "",
    ].join("\n"),
  );

  if (apply && updates.length > 0) {
    // One statement per 50 rows: the Management API throttles a long series of
    // small writes, and a single row-at-a-time loop over ~2,000 papers tripped it.
    for (let index = 0; index < updates.length; index += 50) {
      const values = updates
        .slice(index, index + 50)
        .map(({ id, key }) => `(${quote(id)}, ${quote(key)})`)
        .join(", ");
      await sql(
        `update public.past_papers p set hosted_paper_key = v.key from (values ${values}) as v(id, key) where p.id = v.id`,
      );
    }
  }

  console.log(`PDFs found:            ${files.length}`);
  console.log(`ready to stage:        ${updates.length}`);
  console.log(`already staged:        ${files.length - updates.length - ambiguous.length - unmatched.length - invalid.length}`);
  console.log(`ambiguous (skipped):   ${ambiguous.length}`);
  console.log(`unmatched (skipped):   ${unmatched.length}`);
  console.log(`not a PDF (skipped):   ${invalid.length}`);
  if (apply) console.log(`copied to public/papers: ${copied.length}`);
  console.log(`SQL:                   ${sqlPath}${apply ? " (applied)" : " (dry run)"}`);

  for (const line of [...ambiguous, ...unmatched, ...invalid].slice(0, 40)) console.log(`  - ${line}`);
  if (ambiguous.length + unmatched.length + invalid.length > 40) console.log("  …");

  if (!apply) {
    console.log("\nDry run: no file was copied and no row was written. Re-run with --apply.");
  } else if (updates.length > 0) {
    console.log("\nNext: npm run build, then redeploy so the new files ship in dist/papers/.");
  }
}

main().catch((error) => {
  console.error(error instanceof Error ? error.message : error);
  process.exit(1);
});
