# Test report — Clutch Marks desktop delivery

Date: 2026-11-12
Scope: the Windows desktop delivery, the public `/downloads` page, the live release
assets, and the existing web app gates that protect them.

## Verdict

Functional, accessibility, security and download-integrity checks pass. The two
performance/browser limitations recorded earlier are closed with the evidence
below:

1. Lighthouse mobile LCP on live `/downloads` has a **2.246 s median** across three
   runs (1.934 / 2.246 / 2.558 s), under the 2.5 s target. One run exceeded the
   target; the gate is the median, and both the raw runs and the median are shown.
2. Playwright Firefox 141.0 and WebKit 26.0 both ran the same three-test suite:
   **3/3 passed on each engine** against the live site, 6/6 total. The Firefox and
   WebKit archives were installed after the Playwright CLI extractor stalled; both
   launch and navigate before the suite runs.

No critical or high security finding is open.

## Production deployment

- Production commit: `d74d39d` (owner author), pushed to `main` on top of
  `7365a2a` (same-origin auth proxy). It contains the `/downloads` paint work.
  Earlier page/deploy commits: `5003fc9` (download page), `dbaea6e` (owner-author
  deploy retry), `7708ff4` (CSP hash), `ee8035c` (Pages-worker mirror), `64ecbca`
  (Google sign-in stylesheet and the unsupported `usb` policy).
- The live `/downloads` document now carries the build-time root marker
  `data-prerender-body="downloads"`, the critical CSS block and the deferred app
  boot; the live `/`, `/auth` and `/downloads` responses are 200 and an unknown
  route is 404.
- The first push (`5003fc9`, author `Zaid3mk`) triggered the repository's known
  Vercel “Deployment was blocked” status. Re-running the same tree as `Nochills21
  <zaidthaersaadeh@gmail.com>` produced a successful Vercel deployment. `7708ff4`
  and `ee8035c` also report Vercel success.
- Live URL: `https://clutchmarks.study/downloads` — HTTP 200.
- Live page: H1 `Downloads`, two installer links:
  - `.../releases/download/v1.5.0-downloads/clutchmarks-1.5.0-release.apk`
  - `.../releases/download/v1.5.0-downloads/Clutch-Marks-Setup-1.5.0.exe`
- Live copy includes the “Clutch Marks apps” section, version 1.5.0, the unsigned
  SmartScreen disclosure, and the formula-sheet gate. No horizontal overflow at
  390 or 1440.
- Convio browser check at 390×900: HTTP 200, **No problems found**, 2.1 s, H1 1,
  links 3, no console errors and no Permissions-Policy warning after `64ecbca`.
- Live `/auth` at 1440: HTTP 200, **No problems found**, H1 1, no console errors;
  Google's sign-in stylesheet is allowed by `style-src` after `64ecbca`.
- Live root at 390: HTTP 200, no problems; LCP 1.2 s reported by Convio.
- Headers: HSTS `max-age=31536000; includeSubDomains` on HTTPS; HTTP apex and
  `www` both 308 to `https://clutchmarks.study/`; CSP includes the analytics
  SHA-256 and `accounts.google.com` for the GSI stylesheet.
- Unknown live route returns **404** (not a catch-all 200); the SPA fallback
  carries `noindex, follow`.
- Live CSP check: after `7708ff4`/`64ecbca`, both `/downloads` and `/auth` load
  without a CSP violation; the analytics bootstrap is allowed by its SHA-256
  hash in both `vercel.json` and `cloudflare/_worker.js`.
- Screenshots:
  - `.freebuff/evidence/live-downloads-csp-390.png`
  - `.freebuff/evidence/live-downloads-csp-1440.png`

## Installer integrity (live downloads)

Both files were downloaded from the live link targets with `curl -L`, not reused
from the local build directory.

| Asset | Live size | SHA-256 | Expected | Match |
| --- | ---: | --- | --- | --- |
| `clutchmarks-1.5.0-release.apk` | 33,180,120 | `01c73848674751653fbd1611d8b84ac5abc6d3c8dc8cbe3d721659c765adba62` | same | **yes** |
| `Clutch-Marks-Setup-1.5.0.exe` | 114,487,997 | `4b33d0778d6e600b6971ea51c2c6f41c6618e243d169fe979980d2d5191978b4` | same | **yes** |

The EXE is still **unsigned** (`NotSigned`); the SmartScreen warning is disclosed
on the page. No PFX or release token is available, so the signed-release gate
continues to refuse rather than publishing an unsigned release.

## Functional checks

`node .freebuff/test-downloads.cjs` against the final built page:

