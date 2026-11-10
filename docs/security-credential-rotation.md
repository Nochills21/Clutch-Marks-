# Credential audit and rotation runbook — 9 November 2026

Scope: the checkout at `95f6347` (`deepseek-tasks`), the live Supabase project
`zzliiazovezhxbmfeqco`, the Stripe account, ignored local tooling under `.freebuff/` and
`.freebuff-tmp/`, and the repository's full history.

**Status: audit complete; no credential has been rotated, no file has been deleted, and nothing
has been pushed.** Every rotation below needs a provider dashboard or an owner-held secret, so
this document is the procedure rather than a record of completed work. It replaces the 29 October
2026 version of this file, whose inventory is out of date.

Companion documents: [SECURITY-REVIEW.md](../SECURITY-REVIEW.md),
[docs/key-rotation.md](key-rotation.md),
[docs/database-backup-and-restore.md](database-backup-and-restore.md), and
[docs/pre-commit-secret-scan.md](pre-commit-secret-scan.md).

## 1. The short version

The current risk is split between live local credentials and the history exposure, and conflating them produces the wrong order.

| Priority | Item | Why it is first |
|---|---|---|
| **P0** | Live Supabase Management PAT (`sbp_…`) in `.freebuff/get-keys.cjs` | Account-level: every project, Management API reads and writes, edge-function deploys, secret reads. It is the most powerful credential in the audit. |
| **P0** | Live Stripe restricted key (`rk_live_…`) in `.freebuff/stripe-key.txt` | It is the same key as the live `STRIPE_SECRET_KEY` (SHA-256 match). It reads prices and can drive billing; deleting the file without replacing the secret breaks checkout. |
| **P0 for publishing** | `.cloud-attachments/` is tracked at `HEAD` and `4fc0e8a` is still served by GitHub | `HEAD` carries two legacy `service_role` JWTs. They are inert while legacy keys stay disabled, but a push of this branch publishes them again. |
| **P1** | Unredacted `.freebuff-tmp/gitleaks-now.json` | It stores legacy JWTs and a dead PAT in plaintext on disk. It is not a live credential, but it is an unnecessary copy. |
| **No action** | Public publishable/anon keys, expired session JWTs, inert local secret-key copies | Public by design, expired, or already refused with `401`. Rotating them breaks clients for no security gain. |

Two sentences to remember:

- **The live keys are currently on this computer, not on GitHub.** The history exposure is the
  disabled legacy `service_role` JWT, not the live PAT or the Stripe key.
- **A deletion commit does not remove a file from a branch's history.** To publish the task work,
  build a clean branch from `origin/main` and replay the changes; do not push `deepseek-tasks`.

## 2. Inventory

Measured on 9 November 2026. “Live” means a read-only request with the credential returned a
non-401 response; no write was used as a test.

### 2.1 Credentials that are live

| Credential | Where it lives | Evidence | Blast radius | Action |
|---|---|---|---|---|
| Supabase Management PAT (`sbp_…`) | `.freebuff/get-keys.cjs` (gitignored) | `GET /v1/projects/{ref}/api-keys` → `200` | Account-level Management API; all projects in the account; deploy functions; read secrets | Rotate first |
| Stripe restricted key (`rk_live_…`, 107 chars) | `.freebuff/stripe-key.txt` (gitignored) | `GET /v1/prices?limit=1` → `200`; SHA-256 equals the stored `STRIPE_SECRET_KEY` | Billing and checkout; limited by the key's restricted permissions | Roll, update the function secret, then revoke |
| Supabase function secrets (21 names, 11 app-owned) | Supabase project secrets | Management API listing | Per-function: Stripe, Resend, shared cron/trigger secrets, AI providers | Only on exposure or schedule |
| `private.app_secrets` rows (4) | `private` schema, no client grants | live database | Welcome email, feedback alert, weekly digest, past-paper harvest | Rotate together with the function env |
| Backup passphrase and S3 credentials | Owner-held, not in the repo | not found in this audit | Backup confidentiality and restore | Separate rotation; old backups need the old passphrase |

