#!/usr/bin/env node
// Daily Search Console snapshot, and the regression checks that ride on it.
//
// Why: every other SEO guard in this repo reads the build (sitemap entries,
// index directives, prerendered bodies). None of them can see the only thing
// that actually matters — what Google indexed and what it showed. That is the
// surface where a regression is invisible: a broken canonical, a sitemap that
// stops being re-read, a `noindex` that reaches production, a title rewrite. The
// build stays green and impressions quietly fall.
//
// So this records, per run:
//
//   • search performance — impressions, clicks, CTR and average position for the
//     last 28 days against the 28 before it, plus the per-day series;
//   • sitemap status — submitted/indexed counts, errors, warnings, pending and
//     last download, straight from the API that Google actually acts on;
//   • coverage — the API has no bulk coverage endpoint, so coverage is per URL
//     through the URL Inspection API. `--inspect N` samples N URLs from the
//     sitemap the build wrote and records each verdict and coverage state. It is
//     opt-in because each inspection spends quota and the sample is a sample.
//
// A run writes one dated JSON snapshot (and `latest.json`), prints a summary and
// — in `--check` mode, the default — exits 1 when a number moved the wrong way.
// That exit code is the schedule's signal; a job that always exits 0 is a
// dashboard nobody opens.
//
// Measured 2026-11-10, the baseline this file was written against:
//   54 impressions, 19 clicks, CTR 0.35, position 12.1 (previous 28 days: none)
//   sitemap.xml: 885 submitted, indexed reported as "0", 0 errors, 0 warnings
// The reported "0" is not evidence that nothing is indexed — Google leaves the
// contents.indexed counter at 0 for a plain sitemap — which is why `--inspect`
// exists and why that field is reported as-is instead of being treated as a gap.
//
// Auth, in the order tried (nothing is committed):
//   GSC_ACCESS_TOKEN                       short-lived token (`gcloud auth print-access-token`)
//   GSC_REFRESH_TOKEN + GSC_CLIENT_ID + GSC_CLIENT_SECRET   an OAuth client + refresh token
//   GSC_SERVICE_ACCOUNT_JSON               service-account JSON, inline or a path;
//                                          GSC_DELEGATED_SUBJECT for domain-wide delegation
// The service account (or the account behind the token) must be granted access
// to the property in Search Console — being able to read the API is not the
// same as being allowed to see the site.
//
// Exit codes: 0 clean, 1 regression (or a failed `--self-test`), 2 could not
// measure — no credentials, auth refused, property not accessible, network down.
// 2 is never a pass: a scheduled check that silently skips is worse than a red one.
"use strict";

const fs = require("fs");
const path = require("path");
const crypto = require("crypto");

const ROOT = path.join(__dirname, "..");
const API = "https://www.googleapis.com/webmasters/v3";
const INSPECT_ENDPOINT = "https://searchconsole.googleapis.com/v1/urlInspection/index:inspect";
const SCOPE = "https://www.googleapis.com/auth/webmasters.readonly";
const TOKEN_ENDPOINT = "https://oauth2.googleapis.com/token";
const DEFAULT_SITE_URL = "https://clutchmarks.study/";
const DEFAULT_OUT = path.join(ROOT, "seo", "search-console");

const HELP = `usage: node scripts/search-console-snapshot.cjs [options]

  --check                 evaluate the regression rules (default) and exit 1 on a finding
  --no-check              record only; exit 0 unless the measurement itself failed
  --inspect N             sample N sitemap URLs through the URL Inspection API (default 0, max 100)
  --days N                comparison window in days (default 28)
  --out DIR               where snapshots go (default seo/search-console)
  --sitemap-file FILE     read the URL list from this file (default: dist/sitemap.xml, else the live sitemap)
  --sitemap-url URL       fetch the URL list from here (default <property>sitemap.xml)
  --baseline FILE         compare against an earlier snapshot as well as the prior window
  --from-json FILE        evaluate a saved snapshot instead of calling the API
  --max-drop 0.25         impressions/clicks may fall by this fraction before it is a finding
  --min-impressions 100   ignore the impressions rule below this much prior traffic
  --min-clicks 20         ignore the clicks rule below this much prior traffic
  --max-sitemap-age 7     days since the sitemap was last downloaded before it is a finding
  --strict                sitemap submitted-count lag becomes a finding instead of a warning
  --no-write              do not write a snapshot file
  --json                  machine-readable result on stdout
  --self-test             exercise every rule and parser offline, then exit
  --help
`;

// ── pure helpers ─────────────────────────────────────────────────────────────

const num = (value) => {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0;
};

const pct = (fraction) => `${(fraction * 100).toFixed(0)}%`;

const round = (value, places = 2) => Math.round(value * 10 ** places) / 10 ** places;

/** Every <loc> in a sitemap, in document order. */
function parseSitemapLocs(xml) {
  return [...String(xml).matchAll(/<loc>\s*([^<\s]+)\s*<\/loc>/gi)].map((m) => m[1].trim());
}

