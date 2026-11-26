# DeepSeek tasks: audit and execution plan

Source: the handwritten task list (23 lines, model names in brackets). This file
covers only the 12 lines marked **deep seek**, plus the DeepSeek half of
"Rotate leaked credentials". Lines marked Claude or self are out of scope.

Scope: the current workspace, `top-67-master` (branch `deepseek-tasks`), not the
`overhaul/ui-refresh` worktree. One task per run, in the order below, so each run
can be verified on its own.

Legend: **DONE** (already shipped, evidence below), **PARTIAL** (ships but an
acceptance point is missing), **OPEN** (no implementation), **DECIDE** (cannot be
built correctly without an owner decision).

## Status

| # | Handwritten task | Status | Evidence |
| --- | --- | --- | --- |
| 7 | theme-sync | DONE | `frontend/src/components/AppearanceSync.tsx` reads `profiles.theme/skin/accent`, writes local storage first (pre-paint `public/theme-boot.js`), pushes changes back to the account. `AppearanceSync.test.tsx` covers the round trip. |
| 8 | Mastery-sync | DONE | Mastery is computed server-side: `my_objective_mastery()` / `my_next_objective()` (`20261110130000_mastery_confidence_reads.sql`), read through `lib/objectiveMastery.ts` and `MasteryPanel`. No client-only mastery state to sync. |
| 10 | optimize loading speeds and sessions | PARTIAL | Sessions are enforced: `claim_live_session` / `my_session_state`, 14-day idle + 30-day absolute SQL guard, client poll in `lib/auth.tsx` + `lib/sessionCheck.ts`. Loading has no measured target or baseline. |
| 11 | Add Socials to side bar | DONE | `lib/socials.ts` + `AppSidebar` footer (`data-testid="sidebar-socials"`); Instagram and WhatsApp live, TikTok intentionally `null` until the handle exists, covered by `socials.test.ts`. |
| 13 | a limited time 50% discount | DONE | Stripe promotion code `CLUTCH50` (50% off the first payment, expires 25 Nov 2026) created in the live account; `allow_promotion_codes` added to `billing`; `/pricing` advertises it from `lib/promotion.ts` only while the window is open. Function deploy still pending. |
| 14 | Finish note; add next button and mark for review | PARTIAL | `NoteView` has "Next note" (`noteNavigation.ts`, tested) and a persisted "Review later" bookmark (`review_later`). There is no surface anywhere that lists the notes a student saved, so the mark cannot be acted on later. |
| 15 | progress bar for each note | DONE | `frontend/src/components/NoteProgressBar.tsx` mounted at `NoteView.tsx:329`, pure `lib/readingProgress.ts` with tests. |
| 17 | Rotate leaked credentials (DeepSeek half) | DECIDE | Legacy `anon`/`service_role` JWTs are disabled and probes confirm nothing moved; `docs/key-rotation.md` is the runbook. Three `service_role` JWTs still exist in git history (`.cloud-attachments/…`), which is a history-rewrite and dashboard decision, not code. |
| 19 | new Theme light dark Side bar Sync | DECIDE | One global theme state (`ThemeToggle`, `next-themes`) and account sync already exist; the sidebar has no theme control (removed by design). "Sidebar sync" has no defined behaviour to implement. |
| 20 | merge Progress and Mastery into one tab | DONE | `ProgressPage` owns URL-backed Overview/Mastery tabs; `/mastery` redirects to `/progress?tab=mastery`; shipped as changelog 1.5.0. |
| 21 | New ToS | DECIDE | `/terms` renders `TermsOfService` (`src/pages/Legal.tsx`), version `2026-11-09.1`. A "new" document is legal copy, not a code pattern: it needs the owner's intended terms. |
| 23 | Add one time pop up change log with disable | DONE | `ChangelogDialog` shows once per version (`shouldShowChangelog`), `ChangelogSettings` has the off switch, `changelog.test.ts` covers both. |

So: **6 done, 1 partial, 1 open, 4 need a decision.** Nothing here is a reason
to rebuild what already ships.

## Open work, broken down

Each task below is one run. A task starts only when its "Decision" line is
answered. Gates are draft because an undecided behaviour cannot have an honest
oracle.

### T1. Limited-time 50% discount (#13) - IMPLEMENTED

Decision: Stripe promotion code with an expiry window (owner, 2026-11-11).

Built: `frontend/src/lib/promotion.ts` is the only source of the code, the
percentage and the deadline (25 Nov 2026, 14 days). `Pricing.tsx` renders the
offer only while `activePromotion()` returns a value; `billing` sets
`allow_promotion_codes=true`, so Stripe validates the code and its expiry. In
Stripe: coupon `gfsBH0hD` (50% off, duration `once`, `redeem_by` 1795651199) and
promotion code `CLUTCH50` (`promo_1UaV6YQ3xk2ovSDMPacu7pVg`, same expiry). Both
connected Stripe handles retrieve that code, so they resolve to one account.

Still open: the `billing` function and the frontend need a deploy before the
live checkout offers the code field. No live checkout test has run.

Gates:

- `G1` A coupon id/window is configured in exactly one place and `/pricing`
  reads it. CHECK: grep for that constant; EXPECT: one definition, one import.
