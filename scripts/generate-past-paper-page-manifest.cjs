#!/usr/bin/env node
/**
 * Regenerate frontend/src/lib/paperManifest.generated.ts from the live database.
 *
 * The archive has a page per paper, and the build has to write one HTML file and
 * one sitemap URL for every one of them. A Vercel build cannot query Supabase to
 * discover them: a timeout would silently publish a sitemap missing hundreds of
 * papers. The committed manifest is the build's input, exactly like
 * topicManifest.generated.ts.
 *
 * Only discovery fields are exported. The board's stored file paths
 * (`paper_url`, `mark_scheme_url`) are deliberately absent: they are not granted
 * to a browser role and must never reach a prerendered page.
 *
 * Run after adding or renaming papers:
 *
 *   node scripts/generate-past-paper-page-manifest.cjs
 *
 * The Management API token is read from .freebuff/get-keys.cjs (gitignored) or
 * the SUPABASE_ACCESS_TOKEN env var.
 */
const fs = require("fs");
const https = require("https");
const path = require("path");

const REF = "zzliiazovezhxbmfeqco";
const OUT = path.join(__dirname, "..", "frontend", "src", "lib", "pastPaperPageManifest.generated.ts");

const SQL = `
select json_agg(x order by x.year desc nulls last, x.title, x.id)::text as manifest
from (
  select p.id,
         p.title,
         p.year,
         p.session,
         p.paper_number,
         coalesce(p.subject_slug, s.slug) as subject_slug,
         coalesce(p.level::text, sl.level::text) as level,
         p.source_url,
         p.drive_file_id,
         p.hosted_paper_key,
         p.official_paper_url,
         to_char(p.updated_at, 'YYYY-MM-DD') as updated,
         t.name as topic_name,
         t.slug as topic_slug,
         s.name as subject_name
  from past_papers p
  left join topics t on t.id = p.topic_id
  left join subject_levels sl on sl.id = t.subject_level_id
  left join subjects s on s.id = sl.subject_id
  where coalesce(p.title, '') <> ''
    -- A quarantined row is hidden from every archive read, so it gets no page.
    and p.quarantined_at is null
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
        res.on("data", (chunk) => (data += chunk));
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

const tidy = (value) => String(value ?? "").replace(/\s+/g, " ").trim();

function serialise(rows) {
  if (!Array.isArray(rows) || rows.length === 0) {
    throw new Error("the database returned no papers — refusing to write an empty manifest");
  }

  const entries = rows
    .map((row) => ({
      id: String(row.id),
      title: tidy(row.title),
      year: Number(row.year),
      session: row.session ? tidy(row.session) : null,
      paperNumber: row.paper_number ? tidy(row.paper_number) : null,
      subjectSlug: row.subject_slug ? tidy(row.subject_slug).toLowerCase() : null,
      subjectName: row.subject_name ? tidy(row.subject_name) : null,
      level: row.level ? tidy(row.level).toUpperCase() : null,
      topicName: row.topic_name ? tidy(row.topic_name) : null,
      topicSlug: row.topic_slug ? tidy(row.topic_slug).toLowerCase() : null,
      sourceUrl: row.source_url ? String(row.source_url).trim() : null,
      driveFileId: row.drive_file_id ? String(row.drive_file_id).trim() : null,
      hostedPaperKey: row.hosted_paper_key ? String(row.hosted_paper_key).trim() : null,
      officialPaperUrl: row.official_paper_url ? String(row.official_paper_url).trim() : null,
      updated: row.updated ?? new Date().toISOString().slice(0, 10),
    }))
    .filter((row) => row.id && row.title)
    .sort(
      (a, b) =>
        b.year - a.year ||
        a.title.localeCompare(b.title) ||
        a.id.localeCompare(b.id),
    );

  const seenIds = new Set();
  for (const entry of entries) {
    if (seenIds.has(entry.id)) throw new Error(`duplicate paper id: ${entry.id}`);
    seenIds.add(entry.id);
  }

  const lines = entries.map(
    (entry) =>
      `  { id: ${JSON.stringify(entry.id)}, title: ${JSON.stringify(entry.title)}, ` +
      `year: ${entry.year}, session: ${JSON.stringify(entry.session)}, ` +
      `paperNumber: ${JSON.stringify(entry.paperNumber)}, ` +
      `subjectSlug: ${JSON.stringify(entry.subjectSlug)}, ` +
      `subjectName: ${JSON.stringify(entry.subjectName)}, ` +
      `level: ${JSON.stringify(entry.level)}, ` +
      `topicName: ${JSON.stringify(entry.topicName)}, ` +
      `topicSlug: ${JSON.stringify(entry.topicSlug)}, ` +
      `sourceUrl: ${JSON.stringify(entry.sourceUrl)}, ` +
      `driveFileId: ${JSON.stringify(entry.driveFileId)}, ` +
      `hostedPaperKey: ${JSON.stringify(entry.hostedPaperKey)}, ` +
      `officialPaperUrl: ${JSON.stringify(entry.officialPaperUrl)}, ` +
      `updated: ${JSON.stringify(entry.updated)} },`,
  );

  return `// GENERATED FILE — do not hand-edit.
//
// Every past paper with its own public page, as the live database had it when
// this was last generated. The build prerenders one static HTML file and one
// sitemap URL per entry, and reads this file rather than querying Supabase, so a
// build cannot publish a sitemap that is silently missing papers because the
// network was down.
//
// Run \`node scripts/generate-past-paper-page-manifest.cjs\` after adding or renaming papers.
// The stored board file paths (paper_url, mark_scheme_url) are deliberately not
// in this file: they are private. officialPaperUrl is the board's own public
// file for the paper (null when the board publishes no per-paper URL), and a
// page links it when it is present.

export interface PastPaperPageManifestEntry {
  id: string;
  title: string;
  year: number;
  session: string | null;
  paperNumber: string | null;
  subjectSlug: string | null;
  subjectName: string | null;
  level: string | null;
  topicName: string | null;
  topicSlug: string | null;
  sourceUrl: string | null;
  /** Google Drive file id, when the paper is linked there. */
  driveFileId: string | null;
  /** Staged copy under /papers/; see the column comment on past_papers. */
  hostedPaperKey: string | null;
  officialPaperUrl: string | null;
  updated: string;
}

export const PAST_PAPER_PAGE_MANIFEST: PastPaperPageManifestEntry[] = [
${lines.join("\n")}
];
`;
}

(async () => {
  const token = readToken();
  if (!token) {
    console.error("No Supabase Management API token found (checked .freebuff/get-keys.cjs and SUPABASE_ACCESS_TOKEN).");
    process.exit(2);
  }

  const response = await query(SQL, token);
  const raw = Array.isArray(response) ? response[0]?.manifest : undefined;
  const rows = typeof raw === "string" ? JSON.parse(raw) : raw;
  const output = serialise(rows);
  fs.writeFileSync(OUT, output, "utf8");
  const count = (output.match(/^  \{ id:/gm) ?? []).length;
  console.log(`Wrote ${count} papers to ${path.relative(process.cwd(), OUT)} (${(Buffer.byteLength(output) / 1024).toFixed(0)} KiB).`);
})().catch((error) => {
  console.error(error.message || error);
  process.exit(1);
});
