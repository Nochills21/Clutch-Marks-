# DESIGN — Clutch Marks Windows desktop shell

Source of truth for scope: `BRIEF-DESKTOP.md`. Build order: `PLAN-DESKTOP.md`.
Gates: `GATES-DESKTOP.md`. Convio stage 3.

## The idea, in one sentence

The app is a study desk: a shelf of destinations on the left, the page on the desk,
and a drawer along the bottom that holds the session, the streak and the cards still
due — so a student never has to leave the page to know where they stand.

## What is borrowed, and from where

| Reference | Taken | Not taken |
|---|---|---|
| Linear (the app) | Dense 13 px UI type, tight rows, a command palette for everything, shortcuts shown rather than documented | Its greys, its status iconography, its layout |
| Raycast | One confident accent against a very dark base, a single glossy surface treated with restraint | Its warm coral accent, its keycap art, its hero object |
| The owner's reference player | The *structure*: slim icon rail, dark translucent panels, rounded cover cards, a persistent bottom dock | Its brand, artwork, copy, music furniture, exact proportions |

No text, logo, photograph or illustration from any reference is copied, and nothing
claims affiliation.

## Tokens

All of it lands in the existing token block; no literal colour appears in a desktop
component. Values are HSL triplets, matching `src/index.css`.

### Colour — new in this pass

| Token | Light | Dark | Use |
|---|---|---|---|
| `--iris` | `252 78% 62%` (`#7153EA`) | `252 92% 76%` (`#A08AFA`) | Selection, primary action, focus ring |
| `--iris-deep` | `252 65% 48%` | `252 60% 55%` | Pressed state, icon on tint |
| `--desk-bar` | `40 24% 97%` | `240 8% 7%` | Rail, dock and title bar surface |
| `--desk-bar-edge` | `40 12% 86%` | `240 8% 16%` | Hairline between chrome and page |
| `--desk-raised` | `0 0% 100%` | `240 7% 10.5%` | Dock control wells, active rail target |
| `--desk-glass` | `40 30% 99% / 0.72` | `240 8% 6% / 0.72` | The translucent layer under the chrome |
| `--desk-shadow` | `0 1px 2px hsl(240 10% 10% / .06), 0 8px 24px hsl(240 10% 10% / .08)` | `0 1px 2px hsl(0 0% 0% / .5), 0 10px 30px hsl(0 0% 0% / .45)` | Dock and rail elevation |

Measured, not asserted: `#7153EA` on white is 5.1:1, `#A08AFA` on the ink canvas is
6.9:1. Both clear 4.5:1 for text; both clear 3:1 as a 1 px border or focus ring. The
build's `check-contrast.cjs` recomputes them, so a later tweak cannot quietly fail.

`iris` is a mixed hue, not a framework swatch: it is not `indigo-600` (`#4F46E5`) and
not `violet-600` (`#7C3AED`). It joins the existing accent axis as a fifth entry, so
it is selectable and testable like the other four, and it is the desktop default only.

### Type

Unchanged families, desktop sizes. Fraunces for page headings, Inter for everything
read, JetBrains Mono for figures (`.num`, tabular).

| Role | Size / line | Where |
|---|---|---|
| Page heading | existing `text-2xl`+ | The page, untouched |
| Rail label (tooltip) | 12 / 1.3 | Rail and dock tooltips |
| Section label | 12 / 1.4, sentence case, 500 | Dock groups, All-pages panel |
| UI text | 13 / 1.45 | Rail menu panel, dock state |
| Figure | 13 / 1.2, tabular | XP, streak, due count, elapsed |
| Body | 16+ | Content area, never on glass |

No uppercase, no letter-spaced labels, no eyebrows. Sentence case everywhere.

### Space, size, radius

- Rail `56px`; title bar `40px`; dock `64px`; dock controls `32px` with a `44px` hit
  area; rail targets `44×44`.
- Radii: chrome `16px` outer, controls `10px`, pills `999px`. One radius per role.
- Content keeps its own `max-w-[1400px]` container; the shell adds `pl-14` and `pb-16`
  so nothing is ever hidden under the chrome.

### Motion

The existing contract: `--dur-1/2/3`, transform and opacity only. The shell adds no
entrance animation (app screens do not reveal on load). State changes animate: rail
active tint 160 ms, dock session progress 240 ms, tooltip fade 160 ms. Every one has
a `prefers-reduced-motion` fallback that removes the transition, not the state.