/** YYYY-MM-DD for a Date, in UTC. */
const isoDate = (date) => date.toISOString().slice(0, 10);

/** The comparison windows, ending `lag` days before today because GSC data lags. */
function windows(days, today = new Date(), lag = 3) {
  const end = new Date(Date.UTC(today.getUTCFullYear(), today.getUTCMonth(), today.getUTCDate() - lag));
  const start = new Date(end);
  start.setUTCDate(start.getUTCDate() - (days - 1));
  const previousEnd = new Date(start);
  previousEnd.setUTCDate(previousEnd.getUTCDate() - 1);
  const previousStart = new Date(previousEnd);
  previousStart.setUTCDate(previousStart.getUTCDate() - (days - 1));
  return {
    current: { start: isoDate(start), end: isoDate(end) },
    previous: { start: isoDate(previousStart), end: isoDate(previousEnd) },
  };
}

/** Totals from searchAnalytics rows. CTR is recomputed, never averaged. */
function summarise(rows) {
  const impressions = rows.reduce((sum, row) => sum + num(row.impressions), 0);
  const clicks = rows.reduce((sum, row) => sum + num(row.clicks), 0);
  const positions = rows.filter((row) => num(row.impressions) > 0);
  const weighted = positions.reduce((sum, row) => sum + num(row.position) * num(row.impressions), 0);
  return {
    impressions,
    clicks,
    ctr: impressions > 0 ? round(clicks / impressions, 4) : 0,
    position: impressions > 0 ? round(weighted / impressions, 2) : 0,
    days: rows.length,
  };
}

/** Evenly spaced sample, so a crawl of 25 URLs is not all from page one. */
function sampleEvenly(items, count) {
  if (count <= 0 || items.length === 0) return [];
  if (count >= items.length) return [...items];
  const step = items.length / count;
  return Array.from({ length: count }, (_, i) => items[Math.floor(i * step)]);
}

const daysSince = (iso) => {
  const then = Date.parse(iso ?? "");
  if (!Number.isFinite(then)) return Infinity;
  return (Date.now() - then) / 86_400_000;
};

/**
 * The regression rules. Pure, so `--self-test` proves each one fires and the
 * quiet cases stay quiet: a site with no prior traffic (this one, on
 * 2026-11-10) must not be reported as a collapse, and a sitemap Google has not
 * re-downloaded yet must not be reported as an error on its own.
 */
