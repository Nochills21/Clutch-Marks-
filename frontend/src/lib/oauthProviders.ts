// Google sign-in.
//
// The provider itself is configured in Supabase (Authentication → Providers →
// Google), which needs a Google Cloud OAuth client ID/secret. Rather than render
// a button that fails when that config is missing, we ask the auth server which
// external providers are actually enabled (GET /auth/v1/settings is public) and
// only offer Google when it is live.
//
// There are two ways to complete the handshake and the page prefers the first:
//
//   signInWithGoogleCredential  Google's own button (googleIdentity.ts) hands back an ID
//                               token, and the auth server accepts it at
//                               /auth/v1/token?grant_type=id_token. Google never redirects,
//                               so nothing is ever shown on the project's supabase.co host.
//   signInWithGoogle            The redirect flow. Still correct, still working, and used
//                               only when Identity Services cannot load (blocked script,
//                               missing JavaScript origin). It is the flow that makes the
//                               consent screen name <project>.supabase.co, which is the one
//                               thing students are asked to trust at that moment.
import { supabase } from "@/integrations/supabase/client";
import { SUPABASE_KEY_SAFE, SUPABASE_URL_SAFE } from "@/lib/env";

export type EnabledProviders = {
  google: boolean;
};

export const NO_PROVIDERS: EnabledProviders = { google: false };

/** Which social providers this deployment can actually use right now. */
export async function fetchEnabledProviders(): Promise<EnabledProviders> {
  try {
    const res = await fetch(`${SUPABASE_URL_SAFE}/auth/v1/settings`, {
      headers: { apikey: SUPABASE_KEY_SAFE },
    });
    if (!res.ok) return NO_PROVIDERS;
    const data = (await res.json()) as { external?: Record<string, boolean | undefined> };
    return { google: Boolean(data?.external?.google) };
  } catch {
    // Offline or blocked: fall back to the email/password form, which needs no
    // provider config and is always present.
    return NO_PROVIDERS;
  }
}

/**
 * Completes a Google Identity Services sign-in. The auth server verifies the token's
 * signature, audience and expiry — this function only carries it — and `nonce` must be the
 * *raw* value whose SHA-256 was the one given to Google (see googleNonce.ts).
 */
export async function signInWithGoogleCredential(credential: string, nonce: string) {
  const { error } = await supabase.auth.signInWithIdToken({
    provider: "google",
    token: credential,
    nonce,
  });
  return error;
}

/**
 * The redirect handshake, kept as the fallback path.
 * `prompt: select_account` so a shared school computer cannot silently reuse
 * whoever signed in last.
 */
export async function signInWithGoogle(returnPath = "/auth/callback") {
  const redirectTo = `${window.location.origin}${returnPath}`;
  const { error } = await supabase.auth.signInWithOAuth({
    provider: "google",
    options: {
      redirectTo,
      queryParams: { prompt: "select_account" },
    },
  });
  return error;
}
