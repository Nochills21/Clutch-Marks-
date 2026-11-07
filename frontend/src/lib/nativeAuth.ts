// Google sign-in inside the Android app.
//
// The browser path (Google Identity Services + signInWithIdToken, see
// googleIdentity.ts) cannot work in the APK: Google refuses OAuth in an
// embedded WebView and GIS answers `origin_mismatch` inside its own iframe. The
// app therefore uses the redirect handshake, which is the standard native shape:
//
//   1. The WebView asks GoTrue for the Google URL with skipBrowserRedirect, so
//      GoTrue stores the PKCE verifier in this origin's storage.
//   2. The URL is handed to the WebView as a navigation; the native
//      WebViewClient sees an off-origin URL and opens Chrome (Stripe and the
//      past papers travel the same way).
//   3. Google + GoTrue finish in Chrome, then redirect to
//      study.clutchmarks.app://auth-callback?code=…
//   4. Android hands that URL back to MainActivity, which evaluates
//      window.__clutchmarksAuthRedirect(url). The verifier from step 1 is still
//      in this origin's storage, so exchangeCodeForSession() succeeds here.
//
// No @capacitor/* import: this module is part of the web bundle, which must not
// depend on packages only installed under mobile/. The native hooks are plain
// globals that MainActivity sets.
import { NATIVE_AUTH_REDIRECT, parseNativeAuthRedirect } from "@/lib/nativeAuthUrl";

// The Supabase client is imported dynamically, never at module scope: main.tsx
// imports this file on every page load, and a static import would drag the
// ~173 kB Supabase chunk into the landing page's first paint (the reason
// client.ts is a lazy Proxy at all). Only a native sign-in press pays for it.
const client = () => import("@/integrations/supabase/client").then((m) => m.supabase);

/** Key used to carry a failure across the redirect back to /auth. */
export const NATIVE_AUTH_ERROR_KEY = "cm-native-auth-error";

declare global {
  interface Window {
    /** Injected by Capacitor's native runtime. */
    Capacitor?: { isNativePlatform?: () => boolean; getPlatform?: () => string };
    /** Set by MainActivity when the OAuth redirect comes back. */
    __clutchmarksAuthRedirect?: (url: string) => void;
    /** Holds a redirect URL delivered before React installed the hook. */
    __cmNativeAuthUrl?: string;
    /** Set by installNativeAuthBridge() when it is given a boot marker. */
    __cmNativeAuthBridgeBoot?: string;
  }
}

/** True only inside the Capacitor shell — the web build never takes these paths. */
export function isNativeApp(): boolean {
  return typeof window !== "undefined" && window.Capacitor?.isNativePlatform?.() === true;
}

/**
 * Starts the handshake and hands the provider URL to the system browser.
 * Resolves an error message on failure; on success the app leaves the WebView
 * (and comes back through the deep link).
 */
export async function startNativeGoogleSignIn(): Promise<string | null> {
  const supabase = await client();
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo: NATIVE_AUTH_REDIRECT,
      skipBrowserRedirect: true,
      // A shared school phone must not silently reuse whoever signed in last.
      queryParams: { prompt: "select_account" },
    },
  });

  if (error) return error.message;
  const url = data?.url;
  if (!url) return "Google sign-in is unavailable right now.";

  // MainActivity's WebViewClient routes this to Chrome; the WebView keeps the
  // PKCE verifier and stays on the login page behind it.
  window.location.assign(url);
  return null;
}

/**
 * Finishes the handshake from the deep link. On success the app is reloaded onto
 * the dashboard (a hard navigation is deliberate: it is the one path that works
 * identically whether the app was warm, cold, or resumed from the browser).
 */
export async function completeNativeGoogleSignIn(url: string): Promise<string | null> {
  const parsed = parseNativeAuthRedirect(url);
  if (parsed.kind === "ignore") return "That link is not a sign-in link.";
  if (parsed.kind === "error") return parsed.message;

  const supabase = await client();
  const { error } = await supabase.auth.exchangeCodeForSession(parsed.code);
  if (error) return error.message;

  window.location.replace("/dashboard");
  return null;
}

/**
 * Publishes the native hook. Called once from main.tsx so a cold start via the
 * deep link is handled too, not just a warm resume. Idempotent.
 *
 * `bootMarker` is compiled into the call site's bundle: a release build greps
 * for it to prove the APK installs this bridge (see
 * mobile/scripts/check-native-auth-boot.cjs). It has no other effect beyond
 * letting a running shell report which boot path it took.
 */
export function installNativeAuthBridge(bootMarker?: string): void {
  if (!isNativeApp()) return;
  if (bootMarker) window.__cmNativeAuthBridgeBoot = bootMarker;

  window.__clutchmarksAuthRedirect = (url: string) => {
    void completeNativeGoogleSignIn(url).then((message) => {
      if (!message) return;
      // /auth reads this and shows the reason; the redirect itself carries no
      // state we can trust, and a toast on a page nobody is looking at is lost.
      window.sessionStorage.setItem(NATIVE_AUTH_ERROR_KEY, message);
      window.location.replace("/auth");
    });
  };

  // MainActivity may have delivered the URL before React mounted.
  const pending = window.__cmNativeAuthUrl;
  if (pending) {
    window.__cmNativeAuthUrl = undefined;
    window.__clutchmarksAuthRedirect(pending);
  }
}
