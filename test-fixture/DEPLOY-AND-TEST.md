# Deploy and test the sanitized build

This is the hand-off for a security tester who has **no access to this repo and no
credentials for anything else**. Everything they need is inside `sanitized-site.zip`.

## What the zip is

A complete, pre-built static site (729 pages, 23 MB). Not a source tree — nothing to
install, nothing to build, no environment variables to set.

- The Supabase URL and publishable key are **compiled into the bundle**: every
  request goes to `snrcwcgcwklppwcqondu.supabase.co`, a throwaway project holding
  fake data only.
- Verified before packaging: 0 files in the build reference the production project
  ref, and the only key baked in is the throwaway project's publishable key.
- `robots.txt` is `Disallow: /` and `_headers` / `vercel.json` send
  `X-Robots-Tag: noindex, nofollow`, so the test URL cannot end up in search results.
  `vercel.json` (Vercel) and `_headers` + `_redirects` (Netlify) are both included.

## How to deploy it

Any static host works. Two that need no account setup beyond drag-and-drop:

1. **Netlify Drop** — https://app.netlify.com/drop, drag the unzipped folder onto the page.
2. **Vercel** — `npx vercel deploy --prod` from inside the unzipped folder, then
   `npx vercel alias set <deployment> <name>.vercel.app`.

Cloudflare Pages, GitHub Pages and S3 also work; the only requirement is a
single-page-app fallback to `/spa-fallback.html` (already declared for Vercel and
Netlify).

## The one thing that must not happen

**Do not deploy this by connecting a Git repository.** A repo build ignores the
zip's compiled-in values: Vite reads `.env.production`, which points at the
**production** database, and it would also need an npm build that this hand-off
deliberately avoids. Use the zip, or the pre-built folder.

## Accounts

All eight use the password `Test-only-Passw0rd!`

| email | role |
| --- | --- |
| `student00@igcse-platform.local` | admin (owner) |
| `student01@igcse-platform.local` | teacher — Physics, all levels |
| `student02@igcse-platform.local` | teacher — Chemistry, all levels |
| `student03@igcse-platform.local` | student, comped plan |
| `student04@igcse-platform.local` | student, comped plan |
| `student05@igcse-platform.local` | student, free tier |
| `student06@igcse-platform.local` | parent of `student03` |
| `student07@igcse-platform.local` | student, free tier |

The seeded **admin** signs in at AAL1 and therefore has **no admin power** until a
TOTP code is presented. That is intended behaviour, not a bug — no authenticator is
enrolled for it, so the admin surface is reachable only through the documented SQL
recovery path on the throwaway project.

## What can be tested

Sections 1–5, 8 and 9 of [security-tests.md](security-tests.md): answer-key
exposure, RLS by identity, privilege escalation (including the AAL1-admin gate),
PostgREST filter injection, object-level authorisation for storage and
`serve-material`, headers/CSP, and TRUNCATE.

Because the project is disposable, destructive tests are welcome here in a way they
never are on production: dropping tables, filling buckets, spamming the login form,
trying to grant `admin` through `user_roles`.

## What cannot be tested, and why

The zip carries no server secrets, so three areas stop before the behaviour under
test:

| area | why |
| --- | --- |
| AI marking (`ai-correction`) and its 6/hour rate limit | needs a `GEMINI` key, absent |
| email (`welcome-email`, `weekly-digest`) | needs a `RESEND` key, absent |
| billing and Stripe | `billing` and `stripe-webhook` were deliberately **not deployed**; `subscriptions` has 0 rows |

The AI-marker IDOR guard (section 5) is therefore unexercised, though the storage
policies around it are not.

## Data in the throwaway project

227 topics, 5,140 questions, 493 notes, 4,800 flashcards, and 8 fake accounts. No
live student, no real email address, no password hash from a real account, and
`exam_dates`, `ai_correction`, `notifications` and `admin_audit_log` are all empty.

## Tearing it down

Delete the deployment (Netlify/Vercel project) to take the site offline, and delete
the Supabase project `snrcwcgcwklppwcqondu` to destroy the data. Neither touches
production.
