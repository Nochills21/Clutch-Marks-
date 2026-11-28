#!/usr/bin/env node
/**
 * Regenerate frontend/src/lib/topicManifest.generated.ts from the live database.
 *
 * Why this exists: the prerender plugin (plugins/prerender-seo.ts) has to write
 * one static HTML file per topic page and list those URLs in sitemap.xml. A
 * Vercel build cannot be trusted to reach Supabase — a timeout, a rotated key or
 * an offline laptop would silently publish a sitemap missing 300 URLs — so the
 * build reads a committed, deterministic manifest instead of querying the DB.
 *
 * The manifest also carries the page's *content*: the topic description, its
 * syllabus statement titles and how many materials, lessons, papers and
 * questions it holds. Those are what let the prerendered document be a real page
 * rather than an empty `<div id="root">` with a title on it — measured
 * 2026-11-10, all 855 study pages shipped 0 characters of body text, so Google
 * had to render JavaScript and then found the content behind the sign-in wall.
 *
 * Run this after adding/renaming topics (or after a content import):
 *
 *   node scripts/generate-topic-manifest.cjs
 *
 * Then commit the regenerated file. The Management API token is read from
 * .freebuff/get-keys.cjs (gitignored) or the SUPABASE_ACCESS_TOKEN env var.
 */
const fs = require("fs");
const https = require("https");
const path = require("path");

const REF = "zzliiazovezhxbmfeqco";
const OUT = path.join(__dirname, "..", "frontend", "src", "lib", "topicManifest.generated.ts");

const SQL = `
select json_agg(x order by x.subject_name, x.level, x.sort_order)::text as manifest
from (
  select s.slug as subject_slug, s.name as subject_name, sl.level as level,
         t.slug as topic_slug, t.name as topic_name, t.sort_order,
         left(coalesce(t.description, ''), 600) as description,
         to_char(t.updated_at, 'YYYY-MM-DD') as updated,
         coalesce((
           select json_agg(st.title order by st.sort_order, st.code)
           from syllabus_statements st
           where st.topic_id = t.id and coalesce(st.title, '') <> ''
         ), '[]'::json) as statements,
         (select count(*)::int from study_materials m where m.topic_id = t.id) as materials,
         (select count(*)::int from lessons l where l.topic_id = t.id) as lessons,
         (select count(*)::int from past_papers p where p.topic_id = t.id and p.quarantined_at is null) as papers,
         (select count(*)::int from questions q join quizzes z on z.id = q.quiz_id where z.topic_id = t.id) as questions
  from topics t
  join subject_levels sl on sl.id = t.subject_level_id
  join subjects s on s.id = sl.subject_id
  -- An inactive subject or level is content nobody may reach yet (the OxfordAQA
  -- rows are seeded hidden on purpose). Without this filter, regenerating the
  -- manifest published a hidden qualification's topic pages and sitemap URLs.
  where coalesce(t.slug, '') <> '' and coalesce(s.slug, '') <> ''
    and s.is_active and sl.is_active
) x;
`;

function readToken() {
  if (process.env.SUPABASE_ACCESS_TOKEN) return process.env.SUPABASE_ACCESS_TOKEN;
  const keys = path.join(__dirname, "..", ".freebuff", "get-keys.cjs");
  try {
    return (fs.readFileSync(keys, "utf8").match(/sbp_[a-f0-9]+/) || [])[0];
  } catch {
    return undefined;
  }
}

