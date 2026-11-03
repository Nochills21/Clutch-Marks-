// Password policy shared by the signup form and the manage-accounts edge function.
// The auth server (GoTrue) enforces the global minimum length; complexity and
// breached-password checks are enforced here (and server-side in the edge
// function for admin-created/updated accounts) because the managed-config
// complexity field is unavailable on this plan.

import { fetchWithTimeout, TIMEOUT_HEADER } from "@/lib/net";

/** The breach check runs during signup, so it must never stall the form. */
const BREACH_CHECK_TIMEOUT_MS = 5_000;

export const PASSWORD_RULES_TEXT =
  "At least 10 characters, with an uppercase letter, a lowercase letter, a number, and a symbol";

const GROUPS: Array<[RegExp, string]> = [
  [/[a-z]/, "a lowercase letter"],
  [/[A-Z]/, "an uppercase letter"],
  [/[0-9]/, "a number"],
  [/[^A-Za-z0-9]/, "a symbol"],
];

/**
 * Validate a password for a given role. Returns null when valid, otherwise a
 * human-readable reason. Complexity is required for every account; admins must
 * additionally use at least 12 characters.
 *
 * `minLength` raises the floor rather than replacing it, and the console passes
 * the same floor the edge function enforces, so the form cannot promise less
 * than the server would.
 *
 * Ten, not six. Six was the GoTrue global minimum, and the complexity and
 * breach checks live only in the browser — anyone posting to `/auth/v1/signup`
 * directly skipped both and registered a six-character password. Length is the
 * one part of the policy the auth server enforces on its own, so it is the part
 * that has to carry the weight.
 */
export function validatePassword(
  password: string,
  role: "student" | "admin",
  minLength?: number,
): string | null {
  // Students need 10 characters plus character variety; admins must use at least
  // 12 on top of that.
  const min = Math.max(role === "admin" ? 12 : 10, minLength ?? 0);
  if (password.length < min) {
    return role === "admin"
      ? `Admin passwords must be at least ${min} characters.`
      : `Password must be at least ${min} characters.`;
  }
  const missing = GROUPS.filter(([re]) => !re.test(password)).map(([, label]) => label);
  if (missing.length > 0) {
    return `Password must contain ${missing.join(", ")}.`;
  }
  return null;
}

/**
 * Check the password against the HaveIBeenPwned corpus via the k-anonymity
 * range API: only the first 5 characters of the SHA-1 hash leave the device,
 * so the password itself is never transmitted. Returns true when the password
 * appears in known breaches. Fails open (returns false) if the service is
 * unreachable — availability beats a hard dependency on a third party.
 */
export async function isBreachedPassword(password: string): Promise<boolean> {
  try {
    const encoder = new TextEncoder();
    const data = encoder.encode(password);
    const digest = await crypto.subtle.digest("SHA-1", data);
    const hash = Array.from(new Uint8Array(digest))
      .map((b) => b.toString(16).padStart(2, "0"))
      .join("")
      .toUpperCase();
    const prefix = hash.slice(0, 5);
    const suffix = hash.slice(5);
    const res = await fetchWithTimeout(`https://api.pwnedpasswords.com/range/${prefix}`, {
      headers: {
        "Add-Padding": "true",
        [TIMEOUT_HEADER]: String(BREACH_CHECK_TIMEOUT_MS),
      },
    });
    if (!res.ok) return false;
    const body = await res.text();
    for (const line of body.split("\n")) {
      const [hashSuffix] = line.trim().split(":");
      if (hashSuffix === suffix) return true;
    }
    return false;
  } catch {
    return false;
  }
}
