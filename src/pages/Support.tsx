// Customer support — the public page Microsoft Store lists as the app's support
// URL, and the one a student reaches from the app's Support link.
//
// It sits in PublicShell, so a reviewer, a parent or a signed-out student can
// read it without an account. The text lives in `@/lib/supportPage` because the
// build-time prerenderer renders the same words into the static HTML
// (`supportStaticBody.ts`): a page whose contact details exist only after React
// has run is a page a crawler and a Store reviewer cannot check.
import { Link } from "react-router-dom";
import { Mail } from "lucide-react";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { SITE } from "@/lib/site";
import { supportMailto } from "@/lib/support";
import {
  SUPPORT_FAQ,
  SUPPORT_INTRO,
  SUPPORT_LAST_UPDATED,
  SUPPORT_SECTIONS,
  fillSupportCopy,
} from "@/lib/supportPage";

const copy = (text: string) => fillSupportCopy(text, SITE.supportEmail);

function SupportLinkRow({ to, label }: { to: string; label: string }) {
  const isRoute = to.startsWith("/");
  return (
    <li>
      {isRoute ? (
        <Link to={to} className="text-primary underline">
          {label}
        </Link>
      ) : (
        <a href={to.replace("{email}", SITE.supportEmail)} className="text-primary underline">
          {label}
        </a>
      )}
    </li>
  );
}

export function Support() {
  return (
    <div className="mx-auto max-w-3xl space-y-6" data-support-page>
      <SEOHead path="/support" />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Customer support</h1>
        <p className="text-sm text-muted-foreground mt-1">Last updated: {SUPPORT_LAST_UPDATED}</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">The short version</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3 text-sm text-muted-foreground">
          <p>{copy(SUPPORT_INTRO)}</p>
          <a
            href={supportMailto("Clutch Marks support")}
            className="inline-flex items-center gap-2 text-primary underline"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {SITE.supportEmail}
          </a>
        </CardContent>
      </Card>

      <div className="space-y-4">
        {SUPPORT_SECTIONS.map((section) => (
          <Card key={section.heading}>
            <CardHeader>
              <CardTitle className="text-base">{section.heading}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_a]:text-primary [&_a]:underline">
              {section.paragraphs.map((paragraph, index) => (
                <p key={index}>{copy(paragraph)}</p>
              ))}
              {section.links?.length ? (
                <ul className="list-disc space-y-1 pl-5">
                  {section.links.map((link) => (
                    <SupportLinkRow
                      key={`${section.heading}-${link.label}`}
                      to={link.to}
                      label={copy(link.label)}
                    />
                  ))}
                </ul>
              ) : null}
            </CardContent>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="text-base">Frequently asked</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4 text-sm text-muted-foreground leading-relaxed">
          {SUPPORT_FAQ.map((item) => (
            <div key={item.q}>
              <p className="font-medium text-foreground">{item.q}</p>
              <p>{copy(item.a)}</p>
            </div>
          ))}
        </CardContent>
      </Card>

      <p className="pb-6 text-xs text-muted-foreground">
        Still stuck? Email <a href={supportMailto()} className="text-primary underline">{SITE.supportEmail}</a>{" "}
        — include the account email and the page you were on. The{" "}
        <Link to="/refunds" className="text-primary underline">refund policy</Link>,{" "}
        <Link to="/terms" className="text-primary underline">terms of service</Link> and{" "}
        <Link to="/privacy" className="text-primary underline">privacy policy</Link> are the documents this page
        answers questions about.
      </p>
    </div>
  );
}

export default Support;
