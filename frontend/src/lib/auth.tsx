// Auth context: Supabase session, role (admin/student/parent), approval state,
// and the admin-only student-preview mode. Every gated component consumes this.
import { createContext, useCallback, useContext, useEffect, useRef, useState, ReactNode } from "react";
import { useLocation } from "react-router-dom";
import { retrySupabase } from "@/lib/net";
import { shouldBootstrapAuth } from "@/lib/authBootstrap";
import { SESSION_CHECK_MS, sessionLockFor, type SessionState } from "@/lib/sessionCheck";
import { clearSessionReplaced, markSessionExpired, markSessionReplaced } from "@/lib/sessionNotice";
import { clearOfflineData } from "@/lib/offline/cache";
import type { AssuranceLevel } from "@/lib/mfa";
import type { User, Session } from "@supabase/supabase-js";
import { useSyncExternalStore } from "react";

type SupabaseClient = (typeof import("@/integrations/supabase/client"))["supabase"];

/**
 * The Supabase client, fetched only when something actually needs it.
 *
 * This used to be a static `import { supabase }`, which put
 * @supabase/supabase-js (173 kB) in the entry chunk of every page — including
 * the landing page, which never reads the session. A dynamic import is not just
 * a smaller entry: it means the browser never *requests* the client until auth
 * boots (see `authBootstrap.ts`) or a page runs its first query.
 *
 * Module-local singleton, so the client is still created once; concurrent
 * callers await the same promise.
 */
let clientPromise: Promise<SupabaseClient> | null = null;

function getSupabase(): Promise<SupabaseClient> {
  clientPromise ??= import("@/integrations/supabase/client").then((module) => module.supabase);
  return clientPromise;
}

type AppRole = "admin" | "student" | "parent" | "teacher";

interface AuthContextType {
  user: User | null;
  session: Session | null;
  role: AppRole | null;
  /**
   * What this session has proved: "aal2" only after a verified second factor.
   * The dashboard and student pages do not care; the admin console and every
   * admin write do — the database refuses them at AAL1 (public.is_admin).
   */
  aal: AssuranceLevel | null;
  /** Re-read the assurance level, e.g. after a TOTP code was accepted. */
  refreshAssurance: () => Promise<void>;
  /**
   * False while a signed-in user's role is still being looked up. Guards must wait
   * for it: `role === null` in that window means "not asked yet", and treating it
   * as "not an admin" sent a hard reload of an /admin URL to /dashboard.
   */
  roleResolved: boolean;
  loading: boolean;
  studentPreview: boolean;
  exitStudentPreview: () => void;
  signOut: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType>({
  user: null,
  session: null,
  role: null,
  aal: null,
  refreshAssurance: async () => {},
  roleResolved: false,
  loading: true,
  studentPreview: false,
  exitStudentPreview: () => {},
  signOut: async () => {},
});

export const useAuth = () => useContext(AuthContext);

// Student preview is admin-only; keep a module-level guard so it can never
// leak into non-admin sessions (e.g. after sign-out on the same tab).
let previewActive = false;
const previewListeners = new Set<() => void>();

function setPreviewActive(next: boolean) {
  if (previewActive === next) return;
  previewActive = next;
  previewListeners.forEach((l) => l());
}

function subscribePreview(listener: () => void) {
  previewListeners.add(listener);
  return () => {
    previewListeners.delete(listener);
  };
}

export function useStudentPreviewActive(): boolean {
  return useSyncExternalStore(subscribePreview, () => previewActive, () => false);
}

export function enterStudentPreview() {
  setPreviewActive(true);
}

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [session, setSession] = useState<Session | null>(null);
  const [role, setRole] = useState<AppRole | null>(null);
  const [aal, setAal] = useState<AssuranceLevel | null>(null);
  const [roleResolved, setRoleResolved] = useState(false);
  // Auth is deferred: this latches to true the first time the current page (or
  // a navigation) needs a session. Until then `sessionLoading` is false and the
  // provider reports a signed-out visitor without touching the network.
  const location = useLocation();
  const [booted, setBooted] = useState(() => shouldBootstrapAuth(location.pathname));
  const [sessionLoading, setSessionLoading] = useState(booted);
  // Resolved by the loader below; the restore effect waits for it.
  const [client, setClient] = useState<SupabaseClient | null>(null);
  const [roleLoading, setRoleLoading] = useState(false);

  // Both `getSession()` and `onAuthStateChange` report the same signed-in user
  // on boot, which used to fire three identical `user_roles` queries per page
  // load. Coalesce them onto one in-flight request per user.
  const roleRequest = useRef<{ userId: string; promise: Promise<void> } | null>(null);
  // Tracks a real signed-in account across auth events so the initial
  // signed-out event does not look like a sign-out worth clearing for.
  const signedInUser = useRef<string | null>(null);

