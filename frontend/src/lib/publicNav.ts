/**
 * The links a signed-out visitor needs to find their way around.
 *
 * `/support` used to be reachable only from the signed-in sidebar, so a student
 * reading `/pricing` with no account — or a Store reviewer checking the listing —
 * had no route to the customer service page at all. The footer of every public
 * page carries these links now.
 *
 * One list, two renderings: `PublicFooterLinks.tsx` draws it in React and
 * `publicFooterLinksHtml()` writes it into the prerendered bodies, so the two
 * cannot drift. The markup is deliberately identical (same classes, no heading)
 * because `downloadsStaticBody.test.tsx` compares the static body with React's
 * own output and fails on any difference.
 */

export const PUBLIC_PAGE_LINKS: [href: string, label: string][] = [
  ["/support", "Support"],
  ["/pricing", "Pricing"],
  ["/downloads", "Downloads"],
  ["/refunds", "Refunds"],
  ["/privacy", "Privacy"],
  ["/terms", "Terms"],
];

const LIST_CLASS = "flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground";
const LINK_CLASS = "transition-colors hover:text-foreground";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** The same links as a `<nav>`, for the build-time body of a public page. */
export function publicFooterLinksHtml(): string {
  const items = PUBLIC_PAGE_LINKS.map(
    ([href, label]) =>
      `<li><a href="${escapeHtml(href)}" class="${LINK_CLASS}">${escapeHtml(label)}</a></li>`,
  ).join("");
  return `<nav aria-label="Support and policies" class="text-center"><ul class="${LIST_CLASS}">${items}</ul></nav>`;
}
