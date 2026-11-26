# Security review — Clutch Marks

## 2026-11-13 — desktop and Android production review

Scope: the Windows Electron 45 shell, the Capacitor 8 Android shell, their release
artifacts and the new offline-cache lifecycle. The Supabase schema, RLS, edge
functions and paid-content predicates were not changed by this pass.

### Result

**No critical or high finding is open.** Release blockers are owner actions (Windows
code signing, Play upload) and are listed separately from vulnerabilities.

| # | Severity | Finding | Status |
|---|---|---|---|
| D-1 | Owner blocker | Windows installer is unsigned; SmartScreen shows an unknown publisher, and this machine's Application Control policy refuses to launch the new binary | **Open** — no `WIN_CSC_LINK` / password / release token on this machine; `require-release-env.cjs` fails closed; source gates still pass |
| D-2 | Medium | The WebView keeps the Supabase session in localStorage, protected by the app sandbox but not the Android Keystore | **Accepted** — `allowBackup=false`; moving sessions to a Keystore-backed plugin is a native dependency change for a later pass |
| D-3 | Medium | Google sign-in returns through the custom scheme `study.clutchmarks.app://auth-callback`; a malicious app could register the same scheme | **Accepted** — the scheme is the package id and the exchange uses PKCE; verifying an App Link needs the Google console / domain asset, an owner action |
| D-4 | Low | Root `npm audit` reports 3 moderate, build-only advisories (`glob`, `minimatch`, `sucrase`) | **Accepted** — transitive via the build toolchain; 0 high/critical; no runtime path in either app |
| D-5 | Low | Full git history still contains inert legacy `service_role` tokens in old attachments | **Known** — 96 findings across 571 commits, legacy keys disabled (401), current tree clean; removing them needs a destructive history rewrite, so the weekly history scan stays red by design |
| D-6 | Info | One publishable Supabase key is inside built artifacts | **Accepted** — it is served to every browser by design; `--packaged-clean` rejects service keys, JWTs and private keys |

### Checks run

- `gitleaks dir .` — 0 findings in the working tree.
- `gitleaks git --log-opts=--all` — 96 historical findings across 571 commits
  (legacy/inert keys and old build artifacts); none are in the current tree and the
  legacy keys answer 401. The full classification is in the delivery addendum.
- `npm audit --omit=dev` — 3 moderate / 0 high / 0 critical; desktop `--omit=dev` — 0.
- `node desktop/scripts/verify-desktop.cjs` (source) — shell, 7/7 bridge keys,
navigation/popup denial, CSP without `unsafe-eval`, 8 routes, labelled controls and
focus ring all pass.
- `node desktop/scripts/verify-offline.cjs --source` (two launches) — every remote
request refused, local `app://` assets served, `/notes` rendered, window and accent
restored.
- `--packaged` cannot run the installer's unsigned exe here: Application Control
refuses it before launch. The packaged payload passes the same gates through
Electron's signed binary with `CM_PACKAGED_PAYLOAD=1`; `--packaged-clean` scans the
tree and passes.
- `node desktop/scripts/verify-desktop.cjs --packaged-clean` — no secret, source map
or `.env` in the packaged tree.
- APK manifest: only `android.permission.INTERNET`; `allowBackup=false`; the launcher
and `study.clutchmarks.app://auth-callback` activity is exported (required), the
FileProvider is not; cleartext HTTP is not enabled (target SDK 36).
- `aapt2`/`apksigner` — package `study.clutchmarks.app`, v1.5.0/10500, min 24,
target 36, APK Signature Scheme v2 `CN=Clutch Marks`.
- `jarsigner` on the Play AAB — 2,762 HTML pages and `CN=Clutch Marks`; the upload
  bundle is ready locally and has not been sent to Play.
- `bundletool validate` accepts the AAB, and byte scans of both APK and AAB are
  clean for `sb_secret_`, `service_role`, JWT and private-key markers.
- Offline cache: only server-returned bodies are stored; sign-out, a rejected refresh
token and a displaced live session now clear `content`, `decks`, `outbox` and `meta`.

### Not run

`semgrep`, `osv-scanner`, MobSF and OWASP ZAP are not installed on this machine.
The equivalent release checks were done with the repository's typed tests, the
Electron gates, `aapt2`/`apksigner`, npm audit and gitleaks. A MobSF/ZAP pass against
a hosted preview remains a useful second opinion; it is not claimed here.

## 2026-10-30 review

Date: 30 October 2026 (round 2; round 1 was 29 October 2026). Scope: the `clutchmarks.study`
SPA (Vite + React + TypeScript), the live Supabase project it talks to, its deployed edge
functions, and the Stripe integration.

> **Status of the site.** Production is live; this was rechecked on 2026-11-12. The previously
> exposed Supabase project token now answers `401` at the Management API and is closed in the
> 2026-11-12 delivery addendum below.
>
> **Git history was rewritten on 30 Oct 2026** to remove a committed session credential and the
> anon-key build artifacts (see M-3/M-4). **Existing clones must be re-cloned** — `main` moved
> from `072bcc9` to `958032c`, and pulling the old history would reintroduce the blobs.

## Scope and trust boundaries

In scope, and owned by the project owner: this repository; the live Supabase project
`zzliiazovezhxbmfeqco` (the production database, its RLS, its RPCs and its storage buckets);
the edge functions deployed from `supabase/functions`; the Vite/React SPA; and the Stripe
billing integration. Out of scope: load or denial-of-service testing, social engineering,
Supabase's and Stripe's own infrastructure, and anything reached only through a third party's
dashboard.

No live-URL testing: production is paused behind Vercel SSO, so the review is source plus the
live catalog plus the built app, not requests against the deployment.

Trust boundaries, outermost first: an **anonymous internet caller** holding only the
publishable key (every browser has it); an **authenticated student** (auto-approved, so
obtaining an account is free); an **authenticated parent** (can link one student by email); an
**admin**, who holds nothing without a second factor (`is_admin` = role *and* AAL2); the
**`service_role` edge functions** each running with a gate of their own; and **Stripe's
webhook**, an unauthenticated endpoint whose only credential is an HMAC over the raw body.

The invariants the review tests against, in the project's own terms:

1. A student's row ownership is `auth.uid()`; no write policy may be `using (true)`.
2. Correct answers never reach the browser; grading happens server-side.
3. Admin authority requires role **and** AAL2 — `has_role` alone is membership, not authority.
4. A parent reads exactly the students linked to them, never the profile estate.
5. Paid content is gated by `has_active_plan` server-side; the client holds a sales gate, not
a security boundary.
6. Student uploads live under `<user_id>/…` in a private bucket, and the bucket's policy and
the marker's IDOR check both enforce that prefix.
7. Board papers are linked, never served.
8. Every `service_role` function authenticates its own caller (signature, shared secret, or
a decoded token with an MFA check).

## Method

Four passes, then fixes with live verification:

1. **Map** the trust boundaries — browser → Supabase Auth/PostgREST (RLS) → `service_role`
   edge functions → Stripe webhook.
2. **Automated scans** — Gitleaks v8.30.1 (checksum-verified binary) over the full 264-commit
   history and the working tree; `npm audit --omit=dev` against the committed lockfile.
3. **Manual review** against the live catalog, not against the migrations folder (which does
   not describe the live database): `SECURITY DEFINER` functions and their `EXECUTE` grants,
   every RLS policy and its expression, every `dangerouslySetInnerHTML` sink, and each edge
   function's own gate.
4. **Fix and verify** — migrations applied after a rollback dry run, then re-read from the
   catalog and asserted by a probe.

Re-run the regression probe at any time:

```bash
node .freebuff/probe-security-hardening.cjs   # 17 checks, exit 1 on regression
```

## Findings

| # | Severity | Finding | Status |
|---|---|---|---|
| H-1 | High | `notify_admins_of_sensitive_event` was anon- and authenticated-executable, `SECURITY DEFINER`, with no caller check | **Fixed** |
| H-2 | High | `profiles` SELECT for parents was gated only by `i_am_parent()`, exposing every user's name and email | **Fixed** |
| H-3 | High | Live Supabase project token exposed in chat; stored in plaintext, never rotated | **Closed 2026-11-12 — revoked token answers 401** |
| M-1 | Medium | `archive_old_audit_entries` was authenticated-executable with no caller check | **Fixed** |
| M-2 | Medium | `content_integrity_findings` gated by bare `has_role`, so an AAL1 admin could read it | **Fixed** |
| M-3 | Medium | A live session credential (access + refresh token + password) is committed in git history | **Fixed — history rewritten 30 Oct 2026**; rotate the password anyway |
| M-4 | Low | The Supabase anon JWT is baked into committed build artifacts | **Fixed — artifacts purged; anon key still shipped to browsers by design** |
| L-1 | Low | 14 dependency advisories; `zod` is the only one with a real exploit shape, and its fix is a breaking major | **Accepted for now** |
| I-1 | Info | `_seed_fixes` is a dead table with permissive grants (unreachable: RLS on, no policy) | **Left alone** |

## Round 2 — 30 October 2026

Round 1 read the migrations and the catalog. Round 2 read the **grants** and asked what one
mistake would cost. Everything below was found by introspecting the live database (55 tables,
151 policies, 62 `SECURITY DEFINER` functions, 6 buckets) rather than trusting the migration
folder, then hunting each finding's variants across the schema.

