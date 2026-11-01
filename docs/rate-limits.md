# Rate limits

Per-account throttles for the paths that cost money or can be looped. All of it
is `supabase/migrations/20261101120000_rate_limits.sql`, verified live by
`node .freebuff/probe-rate-limits.cjs` (12 checks; it creates and deletes a
throwaway student and makes no marking or Stripe call).

## What this is not

**A rate limit does not prevent SQL injection.** Injection is stopped by
parameterised statements and by never building SQL from caller text: one crafted
request is enough, and a limit only delays the second one. The probe audits the
injection surface separately, and asserts three properties:

- no browser-executable function builds SQL unsafely — the one accepted pattern
  is a `format()` with `%I` whose only `EXECUTE` line never concatenates, which
  is exactly `export_my_data`;
- `export_my_data` quotes its identifiers and does not concatenate;
- no browser-executable `SECURITY DEFINER` function writes rows at all.

## How it works

`public.consume_rate_limit(_bucket, _subject, _limit, _window_seconds)` returns
`(allowed, remaining, retry_after)`. Each allowed call **inserts** one row into
`rate_limit_events`; each call then counts the rows in the window. Insert first,
count second: two simultaneous calls cannot both read `n-1` and both pass, which
a read-then-write counter would allow.

- `_bucket` 3–64 chars, `_limit` 1–10000, `_window_seconds` 1–86400 — a
  programming error raises, it does not silently pass;
- an end-user session may charge **only its own uid**; a service-role call has no
  `uid` claim and may charge the user the function authenticated;
- rows older than a day are pruned on the same call, so no cron job is needed;
- `retry_after` is when the oldest event leaves the window.

`rate_limit_events` is RLS-enabled with **no policies** and no grants to `anon`
or `authenticated`. Only the definer function touches it: a client that could
read it would learn which accounts are active, and one that could write it would
reset its own budget.

## Buckets in use

| Bucket | Function | Limit | Why |
|---|---|---|---|
| `ai_marking` | `ai-correction` | 6 / hour | The only path that spends money per call |
| `billing_checkout` | `billing` | 10 / hour | Stripe Checkout spam |
| `login_lookup` | `login-with-username`, `resolve-login-email` | existing | `login_lookup_throttle` + `register_login_lookup` |

Both edge functions **fail closed**: a broken limiter is a 503 with its own
message, never a silent pass, and never the `plan_required` upgrade card — a
paying student must not be told to upgrade because a counter table is missing.

## Adding a bucket

```ts
const { data } = await admin.rpc("consume_rate_limit", {
  _bucket: "some_action",
  _subject: user.id,
  _limit: 20,
  _window_seconds: 60,
});
const row = Array.isArray(data) ? data[0] : data;
if (row?.allowed === false) return json({ code: "rate_limited", retry_after: row.retry_after }, 429);
```

Choose the limit from what the action costs, not from a round number.

## Limits of this work

- `generate-questions` and `draft-content` (admin/AAL2, AI spend) have no bucket
  yet; the admin gate is doing the throttling.
- GoTrue still owns password guessing (`rate_limit_verify` 30,
  `rate_limit_email_sent` 2). Captcha is disabled and would need a client site
  key — a product decision, not a config flip.
- `supabase/base.sql` does not capture function `EXECUTE` grants, so after any
  restore re-apply this migration and run the probe.
