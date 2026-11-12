// The browser's Google sign-in must never send a student to the project's
// supabase.co OAuth callback, because GoTrue fixes that host and Google prints it
// on the consent screen. The branded route is Google Identity Services; if it
// cannot load, the page points at email instead of starting the redirect flow.
//
// These are source scans because the failure is a wiring decision, not a value a
// unit test can observe. The native app still uses the redirect handshake in
// nativeAuth.ts, so only the web page and its provider helper are asserted here.
import { readFileSync } from "node:fs";
import { describe, expect, it } from "vitest";

const auth = readFileSync("src/pages/Auth.tsx", "utf8");
const providers = readFileSync("frontend/src/lib/oauthProviders.ts", "utf8");
const client = readFileSync("frontend/src/integrations/supabase/client.ts", "utf8");
const proxy = readFileSync("frontend/src/lib/supabaseAuthProxy.ts", "utf8");
const viteConfig = readFileSync("vite.config.ts", "utf8");

describe("the web Google button stays on the branded path", () => {
  it("does not call the Supabase redirect flow from the auth page", () => {
    expect(auth).not.toContain("signInWithOAuth");
    expect(auth).not.toMatch(/signInWithGoogle\s*\(/);
    expect(auth).not.toContain("googleFallback");
  });

  it("does not export a web redirect helper", () => {
    expect(providers).not.toContain("signInWithOAuth");
    expect(providers).not.toMatch(/export async function signInWithGoogle\s*\(/);
  });

  it("tells the student to use email when Google Identity Services cannot load", () => {
    expect(auth).toContain("googleUnavailable");
    expect(auth).toContain("Google sign-in could not load");
  });

  it("does not advertise the Supabase host as a page preconnect", () => {
    expect(viteConfig).not.toContain("preconnectSupabase");
  });

  it("sends every sign-in auth request through the same-origin proxy", () => {
    expect(proxy).toContain("/api/supabase-auth");
    expect(proxy).toContain("/auth/v1/");
    expect(proxy).toContain("/functions/v1/login-with-username");
    expect(proxy).toContain("/rest/v1/profiles");
    expect(client).toContain("authAwareFetch");
    expect(providers).toContain("authEndpoint");
    expect(providers).not.toContain("fetch(`${SUPABASE_URL_SAFE}/auth/v1/settings`");
  });
});