| # | Severity | Finding | Status |
|---|---|---|---|
| H-4 | High | `anon` and `authenticated` held `INSERT/UPDATE/DELETE/**TRUNCATE**` on every public table; RLS does not filter `TRUNCATE`, so one SQL-injection became a whole-database wipe | **Fixed** |
| H-5 | Medium | `restore_content_revision` gated on a raw `user_roles` admin row, so an AAL1 (password-only) admin could rewrite any lesson or note body | **Fixed** |
| M-5 | Medium | A parent could insert a `parent_student_links` row for **any** `student_id`; the policy checked only that `parent_id` was themselves | **Fixed** |
| M-6 | Medium | A student could `UPDATE` their own `quiz_attempts.score`, `practice_attempts.last_correct` and `homework_submissions.grade/feedback` after the server graded them | **Fixed** |
| M-7 | Medium | No `Content-Security-Policy`, `Strict-Transport-Security` or `Permissions-Policy` on the deployment, with 21 HTML sinks in the SPA | **Fixed** |
| M-8 | Low | The `past-papers` bucket was readable by any authenticated user, contradicting "board papers are linked, never served" | **Fixed** |
| L-2 | Low | Account-security notification emails were all disabled, so a password or MFA change was silent | **Fixed** |
| L-3 | Low | `get_profile_id(uid)` is authenticated-executable and answers "does this account exist" for any uid | Accepted |
| H-6 | High | **No backups and no point-in-time recovery.** `pitr_enabled: false`, 0 physical backups — a wipe or a bad write was unrecoverable | **Mitigated — nightly job built and restore tested; needs your passphrase + bucket** |

### H-6 — nothing to restore from (open)

**Evidence.** Management API `/v1/projects/{ref}/database/backups` answers `pitr_enabled: false`
with **0** physical backups. The project is on a plan without PITR, and no dump job exists —
`AGENTS.md` already said "there is no remote/backup yet".

**Why it outranks the code findings.** Every fix above is an attempt to prevent destruction.
This one decides what happens if prevention fails once: with no backup, a successful attack, a
bad migration, or a mistaken `delete` is permanent. It is the other half of "the site can get
nuked", and it is the highest-impact open item in this document.

**Fix — built 2026-10-30.** `scripts/db-backup.cjs` (`npm run backup:db`) dumps every table in
`public` from the catalog, gzips and encrypts the bundle (AES-256-GCM), uploads it to any
S3-compatible bucket, and prunes to `--keep` files. `scripts/db-restore.cjs` verifies the manifest
hashes and emits a `restore.sql`. Runbook: [`docs/database-backup-and-restore.md`](docs/database-backup-and-restore.md).

Proven, not asserted: a full dump of production (50,883 rows / 57 tables → 22.5 MB), an integrity
check, a restore round-trip of 7 tables including `questions` (4,223 rows of `jsonb`) whose counts
matched the manifest, and a SigV4 upload verified by an independent signature recomputation.

**Still yours:** the `BACKUP_PASSPHRASE` and the bucket credentials, then the scheduled task. The
job exits `2` rather than reporting success while the off-site leg is unconfigured. The bundle
**excludes `auth.users`**, so it restores data into a surviving project but not a deleted one —
PITR remains the answer for whole-project loss.

**Interim.** `supabase/base.sql` is a structure-only snapshot and does **not** contain any
content or student data, so it is not a backup. Do not treat it as one.

### H-4 — the database could be truncated with the publishable key (fixed)

**Evidence.** `information_schema.role_table_grants` showed `anon` holding `INSERT, UPDATE,
DELETE, REFERENCES, TRIGGER, TRUNCATE` on **all 55** public tables, and `authenticated` the
same. These are Supabase's default grants: RLS is left to do all the work.

**Why it matters here.** RLS filters `SELECT/INSERT/UPDATE/DELETE`. It does **not** filter
`TRUNCATE` — a truncated table is emptied regardless of policy, and it is the cheapest possible
way to destroy the estate. Today the only barrier is that PostgREST exposes no `TRUNCATE`
verb, so it takes one SQL-injection or one future `SECURITY DEFINER` function with a dynamic
statement to reach it. That is a single point of failure for exactly the outcome the owner is
worried about, and it was invisible to a policy-by-policy audit.

**Fix.** `20261030120000_security_hardening_r2.sql` revokes every write and destructive
grant from `anon` and `TRUNCATE/REFERENCES/TRIGGER` from `authenticated`, then sets
`ALTER DEFAULT PRIVILEGES` so new tables do not inherit them again. No anon write could ever
have succeeded (every write policy tests `auth.uid()` or a role anon lacks), and 50 anon
`SELECT` grants are left in place so the public/prerendered pages still read. Verified: 0 anon
write grants, 0 authenticated `TRUNCATE` grants, 50 anon SELECT grants.

### H-5 — a password-only admin could rewrite content (fixed)

**Evidence.** `restore_content_revision(uuid)` decided authority with
`select exists (…) where role = 'admin' and is_approved = true`, never calling `is_admin`.

**Impact.** The project's model is that AAL1 holds no admin power, so a stolen password cannot
lock the owner out of their own content. This function was the one admin write that skipped
that check: an AAL1 admin could restore any stored revision over a live lesson or note.

**Fix.** The function is recreated with `if not public.is_admin(auth.uid())` — role **and**
`is_aal2()` — and `EXECUTE` is re-granted to `authenticated, service_role` only (a new function
returns to `PUBLIC` by default). This was found by a variant hunt across all 62 definer
functions for a raw `role = 'admin'` test; every other hit was selecting admin *recipients*
(`award_xp`, `has_active_plan`, `notify_admins_of_sensitive_event`) or a trigger, not gating a
write.

### M-5 — any parent could link to any student (fixed)

**Evidence.** `Parents can create own links` on `parent_student_links` was
`with check (has_role(auth.uid(),'parent') and parent_id = auth.uid())`. Nothing constrained
`student_id`, so the browser chose it. Once a row existed, the parent could read that student's
profile, homework, attempts and lesson progress through the `is_linked_parent` policies.

**Fix.** The INSERT policy is dropped and linking moves into
`public.link_student_by_email(text)`: parent-only, `SECURITY DEFINER`, which repeats the exact
email lookup and writes the link in one statement, so the student id never comes from the
client. `ParentDashboard.tsx` calls the RPC. A parent can still link a child whose address
they know — that is the product — but not an arbitrary UUID.

### M-6 — a student could rewrite their own grade (fixed)

**Evidence.** `Users can update own attempts` (`quiz_attempts`), `…practice_attempts` and
`Users can update own submissions` (`homework_submissions`) each had a `using (user_id =
auth.uid())` predicate and no column restriction, so `score`, `total_questions`, `answers`,
`last_correct`, `grade`, `feedback` and `status` were all writable by their owner after
grading.

**Why it is a fix and not a break.** No client path updates these tables — grading happens in
the `grade_quiz` definer function — so the policies were unused, and the parent dashboard and
the student's own progress page only `SELECT` from them. The admin grade book *does* upload a
correction to `quiz_attempts` from the browser and had no policy permitting it, so it gains a
least-privilege `Admins can update attempts` policy in the same migration.

### M-7 — no CSP, HSTS or Permissions-Policy (fixed)

**Evidence.** `vercel.json` sent `X-Content-Type-Options`, `Referrer-Policy` and
`X-Frame-Options` and nothing else.

**Fix.** The catch-all header block now also sends `Strict-Transport-Security`
(`max-age=31536000; includeSubDomains`), `Permissions-Policy`, `Cross-Origin-Opener-Policy` and
a `Content-Security-Policy` of `default-src 'self'` with `object-src 'none'`, `base-uri 'self'`,
`frame-ancestors 'self'`, `script-src 'self'`, and `connect-src` limited to Supabase, the HIBP
endpoint and Plausible. This is the mitigation that matters if a stored-XSS ever gets past
DOMPurify: without it, one bad content row is game over for every admin session.

**Verified, not assumed.** The built app was served with these exact headers and loaded in real
Chrome at `/`, `/subjects`, `/pricing`, `/notes` and `/auth`: **0 CSP violations, 0 console
errors**. Fonts are self-hosted, and the only inline script is the JSON-LD data block, which is
not executable. (`.freebuff-tmp/audit/csp-check.cjs` is the harness.)

### M-8 — board papers were downloadable (fixed)

**Evidence.** `Authenticated users can read past paper files` on `storage.objects` allowed any
signed-in user to read the `past-papers` bucket — 2,107 PDFs — while `serve-material`
deliberately refuses that bucket to non-admins.

**Fix.** The policy is dropped, leaving the admin policies. The app never reads those objects
for a student, so nothing breaks.

### L-2 / L-3 — small ones

- `mailer_notifications_password_changed_enabled` and the two MFA-factor notifications were
  `false`, so a takeover that changed a password was silent. All three are now `true`.
- `get_profile_id(uuid)` is `SECURITY DEFINER`, authenticated-executable, and maps any uid to a
  profile id — an "does this account exist" oracle. Left alone: it is low value (no PII is
  returned) and something may still call it; revoking `PUBLIC` and re-granting would be the fix
  if it is unused.

### Triage of the scans (nothing left unexplained)

- **Gitleaks, 265 commits, 64 findings.** 61 are the **anon** JWT in committed build artifacts
  (`production/`, `dist-single/`, `.env.production`) — public by design. 1 is a truncated JWT in
  a markdown note. 2 are the local `palette-session.json` handled under M-3, **which is reachable
  only from the local `refs/backups/daily` ref**: it is not in `origin/main`, and the public
  GitHub repo never received that ref.
- **Gitleaks, working tree, 305 findings.** All but a handful were the JSON reports this audit
  wrote. The real ones are gitignored locals: `.env`, and `.freebuff/get-keys.cjs` holding the
  `sbp_` token (see H-3 — still the item only the owner can close).
- **Semgrep, `p/default`, 326 files, 20 findings.** 8 `path.join` path-traversal hits are build
  scripts and tests on trusted paths; 1 script-tag hit is the prerenderer, which already escapes
  `<` in the JSON-LD payload; 3 are `console.log` format-string warnings in Deno, where
  `console.log` does not do `%s` substitution. **No finding in auth, upload, payment or admin
  code.**
- **Dependencies.** `bun audit` — 0 vulnerabilities across 586 packages; the OSV API over the
  615 versions pinned in `bun.lock` — 0. `npm audit` cannot run (only `bun.lock` is committed;
  `ENOLOCK`), so the previous L-1 list of 14 advisories no longer reproduces.
- **Could not run:** Trivy (not installed, no Docker, no container/IaC target) and the OWASP ZAP
  baseline (no Docker; the deployed URL was excluded by the owner and production is paused
  behind Vercel SSO). Both are recorded as gaps, not passes.

