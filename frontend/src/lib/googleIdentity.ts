// Google sign-in, browser side.
//
// Why this and not `supabase.auth.signInWithOAuth`: that flow sends the browser to the
// project's own host. GoTrue builds Google's `redirect_uri` from its static external URL
// (`https://<ref>.supabase.co/auth/v1/callback`) — `internal/api/provider/google.go` reads
// `ext.RedirectURI`, and the request Host never participates — so the consent screen read
// "to continue to <ref>.supabase.co". A reverse proxy cannot change that: rewriting the 302
// only moves the mismatch to the token exchange, where Google requires the same
// `redirect_uri` it was given.
//
// Google Identity Services never redirects. The page loads accounts.google.com/gsi/client,
// Google renders its own button (an iframe, so the account chooser names this origin), and
// it hands back an ID token that the auth server accepts at
// `/auth/v1/token?grant_type=id_token`.
//
// Requires the site's origin in the OAuth client's "Authorized JavaScript origins". If that
// is missing, GIS refuses with `origin_mismatch`; `mountGoogleButton` then reports failure
// and the page falls back to the redirect flow, which still works.
import { noncePair } from "@/lib/googleNonce";

/**
 * Public by design — it is already in every OAuth URL Supabase builds for this project. It
 * must equal the client id configured on the Supabase Google provider;
 * `.freebuff/check-google-branding.cjs` compares the two, because a mismatch shows up only
 * when a student clicks the button.
 */
export const GOOGLE_CLIENT_ID = "702835516745-ves37vap8fo42mmt85q08jdd14cq0n13.apps.googleusercontent.com";

const SCRIPT_SRC = "https://accounts.google.com/gsi/client";
const SCRIPT_TIMEOUT_MS = 8_000;

interface CredentialResponse {
  credential?: string;
  select_by?: string;
}

interface GoogleIdentityServices {
  initialize(options: {
    client_id: string;
    callback: (response: CredentialResponse) => void;
    nonce?: string;
    use_fedcm_for_prompt?: boolean;
    auto_select?: boolean;
    cancel_on_tap_outside?: boolean;
  }): void;
  renderButton(parent: HTMLElement, options: Record<string, unknown>): void;
  disableAutoSelect(): void;
}

declare global {
  interface Window {
    google?: { accounts?: { id?: GoogleIdentityServices } };
  }
}

function gsi(): GoogleIdentityServices | null {
  return window.google?.accounts?.id ?? null;
}

/**
 * Loads the Identity Services script once, resolving null when it cannot be used (blocked
 * by an extension, offline, or refused by the CSP). Never rejects: a failed social button
 * must not take the email form down with it.
 */
export function loadGoogleIdentity(timeoutMs = SCRIPT_TIMEOUT_MS): Promise<GoogleIdentityServices | null> {
  const ready = gsi();
  if (ready) return Promise.resolve(ready);

  return new Promise((resolve) => {
    let settled = false;
    const finish = (value: GoogleIdentityServices | null) => {
      if (settled) return;
      settled = true;
      resolve(value);
    };

    const existing = document.querySelector<HTMLScriptElement>(`script[src="${SCRIPT_SRC}"]`);
    const script = existing ?? document.createElement("script");
    script.addEventListener("load", () => finish(gsi()));
    script.addEventListener("error", () => finish(null));
    if (!existing) {
      script.src = SCRIPT_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }
    // The load event can fire before the global is assigned, and a blocked request can hang
    // rather than error, so neither settlement is trusted on its own.
    window.setTimeout(() => finish(gsi()), timeoutMs);
  });
}

/**
 * Renders Google's button into `element` and reports the ID token through `credential`.
 * Resolves false when GIS is unusable, so the caller can show the redirect button instead of
 * an empty gap where a sign-in option should be.
 */
export async function mountGoogleButton(
  element: HTMLElement,
  handlers: { credential: (credential: string, nonce: string) => void },
): Promise<boolean> {
  const id = await loadGoogleIdentity();
  if (!id) return false;

  let pair: { raw: string; hashed: string };
  try {
    pair = await noncePair();
  } catch {
    // No WebCrypto: the auth server would reject an unverifiable token, so do not pretend.
    return false;
  }

  id.initialize({
    client_id: GOOGLE_CLIENT_ID,
    // Google gets the hash, Supabase gets the raw value — the reverse is "Nonces mismatch".
    nonce: pair.hashed,
    use_fedcm_for_prompt: true,
    callback: (response) => {
      if (response.credential) handlers.credential(response.credential, pair.raw);
    },
  });

  const width = Math.max(200, Math.min(400, Math.round(element.clientWidth || 360)));
  try {
    id.renderButton(element, {
      type: "standard",
      theme: "outline",
      size: "large",
      // GIS follows the browser locale otherwise, which rendered the button in
      // Arabic inside an English page. The surrounding UI is English, so pin it.
      locale: "en",
      text: "continue_with",
      shape: "rectangular",
      logo_alignment: "left",
      width,
    });
  } catch {
    return false;
  }
  return true;
}
