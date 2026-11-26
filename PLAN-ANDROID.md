# Plan — Clutch Marks Android improvement

Source of truth for scope: `BRIEF-ANDROID.md` (approved). This file is the build
order. Each task says how it is verified; a task is not done because the code
compiles, but because its check printed the expected thing.

Nothing here changes a route, a paid gate, or the database schema. The only new
runtime dependency is none — IndexedDB is used through the browser API.

## What the code does today (measured, not assumed)

- `src/pages/Flashcards.tsx` builds the due-badge counts by selecting **every row**
  of `flashcards` (`select id, set_id`) and **every row** of the student's
  `flashcard_progress`, then grouping in JS. The table holds **7,481 rows** today, so
  this is a full-estate download on a phone before a badge appears.
- `startStudy()` also pulls all of the student's progress rows (`select *`), not the
  deck's.
- `handleRate()` writes per card with a correct-by-construction SM-2 (`sm2()`), and
  already surfaces a failed save instead of silently advancing. Good — the offline
  outbox must preserve that property, not bypass it.
- `NoteView.tsx` calls `fetchNoteBodies()` (entitlement-checked; a locked note returns
  **no row**, never an error) and separately loads the whole level's note list for
  "next note". No cache exists: every open is a network round trip.
- `src/index.css` `.prose-elegant` is 17 px / 1.78 at `68ch`. On a phone the measure
  is the viewport, so 17 px is the only lever — fine. But `th` is **0.7 rem (11 px)**
  and `table` is 0.95 rem with 4+ columns, which overflows a 360 px screen.
- No service worker, no IndexedDB, no offline path anywhere in the repo.

## Milestones

Each milestone ends with a working app and its own verification. No half-built
layers left behind.

### M1 — Readability and the phone UI pass

- [ ] M1.1 Reading scale: body 17 px→18 px at ≤430 px, line-height 1.78→1.72,
      paragraph rhythm tightened. Verify: computed styles at 360 px (`page.evaluate`),
      no body text <16 px, screenshots of `/notes/:id` and a lesson.
- [ ] M1.2 Tables on phones: `.prose-elegant table` becomes stacked label/value rows
      below `sm`, so a 6-column table never scrolls sideways. Verify: 360 px
      screenshot + `scrollWidth <= clientWidth` on the prose container.
- [ ] M1.3 Header row 11 px→12 px and `letter-spacing` 0.14em→0.08em (uppercase 11 px
      is the smallest text a student must parse). Verify: computed style.
- [ ] M1.4 Tap targets ≥44 px on every phone-width control (card actions, rating
      buttons, note toolbar). Verify: scripted measure of interactive elements at
      360 px; any element under 44 px is listed by name.
- [ ] M1.5 Contrast: body text, muted labels and the gold-on-dark accent measured
      against WCAG 2.2 AA (4.5:1 body, 3:1 large). Verify: computed pairs printed with
      ratios; adjust the token, not the individual screen.
- [ ] M1.6 Safe areas and keyboard: sticky header and bottom action bars respect the
      native inset; the rating row is never covered by the keyboard. Verify: built app
      at 360×640 with the inset simulated.

### M2 — Sign-in that survives a cold start

- [ ] M2.1 Audit the session restore path: `persistSession` + what the app does while
      the token refreshes on first paint. Verify: cold start on a profile with an
      existing session lands on `/dashboard`, not `/auth`.
- [ ] M2.2 Sign-out with a reason: `my_session_state` answers (inactivity, absolute,
      admin-expiry) become a readable card, not a silent bounce to login. Verify:
      forced-expiry probe on a throwaway account → the card names the reason.
- [ ] M2.3 Deep-link return still finishes the PKCE exchange after process death
      (the `installNativeAuthBridge()` path). Verify: existing
      `frontend/src/lib/nativeAuthUrl.test.ts` (7) + `mobile/scripts/test-native-bridge.cjs`
      (21) still pass, and the boot marker greps in the built chunk.

### M3 — Flashcards that feel instant, and work with no signal

