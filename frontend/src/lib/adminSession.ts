// Admin sessions are deliberately shorter than ordinary sessions.
//
// GoTrue enforces the global policy (14 days inactive, 30 days absolute), but its
// session settings are per project, not per role. Admin authority is therefore
// additionally bounded here and in `public.is_admin()`: a sign-in older than 24
// hours no longer opens the console or passes an admin database check, even if its
// refresh token is still valid. Reauthentication means a full sign-in again
// (password plus the TOTP code), not merely refreshing the existing session.

export const ADMIN_REAUTH_HOURS = 24;
export const ADMIN_REAUTH_MS = ADMIN_REAUTH_HOURS * 60 * 60 * 1000;

/** When this sign-in becomes too old for admin authority, or null if unknown. */
export function adminReauthDeadline(lastSignInAt: string | null | undefined): number | null {
  if (!lastSignInAt) return null;
  const startedAt = Date.parse(lastSignInAt);
  return Number.isFinite(startedAt) ? startedAt + ADMIN_REAUTH_MS : null;
}

/** Treat an unknown or malformed sign-in time as expired, never as fresh. */
export function adminReauthRequired(
  lastSignInAt: string | null | undefined,
  now = Date.now(),
): boolean {
  const deadline = adminReauthDeadline(lastSignInAt);
  return deadline === null || now >= deadline;
}
