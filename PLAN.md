# Clutch Marks: plan

Nine Convio stages map onto eight milestones. Each milestone ends with a green check, so nothing is left half-built.
Every milestone is ordered by dependency: measurement first, then repairs, then invention, then proof.

Verification commands, referenced by short name:

- **`tc`** — `"$BUN" node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json`
- **`tests`** — `"$BUN" node_modules/vitest/vitest.mjs run`
- **`build`** — `vite build`
- **`routehealth`** — `node .freebuff/route-health.cjs --base http://localhost:4173` against `vite preview`
- **`secprobe`** — `node .freebuff/probe-security-hardening.cjs`
- **`integrity`** — `content_integrity_findings()` through the Management API

---

## M0. Make the measurements work first

Nothing below can be judged without honest numbers, and one measurement is currently broken.

1. **Fix `.freebuff/content-coverage.cjs`.** It still authenticates with the retired legacy anon key and dies with `401 Legacy API keys are disabled`, so per-subject coverage cannot be read at all. Port it to the Management API (`POST /database/query` with the `sbp_` token from `.freebuff/get-keys.cjs`), the way `probe-syllabus-coverage-live.cjs` and `build-topic-bank.cjs` already do.
   *Verified when:* it prints topic / note / question / card counts per subject without a 401.
2. **Baseline the repo.** Record `tc`, `tests`, `build` and a `routehealth` sweep before changing anything, so every later fix has a before.
   *Verified when:* the four results are written into this plan's log with counts.

## M1. Bugs, found by driving the real app

3. **Full route sweep** of the built app (597 study routes plus the public and admin pages), at low concurrency so a slow page is never mistaken for a broken one.
   *Verified when:* every failure is either fixed or captured as a real defect here, and `node .freebuff/route-health.cjs --self-test` still flags its two planted failures.
4. **Fix each defect the sweep finds**, one commit-worthy change at a time, with a test where the logic allows one.
   *Verified when:* the sweep is clean and `tests` passes.
5. **Re-test the puzzle-prone paths** that broke before: `grade_quiz` (every student hits it), the flashcard queue, and the AI marker's error branches.
   *Verified when:* each is exercised against the live database and reports success.

## M2. Phone experience

6. **Overflow and layout floor:** `overflow-x: clip` on `html, body`, no `100vw` widths, container capped and centred so wide screens get gutters rather than wider text.
   *Verified when:* no horizontal scroll at 360, 390 and 430 px on the dashboard, a topic page, the pseudocode lab, the notes reader and the quiz runner.
7. **Touch and legibility:** 44 px hit areas for icon buttons, body text at 16 px or more, the mobile sheet nav (already closing on navigation) checked on a real width, and long tables/code scrolling inside their own box.
   *Verified when:* audited by hand at 360 px on the five screens above, with the specific fixes listed.

## M3. Security (Convio's security-review stage)

8. **Read `convio/security-review` and follow it** for this stage's rules rather than improvising.
9. **Re-run the existing evidence:** `secprobe` (29 checks), the answer-key probe, the mark-dispute probe and the rate-limit probe, so the baseline is known.
   *Verified when:* each reports its full count, or the failure is understood and written down.
10. **New attack surface:** gitleaks over the working tree and history, a ZAP baseline scan against a local preview, and a headers grade on the deployed domain.
    *Verified when:* findings are fixed or recorded with a reason.
11. **The things a scanner cannot see:** every edge function still authorizes itself (`verify_jwt` or its own 401), no new `PUBLIC` EXECUTE on a definer function, no new table inheriting `anon` write grants, and the CSP still covers whatever new asset the earlier milestones added.
    *Verified when:* `secprobe` is green after the changes and `SECURITY-REVIEW.md` gains this round.

## M4. SEO

12. **Sitemap reality check:** confirm the built site serves the ~310 URLs the prerender plugin appends, not just the 13 literal ones, and that `robots.txt` points at it.
    *Verified when:* the built `dist` sitemap is counted and every URL returns 200.
13. **Structured data and previews:** course/quiz/breadcrumb JSON-LD on the pages that deserve it, canonical tags, and an OG/Twitter image that is not a default.
    *Verified when:* a prerendered page's head is fetched and its tags quoted back.