## H-1 — any visitor could write into every admin's notifications (fixed)

**Evidence.** `public.notify_admins_of_sensitive_event(text, text, text, text)` was
`SECURITY DEFINER` with `has_function_privilege('anon', …) = true` and an ACL of
`=X/postgres | anon=X … | authenticated=X …`. Its body inserted into
`public.notifications` for every row of `user_roles` where `role = 'admin'`, building the
`title` and `message` from its four arguments. It never looked at `auth.uid()` and had no
role check of any kind.

**Impact.** With only the publishable key — which every browser receives by design — an
unauthenticated stranger could insert arbitrary text into the notification centre of every
administrator. That is notification spam at minimum and a credible spear-phishing surface at
worst: the message appears inside the admin UI, addressed to the owner, and its wording was
entirely attacker-chosen. One request also fans out to one row per admin, so it doubles as a
write amplifier.

**Fix.** `20261029210000_security_hardening_anon_rpcs.sql` revokes `PUBLIC`, `anon` and
`authenticated` and grants `service_role`. This does not disturb the audit trail: the only
caller is `public.write_admin_audit_log`, which is itself `SECURITY DEFINER`, and inside a
definer function the `EXECUTE` check is made as that function's owner.

## H-2 — every parent could read every profile, emails included (fixed)

**Evidence.** `profiles` had three SELECT policies, and this one was OR'd in for all
comers:

```sql
create policy "Parents can view linked and findable students"
  on public.profiles for select using (i_am_parent());
```

`i_am_parent()` is a role test — it answers "is the caller a parent?" and says nothing about
*whose* row is being read. The policy's name promised "linked and findable"; the expression
implemented neither. `profiles` carries `full_name`, `username` and `email`.

**Impact.** Any parent account could `select * from profiles` and receive the whole estate:
name, handle and email address of every student, every other parent and the owner. That is a
mass PII / user-enumeration leak from an ordinary consumer account, and the emails are the
recovery channel for every account in the system.

**Fix.** The blanket policy is replaced by `Parents can view their linked students`, which
requires a matching row in `parent_student_links` for `auth.uid()`. The dashboard's link form
needed to find a child by exact email, which is why the wide policy existed, so that one
lookup moves server-side into `public.lookup_student_for_linking(text)`: parent-only, `SECURITY
DEFINER`, matching on `lower(email) = lower(btrim(…))` — equality rather than `ILIKE`, because
an email local part may contain `_` and LIKE reads it as "any single character" — and
returning a row only when the target holds the `student` role.
`ParentDashboard.tsx` now calls that RPC instead of querying the table.

## M-1 — any student could drive a bulk delete of the audit log (fixed)

**Evidence.** `public.archive_old_audit_entries(integer)` is `SECURITY DEFINER`, was revoked
from `anon` on 29 Oct but left executable by `authenticated`, and contains no `auth.uid()`
reference and no role check. Its body moves rows older than 12 months out of
`admin_audit_log` into `admin_audit_log_archive` and then **deletes** them from the source
table, looping in batches.

**Impact.** A signed-in student could call it repeatedly with a large batch size. The fixed
12-month cutoff bounds what can be moved, so recent evidence survives — but the audit trail is
meant to be append-only for non-admins, and this is a bulk `DELETE` reachable from a student
session. It also hands an outsider a way to churn the table and its locks at will.

**Fix.** Same migration: `EXECUTE` is `service_role` only. It is a maintenance function with
no browser caller.

## M-2 — the content-health report skipped the second factor (fixed)

**Evidence.** `content_integrity_findings()` guarded itself with
`if not public.has_role(_uid, 'admin')`. Every other admin surface in this project asks
`public.is_admin(uid)`, which is role **and** `is_aal2()`.

**Impact.** An administrator signed in with a password alone (AAL1, no TOTP code) could read
the content-health report, which the project's own model says AAL1 must not reach. Low data
sensitivity — content metadata, not student PII — but it contradicts the invariant that makes a
stolen password insufficient for admin power, and an exception like this is how that invariant
erodes.

**Fix.** `20261029211000_content_integrity_aal2.sql` replaces the function (regenerated from
`pg_get_functiondef`, so the body is byte-identical apart from the guard) and now asks
`public.is_admin(_uid)`. A probe asserts both that `is_admin` is present and that bare
`has_role(_uid` is gone.

## Open items

### H-3 — the live project token (closed 2026-11-12)

A long-lived Supabase project access token (`sbp_…`) was pasted into a chat session and is
also stored in plaintext in `.freebuff/get-keys.cjs` (gitignored, but on disk).

**Impact.** A project token is account-level: it can read and write the database through the
Management API, read the service key, and deploy functions. It is the single most powerful
credential in this system.

**What to do.** Supabase Dashboard → Account → Access Tokens → revoke that token, then issue a
new one and **never put it in a chat**. Until it is revoked, treat every database change as
something the holder could also make. This is also why production should stay paused. It is not
in committed source (verified with Gitleaks over the full history), so this is a credential
rotation exercise, not a code change.

Step-by-step, with the verification commands: [`docs/security-credential-rotation.md`](docs/security-credential-rotation.md).

**Verified 2026-11-12.** The old token now answers `401` on `GET /v1/projects`; the current
token is the replacement stored in the gitignored local file. No credential value was printed.

### M-3 — a live session credential is in git history

Gitleaks found a committed `palette-session.json` holding an `email`, a plaintext `password`,
an access token and a refresh token (4 findings: 2 `generic-api-key`, 2 `jwt`). The access token
**expired on 2026-10-24 20:11 UTC**, so the live risk is the refresh token and the password.

Containment, measured today: the file was committed in `923557f` and `c3e80a5` and removed in
`198a9d2`, all on the local ref **`refs/backups/daily`** only. It is not on `main`, not on
`origin/main`, and not on either Vercel branch — `git ls-remote origin` lists three heads and no
`refs/backups/*`. **The repository is not local-only as previously assumed** (`origin` is
`github.com/Nochills21/Clutch-Marks-`); it simply never received that ref, because only
`git push --mirror` would send a ref outside `refs/heads/`.

**What to do.** Rotate the account's password, force a global sign-out, delete the scratch
file, then drop the ref (or rewrite history in a throwaway clone). Exact commands, in order:
[`docs/security-credential-rotation.md`](docs/security-credential-rotation.md).

**Resolved, 30 October 2026.** `git filter-repo --invert-paths` was run in a **mirror clone**, so
the dirty working tree was never touched, and the cleaned refs were imported back. `.freebuff-tmp/
palette-session.json` was removed from all **284** rewritten commits across every ref — `main`, the
`recovery/ui-overlap-and-ai-quota-2026-10-14` branch and the 20-snapshot `refs/backups/daily`
chain — then reflogs were expired and `git gc --prune=now` run: `git fsck --unreachable` reports
**0** objects, so no copy survives in the object database.

Verified afterwards: `git log --all -- '.freebuff-tmp/palette-session.json'` → **0 commits**, and a
full-history Gitleaks scan (`gitleaks git --log-opts=--all`) → **0** `role=authenticated` JWTs and
**0** `palette-session` findings (the only 3 that remain are the anon JWT, see M-4).

Two consequences worth knowing. `main` was rewritten (`072bcc9` → `958032c`), so **any existing
clone must be re-cloned**, not pulled — a `git pull` on the old history would merge the blobs
straight back. And the rewrite removes the token from history, not from whoever already read it:
**rotating the password and forcing a global sign-out is still the fix.** The pre-rewrite history
is kept as `.freebuff-tmp/pre-purge.bundle` (gitignored) purely as a rollback, and it **contains
the session file** — confirmed by cloning the bundle and scanning that clone (3 commits, 2
`role=authenticated` JWTs), because Gitleaks cannot read into a packfile. Delete it once the app
is confirmed working: `rm -f .freebuff-tmp/pre-purge.bundle`.

### M-4 — the anon JWT in committed build artifacts

61 of the 64 findings from the full-history scan are one key repeated: the Supabase **anon** JWT,
baked into `production/clutchmarks-frontend.html` (43), the old
`dist-single/assets/index-CiNaddSj.js` (6), the tracked `.env.production` (2) and copies across
commits. Decoding each distinct copy of these anon findings confirmed `role=anon` every time; the
claim that no `service_role` key is committed anywhere **was false** — see M-4a. For this anon key
the severity is low: the same key is served to every browser that loads the site, and RLS is what
protects the data. Rotating it is not required, and the clean fix was never rotation — it was to
stop committing build output, which is done.

**Resolved — the pair is an artifact now, not a committed bundle.** `production/` and
`dist-single/` are build output: `.gitignore` ignores both (`production/` line 15,
`dist-single/` line 160), `npm run build:single` is their only producer, and
`.github/workflows/build-production-pair.yml` rebuilds the pair on every push to `main` and
attaches it as the **`production-pair`** workflow artifact. Nothing is tracked at HEAD, so a
rebuild cannot re-add the key to a ref. The earlier claim that `git log --all -- production/
dist-single/` returned **0 commits** was wrong: measured 2026-11-08 it returns **39** — 0 at
`HEAD`, most on the local `archive/origin-main-2026-10-30` ref, the rest in the ancestry of the
two `vercel/install-vercel-web-analytics-*` branches. Those two heads carry neither directory in
their trees (their ancestry still holds 6 and 5 commits that did), and the remote's `main` is the
rewritten `52ab0fb`. What remains is deliberate: the same key in the tracked
`.env.production` (build-time config) and in `vercel.json`. Purging those would delete working
configuration to hide a key that is served to every browser on purpose — the fix for the anon key
giving away more than it should is RLS and the `anon` grant revocation, which is already done
(round 2, `20261030120000`), not history editing.

### M-4a — a legacy `service_role` JWT is still reachable by SHA

