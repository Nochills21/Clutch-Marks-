# Brief — payment flow and security

## What this is

Clutch Marks already sells subscriptions. This work improves that flow and its
security; it does **not** build a store. There is no cart, no catalogue of
physical goods, no shipping and no inventory.

## What is sold

One digital product — platform access — in four rows of `public.plans`:

| Plan | Price | Term | Stripe Price |
|---|---|---|---|
| Free | $0 | — | none |
| Monthly | $10.00 | 1 month | `price_1UZtWSQ3xk2ovSDMq6zDI7A0` (1000/mo) |
| 3 Months | $25.00 | 3 months | `price_1UZtWSQ3xk2ovSDMCK8uzoYD` (2500/3mo) |
| Annual | $85.00 | 12 months | `price_1UZtWSQ3xk2ovSDMDfp45CxS` (8500/yr) |

Every paid plan starts with a **3-day free trial** with a card on file.

## Stack (existing — nothing is replaced)

React + Vite + TypeScript SPA, Supabase (Postgres, RLS, edge functions), Stripe
Checkout + Billing Portal, Vercel hosting, Capacitor Android shell. Styling is
Tailwind with the site's own brand tokens; components are the existing shadcn/ui
set. The store pipeline's framework/design questions are answered by "keep what
ships" — a rewrite here would throw away a signed mobile build and 597 routes.

## How payment runs today

1. `/pricing` → `checkoutUrl(planId)` → `billing` edge function (JWT verified).
2. `billing` reads the plan row with the service role, verifies the Stripe Price
   against it (`409 price_mismatch` if they disagree), and opens a Checkout
   session with `metadata.user_id`, `metadata.plan_id` and a 3-day trial.
3. Stripe redirects to `/checkout/success`, which polls until the row exists.
4. `stripe-webhook` (HMAC-verified, `verify_jwt: false`) re-reads the subscription
   from Stripe and writes `public.subscriptions`. It is the only writer.
5. `has_active_plan()` in SQL is the one access predicate; RLS policies and
   `ai-correction` use it. Three days of grace covers a failed renewal.

## Constraints

- `plans` is the only place a price is written; a Stripe Price is immutable, so a
  reprice must move the row and create the Price together or sales stop (by
  design, rather than charging the wrong money).
- Client code never sends an amount, currency or user id.
- Subscription rows are written only by the webhook, as `service_role`.
- No card data touches our servers; Checkout is Stripe-hosted.
- `has_active_plan`, the ai_correction insert policy and
  `subscriptionState.ts` must all carry the same 3-day window.

## Assumptions

- Stripe stays the processor; the merchant of record question is settled (the
  account is live and prices are active).
- Prices stay in USD; tax handling is Stripe's default rather than a decision
  made here.
- No customer accounts beyond `auth.users`, which already exists.

## Out of scope

- Replacing Stripe, adding PayPal, or moving to a merchant of record.
- Invoicing, VAT registration, refunds automation.
- The mobile app's store billing — the Android shell uses this same web flow.
