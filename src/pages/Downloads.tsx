// Blog funnel: email-gated formula-sheet/reference downloads. Nine sheets exist —
// IGCSE Maths, Physics and Computer Science, then Edexcel IAL Maths and Physics at
// AS and A2 — so the page says that plainly rather than implying a sheet per
// subject; Chemistry, Biology and English are pointed at the notes, which is where
// their worked formulas live. Entering an email reveals the direct PDF links; the
// email is stored in localStorage so returning visitors skip the gate.
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Download, FileText, Monitor, ShieldAlert, ShieldCheck, Smartphone } from "lucide-react";
import { captureAttribution, track } from "@/lib/analytics";

const GATE_KEY = "cm-download-email";

// The binaries are hosted as GitHub release assets so a normal Vercel deploy
// does not need to carry ~148 MB of installers. The release is a download-only
// prerelease, not the auto-update latest release. Keep the version in the
// filename: a new build must use a new asset URL.
const RELEASE_BASE =
  "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v1.5.0-downloads";

const APPS = [
  {
    platform: "Android",
    icon: Smartphone,
    meta: "APK, 32 MB, Android 7.0+",
    description:
      "The same Clutch Marks in a phone-sized app: notes, quizzes and past papers, with your account and progress in sync.",
    file: `${RELEASE_BASE}/clutchmarks-1.5.0-release.apk`,
    downloadName: "clutchmarks-1.5.0-release.apk",
    action: "Download APK",
    note: "Not on Google Play yet — install the APK directly.",
    warning: null,
  },
  {
    platform: "Windows",
    icon: Monitor,
    meta: "Installer, 110 MB, Windows 10 & 11",
    description:
      "The full app in its own window, with the desktop shell and the same account, notes and progress as the site.",
    file: `${RELEASE_BASE}/Clutch-Marks-Setup-1.5.0.exe`,
    downloadName: "Clutch-Marks-Setup-1.5.0.exe",
    action: "Download for Windows",
    note: "Installs for your user account; no admin rights needed.",
    warning: "This build is not code-signed, so Windows may show a SmartScreen warning.",
  },
] as const;

type Sheet = { title: string; description: string; file: string; pages: number };
type Group = { level: string; board: string; sheets: Sheet[] };

const GROUPS: Group[] = [
  {
    level: "IGCSE",
    board: "Cambridge",
    sheets: [
      {
        title: "Maths 0580 — Every Formula You Need",
        description:
          "Extended formula sheet for 2025–2027: index laws, quadratic formula, circle theorems with the exact reason wording, trigonometry, statistics rules.",
        file: "/downloads/clutchmarks-igcse-maths-0580-formula-sheet.pdf",
        pages: 2,
      },
      {
        title: "Physics 0625 — Equation & Data Sheet",
        description:
          "Every 0625 equation by topic with quantities and units: motion, energy, thermal, waves, electricity — plus prefixes and unit conversions.",
        file: "/downloads/clutchmarks-igcse-physics-0625-formula-sheet.pdf",
        pages: 2,
      },
      {
        title: "Computer Science 0478 — Key Facts & Reference",
        description:
          "The non-formula equivalents: number systems, two's complement, logic gates, pseudocode constructs, file-size calculations, security threats.",
        file: "/downloads/clutchmarks-igcse-computer-science-0478-reference.pdf",
        pages: 1,
      },
    ],
  },
  {
    level: "AS Level",
    board: "Edexcel (Maths & Physics), Cambridge (CS)",
    sheets: [
      {
        title: "Mathematics (Edexcel IAL) — Formula Sheet",
        description:
          "P1 & P2 plus S1/M1: quadratics, coordinate geometry, differentiation, binomial, trig identities, normal distribution, suvat, moments.",
        file: "/downloads/clutchmarks-as-maths-edexcel-formula-sheet.pdf",
        pages: 2,
      },
      {
        title: "Physics (Edexcel IAL) — Formula Sheet",
        description:
          "Units 1–2: mechanics and materials (Stokes' law, Young modulus), waves and electricity (photoelectric equation, resistivity, EMF, potential dividers).",
        file: "/downloads/clutchmarks-as-physics-edexcel-formula-sheet.pdf",
        pages: 1,
      },
      {
        title: "Computer Science (9618) — Key Facts & Reference",
        description:
          "Paper 1 & 2 recall: representations, floating point, networking hardware and protocols, logic, assembly addressing modes, exam pseudocode.",
        file: "/downloads/clutchmarks-as-computer-science-9618-reference.pdf",
        pages: 2,
      },
    ],
  },
  {
    level: "A2 Level",
    board: "Edexcel (Maths & Physics), Cambridge (CS)",
    sheets: [
      {
        title: "Mathematics (Edexcel IAL) — Formula Sheet",
        description:
          "P3 & P4: double angles and R-addition, implicit and parametric differentiation, integration by parts, vectors, projectiles, normal approximation.",
        file: "/downloads/clutchmarks-a2-maths-edexcel-formula-sheet.pdf",
        pages: 1,
      },
      {
        title: "Physics (Edexcel IAL) — Formula Sheet",
        description:
          "Units 4–5: circular motion, capacitors, fields, thermal physics, radioactive decay, SHM, astrophysics — with the key constants.",
        file: "/downloads/clutchmarks-a2-physics-edexcel-formula-sheet.pdf",
        pages: 1,
      },
      {
        title: "Computer Science (9618) — Key Facts & Reference",
        description:
          "Paper 3 & 4: data structures (trees, hash tables, graphs), sorting/searching Big-O, OOP, CISC/RISC, SQL and normalisation, simulation design.",
        file: "/downloads/clutchmarks-a2-computer-science-9618-reference.pdf",
        pages: 2,
      },
    ],
  },
];

