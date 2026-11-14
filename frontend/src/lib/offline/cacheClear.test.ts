import { beforeEach, describe, expect, it, vi } from "vitest";

const { idbClear } = vi.hoisted(() => ({ idbClear: vi.fn() }));

vi.mock("@/lib/offline/db", () => ({
  indexedDbAvailable: () => true,
  idbClear,
  idbAll: vi.fn(),
  idbDelete: vi.fn(),
  idbGet: vi.fn(),
  idbPut: vi.fn(),
}));

import { clearOfflineData } from "@/lib/offline/cache";

describe("clearOfflineData", () => {
  beforeEach(() => idbClear.mockClear());

  it("clears cached bodies, deck maps, queued reviews and local metadata", async () => {
    await clearOfflineData();

    expect(idbClear.mock.calls.map(([store]) => store)).toEqual([
      "content",
      "decks",
      "outbox",
      "meta",
    ]);
  });
});
