// The rule that decides whether a page load may fetch the Supabase client.
//
// It is worth its own suite because it is the whole "the landing page must not
// download 173 kB to show a headline" guarantee: the provider, the picker and
// the auth bootstrap all defer on this one answer, and a careless `true` here
// silently puts the client back on the critical path.
import { beforeEach, describe, expect, it } from "vitest";
import {
  hasStoredSession,
  isMarketingPath,
  isSignedOutOkPath,
  shouldBootstrapAuth,
} from "./authBootstrap";

// The shape @supabase/supabase-js writes: `sb-<project-ref>-auth-token`.
const SESSION_KEY = "sb-zzliiazovezhxbmfeqco-auth-token";

beforeEach(() => localStorage.clear());

describe("hasStoredSession", () => {
  it("is false on a clean browser", () => {
    expect(hasStoredSession()).toBe(false);
  });

  it("recognises the key the client actually writes", () => {
    localStorage.setItem(SESSION_KEY, JSON.stringify({ access_token: "x" }));
    expect(hasStoredSession()).toBe(true);
  });

  it("ignores unrelated storage, including the app's own keys", () => {
    localStorage.setItem("clutchmarks.formula-unlock", "a@b.com");
    localStorage.setItem("theme", "dark");
    expect(hasStoredSession()).toBe(false);
  });

  it("tolerates storage that is missing or throws", () => {
    // Safari in private mode throws on access, not just on write.
    expect(hasStoredSession(null)).toBe(false);
    const hostile = {
      get length(): number {
        throw new Error("SecurityError");
      },
      key: () => null,
    } as unknown as Storage;
    expect(hasStoredSession(hostile)).toBe(false);
  });
});

describe("public routes", () => {
  it("puts every study surface behind a sign-in", () => {
    // The app is a signed-in product since 2026-11-16. These used to render for
    // anonymous visitors so crawlers could read them; now AppLayout redirects
    // them to /auth with a `next` back to the page.
    for (const path of [
      "/subjects",
      "/lessons",
      "/notes",
      "/notes/8b1c",
      "/quizzes",
      "/past-papers",
      "/past-papers/8b1c",
      "/study/mathematics",
      "/study/chemistry/as/titration/notes",
      "/study/chemistry/as/titration/quiz",
      "/study/chemistry/as/titration/papers",
      "/pseudocode",
    ]) {
      expect(isSignedOutOkPath(path), path).toBe(false);
    }
  });

  it("does not treat account pages as public", () => {
    for (const path of ["/dashboard", "/practice", "/settings", "/admin/users", "/auth", "/mastery"]) {
      expect(isSignedOutOkPath(path), path).toBe(false);
    }
  });

  it("leaves only the sign-up, payment, download and legal pages open", () => {
    for (const path of ["/", "/pricing", "/privacy", "/terms", "/data-rights", "/refunds", "/downloads", "/pricing/"]) {
      expect(isSignedOutOkPath(path), path).toBe(true);
    }
  });

  it("does not widen the marketing list by prefix", () => {
    for (const path of ["/studying", "/noteworthy", "/past-papers-archive", "/pricing/extra", "/downloads/foo"]) {
      expect(isSignedOutOkPath(path), path).toBe(false);
      expect(isMarketingPath(path), path).toBe(false);
    }
  });
});

describe("shouldBootstrapAuth", () => {
  it("stays off for an anonymous visitor on the landing page", () => {
    // The whole point: `/` renders the same signed in or out.
    expect(shouldBootstrapAuth("/")).toBe(false);
    expect(shouldBootstrapAuth("/pricing")).toBe(false);
  });

  it("boots when the page needs to know who is signed in", () => {
    // Content routes are gated now, so the redirect has to know the answer
    // before it can decide to send the visitor to /auth.
    expect(shouldBootstrapAuth("/study/mathematics/ol")).toBe(true);
    expect(shouldBootstrapAuth("/subjects")).toBe(true);
    expect(shouldBootstrapAuth("/past-papers")).toBe(true);
    expect(shouldBootstrapAuth("/dashboard")).toBe(true);
    expect(shouldBootstrapAuth("/auth")).toBe(true);
    expect(shouldBootstrapAuth("/admin/content-integrity")).toBe(true);
  });

  it("boots for an unknown route rather than guessing", () => {
    // A 404 is not worth optimising, and the router may yet send it somewhere
    // that does need a session.
    expect(shouldBootstrapAuth("/no-such-page")).toBe(true);
  });

  it("boots on a public page when a session is already stored", () => {
    // The landing page's subject picker reads the signed-in student's picks, so
    // a returning student must still get their session there.
    localStorage.setItem(SESSION_KEY, JSON.stringify({ access_token: "x" }));
    expect(shouldBootstrapAuth("/")).toBe(true);
    expect(shouldBootstrapAuth("/notes")).toBe(true);
  });
});
