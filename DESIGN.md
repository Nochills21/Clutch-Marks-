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

## Refinement contract (2026-11-10)

This pass keeps the palette, type and page structure. It fixes the places where the existing system was applied inconsistently.

- **Labels.** `.eyebrow`, `.cm-m-eyebrow` and `.eyebrow-bar` are sentence case with a small letter-spacing, not tracked capitals. The home hero's brand line is the one place whose words are authored in capitals; the mark and text still share one baseline. App labels stay short (one to four words).
- **Controls.** Primary actions, form controls and tab triggers are 44 px on phones: buttons, inputs and selects use `h-11` on phones (including `size="sm"`), returning to `h-10` or `h-9` at `md`; tab triggers use `min-h-11` on phones and `min-h-0` at `md`. The top-bar trigger and search control are 44 px squares on phones, and sidebar rows use `min-h-11`. Touch targets are never a 32 px segmented row.
- **Cards and grids.** `Card` is `min-w-0`; any card used as a grid item also gets `w-full min-w-0` on the link/button wrapper. A card's intrinsic content may truncate inside the card, never widen the page.
- **Page headers.** Action groups stack under the title below `sm` and sit to the right at `sm` and above. A title and its action group must never share a row on a phone.
- **Dense filters.** A tab strip is for two or three states only. Topic filters (30+ sets) use a select; tabs remain for All Sets / Due for Review. Filter state stays one value, and when a topic is selected neither scope tab is painted active.
- **Pricing plans.** Each plan is a flex column; the trial note sits above the CTA and reserves its line height, so all four CTAs share one baseline across the grid. Primary plan actions use the same solid gold button as the rest of the app.
- **Google sign-in.** The GIS button is pinned to `locale: "en"` so browser locale cannot render it in another language inside the English form. The redirect fallback is not offered on web: its callback names the project's supabase.co host, so a failed GIS load points at the email form instead.
- **Hero.** From `lg` up the home hero is a full-height band (`min-h-[calc(100vh-4rem)]`, vertically centred) holding the promise on the left and a real screenshot of the Mathematics subject hub on the right. The stats band therefore starts below the fold, so the first screen carries one idea and one image instead of a band of numbers. The screenshot is generated by `.freebuff/ui-overflow-probe.cjs` (`PROBE_PRODUCT=1 PROBE_CROP_HEIGHT=470`) and lives at `public/hero/subject-hub.png` — regenerate it rather than hand-editing it.
- **Control edges versus hairlines.** `--border` stays a decorative hairline for surfaces, dividers and card outlines. `--input` is the token for a control's *boundary* and carries 3:1 against the surface behind the field (`40 12% 58%` light, `40 10% 38%` dark, and the equivalents in the studio and blue skins). A field that overrides its border with `border-border` puts the edge back under 1.5:1 — use `border-input`.
- **Content width.** The app shell centres its routed content in a `max-w-[1400px]` column. Below that, nothing changes; past it the page no longer runs edge to edge on a 1920 px screen.
- **Minimum type.** Functional text is 11 px or larger. The brand lockup subtitle and the search hint were 10–10.5 px and are now 11 px.

### Accepted deviations

- Section heads sit 12 px under their `.eyebrow` label and 100 px above the next block, so the "twice the space above a head as below" reflex cannot be met while the label system the owner approved stays. The label wins.
- `sloplint 58` (word count on one screen) still reports the catalog (`/subjects`, card labels) and the plan grid (`/pricing`, feature lists). Both are inventories rather than hero copy: the words are the page's content, not a paragraph to cut.