App-owned function secret names found live: `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`,
`RESEND_API_KEY`, `RESEND_WEBHOOK_SECRET`, `GEMINI_API_KEY`, `CLOUDFLARE_API_KEY`,
`CLOUDFLARE_ACCOUNT_ID`, `DIGEST_SECRET`, `FEEDBACK_ALERT_SECRET`, `HARVEST_SECRET`,
`WELCOME_SECRET`. `CLOUDFLARE_ACCOUNT_ID` is configuration, not a secret. The audit identified 11
app-owned entries out of 21 names; review the remainder before editing rather than assuming every
non-app name is safe to ignore.

`private.app_secrets` contains `welcome_secret`, `feedback_alert_secret`,
`weekly_digest_secret`, and `past_papers_harvest_secret`. The values are duplicated into the
functions' environment, so a rotation is not complete until both copies agree.

### 2.2 Credentials that are inert or expired

| Credential | Where | Evidence | Verdict |
|---|---|---|---|
| Supabase secret key | `.freebuff/sb-secret.key` | `401` with `apikey` and with `Authorization: Bearer` | Dead copy; delete it. Do not confuse it with the platform-injected service key. |
| Supabase secret key | `.freebuff-tmp/openapi.json`, `sb-api.json` | Same value as above; `401` | Documentation/example copy; delete when convenient. |
| Management PAT copies | 13 ignored scripts and `.freebuff-tmp/gitleaks-now.json` | `401` | Dead token; delete or convert the scripts to read `get-keys.cjs`. |
| Management PAT test copy | `.freebuff/test-mgmt-token` | `401` | Delete. |
| Legacy `service_role` JWTs | `.freebuff/reset-pw-student.cjs`, `.freebuff-tmp/gitleaks-now.json` | `401`; legacy keys disabled | Inert while disabled; never re-enable legacy keys. |
| Session JWTs | `.freebuff/plan-student.json`, `.freebuff-tmp/trial-session.json` | `authenticated`; expired 2026-10-07 and 2026-10-29 | No live session; delete the files. A password reset is not required on this evidence. |
| Legacy `anon` JWT | 43 history findings, including old `production/` and `dist-single/` builds | `role=anon`; public by design | No rotation; owner already uses the modern publishable key. |
| AWS access keys | 20 history findings | Two unique **test canaries** (`…EXAMPLE` and an explicit `…TESTONLY` key) | Not live AWS credentials; no rotation. |
| Generic API keys | 3 history findings in the imported conversation | Code snippets, documentation, and chat context; no working credential demonstrated | False positives; do not rotate an unknown service. |

### 2.3 Public values — do not rotate

The Supabase publishable key in `.env`, `.env.production`, and the Vercel project env is served to
every browser. The project ref, site URLs, price IDs, Google OAuth client ID, and
`CLOUDFLARE_ACCOUNT_ID` are public identifiers. The legacy `anon` JWT is disabled. Rotating any of
these breaks the deployed client without protecting data; RLS is the control.

Do **not** rotate the Supabase JWT signing key as a shortcut. It invalidates every session and
would make `SUPABASE_SERVICE_ROLE_KEY` stale in every function at once. There is no evidence it
was exposed.

## 3. What the audit measured

### 3.1 History

`gitleaks git --all --redact` reports **69 findings across 37 commits**:

| Finding | Count | Classification |
|---|---:|---|
| JWT | 46 | 43 public `anon`; 3 findings of a legacy `service_role` (2 unique values) |
| AWS access token | 20 | 2 unique fake/test keys |
| Generic API key | 3 | Documentation/code/chat context, not a demonstrated credential |
| **Total** | **69** | |

Files: `production/clutchmarks-frontend.html` 35, `.cloud-attachments/imported-conversation-6c40…json`
27, `.env.production` 3, `dist-single/assets/index-CiNaddSj.js` 2, `vercel.json` 2. The
`production/` and `dist-single/` directories are build output and are gitignored; they contain the
public key, not a privileged one.

The current tracked tree contains no privileged literal. `.env` and `.env.production` hold the
publishable key/URL/project ref. The served bundle and the current build output carry the
publishable key, not a legacy JWT. The legacy anon keys are disabled and are not used by the app.

