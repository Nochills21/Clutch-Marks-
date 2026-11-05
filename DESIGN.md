# Clutch Marks — design direction (overhaul)

Kept: dark luxe gold signature, Fraunces display + Inter body + JetBrains Mono, existing `:root` tokens in `src/index.css` (single source; no literal colors/fonts after the block). Not Convio Design; Ultima3D set aside (no 3D assets).

Borrowed (structure/pacing only, never content): Linear/Linear-app density (slim sidebar + list + detail, command palette, tight rows), Mercury calm restraint (one idea per section, quiet trust signals, few words), Raycast single glossy hero object + one confident accent. From northscale-studio reference: short confident headline, live product doing the selling, steady section rhythm, sparse footer.

Tokens (already in code, refined not replaced):
- Color: `--background/foreground/card/popover/primary/secondary/muted/accent/border/input/ring`, gold scale `--gold/--gold-bright/--gold-soft/--gold-deep/--gold-tint`, `--hairline/--hairline-strong`, `--shadow-*` + `--shadow-glow/card`.
- Type: Fraunces 600/-0.02em for h1-h2, Inter body ≥16px, `display-xl`, `lede` (62ch), `num` tabular, `prose-elegant`/`cm-reader`/`cm-notes` (68ch, 1.75–1.8 line height).
- Radius `--radius:0.875rem`; container capped/centered (1920px gutters, never wider text); `overflow-x:clip` on html+body.

Core components (shadcn/Radix, restyled via tokens): Button (h-11 mobile/md:h-10, 44px hit areas, sheen on primary, gold focus ring), Card/surface/stat-card (hairline border, hover gold edge + lift, never card-in-card), Inputs/selects/tabs/dialogs/sheets (token borders, instant :focus-visible 3:1), manuscript surfaces (`cm-manuscript/cm-m-section/cm-m-flash`) for reading/quiz.

Key screens:
1. Home `/`: ~7-word headline + 1 sentence + 1–2 actions above 1280×800 fold; live product crop (real subject hub/quiz, not fake UI); ≤80 words; no eyebrow, no gradient text, no A·B·C meta.
2. Study flow `/subjects → /study/:slug/:level → topic → /notes /lessons/:id/notes /topic-quiz /papers`: dense lists + detail, skeletons per region, empty (what goes here + action), error (what broke + what to do); locked rows stay listed with lock (never "not found"); tabular numerals.
3. Quiz/practice/flashcards: one finding per screen, gold progress hairline, transform/opacity motion only + reduced-motion fallback.
4. Dashboard/admin: top bar by default; no hero/marketing in app; tables before cards; destructive actions confirmed or undone; filters in URL.

Motion (fancy but safe — no React canary, no new deps):
- One orchestrated page entrance only: existing `.cm-page-in` (opacity + 6px translateY, 260ms) on route mount; hero children stagger via `transition-delay` on transform/opacity, never `transition:all`.
- Continuity: shared-element feel via cross-fade + slight scale on the hero product crop and gold rule reveal on hover; list→detail uses fade/slide keyed to navigation direction in CSS only.
- Feedback: button press scale(0.995), card lift translateY(-2px), sheen sweep on primary, progress-bar width ease — all transform/opacity.
- Guardrails: no width/height/top/left animation, `prefers-reduced-motion` already kills it, content visible with JS off, unsupported browsers get instant final state.
- Explicitly not doing: `react@canary` ViewTransition install (React 18 stable; canary risks breaking all 597 routes — refused).

Conflicts set aside: hallmark's "never eyebrow" vs existing `.eyebrow/.cm-eyebrow` utilities — kept as sentence-case small labels (not tracked caps) for app-screen density, per app-screen rules; Convio Design palette — not adopted (brand wins); Stitch/Web3/Apollo/Netlify/Sentry skills — not applicable.
