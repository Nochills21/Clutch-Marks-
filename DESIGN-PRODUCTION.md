# Design — production readiness (no redesign)

This checkpoint preserves the approved Clutch Marks system. It does not introduce a
second palette, a new type scale or a template look.

## Direction

The desktop and Android apps use the owner's existing brand: dark luxe base, gold
signature, Fraunces for headings, Inter for body and JetBrains Mono for figures. The
desktop shell keeps its iris accent, glass rail/dock and native window controls. The
Android shell keeps its safe-area handling, 44 px+ touch targets and phone reading
scale. This pass changes release and state behaviour, not the visual identity.

## Tokens in code

- Global colours, type and spacing: `src/index.css` (`:root` and theme blocks).
- Desktop shell tokens: `src/desktop.css`; accent pairs in `src/accents.css`.
- Android phone rules: the `max-width: 430px` block in `src/index.css` and
  `mobile/overlay/native.css`.
- Existing decisions and measurements: `DESIGN.md`, `DESIGN-DESKTOP.md`,
  `DESIGN-ANDROID.md`.

No literal colour or font is added outside those token blocks.

## Components and states

Use the existing shadcn/ui controls and the shell's own rail, dock, title bar and
native bridge. New state copy stays in the product's voice:

- Signed out by policy: say the session expired or moved to another device, with the
  sign-in action. Do not silently land on a blank login.
- Offline: say what is available offline and how many reviews are waiting. Do not show
  an indefinite spinner.
- Pending update: describe the version and offer Restart / Later. Do not install
  without the student's choice.
- Failure: say what failed and offer Try again or a route back. No raw exception text.

Every interactive control keeps its accessible name, visible `:focus-visible` ring,
disabled/loading state, and 3:1 non-text contrast. Body text stays at 4.5:1 or better.
Touch targets stay at least 44 px; the Android keyboard must not cover a focused
field. Reduced-motion users get instant state changes.

## Set aside from the stage

- Convio Design's palette, pills and Inter-only scale: the product has a brand.
- Hallmark's theme picker and new-page treatment: this is an existing, locked design.
- Apollo Kotlin and Datadog Android upgrades: the app uses neither GraphQL nor
  Datadog. Adding either would be a new dependency, not production readiness.
- Material 3 Compose guidance: the Android UI is the existing Capacitor WebView, not
  a Kotlin Compose screen tree.
- New reference screenshots: no screen is being redesigned, so a new visual direction
  would contradict the brief.

## Screens

No new screens. The affected surfaces are settings/sign-out, the note and lesson
reader, the offline strip and the update prompt. They keep their existing layout and
tokens; only state text and data lifecycle change.
