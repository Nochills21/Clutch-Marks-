// Same-origin transport for browser auth.
//
// The Supabase project host is the auth backend, but a student should never see
// it in the sign-in flow. Vercel rewrites `/api/supabase-auth/*` to the project
// host (see vercel.json), so the browser only ever talks to clutchmarks.study.
// This module is the client half: it rewrites auth requests from the Supabase
// client to that path and leaves every other request direct.
//
// The Supabase client keeps its real URL. That matters: supabase-js derives its
// localStorage key and refresh behaviour from the client URL, so replacing the
// URL itself would orphan existing sessions. Only the request target changes.
import { fetchWithTimeout } from "@/lib/net";
import { SUPABASE_URL_SAFE } from "@/lib/env";

export const AUTH_PROXY_PREFIX = "/api/supabase-auth";

function isNativeShell(): boolean {
  if (typeof window === "undefined") return false;
  const capacitor = (window as unknown as {
    Capacitor?: { isNativePlatform?: () => boolean };
  }).Capacitor;
  return capacitor?.isNativePlatform?.() === true;
}

/**
 * True only for the deployed web app. Local dev and the desktop shell have no
 * Vercel rewrite, and the native shell must keep its Supabase deep-link flow.
 */
export function shouldProxyAuthRequests(): boolean {
  if (!import.meta.env.PROD) return false;
  if (typeof window === "undefined") return false;
  if (isNativeShell()) return false;
  const { protocol, hostname } = window.location;
  if (protocol !== "https:" && protocol !== "http:") return false;
  return !["localhost", "127.0.0.1", "::1", "[::1]"].includes(hostname);
}

/**
 * Paths that belong to the sign-in flow. `profiles` is included only while the
 * visitor is on /auth: signup reads its final username back once a session
 * exists, and that read must not leak the project host either.
 */
export function isProxiedAuthPath(pathname: string, pagePath = ""): boolean {
  if (pathname.startsWith("/auth/v1/")) return true;
  if (pathname === "/functions/v1/login-with-username") return true;
  if (pathname === "/functions/v1/resolve-login-email") return true;
  return pagePath.startsWith("/auth") && pathname === "/rest/v1/profiles";
}

function hrefOf(input: RequestInfo | URL): string {
  if (typeof input === "string") return input;
  if (input instanceof URL) return input.toString();
  return input.url;
}

function rewriteAuthRequest(input: RequestInfo | URL): RequestInfo | URL {
  if (!shouldProxyAuthRequests()) return input;

  let url: URL;
  try {
    url = new URL(hrefOf(input));
  } catch {
    return input;
  }
  if (url.origin !== new URL(SUPABASE_URL_SAFE).origin) return input;
  if (!isProxiedAuthPath(url.pathname, window.location.pathname)) return input;

  const target = `${window.location.origin}${AUTH_PROXY_PREFIX}${url.pathname}${url.search}`;
  if (typeof Request !== "undefined" && input instanceof Request) {
    return new Request(target, input);
  }
  return target;
}

/** A Supabase URL for the auth endpoint, swapped to the proxy when deployed. */
export function authEndpoint(path: string): string {
  if (!shouldProxyAuthRequests()) return `${SUPABASE_URL_SAFE}${path}`;
  return `${window.location.origin}${AUTH_PROXY_PREFIX}${path}`;
}

/** The fetch handed to supabase-js: same timeout policy, auth on the proxy. */
export const authAwareFetch: typeof fetch = (input, init) =>
  fetchWithTimeout(rewriteAuthRequest(input), init);
