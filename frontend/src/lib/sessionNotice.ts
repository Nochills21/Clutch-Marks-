// The one-tab note that this session was replaced by a newer sign-in.
//
// `claim_live_session` deliberately revokes the older session when the account
// signs in somewhere else, so this tab is signed out for a good reason. Without
// a note that reads like a glitch; the flag lives in sessionStorage because the
// event is per-tab, and it survives the redirect to /auth so the sign-in page
// can explain itself.
export const SESSION_REPLACED_KEY = "cm.session-replaced";

export interface NoticeStorage {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem(key: string): void;
}

const listeners = new Set<() => void>();

function defaultStorage(): NoticeStorage | null {
  try {
    if (typeof window === "undefined") return null;
    return window.sessionStorage;
  } catch {
    // Safari private mode and hardened browsers throw on access, not on write.
    return null;
  }
}

function emit(): void {
  for (const listener of listeners) listener();
}

/** Whether this tab was signed out by a newer sign-in. Never throws. */
export function readSessionReplaced(storage: NoticeStorage | null = defaultStorage()): boolean {
  if (!storage) return false;
  try {
    return storage.getItem(SESSION_REPLACED_KEY) === "1";
  } catch {
    return false;
  }
}

/** Record the replaced session and wake the mounted notice. */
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
