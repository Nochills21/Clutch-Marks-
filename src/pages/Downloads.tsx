// Blog funnel: email-gated formula-sheet/reference downloads. Nine sheets exist —
// IGCSE Maths, Physics and Computer Science, then Edexcel IAL Maths and Physics at
// AS and A2 — so the page says that plainly rather than implying a sheet per
// subject; Chemistry, Biology and English are pointed at the notes, which is where
// their worked formulas live. Entering an email reveals the direct PDF links and
// stores the address server-side (`download_leads`), and the device only keeps a
// "unlocked" flag so a returning visitor skips the gate.
import { useEffect, useState } from "react";
import { PublicFooterLinks } from "@/components/PublicFooterLinks";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Monitor, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";
import { captureAttribution, track } from "@/lib/analytics";
import { normalizeLeadEmail, saveDownloadLead } from "@/lib/downloadLeads";
import {
  DOWNLOAD_APPS,
  DOWNLOAD_GATE_KEY,
  FORMULA_GROUPS,
  type DownloadApp,
} from "@/lib/downloadsContent";

const APP_ICONS: Record<DownloadApp["icon"], typeof Smartphone> = {
  smartphone: Smartphone,
  monitor: Monitor,
};

export default function Downloads() {
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    captureAttribution();
    const stored = localStorage.getItem(DOWNLOAD_GATE_KEY);
    // Older builds kept the address itself here; the flag is all this needs, so
    // a returning device stops carrying an email it no longer uses.
    if (stored && stored.includes("@")) localStorage.setItem(DOWNLOAD_GATE_KEY, "1");
    setUnlocked(!!stored);
  }, []);

  // A router navigation does not trigger the browser's own hash scroll, so the
  // homepage's /downloads#apps link landed at the top of the page. `scroll-mt-24`
  // on the sections keeps the heading clear of the sticky header.
  useEffect(() => {
    const id = window.location.hash.replace(/^#/, "");
    if (!id) return;
    document.getElementById(id)?.scrollIntoView?.({ block: "start" });
  }, []);

  const unlock = () => {
    const address = normalizeLeadEmail(email);
    if (!address) return;
    localStorage.setItem(DOWNLOAD_GATE_KEY, "1");
    setUnlocked(true);
    track("formula_sheet_unlock", { page: window.location.pathname });
    // Storing the lead must not gate the sheets: if the insert fails the visitor
    // still gets what the page just promised them.
    void saveDownloadLead(address).catch(() => false);
  };

  return (
    <main className="exam-downloads mx-auto max-w-2xl space-y-6 py-6">
      <SEOHead
        path="/downloads"
      />
      <div>
        <a href="/" className="exam-inline-link mb-3">
          ← Back to Clutch Marks
        </a>
        <h1 className="text-3xl font-bold tracking-tight">Downloads</h1>
        <p className="exam-downloads-lede text-muted-foreground mt-2">
          Get the Clutch Marks apps for Android and Windows, or take a printable
          formula sheet into your revision folder. Both use the same account as the site.
        </p>
        {/* The page holds two different things, and "Downloads" alone did not
            say which half held the installers. */}
        <nav aria-label="On this page" className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
          <a href="#apps" className="exam-inline-link">Apps for Android &amp; Windows</a>
          <a href="#formula-sheets" className="exam-inline-link">Formula sheets</a>
        </nav>
      </div>

      <section id="apps" aria-labelledby="app-downloads-heading" className="scroll-mt-24 space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="app-downloads-heading" className="text-lg font-semibold">
            Apps for Android &amp; Windows
          </h2>
        </div>
        <p className="text-sm text-muted-foreground">
          Pick your device — each button downloads that platform's installer straight from this page.
        </p>
        <div className="grid gap-4 sm:grid-cols-2">
          {DOWNLOAD_APPS.map((app) => {
            const Icon = APP_ICONS[app.icon];
            return (
              <Card key={app.platform} className="flex flex-col">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 text-base">
                    <Icon className="h-5 w-5 shrink-0 text-primary" />{` ${app.platform}`}
                  </CardTitle>
                  {/* Each card prints its own build. The section badge used to
                      carry APP_VERSION for both, so the Windows card said 2.0.2
                      while its button fetched 2.0.1. */}
                  <CardDescription>{`v${app.version} · ${app.meta}`}</CardDescription>
                </CardHeader>
                <CardContent className="flex flex-1 flex-col gap-4">
                  <p className="text-sm leading-relaxed text-muted-foreground">{app.description}</p>
                  <div className="mt-auto space-y-2">
                    {app.warning && (
                      <p className="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">
                        <ShieldAlert className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                        {app.warning}
                      </p>
                    )}
                    <Button asChild className="w-full gap-2">
                      <a
                        href={app.file}
                        download={app.downloadName}
                        onClick={() => track("app_download", { platform: app.platform.toLowerCase() })}
                        className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />{` ${app.action}`}
                      </a>
                    </Button>
                    {app.qr && (
                      <div className="flex items-start gap-3 rounded-lg border border-border/70 bg-muted/40 p-3">
                        <img
                          src={app.qr}
                          alt="QR code that opens the Android download"
                          width={96}
                          height={96}
                          className="h-24 w-24 shrink-0 rounded bg-white p-1"
                        />
                        <div className="min-w-0 space-y-1 text-[11px] leading-relaxed text-muted-foreground">
                          <p className="text-xs font-medium text-foreground">Scan to install on your phone</p>
                          {/* One line, so the space before <strong> belongs to
                              the same text node as the static body's — a JSX
                              `{" "}` split hydrates as a different node and
                              React replaces the whole subtree. */}
                          <p>Android asks you to allow installs from this source the first time — tap <strong>Allow</strong> in that prompt, then open the APK again.</p>
                        </div>
                      </div>
                    )}
                    <p className="text-[11px] leading-relaxed text-muted-foreground">{app.note}</p>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </section>

      <section id="formula-sheets" aria-labelledby="formula-sheets-heading" className="scroll-mt-24 space-y-3 pt-2">
        <div className="flex items-center gap-3">
          <h2 id="formula-sheets-heading" className="text-lg font-semibold">
            Formula sheets
          </h2>
          <span className="h-px flex-1 bg-border" aria-hidden="true" />
        </div>
        <p className="text-muted-foreground">
          Every formula, equation and must-recall fact worth memorising, on printable
          pages and matched to the right exam board: <strong>Cambridge</strong> for
          IGCSE Maths, Physics and Computer Science, <strong>Edexcel</strong> for AS/A2
          Maths and Physics. Chemistry, Biology and English revision lives in the <a href="/notes" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">topic notes</a> for those subjects; every equation there carries its symbol key.
        </p>
      </section>

      {!unlocked ? (
        <Card>
          <CardHeader>
            <CardTitle className="text-lg">Get all 9 sheets</CardTitle>
            <CardDescription>
              Enter your email to unlock all 9 sheets. We'll save the address and use
              it only to tell you when these sheets change — nothing else, and
              replying to any of those emails stops them.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="space-y-1.5">
              <Label htmlFor="dl-email">Email</Label>
              <Input
                id="dl-email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && unlock()}
              />
            </div>
            <Button className="w-full gap-2" onClick={unlock}>
              <Download className="h-4 w-4" aria-hidden="true" /> Show all 9 sheets
            </Button>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> No card, no marketing list, no third
              parties — see the <a href="/privacy" className="underline">privacy policy</a>.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {FORMULA_GROUPS.map((g) => (
            <div key={g.level} className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{g.level}</h3>
                <Badge variant="secondary" className="text-xs">{g.board}</Badge>
              </div>
              {g.sheets.map((s) => (
                <Card key={s.file}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <FileText className="h-5 w-5 shrink-0 text-primary" />{` ${s.title}`}
                    </CardTitle>
                    <CardDescription>{s.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild size="sm" className="gap-2">
                      <a
                        href={s.file}
                        download
                        onClick={() => track("formula_sheet_download", { sheet: s.file })}
                        className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background"
                      >
                        <Download className="h-4 w-4" /> Download PDF ({s.pages} page{s.pages === 1 ? "" : "s"})
                      </a>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          ))}
          <Card>
            <CardContent className="pt-4 text-sm text-muted-foreground">
              Sheets are for personal study only (see our <a className="underline text-primary" href="/terms">terms</a>).
              Want the interactive version? Every formula here has a <a className="underline text-primary" href="/quizzes">matching quiz</a> on Clutch Marks.
            </CardContent>
          </Card>
        </div>
      )}
      {/* This page sits outside PublicShell, so it carries the footer links
          itself — /support must be reachable from here too. */}
      <footer className="border-t border-border/60 pt-5">
        <PublicFooterLinks />
      </footer>
    </main>
  );
}
