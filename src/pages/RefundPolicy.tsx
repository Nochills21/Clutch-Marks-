// Refund policy — the document the trial copy on /pricing promises.
//
// It is written against what the code actually does, so the two cannot quietly
// disagree: `billing` starts every subscription with a 3-day trial, requires a
// card up front, charges the first payment when the trial ends, and offers
// Stripe's customer portal for cancellation. Change any of those and this page
// has to change with it (the same way the trial length is one value).
//
// The document's text lives in `@/lib/refundSections` so the build-time
// prerenderer can render the same words into the static HTML; this file keeps
// the page and its shell.
import { LegalShell } from "./Legal";
import { REFUND_LAST_UPDATED, REFUND_POLICY_VERSION } from "@/lib/legal";
import { REFUND_INTRO, REFUND_SECTIONS } from "@/lib/refundSections";

export function RefundPolicy() {
  return (
    <LegalShell
      path="/refunds"
      title="Refund Policy"
      updated={REFUND_LAST_UPDATED}
      version={REFUND_POLICY_VERSION}
      intro={REFUND_INTRO}
      sections={REFUND_SECTIONS}
    />
  );
}

export default RefundPolicy;