function evaluate(snapshot, options = {}) {
  const opts = {
    maxDrop: 0.25,
    minImpressions: 100,
    minClicks: 20,
    maxSitemapAge: 7,
    strict: false,
    ...options,
  };
  const findings = [];
  const warnings = [];
  const facts = [];
  const search = snapshot.search ?? {};

  // ── sitemaps ───────────────────────────────────────────────────────────────
  const sitemaps = snapshot.sitemaps ?? [];
  if (sitemaps.length === 0) {
    findings.push("no sitemap is submitted for the property — Google has no map of the site");
  }
  for (const sitemap of sitemaps) {
    const label = sitemap.path ?? "sitemap";
    if (num(sitemap.errors) > 0) {
      findings.push(`${label}: ${num(sitemap.errors)} error(s) — the sitemap is not being read cleanly`);
    }
    if (num(sitemap.warnings) > 0) {
      warnings.push(`${label}: ${num(sitemap.warnings)} warning(s)`);
    }
    const age = daysSince(sitemap.lastDownloaded);
    if (!Number.isFinite(age)) {
      warnings.push(`${label}: Google has not recorded downloading it yet (newly submitted?)`);
    } else if (age > opts.maxSitemapAge) {
      findings.push(
        `${label}: last downloaded ${Math.floor(age)} days ago (limit ${opts.maxSitemapAge}) — Google has stopped re-reading it`,
      );
    }
    facts.push(
      `${label}: ${num(sitemap.submitted)} submitted, ${num(sitemap.indexed)} reported indexed, ${num(sitemap.errors)} errors`,
    );
  }

  // The sitemap the build actually wrote, against what GSC last read. Growth
  // between downloads is expected; a stale submission is worth knowing about.
  if (snapshot.sitemapFile?.error) {
    warnings.push(`URL list unavailable (${snapshot.sitemapFile.error}) — the submitted-count check was skipped`);
  }
  const fileUrls = num(snapshot.sitemapFile?.urls);
  if (fileUrls > 0 && sitemaps.length > 0) {
    const submitted = Math.max(...sitemaps.map((sitemap) => num(sitemap.submitted)));
    const lag = fileUrls > 0 ? (fileUrls - submitted) / fileUrls : 0;
    if (submitted > 0 && lag > 0.1) {
      const message = `sitemap submitted count (${submitted}) is ${pct(lag)} behind the ${fileUrls} URLs the build wrote — it has not been re-read since the site grew`;
      if (opts.strict) findings.push(message);
      else warnings.push(message);
    } else if (fileUrls > 0) {
      facts.push(`build sitemap: ${fileUrls} URLs (GSC knows ${submitted})`);
    }
  }

  // ── impressions and clicks ─────────────────────────────────────────────────
  const current = search.current ?? { impressions: 0, clicks: 0 };
  const previous = search.previous ?? { impressions: 0, clicks: 0 };
  const drop = (from, to) => (from > 0 ? (from - to) / from : 0);

  const trend = (name, from, to, floor) => {
    if (from < floor) {
      facts.push(`${name}: ${to} now, ${from} before — under the ${floor} floor, no ratio check`);
      return;
    }
    const change = drop(from, to);
    const message = `${name} fell ${pct(change)} (${from} → ${to}) against the previous window`;
    if (change > opts.maxDrop) findings.push(message);
    else if (change > 0) warnings.push(message);
    else facts.push(`${name}: ${from} → ${to}`);
  };

  trend("impressions", num(previous.impressions), num(current.impressions), opts.minImpressions);
  trend("clicks", num(previous.clicks), num(current.clicks), opts.minClicks);

  // ── coverage sample ────────────────────────────────────────────────────────
  const coverage = snapshot.coverage;
  if (coverage && num(coverage.inspected) > 0) {
    const inspected = num(coverage.inspected);
    const passed = num(coverage.passed);
    facts.push(`coverage sample: ${passed}/${inspected} indexed`);
    for (const failure of (coverage.failed ?? []).slice(0, 5)) {
      findings.push(`${failure.url} — ${failure.verdict ?? "not indexed"} (${failure.coverageState ?? "no state"})`);
    }
    if (num((coverage.failed ?? []).length) > 5) {
      facts.push(`…and ${(coverage.failed ?? []).length - 5} more unindexed URLs in the sample`);
    }
    if (inspected > 0 && passed / inspected < 0.9) {
      findings.push(`only ${passed}/${inspected} sampled URLs are indexed`);
    }
  }

  // ── an earlier snapshot ────────────────────────────────────────────────────
  if (snapshot.baseline) {
    const base = snapshot.baseline;
    const baseImpressions = num(base.search?.current?.impressions);
    const nowImpressions = num(current.impressions);
    if (baseImpressions >= opts.minImpressions) {
      const change = drop(baseImpressions, nowImpressions);
      if (change > opts.maxDrop) {
        findings.push(
          `impressions fell ${pct(change)} against the saved baseline ${base.generatedAt ?? ""} (${baseImpressions} → ${nowImpressions})`,
        );
      }
    }
    const baseErrors = (base.sitemaps ?? []).reduce((sum, sitemap) => sum + num(sitemap.errors), 0);
    const nowErrors = sitemaps.reduce((sum, sitemap) => sum + num(sitemap.errors), 0);
    if (nowErrors > baseErrors) findings.push(`sitemap errors rose from ${baseErrors} to ${nowErrors}`);
    const baseSubmitted = Math.max(0, ...(base.sitemaps ?? []).map((sitemap) => num(sitemap.submitted)));
    const nowSubmitted = Math.max(0, ...sitemaps.map((sitemap) => num(sitemap.submitted)));
    if (baseSubmitted > 0 && nowSubmitted < baseSubmitted * 0.9) {
      findings.push(`sitemap submitted count fell from ${baseSubmitted} to ${nowSubmitted}`);
    }
    if (base.coverage && coverage && num(coverage.passed) < num(base.coverage.passed)) {
      findings.push(`indexed URLs in the sample fell from ${num(base.coverage.passed)} to ${num(coverage.passed)}`);
    }
  }

  return { findings, warnings, facts };
}

// ── auth ─────────────────────────────────────────────────────────────────────

const fatal = (message) => {
  const error = new Error(message);
  error.fatal = true;
  return error;
};

function serviceAccountClient() {
  const raw = process.env.GSC_SERVICE_ACCOUNT_JSON;
  if (!raw) return null;
  let json = raw.trim();
  if (!json.startsWith("{")) {
    const file = path.resolve(ROOT, json);
    if (!fs.existsSync(file)) throw fatal(`GSC_SERVICE_ACCOUNT_JSON points at ${file}, which does not exist`);
    json = fs.readFileSync(file, "utf8");
  }
  try {
    return JSON.parse(json);
  } catch (e) {
    throw fatal(`GSC_SERVICE_ACCOUNT_JSON is not valid JSON (${e.message})`);
  }
}

const base64url = (value) => Buffer.from(value).toString("base64").replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_");

/**
 * An access token, from whichever credential is configured.
 *
 * Nothing is cached to disk: a token in a file is one more credential to leak,
 * and a scheduled run is short-lived anyway.
 */
