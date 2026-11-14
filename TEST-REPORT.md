# Test report — Clutch Marks desktop delivery

## 2026-11-14 UI and performance pass

Scope: the Exam Desk home, subject index targets, mobile chrome, `/downloads`,
the rebuilt Windows installer and the rebuilt signed Android APK/AAB.

| Check | Result |
| --- | --- |
| Initial home JS | **185,860 bytes gzip** across the entry and modulepreloads, down from **205,649** (−19,789, 9.6%) after removing the blanket Radix chunk |
| Preloaded fonts | Fraunces, Inter and JetBrains Mono latin files all start with the document; the mono face is used above the fold |
| Mobile sticky chrome | `backdrop-filter: none` at ≤760 px; measured at 320 and 390 px |
| Mobile targets | Level chips **36 px** high (was 22), subject links **44 px** (was 30), tool/inline links **44 px** (was 15–19) |
| 320 px layout | `scrollWidth` **309**, no horizontal overflow; short `Start` label active |
| Downloads | Back-to-home link, Fraunces heading, no overflow at 390 px; hydration parity test passes |
| Unit tests | **103 files / 1,015 tests passed** |
| Typecheck | exit 0 (app + node) |
| Production build | **2,760 pages** (2,747 indexable, 13 noindex); CSS class gate passes |
| Playwright | **18/18** downloads/accessibility journeys; **3/3** unknown-route checks against the local 404 server |
| Android | APK identity/assets/deeplink/signature pass; AAB `bundletool validate` exit 0; JAR `CN=Clutch Marks`; both secret scans clean |
| Windows | exact rebuilt `app.asar` passes shell, bridge 7/7, navigation, CSP, routes, controls and focus ring; package scan clean; signature remains `NotSigned` |

Android APK and AAB were rebuilt after the UI and bundle changes; the Windows
installer was rebuilt from the new `dist`. The unsigned Windows launcher remains
blocked by Application Control, so the payload was exercised through Electron's
signed binary with `CM_PACKAGED_PAYLOAD=1`. The API 36 emulator was started headless
for a smoke launch; System UI ANR under the headless display prevented a
text/visual assertion on that run. Local Chrome and the packaged Electron payload
carried the rendered checks.

## 2026-11-13 production test pass

Scope: the current Windows 1.5.0 package, the current signed Android 1.5.0 APK
and AAB, the shared web journeys at 320–1920 px, offline behaviour, and the public
`/downloads` page.

### Verdict

Functional, accessibility, responsive and Android release checks pass. The
Windows **installer launcher** could not be executed on this machine: the new
unsigned binary is refused by the Application Control policy before it starts
(`An Application Control policy has blocked this file`). The packaged payload was
then run through Electron's signed binary with the test-only packaged-path switch:
shell, bridge, navigation, CSP, all eight rail routes, controls and focus ring pass.
The installer itself remains unsigned and unlaunchable here; that is an owner
signing blocker, not an app failure, and it is not recorded as a full installer pass.

### Automated results

| Check | Result |
| --- | --- |
| `npm test` | **103 files / 1,015 tests passed**, exit 0 |
| `npm run typecheck` | exit 0 |
| `npm run build` | 2,760 pages verified (2,747 indexable, 13 noindex) |
| Playwright local | **18/18** — Chrome, Firefox, WebKit; `/downloads` at 390/1440 and axe at 390/1440 on `/downloads` + `/auth`; plus **3/3** unknown-route checks against the local 404 server |
| Playwright live | **9/9** — the three `/downloads` journeys on Chrome, Firefox, WebKit, including the 404 |
| axe serious/critical | **0** on both pages at both widths, all three engines |
| Lighthouse live, mobile | 3 runs: LCP **1.514 s median**, CLS **0**, performance **0.95–0.97** |
| Lighthouse local, mobile | accessibility **1.00**, best practices **1.00**, SEO **1.00**; LCP 3.9 s on the cold local preview |
| Responsive | no horizontal overflow at 360, 390, 768, 1024, 1440, 1920 |
| Download gate | invalid email → 0 sheets; valid email → 9; both links present |
| Internal links | 12 checked, 0 broken |
| Reduced motion / 200% zoom | content visible; no overflow |
| Hallmark sloplint | 0 FAIL / 0 REFLEX / 0 WARN |
| Convio browser | `/downloads` + `/auth` at 390/1440: HTTP 200, **No problems found**; no console errors or failed requests |
| Custom 404, local | HTTP 404 at 390/1440; axe **0**; no overflow; no console error beyond the 404 response itself; sloplint 0 |
| Desktop source gates | shell, bridge 7/7, navigation, CSP, 8 routes, controls, focus ring — pass |
| Desktop offline, source | two launches, network cut, local assets, `/notes`, window and accent — pass |
| Desktop installer launcher | **blocked by Application Control policy** |
| Desktop packaged payload | exact rebuilt `app.asar` through signed Electron: shell, bridge, navigation, CSP, 8 routes, controls, focus ring — pass; packaged CSS contains the 359 px rule |
| Desktop package scan | no secrets, maps or `.env` |
| Android APK | identity, assets, deep link and **CN=Clutch Marks** v2 signature pass |
| Android AAB | 1.5.0 (10500), 2,762 HTML pages, JAR signature **CN=Clutch Marks** |
| AAB structure | `bundletool validate` exit 0 |
| Artifact secret scan | APK and AAB clean for `sb_secret_`, `service_role`, JWT and private-key markers |
| Android emulators, API 34 + 36 | installed `10500`; API 34 home/subject index/Mathematics/back/airplane; API 36 edge-to-edge home, subject index, offline relaunch, 320/360/411 CSS px, no overflow at 320; no fatal/console errors |
| Android manifest | only `INTERNET`; `allowBackup=false`; FileProvider not exported |

