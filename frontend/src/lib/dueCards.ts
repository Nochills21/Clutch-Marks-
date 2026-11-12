// The due-card count the flashcards screen hands to the desktop dock.
//
// `/flashcards` already reads the student's progress and the cached card→set
// map. The dock must not read either, so it subscribes to this in-memory
// snapshot instead. The snapshot is keyed by user so one account can never show
// another account's number, and it is deliberately not persisted: after a full
// relaunch the dock shows "—" until the flashcards screen loads.

export interface DueCardsSnapshot {
  userId: string;
  count: number;
}

let snapshot: DueCardsSnapshot | null = null;
const listeners = new Set<() => void>();

function emit(): void {
  for (const listener of listeners) listener();
}

function normalise(count: number): number {
  if (!Number.isFinite(count)) return 0;
  return Math.max(0, Math.floor(count));
}

export function publishDueCards(userId: string, count: number): void {
  const next = normalise(count);
  if (snapshot?.userId === userId && snapshot.count === next) return;
  snapshot = { userId, count: next };
  emit();
}

export function adjustDueCards(userId: string, delta: number): void {
  if (!snapshot || snapshot.userId !== userId) return;
  publishDueCards(userId, snapshot.count + delta);
}

export function clearDueCards(): void {
  if (!snapshot) return;
  snapshot = null;
  emit();
}

export function getDueCardsSnapshot(userId: string | null | undefined): DueCardsSnapshot | null {
  if (!userId || !snapshot || snapshot.userId !== userId) return null;
  return snapshot;
}

export function subscribeDueCards(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