async function accessToken() {
  if (process.env.GSC_ACCESS_TOKEN) return process.env.GSC_ACCESS_TOKEN;

  if (process.env.GSC_REFRESH_TOKEN && process.env.GSC_CLIENT_ID && process.env.GSC_CLIENT_SECRET) {
    const response = await postForm(TOKEN_ENDPOINT, {
      grant_type: "refresh_token",
      client_id: process.env.GSC_CLIENT_ID,
      client_secret: process.env.GSC_CLIENT_SECRET,
      refresh_token: process.env.GSC_REFRESH_TOKEN,
    });
    if (!response.access_token) throw fatal(`token exchange returned no access_token: ${JSON.stringify(response)}`);
    return response.access_token;
  }

  const account = serviceAccountClient();
  if (account) {
    const now = Math.floor(Date.now() / 1000);
    const claims = {
      iss: account.client_email,
      scope: SCOPE,
      aud: TOKEN_ENDPOINT,
      iat: now,
      exp: now + 3600,
      ...(process.env.GSC_DELEGATED_SUBJECT ? { sub: process.env.GSC_DELEGATED_SUBJECT } : {}),
    };
    const unsigned = `${base64url(JSON.stringify({ alg: "RS256", typ: "JWT" }))}.${base64url(JSON.stringify(claims))}`;
    const signer = crypto.createSign("RSA-SHA256");
    signer.update(unsigned);
    const assertion = `${unsigned}.${signer.sign(account.private_key, "base64url")}`;
    const response = await postForm(TOKEN_ENDPOINT, {
      grant_type: "urn:ietf:params:oauth:grant-type:jwt-bearer",
      assertion,
    });
    if (!response.access_token) throw fatal(`service-account token exchange returned no access_token: ${JSON.stringify(response)}`);
    return response.access_token;
  }

  throw fatal(
    [
      "no Search Console credentials configured — nothing was measured.",
      "Set one of:",
      "  GSC_ACCESS_TOKEN                                         (short-lived token)",
      "  GSC_REFRESH_TOKEN + GSC_CLIENT_ID + GSC_CLIENT_SECRET     (OAuth client)",
      "  GSC_SERVICE_ACCOUNT_JSON [+ GSC_DELEGATED_SUBJECT]        (service account)",
      "Then grant that identity access to the property in Search Console.",
      "See docs/search-console-monitoring.md.",
    ].join("\n"),
  );
}