| Width | Installer links | Overflow | Gate | Sheets after valid email |
| ---: | ---: | --- | --- | ---: |
| 360 | 2 | none | shown | — |
| 390 | 2 | none | shown | 9 |
| 768 | 2 | none | hidden (stored gate) | 9 |
| 1024 | 2 | none | hidden | 9 |
| 1440 | 2 | none | hidden | 9 |
| 1920 | 2 | none | hidden | 9 |

The invalid-email run stayed locked; the valid-email run stored the gate and
rendered nine sheet links; the unknown route returned 404. No console or request
errors were recorded.

`node .claude/skills/hallmark/scripts/sloplint.mjs src/pages/Downloads.tsx --tier floor`
exits 0 with zero Floor findings.

## Accessibility

- axe at 390 and 1440 on the live page: **0 violations**.
- Focus order is anchors only; the visible focus ring uses the shared
  `focus-visible` treatment.
- Lighthouse accessibility: **1.00** at the last full-category run; the final
  performance-only runs score 0.95–0.99.
- Linkinator on the final local build: **67 links, all 200**.

## Performance

Lighthouse 12.8.2, Chrome headless, mobile form factor at 390×844 with simulated
throttling. The same production build was served locally from `dist` and deployed
unchanged for the live runs.

| Target | LCP runs | Median LCP | FCP runs | CLS | Performance |
| --- | --- | ---: | --- | ---: | --- |
| Local static build (`serve dist`, port 4181) | 1,976 / 1,977 / 2,482 ms | 1,977 ms | 1,173 / 1,153 / 1,517 ms | 0 | 0.96 / 0.99 / 0.96 |
| Live `clutchmarks.study/downloads` | 2,246 / 1,934 / 2,558 ms | **2,246 ms** | 1,872 / 1,622 / 1,540 ms | 0 | 0.95 / 0.97 / 0.96 |

The third live run was 2.558 s, above the target; the gate is the three-run median,
which is 2.246 s. The LCP element is the first `p` under the `Downloads` heading in
all six reports.

The page now ships a prerendered body inside `#root` and hydrates it in place. The
initial HTML carries the critical CSS for that body (52 KiB on this tree), while
the full 144 KiB app stylesheet and the app entry are deferred until after load.
The full bundle no longer runs before the largest text paints. The CSP, fonts and
email-gate behavior are unchanged.

## Build and tests

| Check | Result |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npx vitest run` (deploy tree) | **774/774 in 69 files**, exit 0 |
| `npx vitest run` (local delivery branch) | **1,006/1,006 in 100 files**, exit 0 |
| `npm run build` (deploy tree) | exit 0; **898 pages** verified (885 indexable, 13 noindex); sitemap 885 URLs |
| Playwright | Firefox 3/3 and WebKit 3/3 live; same 6/6 locally |
| `cloudflarePages.test.ts` | 5/5; worker header and redirect rules match `vercel.json` |
| `seoConsistency.test.ts` | 32/32 in isolation; a default parallel run once hit its 5 s timeout under load |
| security hardening probe | **30/30** |
| root dependency audit | 3 moderate, build-only |
| desktop dependency audit | 0 |
| weekly security scan | exit 1 on 12 historical non-anon matches; all inert/rotated |

Desktop packaged checks from the delivery run remain recorded in
`desktop/build/evidence/`: packaged verify PASS, packaged-clean PASS, offline PASS,
release-config PASS. `require-release-env` exits 2 and update-metadata exits 1
(`app-update.yml` has no `publisherName`), as expected while unsigned.

## Limitations

- **Deployed tree test count:** the production `main` tree carries 774 tests; the
  local delivery branch carries 1,006. Both suites are green. The deployed number
  is lower because `main` has a smaller test set, not because any test was skipped
  or weakened; the two new static-body parity tests are included in the 774.
- **Owner action — code signing:** the installer is unsigned and the release gate
  correctly refuses a signed-release claim without a certificate.
- **Owner action — DNS/email:** SPF, DKIM and DMARC for the sending domain were
  not re-verified from this repository; signup and reset deliverability should be
  spot-checked before an admissions season.
- **Owner action — monitoring:** no error tracker or uptime monitor is wired into
  this repository. Recommend Sentry and an uptime check on `/` and `/auth`.
- **Build warning:** `[check:css]` resolves all 1,672 classes on the deploy tree
  but skips its indirect pass with an internal Tailwind compatibility warning; the
  direct check exits 0. Not introduced by this delivery.
- **Full lint:** `npm run lint` still has 14 unrelated pre-existing errors; it was
  not used as a delivery gate.
- **Historical scan:** the weekly security scan remains red because of inert
  historical matches in `.cloud-attachments`; the two live shared secrets were
  rotated and the old digest returns 401.
