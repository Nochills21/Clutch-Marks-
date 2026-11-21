// Guard: a student-facing read of `study_materials` that places a note by topic
// must exclude paper notes.
//
// Paper notes carry a `paper_id` and are filed against a topic only so the paper
// map can reach them; they are listed on their paper's page and nowhere else. The
// rule is enforced by hand in each query, and it was missed twice — the hub and
// library were fixed, then the dashboard and Progress counts were still counting
// them. Both times the hole was found by reading code, because a truncated search
// result looked complete.
//
// So this test does what the search could not: it reads every client query and the
// live schema snapshot, and fails on a topic-scoped material read with no
// `paper_id` predicate. Reads that are allowed to ignore the rule are listed below
// with a reason — an unreasoned allowance is how a guard like this rots.
import { execFileSync } from "child_process";
import { readFileSync } from "fs";
import path from "path";
import { describe, it, expect } from "vitest";

const root = process.cwd();

export interface Finding {
  file: string;
  line: number;
  chain: string;
}

/**
 * The admin console is the one surface that is *supposed* to see every row: it
 * lists, counts and edits paper notes beside topic notes, and `/admin/materials`
 * is the only place they can be managed. A file under an admin path is exempt.
 */
const isAdminFile = (file: string) =>
  /(^|\/)admin\//i.test(file) ||
  /(^|\/)Admin[A-Za-z]*\.(ts|tsx)$/.test(file) ||
  /(^|\/)components\/admin\//i.test(file) ||
  /(^|\/)ContentEditor\.tsx$/.test(file) ||
  /(^|\/)FileVersionHistory\.tsx$/.test(file);

interface Allowance {
  file: RegExp;
  /**
   * The whole query, whitespace-normalised, so the allowance stops applying the
   * moment a filter, order or extra column is added to it.
   */
  exact: RegExp;
  reason: string;
}

/**
 * Client reads permitted to ignore the rule. Each one either resolves an id to a
 * topic or measures work already done; none of them lists a shelf.
 */
const CLIENT_ALLOWANCES: Allowance[] = [
  {
    file: /^src\/pages\/ProgressPage\.tsx$/,
    exact: /^\.from\("study_materials"\)\s*\.select\("id, topic_id"\)[,;]?$/,
    reason:
      "Completion map: id -> topic for `material_progress` rows. A paper note is a note a student can finish, so dropping it here would erase study they did.",
  },
];

