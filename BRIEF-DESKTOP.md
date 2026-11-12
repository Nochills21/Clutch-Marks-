# Clutch Marks Windows — brief

Why this file is not `BRIEF.md`: the root `BRIEF.md` is the approved UI/UX overhaul
brief for the web app, and `BRIEF-ANDROID.md` holds the Android pass. Overwriting an
approved artifact with another project's brief loses the record of what was agreed, so
this pipeline gets its own file. Initial Convio project `prj_0ec01f381bd2b64ac6a3`; delivery pass `prj_fa0d44924502586c0d4c` (2026-11-12).

## What it is

A Windows desktop app for **Clutch Marks** (Cambridge IGCSE / AS / A2 and OxfordAQA
revision) that puts the existing web app in a window of its own and gives it a desktop
shell: a slim icon rail, translucent panels, and a bottom dock that shows what the
student is studying right now. Not a rewrite, not a second product: the same React
app, the same Supabase account, the same paid gates.

**For:** students revising on a laptop or desktop who keep the site in a browser tab
today, and who lose the tab (and the session, and the streak) to everything else
running on that machine.

**Success in v1:** the app opens to a signed-in dashboard in under three seconds, the
rail and dock make the three things a student does — read a note, drill a deck, sit a
topic quiz — one click away, and a closed laptop lid never costs them a focus session.

## Decisions taken

