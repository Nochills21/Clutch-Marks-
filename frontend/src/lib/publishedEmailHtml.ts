/**
 * Keep a published address readable in the HTML the server sends.
 *
 * Cloudflare's Scrape Shield (Email Address Obfuscation) rewrites anything that
 * looks like an address on its way out — measured 2026-11-25: every copy became
 * a `__cf_email__` span over `/cdn-cgi/l/email-protection` reading
 * "[email protected]", which is what a crawler, a no-JS reader or an app-store
 * reviewer sees. It also rewrites an `href` whose *scheme* is a literal
 * `mailto:` even when the address inside is entity-written, which is why the
 * `m` is an entity too.
 *
 * The rewrite is a text pattern, so entity-writing the `@` and the `mailto:` `m`
 * leaves them alone; the browser decodes both and the link still opens a mail
 * client. Turning the zone setting off in the Cloudflare dashboard is the
 * cleaner fix and cannot be done from this repo (the `wrangler` OAuth token
 * answers 403 on `/zones/{id}/settings`), so this keeps the pages correct
 * either way.
 *
 * Only the addresses in `PUBLISHED_EMAILS` are touched: a blanket `@` replace
 * would corrupt inline CSS (`@media`, `@keyframes`) and any address-shaped text
 * that is not ours.
 */
import { SUPPORT_EMAIL } from "./support";

export const PUBLISHED_EMAILS: readonly string[] = [SUPPORT_EMAIL];

/** `mailto:` with its first letter as an entity, so the scheme itself is not a match. */
export const MAILTO_ENTITY = "&#109;ailto:";

/** The address with its `@` as an entity: renders identically, matches nothing. */
export const emailEntity = (email: string) => email.replace(/@/g, "&#64;");

/** Rewrite every copy of a published address in a static HTML string. */
export function protectPublishedEmails(html: string): string {
  let out = html;
  for (const email of PUBLISHED_EMAILS) {
    if (!out.includes(email)) continue;
    // Hrefs first: `mailto:addr?subject=…` keeps its query string, because only
    // the `mailto:addr` prefix is replaced.
    out = out.split(`mailto:${email}`).join(`${MAILTO_ENTITY}${emailEntity(email)}`);
    // Then the visible text, including anything already rewritten above.
    out = out.split(email).join(emailEntity(email));
  }
  return out;
}
