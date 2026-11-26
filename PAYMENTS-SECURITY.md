# Payment flow and security — 10 November 2026

This is a review of the subscription flow that already ships, not a new store.
Scope: `supabase/functions/billing`, `supabase/functions/stripe-webhook`,
`public.plans` / `public.subscriptions` / `public.has_active_plan`,
`frontend/src/lib/subscriptionState.ts`, `useSubscription`, `/pricing`,
`/checkout/success`.

## What was already right (verified, not assumed)

| Claim | How it was checked |
|---|---|
| The client never sends an amount or a user id | `billing` takes only a `planId`; the price and term come from the `plans` row read with the service role, and `user.id` comes from the verified JWT |
| A stale plan row cannot charge the wrong money | `verifyPrice()` compares amount, currency, interval and interval_count against the live Stripe Price and returns `409 price_mismatch` |
| …and the three live Prices agree with the rows today | Stripe API: monthly `1000` / month, quarterly `2500` / 3 months, annual `8500` / year — all active, all `livemode: true`, matching `plans` after the 2026-11-09 reprice |
| The browser cannot write subscription state | `20261028120000` drops the two client write policies; `stripe-webhook` is the only writer, as `service_role` |
| A forged webhook body cannot grant access | the handler ignores the event body for state: it re-reads the subscription from Stripe by id and stores what Stripe says |
| The webhook fails closed | no secret → 500; no signature → 400; wrong signature → 400; stale timestamp → 400 (verified live, see below) |
| Checkout cannot be looped | `consume_rate_limit('billing_checkout', 10/h)`, failing closed with a 503 rather than a silent pass |

## Findings

### 1. Double-checkout could bill a student twice (high) — fixed

`billing` refuses a second Checkout when a live subscription exists, but that
check reads the database, and at the moment of a double click **no session exists
yet**. Two requests therefore both passed, Stripe created one subscription per
completed Checkout, and the student could be charged twice for the same plan. The
UI disables its button while a request is in flight, which does nothing about two
tabs, a retried request or a reload mid-redirect.

Fixed by sending a Stripe `Idempotency-Key` on `POST /checkout/sessions`, derived
from the user, the plan and a 10-minute bucket. A repeat inside the window returns
the same session instead of opening a second one; a later legitimate attempt is
outside the bucket and gets a fresh one. The server, not the button, is what makes
this safe.

### 2. The frontend and the database disagreed about a failed renewal (high) — fixed

`has_active_plan()` has allowed three days of grace since `20261107110000`: a
`past_due` row, or an `active` row whose `ends_at` has just passed, still grants
access so a late webhook or a card retry does not lock a paying student out
mid-evening. `subscriptionState.ts` had no grace at all and treated `past_due` as
**not paid**, and a test asserted that behaviour. So a student whose renewal
failed was entitled by the database and shown the upgrade wall by the UI at the
same time — the worst of both, since it also invites them to subscribe again.

Fixed by mirroring the window (`GRACE_DAYS = 3`) and treating `past_due` inside it
as access, with four tests: paid inside the window, ended after it, paid through a
late webhook, and *not* paid merely because an ended row is recent.

### 3. The webhook never used its own idempotency table (medium) — fixed

`20261107110000` created `public.stripe_events` and described the handler as
claiming each event id before writing. The handler never touched the table:
`grep stripe_events` on it returned nothing, and the table was empty. State was
idempotent (re-read from Stripe), so no money was at risk — but processing was
not, `event.id` was unused, and there was no record of whether an event had been
seen.

Fixed: the id is claimed with an insert; a `23505` answers `duplicate: true`
without touching a subscription; the row is marked `processed_at` on success and
**deleted on failure** so Stripe's retry is processed rather than swallowed as a
duplicate. `syncSubscription` also treats a losing insert race (`23505`) as a
successful update instead of a 500.

### 4. Test-mode events could write production rows (low) — fixed

The signature only proves which secret signed the body. A test-mode secret mixed
into the function's environment would have written test subscriptions into the
live database. The handler now compares `event.livemode` with the configured key
(`sk_live_`/`rk_live_` vs `sk_test_`/`rk_test_`) and refuses a mismatch with 400.

## Evidence

```
node .freebuff/probe-stripe-webhook.cjs --self-test
  self-test: 4/4 classification cases hold

node .freebuff/probe-stripe-webhook.cjs
  PASS GET is not a webhook delivery: 405
  PASS POST with no Stripe-Signature: 400
  PASS POST with an unparseable signature header: 400
  PASS POST signed with the wrong secret: 400
  PASS POST signed with a valid-looking but stale timestamp: 400
  5/5 refusals hold
```

The accept path cannot be probed without `STRIPE_WEBHOOK_SECRET`, which lives only
in the function's environment — so these are refusal proofs, and the changes above
are not yet live: `billing` and `stripe-webhook` need redeploying.

`tsc` 0 errors · `vitest` 868 passed · both Deno functions parse under esbuild.

## Open, deliberately

- **Trial reuse.** A new account is a new Stripe customer and gets a fresh 3-day
  trial. Stopping that needs a card fingerprint or device signal, i.e. a decision
  about how much friction to add, not a bug fix.
- **No dunning email.** Stripe sends its own failed-payment mail; the app's
  `welcome-email` does not cover a lapsed card, so the three-day grace is the only
  in-product warning.
- **The webhook's accept path is untested end to end.** It needs either a Stripe
  CLI forward to a local function or a redeploy plus a real subscription; neither
  is something to do to a live customer's billing.
