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
  isPublicPaperPath,
  isPublicStudyPath,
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
  it("opens the study surfaces a crawler is given", () => {
    // 2026-11-25: the build hands Googlebot a full topic page, so a signed-out
    // reader has to reach the same page — a page only the crawler can read is
    // cloaking, and it was why those URLs ranked at position 1 with 0 clicks.
    for (const path of [
      "/subjects",
      "/lessons",
      "/notes",
      "/quizzes",
      "/flashcards",
      "/pseudocode",
      "/study/mathematics/ol",
      "/study/chemistry/as/titration/notes",
      "/study/chemistry/as/titration/quiz",
    ]) {
      expect(isSignedOutOkPath(path), path).toBe(true);
      expect(isPublicStudyPath(path), path).toBe(true);
    }
  });

  it("keeps the personal pages and the note reader behind a sign-in", () => {
    // The archive is public because it is indexable (2026-11-28); what stays
    // gated is anything account-scoped, and the note body a plan buys.
    for (const path of [
      "/notes/8b1c",
      "/dashboard",
      "/practice",
      "/progress",
      "/study-planner",
      "/settings",
      "/admin/users",
      "/auth",
      "/mastery",
    ]) {
      expect(isSignedOutOkPath(path), path).toBe(false);
    }
  });

  it("serves the indexable archive to anyone, and keeps the actions behind the sign-in", () => {
    // A page Google is asked to index must render for the visitor Google sends.
    for (const path of ["/past-papers", "/past-papers/8b1c", "/past-papers/", "/study/chemistry/as/titration/notes", "/study/mathematics/ol", "/subjects"]) {
      expect(isSignedOutOkPath(path), path).toBe(true);
    }
    for (const path of ["/past-papers", "/past-papers/8b1c"]) {
      expect(isPublicPaperPath(path), path).toBe(true);
    }
    // The prefix is not widened: only a real paper path matches.
    for (const path of ["/past-papers-archive", "/study/chemistry/as/titration/papers"]) {
      expect(isPublicPaperPath(path), path).toBe(false);
    }
  });

  it("leaves only the sign-up, payment, download and legal pages open", () => {
    for (const path of ["/", "/pricing", "/privacy", "/terms", "/data-rights", "/refunds", "/downloads", "/pricing/"]) {
      expect(isSignedOutOkPath(path), path).toBe(true);
    }
  });

  it("does not widen either list by prefix", () => {
    // "/studying" and "/noteworthy" are not study routes; the public prefixes are
    // the trailing-slash forms for exactly this reason.
    for (const path of ["/studying", "/noteworthy", "/past-papers-archive", "/pricing/extra", "/downloads/foo"]) {
      expect(isSignedOutOkPath(path), path).toBe(false);
      expect(isMarketingPath(path), path).toBe(false);
      expect(isPublicStudyPath(path), path).toBe(false);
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
    // A gated route has to know the answer before it can redirect, and a public
    // study page still wants the student's own view when they have one.
    // The archive now renders the same signed in or out — the account is what
    // the *actions* need — so it does not have to boot auth to paint.
    expect(shouldBootstrapAuth("/past-papers")).toBe(false);
    expect(shouldBootstrapAuth("/notes/8b1c")).toBe(true);
    expect(shouldBootstrapAuth("/dashboard")).toBe(true);
    expect(shouldBootstrapAuth("/auth")).toBe(true);
    expect(shouldBootstrapAuth("/admin/content-integrity")).toBe(true);
  });

  it("stays off for an anonymous reader on a public study page", () => {
    // The page renders without a session, so there is no reason to pull the
    // client down for someone who is not signing in (or signing up) yet.
    expect(shouldBootstrapAuth("/subjects")).toBe(false);
    expect(shouldBootstrapAuth("/study/mathematics/ol")).toBe(false);
    expect(shouldBootstrapAuth("/study/chemistry/as/titration/quiz")).toBe(false);
    expect(shouldBootstrapAuth("/quizzes")).toBe(false);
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
    expect(shouldBootstrapAuth("/study/mathematics/ol")).toBe(true);
  });
});
