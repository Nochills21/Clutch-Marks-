# Payment flow — handover

**Not deployed.** Both changed edge functions need redeploying before any of this
is live; the browser-side change ships with the next normal frontend deploy.

## Changed

| File | Change |
|---|---|
| `supabase/functions/billing/index.ts` | `Idempotency-Key` on `POST /checkout/sessions`, keyed `checkout:<user>:<plan>:<10-min bucket>` — a double click, a retry or two tabs now return the same session instead of opening a second subscription |
| `supabase/functions/stripe-webhook/index.ts` | Claims `event.id` in `public.stripe_events` before writing (duplicate → `200 {duplicate:true}`), marks `processed_at` on success, deletes the claim on failure so Stripe's retry runs; a lost insert race (`23505`) updates instead of 500ing; refuses an event whose `livemode` disagrees with the configured key |
| `frontend/src/lib/subscriptionState.ts` | `GRACE_DAYS = 3` and `past_due` counts as access inside the window — matching `has_active_plan()` and the `ai_correction` policy |
| `frontend/src/lib/subscriptionState.test.ts` | Four tests: paid inside the grace window, ended after it, paid through a late webhook, not paid merely because an ended row is recent |
| `.freebuff/probe-stripe-webhook.cjs` | New read-only probe: 5 refusals against the deployed function, plus `--self-test` so it cannot pass while checking nothing |
| `PAYMENTS-SECURITY.md`, `BRIEF-PAYMENTS.md`, `PLAN-PAYMENTS.md` | Audit, brief and plan |

## Why each change matters

1. **Double billing.** `already_subscribed` reads the database, and at the instant
   of a double click no Checkout session exists yet — so two requests both passed
   and Stripe created one subscription each. The browser's disabled button does
   nothing for a second tab, a retry or a reload mid-redirect.
2. **Access disagreement.** The database has allowed three days of grace since
   `20261107110000`; the frontend had none and treated `past_due` as unpaid. A
   student whose renewal failed was entitled to every paid surface and shown the
   upgrade wall — and invited to subscribe again.
3. **Dead idempotency.** `20261107110000` created `public.stripe_events` and
   described the claim; `grep stripe_events` on the handler returned nothing and
   the table was empty. State was idempotent, processing was not, and there was no
   record of whether an event had been seen.
4. **Mode mixing.** The signature proves which secret signed the body, not that
   the event is live. A test secret in the function's environment could have
   written test rows into production.

## Deploy

```bash
BUN="$LOCALAPPDATA/Programs/@codebufffreebuff-desktop/resources/bun/bun.exe"
"$BUN" .freebuff/redeploy-manage-accounts.cjs stripe-webhook --public   # Stripe cannot present a JWT
"$BUN" .freebuff/redeploy-manage-accounts.cjs billing                   # verify_jwt stays on
```

Then run the probe, which needs no secret:

```bash
node .freebuff/probe-stripe-webhook.cjs --self-test
node .freebuff/probe-stripe-webhook.cjs   # expect 5/5 refusals hold
```

## Verify with one real subscription

1. `/pricing` → start a plan; Stripe Checkout opens with the trial.
2. Complete it and return to `/checkout/success`; the plan should appear within a
   few seconds (the page polls four times).
3. In SQL, `select * from stripe_events order by received_at desc limit 5;` — one
   row per delivery with `processed_at` set and `outcome = 'stored'`.
4. `select id, status, stripe_status, ends_at, trial_ends_at from subscriptions
   where user_id = '<uid>' order by created_at desc;` — **one** row.
5. Replay the same event from the Stripe dashboard; it should answer
   `{received: true, duplicate: true}` and write nothing.
6. Cancel in the portal, then confirm `/pricing` offers a renew path.

## Open, deliberately

- **Trial reuse**: a new account is a new Stripe customer and gets a fresh trial.
  Stopping it needs a card fingerprint — a friction decision, not a bug.
- **Dunning email**: Stripe sends its own; the app has no in-product lapsed-card
  notice, so the three-day grace is the only warning.
- **Accept path untested**: needs `STRIPE_WEBHOOK_SECRET` or a Stripe CLI forward.
  The refusal path is proven; the acceptance path is proven by design (re-read
  from Stripe), not by execution.
- **No `stripe_events` retention policy**: the table grows by one row per delivery.
  A monthly `delete where received_at < now() - interval '90 days'` is fine, and it
  is not urgent at this volume.
