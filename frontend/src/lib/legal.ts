import { SUPPORT_EMAIL } from "./support";

/**
 * The privacy/terms documents, reduced to the few values code depends on.
 *
 * PDPL compliance rests on being able to
 * show *which* version of a document a reader accepted and *when*. That only
 * works if the version is one value shared by the page that renders the
 * document and the form that records the acceptance — so they live here, and
 * the two cannot drift apart.
 *
 * Bump a version whenever the corresponding document changes materially: a
 * reader who accepted the old text has not accepted the new one, and the
 * consent records keep both, in order, with their timestamps.
 */

/**
 * Every privacy question, request and complaint lands here. Taken from the site
 * identity rather than repeated, so the notice, the rights page, the app shell
 * and the emails cannot drift to different inboxes.
 */
export const PRIVACY_CONTACT_EMAIL = SUPPORT_EMAIL;

/**
 * Document versions, stored verbatim with each acceptance. Date-shaped so the
 * audit trail reads as a timeline; change them when the text changes.
 */
// 2026-11-25: the downloads gate now stores the address on the server with an
// explicit purpose, and the device keeps only an "unlocked" flag.
export const PRIVACY_POLICY_VERSION = "2026-11-25.1";
export const TERMS_VERSION = "2026-11-09.1";

/**
 * The terms page carries its own date. Rewriting the terms does not change the
 * privacy notice, and a shared date would claim a change to the notice that
 * never happened.
 */
export const TERMS_LAST_UPDATED = "9 November 2026";

/** Human-readable date shown on the legal pages. */
export const LEGAL_LAST_UPDATED = "25 October 2026";

/**
 * The refund policy that runs alongside the 3-day trial. It is a separate
 * document with its own version because its promise — a full refund of the
 * first payment when asked for within 3 days of the charge — is a term of the
 * sale, not part of the privacy notice or the general terms.
 */
export const REFUND_POLICY_VERSION = "2026-10-28.1";
export const REFUND_LAST_UPDATED = "28 October 2026";

/** Days of free trial on every paid plan. Mirrors TRIAL_DAYS in the billing function. */
export const TRIAL_DAYS = 3;

export type ConsentKind = "privacy" | "terms" | "guardian" | "marketing";

/** What the signup form sends; recorded by the auth trigger on account creation. */
export interface SignupConsent {
  privacy_version: string;
  terms_version: string;
  accepted_at: string;
}

export function buildSignupConsent(acceptedAt: Date = new Date()): SignupConsent {
  return {
    privacy_version: PRIVACY_POLICY_VERSION,
    terms_version: TERMS_VERSION,
    accepted_at: acceptedAt.toISOString(),
  };
}

/** Where a data-subject request is sent, and where the notice points. */
export const PRIVACY_CONTACT_HREF = `mailto:${PRIVACY_CONTACT_EMAIL}`;

/**
 * Questions a reader can file from /data-rights. `kind` matches the check
 * constraint on public.data_requests, so a new value here needs a migration.
 */
export const DATA_REQUEST_KINDS = [
  { kind: "access", label: "See everything you hold about me" },
  { kind: "portability", label: "Send me a portable copy" },
  { kind: "correction", label: "Correct something that is wrong" },
  { kind: "objection", label: "Stop a particular use" },
  { kind: "deletion", label: "Delete my account and data" },
] as const;

export type DataRequestKind = (typeof DATA_REQUEST_KINDS)[number]["kind"];

/** How long we promise to answer a request — stated in the notice too. */
export const DATA_REQUEST_RESPONSE_DAYS = 30;
