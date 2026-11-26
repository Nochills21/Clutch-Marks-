# Design — Clutch Marks on Android

Scope: `PLAN-ANDROID.md` M1–M4. The brand is settled (dark luxe, gold signature,
Fraunces + Inter); this document decides **the phone values**, not a new identity.
`nutlope/hallmark` gates apply at the app scope: tokens, contrast, focus, states,
no eyebrow, no tracked-caps label, no invented figure.

## References taken (structure only, never content)

| Reference | What is borrowed | What is refused |
|---|---|---|
| Linear (app) | dense rows, a list→detail shape, the existing ⌘K palette as the fastest path | its greys; the brand keeps gold |
| Raycast | **one** confident accent doing the primary action per screen | glossy reflective surfaces, keycap ornament |
| Apple product pages | one idea per screen, generous vertical space while reading | full-bleed cinematic scrolling |

## Type — the phone scale (ratio ≈1.2, fixed, no fluid heads)

The app scope wants a fixed scale and no display face on labels, buttons or data.
Fraunces stays on headings only.

| Role | ≤430 px | ≥768 px | Notes |
|---|---|---|---|
| Reading body (`.prose-elegant`) | **18 px** / 1.72 | 17 px / 1.78 | the single biggest readability lever |
| UI body | 16 px / 1.5 | 15 px | |
| Reading h3 | **20 px** | 18.8 px | was 1.175 rem ≈ 18.8 px at both |
| Reading h2 | 24 px | 24 px | unchanged; hairline above is the section break |
| Table head | **12 px, sentence case, no tracking** | same | gate 67: 11 px tracked caps is a machine tell **and** unreadable at 360 px |
| Table cell | 15 px / 1.45 | 14 px | |
| Caption / meta | 12 px | 12 px | floor; nothing smaller, anywhere |
| Button label | 15 px | 14 px | |

Measure: 68 ch desktop stays; on a phone the viewport is the measure, so the
levers are size, line-height and paragraph gap (1.15 em → 1.05 em at ≤430 px).

## Colour — measured pairs, not vibes

Dark theme is the designed one (`.dark`).

| Pair | Token values | Ratio | Verdict |
|---|---|---|---|
| body on canvas | `40 18% 95%` on `240 8% 4.5%` | ≈17:1 | pass |
| muted meta on canvas | `40 8% 62%` on `240 8% 4.5%` | ≈7:1 | pass (AA, AAA at body size) |
| gold primary text/icon on canvas | `43 92% 55%` on `240 8% 4.5%` | ≈9:1 | pass |
| body on card | `40 18% 95%` on `240 7% 7%` | ≈16:1 | pass |
| light body on paper | `240 10% 9%` on `40 33% 99%` | ≈17:1 | pass |
| light muted | `240 6% 42%` on `40 33% 99%` | ≈5.4:1 | pass |

Rule: gold marks **one** primary action plus the current selection. It is never a
background wash, never a gradient, and the accent stays under ~5 % of a viewport
(gate 23). No `#000`/`#fff` outside tokens (gate 7a) — the existing palette already
complies.

## Space, radius, motion

- 4 pt grid; phone page padding 16 px (`p-4`), reading column 20 px.
- Radius: `--radius` 0.875 rem for cards, `0.5 rem` for controls, `9999px` for chips.
- Tap target **≥44 px** hit area for every control; visual height may be 36–40 px
  (app scope allows 32–40 px visuals with a 44 px hit).
- Motion: `--dur-micro: 120ms`, `--dur-short: 180ms`; transform/opacity only; all of
  it inside `prefers-reduced-motion: no-preference`.

## Components (defined once, reused)

- **Card** — `bg-card`, `border-border/60`, radius, no shadow on dark; separation by
  lightness, not glow.
- **Primary button** — gold fill, ink label, 44 px min height on phone.
- **Rating row (flashcards)** — four equal buttons, one line, 44 px, labels in words
  ("Again / Hard / Good / Easy"), each with `aria-label`; the gold one is *Good*.
- **State block** — one component for loading / empty / error / offline, so every data
  region has the same four answers in the same shape.
- **Offline strip** — 36 px, `bg-muted`, icon + "Offline — your reviews are saved
  here", never a modal, never blocking.

## Screens to build (sketches)

**1. Flashcard study** (`/flashcards` → study)
```
┌ 12 of 40 · Biology OL ▸ Enzymes        [×] ┐
│                                            │
│   ┌──────────────────────────────────┐     │   card: bg-card, radius, gold 2px
│   │  What is the active site?        │     │   top edge only on the *current*
│   │                                  │     │   card, as the deck signature
│   └──────────────────────────────────┘     │
│                                            │
│            [  Show answer  ]  ← gold        │
│  Again   Hard    Good    Easy               │   44px each, one row
└────────────────────────────────────────────┘
```
Offline: the strip appears above the rating row; ratings still register.

**2. Note reader** (`/notes/:id`, lesson body)
```
┌ ← Notes        Enzymes            [⋯] ┐  slim sticky header, 44px
│                                       │
│  ENZYMES  ← h2 24px, hairline above   │
│  body 18px/1.72, gold ticks for lists │
│  tables stack to label/value on phone │
│                                       │
│  ── Next note: Coenzymes ──►          │
└───────────────────────────────────────┘
```

**3. The four states** (every data region)
- loading: skeleton in the shape of the content (already the pattern in `NoteView`).
- empty: what belongs here + the one action that fills it.
- error: what broke, retry, back.
- offline: "not downloaded" for unread content, cached content renders normally.

**4. Session-ended card** (`/auth` hand-off)
"Why you're signed out: 14 days without opening the app." + a single
`Sign in again` action. No silent bounce.

## What this design refuses

- No eyebrow above headings, no tracked-caps labels, no gradient text (gates 54/67/2a).
- No new icon set, illustration library or second accent colour.
- No decorative motion on page load; the existing `cm-page-in` stays as the only one.
- No horizontal scrolling anywhere, at 360 px or 320 px.
