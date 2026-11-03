// Maintenance mode switch — the site is DOWN right now.
//
// The database is being moved to Cloudflare and DNS is being re-pointed, so the
// app is taken offline rather than serving half-broken pages against a database
// that is mid-migration. While MAINTENANCE_MODE is true, App renders ONLY the
// maintenance page: the router tree, AuthProvider (session restore), and every
// Supabase query are skipped entirely. Nothing else mounts, so no route "works".
//
// To bring the site back up: set MAINTENANCE_MODE to false and redeploy. That is
// the only switch; there is deliberately no query-string/URL bypass, because an
// escape hatch would let any visitor past the page the owner asked for.
//
// One exception exists for development only: on a loopback origin (the local dev
// server / `vite preview`, never the deployed site) `?maintenance=0` renders the
// real app, so the maintenance changes themselves can be verified without
// flipping the constant back and forth.

/** Master switch. `true` = site shows the maintenance page only. */
export const MAINTENANCE_MODE = true;

const BYPASS_PARAM = "maintenance";

function isLoopbackHost(hostname: string): boolean {
  return (
    hostname === "localhost" ||
    hostname === "127.0.0.1" ||
    hostname === "::1" ||
    hostname === "[::1]"
  );
}

/**
 * Whether the maintenance page should replace the whole application.
 * Fails safe: any unexpected error while reading `location` keeps the site down.
 */
export function isMaintenanceActive(): boolean {
  if (!MAINTENANCE_MODE) return false;
  if (typeof window === "undefined") return true;
  try {
    const { hostname, search } = window.location;
    if (!isLoopbackHost(hostname)) return true;
    // Loopback preview only: an explicit ?maintenance=0 shows the real app.
    return new URLSearchParams(search).get(BYPASS_PARAM) !== "0";
  } catch {
    return true;
  }
}
