// Release copy and links shared by the React page and its build-time static body.
// Keeping one source means a version bump cannot leave the installer links in the
// pre-rendered HTML pointing at the previous release.

export const DOWNLOAD_GATE_KEY = "cm-download-email";

// The binaries are hosted as GitHub release assets so a normal Vercel deploy
// does not need to carry ~148 MB of installers. The release is a download-only
// prerelease, not the auto-update latest release. Keep the version in the
// filename: a new build must use a new asset URL.
export const RELEASE_BASE =
  "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download/v2.0.0-downloads";

export type DownloadApp = {
  platform: "Android" | "Windows";
  icon: "smartphone" | "monitor";
  meta: string;
  description: string;
  file: string;
  downloadName: string;
  action: string;
  note: string;
  warning: string | null;
};

export const DOWNLOAD_APPS: readonly DownloadApp[] = [
  {
    platform: "Android",
    icon: "smartphone",
    // Decimal MB of the published asset (113,356,861 B for 2.0.0), the same
    // convention as the Windows line below. "21 MB" described a build that did
    // not duplicate the app stylesheet into every prerendered page; the shipped
    // 2.0.0 APK carries 192 KB of inlined CSS in each of 2,735 documents, which
    // is why it is 113 MB. Re-measure after that is fixed rather than guessing.
    meta: "APK, 113 MB, Android 7.0+",
    description:
      "The same Clutch Marks in a phone-sized app: notes, quizzes and past papers, with your account and progress in sync.",
    file: `${RELEASE_BASE}/clutchmarks-2.0.0-release.apk`,
    downloadName: "clutchmarks-2.0.0-release.apk",
    action: "Download APK",
    note: "Not on Google Play yet — install the APK directly.",
    warning: null,
  },
  {
    platform: "Windows",
    icon: "monitor",
    meta: "Installer, 114 MB, Windows 10 & 11",
    description:
      "The full app in its own window, with the desktop shell and the same account, notes and progress as the site.",
    file: `${RELEASE_BASE}/Clutch-Marks-Setup-2.0.0.exe`,
    downloadName: "Clutch-Marks-Setup-2.0.0.exe",
    action: "Download for Windows",
    note: "Installs for your user account; no admin rights needed.",
    warning: "This build is not code-signed, so Windows may show a SmartScreen warning.",
  },
] as const;

export type FormulaSheet = { title: string; description: string; file: string; pages: number };
export type FormulaGroup = { level: string; board: string; sheets: FormulaSheet[] };

export const FORMULA_GROUPS: FormulaGroup[] = [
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
