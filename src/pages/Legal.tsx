// Privacy Policy and Terms of Service — written in plain, student-friendly
// language. Both pages share one shell so the style stays identical.
//
// The privacy notice is a PDPL notice — the Personal Data Protection Law as a
// general standard, not one country's enactment: it has to name a lawful basis
// per purpose, the recipients and where they process, how long each category is
// kept, the rights a reader can exercise and how, and the route to a regulator.
// Keep the retention lines in step with
// supabase/migrations/20261008130000_pdpl_retention_purge.sql
// — pdpl.test.ts fails if the two drift.
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  DATA_REQUEST_RESPONSE_DAYS,
  LEGAL_LAST_UPDATED,
  PRIVACY_CONTACT_EMAIL,
  PRIVACY_CONTACT_HREF,
  PRIVACY_POLICY_VERSION,
  TERMS_LAST_UPDATED,
  TERMS_VERSION,
} from "@/lib/legal";
import { PRIVACY_INTRO, PRIVACY_SECTIONS } from "@/lib/privacySections";
import { TERMS_INTRO, TERMS_SECTIONS } from "@/lib/termsSections";

export type Section = { heading: string; body: React.ReactNode };


export function LegalShell({
  title,
  updated,
  version,
  intro,
  sections,
  path,
}: {
  title: string;
  updated: string;
  version: string;
  intro: string;
  sections: Section[];
  path: string;
}) {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <SEOHead path={path} />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">{title}</h1>
        <p className="text-sm text-muted-foreground mt-1">
          Last updated: {updated} · Version {version}
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle className="text-base">The short version</CardTitle>
        </CardHeader>
        <CardContent className="text-sm text-muted-foreground">{intro}</CardContent>
      </Card>
      <div className="space-y-4">
        {sections.map((s, i) => (
          <Card key={i}>
            <CardHeader>
              <CardTitle className="text-base">{s.heading}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed [&_a]:text-primary [&_a]:underline">
              {s.body}
            </CardContent>
          </Card>
        ))}
      </div>
      <p className="text-xs text-muted-foreground pb-6">
        Questions about this page, or a request we can act on? Contact us at{" "}
        <a href={PRIVACY_CONTACT_HREF} className="text-primary underline">{PRIVACY_CONTACT_EMAIL}</a>, use the{" "}
        <Link to="/data-rights" className="text-primary underline">data rights page</Link>, or send a message
        through the <Link to="/feedback" className="text-primary underline">Feedback tab</Link>. How quickly we
        answer, and what to include, is on the <Link to="/support" className="text-primary underline">customer
        support page</Link>.
      </p>
    </div>
  );
}

const UPDATED = LEGAL_LAST_UPDATED;



const termsSections: Section[] = TERMS_SECTIONS;

export function PrivacyPolicy() {
  return (
    <LegalShell
      title="Privacy Policy"
      path="/privacy"
      updated={UPDATED}
      version={PRIVACY_POLICY_VERSION}
      intro={PRIVACY_INTRO}
      sections={PRIVACY_SECTIONS}
    />
  );
}

export function TermsOfService() {
  return (
    <LegalShell
      title="Terms of Service"
      path="/terms"
      updated={TERMS_LAST_UPDATED}
      version={TERMS_VERSION}
      intro={TERMS_INTRO}
      sections={termsSections}
    />
  );
}