### 3.2 The attachment exposure

At `HEAD` (`95f6347`, branch `deepseek-tasks`):

- `git ls-tree -r --name-only HEAD -- .cloud-attachments` returns **6 files**: four PNGs and two
  imported-conversation JSONs.
- The conversation blob contains **3 JWTs: 1 anon and 2 `service_role`**. The `service_role` values
  are legacy JWTs with a 2036 expiry.
- `GET /rest/v1/` with one of them returns **401** (legacy keys disabled). They are inert today.
- The file is tracked in **two** commits: `4fc0e8a` (which added it) and `675dafc`.
- `4fc0e8a` **is an ancestor of `HEAD`**, so pushing this branch would send the blob.
- `git fetch origin 4fc0e8a462262c7da02f581baa142eac61437362` **succeeds**. GitHub still serves the
  object by SHA even though it is not in any advertised branch tip.
- Current remote tips are clean: `main` `52ab0fb` and `ci-maintenance` /
  `ci-maintenance-absolute` `f30394f` have no `.cloud-attachments` file. The local
  `origin/ci-maintenance` tracking ref is stale at `4fc0e8a`.
- The working tree shows all six files as deleted, but **the deletions are unstaged**. Do not
  “fix” this by committing the deletions and pushing: the old blob remains reachable from the
  parent commits.

This is a publishing blocker, not a live database compromise. Keep legacy keys disabled; do not
re-enable them to “test” anything.

### 3.3 Local ignored material

`git ls-files` returns nothing for the files below; `.freebuff/*` is ignored at `.gitignore:42`,
`.freebuff-tmp/` at `.gitignore:174`.

- **3 unique `sbp_` values across 15 files.** Only the one in `.freebuff/get-keys.cjs` answers
  `200`. The other two are dead; one is copied into 13 scripts/reports, one is
  `.freebuff/test-mgmt-token`.
- **2 unique `sb_secret_` values, both `401`**: `.freebuff/sb-secret.key` and the two API-doc
  snapshots.
- **1 live `rk_live_` key** in `.freebuff/stripe-key.txt`, 107 chars. Its SHA-256 matches
  `STRIPE_SECRET_KEY` in the live function environment. This is the key `billing` uses.
- **2 unique `authenticated` JWTs**, both expired.
- **2 unique `service_role` JWTs** in ignored files, both `401`.
- **`.freebuff-tmp/gitleaks-now.json` is not redacted** (107,557 bytes). It contains JWTs and a
  dead PAT. Delete it; do not archive it as an audit artifact.

The ignored status is not a security boundary. It keeps the values out of git; it does not keep
them out of a backup, a screen share, or another process on the machine.

### 3.4 Database and scheduling dependencies

- Legacy API keys: disabled. The gateway returns `401 Legacy API keys are disabled`; do not turn
  them back on.
- `jwt_exp=1800`; `mailer_autoconfirm=true`; `security_captcha_enabled=false`. These are auth
  policy choices, not credential findings.
- Live `cron.job` rows: `archive-audit-log-nightly`, `purge-expired-personal-data`, and
  `weekly-parent-digest`. **There is no `past-papers-harvest` job at audit time**, even though the
  migration can create one.
- `weekly-parent-digest` embeds the digest secret in `cron.job.command`. Updating
  `private.app_secrets` alone is not enough: the job must be recreated or altered.
- The welcome-email and feedback-alert triggers read `private.app_secrets` at fire time. Update
  the table and the function env; there is no cron command to rewrite.
- `stripe-webhook` is deployed `--public` and authenticates on the `Stripe-Signature` HMAC.
  `email-events` verifies the Resend webhook. Neither may be changed to accept unsigned JSON.

### 3.5 The weekly scanner is red, and that is expected

`node scripts/security-weekly.cjs` exits `1` on **6 non-anon findings**: 3 generic documentation
matches and 3 findings of the inert legacy `service_role` JWT. The 20 fake AWS findings — two
documented test canaries — are accepted by exact SHA-256 values in the scanner, not by rule or path,
so a real AWS key still fails. It is not a clean pass. Do not add a broad allowlist to silence the
remainder. After the attachment object is purged, the service-role findings disappear; the generic
matches need an exact-value allowlist with a comment, or a deliberate decision to keep the scan red.

