# Android pass — handover

## 2026-11-13 production build

| Item | Value |
| --- | --- |
| Artifact | `mobile/artifacts/clutchmarks-1.5.0-release.apk` |
| Size | 21,079,181 bytes (20.1 MB) |
| SHA-256 | `6cae47b8b2a26802c209572ca1cc228968b616bb8ea6b26b35273f1a66b75d88` |
| Package | `study.clutchmarks.app` 1.5.0 (10500), minSdk 24, targetSdk 36 |
| Signature | APK Signature Scheme v2 verified, `CN=Clutch Marks` |
| Play bundle | `mobile/artifacts/clutchmarks-1.5.0-aab.aab` |
| AAB size / hash | 21,267,603 bytes · `3bdef37c63828d02ae0e05f4b15455d7739e3569fd3a93fdf5685d3952568471` |
| AAB signature | JAR verified, `CN=Clutch Marks`; 2,762 bundled HTML pages |

- Rebuilt from the current tree with `node mobile/scripts/build-apk.cjs release`;
  identity, assets, deep link and signature all pass. The AAB was built from the
  same tree with `node mobile/scripts/build-apk.cjs aab`.
- APK v3 is not present; v2 is the installed-Android signature (minSdk 24) and
  Play re-signs the AAB with the upload/app-signing key on upload.
- The 2,759 route documents (2,762 HTML files including the 404 and fallbacks) now share one local `/assets/index-*.css`
  instead of each embedding a 188 KiB copy. The APK dropped from 106.6 MB to
  20.1 MB without removing a page or weakening offline navigation.
- Sign-out, rejected refresh and displaced-session paths clear `content`, `decks`,
  `outbox` and `meta`; lesson and note bodies cache under the same
  paid/admin/teacher scope as the note reader.
- Manifest still has only `INTERNET`; `allowBackup=false`; FileProvider is not
exported. Cleartext HTTP is not enabled at target SDK 36.
- Installed and launched on local API 34 and API 36 emulators: home, subject
  index, Mathematics hub, back navigation, API 36 edge-to-edge layout at 320, 360
  and 411 CSS px, and a cold airplane-mode relaunch all render without fatal or
  renderer errors. Physical API 36 hardware was not available.
- The 320 px top bar uses the short `Start` label below 360 px; measured
  `scrollWidth === innerWidth` at 320 and the full `Start free` label remains at
  360/390/412.
- `bundletool validate` accepts the AAB; both artifacts scan clean for service
  secrets, legacy service-role markers, JWTs and private keys.
- **Not done:** Play upload and physical-phone Google consent. The signed AAB is
  ready locally, but uploading it needs the owner's Play account; the consent return
  needs the owner's Google account and a physical phone. Play Billing compliance for
  the in-app Stripe upgrade path is a product decision before a Play production
  release.

Full artifact and owner-action summary: `HANDOVER-PRODUCTION.md`.

Scope came from `BRIEF-ANDROID.md`, the build order from `PLAN-ANDROID.md`, the
phone values from `DESIGN-ANDROID.md`.

**Nothing was deployed and nothing was committed.** Every change is in the working
tree, on top of the existing Capacitor 8 shell.

## What changed