async function postForm(url, fields) {
  const response = await fetch(url, {
    method: "POST",
    headers: { "content-type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams(fields).toString(),
  });
  const text = await response.text();
  let json;
  try {
    json = JSON.parse(text);
  } catch {
    throw fatal(`token endpoint answered ${response.status} with non-JSON: ${text.slice(0, 200)}`);
  }
  if (!response.ok) {
    throw fatal(`token exchange failed: ${response.status} ${json.error ?? ""} ${json.error_description ?? ""}`.trim());
  }
  return json;
}

async function apiGet(token, url) {
  const response = await fetch(url, { headers: { authorization: `Bearer ${token}` } });
  const text = await response.text();
  if (response.status === 401 || response.status === 403) {
    throw fatal(`Search Console refused the credential (${response.status}) — check the property grant: ${text.slice(0, 300)}`);
  }
  if (!response.ok) throw new Error(`${url} answered ${response.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

async function apiPost(token, url, body) {
  const response = await fetch(url, {
    method: "POST",
    headers: { authorization: `Bearer ${token}`, "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  const text = await response.text();
  if (response.status === 401 || response.status === 403) {
    throw fatal(`Search Console refused the credential (${response.status}) for ${url}: ${text.slice(0, 300)}`);
  }
  if (!response.ok) throw new Error(`${url} answered ${response.status}: ${text.slice(0, 300)}`);
  return text ? JSON.parse(text) : {};
}

// ── collection ───────────────────────────────────────────────────────────────

async function analytics(token, siteUrl, startDate, endDate, dimensions) {
  return apiPost(token, `${API}/sites/${encodeURIComponent(siteUrl)}/searchAnalytics/query`, {
    startDate,
    endDate,
    dimensions,
    rowLimit: 25000,
    dataState: "final",
  });
}

/** One sitemap document: its URLs, and whether it is a list of sitemaps instead. */
function readSitemapXml(xml) {
  return { isIndex: /<sitemapindex\b/i.test(String(xml)), locs: parseSitemapLocs(xml) };
}

const isSitemapDoc = (loc) => /\.xml($|\?)/i.test(loc);

async function fetchSitemap(url) {
  const response = await fetch(url, { headers: { "user-agent": "clutchmarks-seo-monitor" } });
  if (!response.ok) throw new Error(`${url} answered ${response.status}`);
  return response.text();
}

/**
 * The URLs the site publishes, for the submitted-count comparison and `--inspect`.
 *
 * Order: an explicit `--sitemap-file`, then the build's `dist/sitemap.xml`, then
 * the live sitemap over HTTP. `public/sitemap.xml` is deliberately not the
 * default: it is a sitemap **index** of 13 entries (measured 2026-11-10), so
 * comparing it against GSC's 885 submissions would report a 98% lag on a healthy
 * site, and sampling its locs would inspect sitemap XML rather than pages. An
 * index is expanded one level when it is fetched over HTTP.
 */
async function sitemapUrls(options, siteUrl) {
  const candidates = [];
  if (options.sitemapFile) {
    candidates.push({ kind: "file", value: options.sitemapFile });
  } else {
    const built = path.join(ROOT, "dist", "sitemap.xml");
    if (fs.existsSync(built)) candidates.push({ kind: "file", value: built });
    candidates.push({ kind: "url", value: options.sitemapUrl ?? new URL("sitemap.xml", siteUrl).toString() });
  }

  let lastError = null;
  for (const candidate of candidates) {
    try {
      const xml = candidate.kind === "file" ? fs.readFileSync(candidate.value, "utf8") : await fetchSitemap(candidate.value);
      const { isIndex, locs } = readSitemapXml(xml);
      if (!isIndex) return { source: candidate.value, urls: locs.filter((loc) => !isSitemapDoc(loc)) };

      const children = locs.filter(isSitemapDoc).slice(0, 20);
      const merged = [];
      for (const child of children) {
        const childXml = await fetchSitemap(child);
        merged.push(...readSitemapXml(childXml).locs.filter((loc) => !isSitemapDoc(loc)));
      }
      return { source: `${candidate.value} (index of ${children.length})`, urls: merged };
    } catch (e) {
      lastError = e.message;
    }
  }
  return { source: null, urls: [], error: lastError ?? "no sitemap source" };
}

async function collect(options) {
  const siteUrl = (process.env.GSC_SITE_URL || DEFAULT_SITE_URL).trim();
  const token = await accessToken();

  // The property string must match exactly — a near miss silently returns no
  // data, which would look like a site with no traffic rather than an error.
  const sites = await apiGet(token, `${API}/sites`);
  const known = (sites.siteEntry ?? []).map((entry) => entry.siteUrl);
  if (!known.includes(siteUrl)) {
    throw fatal(
      `property "${siteUrl}" is not in this credential's Search Console list.\nKnown properties: ${known.join(", ") || "(none)"}\nSet GSC_SITE_URL to one of them exactly.`,
    );
  }

  const range = windows(options.days);
  const [currentRows, previousRows, dailyRows, sitemapList] = await Promise.all([
    analytics(token, siteUrl, range.current.start, range.current.end, []),
    analytics(token, siteUrl, range.previous.start, range.previous.end, []),
    analytics(token, siteUrl, range.current.start, range.current.end, ["date"]),
    apiGet(token, `${API}/sites/${encodeURIComponent(siteUrl)}/sitemaps`),
  ]);

  const sitemaps = (sitemapList.sitemap ?? []).map((entry) => ({
    path: entry.path,
    type: entry.type,
    isPending: Boolean(entry.isPending),
    lastSubmitted: entry.lastSubmitted ?? null,
    lastDownloaded: entry.lastDownloaded ?? null,
    errors: num(entry.errors),
    warnings: num(entry.warnings),
    submitted: (entry.contents ?? []).reduce((sum, part) => sum + num(part.submitted), 0),
    indexed: (entry.contents ?? []).reduce((sum, part) => sum + num(part.indexed), 0),
  }));

  const sitemap = await sitemapUrls(options, siteUrl);
  const sitemapFile = {
    source: sitemap.source,
    urls: sitemap.urls.length,
    ...(sitemap.error ? { error: sitemap.error } : {}),
  };

  const snapshot = {
    generatedAt: new Date().toISOString(),
    siteUrl,
    window: { days: options.days, ...range },
    search: {
      current: summarise(currentRows.rows ?? []),
      previous: summarise(previousRows.rows ?? []),
      byDate: (dailyRows.rows ?? []).map((row) => ({
        date: row.keys?.[0] ?? "",
        impressions: num(row.impressions),
        clicks: num(row.clicks),
        position: round(num(row.position)),
      })),
    },
    sitemaps,
    sitemapFile,
  };

  if (options.inspect > 0) {
    snapshot.coverage = await inspectSample(token, siteUrl, sitemap.urls, options.inspect);
  }

  return snapshot;
}

/**
 * Sample URLs through the URL Inspection API.
 *
 * This is the only per-URL coverage signal Google exposes, and it is quota
 * limited (2,000/day per property), so the sample is deliberately small and the
 * result is reported as a sample. `verdict` is PASS/FAIL/NEUTRAL; a URL Google
 * has never fetched comes back NEUTRAL with a coverageState like "URL is unknown
 * to Google", which is exactly the state a sitemap-only page sits in.
 */
async function inspectSample(token, siteUrl, urls, limit) {
  if (urls.length === 0) {
    return { inspected: 0, passed: 0, failed: [], note: "no URLs available — nothing sampled" };
  }
  const sample = sampleEvenly(urls, Math.min(limit, urls.length));
  const failed = [];
  let passed = 0;

  for (const url of sample) {
    try {
      const result = await apiPost(token, INSPECT_ENDPOINT, { inspectionUrl: url, siteUrl });
      const status = result.inspectionResult?.indexStatusResult ?? {};
      const verdict = status.verdict ?? "UNKNOWN";
      if (verdict === "PASS") passed += 1;
      else failed.push({ url, verdict, coverageState: status.coverageState ?? null, lastCrawlTime: status.lastCrawlTime ?? null });
    } catch (e) {
      if (e.fatal) throw e;
      failed.push({ url, verdict: "INSPECTION_FAILED", coverageState: e.message.slice(0, 200) });
    }
  }

  return { inspected: sample.length, passed, failed };
}