## 4. Rotation order

Rotate one credential at a time, verify, then revoke the old value. Do not combine the PAT and
Stripe rotations in one change window; if checkout breaks you need to know which change caused it.

### 4.0 Before you start

```bash
# You are on the task branch; this is expected.
git rev-parse --short HEAD
git branch --show-current

# Confirm the live files are ignored and untracked.
git check-ignore -v .freebuff/get-keys.cjs .freebuff/stripe-key.txt
git ls-files .freebuff/get-keys.cjs .freebuff/stripe-key.txt   # no output

# Confirm the publishing blocker before touching git.
git ls-tree -r --name-only HEAD -- .cloud-attachments | wc -l   # 6
git merge-base --is-ancestor 4fc0e8a HEAD && echo "4fc0e8a is in this branch"
```

Have a password manager or an offline vault ready. Do **not** paste a new secret into chat, an
issue, a commit, a shell argument, or a command that will be saved to shell history. Prefer the
provider dashboard; where a command must read a value, use `read -r -s` or `$(cat <temp-file>)`.

### 4.1 Supabase Management PAT — rotate first

The PAT is account-level. It can reach projects other than this one.

1. Supabase Dashboard → **Account → Access Tokens** → generate a new token named
   `local-dev-mgmt-api-2026-11-09`. Use an expiry if the form offers one. Copy it once.
2. Replace only the token literal in `.freebuff/get-keys.cjs`. The file is parsed by roughly 245
   scripts with `/TOKEN = '([^']+)'/`; keep that shape. Do not restructure the file.
3. Verify the new token with a read that changes nothing:

   ```bash
   node .freebuff/probe-security-hardening.cjs
   # expected: 29/29 checks pass; this uses the SQL/Management path
   ```

4. Update the GitHub Actions secret **before** revoking the old token. The nightly drift workflow
   reads `SUPABASE_ACCESS_TOKEN`; if it is unset, the workflow is designed to fail loudly rather
   than skip. Set it in the repository's Actions secrets (owner action):
   `SUPABASE_ACCESS_TOKEN = <new token>`. Also update any local CI or deployment environment that
   carries the old value.
5. Revoke the old token in the same dashboard screen. Revocation is immediate for new requests;
   in-flight requests finish.
6. Prove the old token is dead, without writing it to history:

   ```bash
   read -r -s OLD_PAT
   curl -s -o /dev/null -w '%{http_code}\n' \
     -H "Authorization: Bearer $OLD_PAT" \
     https://api.supabase.com/v1/projects/zzliiazovezhxbmfeqco/api-keys
   unset OLD_PAT
   # expected: 401
   ```

7. Review what an account-level token could have done. This is a review, not a claim of breach:
   - Supabase account/organization audit log and member list; check for new members or projects.
   - Every project's **Database → Migrations**, **Edge Functions**, and **Settings → API** for
     changes you did not make.
   - This project's `admin_audit_log`, `user_roles` admin rows, `cron.job`, and storage policies.
   - The API-keys list: the `freebuff` named secret key with description `purge` needs an owner
     decision. If it is not used, delete it; if it is used, rotate it and update its consumer. The
     `default` secret is a known non-working value (`401`) and is not a live credential.
8. Delete the dead local copies and the raw report:

   ```bash
   rm -f .freebuff/test-mgmt-token .freebuff-tmp/gitleaks-now.json
   # The 13 scripts with the dead PAT can be deleted, or converted to read get-keys.cjs.
   ```

   Do not delete `.freebuff/get-keys.cjs`; it is the live source for the local tooling. Do not
   delete the dead-copy scripts until you have checked whether any is the only copy of a useful
   probe — they cannot authenticate, so keeping them only preserves a misleading secret.

**Rollback:** a revoked PAT cannot be un-revoked. If the new token is wrong, generate another one
and update the file again. If tooling breaks, grep the ignored tree for `sbp_` and find the stale
copy; the live one is the only one that should remain.

