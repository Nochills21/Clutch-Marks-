# Attack-surface map — Clutch Marks (2026-11-10)

Produced in stage 2 of the security audit, from the live catalog rather than the
migrations folder. Read with `SECURITY_MODEL.md` (scope, boundaries, invariants).
This map records what exists and what it assumes — not verdicts.

## Measured surface

| Fact | Value |
|---|---|
| Tables in `public` | 63, **all with RLS on**; 6 with no policies (all deliberate: `_seed_fixes`, `blocked_signup_domains`, `plans`, `rate_limit_events`, `stripe_events`, `user_sessions`) |
| `SECURITY DEFINER` functions | 79 — 17 trigger-shaped; **14 reachable by `anon`** |
| Storage buckets | 5, **all private** (`homework-uploads`, `lesson-resources`, `past-papers`, `quiz-files`, `study-materials`) |
| `anon` grants beyond SELECT | **none** — the round-2 revocation still holds |
| `questions` columns readable by a browser | `id, quiz_id, question_text, options, difficulty, objective_id, statement_id, sort_order, created_at` — **no `correct_option`, no `explanation`** |
| Edge functions (source) | 18 |
| Response-header rules | 6, incl. a catch-all CSP + HSTS + COOP/CORP |
| Front-end env vars | 3, all `VITE_*` (public by design) |

## Entry points

**Browser routes.** Public: `/`, `/subjects`, `/pricing`, `/privacy`, `/terms`,
`/downloads`, `/auth`, `/reset-password`, `/auth/callback`. Authenticated:
`/dashboard`, `/study/:subject/:level`, topic/lesson/notes/quiz/practice/paper
pages, `/flashcards`, `/planner`, `/progress`, `/ai-marker`, `/settings`.
Admin: `/admin/*` behind `AdminRoute` (role **and** AAL2, plus a 24-hour
re-authentication rule).

**Supabase REST/RPC.** PostgREST is reachable with the publishable key. Writes are
filtered by RLS; the interesting surface is the 14 anon-executable definer
functions and the authenticated RPCs (`grade_quiz`, `check_practice_answer`,
`set_my_username`, `link_student_by_email`, `lookup_student_for_linking`,
`claim_live_session`, `consume_rate_limit`, `export_my_data`, `lessons`/`notes`
body readers, `syllabus_coverage`, the three paper-candidate functions).

**Edge functions.** `ai-correction`, `ai-explain`, `billing`, `draft-content`,
`email-events`, `feedback-alert`, `generate-questions`, `login-with-username`,
`manage-accounts`, `past-papers-harvest`, `quiz-feedback`, `resolve-login-email`,
`serve-external-paper`, `serve-material`, `stripe-webhook`, `study-planner`,
`weekly-digest`, `welcome-email`. Four shapes of gate: gateway `verify_jwt`,
in-function token decode plus MFA check, shared secret header, and HMAC signature.

**Storage.** Private buckets; uploads only under `<user_id>/ai-marker/…`;
`quiz_files(uuid)` and `serve-material` hand out signed paths.

**Third parties.** Supabase (auth, DB, storage, functions), Vercel (hosting and
headers), Stripe (checkout + webhook), Google Identity Services (sign-in),
Plausible (analytics), Have I Been Pwned (password check), Cloudflare Workers AI
(drafting and grading).

## Where the secrets are

| Secret | Reachability |
|---|---|
| Supabase publishable key | **Public by design** — in the bundle, `.env.production`, Vercel env |
| Supabase management token (`sbp_…`) | `.freebuff/get-keys.cjs`, git-ignored, on disk |
| Supabase secret/service key | Supabase function env only; never in the repo |
| Stripe secret + webhook signing secret | Stripe dashboard + function env |
| Google OAuth client id | Public (client ids are not secrets); no client secret used |
| Backup passphrase / bucket credentials | Operator machine |
| Convio key | `.freebuff/convio-key.txt`, git-ignored |

Build output that once carried keys (`production/`, `dist-single/`) is generated,
git-ignored, and rebuilt as a CI artifact — no tracked copy at HEAD.

## High-risk areas, ranked for the next stages

1. **Credential exposure.** Git history still contains inert legacy keys, one
   GitHub-served object by SHA carries a legacy `service_role` JWT, 54 dev-only
   scripts still name a retired credential, and the `.githooks` pre-commit scan
   is opt-in per clone (`core.hooksPath` is local config, not tracked). Nothing
   found yet is live — that is the thing to re-prove.
2. **Authorization on definer functions.** 14 anon-executable definer functions
   are the widest attack surface in the system; two of them (`write_admin_audit_log`,
   `snapshot_content_revision`) write rows, and every one of them is callable with
   only the publishable key.
3. **Admin authority.** Role + AAL2 + 24-hour freshness is enforced by
   `is_admin`, but the edge functions that write with service_role repeat that
   check themselves; each is an independent place to get it wrong.
4. **Auth flows.** Username login (LIKE-escaping, enumeration), open signup with
   autoconfirm, Google ID-token sign-in, session inactivity/absolute limits and
   the `claim_live_session` slot logic.
5. **Payments.** `stripe-webhook` is unauthenticated by design and its only
   credential is the HMAC over the raw body; `billing` creates sessions.
6. **Uploads and AI marking.** `<user_id>/ai-marker/…` prefix enforcement on both
   the bucket policy and the function's IDOR check.
7. **Content injection.** Stored HTML in note bodies and flashcards rendered into
   other users' sessions; DOMPurify everywhere plus CSP as second layer.
8. **Rate limiting.** `ai_marking`, `billing_checkout`, `quiz_grade`,
   `practice_check`, `login_lookup_throttle` — a gap here is cost and brute force.

## Assumptions carried into the scans

Recorded now, decided later:

- `write_admin_audit_log` and `snapshot_content_revision` are anon-executable; the
  map records that, not whether it is safe.
- The 6 no-policy tables are assumed unreachable through PostgREST; `plans` is
  read only by a service-role function.
- Signup is open with email autoconfirm; `blocked_signup_domains` is a speed bump,
  not a gate.
- The publishable key is assumed to be in an attacker's hands from the first
  request.
- Build tooling under `.freebuff/` is assumed non-deployed.

## Skills set aside

`coreyhaines31/site-architecture` (information architecture / SEO, not security),
`trailofbits/entry-point-analyzer` (smart contracts only),
`trailofbits/trailmark` and `trailofbits/graph-evolution` (require a Trailmark code
graph toolchain that is not installed here), and `trailofbits/diagramming-code`
(depends on Trailmark). Their intent — enumerate entry points, map trust
boundaries — is covered above by hand from the catalog and the route table.
