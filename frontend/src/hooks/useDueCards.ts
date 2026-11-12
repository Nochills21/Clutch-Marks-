import { useCallback, useSyncExternalStore } from "react";
import { getDueCardsSnapshot, subscribeDueCards } from "@/lib/dueCards";

/** The current user's published due-card total, or null until /flashcards loads it. */
export function useDueCards(userId: string | null): number | null {
  const subscribe = useCallback((listener: () => void) => subscribeDueCards(listener), []);
  const read = useCallback(() => getDueCardsSnapshot(userId), [userId]);
  return useSyncExternalStore(subscribe, read, () => null)?.count ?? null;
}