### 4.2 Stripe restricted key — roll, update, verify, revoke

The local file is not a stray test key. Its hash matches the live function secret, so this is a
production billing credential.

1. In Stripe Dashboard → **Developers → API keys → Restricted keys**, roll the existing key (or
   create a replacement with the **same permissions**; do not broaden it). Copy the new value once.
2. Update `STRIPE_SECRET_KEY` in Supabase → **Project Settings → Edge Functions → Secrets** (or the
   Management API secrets endpoint). Do not put the value in a tracked file.
3. Verify with the new key before revoking the old one:

   ```bash
   # Key is read from a temp file, not typed into the command line.
   curl -s -o /dev/null -w '%{http_code}\n' \
     -H "Authorization: Bearer $(cat /tmp/new-stripe-key)" \
     'https://api.stripe.com/v1/prices?limit=1'
   # expected: 200
   ```

   Then make one controlled Checkout request through the `billing` function with a throwaway
   signed-in account. Confirm it returns a `checkout.stripe.com` URL. Do not pay; expire the
   session with `POST /v1/checkout/sessions/{id}/expire` so it cannot be reused. The `billing`
   function is limited to 10 requests/hour; do not loop.
4. Revoke/delete the old restricted key in Stripe. Then delete the local copy:

   ```bash
   rm -f .freebuff/stripe-key.txt
   test ! -e .freebuff/stripe-key.txt && echo removed
   ```

5. If the old key had permission to read webhook endpoints, treat `STRIPE_WEBHOOK_SECRET` as
   exposed too and rotate it (section 4.3). If it did not, the webhook secret was not in the local
   file and does not need an emergency roll.

**Rollback:** keep the old restricted key active until the new secret is verified. If the new key
fails, restore the old value in Supabase and revoke the new key. Do not delete the old key first.

### 4.3 Stripe webhook secret — only if exposed, or on schedule

`stripe-webhook` verifies `Stripe-Signature`; it is not an API-key-authenticated function.

1. Stripe Dashboard → **Developers → Webhooks** → the production endpoint → **Roll secret**.
2. Update `STRIPE_WEBHOOK_SECRET` in Supabase.
3. Send a Stripe test event from the dashboard. Confirm a `2xx` and no signature error. Confirm an
   unsigned `POST` still returns `400`; never relax the HMAC check.
4. Stripe retries failed deliveries, so a short window during the roll is recoverable. Keep the old
   secret in the vault until a delivery succeeds.

### 4.4 Shared secrets: welcome, feedback, digest, harvest

These are four pairs. Each value lives in **both** `private.app_secrets` and a function env; the
digest also lives in the cron command.

| Table key | Function env | Producer | Function |
|---|---|---|---|
| `welcome_secret` | `WELCOME_SECRET` | `send_welcome_email` trigger | `welcome-email` |
| `feedback_alert_secret` | `FEEDBACK_ALERT_SECRET` | `notify_admins_error_feedback` trigger | `feedback-alert` |
| `weekly_digest_secret` | `DIGEST_SECRET` | `weekly-parent-digest` cron | `weekly-digest` |
| `past_papers_harvest_secret` | `HARVEST_SECRET` | no live cron at audit time | `past-papers-harvest` |

Use 32 random bytes, hex-encoded, matching the existing shape. Generate in a password manager or
with `openssl rand -hex 32`; do not commit the value.

**Welcome and feedback (trigger reads the table at fire time):**

1. Update the function env first.
2. Update the matching `private.app_secrets` row.
3. Exercise the trigger with a controlled test (a throwaway signup for welcome; a test feedback
   row for feedback). Confirm the function logs show no `401` and the expected `2xx`.
4. If the test fails, restore both values; the old secret still works until you overwrite it.

**Digest (cron embeds the secret):**

1. Update `DIGEST_SECRET` in the function env.
2. Update `private.app_secrets` for `weekly_digest_secret`.
3. Recreate the cron job so its command contains the new value. The migration
   `20260923160000_weekly_parent_digest_cron.sql` is idempotent and reads the table; re-running its
   `DO` block replaces the job. Do not hand-edit `cron.job.command` with a literal.