export default function Downloads() {
  const [email, setEmail] = useState("");
  const [unlocked, setUnlocked] = useState(false);

  useEffect(() => {
    captureAttribution();
    setUnlocked(!!localStorage.getItem(GATE_KEY));
  }, []);

  const unlock = () => {
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return;
    localStorage.setItem(GATE_KEY, email.toLowerCase());
    setUnlocked(true);
    track("formula_sheet_unlock", { page: window.location.pathname });
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6 py-6">
      <SEOHead
        path="/downloads"
      />
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Downloads</h1>
        <p className="text-muted-foreground mt-2">
          Get the Clutch Marks apps for Android and Windows, or take a printable
          formula sheet into your revision folder. Both use the same account as the site.
        </p>
      </div>

      <section aria-labelledby="app-downloads-heading" className="space-y-3">
        <div className="flex items-center justify-between gap-3">
          <h2 id="app-downloads-heading" className="text-lg font-semibold">
            Clutch Marks apps
          </h2>
          <Badge variant="secondary" className="text-xs">Version 1.5.0</Badge>
        </div>
        <div className="grid gap-4 sm:grid-cols-2">
          {APPS.map((app) => (
            <Card key={app.platform} className="flex flex-col">
              <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base">
                  <app.icon className="h-5 w-5 shrink-0 text-primary" /> {app.platform}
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
                      className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                    >
                      <Download className="h-4 w-4" aria-hidden="true" /> {app.action}
                    </a>
                  </Button>
                  <p className="text-[11px] leading-relaxed text-muted-foreground">{app.note}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="formula-sheets-heading" className="space-y-3 pt-2">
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
          Maths and Physics. Chemistry, Biology and English revision lives in the{" "}
          <Link to="/notes" className="font-semibold text-primary underline decoration-primary/30 underline-offset-4">
            topic notes
          </Link>{" "}
          for those subjects; every equation there carries its symbol key.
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
              <Download className="h-4 w-4" /> Show all 9 sheets
            </Button>
            <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
              <ShieldCheck className="h-3.5 w-3.5" /> No card, no spam, unsubscribe anytime.
            </p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6">
          {GROUPS.map((g) => (
            <div key={g.level} className="space-y-3">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-semibold">{g.level}</h3>
                <Badge variant="secondary" className="text-xs">{g.board}</Badge>
              </div>
              {g.sheets.map((s) => (
                <Card key={s.file}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base">
                      <FileText className="h-5 w-5 shrink-0 text-primary" /> {s.title}
                    </CardTitle>
                    <CardDescription>{s.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <Button asChild size="sm" className="gap-2">
                      <a
                        href={s.file}
                        download
                        onClick={() => track("formula_sheet_download", { sheet: s.file })}
                        className="rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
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
    </div>
  );
}
