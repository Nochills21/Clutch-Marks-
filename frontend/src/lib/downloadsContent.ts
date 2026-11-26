// Release copy and links shared by the React page and its build-time static body.
// Keeping one source means a version bump cannot leave the installer links in the
// pre-rendered HTML pointing at the previous release.

import { APP_VERSION } from "./changelog";

// Device-local "already unlocked" flag (value "1"). The address itself goes to
// `download_leads` on the server, which is why the privacy notice no longer
// lists an email among the things kept on your device.
export const DOWNLOAD_GATE_KEY = "cm-download-email";

// The binaries are hosted as GitHub release assets so a normal Vercel deploy
// does not need to carry ~148 MB of installers. The release is a download-only
// prerelease, not the auto-update latest release. Keep the version in the
// filename: a new build must use a new asset URL.
const RELEASES = "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download";

/** The download-only release tag that carries one app version's builds. */
export const releaseBase = (version: string) => `${RELEASES}/v${version}-downloads`;

/** The release this build's own version ships in. */
export const RELEASE_BASE = releaseBase(APP_VERSION);

// 2.0.2 rebuilt the Android app only, so the Windows installer is still the
// 2.0.1 build. Pointing it at the 2.0.2 tag would be a button that 404s, which
// is exactly how this page has broken before.
const WINDOWS_INSTALLER_VERSION = "2.0.1";

export type DownloadApp = {
  platform: "Android" | "Windows";
  /**
   * The build this card downloads, which is not always the site's version, and
   * is the number the card must print: the page used to show APP_VERSION for
   * both cards, so a 2.0.1 installer sat under a 2.0.2 label.
   */
  version: string;
  icon: "smartphone" | "monitor";
  meta: string;
  /**
   * SVG QR that encodes this card's own `file` URL, or null for a build with no
   * asset. Versioned filename: a release that forgets to regenerate it leaves no
   * code for the new file, which `downloadsContent.test.ts` fails on.
   */
  qr: string | null;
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
    version: APP_VERSION,
    icon: "smartphone",
    // Decimal MB of the published asset, the same convention as the Windows
    // line below. The previous 2.0.0 APK was 113 MB; 2.0.1 stopped carrying a
    // copy of the stylesheet in every prerendered page, so the download is a
    // normal app size again.
    meta: "APK, 24 MB, Android 7.0+",
    qr: `/downloads/qr-android-${APP_VERSION}.svg`,
    description:
      "The same Clutch Marks in a phone-sized app: notes, quizzes and past papers, with your account and progress in sync.",
    file: `${releaseBase(APP_VERSION)}/clutchmarks-${APP_VERSION}-release.apk`,
    downloadName: `clutchmarks-${APP_VERSION}-release.apk`,
    action: "Download APK",
    note: "Not on Google Play yet — install the APK directly.",
    warning: null,
  },
  {
    platform: "Windows",
    version: WINDOWS_INSTALLER_VERSION,
    icon: "monitor",
    meta: "Installer, 114 MB, Windows 10 & 11",
    qr: null,
    description:
      "The full app in its own window, with the desktop shell and the same account, notes and progress as the site.",
    file: `${releaseBase(WINDOWS_INSTALLER_VERSION)}/Clutch-Marks-Setup-${WINDOWS_INSTALLER_VERSION}.exe`,
    downloadName: `Clutch-Marks-Setup-${WINDOWS_INSTALLER_VERSION}.exe`,
    action: "Download for Windows",
    // The version is the card's meta line now, so this note says only what it
    // adds: the installer needs no administrator rights.
    // Unsigned until the Microsoft Store submission lands (or a certificate is
    // bought), so Windows shows its "protected your PC" wall for every install.
    // Saying how to get past it is the only thing the card can do about that
    // today; the Store package is what removes the wall.
    note:
      'Installs for your user account; no admin rights needed. If Windows shows "Windows protected your PC", choose More info → Run anyway — the installer is not code-signed yet.',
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
