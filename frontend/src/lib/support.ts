/**
 * The one support address, deliberately dependency-free.
 *
 * `site.ts` re-exports it as `SITE.supportEmail` for the app shell, the legal
 * pages and the homepage, and every other surface takes it from there. The
 * crash boundary imports this module directly rather than `site.ts`, which
 * reads the subject catalogue: the fallback has to render even when an ordinary
 * import is what broke.
 *
 * The published address is the domain inbox, which forwards to the mailbox a
 * person actually reads (docs/infrastructure.md), so publishing the domain does
 * not add a second inbox to check. The sending identity (no-reply@) is a
 * separate thing, never a contact route.
 */
export const SUPPORT_EMAIL = "support@clutchmarks.study";

/** `mailto:` for the support address, with an optional pre-filled subject. */
export function supportMailto(subject?: string): string {
  const base = `mailto:${SUPPORT_EMAIL}`;
  return subject ? `${base}?subject=${encodeURIComponent(subject)}` : base;
}