## Components

1. **TitleBar** — 40 px. Drag region, the mark, the current section name from the
   route, a search button that opens the existing palette (`Ctrl+K`), then the native
   window buttons. Nothing else: no menu bar, no status pills.
2. **Rail** — 56 px, seven destinations (Dashboard, Subjects, Notes, Flashcards,
   Quizzes, Papers, Progress) plus Settings, each an icon button with an `aria-label`
   and a hover/focus tooltip. Active: a 3 px iris bar on the leading edge and a tinted
   icon well. `Ctrl+1…8` selects; `Ctrl+0` opens All pages.
3. **AllPages** — a panel listing every group and link from `AppSidebar` for the
   signed-in role, so all 30-odd destinations stay reachable without a rail of icons.
   It is the rail's overflow, not a second navigation model.
4. **Dock** — 64 px, three zones:
   - left: the current focus session — topic name when known, elapsed/planned, and
     start / pause / finish. With no session: "Start 20 min" and the three lengths.
   - middle: `XP today` and `streak` in tabular figures, each with its word.
   - right: `Due` card count and the offline state ("Saved on this PC, 2 waiting").
   - signed out: one line, "Sign in to keep your progress", linking to `/auth`.
5. **Shell wrapper** — `DesktopShell.tsx` renders rail + dock + title bar around the
   existing `<Outlet/>`; `AppLayout` branches to it only when
   `html[data-shell="desktop"]` is set. Glass is applied to chrome only; the page
   surface behind it is opaque.

### States

Every dock figure has four states: loading (a 40 px skeleton in the figure's shape),
empty ("No cards due" / "No session yet"), error ("Could not load progress · Retry"),
and full. Offline is a state, not an error: it says what is saved and what is waiting.

### Keyboard

`Ctrl+K` palette, `Ctrl+1…8` rail, `Ctrl+0` All pages, `Esc` closes panels, `Tab`
follows visual order (rail → title bar → page → dock). The dock is reachable from the
page with `Ctrl+.` and its controls are ordinary buttons.

## Key screens

```
┌────────────────────────────────────────────────────────────────────┐
│ ✦ Clutch Marks   Mathematics · IGCSE      ⌘K search      — □ ×      │ 40
├────┬───────────────────────────────────────────────────────────────┤
│ ⌂  │                                                               │
│ ▤  │   the page, unchanged (Dashboard, Notes, reader, quiz …)      │
│ ✎  │                                                               │
│ ◫  │                                                               │
│ ⌁  │                                                               │
│ ▦  │                                                               │
│ ◔  │                                                               │
│    │                                                               │
│ ⚙  │                                                               │
├────┴───────────────────────────────────────────────────────────────┤
│ ▶ Integration · 12 of 20 min   XP today 240   Streak 5   Due 18    │ 64
└────────────────────────────────────────────────────────────────────┘
```

Dashboard (desktop): the existing page in the shell. It gains room, not new content.
Notes library: existing grid; rows keep their lock states and paper tags.
Note reader: existing manuscript surface, full width, never translucent.
Flashcards: existing deck; the dock's Due figure updates as cards are rated.
Signed-out: the shell renders with the rail's public destinations and a single sign-in
line in the dock; no empty avatar, no fake figures.

## Deliberately not done

- No new page, section, hero or marketing surface. The shell is chrome.
- No gradient text, glow, blurred orb, gradient border, or purple-to-blue ramp
  anywhere. Iris is a solid colour.
- No icon-tile-per-stat, no decorative sparkline, no trend delta nobody measured.
- No uppercase labels, no tracked caps, no eyebrow over a heading, no middle-dot meta.
- No card inside a card; the dock is one bar with wells, not five cards.
- No sound, no confetti, no mascot.

## Set aside from this stage's skill list

- **`convio/convio-design`** — its palette, pill buttons and translucent-card system
  were not adopted: the product has a brand and an accent axis, and this work joins it.
- **`ehmo/android-design-guidelines`** — Android/Material 3, wrong platform.
- **`netlify/netlify-frameworks`, `expo/expo-web-to-native`** — read at the Plan stage;
  neither applies to a bundled Electron renderer.
- **`nutlope/hallmark` gates** — followed where they bind: tokens once, measured
  contrast, no stock swatch, no gradient text, no eyebrow, reduced motion, four states.
  Its launch-page rules do not apply to a work screen, so its app-screen rules do.
