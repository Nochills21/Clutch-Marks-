// Route guard for /admin: admin role, a second factor, and a recent sign-in.
//
// The role check is the same as it always was. The AAL check is the client half of
// a database rule: every admin policy and admin RPC asks `public.is_admin()`, which
// is false without a verified factor. The freshness check is the second half of
// that same rule: admin authority also expires 24 hours after sign-in, even while
// the ordinary session remains valid. Redirecting a stale admin to /dashboard would
// hide the reason the console locked, so this gate explains it and offers a clean
// sign-in instead of a code challenge that could not unlock the database.
import { Suspense, lazy, useEffect, useState } from "react";
import { Navigate, Outlet, useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ShieldAlert } from "lucide-react";
import { useAuth } from "@/lib/auth";
import {
  ADMIN_REAUTH_HOURS,
  adminReauthDeadline,
  adminReauthRequired,
} from "@/lib/adminSession";

// The gate is lazy because it drags in the TOTP client (`@/lib/mfa` → the
// Supabase client) and a second-factor UI that only an admin at AAL1 ever sees.
// Imported eagerly it sat in the entry's module graph, so the landing page paid
// for it. Only renders below when the role and the missing factor are known.
const MfaGate = lazy(() =>
  import("@/components/TwoFactor").then((m) => ({ default: m.MfaGate })),
);

/** Re-check at the deadline and when the tab comes back from the background. */
function useAdminReauthRequired(lastSignInAt: string | null | undefined): boolean {
  // Keep the clock, not a derived boolean, so a newly loaded session cannot be
  // rendered as expired for one frame from the previous state.
  const [now, setNow] = useState(() => Date.now());

  useEffect(() => {
    const check = () => setNow(Date.now());
    const deadline = adminReauthDeadline(lastSignInAt);
    if (deadline === null || deadline <= Date.now()) return;

    const timer = window.setTimeout(check, deadline - Date.now() + 1000);
    window.addEventListener("focus", check);
    document.addEventListener("visibilitychange", check);
    return () => {
      window.clearTimeout(timer);
      window.removeEventListener("focus", check);
      document.removeEventListener("visibilitychange", check);
    };
  }, [lastSignInAt]);

  return adminReauthRequired(lastSignInAt, now);
}

function AdminReauthGate() {
  const { signOut } = useAuth();
  const navigate = useNavigate();
  const [busy, setBusy] = useState(false);

  return (
    <div className="mx-auto max-w-xl py-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldAlert className="h-4 w-4 text-primary" /> Admin session expired
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-muted-foreground">
            Admin sessions last {ADMIN_REAUTH_HOURS} hours. Sign in again with your password and
            authenticator code to continue.
          </p>
          <Button
            type="button"
            disabled={busy}
            onClick={async () => {
              setBusy(true);
              await signOut();
              navigate("/auth", { replace: true });
            }}
          >
            Sign in again
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}

export function AdminRoute() {
  const { role, aal, loading, roleResolved, session } = useAuth();
  const reauthRequired = useAdminReauthRequired(session?.user.last_sign_in_at);

  // `loading` covers the session; `roleResolved` covers the role lookup itself,
  // which starts a tick later. Without the second check a hard reload of
  // /admin/anything bounced to /dashboard before the admin row was read.
  if (loading || !roleResolved) return null;
  if (role !== "admin") return <Navigate to="/dashboard" replace />;
  if (reauthRequired) return <AdminReauthGate />;
  // `null` means the level could not be read; treat that as "not verified" rather
  // than as permission, so a failed call cannot open the console.
  if (aal !== "aal2") {
    return (
      <Suspense fallback={null}>
        <MfaGate />
      </Suspense>
    );
  }
  return (
    <div data-shell="admin" className="admin-shell">
      <Outlet />
    </div>
  );
}