M-4's claim that no `service_role` key is committed anywhere did not survive a re-scan. On
2026-11-08, `gitleaks git --log-opts=--all` reports **69 findings over 37 commits**, and three of
them decode to **`role=service_role`** — all inside
`.cloud-attachments/imported-conversation-6c40ccc832fec62d985d040e711dd978b7635ca742742efd925e83f981848e09.json`
at **`4fc0e8a`**, the pre-rewrite `ci-maintenance` tip. The key carries `ref=zzliiazovezhxbmfeqco`
and a ten-year `exp`, and it is a **legacy** HS256 key, so it went inert when legacy keys were
disabled on 2026-10-30 — nothing can authenticate with it while that setting stays off.

The exposure that remains is delivery, not power. `4fc0e8a` is on no advertised branch, but
**GitHub still serves it by SHA**: `git fetch origin 4fc0e8a462262c7da02f581baa142eac61437362`
succeeded on 2026-11-08, so the file and its key are one request away for anyone holding that
hash. `.cloud-attachments/` is ignored now and no remote branch carries it; this is a cached
object, not a path back into the repository. Closing it means evicting the object (delete and
recreate the repository, or GitHub Support), and re-enabling legacy keys before that happens
would turn it live again.

### L-1 — dependency advisories

`npm audit --omit=dev`: **0 critical, 9 high, 5 moderate** (14 total).

- `zod` (high) — the only one with a real exploit shape (memory exhaustion on adversarial
  input). Its fix is a breaking major bump, so it is a planned upgrade, not a patch.
- `postcss` (high) — build-time, so the exposure is the build environment, not the running SPA.
- The rest (`lodash`, `nanoid`, `minimatch`, `glob`, `brace-expansion`, `picomatch`,
  `source-map-js`, `fflate`, `postcss-selector-parser`, `react-router`, `react-router-dom`,
  `yaml`) are transitive or tooling advisories. Worth an update pass; none is a remote code path
  a student can reach.

### I-1 — `_seed_fixes`

A leftover seeder table with `SELECT/INSERT/UPDATE/DELETE` granted to `anon`, RLS enabled and
**no policies** — so it is unreachable, it just looks alarming in a grants listing. Dropping it
is a data deletion, so it was left alone rather than done unasked.

## Checked and found sound

These were reviewed by hand and needed no change; they are recorded so the next review does not
re-derive them.

- **RLS coverage.** Every table in `public` has RLS enabled (0 tables off), and no
  `anon`/`PUBLIC` policy grants a write with a `true` predicate. Every write policy is scoped
  by `auth.uid() = user_id`.
- **No correct answers to the browser.** `browse_questions`, `get_practice_questions`,
  `get_review_questions` and `get_student_questions` do not select `correct_option` — checked in
  the live function sources, not inferred from the client. Grading happens in `grade_quiz`.
- **Admin policies.** Every admin policy asks `is_admin(auth.uid())` or inlines the same
  role-plus-`is_aal2()` test. The five policies that mention `has_role` without `is_admin` are
  parent policies (`'parent'`), not admin ones — an apparent finding that did not survive
  reading the expressions.
- **XSS sinks.** All 13 `dangerouslySetInnerHTML` sites in `src/` and `frontend/src/` are
  either wrapped in `DOMPurify.sanitize` or fed by our own KaTeX/HTML builder, with KaTeX run
  with `trust` left off and the sanitizer applied *before* the maths pass. The one raw
  `innerHTML` (pdf export) and the chart primitive take no user input.
- **Edge-function gates.** Every function that writes with `service_role` has its own gate:
  `stripe-webhook` verifies the `Stripe-Signature` HMAC in constant time; `email-events`
  verifies the svix signature; `weekly-digest`, `welcome-email`, `feedback-alert` and
  `past-papers-harvest` require a shared secret header and **fail closed** when the secret is
  unset; `draft-content` checks the `service_role` claim; `manage-accounts` and
  `generate-questions` decode the gateway-verified token and refuse at AAL1 with
  `mfa_required`.
- **Secrets in source.** No `sbp_`, `sk_live_`/`rk_live_` or service-role key in committed
  code. The Gitleaks hits are the anon JWT (public by design) and the dev session file above.
- **`plans`.** Zero policies, but granted to `anon` — which reads as alarming and is correct:
  the only reader is the `billing` function under `service_role`, and the site's price copy
  comes from `frontend/src/lib/plans.generated.ts`.
- **Storage.** No `storage.objects` policy grants admin rights without `is_admin`.

## Verification performed

- `.freebuff/probe-security-hardening.cjs` — **24/24 pass**, covering both rounds plus the RLS,
  grant and write-policy invariants. It asserts against the catalog, so a future migration that
  re-grants `PUBLIC` `EXECUTE` or hands `anon` its write grants back fails it. Seven checks are
  new: anon write/TRUNCATE grants, authenticated TRUNCATE, `restore_content_revision`'s AAL2
  gate, the three self-tampering policies, the `past-papers` bucket read, the parent-link
  INSERT policy, and the `link_student_by_email` grant shape.
- Round-2 migration applied only after a `BEGIN … ROLLBACK` dry run, then every effect read back
  from the catalog: 0 anon write grants, 0 authenticated TRUNCATE, 50 anon SELECT grants kept,
  `restore_content_revision` no longer contains a raw `role = 'admin'`, the three policies gone,
  `link_student_by_email` anon=false / authenticated=true.
- `supabase/base.sql` regenerated (`golden-dump.cjs`, 57 tables / 73 functions / 148 policies)
  and re-smoke-tested — full file executes and rolls back cleanly.
- CSP verified in real Chrome with the shipped headers: 0 violations, 0 console errors on 5
  routes.
- `tsc --noEmit -p tsconfig.app.json` — clean.
- `vitest run` — 43 of 44 files pass. The one failure is
  `frontend/src/lib/authBootstrap.test.ts`, which needs a jsdom `localStorage`; this Node 26
  runtime exposes its own and the test file's environment does not override it. Pre-existing
  and unrelated to these changes.
- Both migrations were applied only after a `BEGIN … ROLLBACK` dry run, and the resulting
  grants and policy expressions were read back from `pg_catalog` afterwards.

## Files changed

Round 1 (29 Oct):

- `supabase/migrations/20261029210000_security_hardening_anon_rpcs.sql` — new.
- `supabase/migrations/20261029211000_content_integrity_aal2.sql` — new.
- `frontend/src/components/dashboards/ParentDashboard.tsx` — link form uses the RPC.
- `frontend/src/integrations/supabase/types.ts` — the RPC's signature.
- `.freebuff/probe-security-hardening.cjs` — new regression probe.

Round 2 (30 Oct):

- `supabase/migrations/20261030120000_security_hardening_r2.sql` — new: the grant revocation,
  the AAL2 fix, the three dropped policies plus the admin one, the bucket policy, and
  `link_student_by_email`.
- `vercel.json` — HSTS, Permissions-Policy, COOP and CSP.
- `frontend/src/components/dashboards/ParentDashboard.tsx` — linking is one RPC call.
- `frontend/src/integrations/supabase/types.ts` — `link_student_by_email` signature.
- `supabase/base.sql` — regenerated from the live schema.
- `.freebuff/probe-security-hardening.cjs` — 7 new checks.
- `.freebuff-tmp/palette-session.json` — deleted (see M-3).

History rewrite (30 Oct, later the same day):

- `.githooks/pre-commit` (new) + `.gitattributes` — the commit-time Gitleaks gate that stops the
  next leak, verified to block and to fail closed (see `docs/pre-commit-secret-scan.md`).
- `scripts/db-backup.cjs`, `scripts/db-restore.cjs`, `docs/database-backup-and-restore.md`,
  `.freebuff/probe-db-restore.cjs` — encrypted off-site dump plus a restore runbook, for the
  "someone deleted the content" case.
- Git history — `palette-session.json` removed from all 284 rewritten commits on every ref;
  `production/` and `dist-single/` removed from `main` and every rewritten ref.
- `.gitignore` — `production/` and `dist-single/` (lines 15 and 160), so a rebuild cannot
  recommit the key-bearing bundle.
- `.github/workflows/build-production-pair.yml` — rebuilds the pair on every push to `main` and
  publishes it as the `production-pair` artifact; the pair is generated output, never source.


## Round 3 — 31 October 2026

Round 3 asked a different question again: not "is every policy right" but "what
does the *grant* let a browser read, regardless of policy". Introspecting the
live catalog (73 functions, 15 unconditional SELECT policies, 6 buckets,
column privileges) found one hole that made the whole grading model optional.

| # | Severity | Finding | Status |
|---|---|---|---|
| H-7 | **High** | `anon` **and** `authenticated` held `SELECT` on `questions.correct_option`, so the answer key for all 4,373 questions was readable with the publishable key. RLS cannot fix a column, and a column REVOKE cannot subtract from a table-level GRANT | **Fixed** |
| M-9 | Medium | Twelve `SECURITY DEFINER` trigger bodies were executable by `anon` and `authenticated`; `get_profile_id` was an unused uid-existence oracle | **Fixed** |
| L-4 | Low | `lesson-resources` was a **public** storage bucket (0 objects, 0 references) | **Fixed** |
| M-10 | Low | Auth `uri_allow_list` accepted `https://clutch-*-clutch-marks.vercel.app/**`, a wildcard preview domain that can receive tokens | **Fixed** |
| L-5 | Low | CSP had no `script-src-attr`, `worker-src`, `manifest-src` or `media-src`; no CORP / cross-domain-policy headers | **Fixed** |

### H-7 — the answer key was a readable column (fixed)

**Evidence.** `information_schema.column_privileges` showed
`anon` and `authenticated` each holding `SELECT` on
`correct_option, created_at, difficulty, explanation, id, objective_id, options,
question_text, quiz_id, sort_order, statement_id` on `public.questions`, and
`role_table_grants` showed a **table-level** `SELECT` behind it. The only RLS
policy on the table is `using (true)` for `authenticated`.

**Impact.** One request — `GET /rest/v1/questions?select=id,correct_option` with
the publishable key every browser already holds — returned the answer key for the
entire estate. `grade_quiz`, the whole "correct answers never reach the browser"
invariant, and every quiz percentage were advisory only. `explanation` was worse
in practice: it states the answer in prose, so a student could read it before
answering.

