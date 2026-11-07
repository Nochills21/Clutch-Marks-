# Clutch Marks — UI/UX overhaul: brief

**What it is:** A premium, bespoke UI/UX overhaul of the existing Clutch Marks revision platform (no rebuild, no route changes, no gate changes), inspired by the northscale-studio reference.
**For:** Cambridge IGCSE/AS/A2 + OxfordAQA students revising for board exams; first thing they do is pick subject levels and start studying.
**Success in month one:** the site no longer reads as generic AI output; public pages + student app share one coherent design language; all 597 study routes, paid gates, and admin tooling still work; two local versions exist for side-by-side review with zero pushes.

## Scope (v1)

- **Overhaul, not rebuild:** 37 pages in `src/pages/` keep their routes, data contracts, and paid/free gating (`hasPaid || isAdmin`, teacher scope, note/lesson free-preview rules). Visual language, hierarchy, type, spacing, and motion change; logic does not.
- **Surfaces:** public (`/`, `/pricing`, `/past-papers`, notes library, lesson pages, `/downloads`, legal, `/pseudocode`), student app (`/dashboard`, `/quizzes`, `/flashcards`, `/ai-marker`, `/homework`, `/leaderboard`, `/heatmap`, `/exam-plan`, `/settings`, `/announcements`, `/feedback`, topic/quiz/paper/note screens), and 24 `/admin/*` pages keep working — admin stays dense and functional.
- **Two local versions:** current build stays untouched and runnable; overhaul lives as a separate local variant for comparison. No push, no deploy, no production change without explicit go-ahead.
- **Not in v1:** new subjects, new paid tiers, framework migration, content reseeding, hosting move.

## Design

- Direction: existing Clutch Marks brand (dark luxe, gold signature, Fraunces display + Inter body) refined with structure/pacing lessons from northscale-studio reference — borrow structure and pacing, never its content.
- Both light/dark themes keep working. WCAG 2.2 AA floor. Hallmark look-and-feel lint applies: tokens in `:root` only, no invented metrics/testimonials, no template trim, transform/opacity motion only with reduced-motion fallback, 360px up with no horizontal overflow.

## Stack

- Framework: React 18 + Vite 7 + TypeScript 5.8 — the app exists; a rewrite is out of scope.
- Styling: Tailwind CSS 3.4 with existing tokens — refine, don't replace.
- Components: shadcn/ui on Radix (49 primitives) — restyle via tokens/variants, no new library.
- Routing: React Router 7 — route map and prerender step unchanged.
- Backend: Supabase (Postgres, Auth, Storage, RLS) — live production data; SQL via Management API only.
- Payments: Stripe Checkout + webhook — gates unchanged.
- Hosting: Vercel (existing `vercel.json`) — local preview only for this work; no publish.
- Tests: Vitest (`frontend/src/**/*.test.ts`) + `tsc` + `vite build` + route-health sweep.

## Content and integrations

- Curriculum lives in live DB; no invented subjects, statements, or questions. Copy stays in the product's own nouns.
- Integrations unchanged: Supabase Auth (incl. Google Id-token), Stripe, Resend, Gemini via `ai-correction`.

## Constraints and risks

- Do not break: 597 study routes, `grade_quiz`/`check_practice_answer` throttles, note/lesson body gates (`lesson_bodies`/`note_bodies` return no row = lock, never "not found"), answer-key column revocation, AAL2 admin gates.
- Live Supabase DB is production; schema changes (none planned) would go live → migration → `supabase/base.sql` + smoke test.
- Secrets out of chat/files/bundle; pre-commit gitleaks hook stays on.
- NorthScale reference is inspiration only; no copying of its copy, images, or brand.
- Vercel deploys currently blocked for one author; this work is local-only anyway.

## Assumptions (please check)

- No budget for new paid services; existing Gemini/Stripe/Resend accounts stand.
- Mobile first: 360–430px real phones, then desktop gutters (not wider text) at 1920px.
- Two-version setup: e.g. `main` stays pristine + local worktree/branch for overhaul, each with its own dev/preview port; exact mechanism confirmed before scaffolding.
