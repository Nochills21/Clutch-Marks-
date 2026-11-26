# Due-card count in the dock

## Goal

Signed-in desktop students see a **Due cards** figure in the bottom dock. The
flashcards screen remains the only place that reads due cards; the dock receives
the number through an in-memory store and never adds a query of its own.

## Decisions

- Source of truth is the existing `loadDueCounts()` pass on `/flashcards`: the
  user's `flashcard_progress` rows plus the cached card-to-set map.
- The count is subject-scoped, before the **Due for Review** tab or topic filter,
  so changing filters does not change the dock.
- Rating one due card decrements the store immediately; finishing a session
  republishes the exact count from `loadDueCounts()`.
- The store is keyed by user id, so account B cannot read account A's number.
- Before `/flashcards` has loaded in this app session the dock shows `—`. There
  is no startup query and no persistence across a full relaunch.
- No schema, RPC, API, SM-2 or entitlement changes.

## Tasks

### 1. Pure due-card store + test

New `frontend/src/lib/dueCards.ts`:

- `publishDueCards(userId, count)`: normalise to a non-negative integer, replace
  the snapshot, notify only on a real change.
- `adjustDueCards(userId, delta)`: only adjusts the matching user's snapshot and
  clamps at zero; a no-op before the first publish.
- `clearDueCards()`: drop the snapshot on sign-out/test cleanup.
- `getDueCardsSnapshot(userId)`: `null` when the user does not match.
- `subscribeDueCards(listener)`: return an unsubscribe function.

New `frontend/src/lib/dueCards.test.ts`:

- publishes for one user and hides it from another;
- decrements, clamps at zero, and ignores a different user;
- notifies subscribers for a changed count and not for an identical publish;
- clears back to `null`.

### 2. React subscription hook

New `frontend/src/hooks/useDueCards.ts` using `useSyncExternalStore`.

- Returns `number | null` for the given user.
- Server snapshot is `null`; it never fetches.

### 3. Flashcards publishes the count

`src/pages/Flashcards.tsx`:

- Track `dueCountsLoaded`; set it only after `loadDueCounts()` has a result.
- Extract the subject-scope rule from `scopedSets` into `subjectScopedSets`, then
  keep the current tab/topic filtering on top of it. This preserves the screen.
- Sum `dueCount` across `subjectScopedSets` in a memo; publish it in an effect
  when both the user and the loaded count are present.
- In `handleRate`, record whether the current card was due before writing. After
  a successful save or offline enqueue, call `adjustDueCards(user.id, -1)` for a
  due card. The existing end-of-session `loadDueCounts()` republishes exactly.
- Clear the store when there is no signed-in user.

### 4. Dock figure

`frontend/src/components/DesktopDock.tsx`:

- Read `useDueCards(user?.id ?? null)`.
- Add a `DockFigure` labelled **Due cards** after the streak figure.
- Show `—` when no snapshot exists; add a native title explaining it loads from
  Flashcards. No Supabase import and no due query in the dock.

### 5. Verification

- `vitest run frontend/src/lib/dueCards.test.ts`.
- `tsc --noEmit` with the app config.
- Focused source check: `DesktopDock.tsx` has no `supabase` or `flashcard_progress`
  reference; `/flashcards` still owns the only due-count query.
- Build the app, then a browser probe at `/flashcards` and `/dashboard`: count is
  absent before the first visit, appears after, decrements on rating, survives
  client-side navigation, and is hidden for a signed-out dock.

## Risks and guards

| Risk | Guard |
| --- | --- |
| A stale number survives a different sign-in | Snapshot carries `userId`; mismatch returns `null`; sign-out clears |
| Rating a card that was not due makes the count wrong | Only adjust when the current progress says it was due; exact republish at session end |
| A failed progress read leaves a fake zero | Publish only after `dueCountsLoaded`; errors keep the previous snapshot |
| The dock becomes a second reader of the estate | Store has no Supabase import; only `/flashcards` calls publish/adjust |
| A filter changes the headline count | Count is computed before the due/topic filter |