**Why the earlier review missed it.** Round 1 checked the *functions*
(`browse_questions`, `get_practice_questions`, `get_review_questions`,
`get_student_questions`) and found none of them selected the column. That was
true and irrelevant: the table itself was still granted. This is the same class
as H-4 — the policy layer was reviewed, the privilege layer was not.

**Fix.** The table-level `SELECT` is revoked from `anon` and `authenticated`,
and the safe columns are granted back explicitly (`id, quiz_id, question_text,
options, difficulty, objective_id, statement_id, sort_order, created_at`).
Postgres cannot subtract a column from a table grant, so this order is the only
one that works. The two admin screens that legitimately need the key
(`AdminQuizzes`, `AdminQuestionBank`) moved to `admin_quiz_questions(uuid)` and
`admin_question_bank(integer)`: `SECURITY DEFINER`, `is_admin(auth.uid())`-gated
(role **and** AAL2), `EXECUTE` to `authenticated`/`service_role` only.

**Verified live, not asserted.** `.freebuff/probe-answer-key-live.cjs` creates a
throwaway funded student, and with its real access token: safe columns read 200;
`correct_option` and `explanation` both 403 `42501`; both admin RPCs 403
`not authorized`; the student's own `get_student_questions` still 200; the
publishable key alone is refused. The account is deleted in the same run (9/9).

### M-9 — internal definer machinery off the browser grant (fixed)

`handle_new_user`, `log_student_activity`, `notify_admins_error_feedback`,
`notify_admins_new_feedback`, `notify_feedback_reply`,
`pdpl_notify_admins_of_request`, `pdpl_snapshot_request_email`,
`send_welcome_email`, `trg_practice_attempt_objective`, the three `xp_on_*`
triggers and `rls_auto_enable` are all `RETURNS trigger` or event-trigger
bodies, so PostgREST cannot call them — a plain `CALL` is refused. They were
still `EXECUTE`-able by `PUBLIC`, which is one `CREATE OR REPLACE` (which resets
the ACL to the default) away from being the `notify_admins_of_sensitive_event`
bug again. `EXECUTE` is now `service_role` only; triggers are unaffected because
trigger firing does not check the privilege. `get_profile_id(uuid)` — an unused
uid → profile-id oracle — loses its browser grant for the same reason.

### M-10 / L-4 / L-5

- `uri_allow_list` no longer accepts `https://clutch-*-clutch-marks.vercel.app`.
  A wildcard preview host is a host an attacker may be able to claim; an auth
  redirect to it hands over the recovery token. Preview deployments now need a
  host added deliberately.
- `storage.buckets.public` is `false` for `lesson-resources`. A public bucket
  serves any object to anyone with the path, which would have bypassed the lesson
  sales gate the moment a file was uploaded. It held 0 objects and nothing in the
  code referenced it, so nothing breaks.
- `vercel.json` gains `script-src-attr 'none'` (React never needs an inline
  handler), `worker-src`, `manifest-src`, `media-src`,
  `X-Permitted-Cross-Domain-Policies: none` and
  `Cross-Origin-Resource-Policy: same-site`.

### Regression probe

`.freebuff/probe-security-hardening.cjs` is **29/29** and now asserts: neither
browser role can read `correct_option` or `explanation`; both admin RPCs exist,
are `is_admin`-gated and are not anon-reachable; the fourteen internal definer
functions are not browser-executable; no storage bucket is public.

### Still open

