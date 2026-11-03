# Clutch Marks: brief

**What it is:** A Cambridge IGCSE / AS / A2 revision platform covering six subjects — Maths (0580/9709), Physics (0625/9702), Chemistry (0620), Biology (0610), Computer Science (0478/9618) and English (Cambridge 0500 First Language, OxfordAQA 9280 ESL).
**For:** Students revising for board exams. The first thing a visitor should do is pick their subject levels and start studying — sign up (free preview) rather than read a brochure.
**Success in month one:** fewer broken routes, a site that is usable one-handed on a phone, no security holes of the class the last audit found, and every subject's study materials complete rather than partially seeded.

## Scope (v1 of this work)

This is an existing, live product. The work is polish and repair, not a rebuild.

- **Pages:** the existing route map stands — public pages (`/`, `/auth`, `/pricing`, `/pseudocode`, `/past-papers`, notes library, lesson pages, `/downloads`, legal), the student app (`/dashboard`, `/quizzes`, `/flashcards`, `/ai-marker`, `/homework`, `/leaderboard`, `/heatmap`, `/exam-plan`, `/settings`, `/announcements`, `/feedback`) and 24 `/admin/*` pages. 597 study routes are prerendered. No new sitemap is invented.
- **Features in scope:**
  - Bug hunt across the site, with fixes and a regression check for each.
  - Phone experience: 360 px and up, thumb-reachable controls, no horizontal overflow, tap targets and legibility.
  - Security hardening, continuing the audit trail in `SECURITY-REVIEW.md`.
  - SEO: metadata, sitemap/ROUTE_META consistency, structured data, shareable previews.
  - More fun and creative: interaction and delight inside the study loop, not a repaint.
  - Cambridge CS pseudocode lab: test and improve fidelity to the board's own pseudocode.
  - Study materials completed for all six subjects.
- **Not in v1:** new subjects, a redesign from scratch, new paid tiers, replacing the framework.

## Design

- Direction: the owner's existing Clutch Marks brand, refined. No repaint to Convio Design, no new palette.
- Both themes as they already work today. WCAG 2.2 AA is the floor.

## Stack

Existing, and deliberately unchanged — Convio's Website pipeline defaults to Astro + hand-built components, which does not apply to a shipping SPA:

| Layer | What it is | Why kept |
| --- | --- | --- |
| Framework | React 18 + Vite 7 + TypeScript 5.8 | The app exists; a rewrite is out of scope |
| Styling | Tailwind CSS 3.4 with tokens | Already the design system |
| Components | shadcn/ui on Radix (49 primitives) | Already in use across pages |
| Routing | React Router 7 | Existing route map and prerender step |
| Backend | Supabase (Postgres, Auth, Storage, RLS) | Live production data and the whole security model |
| Payments | Stripe Checkout + webhook | Live subscriptions |
| Email | Resend | Welcome and digest mail |
| AI | Gemini via the `ai-correction` edge function | The marker and question drafting |
| Hosting | Vercel | Existing `vercel.json` with HSTS, COOP, CSP |
| Tests | Vitest (`frontend/src/**/*.test.ts`) | Existing suite; add to it, do not replace it |

## Constraints and assumptions

- The live Supabase database is production. Schema changes go live first, then into a migration file, then into `supabase/base.sql` (regenerated and smoke-tested).
- No Supabase CLI: SQL runs through the Management API.
- Edge functions deploy through `.freebuff/redeploy-manage-accounts.cjs`.
- `frontend/src/integrations/supabase/types.ts` is hand-maintained; schema changes must be reflected there or typecheck breaks.
- Secrets stay out of chat, out of tracked files and out of the built bundle; a pre-commit gitleaks hook enforces that.
- Assumption: no budget for new paid services; the existing Gemini, Stripe and Resend accounts are the ones to use.
- Assumption: mobile work targets real phones first (360–430 px), tablets second.
