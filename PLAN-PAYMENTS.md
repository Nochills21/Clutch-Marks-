# Plan — payment flow and security

## P1 · Audit the flow as it ships — done

Read `billing`, `stripe-webhook`, the migrations, `subscriptionState`,
`useSubscription`, `/pricing` and `/checkout/success`; verify the three live
Stripe Prices against `plans` through the Stripe API. Recorded in
`PAYMENTS-SECURITY.md`.

## P2 · Close the double-billing path — done

Stripe `Idempotency-Key` on `POST /checkout/sessions`
(`checkout:<user>:<plan>:<10-min bucket>`), so a double click, a retry or two
tabs cannot open two subscriptions. The browser's disabled button stays as
courtesy; the server is the control.

## P3 · Make the webhook actually idempotent — done

Claim `event.id` in `public.stripe_events` before any write; answer
`duplicate: true` on `23505`; mark `processed_at` on success; delete the claim on
failure so Stripe's retry runs. Treat a lost insert race in `syncSubscription` as
an update. Refuse an event whose `livemode` disagrees with the configured key.

## P4 · Make access agree across the stack — done

`GRACE_DAYS = 3` in `subscriptionState.ts`, with `past_due` counting as access
inside the window — matching `has_active_plan()` and the ai_correction policy.
Four tests: paid inside the window, ended after it, paid through a late webhook,
and not paid merely because an ended row is recent.

## P5 · Prove it — done, with one honest gap

- `node .freebuff/probe-stripe-webhook.cjs` — 5/5 refusals hold against the
  deployed function (405 on GET, 400 unsigned / malformed / wrong secret / stale).
- `--self-test` — 4/4 classification cases hold, so the probe cannot report a pass
  while checking nothing.
- `tsc` 0 · `vitest` 867 passed · both Deno functions parse under esbuild.

Gap: the accept path needs `STRIPE_WEBHOOK_SECRET` (function environment only) or
a Stripe CLI forward, and the two changed functions are **not deployed yet**.

## P6 · Handover — next

Deploy `billing` and `stripe-webhook` with
`"$BUN" .freebuff/redeploy-manage-accounts.cjs <slug>` (omitting `--public` for
`billing`; the webhook keeps `--public` because Stripe cannot present a JWT).
Then watch one real Checkout end to end and confirm a `stripe_events` row appears
with `processed_at` set.

## Deliberately not planned

Trial reuse across accounts, dunning email, and any change to the grace window —
the first needs a friction decision, the second needs an email provider, the third
is a policy call that belongs with the refund policy.