- `G2` Checkout for a discounted plan carries the promotion code (or
  `allow_promotion_codes=true`). CHECK: unit test on the `billing` request body;
  EXPECT: pass.
- `G3` After the window, `/pricing` no longer shows "50%" or the deadline.
  CHECK: test with a past end date; EXPECT: pass.
- `G4` No money is hardcoded in the page. CHECK: `check:css`-style lint or grep;
  EXPECT: prices still come from `lib/plans`.

### T2. New Terms of Service (#21)

Decision: what changes, and who writes the legal text? A rewrite needs the
owner's clauses (jurisdiction, subscription/trial, refunds, liability, age,
acceptable use). I can draft for review, but I will not invent binding terms.

Steps: diff the current `TermsOfService` against the intended changes; draft;
route the draft for owner review; bump `TERMS_VERSION` and `TERMS_LAST_UPDATED`
in `lib/legal.ts`; confirm the signup consent records the new version (PDPL);
update the changelog entry if the change is material.

Draft gates:

- `G1` The page renders every section the owner approved, no placeholder text.
- `G2` `TERMS_VERSION` differs from `2026-11-09.1` and the page date matches it.
- `G3` `auth` consent records the new version (`buildSignupConsent`).
- `G4` `legal` tests/typecheck pass.

### T3. Make "review later" actionable (#14)

Decision: is the missing piece a place to find saved notes, or did the line mean
an authoring-side review flag? If it is the student surface: add a "Review
later" filter/shelf in the notes library, fed by `review_later` (the reader
already writes it), with an empty state and a count.

Steps: read `Notes.tsx` fetch path (it must not re-fetch bodies); add the
filter without adding columns to the hot query; link from the reader after
saving; test the empty state and the filter.

Draft gates:

- `G1` Saving in the reader makes the note appear in the library filter.
- `G2` Unsaving removes it.
- `G3` Empty state names the next action, not just "none".
- `G4` The library query stays body-free (no `content` column).

### T4. Loading speed and sessions (#10)

Decision: which outcome is the task? Candidates: signed-in first paint on the
dashboard and notes library, the note reader open time, or session-expiry UX
(the session layer already works). Without a target, "optimize" cannot fail.

Recommended first move: measure, then fix the largest cost. Existing evidence:
the notes list was already cut from 4,427 KB / 44.7 s cold to 20 KB / 0.72 s;
`AppLayout` lazy-loads routes and the build prerenders 898 pages. The remaining
unknown is signed-in hydration and the mastery/progress RPCs.

Steps (measure-first): record cold and warm timings for `/dashboard`,
`/notes`, `/notes/:id` and `/progress`; identify the slowest fetch or render;
fix one cause; re-measure with the same method; keep the numbers in the report.

Draft gates:

- `G1` A baseline table exists with device, network, and cold/warm columns.
- `G2` One named cause is fixed, not a bundle of guesses.
- `G3` The same measurement after the change improves the target route, with
  the number in the report. No speedup is claimed without it.
- `G4` Session behaviour is unchanged: an expired session still signs out with
  the notice.

### T5. Rotate leaked credentials (#17, DeepSeek half)

Decision: credential rotation is an owner action in dashboards; the DeepSeek
part is the audit and the code/docs that remain. The history rewrite is
destructive and needs explicit approval.

Steps: enumerate every credential that has ever been committed (gitleaks
history), mark which are disabled (legacy JWTs are), which are live and must be
rotated (Gemini/Stripe/Supabase secret if exposed), and where the app reads
them. Produce a rotation checklist with owners. Do not print values.

Draft gates:

- `G1` Every historical finding is classified: disabled, live-and-rotated, or
  live-and-not-exposed.
- `G2` No secret value appears in the report or in git.
- `G3` `scripts/security-weekly.cjs` still classifies by role and its result is
  recorded truthfully (it is red while service_role history remains).
- `G4` Any history rewrite is listed as an owner decision, not performed.

### T6. Theme in the sidebar (#19)

Decision: the app already has one global light/dark state and account sync.
Options: (a) close as done, because the sidebar and header share `next-themes`;
(b) add a compact theme switch to the sidebar that drives the same state;
(c) "sidebar sync" meant something else, such as remembering collapsed state.
Recommend (a) unless the owner wants a second control.

If (b): reuse `ThemeToggle`/`useTheme`, do not create a second source, keep the
header control, test that both controls agree, and respect the existing
`system` fallback.

## Execution order

1. T1 discount - implemented 2026-11-11; the `billing` deploy is the remaining
   step, plus a live checkout test with the code.
2. T2 ToS - owner chose a full draft for review; needs the owner's read before
   it ships.
3. T3 review-later: owner clarified the end-of-note buttons are the requirement,
   and they already exist. Close after a browser check.
4. T4 loading/session - owner chose measure-first.
5. T5 credential audit - owner chose audit plus checklist, no rewrite.
6. T6 theme sidebar - owner closed it as done.

## Guardrails

- The live Supabase DB is production; no destructive SQL without a rollback
  dry run and an explicit reason.
- No commit, push, or deploy unless asked.
- Keep the existing worktree's uncommitted changes; do not revert unrelated
  files.
- One task per run: implement, verify, report, then stop.
- Report checks that could not run as limitations, never as passes.