4. Verify without printing the secret:

   ```sql
   SELECT jobname,
          command LIKE '%' || (SELECT value FROM private.app_secrets
                               WHERE key = 'weekly_digest_secret') || '%' AS has_current_secret
   FROM cron.job
   WHERE jobname = 'weekly-parent-digest';
   -- expected: one row, has_current_secret = true
   ```

   Check `cron.job_run_details` after the next scheduled run; a `401` means the env did not update
   or the job was not recreated. Avoid manually invoking the digest unless you intend to send
   parent emails.

**Harvest (no live cron job):**

1. Update `HARVEST_SECRET` and the table row.
2. There is no job to rewrite at audit time. If one is later created, re-run
   `20261003150000_past_papers_harvest_cron.sql` after the table update so the command picks up
   the new value.
3. A manual harvest invocation is enough to verify; it does not charge anything.

**Rollback:** keep the previous values in the vault for at least one full digest cycle. Restoring a
shared secret means restoring both the env and the table; a half-restore produces exactly the
`401` you are trying to fix.

### 4.5 Resend and email

`RESEND_API_KEY` and `RESEND_WEBHOOK_SECRET` are live but were not found in the repository or in
the ignored local files scanned here. Rotate them if the Stripe key had dashboard access, if there
is any other evidence of exposure, or on your normal schedule.

1. Resend Dashboard → **API Keys** → create a replacement with sending access and the same domain
   restriction; update `RESEND_API_KEY` in Supabase.
2. Send one controlled welcome/digest test to an owner-controlled address. Confirm delivery and
   no `401` in the function logs. Revoke the old key.
3. Resend webhook → roll the signing secret; update `RESEND_WEBHOOK_SECRET`. Use Resend's test
   event; confirm `email-events` returns `2xx` and an unsigned request is rejected.
4. Do not rotate the from-address or domain configuration as part of a credential rotation unless
   it is independently wrong.

### 4.6 AI and Cloudflare providers

`GEMINI_API_KEY` and `CLOUDFLARE_API_KEY` are live function secrets but were not found in the
repository or the local files scanned here. Rotate only if you have evidence of exposure, or on
schedule.

- Gemini: create a new key in the provider console, update the function env, run one controlled
  `ai-explain` or `ai-correction` request, then revoke the old key.
- Cloudflare: create a new API token with the same Workers AI permission, update
  `CLOUDFLARE_API_KEY`, run one `draft-content` request, then revoke the old token.
  `CLOUDFLARE_ACCOUNT_ID` is not a secret and does not rotate.
- Do not spend a full AI quota proving the key works; one small request is enough.

### 4.7 Supabase secret keys and the JWT signing key

- `.freebuff/sb-secret.key` is **inert** (`401`). Delete it. The two API-doc snapshots carry the
  same inert value; delete them when you no longer need the reference.
- The live project has a named secret key `freebuff` (description `purge`). It is not the local
  file. Decide whether any tool uses it. If not, delete it in **Settings → API Keys**; if it is
  used, roll it and update the consumer. Do not delete the `default` secret just because its
  Management API value is masked; it is already non-working and unrelated to the app.
- Do not rotate the JWT signing key. It logs out every student and invalidates the platform's
  service-role value in all functions. There is no evidence of its exposure.
- Keep legacy keys disabled. The legacy `service_role` JWTs in the attachment history are inert
  only because of that switch.

### 4.8 Git: publish without the attachments

This is the only safe way to get the task work onto `origin`.

1. **Do not push `deepseek-tasks`.** A commit that deletes `.cloud-attachments` still has the blob
   in its parents; `git push` sends the whole reachable history.
2. Export only the changes you want, excluding the attachment directory:

   ```bash
   git diff --binary 52ab0fb..HEAD -- . ':(exclude).cloud-attachments' \
     > ../deepseek-tasks-no-attachments.patch
   ```

   `git format-patch --stdout 52ab0fb..HEAD -- . ':(exclude).cloud-attachments'` is the
   commit-preserving alternative; skip any empty attachment-only patch.
