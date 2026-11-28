/**
 * When the app is allowed to load the Supabase client at all.
 *
 * The client is 173 kB of vendor code, and `AuthProvider` used to import it
 * eagerly, so every visitor downloaded it — and then the provider immediately
 * called `getSession()` and subscribed to `onAuthStateChange` — before the
 * landing page could even paint. For `/` none of that can change what is
 * rendered: the landing page shows the same header and the same CTAs whether or
 * not anyone is signed in. So the rule is: load it when the page needs it, or
 * when a session is already stored.
 *
 * This module is deliberately dependency-free (no Supabase, no React) so the
 * rule can be unit-tested without a network, and so importing it costs nothing.
 */

/**
 * The only pages a signed-out visitor may render.
 *
 * Since 2026-11-16 the app itself requires an account: every study, note, quiz
 * and past-paper route lives under `AppLayout`, which now bounces a signed-out
 * visitor to /auth with a `next` back to where they were going. What stays open
 * is what a visitor needs in order to sign up, pay, install the apps or read the
 * legal text — no product surface.
 *
 * This list is the single source of truth for both rules: `AppLayout`'s redirect
 * and whether auth boots at all. Two copies drifting is how a page ends up
 * "public enough to serve, private enough to redirect".
 */
export const PUBLIC_STANDALONE_PATHS = ["/", "/pricing", "/privacy", "/terms", "/data-rights", "/refunds", "/downloads"];

/**
 * The study surfaces a signed-out visitor may read (2026-11-25).
 *
 * These pages were written to work without an account — `SubjectGate` shows an
 * anonymous reader the content plus a "sign in to personalise" prompt, and the
 * whole point of the prerendered bodies is that Googlebot reads the same page —
 * but `AppLayout` still bounced every non-marketing route to `/auth`. Measured
 * in a clean browser profile: `/study/chemistry/ol/organic-chemistry/quiz`
 * answered `302 → /auth?next=…`, so the content a crawler was given (18 KB of it)
 * was invisible to a visitor. That is cloaking, and it is why Search Console
 * showed those URLs ranking at position 1 with 0 clicks.
 *
 * What stays gated is everything account-scoped: anything personal — progress,
 * practice, the planner, settings, the dashboard. One note's reader
 * (`/notes/:id`) is gated too: it loads the note body, which is what a plan
 * buys, and a body nobody may read is not a page to index. The paper archive is
 * the opposite case since 2026-11-28: it is indexable, so it is public (see
 * `isPublicPaperPath`), with the account required for the actions rather than
 * the page.
 */
export const PUBLIC_STUDY_PATHS = ["/subjects", "/lessons", "/notes", "/quizzes", "/flashcards", "/pseudocode"];

/** Path prefixes that are public in full: the subject, level and topic pages. */
export const PUBLIC_STUDY_PREFIXES = ["/study/"];

/**
 * The paper archive, readable without an account (2026-11-28).
 *
 * Papers are free, and since they are now indexable they must also be readable
 * by the visitors Google sends: a page that a crawler reads and a human is
 * bounced away from is cloaking, and the build deliberately refuses to ship it.
 * So `/past-papers` and every paper page render for a signed-out reader; what
 * still needs an account is doing something with a paper — sitting it, having it
 * marked, keeping the attempt — because that writes rows against a user.
 */
export function isPublicPaperPath(pathname: string): boolean {
  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return normalised === "/past-papers" || normalised.startsWith("/past-papers/");
}

/** Pathname → one of the few marketing/legal pages, at any trailing slash. */
export function isMarketingPath(pathname: string): boolean {
  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return PUBLIC_STANDALONE_PATHS.includes(normalised);
}

/** Pathname → a study page a signed-out visitor may read. */
export function isPublicStudyPath(pathname: string): boolean {
  const normalised = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  return (
    PUBLIC_STUDY_PATHS.includes(normalised) ||
    PUBLIC_STUDY_PREFIXES.some((prefix) => normalised.startsWith(prefix))
  );
}

/**
 * Pathname → the page renders correctly for a signed-out visitor.
 *
 * The marketing/legal/downloads pages, plus the study pages that were built to
 * serve anonymous readers (2026-11-25). Account-scoped pages are still behind
 * `AppLayout`'s sign-in redirect.
 */
export function isSignedOutOkPath(pathname: string): boolean {
  return isMarketingPath(pathname) || isPublicStudyPath(pathname) || isPublicPaperPath(pathname);
}

function browserStorage(): Storage | null {
  try {
    // Safari in private mode has a localStorage whose *access* throws, not just
    // its writes, so this has to be wrapped rather than feature-detected.
    return typeof localStorage === "undefined" ? null : localStorage;
  } catch {
    return null;
  }
}

/**
 * Does the browser hold a Supabase session? The library stores its session as
 * `sb-<project-ref>-auth-token` (plus a `-code-verifier` while a PKCE sign-in is
 * in flight), in localStorage by default — the client is created with
 * `storage: localStorage`, so cookies are not in play here.
 *
 * Reading the key is not the same as trusting it: the provider still asks
 * GoTrue who the session belongs to. This only decides whether to ask at all.
 */
export function hasStoredSession(storage: Storage | null = browserStorage()): boolean {
  if (!storage) return false;
  try {
    for (let index = 0; index < storage.length; index += 1) {
      const key = storage.key(index);
      if (key && /^sb-.*-auth-token/i.test(key)) return true;
    }
  } catch {
    return false;
  }
  return false;
}

/**
 * Whether this page load should boot auth (fetch the client, restore the
 * session, subscribe to changes).
 *
 * A stored session always boots, even on the landing page: the subject picker
 * there reads the signed-in user, and someone who is signed in expects the app
 * to know it. What this avoids is the anonymous case on a marketing page, where
 * none of it can affect the render.
 */
export function shouldBootstrapAuth(pathname: string): boolean {
  if (hasStoredSession()) return true;
  return !isSignedOutOkPath(pathname);
}