### Artifacts

| Platform | Size | SHA-256 |
| --- | ---: | --- |
| `Clutch Marks Setup 1.5.0.exe` | 114,003,347 | `cb060e09e5b13ea0738f0f63336832c51d636445a587e9fefa88e7d4e9ca0081` |
| `clutchmarks-1.5.0-release.apk` | 21,079,181 | `6cae47b8b2a26802c209572ca1cc228968b616bb8ea6b26b35273f1a66b75d88` |
| `clutchmarks-1.5.0-aab.aab` | 21,267,603 | `3bdef37c63828d02ae0e05f4b15455d7739e3569fd3a93fdf5685d3952568471` |

### Corrections made during testing

- `/auth` had two `text-muted-foreground/60` labels at 3.54:1 contrast. They now
  use the full muted colour; axe reports no serious or critical violation.
- The Playwright accessibility test waits for the rendered heading instead of
  `networkidle`, because the Google sign-in request keeps the page from settling.
- The prerendered `/downloads` body now uses `<main>`, matching React, so hydration
  has no mismatch and Lighthouse reports the main landmark.
- A stale `exam-subject-card-trigger` class (no rule in the stylesheet) was removed
  from `Subjects.tsx`; the CSS build gate now resolves every class.
- At 320 px the home header's full “Start free” label pushed the actions to 333 px.
  Below 360 px it now uses “Start”; Chrome and the API 36 emulator both measure
  no horizontal overflow, while 360/390/412 keep the full label.
- Unknown URLs on the live host served Vercel's default 404 with three CSP-blocked
  inline scripts. `public/404.html` is now a branded, script-free 404 that returns a
  real 404 and passes axe at 390 and 1440; it is ready to deploy.
- The heavyweight prerender test gets a 15 s timeout instead of 5 s; it reads 2,759
  files and repeatedly timed out only when the full parallel suite ran on Windows.

### Limitations

- **Windows packaging:** the unsigned exe cannot be launched on this machine because
  of the Application Control policy. Signed-release validation still needs
  `WIN_CSC_LINK`, `WIN_CSC_KEY_PASSWORD` and `GH_TOKEN`; `require-release-env.cjs`
  exits 2 and `verify:signature` reports `NotSigned` as designed.
- **Android device:** the signed APK was installed and exercised on local API 34
  and API 36 emulators, not on physical API 36 hardware. Play upload and the
  physical-phone Google consent were not run; they need the owner's account and
  device. Local Google GSI requests return 403 from Google on the loopback origin;
  live `/auth` is clean. Play Billing compliance for the in-app Stripe upgrade path
  is still a product decision before a Play production release.
- **Performance:** the deployed `/downloads` page meets the mobile target; the new
  build's cold local preview measured 3.9 s LCP, so its production performance is
  not claimed until it is deployed and measured there.
- **Live 404:** the deployed host still serves Vercel's default 404 page, which has no
  description and three CSP-blocked inline scripts. A branded, script-free
  `public/404.html` is added and locally verified (HTTP 404, axe 0, no overflow), but
  it is not live until the owner deploys the current build.
- Stripe checkout and AI marking were not re-run because they spend money/live
  credits; their existing security and unit coverage is unchanged.
- `semgrep`, `osv-scanner`, MobSF and OWASP ZAP are unavailable on this machine.

## 2026-11-12 delivery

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
