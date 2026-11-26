// Footer links for the public pages (/pricing, /downloads, /support and the
// legal documents): the customer service page has to be reachable without an
// account. The list lives in `@/lib/publicNav`, and this markup is kept
// identical to `publicFooterLinksHtml()` so the prerendered body and React's
// own output are the same tree.
//
// Plain `<a href>` rather than `<Link>`: `/downloads` is rendered outside any
// router in `downloadsStaticBody.test.tsx`, and these are static marketing pages
// where a document load costs no more than the hydration a `Link` needs.
import { PUBLIC_PAGE_LINKS } from "@/lib/publicNav";

export function PublicFooterLinks() {
  return (
    <nav aria-label="Support and policies" className="text-center">
      <ul className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-[13px] text-muted-foreground">
        {PUBLIC_PAGE_LINKS.map(([href, label]) => (
          <li key={href}>
            <a href={href} className="transition-colors hover:text-foreground">
              {label}
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
