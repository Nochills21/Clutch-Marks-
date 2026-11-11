/**
 * One login submit at a time — and never a silent one.
 *
 * `handleLogin` used to carry a timestamp throttle: if a second submit arrived
 * within 1000 ms of the previous one it returned immediately, with no request and
 * no message. Measured in the browser: two clicks on Sign In produced exactly one
 * `POST /auth/v1/token?grant_type=password`. From the student's side the form had
 * simply stopped working — the most common shape of "login is broken" is a retry
 * after an error, which is precisely the submit that window swallowed.
 *
 * The auth server already rate-limits credentials (and `login_lookup_throttle`
 * covers username lookups), so the client's only job is to stop a double submit
 * from firing two requests. A latch does that without discarding a legitimate
 * retry: the next attempt is accepted as soon as the previous one settles.
 */
export interface LoginAttemptGate {
  /** True when this submit may proceed; false while another is unanswered. */
  enter(): boolean;
  /** The attempt settled — success, failure or throw. Always called. */
  exit(): void;
}

export function createLoginAttemptGate(): LoginAttemptGate {
  let inFlight = false;
  return {
    enter(): boolean {
      if (inFlight) return false;
      inFlight = true;
      return true;
    },
    exit(): void {
      inFlight = false;
    },
  };
}
