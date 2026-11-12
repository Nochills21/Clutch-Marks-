import { afterEach, describe, expect, it, vi } from "vitest";
import {
  adjustDueCards,
  clearDueCards,
  getDueCardsSnapshot,
  publishDueCards,
  subscribeDueCards,
} from "./dueCards";

afterEach(() => clearDueCards());

describe("dueCards store", () => {
  it("publishes a count only for the matching user", () => {
    publishDueCards("user-a", 3);

    expect(getDueCardsSnapshot("user-a")?.count).toBe(3);
    expect(getDueCardsSnapshot("user-b")).toBeNull();
    expect(getDueCardsSnapshot(null)).toBeNull();
  });

  it("decrements the matching user and clamps at zero", () => {
    publishDueCards("user-a", 2);

    adjustDueCards("user-a", -1);
    expect(getDueCardsSnapshot("user-a")?.count).toBe(1);

    adjustDueCards("user-a", -5);
    expect(getDueCardsSnapshot("user-a")?.count).toBe(0);

    adjustDueCards("user-b", -1);
    expect(getDueCardsSnapshot("user-a")?.count).toBe(0);
  });

  it("notifies only when the snapshot changes", () => {
    const listener = vi.fn();
    const unsubscribe = subscribeDueCards(listener);

    publishDueCards("user-a", 3);
    publishDueCards("user-a", 3);
    expect(listener).toHaveBeenCalledTimes(1);

    publishDueCards("user-b", 4);
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    publishDueCards("user-b", 5);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("clears the snapshot on sign-out", () => {
    const listener = vi.fn();
    subscribeDueCards(listener);
    publishDueCards("user-a", 3);

    clearDueCards();

    expect(getDueCardsSnapshot("user-a")).toBeNull();
    expect(listener).toHaveBeenCalledTimes(2);
  });
});
