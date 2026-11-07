// The nonce pair Google Identity Services needs to prove an ID token is fresh.
//
// Google is handed the SHA-256 of the nonce as hex, Supabase is handed the raw value, and
// GoTrue hashes what it receives before comparing — swapping the two is refused with
// "Nonces mismatch" (supabase/auth, internal/api/token_oidc.go). Kept apart from the
// sign-in module so it can be tested with no browser and no Supabase client.

/** base64url without padding — the shape Google accepts in `nonce`. */
export function base64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

/** 32 random bytes as base64url (43 characters), well inside Google's 2048 limit. */
export function randomNonce(byteLength = 32): string {
  const bytes = new Uint8Array(byteLength);
  crypto.getRandomValues(bytes);
  return base64Url(bytes);
}

/** Lower-case hex, which is what GoTrue compares against the token's `nonce` claim. */
export async function sha256Hex(text: string): Promise<string> {
  if (!globalThis.crypto?.subtle) {
    throw new Error("WebCrypto is unavailable, so a Google sign-in cannot be verified here");
  }
  const digest = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return Array.from(new Uint8Array(digest))
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
}

/** `hashed` goes to Google, `raw` goes to Supabase, and neither is reused. */
export async function noncePair(): Promise<{ raw: string; hashed: string }> {
  const raw = randomNonce();
  return { raw, hashed: await sha256Hex(raw) };
}