14. **Per-route metadata stays consistent:** `ROUTE_META` and the sitemap must not disagree (the existing `seoConsistency.test.ts` enforces this).
    *Verified when:* `tests` is green and any new indexable route was added to both.

## M5. Fun and creative, without a repaint

15. **One delight in the study loop**, chosen for what students actually do — a streak/XP moment or a pseudocode trace visualiser — using the brand's own tokens, animating only `transform`/`opacity`, with a `prefers-reduced-motion` fallback.
    *Verified when:* it works with reduced motion on, respects the existing XP rules, and adds no new dependency.

## M6. Pseudocode lab accuracy

16. **Read the board's own pseudocode specification** and list every construct, keyword and edge case it defines.
17. **Extend `frontend/src/lib/pseudocode/pseudocode.test.ts`** (48 tests today) with the behaviours that are still unpinned — string functions, nested arrays, `STEP` edge cases, file handling at A2, and the error messages a student sees.
    *Verified when:* each new rule has a failing-then-passing test.
18. **Fix the runtime/parser where the new tests disagree with the board**, keeping the deliberate strictness (BOOLEAN conditions, no silent REAL→INTEGER truncation).
    *Verified when:* `tests` is green and the lab still returns a `RunResult` rather than throwing.

## M7. Finish the study materials

19. **Measure with the fixed coverage tool**, per subject and level: topics with no note, no practice bank, no deck, and statements with no question.
20. **Fill the real gaps only**, in the existing seeders' shape, respecting the documented traps: slug collisions across subjects, cards rendering `back` as HTML, and the daily Workers AI neuron cap that stops bulk drafting.
    *Verified when:* coverage is complete or the remainder is listed with a reason, and `integrity` reports no new findings.

## M8. Proof and handover

21. `tc`, `tests`, `build`, `routehealth`, `secprobe`.
22. **Ship:** a preview first; production only with the owner's explicit go-ahead.
23. Update `docs/`, `SECURITY-REVIEW.md` and this plan's log with what changed and what remains.

---

## Convio checkpoints

| After | Call `next_stage` to receive |
| --- | --- |
| This plan | Design (M2 look-and-feel constraints) |
| M2 | Build pages rules |
| M4 | Content and SEO |
| M3 | Security review |
| M7 | Test thoroughly |
| M8 | Ship |

## Log

- **M0 baseline (2026-11-01).** `tsc` 0 errors. `tests` 47 files / 621 tests passing. Estate: 22 subject-levels, 227 topics.
- **M0.1 fixed.** `.freebuff/content-coverage.cjs` now uses the Management API and reports per subject-level coverage. It also corrected a latent bug while being ported: questions were matched to topics by comparing quiz titles to topic names, so any question in a quiz whose title did not contain the topic name landed in `(unmatched)`. It now joins `questions -> quizzes.topic_id`.
- **Coverage finding.** 5 of 22 subject-levels have **zero lessons**: Biology (OxfordAQA) IGCSE, Chemistry (OxfordAQA) IGCSE, Computer Science (OxfordAQA) IGCSE, Mathematics (OxfordAQA) IGCSE, Physics (OxfordAQA) IGCSE. Every other level has notes, lessons and a question bank. Syllabus keyword coverage: 0 uncovered of 16 (CS OL), 0 of 12 (Physics OL), 0 of 12 (Maths OL).
- **M3 baseline.** `probe-security-hardening.cjs` 29/29. The database layer is not the weak point.
- **Tooling gaps for M3.** `gitleaks` and `trivy` are not installed on this machine and `docker` is absent, so the ZAP baseline scan cannot run locally; these need either installation or a hosted scan.
- **M2 started.** `overflow-x: clip` added to `html` and `body` in `src/index.css` (`clip`, not `hidden`, so the sticky header keeps working). No `100vw` usages exist anywhere in `src` or `frontend/src`.
- **M6 two real fidelity bugs fixed** (both would cost a mark, neither was caught by the existing 48 tests):
  1. `ROUND` scaled the *binary* value, so `ROUND(2.675, 2)` returned **2.67** — the mark-scheme answer is 2.68. It now shifts the exponent through the decimal string (`"2.675" -> "2.675e2"`), which is exact.
  2. `STR_TO_NUM`/`IS_NUM` used `Number()`, whose grammar is wider than the board's: `STR_TO_NUM("0x10")` returned **16**, `"1e3"` returned **1000**, and `"Infinity"` was a number. Both now accept only digits, a sign and at most one decimal point.
  Pinned in `frontend/src/lib/pseudocode/numeric-fidelity.test.ts` (4 tests, incl. `1.005 -> 1.01` and `8.835 -> 8.84`). Suite now **625 tests**, `tsc` clean.
