/**
 * The limited-time discount, in one place.
 *
 * The code is public by design: the student types it at Stripe Checkout, and
 * Stripe owns the percentage and the expiry. This module only decides what the
 * site advertises, so it must never claim an offer after `endsAt` — a banner
 * that outlives the code sends people to a checkout that refuses it.
 *
 * The Stripe promotion code must expire at the same instant as `endsAt`.
 */

export interface Promotion {
  /** Customer-facing code; the same string exists in Stripe. */
  code: string;
  /** Whole percent, matching the Stripe coupon. */
  percentOff: number;
  /** ISO instant, inclusive of the final second. */
  endsAt: string;
}

export const PROMOTION: Promotion = {
  code: "CLUTCH50",
  percentOff: 50,
  endsAt: "2026-11-25T23:59:59Z",
};

/** The promotion while it is still redeemable, otherwise null. */
export function activePromotion(
  now: Date = new Date(),
  promotion: Promotion = PROMOTION,
): Promotion | null {
  const end = Date.parse(promotion.endsAt);
  if (!Number.isFinite(end) || now.getTime() >= end) return null;
  return promotion;
}

/** "50% off your first payment" */
export function promotionOffer(promotion: Promotion): string {
  return `${promotion.percentOff}% off your first payment`;
}

/** "25 November 2026" for the deadline line. */
export function promotionEndLabel(promotion: Promotion): string {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(promotion.endsAt));
}
