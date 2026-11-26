# Security model — Clutch Marks

Policy context for security review tools and for anyone auditing this repository.
It states what the system is, who can reach it, which properties must hold, what
counts as a reportable finding, and what is out of scope. It is **not** a
disclosure policy — report vulnerabilities to the owner, not here.

Scope agreed 2026-11-10 for the current audit. Owner: the repository owner
(Nochills21), who holds the Supabase, Vercel, Stripe, Google Cloud and DNS
accounts named below. Everything listed is owned by the owner and in scope;
nothing else may be tested.

## System and scope

| Component | In scope | Notes |
|---|---|---|
| This repository (`Clutch-Marks-`) | Yes | Vite + React + TypeScript SPA, `src/`, `frontend/src/`, `supabase/functions/`, build tooling and `.freebuff/` probes |
| Live Supabase project `zzliiazovezhxbmfeqco` | Yes | Production. RLS, grants, RPCs, storage buckets, auth configuration |
| Supabase edge functions | Yes | `supabase/functions/*` as deployed |
| Stripe integration | Yes, as code | Billing function, webhook verification, plan gating |
| Production host (`clutchmarks.study` via Vercel) | Read-only | Headers and endpoint checks only; no scanning that trips WAF or rate limits |
| Load / DoS testing | No | Out of scope by agreement |
| Supabase, Vercel, Stripe, Google infrastructure | No | Third-party; report to them |
| Social engineering | No | Out of scope |

Driver for this audit: **credentials must be unreachable** — code, API keys and
secrets must not be obtainable by anyone who is not the owner. No compliance
regime is being certified (no PCI DSS, SOC 2 or GDPR attestation), so findings are
ranked by real impact rather than by a control catalogue.

## Exposure

The system is reachable from the public internet. Every browser that loads the
site receives: the SPA bundle, the prerendered HTML, and the Supabase
**publishable** key. That key is public by design. The control that protects data
is row-level security plus the revoked `anon` grants — never the secrecy of the
key. Any finding that assumes the publishable key is secret is mis-ranked.

## Trust boundaries

Outermost first. A control that holds at one boundary says nothing about the next.

1. **Anonymous internet caller** — holds only the publishable key. Free to create
   an account, since signup is open.
2. **Authenticated student** — auto-approved and free to obtain, so treat every
   student-executable path as attacker-reachable.
3. **Authenticated parent** — may link one student by exact email.
4. **Admin** — authority requires the admin role **and** a second factor
   (`is_admin(uid)` = role ∧ AAL2). A password alone (AAL1) carries no admin power.
5. **`service_role` edge functions** — each must authenticate its own caller
   (signature, shared secret, or a decoded token with an MFA check).
6. **Stripe webhook** — unauthenticated endpoint whose only credential is an HMAC
   over the raw request body.

## Invariants

Violating any of these is a finding, regardless of how it is reached.

- **INV-1** Row ownership is `auth.uid()`. No write policy may be `using (true)`.
- **INV-2** Correct answers never reach the browser: no browser role may read
  `questions.correct_option` or `questions.explanation`. Grading is server-side.
- **INV-3** Admin authority requires role **and** AAL2. `has_role` is membership,
  not authority.
- **INV-4** A parent reads exactly the students linked to them, never the profile
  estate.
- **INV-5** Paid content is gated by `has_active_plan` server-side, not by the
  client's sales gate.
- **INV-6** Student uploads live under `<user_id>/…` in a private bucket, enforced
  both by the storage policy and by the marker's IDOR check.
- **INV-7** Board papers are linked, never served.
- **INV-8** Every `service_role` function authenticates its own caller.
- **INV-9** No secret is reachable from the browser, from committed source, or
  from a build artifact. The publishable key is the only credential in a bundle.
- **INV-10** No browser-executable function builds SQL from caller text, and none
  writes rows.

## Reportable finding classes

| Class | Example | Base severity |
|---|---|---|
| Secret exposure | A `service_role`, `sbp_`, Stripe or provider key in tracked source, git history, a served bundle, or a build artifact | High — Critical if the credential is live and unrevoked |
| Authorization bypass | A student reaching another student's rows, an AAL1 admin reaching admin data, a parent reading the estate | High |
| Answer-key leak | `correct_option`/`explanation` readable by a browser role | High |
| Credential theft path | Token in a URL, wildcard auth redirect, XSS sink that reaches a session | High |
| Missing control on a `service_role` function | A function that writes without authenticating its caller | High |
| Rate-limit gap on a costly or brute-forceable action | Unmetered grading, login lookup, AI marking | Medium |
| Audit-trail gap | A privileged action that leaves no attributable record | Medium |
| Injection | Dynamic SQL built from caller text; unsanitised HTML sink | Medium — High if it reaches a definer function |
| Dependency advisory | A known CVE in a path a browser can reach | Medium — Low if build-time only |

## Accepted risks and exclusions

Dated and owned; re-evaluate at each audit rather than re-deriving.

- **Legacy keys (inert).** The legacy `anon`/`service_role` JWTs were disabled on
  2026-10-30. Copies remain in git history and in an object GitHub serves by SHA;
  they cannot authenticate while legacy keys stay disabled. Do not re-enable them.
- **The publishable key in `.env.production`.** Tracked deliberately: it is public
  build config served to every browser.
- **`_seed_fixes`.** Permissive grants, RLS on, no policies — unreachable.
- **Dev-only tooling under `.freebuff/`.** Git-ignored; several scripts still read
  retired credentials in order to refuse them.
- **Transitive dependency advisories** in build tooling (`postcss`, `minimatch`,
  `glob`, `brace-expansion`) — build environment, not a runtime path.

## How to verify

```bash
node .freebuff/probe-security-hardening.cjs     # catalog invariants
node .freebuff/probe-answer-key-live.cjs        # INV-2 with a real student session
node .freebuff/check-retired-keys.cjs --strict  # retired-credential reach
gitleaks git --log-opts=--all                   # INV-9 across history
gitleaks protect --staged                       # INV-9 at commit time (.githooks)
```

Prior findings and their fixes: `SECURITY-REVIEW.md`. Rotation runbooks:
`docs/security-credential-rotation.md`, `docs/key-rotation.md`.
