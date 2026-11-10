// The note that this browser profile's session was replaced by a newer sign-in,
// or ended by the session policy.
//
// `claim_live_session`/`my_session_state` deliberately revoke the older session
// when the account signs in somewhere else or reaches the 14-day/30-day limit, so
// every tab in this browser is signed out for a good reason. The flag lives in
// localStorage rather than sessionStorage: the tab that noticed it must explain
// it to the other open tabs in the same profile too. A `storage` listener wakes
// their mounted notices. The flag survives the redirect to /auth so the sign-in
// page can explain itself.
export const SESSION_REPLACED_KEY = "cm.session-replaced";
export type SessionNotice = "replaced" | "expired";

export interface NoticeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const listeners = new Set<() => void>();

function defaultStorage(): NoticeStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.localStorage;
  } catch {
    // Safari private mode and hardened browsers throw on access, not on write.
    return null;
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

// `storage` fires in the other tabs of this origin, not in the one that wrote
// the value, so the writing tab emits for itself in mark/clear below. This is
// what makes the notice appear in both tabs without a reload.
if (typeof window !== "undefined") {
  try {
    window.addEventListener("storage", (event) => {
      if (event.key === SESSION_REPLACED_KEY || event.key === null) emit();
    });
  } catch {
    // A refused listener costs the cross-tab copy, not the local notice.
  }
}

/** Why the last session ended, or null when there is no notice. Never throws. */
export function readSessionNotice(
  storage: NoticeStorage | null = defaultStorage(),
): SessionNotice | null {
  if (!storage) return null;
  try {
    const value = storage.getItem(SESSION_REPLACED_KEY);
    return value === "1" ? "replaced" : value === "expired" ? "expired" : null;
  } catch {
    return null;
  }
}

/** Whether the profile was signed out by a newer sign-in. Never throws. */
export function readSessionReplaced(storage: NoticeStorage | null = defaultStorage()): boolean {
  return readSessionNotice(storage) === "replaced";
}

/** Record the replaced session and wake every mounted notice. */
export function markSessionReplaced(storage: NoticeStorage | null = defaultStorage()): void {
  if (storage) {
    try {
      storage.setItem(SESSION_REPLACED_KEY, "1");
    } catch {
      // A refused write costs the note, not the sign-out.
    }
  }
  emit();
}

/** Record a policy expiry (14 days inactive or 30 days absolute). */
export function markSessionExpired(storage: NoticeStorage | null = defaultStorage()): void {
  if (storage) {
    try {
      storage.setItem(SESSION_REPLACED_KEY, "expired");
    } catch {
      // A refused write costs the note, not the sign-out.
    }
  }
  emit();
}

/** Dismiss the notice, or clear it once the student signs in again. */
export function clearSessionReplaced(storage: NoticeStorage | null = defaultStorage()): void {
  if (storage) {
    try {
      storage.removeItem(SESSION_REPLACED_KEY);
    } catch {
      // Already gone is the outcome we wanted.
    }
  }
  emit();
}

export function subscribeSessionReplaced(listener: () => void): () => void {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
}