- [ ] M3.1 Stop re-downloading the estate on every visit: cache the
      `id → set_id` map in IndexedDB with a 7-day TTL, so badges render from the last
      copy and the 7,481-row select happens at most weekly. No new RPC and no schema
      change — 7,481 ids is ~300 KB raw, and the cached read is instant. Verify:
      network log shows the second visit issues no `flashcards?select=id,set_id`;
      measured cold bytes recorded before/after.
- [ ] M3.2 Deck cache: a studied set is stored in IndexedDB (`clutchmarks.cache.v1`)
      with its cards and the student's progress snapshot, so reopening it offline
      renders instantly. Verify: index check + offline reload of a cached deck.
- [ ] M3.3 Outbox for reviews: a rating made offline is queued with a stable
      idempotency key and the SM-2 result computed locally (same `sm2()`), shown as
      "N saved when back online"; flush on reconnect/focus. Verify: new unit tests for
      queue → flush → de-dup, plus an offline rating that lands after reconnect.
- [ ] M3.4 Honest offline UI: a quiet "Offline — your reviews are saved here" strip,
      never a spinner that never ends. Verify: airplane-mode screenshots.

### M4 — Notes and lessons that stay readable offline

- [ ] M4.1 Cache what was opened: `fetchNoteBodies` / lesson body results go into the
      same IndexedDB store, keyed by id + user + a schema version. Verify: offline open
      of a previously read note renders its body; an unread one says "not downloaded"
      rather than "not found".
- [ ] M4.2 Never cache a refused body: the cache writes only what the server returned
      for that user; a lock stays a lock. Verify: unit test that a missing body writes
      nothing, plus a free-plan account cannot open a paid note offline.
- [ ] M4.3 Invalidate on plan/scope change: when `hasPaid`/teacher scope changes,
      cached bodies for the lost scope are dropped. Verify: test that flips the flag
      and asserts the entries are gone.
- [ ] M4.4 Bounded storage: LRU eviction with a visible size/usage line, capped well
      under 50 MB. Verify: fill the cache past the cap in a test and assert the oldest
      entries are gone.

### M5 — Prove it

- [ ] M5.1 `tsc --noEmit -p tsconfig.app.json` → clean.
- [ ] M5.2 `vitest run` → 839 + the new cache/outbox tests, all green.
- [ ] M5.3 `node mobile/scripts/test-native-bridge.cjs` → 21/21; `verify-android.cjs`
      identity/assets/deeplink on a fresh debug APK.
- [ ] M5.4 `npm run build` → 897 pages; route-health sweep on the **built** app at
      mobile width (concurrency 4) → no error cards.
- [ ] M5.5 APK: `node mobile/scripts/build-apk.cjs debug` succeeds and the binary
      carries the new bundle (boot marker + a version bump in root `package.json`).

## Convio stage checkpoints

- [ ] **Stage 3 — Design**: arrive before any visual change. Call `next_stage`.
- [ ] **Stage 4 — Scaffold**: the shell already exists; this stage must document the
      project rather than re-create it. Call `next_stage`.
- [ ] **Stage 5 — Build screens**: M1–M4 above, in order. Call `next_stage`.
- [ ] **Stage 6 — Security review**: before shipping anything. The offline cache and
      outbox are new attack surface (stale bodies after a plan change, queued writes
      replayed), so this checkpoint is not a formality. Call `next_stage`.
- [ ] **Stage 7 — Test thoroughly**: M5, plus two-account isolation of the cache.
      Call `next_stage`.
- [ ] **Stage 8 — Ship**: launch checklist; no Play upload unless asked. Call
      `next_stage`.

## Risks and the answer to each

| Risk | Mitigation |
|---|---|
| Cache shows content after a plan lapses | Cache stores only server-returned bodies for that user; M4.3 drops them on scope change; M4.2 test |
| Queued rating lost or double-counted | `flashcard_progress` is `UNIQUE (user_id, flashcard_id)` and `practice_attempts` is `UNIQUE (user_id, question_id)` (measured), so a flush is an upsert and a replayed queue cannot double-count; M3.3 test proves it |
| Offline hides a real failure | Every state has words: offline, not downloaded, signed out — never a bare spinner |
| Bigger than it looks | M1 ships value on its own; each milestone leaves the app shippable |