// ── reporting ────────────────────────────────────────────────────────────────

function renderSummary(snapshot, result) {
  const search = snapshot.search ?? {};
  const current = search.current ?? {};
  const previous = search.previous ?? {};
  const lines = [];
  lines.push(`search console: ${snapshot.siteUrl}`);
  lines.push(
    `  ${snapshot.window?.current?.start} → ${snapshot.window?.current?.end}: ` +
      `${num(current.impressions)} impressions, ${num(current.clicks)} clicks, ` +
      `CTR ${current.ctr != null ? pct(num(current.ctr)) : "n/a"}, position ${current.position ?? "n/a"}`,
  );
  if (num(previous.impressions) > 0 || num(previous.clicks) > 0) {
    lines.push(
      `  previous window: ${num(previous.impressions)} impressions, ${num(previous.clicks)} clicks`,
    );
  } else {
    lines.push("  previous window: no data in the API yet — no ratio to compare");
  }
  for (const fact of result.facts) lines.push(`  ${fact}`);
  for (const warning of result.warnings) lines.push(`WARN  ${warning}`);
  for (const finding of result.findings) lines.push(`FAIL  ${finding}`);
  return lines.join("\n");
}

function renderMarkdown(snapshot, result) {
  const search = snapshot.search ?? {};
  const current = search.current ?? {};
  const previous = search.previous ?? {};
  const rows = [
    ["Impressions", num(previous.impressions), num(current.impressions)],
    ["Clicks", num(previous.clicks), num(current.clicks)],
    ["CTR", `${pct(num(previous.ctr))}`, `${pct(num(current.ctr))}`],
    ["Average position", num(previous.position) || "—", num(current.position) || "—"],
  ];
  const table = ["| Metric | Previous 28 days | Last 28 days |", "| --- | --- | --- |"]
    .concat(rows.map((row) => `| ${row[0]} | ${row[1]} | ${row[2]} |`))
    .join("\n");
  const sitemapTable = ["| Sitemap | Submitted | Reported indexed | Errors | Warnings | Last downloaded |", "| --- | --- | --- | --- | --- | --- |"]
    .concat(
      (snapshot.sitemaps ?? []).map(
        (sitemap) =>
          `| \`${sitemap.path}\` | ${num(sitemap.submitted)} | ${num(sitemap.indexed)} | ${num(sitemap.errors)} | ${num(sitemap.warnings)} | ${sitemap.lastDownloaded ?? "never"} |`,
      ),
    )
    .join("\n");
  const outcome = result.findings.length
    ? `**${result.findings.length} regression(s)**`
    : "**clean**";
  return [
    `### Search Console — ${outcome}`,
    "",
    `Property \`${snapshot.siteUrl}\` · window ${snapshot.window?.current?.start} → ${snapshot.window?.current?.end}`,
    "",
    table,
    "",
    sitemapTable,
    "",
    ...(snapshot.coverage ? [`Coverage sample: ${num(snapshot.coverage.passed)}/${num(snapshot.coverage.inspected)} indexed.`, ""] : []),
    ...result.findings.map((finding) => `- FAIL: ${finding}`),
    ...result.warnings.map((warning) => `- WARN: ${warning}`),
  ].join("\n");
}

function writeSnapshot(snapshot, outDir) {
  fs.mkdirSync(outDir, { recursive: true });
  const dated = path.join(outDir, `${isoDate(new Date(snapshot.generatedAt))}.json`);
  const body = `${JSON.stringify(snapshot, null, 2)}\n`;
  fs.writeFileSync(dated, body);
  fs.writeFileSync(path.join(outDir, "latest.json"), body);
  return dated;
}

// ── self-test ────────────────────────────────────────────────────────────────

const assert = (condition, message) => {
  if (!condition) throw new Error(message);
};

const quiet = { search: { current: { impressions: 0, clicks: 0 }, previous: { impressions: 0, clicks: 0 } }, sitemaps: [] };