| Question | Answer |
|---|---|
| Shell | **Electron** (owner's pick). No Rust toolchain on this machine, npm-only, and the same Chromium the app is already tested in |
| Scope | **Desktop study workspace** — whole app reachable, new rail + dock shell |
| Design | **Dark glass, own accent** — the spirit of the reference, not its content or brand |
| Offline | **Cached reads + queued reviews** — reuse the IndexedDB layer the Android pass built |
| Framework | React 18 + Vite 7 + TS 5.8 — **the app exists**, unchanged |
| Styling | Tailwind 3.4 + existing tokens; one new accent entry in the existing accent axis |
| Components | shadcn/ui on Radix — restyled via tokens, no new library |
| Backend | Supabase, unchanged — Postgres, Auth, RLS, Edge Functions, live production data |
| Billing | Stripe, unchanged; Checkout opens in the system browser |
| Distribution | Unsigned NSIS installer built locally. No store, no code signing, no auto-update in v1 |

## Scope (v1)

**In:**

- `desktop/` — the Electron main process, preload, and the packaging scripts. It owns
  the window, the app protocol, and the installer. It contains no product UI.
- **Window chrome.** Frameless title bar with `titleBarOverlay`, so the minimise /
  maximise / close buttons stay native (Snap Layouts, high DPI and keyboard behaviour
  come free) while the bar itself matches the glass shell. Window size, position and
  maximised state persist across launches; one instance only.
- **Icon rail.** 56 px, seven destinations (Dashboard, Subjects, Notes, Flashcards,
  Quizzes, Papers, Progress) plus Settings and an "All pages" flyout that lists every
  remaining route from the **existing** link groups, so no page is orphaned. Icon-only
  with a tooltip and an `aria-label`; `Ctrl+1…9` jumps.
- **Bottom dock.** 64 px, glass: the current focus session (topic, elapsed, start /
  pause / stop), XP today, streak, due-card count, and the offline pending count. Reuses
  `FocusSession`, `useXP` and the offline hooks — it renders state, it does not own it.
- **Desktop shell mode.** `html[data-shell="desktop"]` selects the shell. The browser
  build keeps today's sidebar and top bar; the same bundle serves both, so there is one
  app to test and one place for a bug to live.
- **Accent.** A new `iris` entry in the existing accent axis (`src/accents.css`), used as
  the desktop default and selectable like the other four. Gold stays the default on the web.
- **Keyboard and a11y floor.** Every rail and dock control is a real button with a label
  and a visible `:focus-visible` ring; `Ctrl+K` still opens the palette; the window is
  fully usable without a mouse; reduced-motion is honoured.
- **Offline.** Notes and decks the student has opened stay readable with no connection;
  flashcard reviews queue and flush on reconnect, with the pending count visible in the dock.

**Out:**

- Any change to a route, a paid gate (`hasPaid || isAdmin`, teacher scope, the one free
  note / one free lesson rules), an RPC throttle, the answer-key revocation, or the AAL2
  admin gates. The desktop app is a new window onto the same rules.
- Any database or schema change. The live Supabase DB is production and is not touched.
- Google sign-in inside the app window (Google Identity Services refuses a non-https
  origin, and Electron's own OAuth needs a system-browser loopback flow). v1 signs in with
  email/password and username, which is what the app already supports. Google is a
  follow-up, and the sign-in screen will say so rather than offer a button that fails.
- New pages, new features, content changes, reseeding.
- Code signing, auto-update, Microsoft Store, macOS/Linux builds, tray icon, global
  hotkeys, native notifications (phase 2).
- Copying the reference player's brand, copy, artwork, or its music-specific furniture.
  What is borrowed is structure and pacing: dark translucent surfaces, a slim rail, a
  persistent bottom dock, generous rounding.

## Design

**Direction.** Clutch Marks identity, desktop posture. Near-black base, translucent
panels with hairline edges, one accent for selection and the primary action, Fraunces
kept for headings and Inter for body, JetBrains Mono for figures. The reference's
structure informs the shell; its palette, logo and content do not appear anywhere.

- The accent is a specific colour pair, not "violet": iris light `#4F46E5`, dark `#8B87F5`,
  each checked for 4.5:1 on its own surface before it is used for text and 3:1 for
  borders, focus rings and icons. Contrast is measured, never eyeballed.
- Glass is a treatment, not a texture: `backdrop-blur` on the rail, dock and title bar
  only, over an opaque base. Body copy and the note reader never sit on a translucent
  surface, so reading contrast never depends on what is behind the window.
- Tokens live once in `:root`/`html[data-shell="desktop"]`; no literal colours in components.
- Light theme keeps working and is checked too; dark is the default for the desktop shell.
- Motion: transform and opacity only, one entrance per navigation, `prefers-reduced-motion`
  fallback. No glow orbs, no gradient text, no eyebrow labels, no icon-tile-per-stat.

**Screens.** The shell wraps the existing pages; v1 adds no page of its own. Dashboard,
notes library and reader, flashcards, quizzes, past papers, progress and settings all
render in the desktop shell, and the browser build is unaffected.

## Stack

- **Electron** (main + preload) with `contextIsolation: true`, `nodeIntegration: false`,
  `sandbox: true`. The preload exposes exactly: window controls, window state, app
  version, and an `openExternal` that takes an allow-listed https URL.
- **App protocol.** The built `dist/` is served over a registered `app://` scheme
  (standard + secure) rather than `file://`, so routing, `fetch`, storage and Supabase
  auth behave as they do on the web. If Supabase auth refuses the custom origin, the
  fallback is a loopback static server on 127.0.0.1 — decided by a spike, not by hope.
- **Packaging:** `electron-builder` → NSIS installer for x64, plus an unpacked directory
  for testing. Version comes from the root `package.json`.
- **No new runtime dependency in the web app.** Electron and electron-builder are
  devDependencies of `desktop/` only; the renderer stays the app it is today.
- **Verification:** `desktop/scripts/verify-desktop.cjs` (protocol, preload surface,
  blocked navigation, blocked window-open), the existing `tsc` + vitest + `vite build`,
  and a Puppeteer-driven pass over the packaged app for the shell's real behaviour.

## Content and integrations

Curriculum, copy and integrations are unchanged: Supabase Auth (email/password and
username), Stripe Checkout in the system browser, Resend, Gemini through the deployed
edge functions. No new service, no new account, no new secret. The publishable key is
already public and ships in the bundle; no secret is ever written into `desktop/`.

## Constraints and risks

- **The live Supabase DB is production.** No schema change is planned; none is allowed
  without the usual live → migration file → `supabase/base.sql` → smoke-test path.
- **Sessions.** The 14-day inactivity / 30-day absolute rules and the admin 24-hour rule
  still apply. A desktop app that is left open must not silently lose its session: it
  says why, and the dock shows the signed-out state rather than an empty rail.
- **A desktop shell is new attack surface.** `window.open`, in-page navigation,
  `shell.openExternal`, and the preload bridge are each a way out of the sandbox. Each is
  denied by default, allow-listed explicitly, and covered by the security-review stage.
- **CSP.** `vercel.json` sends the app's Content-Security-Policy as a header, which an
  Electron window does not receive. The equivalent policy is applied to the app protocol
  in the main process, and a missing policy counts as a finding, not a detail.
- **Unsigned installer.** Windows SmartScreen will warn on first run. Documented, not
  hidden; code signing needs a certificate the project does not own.
- **Bundle size.** Electron means ~150 MB installed and ~90 MB idle. Accepted in
  exchange for no new toolchain and identical rendering to the tested browser build.
- **The reference is inspiration only.** No copy, imagery, brand or music furniture.

## Delivery pass (2026-11-12)

The owner asked to finish the delivery, not to rebuild the app: commit the source,
deploy the existing web pipeline, prove the live download page, and close Convio's
security, test and launch stages with evidence from this pass. The scope, design and
stack above are unchanged. `BRIEF.md` remains the separate web-overhaul brief; this
file is the desktop brief for both Convio projects.

## Assumptions (please check)

1. "Desktop study workspace" means the shell is new and the pages are reused — v1 adds no
   new product screen, only the rail, the dock and the window chrome.
2. The offline layer is read-plus-queued-writes, as on Android: notes and decks the
   student already opened, flashcard reviews queued with an idempotency key.
3. Google sign-in is deferred rather than half-built, and the sign-in screen says so.
4. The installer is unsigned and local; distribution to other machines is a later decision.
5. Testing happens against the **packaged** app, because the shell (protocol, preload,
   window controls) does not exist in the browser.

## Set aside from the pipeline's defaults

- **Framework: Next.js was recommended; the existing Vite + React app wins.** Rewriting a
  working app with 597 study routes, live Supabase auth, and a tested build to change the
  window frame is not a trade worth making. (Same call as `BRIEF-ANDROID.md`.)
- **Hosting: Cloudflare was recommended; not applicable.** The renderer is bundled into
  the installer, not served. The web app's existing Vercel deployment is untouched.
- **Backend: Neon + Drizzle + Better Auth was recommended; Supabase stays.** The accounts,
  the RLS policies, the entitlement predicates and the admin 2FA all already live there.
- **Convio Design's palette was not adopted.** The product has an identity and an accent
  axis; the desktop app joins that axis instead of replacing it.
- **The look-and-feel floor is followed** (tokens once, no invented facts, no eyebrows, no
  template trim, no gradient text, states on every control, contrast measured). The one
  deliberate departure is the accent hue, which the owner chose and which is defined as a
  measured pair rather than a framework default colour.
