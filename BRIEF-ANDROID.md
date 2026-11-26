# Clutch Marks Android — improvement brief

Why this file is not `BRIEF.md`: the root `BRIEF.md` is the approved UI/UX overhaul
brief for the web app. Overwriting an approved artifact with a different project's
brief loses the record of what was agreed, so this pipeline gets its own file.

## What it is

An improvement pass over the **existing** Clutch Marks Android app — the Capacitor 8
shell in `mobile/` plus the Vite/React app it wraps — as experienced on a real phone.
Not a rebuild, not a rewrite, not a new app.

**For:** Cambridge IGCSE/AS/A2 and OxfordAQA students revising on a phone, usually in
short sessions (a bus ride, a queue), often on a weak connection.

**Success in v1:** signing in survives a cold start; long notes and lessons are
comfortable to read at arm's length; flashcards feel instant; and a student can keep
studying with no signal, with their reviews and attempts counted when the connection
comes back.

## Decisions taken

| Question | Answer |
|---|---|
| Framework | **Keep Capacitor 8** (see "set aside" below) |
| Backend | Supabase, unchanged — Postgres, Auth, Storage, RLS, live production data |
| Scope | UI + readability pass **and** offline studying |
| Design | **Keep the Clutch Marks brand** — dark luxe, gold signature, Fraunces + Inter |
| Must be flawless | sign in and stay signed in · read notes and lessons comfortably · drill flashcards |
| Offline content | **Cache what the student opens**, with a visible "available offline" marker |
| Offline writes | **Queue** flashcard reviews and practice attempts, sent on reconnect |
| Device features | None prompted this round, **except push notifications**, which are phase 2 and blocked (below) |

## Scope (v1)

**In:**

- **Readability on a phone.** Type scale and line length for long-form lesson/note
  bodies; comfortable tap targets; contrast checked against WCAG 2.2 AA on the app's
  own dark surfaces; no body text below 16 px effective.
- **UI pass inside the shell.** Calmer surfaces and fewer borders on small screens,
  correct safe-area behaviour with the native SystemBars inset, keyboard-never-covers
  the input, loading/empty/error states that don't shift layout, and no horizontal
  overflow from 360 px up.
- **Sign-in that holds.** Google sign-in through the deep-link return, and the session
  surviving process death and app updates — including what the inactivity/absolute
  session policy means for someone who opens the app after two weeks.
- **Flashcard loop.** Review interaction that responds immediately, works offline,
  and shows the queue size honestly.
- **Offline studying.** An app-owned cache layer (IndexedDB, not a service worker:
  the WebView origin is `https://clutchmarks.study` served from the APK, so an SW
  cannot be relied on) for notes, lesson bodies and flashcard decks the student has
  opened, plus an outbox for reviews/attempts with a visible pending count and a
  retry on reconnect/focus.
- **Verification.** The existing gates (`mobile/scripts/verify-android.cjs`,
  `test-native-bridge.cjs`, `build-apk.cjs`, tsc, vitest, route-health) still pass,
  plus new tests for the cache/outbox rules.

**Out:**

- Framework migration, new subjects/tiers, content reseeding, hosting move.
- Changing any paid gate: `hasPaid || isAdmin`, teacher scope, the one-free-note /
  one-free-lesson rule, AAL2 admin gates, `grade_quiz`/`check_practice_answer`
  throttles. The offline cache stores what the gate already allowed that student to
  read — it must never become a way to hold a locked body.
- Play Billing. The subscription still completes in Chrome (Stripe refuses WebViews).
- Camera, location, biometric lock.

## Push notifications — selected, but blocked

Both "no prompts this round" and "push notifications" were chosen. Push cannot be
half-built: it needs a Firebase project (`google-services.json`),
`@capacitor/push-notifications`, and a sender (FCM HTTP v1 with a service account)
behind a Supabase function. None of that exists, and none of those credentials belong
in this repo or in chat.

**Therefore:** v1 ships without notification code, and phase 2 is written up as a
separate, self-contained job that starts the moment an FCM project exists. Nothing in
v1 will ask for a permission it cannot honour.

## Design

The existing brand, tuned for a phone rather than a desktop window: the same tokens
and fonts, a larger body size, tighter vertical rhythm, fewer decorative borders, and
gold used for one primary action per screen rather than as an accent everywhere.
Light and dark both keep working; theme choice is respected, not overridden.

Accessibility floor: WCAG 2.2 AA, `prefers-reduced-motion` honoured, focus visible,
and every state readable without colour alone.

## Stack

React 18 + Vite 7 + TS 5.8 · Tailwind 3.4 with the existing tokens · shadcn/ui on
Radix · React Router 7 · Capacitor 8 (`@capacitor/app`, `core`, `keyboard`) ·
Supabase (Postgres/Auth/Storage/RLS) · Stripe Checkout + webhook · Vitest + tsc +
vite build + the mobile verify scripts. Nothing new is installed for v1 unless the
offline layer needs it; IndexedDB is used through the browser API.

## Constraints and risks

- **The live Supabase DB is production.** No schema change is expected; if one is
  needed it goes live → migration file → `supabase/base.sql` + smoke test.
- **The cache must not leak locked content.** It may only store bodies the server
  already returned for that student, and a cached body must be dropped if the plan
  or teacher scope behind it changes.
- **Queued attempts must not double-count.** The outbox needs an idempotency key per
  attempt and must reconcile, not blind-retry.
- **Session policy vs offline.** The 14-day inactivity / 30-day absolute rules and the
  admin 24-hour rule still win; the app must say why it signed out rather than
  dropping the student at the login screen.
- **Signing and releases.** The keystore in `mobile/keystore/` is irreplaceable; the
  version comes from the root `package.json`. No Play upload in this round.
- **Vercel/Supabase deploys are out of scope**; this work is local builds and local
  preview only unless asked.

## Assumptions (please check)

1. "Improve everything" means depth on the three core flows, not breadth across all 37
   screens — every screen gets the readability/UI pass, but offline only covers notes,
   lessons and flashcards.
2. No new paid services and no new secrets this round.
3. Offline is read-plus-queued-writes, not a full background sync engine.
4. The phone they judge this on is a mid-range Android on Android 13–16, 360–430 px
   wide, with the app installed from a sideloaded APK.
5. Testing happens in the built app (Vite preview + a rebuilt APK), not the dev
   server, because HMR hides the real cold-start behaviour.

## Set aside from the pipeline's defaults

- **Framework: Expo was recommended by the stage; Capacitor 8 was chosen.** The app
  already has a committed Android project, a signed release keystore, a native bridge
  for PDFs/back-button/deep links, target SDK 36 and 597 study routes shared with the
  web app. A rewrite would discard all of it for no student-visible gain.
- **Convio Design (dark/calm/minimal) was not adopted** — the brand is the product's
  identity and is already used across the web app.