function selfTest() {
  // Sitemap parsing, including an index and a URL that already carries a query.
  assert(
    parseSitemapLocs("<urlset><url><loc>https://x.test/a</loc></url><url><loc> https://x.test/b?c=1 </loc></url></urlset>").join() ===
      "https://x.test/a,https://x.test/b?c=1",
    "parseSitemapLocs did not read both locs",
  );

  // No sitemap at all is a finding.
  assert(evaluate(quiet).findings.some((f) => /no sitemap/i.test(f)), "an empty sitemap list was not flagged");

  // A healthy property with no prior traffic must be quiet: the 2026-11-10 shape.
  const healthy = {
    search: {
      current: { impressions: 54, clicks: 19, ctr: 0.35, position: 12.1 },
      previous: { impressions: 0, clicks: 0 },
    },
    sitemaps: [
      {
        path: "https://x.test/sitemap.xml",
        submitted: 885,
        indexed: 0,
        errors: 0,
        warnings: 0,
        lastDownloaded: new Date().toISOString(),
      },
    ],
    sitemapFile: { urls: 885 },
  };
  assert(evaluate(healthy).findings.length === 0, "a clean snapshot was reported as a regression");

  // A collapse in impressions is a finding once there is enough prior traffic.
  const collapsed = {
    ...healthy,
    search: { current: { impressions: 40, clicks: 10 }, previous: { impressions: 400, clicks: 60 } },
  };
  assert(evaluate(collapsed).findings.some((f) => /impressions fell/i.test(f)), "an impressions collapse was not flagged");
  // …and the same numbers are quiet when the prior window is below the floor.
  const smallPrior = {
    ...collapsed,
    search: { current: { impressions: 1, clicks: 0 }, previous: { impressions: 12, clicks: 1 } },
  };
  assert(evaluate(smallPrior).findings.length === 0, "a low-traffic site was flagged as a collapse");

  // Sitemap errors and a sitemap Google stopped downloading are findings.
  const brokenSitemap = {
    ...healthy,
    sitemaps: [{ ...healthy.sitemaps[0], errors: 2, lastDownloaded: new Date(Date.now() - 10 * 86_400_000).toISOString() }],
  };
  const broken = evaluate(brokenSitemap).findings.join(" ");
  assert(/error/i.test(broken), "sitemap errors were not flagged");
  assert(/stopped re-reading/i.test(broken), "a stale sitemap download was not flagged");
  // A sitemap Google has never downloaded is a warning, not a failure.
  const neverDownloaded = { ...healthy, sitemaps: [{ ...healthy.sitemaps[0], lastDownloaded: null }] };
  assert(evaluate(neverDownloaded).findings.length === 0, "a newly submitted sitemap was treated as broken");

  // A submitted count that lags the build's sitemap is a warning, a finding in --strict.
  const lagging = { ...healthy, sitemapFile: { urls: 1007 } };
  const lagResult = evaluate(lagging);
  assert(lagResult.findings.length === 0 && lagResult.warnings.some((w) => /behind/i.test(w)), "sitemap lag was not warned");
  assert(evaluate(lagging, { strict: true }).findings.some((f) => /behind/i.test(f)), "--strict did not escalate sitemap lag");

  // Coverage: an unindexed sample is a finding, and so is a low pass rate.
  const coverage = {
    ...healthy,
    coverage: { inspected: 10, passed: 10, failed: [] },
  };
  assert(evaluate(coverage).findings.length === 0, "a fully indexed sample was flagged");
  const poorCoverage = {
    ...healthy,
    coverage: { inspected: 10, passed: 6, failed: [{ url: "https://x.test/z", verdict: "NEUTRAL", coverageState: "URL is unknown to Google" }] },
  };
  const poor = evaluate(poorCoverage).findings.join(" ");
  assert(/unknown to Google/.test(poor), "an unindexed sampled URL was not named");
  assert(/only 6\/10/.test(poor), "a low coverage pass rate was not flagged");

  // Baseline comparison catches a fall that the 28-day window hides. The copy is
  // deep: a spread shares the nested `search` object, and mutating one side of it
  // silently rewrote the other, so the first version of this test proved nothing.
  const withBaseline = JSON.parse(JSON.stringify(healthy));
  withBaseline.baseline = JSON.parse(JSON.stringify(healthy));
  withBaseline.baseline.generatedAt = "2026-10-01T00:00:00.000Z";
  withBaseline.baseline.search.current = { impressions: 500, clicks: 80 };
  assert(
    evaluate(withBaseline).findings.some((f) => /saved baseline/i.test(f)),
    "a fall against the saved baseline was not flagged",
  );

  // A sitemap index is a list of sitemaps, not a list of pages: it must be read
  // as an index so its children are fetched instead of its own `.xml` locs being
  // counted as URL submissions (and sampled for inspection).
  const index = readSitemapXml("<sitemapindex><sitemap><loc>https://x.test/a.xml</loc></sitemap></sitemapindex>");
  assert(index.isIndex && index.locs.length === 1, "a sitemap index was not recognised");
  const urlset = readSitemapXml("<urlset><url><loc>https://x.test/p</loc></url></urlset>");
  assert(!urlset.isIndex && urlset.locs.length === 1, "a urlset was mistaken for an index");

  // The window arithmetic: 28 days ending 3 days ago, then the 28 before it.
  const range = windows(28, new Date("2026-11-10T00:00:00Z"));
  assert(range.current.end === "2026-11-07", `window end was ${range.current.end}`);
  assert(range.current.start === "2026-10-11", `window start was ${range.current.start}`);
  assert(range.previous.end === "2026-10-10", `previous end was ${range.previous.end}`);
  assert(range.previous.start === "2026-09-13", `previous start was ${range.previous.start}`);

  // Sampling hits the whole list, not just the first page.
  const sample = sampleEvenly(Array.from({ length: 100 }, (_, i) => i), 4);
  assert(sample[0] === 0 && sample[3] >= 70, `sample was ${sample.join(",")}`);

  console.log("self-test: 16 checks passed (parsing, every rule, quiet cases, windows, sampling)");
}

