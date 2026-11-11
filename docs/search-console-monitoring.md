# Search Console monitoring

`scripts/search-console-snapshot.cjs` records what Google reports for the site and
fails when a number moves the wrong way. It runs daily from
`.github/workflows/seo-search-console.yml` (05:41 UTC) and can be run by hand.

Everything else in the SEO tooling — the sitemap audit, the index directives, the
prerendered bodies — reads the build. This is the only check that reads the
result.

## What it records

Per run, one JSON snapshot (`seo/search-console/<date>.json`, plus `latest.json`):

| Field | Source | Why |
| --- | --- | --- |
| `search.current`, `search.previous` | `searchAnalytics/query`, dimensions `[]` | impressions, clicks, CTR (recomputed, never averaged) and impression-weighted position for the last and previous 28 days |
| `search.byDate` | `searchAnalytics/query`, dimension `date` | the daily series, so a single collapsed day is visible |
| `sitemaps[]` | `sitemaps` list | submitted/indexed counts, errors, warnings, pending, last submitted/downloaded |
| `sitemapFile.urls` | `dist/sitemap.xml` when present, else the live `<property>sitemap.xml` | what the site publishes now, to compare against what Google last read |
| `coverage` (only with `--inspect N`) | URL Inspection API | per-URL verdict and coverage state for an evenly spread sample |

### Coverage is per URL, not a number

Search Console has **no bulk coverage endpoint** — the Index Coverage report in
the UI is not in the API. The only coverage signal the API exposes is
`urlInspection/index:inspect`, one URL at a time, quota-limited to 2,000/day. So
`--inspect 25` samples 25 URLs evenly from the sitemap and records each verdict
(`PASS` / `FAIL` / `NEUTRAL`) and `coverageState` (e.g. "URL is unknown to
Google"). Treat it as a sample, and remember `NEUTRAL` for a page Google has
never fetched is the state sitemap-only pages sit in — which is exactly what the
internal-linking work is meant to fix.

The sitemap's `indexed` counter is reported as-is. Google leaves it at `0` for a
plain sitemap, so `0` there is **not** evidence that nothing is indexed
(measured 2026-11-10: 885 submitted, `indexed: "0"`, 0 errors).

### Which sitemap the URL list comes from

`public/sitemap.xml` in the repo is **not** the published sitemap: it is a
13-entry list of the canonical top-level routes, while the build writes 1,007
URLs into `dist/sitemap.xml`. Comparing the submitted count against the committed
file would report a permanent ~98% lag on a healthy site, and `--inspect` would
sample that file's 13 locs instead of pages. So the order is `--sitemap-file`,
then `dist/sitemap.xml`, then the live `<property>sitemap.xml` over HTTP (no
credential needed; a sitemap index is expanded one level). `--sitemap-url` points
the fetch elsewhere. If no source can be read the check becomes a warning and
`--inspect` samples nothing — a missing URL list must not read as a regression.

## The rules

Default thresholds, all overridable:

| Rule | Finding (exit 1) |
| --- | --- |
| No sitemap submitted | always |
| Sitemap errors > 0 | always |
| Last download older than 7 days (`--max-sitemap-age`) | yes; never-downloaded is a warning |
| Impressions fall more than 25% (`--max-drop`) | only when the previous window had ≥ 100 (`--min-impressions`) |
| Clicks fall more than 25% | only when the previous window had ≥ 20 (`--min-clicks`) |
| Submitted count > 10% behind the build's sitemap | warning; finding with `--strict` |
| Sampled URL not indexed | named in the finding |
| Fewer than 90% of the sample indexed | yes |
| Baseline comparisons (`--baseline`) | impressions drop, sitemap errors up, submitted down, indexed sample down |

The floors matter. On 2026-11-10 the previous 28 days had **no rows at all** —
54 impressions and 19 clicks all fell inside the current window — and a naive
percentage rule would either divide by zero or call a brand-new site a collapse.

Exit codes: `0` clean, `1` regression, `2` could not measure (no credential,
credential refused, property not accessible, network failure). `2` is never a
pass, matching `nightly-drift.yml`.

## Credentials

Nothing secret is committed. The script tries, in order:

1. `GSC_ACCESS_TOKEN` — a short-lived token, e.g. `gcloud auth print-access-token`.
2. `GSC_REFRESH_TOKEN` + `GSC_CLIENT_ID` + `GSC_CLIENT_SECRET` — an OAuth client.
3. `GSC_SERVICE_ACCOUNT_JSON` — service-account JSON, inline or a file path;
   `GSC_DELEGATED_SUBJECT` if it uses domain-wide delegation.

The identity also has to be **added to the property** in Search Console
(Settings → Users and permissions). API access alone returns an empty property
list, and the script says so rather than reporting zero traffic.

`GSC_SITE_URL` is the property string and must match exactly — for this site,
`https://clutchmarks.study/` (URL-prefix property, trailing slash included). A
near miss silently returns no data, so the script verifies the string is in the
credential's property list before querying anything.

In CI, set the secret as `GSC_SERVICE_ACCOUNT_JSON` (or the trio) and optionally
`GSC_SITE_URL` as a repository variable.

## Running it

```bash
# Record and check (the scheduled mode)
node scripts/search-console-snapshot.cjs --check --inspect 25

# Prove the rules still fire, offline
node scripts/search-console-snapshot.cjs --self-test

# Re-evaluate a saved snapshot without calling the API
node scripts/search-console-snapshot.cjs --from-json seo/search-console/latest.json

# Compare against a snapshot downloaded from an earlier run's artifact
node scripts/search-console-snapshot.cjs --baseline path/to/2026-11-01.json

# Record only, no regression exit code
node scripts/search-console-snapshot.cjs --no-check

# Machine-readable
node scripts/search-console-snapshot.cjs --json
```

`npm run seo:search-console` is the same as the first line.

Snapshots are gitignored: the daily job uploads them as a workflow artifact
(400 days) and writes the numbers into the job summary, so the trend is visible
in Actions without committing a file every day.

## Baseline, 2026-11-10

- Property `https://clutchmarks.study/`, owner access.
- Last 28 days: **54 impressions, 19 clicks, CTR 35%, average position 12.1**.
- Previous 28 days: no rows (the site was not being shown).
- `sitemap.xml`: **885 submitted**, `indexed: "0"`, 0 errors, 0 warnings, last
  downloaded the same morning.

The 885 figure is 12% behind the 1,007 URLs the build writes, which is why that
comparison is recorded: it means Google has not re-read the sitemap since the
site grew.