H-3 (the unrotated `sbp_` project token) and H-6 (no PITR; the encrypted backup
job still needs the owner's passphrase and bucket) were the open items at the time
of this round. **H-3 was closed on 2026-11-12** (the old token answers `401`);
H-6 remains an owner/backup action.

## Round 4 — 1 November 2026

### Injection audit: nothing to fix, and that is the finding

Rounds 1–3 closed privilege holes. This round asked the question the report had
not answered: **is any browser-reachable SQL built from caller text?** Exactly two
`public` functions use dynamic SQL — `rls_auto_enable` (service-role only) and
`export_my_data` (browser-executable). `export_my_data` formats with `%I` over a
literal array of table names; its `EXECUTE` line concatenates nothing, and the
only value bound is `auth.uid()`. No browser-executable `SECURITY DEFINER`
function writes rows. The probe now asserts all three, so a future function
cannot quietly reintroduce the pattern.

### Rate limiting: added

One limiter existed (`login_lookup_throttle`); nothing stood in front of AI
marking or Checkout. `20261101120000` adds `rate_limit_events` and
`consume_rate_limit`, wired to two buckets: `ai_marking` 6/hour in
`ai-correction` and `billing_checkout` 10/hour in `billing`, both failing closed
with their own 503. Verified live by `.freebuff/probe-rate-limits.cjs` (12/12):
the budget refuses the call over the limit with a `retry_after`, buckets are
independent, a session cannot charge another account's uid (403), and the counter
table is unreadable through PostgREST.

**Stated plainly: this does not make injection less likely.** It limits how many
times an action can be attempted. The parameterised statements are what make
injection impossible.

## Round 5 — 10 November 2026 (scan pass)

Scope, boundaries and invariants for this round live in `SECURITY_MODEL.md`; the
attack surface is mapped in `SECURITY-MAP.md`. Driver: credentials must be
unreachable to anyone who is not the owner.

**Scanners run:** gitleaks 8.30.1 over every ref and the whole history;
`bun audit` against `bun.lock` (600 packages); a live header/response check
against `https://clutchmarks.study` in real Chrome.

**Not run, recorded as gaps not passes:** semgrep, osv-scanner, Trivy and Docker
are not installed on this machine, and OWASP ZAP needs Docker. `npm audit`
cannot run because only `bun.lock` is committed (`ENOLOCK`).

| Result | Count | Triage |
|---|---|---|
| gitleaks, history (`--log-opts=--all`) | 96 findings over 5 paths | Triaged below; no live secret |
| gitleaks, `aws-access-token` | 40 | **False positive.** One distinct 20-character value, SHA-256 `9ee0854d1c…`, which matches the documented fake test key in `scripts/security-weekly.cjs`; the blob contains no `SecretAccessKey`, so it could not authenticate even if it were real |
| gitleaks, `jwt` | 50 | 44 `role=anon` (the public key, in `production/`, `dist-single/`, `.env.production`, `vercel.json` — public by design) and **6 `role=service_role`**, all in one history-only attachment |
| gitleaks, `generic-api-key` | 6 | Same attachment blob; no credential |
| `bun audit` | 2 moderate | **Accepted.** `glob` and `minimatch`, reached only through `tailwindcss > sucrase` and `eslint > typescript-eslint` — build-time, never in the bundle; `bun audit fix` reports "Fixed 0 of 2" because the fix needs a cross-major bump that breaks those parents |
| Live headers | blocked | The domain answers a Vercel Security Checkpoint (**429**) to curl **and** to real headless Chrome, so response headers could not be read from the deployment. Verified in `vercel.json` instead |

### The 6 `service_role` findings are inert, and that is measured

All six are inside
`.cloud-attachments/imported-conversation-6c40…json` (5 MB), three at `8fb1414c`
and three at `4fc0e8a4`; the file is absent from the working tree and from every
advertised branch. Proved inert on 2026-11-10 by sending one of them to
`/rest/v1/questions`: the API answers **401 `Legacy API keys are disabled`**. A
key that cannot authenticate is not a credential leak, whatever its role claim
says — but it becomes one again the moment legacy keys are re-enabled, so that
setting is now a security control, not a convenience.

Same request, modern publishable key: **401 `42501`** on `questions`. The answer
table is not readable by a browser role at all, which is INV-2 holding live.

### Fixes made in this round

- **The weekly pass was never scheduled.** `scripts/security-weekly.cjs` existed
  and nothing ran it, so history scanning and dependency advisories only happened
  when someone remembered. `.github/workflows/security-weekly.yml` now runs it
  Mondays 04:23 UTC, on dispatch, and on changes to the script or the workflow.
  It installs gitleaks, then fails loudly if the scanner is missing — a schedule
  that silently skips is worse than a red run.
- **The two known advisories are accepted by id, not by rule.** The script used
  to fail on any advisory, which would have made the new schedule red every week
  and therefore ignored. It now accepts these two GHSA ids with their reason, so
  a *new* advisory still fails the run.
- **`bun audit fix` was attempted and reverted by not applying.** It proposes
  `glob 10.5.0 → 14.0.2` and `minimatch 9.0.7 → 11.0.1`, outside the ranges
  `sucrase` and `typescript-eslint` declare. `bun.lock` is byte-identical to its
  pre-fix copy; typecheck, 839 tests and the production build all pass.

### One finding is left deliberately red

The weekly pass now exits **1** on exactly one thing: the six `role=service_role`
tokens and six generic-key matches in that history-only attachment. They cannot
authenticate, so this is not a live credential leak — but a service-role key is
the one credential whose presence in history should never be silently accepted,
so it is not allowlisted. `.github/workflows/security-weekly.yml` therefore runs
red on purpose until the object is evicted; the workflow file says so, so the red
is a reminder rather than a mystery.

**Decision for the owner:** evict the object (delete and recreate the repository,
or ask GitHub Support to garbage-collect `4fc0e8a` / `8fb1414c`), or accept the
inert key as a documented risk. Eviction is the only one that satisfies "nobody
can get to our keys"; neither option is safe to do unasked, because both touch
history the owner may still need.

## Round 6 — 10 November 2026 (manual review)

Scanners cannot see authorisation logic, so this round read the live catalog and
the function sources by hand. `trailofbits/sharp-edges` was read and applied:
the question asked of every interface was "what does the easy path do", not "is
there a bug on this line". The GKE and mobile-storage skills in this stage's list
were set aside as not applicable — there is no cluster and no mobile client.

### The 14 anon-executable definer functions, classified

`SECURITY-MAP.md` counted 14. Reading the bodies splits them into three groups,
and only one group was actually wrong.

| Group | Functions | Verdict |
|---|---|---|
| Predicates | `has_role`, `is_admin`, `is_linked_parent`, `i_am_parent` | Safe. They answer a question about a uid and hold no data. `has_role` is an oracle for "does this uid hold this role", not a way in |
| Gated readers | `browse_questions`, `lesson_bodies`, `note_bodies`, `note_body_presence`, `quiz_files`, `search_note_ids` | Safe. Each re-derives `auth.uid()` and applies `is_admin` / `has_active_plan` / `teacher_covers_level` / the one-free-row rule inside the body. That is the point of the `20261103130000` design: the gate lives where the row is read, not only in the component |
| **Trigger bodies** | `snapshot_content_revision`, `write_admin_audit_log`, `protect_profile_identity_fields`, `enforce_user_roles_writer` | **Wrong grant, no exploit.** All four return `trigger` and read `TG_OP`/`TG_TABLE_NAME`, so a direct call fails — but shipping `EXECUTE` to `PUBLIC` for a function nobody may call is surface with no purpose |

The fourth group is why this round mattered. Postgres grants `EXECUTE` to
`PUBLIC` on every new function, so these four were public by omission, not by
decision, and nothing in the codebase showed it: the grants are not in
`supabase/base.sql` and not in any TypeScript file.

**Fix (`20261110180000`):** revoked `EXECUTE` from `public`, `anon` and
`authenticated` on all four. Trigger firing does not check `EXECUTE`, so no
behaviour changes — confirmed 17 triggers still wired, and no other function in
the schema calls any of the four by name.

**Deliberately not revoked:** `has_role` / `is_admin` / `is_linked_parent` /
`i_am_parent`. RLS policies call them *as the querying role*; revoking from
`anon` would turn a public read into `permission denied for function` instead of
`false`. Hardening that breaks the site is not hardening.

### Where the keys actually live

Read from inside the function environment and from the built output, not
assumed:

- The browser bundle carries exactly one credential, the modern publishable key
  (`sb_publishable_…`), which is public by design; `questions.correct_option`
  still answers `42501`, so that key cannot read the answer key.
- The only `sb_secret_` occurrence in the built artifact is `supabase-js`'s own
  prefix test (`t.startsWith("sb_publishable_")||t.startsWith("sb_secret_")`),
  not a key.
- `service_role` appears in source only as a *role comparison* in `draft-content`
  and in prose. No function file contains a key literal; each reads
  `Deno.env.get(...)`.
- Every shared-secret function fails closed when its env var is missing
  (401/500 with a log), and `stripe-webhook` verifies HMAC-SHA256 in constant
  time with a 5-minute tolerance, so a replay window and a forged event are both
  closed.

### Authorisation, area by area

| Area | What was checked | Result |
|---|---|---|
| Admin authority | `is_admin` = role **and** `aal2`; 6 admin RPCs and 76 policies | Holds. `manage-accounts` and `generate-questions` repeat the check because their service-role writes bypass RLS |
| Student-facing functions | `ai-correction`, `billing`, `quiz-feedback`, `serve-material`, `study-planner`, `resolve-login-email` | Each calls `auth.getUser` and scopes to that uid |
| Cron/mail functions | `weekly-digest`, `past-papers-harvest`, `welcome-email`, `feedback-alert` | Shared secret header compared to the env value, fail closed; not callable by a browser |
| Webhooks | `stripe-webhook`, `email-events` | Signature verified before any write; `stripe-webhook` is the only writer of subscription state |
| Uploads | `homework-uploads` path shape vs `ai-correction` guard | The bucket policy pins folder `[1]` to `auth.uid()` and the function refuses a path outside the caller's folder |
| Rate limits | `consume_rate_limit` inside the definer body, insert-before-count | Holds; a session cannot charge another uid |

`node .freebuff/probe-security-hardening.cjs` re-ran after the migration:
**30/30**.

### What is still open, ranked

The short version, which is also the answer to "can anyone reach our keys":

1. **Inert `service_role` tokens in git history** — cannot authenticate (401
   `Legacy API keys are disabled`), but they are the one credential that should
   not be there. Only the owner can decide to evict them.
2. **Legacy keys must stay disabled.** Nothing in this repo turns them on again;
   re-enabling them re-arms six keys in public history. Worth an explicit note in
   the runbook, because it now reads like a free win instead of a control.
3. **Edge functions with `verify_jwt: false`** are safe only because each answers
   401/403 itself. A new function copied from one of them inherits the risk
   silently — the shared-secret header must come with it.
4. **Two dev-only advisories** (`glob`, `minimatch`), unfixable without breaking
   `sucrase`/`typescript-eslint`; accepted by id in the weekly script, so a new
   advisory still fails.
5. **Live headers remain unverified** — the production domain answers a Vercel
   challenge to bots, so this was checked in `vercel.json` (HSTS, CSP, COOP,
   Permissions-Policy, `script-src 'self'`) rather than over the wire.

## Final report — 10 November 2026

Ranked by what an attacker could actually do with it. "Residual" means no fix is
possible from inside this repository.

| # | Severity | Finding | Evidence | Impact if exploited | Status |
|---|---|---|---|---|---|
| 1 | High (residual) | Six `service_role` JWTs in git history | gitleaks over `--all`; 3 at `8fb1414c`, 3 at `4fc0e8a4`, all inside one 5 MB `.cloud-attachments/` blob | Those keys are the whole database with RLS bypassed. **Inert today** — a live request answers `401 Legacy API keys are disabled` — so the exposure is contingent on legacy keys being re-enabled | **Open — owner decision** (evict the object or accept it) |
| 2 | Medium | Four trigger bodies granted `EXECUTE` to `PUBLIC` | catalog ACL: `=X/postgres` on all four | None reachable as a plain call (`TG_OP` is null outside a trigger), so this was surface, not a hole — but it is surface that a `CREATE OR REPLACE` silently re-adds | **Fixed** — `20261110180000`, plus a new assertion in the hardening probe |
| 3 | Medium | The weekly security pass was never scheduled | `scripts/security-weekly.cjs` existed; no workflow referenced it | Secret or advisory drift would go unnoticed until someone remembered to run it by hand | **Fixed** — `.github/workflows/security-weekly.yml`, Mondays 04:23 UTC |
| 4 | Low | Two dev-only advisories (`glob`, `minimatch`) | `bun audit`; both reached only through `sucrase` / `typescript-eslint` | Build-time DoS at worst; nothing reaches a student's browser | **Accepted by id** in the script, so a new advisory still fails |
| 5 | Low | Re-enabling legacy keys would re-arm item 1 | Nothing in the repo tracks the setting | Six readable keys in public history would become live | Documented here and in `docs/key-rotation.md`; keep them disabled |
| 6 | Info | Live response headers could not be read | production origin answers a Vercel checkpoint to curl and headless Chrome (`429`) | None — the config is the source of truth and it sets HSTS, CSP, COOP, `Permissions-Policy` | Gap recorded, not a pass |

### Does anyone else have our code, keys or secrets?

- **Secrets:** no credential is in a tracked file. The browser bundle carries the
  publishable key alone, and that key cannot read `questions.correct_option`
  (`42501` measured). Function secrets live in the function env, never in source.
- **Keys:** the only reachable ones are the six inert tokens in item 1.
- **Code:** the application source is served to every browser by design (it is an
  SPA); the server logic — RLS, the 98 definer functions, the function bodies —
  is not in the bundle.
- **Repository:** `Nochills21/Clutch-Marks-` is **private** — the GitHub API
  reports `visibility: private` and an unauthenticated request for it returns
  404; an anonymous `ls-remote` is refused, so only credentialled access can
  reach the history. That is what shrinks item 1 from "public leak" to "anyone
  who already has repository access", and it is the whole reason item 1 is a
  residual risk rather than a breach.
- **Who can read it:** exactly two accounts — `Nochills21` (admin) and `yznx4`
  (**write**, no admin). No deploy keys are configured, so no machine identity
  can clone it, and an outside fork is impossible while the repo is private.
  A write collaborator can read every branch *and* the history blob from item 1,
  which makes that second account the real boundary of the key exposure: if
  `yznx4` should no longer have push access, removing it leaves the owner as the
  only reader. Not changed here — access review is the owner's call, and the
  review has no evidence about whether that account is expected.

### Verification actually run after the fixes

| Check | Result |
|---|---|
| `node .freebuff/probe-security-hardening.cjs` | **30/30**, now covering 18 internal functions instead of 14 |
| `tsc --noEmit -p tsconfig.app.json` | 0 errors |
| `vitest run` | **839 passed** (80 files) |
| `npm run build` | success — 897 pages prerendered, 1,702 CSS classes resolve |
| `.freebuff/golden-dump.cjs` + `smoke-base.cjs` | base.sql regenerated (98 functions, 46 grant/revoke lines) and re-executes cleanly |
| `scripts/security-weekly.cjs` | exits **1** on item 1 only — the intended signal, not a regression |
| `gitleaks git --log-opts=--all` | unchanged at 96, all triaged above |

## Round 7 — 10 November 2026 (Android offline surface)

The Android work added two new places where data lives on the device: an
IndexedDB cache of note/lesson bodies and a queue of flashcard reviews made
offline. Both are new attack surface, so this round reviewed them as such.

**Scanners:** `gitleaks` is present and was re-run over the working diff
(`git diff | gitleaks stdin --redact`) — **no leaks**. `npm audit --omit=dev`
reports **3 moderate**, all the `glob`/`minimatch` advisories reached through
`sucrase` (Tailwind) and `typescript-eslint`; build-time only, no runtime path,
already accepted by id in `scripts/security-weekly.cjs`. `semgrep`,
`osv-scanner`, `trivy` and `docker` (needed for the ZAP baseline) are **not
installed on this machine** — recorded as gaps, not passes.

### Finding: a queued practice attempt could never have been sent (fixed)

`practice_attempts` has SELECT policies and **no INSERT or UPDATE policy for a
user** — measured from `pg_policies`. A client-side queue for it would have
failed on every flush, silently discarding the student's work while telling them
it was saved. The outbox is therefore scoped to `flashcard_progress` only, the
one table where the browser holds both grants, and practice writes continue to
go through the server-side RPC that also awards XP. A unit test asserts the
queue type cannot quietly regain the second table.

### Why the cache cannot become a way around the paid gate

| Control | Evidence |
|---|---|
| Only server-returned bodies are stored | `shouldCacheBody` rejects `null`/empty; the RPC answers a refusal with **no row**, and the `error` branch is the only one that falls back to cache — so a refusal is never written, and never read back |
| Entries are per account | every entry carries `userId` and `readCachedBody` returns only when it matches the current user, so a second account on the same phone reads nothing |
| Entries carry their entitlement | `scope` is `paid`, `teacher:<level>` or `free`; `dropScopesExcept` can evict a scope the student no longer holds |
| Bounded | 40 MB budget, 60-day expiry, oldest-first eviction (`planPrune`, unit-tested) |

### Why the outbox cannot write someone else's row

`flashcard_progress` requires `user_id = auth.uid()` on **insert** and on
**update**, so a tampered payload is refused by RLS rather than trusted. The
flush is an upsert on `UNIQUE (user_id, flashcard_id)`, so a replayed queue
double-counts nothing. Errors keep the item queued instead of dropping it.

### Left open (low, recorded)

Cached bodies survive a sign-out: they are unreadable by the next account on the
same device (the `userId` check refuses them) and the APK sets
`allowBackup="false"`, but the ciphertext is still on disk inside the app
sandbox. Clearing the cache on sign-out is the tidy answer and is **not** in this
round — it belongs with the phase-2 work rather than being bolted onto the
auth flow untested.

### Build output, not source (measured)

`gitleaks dir mobile` reports **7** hits, all `generic-api-key`, and every one is
in generated output: `mobile/www/assets/*.js`, the Capacitor copy under
`mobile/android/app/src/main/assets/`, `build/intermediates`, and the local
JDK/SDK files under `.toolchain`. Reading the flagged bundle directly, the only
credential-shaped values are the **publishable** key (`sb_publishable_…`, which
ships to every browser by design) and `supabase-js`'s own `sb_secret_` prefix
test — no `sk_live`/`sk_test`, no `AKIA`, and no `sb_secret_` value. Those paths
are covered by `mobile/.gitignore` (`www/`, `build/`, `.toolchain/`, `keystore/`),
so none of it reaches the repository. The `keystore/` directory — which does hold
the release password — is ignored as well and is absent from the namespace.

Scanning the raw working diff with `gitleaks stdin` reports 28 matches, but stdin
scanning has no filename, so the repository's allowlist cannot apply; the
path-aware scans of every changed source tree (`src`, `frontend/src`, `scripts`,
`supabase`) report **no leaks**, and each new offline module was scanned
individually and is clean.

No critical or high finding is open.

### What the owner has to do

1. **Decide on item 1.** Evicting `4fc0e8a` / `8fb1414c` (recreate the repo, or ask
   GitHub Support) is the only step that closes it fully. Nothing here can do it
   safely without permission, because it rewrites history.
2. **Keep legacy API keys disabled.** That single setting is what makes item 1
   harmless.
3. Optionally revisit item 4 when `sucrase` and `typescript-eslint` widen their
   ranges; the script accepts them by id, so nothing hides.

## Round 8 — 10 November 2026 (notes paper filter)

Feature: the notes library gained a per-paper filter and per-row paper labels;
membership is derived from `past_papers.topic_id` through a generated manifest
(`frontend/src/lib/paperManifest.generated.ts`).

**New attack surface: none.** The change adds no table, query, RPC, edge
function, bucket, grant, policy or dependency. `package.json` and
`package-lock.json` are unchanged. The only new data is a build-time constant
(topic ids per paper label) read from rows that were already public.

Reviewed area by area:

- **Authorisation cannot be widened by a filter.** The selector narrows a list
  the server already scoped to the student's picked levels; it never asks the
  database for more. Critically, the one-free-note-per-subject-level picker
  (`openableIdsAcrossLevels(notes, …)`) is computed from the **unfiltered**
  `notes`, not `paperFiltered` — filtering or searching cannot move the free note
  or unlock a locked row. Locked rows still route to `/pricing`.
- **Input handling.** A paper label only ever reaches a `<Select>` value and
  React-escaped text; there is no `dangerouslySetInnerHTML`, no query string, no
  SQL. Unknown labels are shown verbatim rather than interpolated anywhere.
- **Data exposure.** The manifest is bundled into the client, so it is public —
  it must be, in a static SPA. It contains topic ids and paper labels only (no
  note titles, bodies, file paths or user data), for curriculum structure already
  published in the sitemap and on topic pages. Accepted, with that reasoning.
- **Fail-closed filtering.** An unknown paper yields an empty shelf with an
  explanation rather than the whole library, so the filter cannot tell a student
  every note is on a paper none of them are on.

Scanners on this change:

- `gitleaks stdin` over the diff of the seven touched files and both new
  documents: **0 findings**. (A whole-tree `gitleaks dir` on this checkout reports
  28, all from the pre-existing `.cloud-attachments/` deletions and stale legacy
  keys documented in `AGENTS.md`; none is in this change.)
- `npm audit --omit=dev`: **3 moderate**, the pre-existing `glob`/`minimatch`
  advisories the weekly security pass already accepts by GHSA id — unchanged by
  this work, which adds no dependency.
- `node .freebuff/probe-security-hardening.cjs`: **30/30 pass** (no function
  grants, policies, bucket visibility or answer-key exposure regressed).

**Open findings: none critical or high.**

## Signed desktop release and auto-update — Convio `prj_d8ab04bf3509bdd7c863`

Scope: `desktop/main.cjs`, `desktop/package.json`, `desktop/scripts/*` and
`.github/workflows/desktop-release.yml`. The renderer, database, RLS, edge
functions and Vercel deployment are unchanged. The threat is a malicious or
unsigned update being accepted, or release credentials leaking through CI.

### Controls reviewed

- **A release cannot be unsigned.** `require-release-env.cjs` runs before
  electron-builder and requires the PFX, password and release token. No value is
  printed. It exits `2` on this machine today, which is the intended fail-closed
  result.
- **Both runnable binaries are checked.** `verify-signature.cjs` requires
  `Get-AuthenticodeSignature` status `Valid`, a signer certificate, a future expiry
  and a timestamp for the installer **and** `Clutch Marks.exe`.
- **The updater cannot skip publisher verification.** electron-builder writes a
  certificate-derived `publisherName` into `app-update.yml` only when signature
  verification is enabled. `verify-update-metadata.cjs` now rejects a missing
  `publisherName`; without this, `NsisUpdater.verifySignature()` returns `null` and
  accepts the download.
- **Update payload integrity.** The public GitHub feed is HTTPS; `latest.yml`
  carries SHA-512; the downloaded NSIS installer is checked against the publisher
  before `quitAndInstall`. The app has no GitHub token.
- **CI secret scope.** The PFX, password and PAT are attached only to the
  `Build, sign and publish` step, not to the job, so `bun install` and
  `npm ci` install scripts do not receive them. `actions/checkout` uses
  `persist-credentials: false`. Workflow permissions are read-only; publishing uses
  the separately scoped `RELEASE_REPO_TOKEN`.
- **Test isolation.** `setupAutoUpdate` returns early for source runs, `--verify`,
  `--offline-verify` and capture runs, so the security/offline gates never contact
  the release feed.
- **Packaging.** Dependency source maps are excluded (`!node_modules/**/*.map`); the
  rebuilt unpacked archive has 6,463 entries, 0 maps, and 38 electron-updater files.
  The archive is gitignored.

### Scanner results

- `gitleaks dir desktop/scripts`: **0 findings**.
- `gitleaks dir desktop`: **3 findings**, all `generic-api-key` in
  `desktop/release/` (the extracted harness bundle and two `app.asar` copies), all
  the known Supabase **publishable** key that ships to every browser. The release
  directory is untracked and gitignored; no source or workflow finding exists. The
  package scan already rejects `sb_secret_`, `service_role`, legacy JWTs and private
  keys.
- `npm --prefix desktop audit --omit=dev`: **0 vulnerabilities**.
- `npm --prefix desktop audit`: **6 moderate, 0 high, 0 critical**, all in the
  dev-only electron-builder / `@electron/universal` / `dmg-builder` / `minimatch`
  build chain. They are not shipped in the app, and `npm audit fix --force` would
  cross a major version; left for the build-tool upgrade rather than forced here.
- `osv-scanner` and `semgrep`: **not installed**, so not run. No claim is made for
  them; the feature-specific static checks above and `node --check` cover the new
  CJS paths.
- Metadata fixture: pass. Fail-closed release gate: exit `2`. Old unsigned
  installer: `NotSigned` (expected negative result).

### Findings

1. **Fixed before handoff — release credentials were job-wide.** They are now scoped
   to the signing/publish step, and checkout no longer persists credentials.
2. **Fixed before handoff — a missing publisher name would disable update signature
   checks.** The metadata verifier now fails closed when `publisherName` is absent.
3. **Open, accepted — the public release repo is a trust boundary.** A compromised
   release-repo PAT or account could publish a replacement installer. The
   certificate-pinned publisher check rejects a file not signed by the configured
   certificate; the PAT is fine-grained to this one repo and should have 2FA. This
   is a deployment/account control, not an app-code finding.
4. **Blocked, not a vulnerability — no signed artifact exists.** No trusted PFX or
   repository secrets are present, so the signed build and live update cannot be
   exercised yet. The current 1.5.0 installer is still unsigned.

**Open critical/high findings: none.**

## Due-card dock (2026-11-12)

**Scope:** the new `Due cards` dock figure, the user-keyed in-memory store, and the
flashcards-side publish/decrement path. No table, RLS policy, RPC, edge function,
secret, or dependency was added.

### Trust boundaries and controls

- **No new network or database path.** `DesktopDock.tsx` imports only the auth
  context, the local due-card hook and UI primitives; it has no Supabase client or
  flashcards query. `/flashcards` remains the only reader of progress and the
  cached card→set map, as required.
- **No cross-account display.** The store records the user id alongside the count
  and `getDueCardsSnapshot(userId)` returns `null` for any other id (and before the
  count is published). Sign-out clears it. The focused store tests cover the
  wrong-user and clear cases; the count itself is display state, not an authority.
- **No untrusted output.** The count is a number formatted with
  `toLocaleString()`; no HTML, URL, or user-controlled string is rendered by the
  new path. The store uses no `localStorage`, `sessionStorage`, `innerHTML`, or
  secret material.
- **No authorization change.** Rating still writes through the existing
  authenticated progress path and RLS; the dock is read-only. The decrement is
  never used to decide access or entitlement.
- **No new dependencies.** The feature uses only React and existing project code.

### Scanners

- `gitleaks dir` over `dueCards.ts`, `useDueCards.ts`, `DesktopDock.tsx`, and
  `src/pages/Flashcards.tsx`: **0 leaks** (four clean runs).
- `npm audit --omit=dev`: **3 moderate** entries in the existing
  `glob`/`minimatch` dev chain (including GHSA-g3hv-75wg-m249). These are the two
  dev-only advisories the repository's weekly security pass already accepts
  (GHSA-3g3m-2fjr-6pw4 and GHSA-g3hv-75wg-m249); no production dependency was
  added by this feature.
- `git diff --check`: clean.
- `osv-scanner`, `semgrep`, and ZAP: **not installed / not applicable**. The desktop
  preview is local, so there is no deployed endpoint for a passive ZAP scan. No
  claim is made for these tools.
- Static source checks found no Supabase import or due-card query in the dock and
  no storage/HTML sinks in the new store.

### Findings

1. **Open, accepted — existing dev dependency advisories.** Three moderate audit
   entries remain in the glob/minimatch chain. They predate this feature, are not
   shipped to the browser, and are already tracked by the weekly scan.
2. **No critical or high finding is open.** The temporary paid test subscription
   used for the browser rating journey was removed; no content was changed.

**Open critical/high findings: none.**

## Installer branding addendum (2026-11-12)

**Scope:** `desktop/build/installer.nsh`, the generated BMP/ICO assets, the two
art generator/checker scripts, and the NSIS block in `desktop/package.json`. The
app runtime, auth, database, update code and signing configuration are unchanged.

### Trust boundaries and controls

| Area | Control | Evidence |
| --- | --- | --- |
| Local artwork input | The generator reads only `public/brand/mark-512.png` and writes to a fixed map of paths under `desktop/build` | source review; no network, child process, user-controlled path or URL |
| NSIS include | Static copy plus `MUI_PAGE_WELCOME` and `MUI_UNPAGE_WELCOME` insertions. No `!system`, `!execute`, `File`, registry, elevation or install-section changes | `check-installer-design.cjs` rejects shell directives; build uses `-WX` (warnings as errors) |
| Finish-page behaviour | The builder's stock `MUI_FINISHPAGE_RUN` function remains; no custom finish macro. Installer and uninstaller copy use their own MUI page macros because MUI2 shares `MUI_*PAGE_*` settings | checker asserts `customWelcomePage`, `customUnWelcomePage`, `customUninstallPage` and the absence of `customFinishPage` |
| Installer resource paths | All build paths are relative, resolve under `desktop/`, and the checker rejects drive-letter, root-absolute and `..`-escaping paths | `installer design: PASS` |
| Shipped package | `build` is excluded from the app archive; no new runtime dependency was added | `package: no secrets, no maps, no .env`; `builder-debug.yml` lists `!build{,/**/*}` |
| Release integrity | The existing fail-closed PFX/token gate, Authenticode timestamp, publisher pin and public update feed are unchanged | `release-config: updater, signing, public feed and workflow contract OK` |
| Icon handling | The ICO is generated from the existing brand PNG with fixed sizes; it is data handed to NSIS, not code | generator/checker format assertions; warnings-as-errors NSIS build |

### Scanners and checks

- `gitleaks dir desktop/build`: **no leaks** (94.33 KB scanned, rerun after the page-copy fix).
- `gitleaks dir desktop/scripts`: **no leaks** (61.09 KB after the packaged-runtime harness was added).
- `gitleaks dir desktop/build/evidence`: **no leaks** (255.59 KB; screenshot, DOM, runtime JSON, packaged probe result and main log).
- `node desktop/scripts/capture-packaged-runtime.cjs`: **PASS**; it launches only the unpacked exe with an OS-temp profile and loopback CDP, then kills that process tree. No install, registry write, service change or new dependency. Evidence is in `desktop/build/evidence/`.
- `npm --prefix desktop audit --omit=dev`: **0 vulnerabilities**.
- `npm --prefix desktop audit`: **6 moderate** entries in the existing
  `minimatch`/`@electron/universal` build-tool chain. They are dev-only, predate
  this change, and are not shipped in the app; fixing them would force
  `electron-builder@25.1.0`, a breaking downgrade. No new dependency was added.
- `node --check` on both new scripts: pass.
- `node desktop/scripts/check-installer-design.cjs`: pass.
- `node desktop/scripts/verify-desktop.cjs --packaged-clean`: pass.
- `osv-scanner`, `semgrep`, Docker/ZAP: **not installed**. ZAP also has no
  deployed endpoint for this desktop-only change. No result is claimed for them.

### Findings

1. **Open, accepted — six moderate dev-only audit entries.** They are in the
   existing electron-builder tool chain, not the installed app; the production
   audit is clean. Tracked by the existing weekly security pass.
2. **Blocked, not introduced — the setup is still unsigned.** No PFX, password or
   release token exists on this machine, so SmartScreen and publisher identity
   remain owner actions. `dist:release` still refuses to start without them.
3. **Verification gap — the setup wizard was not launched.** The unsigned setup
   may be blocked by this machine's WDAC policy, and launching it would install
   software. The unpacked packaged app was launched and captured separately; the
   generated installer artwork was reviewed, but no claim is made that the running
   welcome/finish pages were clicked through.

**Open critical/high findings introduced by this feature: none.**

## Delivery security addendum (2026-11-12)

Scope: the Windows desktop delivery, the public `/downloads` change, and a project-wide
recheck of secrets, dependencies, RLS and the release gates.

### Active findings

- **No critical or high finding is open.**
- **Rotated: the two live shared secrets exposed in the historical `.cloud-attachments` blob.**
  The old `DIGEST_SECRET` / `weekly_digest_secret` and `HARVEST_SECRET` /
  `past_papers_harvest_secret` values were active in Supabase. Both function environment
  values and both `private.app_secrets` rows were replaced on 2026-11-12; the
  `weekly-parent-digest` cron was recreated from its idempotent migration with the new
  digest value. Verification:
  - `weekly-digest` with the old digest value and `{dryRun:true}` → **401**.
  - `weekly-digest` with the new digest value and `{dryRun:true}` → **200**; no email was sent.
  - Cron query: exactly one `weekly-parent-digest` job, command contains the new value and
    not the old value.
  - `private.app_secrets`: both rows contain the new values.
  - The old harvest value was deliberately **not invoked**; a harvest request would mutate
    the archive. Its function environment hash and table row were replaced instead, and no
    live harvest cron exists.
- **Revoked: the old `sbp_` project token.** `GET https://api.supabase.com/v1/projects` with
  the historical value returns **401**. The current token is not in the repository.
- **Inert: the six `service_role` JWTs in history.** They return
  `401 Legacy API keys are disabled` (legacy keys disabled 2026-10-30).
- **Inert: the historical shared-secret values remain in the attachment blob.** They are
  rotated and cannot authenticate. Evicting the blob or rewriting history is a separate
  owner choice; the weekly scan will stay red until then by design.

### Scans and checks

- `node .freebuff/probe-security-hardening.cjs`: **30/30** live catalog checks, including RLS
  on every public table, scoped `profiles` SELECT, no anon write policy, no client-supplied
  parent link, and no browser read of answer keys.
- `npm audit --omit=dev`: **3 moderate** (`glob`, `minimatch`, `sucrase`), all build-time
  transitive advisories; no high or critical. `npm --prefix desktop audit --omit=dev`: **0**.
- `node scripts/security-weekly.cjs`: exit **1**, reporting **12 historical non-anon matches**
  in the attachment (6 inert `service_role` JWTs and 6 rotated shared-secret values). The 40
  AWS hits are the documented fake test keys; the 43 anon hits are the disabled public key.
  No active credential is among them.
- `gitleaks dir` over `src`, `frontend`, `backend`, `supabase`, `scripts`, `public` and
  `.github`: **0 leaks**. `desktop` source/build/scripts: **0 leaks**; the four hits under
  `desktop/release/*` are the publishable key in built artifacts, not a credential.
- `node desktop/scripts/verify-desktop.cjs --packaged`: **PASS** (shell, 7/7 bridge keys,
  navigation/popup denied, CSP, 8 rail routes, labelled controls, version 1.5.0).
- `node desktop/scripts/verify-desktop.cjs --packaged-clean`: **PASS** (no secrets, maps or
  `.env` in the packaged tree).
- `node desktop/scripts/verify-offline.cjs`: **PASS** (two launches, every remote request
  refused, local assets served, `/notes` offline, window/accent restored).
- `node desktop/scripts/check-release-config.cjs`: **PASS**.
- `node desktop/scripts/require-release-env.cjs`: exit **2**, naming the missing PFX/password
  and release token; fail-closed as intended.
- `node desktop/scripts/verify-signature.cjs`: `NotSigned` on the 1.5.0 installer (expected).
- `node desktop/scripts/verify-update-metadata.cjs`: exit **1**, `app-update.yml` has no
  `publisherName` (expected while the installer is unsigned).

### Remaining limitations

1. The Windows installer is still unsigned; SmartScreen and publisher identity remain owner
   actions. The release path refuses to build unsigned, and the current 1.5.0 artifact is
   the already-published unsigned build.
2. The historical attachment still contains the old secret values and service-role JWTs.
   They are rotated/disabled, not erased; the weekly scan remains red until the blob is
   evicted or history is rewritten.
3. The old harvest secret was not exercised against the deployed function; avoiding a
   production harvest was deliberate. The environment hash and private table are the evidence.

**Open critical/high findings: none.**
