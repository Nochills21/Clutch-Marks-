# Clutch Marks — UI/UX overhaul: plan

Stack confirmed from BRIEF.md (existing app, no migration): React 18 + Vite 7 + TS 5.8, Tailwind 3.4 tokens in `src/index.css`, shadcn/ui on Radix, React Router 7, Supabase (Postgres/Auth/Storage/RLS), Stripe Checkout + webhook, Vercel (local preview only). Docs checked via `convio/stack-catalog`; Vite/Vitest skills read. Setting aside: Stitch-to-dashboard flow (no Stitch screens exist), Web3 patterns, Apollo (TanStack Query is the data layer), Netlify/Sentry setup (not in scope).

Data model + permissions: unchanged. `profiles`, `user_roles`, `teacher_subjects`, curriculum tables, attempts/submissions, `subscriptions`, storage `homework-uploads/<uid>/…` + `past-papers` (linked, not served). Enforcement stays server-side: `has_active_plan`, `is_admin` (= role + AAL2), `lesson_bodies`/`note_bodies` returning no row = lock, answer-key column revoked from anon, `verify_jwt:true` or own 401 on edge functions.

Screens (37 in `src/pages/`): public Index/Pricing/Auth/PastPapers/Notes/Lessons/Downloads/Legal/Pseudocode/CommandWords; student Dashboard/Subject/Topic*/Quizzes/Practice/Flashcards/AiMarker/Homework/Leaderboard/Heatmap/Mastery/Progress/ExamPlan/StudyPlanner/Settings/Announcements/Feedback; admin 24 routes; CheckoutSuccess/AuthCallback/ResetPassword/NotFound/Maintenance.

## Milestones (vertical slices, finish-test-commit one before next)

### M1. Two-version local setup + baselines
- [ ] M1.1 Create overhaul worktree/branch `overhaul/ui-refresh` from clean `main`; keep `main` pristine for comparison. Ports: current `5173`, overhaul `5174` (or preview `4173`/`4174`). Verify: `git worktree list` + both dev servers respond 200.
- [ ] M1.2 Baseline current: `tc`, `tests`, `build`, route-health 726/726. Record counts here. Verify: numbers in log below.

### M2. Design tokens + shell (no logic changes)
- [ ] M2.1 Token pass in `src/index.css`: keep `:root` single-source, remove literal colors/fonts outside tokens, keep gold signature. Verify: `tc` + visual diff at 1280×800 and 390px.
- [ ] M2.2 App shell: top bar / nav / footer / container gutters (1920px gutters, never wider text), `overflow-x: clip`, focus-visible, 44px hit areas, body ≥16px. Verify: keyboard pass + 360/390/430px no-overflow check.

### M3. Public pages slice
- [ ] M3.1 Index + Pricing + Auth: ~7-word headline, one sentence, 1–2 actions visible at 1280×800; ≤80 words/screen; no invented metrics. Verify: screenshots 3 widths + `tests`.
- [ ] M3.2 PastPapers + Notes library + Lesson pages + Downloads + Pseudocode lab: keep all links/gates; list rows stay listed with lock (never "not found"). Verify: `build` + spot-check Edexcel row → Pearson search + access note.

### M4. Student app slice
- [ ] M4.1 Dashboard + Subject + Topic screens: density (32–40px controls, tabular numerals, tables before cards), 4 states per data region (loading skeleton / empty / error / full). Verify: screenshots + `tests`.
- [ ] M4.2 Quiz runner + Practice + Flashcards + AI marker: keep `grade_quiz`/`check_practice_answer` throttles and error branches; motion = transform/opacity only with reduced-motion fallback. Verify: `tests` + manual run of quiz + marker error path.

### M5. Admin + edge cases
- [ ] M5.1 Admin 24 routes stay dense/functional; no hero/marketing in app screens. Verify: `tc` + admin spot-check as AAL2 admin.
- [ ] M5.2 Look-and-feel lint (hallmark floor): no eyebrows, no template trim, no gradient text, no card-in-card, no emoji icons. Verify: `lint` + manual review.

## Convio checkpoints

- After this plan → call `next_stage` to receive **Design** (look-and-feel constraints before any screen).
- After Design → call `next_stage` to receive **Scaffold** (two-version tooling ready).
- After Scaffold → call `next_stage` to receive **Data and auth** (accounts/sessions/permissions working before features).
- After Data and auth → call `next_stage` to receive **Build features** (v1 screens, one task at a time, each tested).
- After Build → call `next_stage` to receive **Security review** (must not skip).
- After Security review → call `next_stage` to receive **Test thoroughly** (must not skip).
- After Test → call `next_stage` to receive **Ship** (launch checklist; local handover only, no push/deploy without explicit go-ahead).

## Verify commands

- `tc`: `"$BUN" node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json` (0 errors)
- `tests`: `"$BUN" node_modules/vitest/vitest.mjs run`
- `build`: `"$BUN" node_modules/vite/bin/vite.js build`
- `routehealth`: `node .freebuff/route-health.cjs --base http://localhost:4173` (expect 726/726)
- `secprobe`: `node .freebuff/probe-security-hardening.cjs` (expect 29/29)

## Log

- Plan written for overhaul (Discover answers carried forward). No code changed yet.
