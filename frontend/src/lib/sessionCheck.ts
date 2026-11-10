/**
 * When does an open tab notice its session is over?
 *
 * The session RPCs were driven only by `focus` and `visibilitychange`, which fire
 * when someone comes back to the tab — exactly what a tab left open and visible
 * never does. Such a tab kept a token the server no longer counted until the next
 * click, so the 14-day inactivity and 30-day absolute limits were enforced on
 * *interaction* rather than at the deadline.
 *
 * One minute is the compromise: the lock lands within a minute of the deadline,
 * and a check is one small read-only RPC, so a quiet tab costs a read a minute
 * instead of a stream of writes. The poll deliberately never claims — claiming
 * would move `last_seen_at` and let a tab that nobody is touching stay "active"
 * forever, which is the opposite of what inactivity means.
 */
export const SESSION_CHECK_SECONDS = 60;
export const SESSION_CHECK_MS = SESSION_CHECK_SECONDS * 1000;

/** What `claim_live_session` / `my_session_state` answer. */
export type SessionState = { ok?: boolean; live?: boolean; reason?: string } | null;

export type SessionLock = { lock: false } | { lock: true; notice: "expired" | "replaced" };

const EXPIRED_REASONS = new Set(["inactivity_timeout", "session_timebox"]);

/**
 * Why a session state means "stop this tab", or that it does not.
 *
 * Two RPCs answer this, with slightly different shapes: `claim_live_session`
 * reports `{ ok, reason }` while `my_session_state` reports `{ live, reason }`.
 * Both are handled here so the deadline path, the displaced path and the periodic
 * poll cannot drift apart.
 *
 * The 14-day and 30-day reasons are the policy's own and get the "expired"
 * notice. A displaced session, and any state that says `live: false` for a reason
 * this build has never heard of, sign out as "replaced" — a state the client does
 * not understand must not keep a tab signed in.
 */
export function sessionLockFor(state: SessionState): SessionLock {
  if (!state) return { lock: false };
  if (state.reason && EXPIRED_REASONS.has(state.reason)) return { lock: true, notice: "expired" };
  if (state.reason === "displaced") return { lock: true, notice: "replaced" };
  if (state.live === false) return { lock: true, notice: "replaced" };
  return { lock: false };
}
