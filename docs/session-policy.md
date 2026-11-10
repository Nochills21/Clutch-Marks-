# Session policy — 14 days idle, 30 days absolute

The intended project-wide policy is **14 days of inactivity** and **30 days
absolute**. It exists in two layers, and only one of them is currently active.

| Layer | State |
| --- | --- |
| Managed GoTrue settings (`sessions_*`) | **not applied — the plan rejects them** |
| SQL guard on `public.user_sessions` | active (see `AGENTS.md`, *Auth & security model*) |

## Measured 2026-11-10

```
GET  /v1/projects/{ref}/config/auth   -> sessions_inactivity_timeout=0, sessions_timebox=0
PATCH /v1/projects/{ref}/config/auth  -> 402 {"message":"User sessions can only be configured on Pro Plans and up."}
GET  /v1/organizations/{org}          -> 403 {"message":"Forbidden"}
```

Consequences worth knowing:

- Both managed settings are **off** (`0`). Nothing in GoTrue currently expires a
  session on inactivity or age; the SQL guard is what enforces the policy.
- The Management token this repository holds is **project-scoped**. It can read
  and patch the auth config, but it gets `403 Forbidden` on the organization, so
  it cannot read the plan and cannot change it. There is no billing endpoint it
  can reach either (`404 Cannot GET /v1/organizations/{org}/billing/plans`).
- **The upgrade is therefore a dashboard action**: it needs a payment method, and
  no API call available here can add one. Organisation id:
  `hzuusflmeuycwbvmkody`.

## Finishing it once the organisation is on a plan that allows it

1. Upgrade the organisation (Billing → Plans in the Supabase dashboard). Pro is
   the first plan that permits managed session settings.
2. Apply and verify in one command:

   ```bash
   node .freebuff/apply-session-policy.cjs --apply
   ```

3. Expect, in that output:

   ```
   sessions after: sessions_inactivity_timeout=336  sessions_single_per_user=false  sessions_tags=null  sessions_timebox=720
   auth health: 200
   ```

`--apply` writes 336 and 720, refuses anything above the overflow bound below,
and always finishes by asking GoTrue for `/auth/v1/health` — because the one
failure mode that matters is a config write that leaves auth unable to boot.

## The unit trap, which is the reason this page exists

The stored integer is **hours**, not seconds. On a hosted project the platform
renders it into GoTrue's environment with an `h` suffix, so:

- `720` → `720h` → **30 days** ✅
- `336` → `336h` → **14 days** ✅
- `2592000` (30 days expressed in seconds) → `2592000h`, which overflows Go's
  `time.Duration` and makes GoTrue **fail to boot** — this took a project's auth
  down for six hours (`supabase/auth#2770`). Any value below ~2,562,047 seconds
  boots cleanly but is silently multiplied by 3600: `86400` becomes ~9.9 years
  rather than one day.

So never set these from a "seconds" intuition, and never treat a `200` on the
PATCH as proof that the right duration was applied — read the value back and
check auth health.

## Why the SQL guard stays

The SQL layer (`public.user_sessions`, `claim_live_session`, `my_session_state`)
enforces the same numbers per account and applies the **admin 24-hour**
reauth rule, which GoTrue has no concept of. When the managed settings are
eventually applied they should agree with it: `sessions_timebox` 30 days,
`sessions_inactivity_timeout` 14 days. The application guard remains the
role-aware fallback and is what closes a displaced or expired GoTrue session.

## Verifying without waiting 14 days

`node .freebuff/probe-session-policy.sql` proves the SQL layer with a rollback
run: a 30-day-old row and a 14-day-idle row are both refused, a fresh row is
accepted, and a stale admin fails `is_admin` while a fresh AAL2 admin passes.

It has to create the token's **`auth.sessions` row** as well as its
`public.user_sessions` row. `claim_live_session()` checks that the GoTrue session
still exists *before* it evaluates either clock, and answers
`reason: "displaced"` when it does not (`supabase/base.sql:1458`) — so a probe
with only the public row reads "displaced" for every scenario and never reaches
the timebox or inactivity branches. That made the probe fail as originally
written; the fixture is now part of it, and a scenario that reports a reason
other than the one it is testing is a probe bug, not a pass.