3. In a fresh clone of the rewritten remote, apply the patch on a clean branch:

   ```bash
   git clone <repo-url> ../cm-clean
   cd ../cm-clean
   git switch -c deepseek-clean origin/main
   git apply --index ../deepseek-tasks-no-attachments.patch
   # resolve conflicts, review the diff, then commit
   git commit -m "Reapply deepseek tasks without imported attachments"
   ```

   Or use `git am < ../deepseek-tasks.patch` if you exported commits and want to preserve them.
4. Prove the clean branch is clean **before** any push:

   ```bash
   git ls-tree -r --name-only HEAD -- .cloud-attachments   # no output
   git log --all --oneline -- .cloud-attachments           # no output
   git grep -nE 'sbp_[A-Za-z0-9]{20,}|rk_live_[A-Za-z0-9]{16,}|eyJ[A-Za-z0-9_-]{10,}\.' -- .
   # review: the runbook prose may match a prefix; no real credential should appear
   ```

5. Only then push the clean branch, with the owner's approval. Do not force-push `main`; the remote
   `main` is already the rewritten `52ab0fb` and does not contain the attachments.

**The by-SHA object.** `4fc0e8a` remains fetchable by SHA from GitHub and carries the two legacy
service-role JWTs. A clean branch does not remove that object. Ask GitHub Support to purge the
object, or recreate the repository if that is the only accepted route; recreation breaks existing
clones and should be a last resort. Until it is purged, do not re-enable legacy keys. Do not rely
on GitHub garbage collection to remove an object that is still fetchable.

**Rollback:** a clean branch is additive; keep the old `deepseek-tasks` branch locally until the
clean branch is pushed and verified. If you rewrite history in a mirror clone instead, make a
bundle first and keep it offline.

### 4.9 Backups and CI

- **`SUPABASE_ACCESS_TOKEN` in GitHub Actions** is a copy of the PAT. Update it in section 4.1
  before revoking the old PAT; otherwise `nightly-drift.yml` fails by design.
- **`BACKUP_PASSPHRASE` and S3 credentials** were not found in the repository. If they were ever
  exposed, rotate them separately:
  - create a new passphrase and keep the old one in escrow until every backup encrypted with it
    has expired;
  - create a new S3 key, update the backup job, verify an upload and a `--verify` restore, then
    revoke the old key;
  - do not delete old encrypted backups just because the passphrase changed.
- Verify the backup path after any credential change:
  `npm run backup:db` then `npm run restore:db -- <file> --verify` and
  `node .freebuff/probe-db-restore.cjs <file>`.

## 5. Verification

Run these after the rotations, not before.

```bash
# 1. The live PAT works; the hardening probes still pass.
node .freebuff/probe-security-hardening.cjs          # 29/29

# 2. The project ref has one value everywhere.
node scripts/check-project-ref.cjs

# 3. The tracked tree has no privileged literal.
git grep -nE 'sbp_[A-Za-z0-9]{20,}|rk_live_[A-Za-z0-9]{16,}|eyJ[A-Za-z0-9_-]{10,}\.' -- .

# 4. The clean branch has no attachments.
git ls-tree -r --name-only HEAD -- .cloud-attachments   # empty on the clean branch
git log --all --oneline -- .cloud-attachments           # empty on the clean clone

# 5. History still has the known findings until the object is purged.
./.freebuff/gitleaks.exe git --redact -v .               # 69 findings / 37 commits expected today
```

Do not treat a clean `gitleaks dir` as the goal while live credentials are intentionally stored in
ignored local files. After the rotations and deletions, a `dir` scan should show no live PAT or
Stripe key; it may still show dead test tokens and legacy JWTs.

Functional checks:

- [ ] A signed-in student can load the dashboard and a study page.
- [ ] `billing` returns a Checkout URL for a controlled account; no payment is completed.
- [ ] A Stripe test webhook returns `2xx`; an unsigned request returns `400`.
- [ ] A controlled welcome signup sends mail; the function log has no `401`.
- [ ] A controlled feedback insert reaches `feedback-alert`.
- [ ] The digest job's command contains the current table value (`has_current_secret = true`).
- [ ] The admin 2FA gate still works; the PAT rotation did not touch auth.
- [ ] `node .freebuff/audit-material.cjs` still completes (read-only content audit).
- [ ] No new `401`/`403` burst in the function logs or Stripe delivery log.