// ── main ─────────────────────────────────────────────────────────────────────

function parseArgs(argv) {
  const opts = {
    check: true,
    inspect: 0,
    days: 28,
    out: DEFAULT_OUT,
    sitemapFile: null,
    sitemapUrl: null,
    baseline: null,
    fromJson: null,
    maxDrop: 0.25,
    minImpressions: 100,
    minClicks: 20,
    maxSitemapAge: 7,
    strict: false,
    write: true,
    json: false,
    selfTest: false,
    help: false,
  };
  const value = (index, name) => {
    const raw = argv[index + 1];
    if (raw === undefined) throw new Error(`${name} needs a value`);
    return raw;
  };
  for (let i = 0; i < argv.length; i += 1) {
    const arg = argv[i];
    if (arg === "--check") opts.check = true;
    else if (arg === "--no-check") opts.check = false;
    else if (arg === "--inspect") opts.inspect = Number(value(i++, arg));
    else if (arg === "--days") opts.days = Number(value(i++, arg));
    else if (arg === "--out") opts.out = path.resolve(value(i++, arg));
    else if (arg === "--sitemap-file") opts.sitemapFile = path.resolve(value(i++, arg));
    else if (arg === "--sitemap-url") opts.sitemapUrl = value(i++, arg);
    else if (arg === "--baseline") opts.baseline = path.resolve(value(i++, arg));
    else if (arg === "--from-json") opts.fromJson = path.resolve(value(i++, arg));
    else if (arg === "--max-drop") opts.maxDrop = Number(value(i++, arg));
    else if (arg === "--min-impressions") opts.minImpressions = Number(value(i++, arg));
    else if (arg === "--min-clicks") opts.minClicks = Number(value(i++, arg));
    else if (arg === "--max-sitemap-age") opts.maxSitemapAge = Number(value(i++, arg));
    else if (arg === "--strict") opts.strict = true;
    else if (arg === "--no-write") opts.write = false;
    else if (arg === "--json") opts.json = true;
    else if (arg === "--self-test") opts.selfTest = true;
    else if (arg === "--help" || arg === "-h") opts.help = true;
    else throw new Error(`unknown option ${arg}`);
  }
  if (!Number.isFinite(opts.inspect) || opts.inspect < 0 || opts.inspect > 100) throw new Error("--inspect must be 0–100");
  if (!Number.isFinite(opts.days) || opts.days < 1 || opts.days > 180) throw new Error("--days must be 1–180");
  return opts;
}

async function main() {
  const opts = parseArgs(process.argv.slice(2));
  if (opts.help) {
    console.log(HELP);
    return 0;
  }
  if (opts.selfTest) {
    selfTest();
    return 0;
  }

  let snapshot;
  if (opts.fromJson) {
    snapshot = JSON.parse(fs.readFileSync(opts.fromJson, "utf8"));
  } else {
    snapshot = await collect(opts);
  }

  if (opts.baseline && !snapshot.baseline) {
    try {
      snapshot.baseline = JSON.parse(fs.readFileSync(opts.baseline, "utf8"));
    } catch (e) {
      throw fatal(`--baseline ${opts.baseline} is unreadable: ${e.message}`);
    }
  }

  const result = evaluate(snapshot, opts);
  if (!opts.check) result.findings.length = 0;

  if (opts.write && !opts.fromJson) {
    const file = writeSnapshot(snapshot, opts.out);
    result.facts.push(`snapshot: ${path.relative(ROOT, file).split(path.sep).join("/")}`);
  }

  if (opts.json) {
    console.log(JSON.stringify({ snapshot, ...result }, null, 2));
  } else {
    console.log(renderSummary(snapshot, result));
  }

  const summaryFile = process.env.GITHUB_STEP_SUMMARY;
  if (summaryFile) {
    try {
      fs.appendFileSync(summaryFile, `${renderMarkdown(snapshot, result)}\n`);
    } catch {
      // A missing summary file must not fail the measurement.
    }
  }

  if (!result.findings.length) return 0;
  // Machine-readable mode writes JSON and nothing else to stdout: a trailing
  // human line made `--json | JSON.parse` fail on the one run that matters.
  if (opts.json) console.error(`search console: ${result.findings.length} regression(s)`);
  else console.log(`\nsearch console: ${result.findings.length} regression(s)`);
  return 1;
}

main()
  .then((code) => process.exit(code))
  .catch((error) => {
    console.error(`search-console-snapshot: ${error.message}`);
    process.exit(error.fatal || /^(search console|Search Console)/i.test(error.message) ? 2 : 1);
  });