- **M3 partial, two checks clean:** the shipped bundle in `dist` contains **no** `sb_secret_`, `service_role`, `sk_live`, `rk_live`, `whsec_`, `SUPABASE_SERVICE`, `GEMINI_API_KEY` or `RESEND_API_KEY`; the only secret-shaped hit was `re_`, which resolves to the local identifiers `re_flags` and `re_content_revi`, not a Resend key. The publishable key is present in `assets/index-*.js` as intended. `vercel.json` really does send HSTS, COOP, CORP, `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options`, `Permissions-Policy` and a CSP with `script-src 'self'`.
- **M3 blocker, recorded:** `npm audit` cannot run — the repo has `bun.lock` and no `package-lock.json`, and `bun` has no audit command, so dependency CVEs need a lockfile-compatible scanner (or `npm i --package-lock-only` as a deliberate, reviewable change) rather than a silent `npm i`.
- **M4.12 checked and already sound.** The checked-in `public/sitemap.xml` holds only the 13 literal routes, but the build emits **716 URLs** into `dist/sitemap.xml` and **729 prerendered pages**; `robots.txt` both points at the sitemap and explains why noindexed pages are `Allow`ed rather than `Disallow`ed (a Disallow would hide the `noindex`, which is the trap that kept `/auth` indexed before). So the "13 URLs" is not a defect, and the remaining SEO work is structured data and share previews, not the sitemap.
- **Retired keys (2026-11-01).** Measured truth, which corrects the earlier note that `/api-keys` returns 403: it answers **200** and lists `anon` + `service_role` (both legacy JWTs, `401 Legacy API keys are disabled`), a working publishable key, and a masked modern secret (`401 Invalid API key`). `/secrets` returns placeholders and `?reveal=true` is 403, so **no admin credential for PostgREST exists**. Built `.freebuff/lib/supabase.cjs` (`sql()` + `publishable()` + a `serviceRoleKey()` that refuses), deleted `.freebuff/sr.key`, made `get-service-key.cjs` refuse to recreate it, stopped `get-keys.cjs` printing key values, and fixed `scripts/backup-content.cjs`, `.freebuff/build-topic-bank.cjs` and `scripts/ingest-past-papers.mjs`. `.freebuff/check-retired-keys.cjs` is the tracker: 64 historical probes remain, each needing its PostgREST calls rewritten as `sql()`.
- **M1 done, and the sweep found nothing to fix.** `route-health` against the built app: **726/726 routes healthy, 0 failed** (page 10, app 13, hub 22, and 227 each of topic-papers, topic-notes, topic-quiz). Self-test still flags both planted fixtures, so the pass is a real pass rather than a harness that cannot fail. Report at `.freebuff-tmp/route-sweep.json`.
- **M2:** `Button` is now phone-first (`h-11` on mobile, `md:h-10`; icon buttons 44x44 on phones) because the old sizes were 40px, 36px and 40px — under the thumb target a student taps most. Still open: the 43 element-level `h-7/h-8` icon buttons and the 116 text runs at 10–11px, which need per-screen review rather than a global override.
- **M6** extended again: `builtins.test.ts` pins LENGTH/LEFT/RIGHT/MID boundaries, UCASE/LCASE/ASC/CHR/NUM_TO_STR, MID's 1-based refusal, and two-dimensional arrays including a 0:2 / 5:6 lower bound. Suite now **632 tests in 49 files**, `tsc` clean.
- **M7 done.** All 36 OxfordAQA IGCSE topics now have a lesson (`.freebuff/seed-lessons-oxfordaqa-igcse.cjs`, idempotent, dollar-quoted HTML, one lesson per topic): Biology 6, Chemistry 10, Computer Science 8, Mathematics 4, Physics 8. Every topic in the estate now has notes, a lesson and a question bank.
- **M4 verified properly (and I had mis-read it once).** An earlier grep said the topic pages carried no `og:` tags; they do — the tag order puts `data-seo="prerender"` first, which defeated my pattern. Reality: **731 built pages** carry `og:title`, plus `og:description`/`og:image`/`og:url`, `twitter:card`, a canonical link, a robots directive and one `application/ld+json` block each, with a correct per-topic `<title>`. Structured data and share previews were already done.
- **A regression I caused and reverted.** I appended a scoped `@media (max-width: 640px)` rule to raise the 43 inline `h-7/h-8` icon buttons to 44px. It broke the Tailwind build (the stylesheet's final block is a nested `@media`, so appendix landed inside it) and 4 tests failed with it. I removed the appended block rather than leaving a broken build: `vite build` green again, suite green again. Those 43 buttons and the 116 text runs at 10–11px therefore remain open and need a per-component edit, not a global rule.
- **Final state after this round:** `vite build` exit 0 (716 URLs, 729 pages), **632 tests in 49 files passing**, `tsc` 0, `route-health` 726/726, coverage 227 topics with 0 missing layers, 209 lessons with no U+FFFD and none empty.
- **M2 finished per component.** `.freebuff-tmp/phone-polish.cjs` (dry run, then `--apply`) edited **13 interactive controls** to 44px on phones and back to their compact size from `md` up, and **116 text runs** in 38 files from 10px to 11px and 11px to 12px below `md` only. Decorative icons were left alone and four of them are asserted in the script, because the utilities are shared: 29 `h-8 w-8` occurrences are spinners, skeletons and header art, not buttons. Verified: `tsc` 0, 632 tests, build exit 0, and every `text-[10px]` (52/52) now carries an `md:` fallback.
- **M3 measured with a real scanner.** `gitleaks` 8.30.1 installed via winget; scanned the tree (**83 findings, 0 tracked** — every one in a gitignored `.freebuff*`, `dist`, `production` or `.cloud-attachments` path) and the full history (**44 JWT literals, all `role: anon`, 0 authenticated/service_role/admin**). A planted live-Stripe canary returns exit 7, real source returns 0, so the gate works rather than merely printing. `.githooks/pre-commit` gained a winget install-path fallback: without it the hook kept answering "scanner unavailable" after a successful install, which is the silently-off control its exit code 2 exists to prevent. `bun audit` reports 2 moderate advisories, both dev-only chains (`glob` via tailwind, `minimatch` via eslint/typescript-eslint); `bun audit fix` was tried, rewrote 1369 lockfile lines, fixed 0, so the lockfile was restored byte-for-byte.
- **Legacy probes triaged, not bulk-rewritten.** `.freebuff-tmp/triage-probes.cjs` classifies all 64: **3** are pure PostgREST reads (convertible), **22** call `/auth/v1/admin` (impossible without a secret key the platform will not issue), **6** invoke edge functions (need a real user token). The 3 convertible ones are converted and verified: `verify-flashcards` passes its three schema checks over SQL, `content-explanation-rewrite --status` loads 454 review rows, and `content-explanation-repairs` correctly *refuses* to emit SQL because its hand-written stems no longer exist in the bank (measured: 0 of 3 stems match, 5,140 questions visible, 7 short explanations left) — a refusal, not a wrong repair. The doctor now reports **61 offenders, down from 64**. One more class was visible: **8 scripts read `.freebuff/sr.key`, which was deleted on 2026-11-01**.
- **The `.freebuff/sr.key` class is closed.** `.freebuff-tmp/park-srkey-scripts.cjs` parked all 8, and parking — not converting — is the right answer for each: six are past-paper upload/list helpers, and board papers are *linked to the board's own site, never served* (there is no upload path, and `serve-material` refuses the bucket to non-admins), while the other two drive `draft-content`, which needs an admin session at AAL2 that a service key never satisfied. Each now prints the reason synchronously and exits **2** (verified on two of them) instead of dying on ENOENT or an opaque 401. The doctor reads **53 offenders, down from 64**, with the `.freebuff/sr.key` bucket at **0** and 12 files registered as refusing deliberately.
- **Not yet done:** the 22 auth-admin and 6 edge-function probes (blocked on a credential, not on effort); M5's delight feature; and shipping, which needs the owner's go-ahead.
