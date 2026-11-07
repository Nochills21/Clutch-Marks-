// URL rules for the Android app's Google sign-in.
//
// The app cannot use the browser's Google Identity Services button: Google
// refuses OAuth inside an embedded WebView, and the GIS iframe fails
// `origin_mismatch` because the WebView origin is not an authorised JavaScript
// origin. So the app uses the redirect handshake instead: GoTrue is asked for
// the provider URL, the system browser completes it, and GoTrue redirects to a
// custom scheme the app has registered —
//
//   study.clutchmarks.app://auth-callback?code=…
//
// This module only *parses* that URL, with no Supabase import, so the rules can
// be tested directly (nativeAuthUrl.test.ts). The scheme is the package name on
// purpose: it is already unique to this app and it is registered in the Android
// manifest's VIEW intent-filter and in Supabase's redirect allow-list.

export const NATIVE_AUTH_SCHEME = "study.clutchmarks.app";
export const NATIVE_AUTH_HOST = "auth-callback";
export const NATIVE_AUTH_REDIRECT = `${NATIVE_AUTH_SCHEME}://${NATIVE_AUTH_HOST}`;

export type NativeAuthRedirect =
  | { kind: "code"; code: string }
  | { kind: "error"; message: string }
  | { kind: "ignore" };

/**
 * Classifies a URL handed to the app by Android.
 *
 * "ignore" (rather than an error) for anything that is not our scheme: the app
 * must not turn an unrelated deep link into a sign-in attempt, and it must not
 * report a failure for a link it was never meant to handle.
 */
export function parseNativeAuthRedirect(raw: string | null | undefined): NativeAuthRedirect {
  if (!raw) return { kind: "ignore" };

  // Split by hand, never with `new URL`. Its parser cannot read this scheme:
  // measured in the APK's WebView (Chromium 113) via the devtools protocol,
  // `new URL("study.clutchmarks.app://auth-callback?code=x")` reports protocol
  // "study.clutchmarks.app:" and hostname "" — the `//host` part becomes path —
  // so a host check there rejects every real redirect. Node's parser returns
  // "auth-callback", which is why unit tests passed while the app failed on
  // device.
  const prefix = `${NATIVE_AUTH_SCHEME}://`;
  if (raw.slice(0, prefix.length).toLowerCase() !== prefix) {
    return { kind: "ignore" };
  }

  const rest = raw.slice(prefix.length);
  const hostEnd = rest.search(/[/?#]/);
  const host = (hostEnd === -1 ? rest : rest.slice(0, hostEnd)).toLowerCase();
  if (host !== NATIVE_AUTH_HOST) {
    return { kind: "ignore" };
  }

  const queryStart = raw.indexOf("?", prefix.length);
  const params = new URLSearchParams(queryStart === -1 ? "" : raw.slice(queryStart + 1).split("#")[0]);

  // An explicit refusal (the student cancelled, or Google blocked the client)
  // is shown as its own message instead of a generic failure.
  const problem = params.get("error_description") || params.get("error");
  if (problem) {
    return { kind: "error", message: problem.replace(/\+/g, " ") };
  }

  const code = params.get("code");
  if (!code) return { kind: "ignore" };

  return { kind: "code", code };
}