  // AAL comes from the access token's own claim, so reading it is a local decode
  // rather than a round trip; it changes on sign-in and when a code is verified.
  const refreshAssurance = useCallback(async () => {
    // `mfa` reaches the client too, so it is loaded with it rather than ahead of it.
    const { readAssurance } = await import("@/lib/mfa");
    const { currentLevel } = await readAssurance();
    setAal(currentLevel);
  }, []);

  const fetchRole = useCallback((userId: string): Promise<void> => {
    if (roleRequest.current?.userId === userId) return roleRequest.current.promise;

    const promise = (async () => {
      setRoleLoading(true);
      setRoleResolved(false);
      try {
        // A transient blip must not silently demote an admin to a student.
        //
        // Read every row rather than one: `user_roles`' primary key is `id`, not
        // `user_id`, so an account granted admin by SQL still carries the student
        // row the signup trigger wrote. `maybeSingle()` answers that with 406 and
        // null data, which hid the console from exactly the account that owns it.
        // Admin wins, then parent, then teacher, then student. A teacher keeps
        // the student row the signup trigger wrote, so reading only one row
        // would report them as a student and drop their subject scope.
        const supabase = await getSupabase();
        const { data } = await retrySupabase(() =>
          supabase.from("user_roles").select("role").eq("user_id", userId),
        );
        const roles = (data ?? []).map((row) => row.role as AppRole);
        setRole(
          roles.includes("admin")
            ? "admin"
            : roles.includes("parent")
              ? "parent"
              : roles.includes("teacher")
                ? "teacher"
                : roles.includes("student")
                  ? "student"
                  : null,
        );
      } catch (error) {
        console.error("auth: could not load role", error);
        setRole(null);
        // Drop the cache so a later auth event can retry instead of inheriting
        // this failed lookup for the rest of the session.
        roleRequest.current = null;
      } finally {
        setRoleLoading(false);
        setRoleResolved(true);
      }
    })();

    roleRequest.current = { userId, promise };
    return promise;
  }, []);

  // Navigate somewhere that needs a session — a gated page, the sign-in form —
  // and this is the moment the client is worth downloading. Latched: walking
  // back to a public page afterwards must not tear the session down.
  useEffect(() => {
    if (booted || !shouldBootstrapAuth(location.pathname)) return;
    setSessionLoading(true);
    setBooted(true);
  }, [booted, location.pathname]);

  // The fetch itself. A failed chunk request must not leave the app behind a
  // spinner forever, so the failure path clears `sessionLoading` too.
  useEffect(() => {
    if (!booted) return;
    let active = true;
    getSupabase()
      .then((loaded) => {
        if (active) setClient(loaded);
      })
      .catch((error) => {
        console.error("auth: could not load the Supabase client", error);
        if (active) setSessionLoading(false);
      });
    return () => {
      active = false;
    };
  }, [booted]);

  useEffect(() => {
    if (!client) return;
    let active = true;

    const { data: { subscription } } = client.auth.onAuthStateChange(
      (_event, session) => {
        if (!active) return;
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          signedInUser.current = session.user.id;
          // A successful sign-in makes the "signed out on this tab" note obsolete.
          clearSessionReplaced();
          // Deferred: awaiting a query inside the auth callback can deadlock the
          // GoTrue client while it still holds its lock.
          //
          // Only raise the loading flag when this call will actually run a
          // query. `getSession()` normally resolves first and already looked the
          // role up, so `fetchRole` below returns the cached promise and clears
          // nothing — raising the flag here left `roleLoading` true forever and
          // pinned every AppLayout route behind the "Loading..." spinner. That
          // hang was race-dependent, so it only hit some loads.
          setTimeout(() => {
            if (!active) return;
            if (roleRequest.current?.userId !== session.user!.id) setRoleLoading(true);
            fetchRole(session.user!.id);
          }, 0);
          void refreshAssurance();
        } else {
          const hadSignedInUser = signedInUser.current !== null;
          signedInUser.current = null;
          roleRequest.current = null;
          setRole(null);
          setAal(null);
          setRoleLoading(false);
          // A shared phone must not keep the previous reader's cached bodies,
          // deck maps or queued reviews after the session ends.
          if (hadSignedInUser) void clearOfflineData();
        }
        setSessionLoading(false);
      }
    );

    // Retry the restore: without this, a single dropped packet made the app
    // treat a signed-in student as signed out. The promise ALWAYS settles, so
    // `sessionLoading` can no longer stay true and pin the whole app behind a
    // spinner forever.
    // `retrySupabase` retries a transient failure (which resolves with `error`)
    // and passes a definitive one through, so only a rejected token reaches the
    // branch below.
    retrySupabase(() => client.auth.getSession(), { attempts: 3 })
      .then(async ({ data, error }) => {
        if (!active) return;
        // A restore that could not get an answer is not a rejected token.
        // supabase-js has already dropped the stored session when the server
        // refused the refresh, and `onAuthStateChange` has reported whatever
        // session the browser still holds; signing out here on top of that
        // ended a live session mid-pass after one dropped request.
        if (error) {
          console.warn("auth: could not restore the session, keeping the stored one", error);
          return;
        }
        const session = data?.session ?? null;
        setSession(session);
        setUser(session?.user ?? null);
        if (session?.user) {
          signedInUser.current = session.user.id;
          clearSessionReplaced();
          fetchRole(session.user.id);
          void refreshAssurance();
        }
      })
      .catch((error) => {
        console.error("auth: could not restore session", error);
      })
      .finally(() => {
        if (active) setSessionLoading(false);
      });

    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, [client, fetchRole, refreshAssurance]);