function query(sql, token) {
  const body = JSON.stringify({ query: sql });
  return new Promise((resolve, reject) => {
    const req = https.request(
      {
        hostname: "api.supabase.com",
        path: `/v1/projects/${REF}/database/query`,
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
          "Content-Type": "application/json",
          "Content-Length": Buffer.byteLength(body),
        },
      },
      (res) => {
        let data = "";
        res.on("data", (c) => (data += c));
        res.on("end", () => {
          const clean = data.replace(/[\u0000-\u001f]/g, " ");
          if (res.statusCode !== 200 && res.statusCode !== 201) {
            reject(new Error(`HTTP ${res.statusCode}: ${clean.slice(0, 500)}`));
            return;
          }
          try {
            resolve(JSON.parse(clean));
          } catch {
            reject(new Error(`Unparseable response: ${clean.slice(0, 500)}`));
          }
        });
      },
    );
    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

/** Collapse whitespace and drop a trailing fragment, so a description reads as one sentence. */
function tidyDescription(value) {
  const text = String(value ?? "").replace(/\s+/g, " ").trim();
  if (!text) return "";
  if (text.length <= 320) return text;
  const cut = text.slice(0, 320);
  const stop = Math.max(cut.lastIndexOf(". "), cut.lastIndexOf("; "));
  return stop > 120 ? cut.slice(0, stop + 1) : `${cut.replace(/[,;:\s]+\S*$/, "")}…`;
}

function serialise(rows) {
  const entries = rows
    .map((r) => ({
      subjectSlug: r.subject_slug,
      subjectName: r.subject_name,
      level: r.level,
      topicSlug: r.topic_slug,
      topicName: r.topic_name,
      description: tidyDescription(r.description),
      statements: (Array.isArray(r.statements) ? r.statements : []).map((t) => String(t).replace(/\s+/g, " ").trim()).filter(Boolean),
      updated: r.updated,
      materials: Number(r.materials) || 0,
      lessons: Number(r.lessons) || 0,
      papers: Number(r.papers) || 0,
      questions: Number(r.questions) || 0,
    }))
    .sort((a, b) => a.subjectSlug.localeCompare(b.subjectSlug) || a.level.localeCompare(b.level) || a.topicSlug.localeCompare(b.topicSlug));

  const seen = new Set();
  for (const e of entries) {
    const key = `${e.subjectSlug}/${e.level.toLowerCase()}/${e.topicSlug}`;
    if (seen.has(key)) throw new Error(`duplicate topic path key: ${key}`);
    seen.add(key);
  }

  const lines = entries.map(
    (e) =>
      `  { subjectSlug: ${JSON.stringify(e.subjectSlug)}, subjectName: ${JSON.stringify(e.subjectName)}, ` +
      `level: ${JSON.stringify(e.level)}, topicSlug: ${JSON.stringify(e.topicSlug)}, ` +
      `topicName: ${JSON.stringify(e.topicName)}, description: ${JSON.stringify(e.description)}, ` +
      `statements: ${JSON.stringify(e.statements)}, updated: ${JSON.stringify(e.updated)}, ` +
      `materials: ${e.materials}, lessons: ${e.lessons}, papers: ${e.papers}, questions: ${e.questions} },`,
  );

  const withStatements = entries.filter((e) => e.statements.length > 0).length;
  const withDescription = entries.filter((e) => e.description.length > 0).length;

  return `// GENERATED FILE — do not hand-edit.
//
// Every topic that has a public page, as the live database had it when this was
// last generated. The build prerenders one static HTML file per topic page and
// lists them in sitemap.xml, and it reads this file rather than querying
// Supabase, so a build can never publish a sitemap that is silently missing
// topics because the network was down.
//
// It carries the page's content too — description, syllabus statement titles and
// resource counts — because a prerendered study page needs real text: measured
// 2026-11-10, all 855 study pages shipped an empty \`<div id="root">\` and 0
// characters of body text.
//
// Regenerate after adding, renaming or removing topics:
//   node scripts/generate-topic-manifest.cjs
//
// Generated: ${new Date().toISOString().slice(0, 10)} · ${entries.length} topics · ${withStatements} with statements · ${withDescription} with a description
export interface TopicManifestEntry {
  subjectSlug: string;
  subjectName: string;
  /** Level code as stored in subject_levels: "OL" | "AS" | "A2". */
  level: string;
  topicSlug: string;
  topicName: string;
  /** The topic's own introduction from the database; "" when the row has none. */
  description: string;
  /** Syllabus statement titles, in syllabus order — the page's unique prose. */
  statements: string[];
  /** topics.updated_at as YYYY-MM-DD, used as the page's sitemap lastmod. */
  updated: string;
  materials: number;
  lessons: number;
  papers: number;
  questions: number;
}

export const TOPIC_MANIFEST: TopicManifestEntry[] = [
${lines.join("\n")}
];
`;
}

(async () => {
  const token = readToken();
  if (!token) {
    console.error("No Management API token: set SUPABASE_ACCESS_TOKEN or keep .freebuff/get-keys.cjs");
    process.exit(1);
  }
  const rows = await query(SQL, token);
  const raw = rows[0]?.manifest;
  if (!raw) throw new Error("query returned no manifest");
  const entries = typeof raw === "string" ? JSON.parse(raw) : raw;
  if (!Array.isArray(entries) || entries.length === 0) throw new Error("manifest is empty — refusing to write");

  const file = serialise(entries);
  fs.writeFileSync(OUT, file);
  const chars = entries.reduce((n, e) => n + e.description.length + e.statements.join(" ").length, 0);
  console.log(
    `wrote ${entries.length} topics to ${path.relative(path.join(__dirname, ".."), OUT)} ` +
      `(${entries.filter((e) => e.statements.length).length} with statements, ${chars} chars of unique copy)`,
  );
})().catch((err) => {
  console.error("FAILED:", err.message);
  process.exit(1);
});