const isTopicScoped = (chain: string) => /topic_id|topicId|topics\.|subject_level_id/.test(chain);
const isPaperAware = (chain: string) => /paper_id/.test(chain);
const isById = (chain: string) => /\.eq\(\s*["'`]id["'`]/.test(chain);

/** One query per `.from("study_materials")`, with its chained method lines. */
export function scanClientSources(files: { file: string; text: string }[]): Finding[] {
  const findings: Finding[] = [];
  for (const { file, text } of files) {
    if (file.includes(".test.") || isAdminFile(file)) continue;
    const lines = text.split(/\r?\n/);
    for (let i = 0; i < lines.length; i += 1) {
      if (!/\.from\(\s*["'`]study_materials["'`]\s*\)/.test(lines[i])) continue;
      let chain = lines[i].slice(lines[i].indexOf(".from("));
      let j = i + 1;
      // A chain in this codebase puts one call per line and often explains a call
      // in a comment above it — three of the filtered queries looked unfiltered
      // until the comment between `.eq(...)` and `.is("paper_id", null)` was
      // skipped rather than treated as the end of the chain.
      while (j < lines.length) {
        const next = lines[j].trim();
        if (next === "") break;
        if (next.startsWith("//") || next.startsWith("/*") || next.startsWith("*")) {
          j += 1;
          continue;
        }
        if (!next.startsWith(".")) break;
        chain += `\n${lines[j]}`;
        j += 1;
      }
      if (!isTopicScoped(chain) || isPaperAware(chain) || isById(chain)) continue;
      const normalised = chain.replace(/\s+/g, " ").trim();
      if (CLIENT_ALLOWANCES.some((row) => row.file.test(file) && row.exact.test(normalised))) continue;
      findings.push({ file, line: i + 1, chain: chain.replace(/\s+/g, " ").slice(0, 160) });
    }
  }
  return findings;
}

interface SqlAllowance {
  name: RegExp;
  reason: string;
}

/**
 * SQL functions permitted to read materials by topic without the predicate.
 * `supabase/base.sql` is regenerated from the live database, so this list is the
 * current schema, not a history of migrations.
 */
const SQL_ALLOWANCES: SqlAllowance[] = [
  {
    name: /^public\.material_file_entitlement$/,
    reason:
      "Resolves a storage path to its subject level for the download gate; it returns a boolean, never a row a student reads as a note.",
  },
  {
    name: /^public\.note_is_free$/,
    reason:
      "Picks the level's free-preview note. No caller since the notes paywall replaced it (2026-11-11); left in the schema rather than given a filter nobody reads.",
  },
  {
    name: /^public\.search_note_ids$/,
    reason:
      "Returns ids whose bodies match a search term; Notes.tsx intersects them with the already-filtered shelf, so a paper note id can never be listed.",
  },
  {
    name: /^public\.content_integrity_findings$/,
    reason: "Admin report: it is meant to name every damaged row, paper notes included.",
  },
];

const looksLikeAdminFunction = (name: string) => /admin|integrity|stats/i.test(name);

/** SQL functions that aggregate or select materials by topic, without a guard. */
export function scanSqlFunctions(file: string, text: string): Finding[] {
  const findings: Finding[] = [];
  const pattern = /CREATE OR REPLACE FUNCTION\s+(public\.[a-z0-9_]+)\s*\([^)]*\)[\s\S]*?\$function\$;/gi;
  for (const match of text.matchAll(pattern)) {
    const signature = match[0];
    const name = match[1];
    if (!/study_materials/i.test(signature)) continue;
    if (!/topic_id|subject_level/i.test(signature)) continue;
    if (/paper_id is null/i.test(signature)) continue;
    if (/is_admin\(/i.test(signature)) continue;
    if (/\bm\.id\s*=\s*any\(|\bm\.id\s*=\s*_/i.test(signature)) continue;
    if (looksLikeAdminFunction(name)) continue;
    if (SQL_ALLOWANCES.some((row) => row.name.test(name))) continue;
    const at = text.slice(0, match.index ?? 0).split(/\r?\n/).length;
    findings.push({ file, line: at, chain: name });
  }
  return findings;
}

function trackedFiles(): string[] {
  return execFileSync("git", ["ls-files", "-z"], { cwd: root, maxBuffer: 64 * 1024 * 1024 })
    .toString("utf8")
    .split("\0")
    .filter(Boolean);
}

function clientFiles() {
  return trackedFiles()
    .filter((file) => /^(src|frontend\/src)\/.*\.(ts|tsx)$/.test(file))
    .map((file) => ({ file, text: readFileSync(path.join(root, file), "utf8") }));
}

describe("paper notes stay out of topic surfaces", () => {
  it("no student-facing query lists or counts materials by topic without paper_id", () => {
    const findings = scanClientSources(clientFiles());
    expect(
      findings.map((f) => `${f.file}:${f.line}  ${f.chain}`),
      "add `.is(\"paper_id\", null)` (or a reasoned allowance in this test)",
    ).toEqual([]);
  });

  it("every SQL function that reads materials by topic excludes paper notes", () => {
    const text = readFileSync(path.join(root, "supabase/base.sql"), "utf8");
    const findings = scanSqlFunctions("supabase/base.sql", text);
    expect(findings.map((f) => `${f.file}:${f.line}  ${f.chain}`)).toEqual([]);
  });

  // The checks below are the reason the two above can be trusted: a scanner that
  // only ever prints an empty list is indistinguishable from one that examines
  // nothing.
  it("flags a topic query with no predicate", () => {
    const text = [
      "const { data } = await supabase",
      '  .from("study_materials")',
      '  .select("id, title, topic_id")',
      '  .eq("topic_id", topicId);',
    ].join("\n");
    const findings = scanClientSources([{ file: "src/pages/Bad.tsx", text }]);
    expect(findings).toHaveLength(1);
    expect(findings[0].line).toBe(2);
  });

  it("accepts the same query with `.is(\"paper_id\", null)`", () => {
    const text = [
      "const { data } = await supabase",
      '  .from("study_materials")',
      '  .select("id, title, topic_id")',
      '  .eq("topic_id", topicId)',
      '  .is("paper_id", null);',
    ].join("\n");
    expect(scanClientSources([{ file: "src/pages/Good.tsx", text }])).toEqual([]);
  });

  it("accepts a by-id read and a paper-page read", () => {
    const byId = [
      'supabase.from("study_materials")',
      '  .select("id, title, topics(id, name, subject_levels(id))")',
      '  .eq("id", materialId)',
      "  .maybeSingle();",
    ].join("\n");
    const paperPage = [
      'supabase.from("study_materials")',
      '  .select("id, title")',
      '  .eq("paper_id", row.id);',
    ].join("\n");
    expect(
      scanClientSources([
        { file: "src/pages/NoteView.tsx", text: byId },
        { file: "src/pages/SpecPaper.tsx", text: paperPage },
      ]),
    ).toEqual([]);
  });

  it("still flags a new unfiltered query inside an allowlisted file", () => {
    const text = [
      'await supabase.from("study_materials").select("id, topic_id").order("id");',
      'await supabase.from("study_materials").select("id, title").eq("topic_id", id);',
    ].join("\n");
    const findings = scanClientSources([{ file: "src/pages/ProgressPage.tsx", text }]);
    expect(findings).toHaveLength(2);
  });

  it("flags an unfiltered SQL count and accepts a guarded one", () => {
    const bad = `CREATE OR REPLACE FUNCTION public.count_notes()
 RETURNS bigint LANGUAGE sql AS $function$
  SELECT count(*) FROM public.study_materials m
   JOIN public.topics t ON t.id = m.topic_id
  GROUP BY t.subject_level_id;
$function$;`;
    expect(scanSqlFunctions("x.sql", bad)).toHaveLength(1);
    const good = bad.replace("GROUP BY", "WHERE m.paper_id IS NULL GROUP BY");
    expect(scanSqlFunctions("x.sql", good)).toEqual([]);
    const adminGuarded = bad.replace("GROUP BY", "WHERE (m.paper_id IS NULL OR public.is_admin(auth.uid())) GROUP BY");
    expect(scanSqlFunctions("x.sql", adminGuarded)).toEqual([]);
  });
});