  // One live session per account.
  //
  // Claiming makes this tab the account's live session and revokes the previous
  // one. The reverse direction is checked on focus: if the account's live session
  // has moved to another device, this tab signs out locally rather than
  // continuing with a token the server no longer counts. Everything here is
  // best-effort — a failed claim must not stop anyone using the app.
  useEffect(() => {
    if (!client || !session?.user) return;
    let active = true;

    // One decision point for every reason this tab must stop, so the deadline
    // path, the displaced path and the periodic poll cannot drift apart.
    const lock = async (state: SessionState, log: string) => {
      const decision = sessionLockFor(state);
      if (!decision.lock) return false;
      console.warn(log);
      if (decision.notice === "expired") markSessionExpired();
      else markSessionReplaced();
      // Local scope only: another device may own the server-side session now.
      await client.auth.signOut({ scope: "local" }).catch(() => {});
      await clearOfflineData().catch(() => {});
      // Stop this effect's own callers: a tick that lands between the sign-out
      // and the re-render would query as an anonymous visitor and could replace
      // the "expired" notice with a "replaced" one.
      active = false;
      return true;
    };

    const claim = async () => {
      // rpc() returns a thenable builder, not a Promise: it has no .catch().
      const { data, error } = await client.rpc("claim_live_session");
      if (!active || error) return;
      await lock(data as SessionState, "auth: this session cannot continue");
    };

    const check = async () => {
      if (document.visibilityState !== "visible") return;
      const { data, error } = await client.rpc("my_session_state");
      if (!active || error) return;
      if (await lock(data as SessionState, "auth: this session reached its time limit")) return;
      void claim();
    };

    // The periodic backstop. Focus and visibility events only fire when someone
    // returns to the tab, so a tab left open across the deadline never checked
    // again and kept a token the server no longer counted. This poll reads the
    // state and locks; it never claims, because claiming would move
    // `last_seen_at` and let an untouched tab stay active forever.
    const poll = async () => {
      if (document.visibilityState !== "visible") return;
      const { data, error } = await client.rpc("my_session_state");
      if (!active || error) return;
      await lock(
        data as SessionState,
        "auth: this session reached its limit while the tab stayed open",
      );
    };

    void claim();
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    const timer = window.setInterval(() => {
      void poll();
    }, SESSION_CHECK_MS);
    return () => {
      active = false;
      window.clearInterval(timer);
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [client, session?.user?.id, session?.access_token]);

  // Kill preview mode whenever the signed-in user changes or signs out.
  useEffect(() => {
    setPreviewActive(false);
  }, [user?.id]);

  const signOut = async () => {
    setPreviewActive(false);
    try {
      const supabase = await getSupabase();
      await supabase.auth.signOut();
    } catch (error) {
      // Still clear the local state: leaving someone signed in because a request
      // failed is the worse outcome, and GoTrue has already dropped the token.
      console.error("auth: sign-out request failed", error);
    } finally {
      signedInUser.current = null;
      setUser(null);
      setSession(null);
      setRole(null);
      setAal(null);
      await clearOfflineData().catch(() => {});
    }
  };

  const loading = sessionLoading || (!!user && roleLoading);
  const isAdmin = role === "admin";
  // Subscribe so the provider re-renders when the module-level flag flips.
  const previewOn = useSyncExternalStore(subscribePreview, () => previewActive, () => false);

  return (
    <AuthContext.Provider
      value={{
        user,
        session,
        // Student preview: an admin can browse exactly what a student sees.
        // RLS still runs as the admin behind the scenes — this is UI-only,
        // so nothing privileged is ever exposed.
        role: isAdmin && previewOn ? "student" : role,
        aal,
        refreshAssurance,
        roleResolved,
        studentPreview: isAdmin && previewOn,
        exitStudentPreview: () => setPreviewActive(false),
        loading,
        signOut,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}
