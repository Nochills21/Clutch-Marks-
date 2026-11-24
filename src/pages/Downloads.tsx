// Blog funnel: email-gated formula-sheet/reference downloads. Nine sheets exist —
// IGCSE Maths, Physics and Computer Science, then Edexcel IAL Maths and Physics at
// AS and A2 — so the page says that plainly rather than implying a sheet per
// subject; Chemistry, Biology and English are pointed at the notes, which is where
// their worked formulas live. Entering an email reveals the direct PDF links; the
// email is stored in localStorage so returning visitors skip the gate.
import { useEffect, useState } from "react";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Monitor, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";
import { captureAttribution, track } from "@/lib/analytics";
import { APP_VERSION } from "@/lib/changelog";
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
    setUnlocked(!!localStorage.getItem(DOWNLOAD_GATE_KEY));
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
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    localStorage.setItem(DOWNLOAD_GATE_KEY, email.toLowerCase());
    setUnlocked(true);
    track("formula_sheet_unlock", { page: window.location.pathname });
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
          <Badge variant="secondary" className="text-xs">{`Version ${APP_VERSION}`}</Badge>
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
                  <CardDescription>{app.meta}</CardDescription>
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
              Enter your email to get all 9 sheets. We'll never spam you, and if you
              sign up later, your progress tracking and streak start right where this
              leaves off.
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
              <ShieldCheck className="h-3.5 w-3.5" /> No card, no spam, unsubscribe anytime.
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
    </main>
  );
}