| File | Change |
|---|---|
| `src/index.css` | Phone media query (`max-width: 430px`): reading body 18 px / 1.72 for `.cm-notes`, `.cm-reader` and `.prose-elegant`, headings 20 px, tables stack to label/value when labelled, table head 13 px sentence case. `prose-elegant th` was 11 px tracked caps |
| `frontend/src/lib/stackTables.ts` | Copies each `thead` header onto its cells as `data-label`, which is what allows the stacked table. No-op on a headerless table |
| `frontend/src/lib/offline/db.ts` | App-owned IndexedDB (`clutchmarks.offline`), degrades to no-cache when unavailable |
| `frontend/src/lib/offline/cache.ts` | Read-through body cache: per-account, entitlement-scoped, 40 MB / 60-day eviction |
| `frontend/src/lib/offline/outbox.ts` | Offline review queue, one row per card, upsert on `user_id,flashcard_id` |
| `frontend/src/lib/offline/useOnline.ts` | Online state + pending count + `flushNow` |
| `frontend/src/lib/offline/deckMapCache.ts` | 7-day cache of the 7,481-row card → set map |
| `frontend/src/lib/contentBodies.ts` | Read-through caching for note/lesson bodies; a refusal is never cached |
| `frontend/src/components/OfflineStrip.tsx` | "Offline — N saved on this phone" |
| `frontend/src/components/OfflineSync.tsx` | Flushes the queue on mount and on reconnect |
| `frontend/src/components/AppLayout.tsx` | Mounts `OfflineSync` |
| `src/pages/NoteView.tsx` | Caches bodies under the real entitlement scope, stacks tables, offline strip |
| `src/pages/LessonNotes.tsx` | Stacks tables, offline strip |
| `src/pages/Flashcards.tsx` | Queues ratings offline, caches the deck map, 44 px rating buttons and export button |
| `SECURITY-REVIEW.md`, `TEST-REPORT.md`, `TEST-PLAN.md` | Round 7, the Android pass, and 7 mobile journeys |

## Verify it

```bash
BUN="$LOCALAPPDATA/Programs/@codebufffreebuff-desktop/resources/bun/bun.exe"
"$BUN" node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json
"$BUN" node_modules/vitest/vitest.mjs run
npm run build
node mobile/scripts/test-native-bridge.cjs
node .freebuff-tmp/mobile-probe.cjs http://localhost:4173   # needs `vite preview`
```

Expected: tsc 0 · 1,015 tests · 2,760 pages · 21/21 · body 18 px, table stacked,
390/390 with no overflow, muted contrast 7.64:1.

## To ship an APK

```bash
cd mobile
npm install
npm run apk:release      # -> mobile/artifacts/clutchmarks-<version>-release.apk
npm run aab:release      # -> mobile/artifacts/clutchmarks-<version>-aab.aab (Play upload)
```

The version comes from the root `package.json`, so bump it before a store upload.
**`mobile/keystore/` cannot be recreated** — a lost keystore means the Play listing
can never be updated. Back it up beside the database backups. The APK and AAB above
**were** rebuilt on 2026-11-13; install the APK over an older build or upload the AAB
to the store after the owner accepts the hashes.

## Not done, on purpose

- **Push notifications** — chosen, but they need a Firebase project
  (`google-services.json`), `@capacitor/push-notifications` and an FCM v1 sender
  behind a Supabase function. Nothing in the app asks for a permission it cannot
  honour. That is phase 2, not a half-built feature.
- **Practice attempts offline** — `practice_attempts` has no INSERT policy for
  users, so the browser cannot write it; the write belongs to the server RPC that
  also awards XP. The outbox is flashcard-only because of that.
- [x] **Lesson bodies cached** (2026-11-13) — `LessonNotes` now passes the real
  paid/admin/teacher scope to `fetchLessonBodies` and `fetchNoteBodies`; a refusal
  still writes nothing.
- [x] **Cache clears on sign-out** (2026-11-13) — `clearOfflineData()` clears
  `content`, `decks`, `outbox` and `meta` on explicit sign-out, a rejected refresh
  token and a displaced live session. Covered by `cacheClear.test.ts`.
- **Sign-in cold-start audit (M2)** — the deep-link parser and native bridge are
  tested (7 + 21), but the "reopen the app after two weeks and see why you were
  signed out" card was not built.
- **A real airplane-mode session on a phone** — the queue is unit-tested; nobody
  has watched a review arrive after reconnecting on hardware.

## One behaviour worth knowing

The offline cache stores **only what the server returned for that student**. A
locked note comes back as no row, and that refusal is never written, so the cache
cannot become a way around the paid gate. If you change the entitlement rules,
`dropScopesExcept` is the lever that evicts bodies a student no longer qualifies
for.