### Known red checks

`node scripts/security-weekly.cjs` exits `1` on the 6 known findings described in section 3.5.
That is not a regression from this rotation. The fake AWS keys are already handled by exact-value
hashes; the remaining generic matches need an exact-value allowlist with a comment, or a
deliberate decision to keep the scan red. Do not add a path-wide allowlist that would hide a future
real key. `gitleaks git --all` still reports the historical public anon key and the test canaries
until history is rewritten or the object is purged; the service-role findings should disappear
once `4fc0e8a` is gone.

## 6. Rollback summary

| Change | Rollback |
|---|---|
| PAT | A revoked PAT cannot be restored. Generate a new one and update `get-keys.cjs`; old tooling with a stale copy gets `401`. |
| Stripe restricted key | Keep the old key active until the new secret is verified. If the new key fails, restore the old secret and revoke the new key. |
| Stripe webhook secret | Restore the old value in Supabase until a test delivery succeeds. Stripe retries failed events. |
| Shared secrets | Restore both the function env and the `private.app_secrets` row; for the digest, recreate the cron job again. |
| Resend / AI keys | Keep the old provider key until one controlled request succeeds, then revoke. |
| Clean branch | Additive; keep the old branch locally until the clean one is verified. |
| History rewrite | Restore from the bundle; never rewrite the published `main` without explicit approval. |
| Backups | Old backups remain decryptable with the old passphrase; keep it in escrow until retention expires. |

## 7. Checklist

- [ ] New PAT created; `get-keys.cjs` updated; `probe-security-hardening` 29/29
- [ ] GitHub `SUPABASE_ACCESS_TOKEN` updated **before** the old PAT was revoked
- [ ] Old PAT returns `401`
- [ ] Supabase account/project activity reviewed for changes you did not make
- [ ] `freebuff` named secret key kept with an owner, or deleted if unused
- [ ] Dead PAT copies and raw `gitleaks-now.json` deleted
- [ ] New Stripe restricted key created with the same permissions
- [ ] `STRIPE_SECRET_KEY` updated; `/v1/prices` 200; one controlled Checkout verified
- [ ] Old Stripe key revoked; `.freebuff/stripe-key.txt` deleted
- [ ] `STRIPE_WEBHOOK_SECRET` rolled if the Stripe key had endpoint access; test delivery 2xx; unsigned 400
- [ ] `RESEND_API_KEY` / `RESEND_WEBHOOK_SECRET` rotated if exposed; test email and webhook pass
- [ ] Welcome, feedback, digest, harvest values rotated in **both** env and table
- [ ] Digest cron recreated; `has_current_secret = true`; no `401` in run details
- [ ] `.freebuff/sb-secret.key` and the API-doc snapshots deleted
- [ ] Legacy keys remain disabled; JWT signing key untouched
- [ ] Clean branch built from `origin/main`; no `.cloud-attachments` in its tree or history
- [ ] `deepseek-tasks` **not pushed**
- [ ] GitHub Support asked to purge `4fc0e8a`; no reliance on GC
- [ ] Backup passphrase/S3 rotation handled separately; restore verified
- [ ] `security-weekly` red findings either fixed with exact allowlists or explicitly accepted

## 8. What this audit did not do

- It did not rotate the PAT, Stripe key, Resend keys, AI keys, or any function secret.
- It did not delete `.cloud-attachments`, the raw report, or any ignored credential file.
- It did not commit, amend, rebase, or push the task branch.
- It did not re-enable legacy keys or change auth settings.
- It did not print any credential value. The live/inert classifications came from status codes and
  SHA-256 comparisons, not from displaying the secret.

The two owner actions that close the live exposure are section 4.1 (PAT) and section 4.2 (Stripe).
The one action that closes the publishing exposure is section 4.8 (clean branch plus object purge).
