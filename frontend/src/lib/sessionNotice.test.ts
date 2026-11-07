import { describe, expect, it, vi } from "vitest";
import {
  SESSION_REPLACED_KEY,
  clearSessionReplaced,
  markSessionReplaced,
  readSessionReplaced,
  subscribeSessionReplaced,
  type NoticeStorage,
} from "./sessionNotice";

function fakeStorage(seed: Record<string, string> = {}): NoticeStorage & { data: Record<string, string> } {
  const data = { ...seed };
  return {
    data,
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
    removeItem: (key) => {
      delete data[key];
    },
  };
}

describe("session replaced notice", () => {
  it("pins the profile-wide key", () => {
    expect(SESSION_REPLACED_KEY).toBe("cm.session-replaced");
  });

  it("is absent by default", () => {
    expect(readSessionReplaced(fakeStorage())).toBe(false);
    expect(readSessionReplaced(null)).toBe(false);
  });

  it("marks and clears the flag", () => {
    const storage = fakeStorage();
    markSessionReplaced(storage);
    expect(storage.data[SESSION_REPLACED_KEY]).toBe("1");
    expect(readSessionReplaced(storage)).toBe(true);

    clearSessionReplaced(storage);
    expect(readSessionReplaced(storage)).toBe(false);
  });

  it("notifies a subscribed notice so it appears without a reload", () => {
    const storage = fakeStorage();
    const listener = vi.fn();
    const unsubscribe = subscribeSessionReplaced(listener);

    markSessionReplaced(storage);
    clearSessionReplaced(storage);
    expect(listener).toHaveBeenCalledTimes(2);

    unsubscribe();
    markSessionReplaced(storage);
    expect(listener).toHaveBeenCalledTimes(2);
  });

  it("survives storage that throws on every call", () => {
    const refusing: NoticeStorage = {
      getItem: () => {
        throw new Error("SecurityError");
      },
      setItem: () => {
        throw new Error("SecurityError");
      },
      removeItem: () => {
        throw new Error("SecurityError");
      },
    };
    expect(readSessionReplaced(refusing)).toBe(false);
    expect(() => markSessionReplaced(refusing)).not.toThrow();
    expect(() => clearSessionReplaced(refusing)).not.toThrow();
  });
});
