# Test report — Clutch Marks desktop delivery

Date: 2026-11-12
Scope: the Windows desktop delivery, the public `/downloads` page, the live release
assets, and the existing web app gates that protect them.

## Verdict

Functional, accessibility, security and download-integrity checks pass. Two
limitations remain and are not being reported as passes:

1. Lighthouse mobile LCP is **2.8 s** on the live page and **3.6 s** on the local
   preview, above the 2.5 s target. The live Convio browser check measured LCP
   1.5 s at 390 px, so the two tools disagree; the Lighthouse miss is recorded.
2. Firefox and WebKit were **not** tested. The Playwright Firefox download stopped
   at 43 MB with no `firefox.exe`; WebKit was never installed. Chromium is the only
   cross-browser result below.

No critical or high security finding is open.

## Production deployment

- Main commits: `5003fc9` (download page), `dbaea6e` (owner-author deploy retry),
  `7708ff4` (CSP hash), `ee8035c` (Pages-worker mirror), `64ecbca` (Google
  sign-in stylesheet and the unsupported `usb` policy).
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

- axe at 390 and 1440: **0 violations**.
- Focus order is anchors only; the visible focus ring uses the shared
  `focus-visible` treatment.
- Lighthouse accessibility: **1.00** (local and live).
- Linkinator on the final local build: **67 links, all 200**.

## Performance

Lighthouse 12.8.2, mobile, four categories:

| Run | Performance | Accessibility | Best practices | SEO | FCP | LCP | CLS | TBT |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Local preview | 0.81 | 1.00 | 1.00 | 1.00 | 2.4 s | 3.6 s | 0 | 290 ms |
| Live `clutchmarks.study` | 0.85 | 1.00 | 1.00 | 1.00 | 2.1 s | 2.8 s | 0 | 290 ms |

The page is client-rendered; the LCP paragraph waits for the app bundle. That is
the existing architecture, not a regression introduced by `/downloads`.

## Build and tests

| Check | Result |
| --- | --- |
| `npm run typecheck` | exit 0 |
| `npx vitest run --maxWorkers=2` | **985/985 in 97 files**, exit 0 |
| `npm run build` | exit 0; 2,759 pages verified (2,747 indexable, 12 noindex) |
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

- **LCP target:** 2.8 s live / 3.6 s local versus 2.5 s. Not claimed as a pass.
- **Cross-browser:** Chromium only. Firefox/WebKit browser download did not
  complete, so no Firefox or WebKit result is claimed.
- **Code signing:** installer is unsigned and the release gate correctly refuses a
  signed-release claim without a certificate.
- **Build warning:** `[check:css]` resolves all 1,859 classes but skips its
  indirect pass with an internal Tailwind compatibility warning; the direct check
  exits 0. Not introduced by this delivery.
- **Full lint:** `npm run lint` still has 14 unrelated pre-existing errors; it was
  not used as a delivery gate.
- **Historical scan:** the weekly security scan remains red because of inert
  historical matches in `.cloud-attachments`; the two live shared secrets were
  rotated and the old digest returns 401.
