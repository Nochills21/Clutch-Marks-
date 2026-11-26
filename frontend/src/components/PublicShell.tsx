// Login-free shell for the marketing/legal pages (/pricing, /privacy, /terms).
// AppLayout redirects signed-out visitors to /auth, so these routes need their
// own chrome to stay publicly reachable (and indexable).
//
// The header is auth-aware: /pricing sits outside AppLayout, so a signed-in
// student arriving via the sidebar's Upgrade link used to see a "Log in" /
// "Start revising" header with no trace of their account — it looked exactly
// like the click had signed them out.
import { Link, Outlet } from "react-router-dom";
import { ArrowRight, LayoutDashboard, LogOut } from "lucide-react";
import { BrandLockup } from "@/components/BrandMark";
import { PublicFooterLinks } from "@/components/PublicFooterLinks";
import { SiteCopyright } from "@/components/SiteCopyright";
import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/lib/auth";

export function PublicShell() {
  const { user, loading, signOut } = useAuth();

  return (
    <div className="min-h-screen bg-background">
      <header data-exam-chrome className="exam-public-header sticky top-0 z-50 border-b border-border/60 bg-background/75 backdrop-blur-xl">
        <div className="exam-public-header-inner container flex h-16 items-center justify-between gap-3 px-4">
          <Link to="/" className="exam-public-brand min-w-0 shrink-0">
            <BrandLockup size={36} subtitle="Study platform" />
          </Link>
          <div className="exam-public-actions flex items-center gap-1.5 shrink-0">
            <ThemeToggle />
            {loading ? null : user ? (
              <>
                <Button asChild variant="ghost" size="sm" className="text-muted-foreground hover:text-foreground">
                  <Link to="/dashboard" className="gap-1.5" aria-label="Dashboard">
                    <LayoutDashboard className="h-3.5 w-3.5" />
                    <span className="exam-public-account-label">Dashboard</span>
                  </Link>
                </Button>
                <Button variant="ghost" size="sm" onClick={signOut} aria-label="Sign out" className="gap-1.5 text-muted-foreground hover:text-foreground">
                  <LogOut className="h-3.5 w-3.5" />
                  <span className="exam-public-account-label">Sign out</span>
                </Button>
              </>
            ) : (
              <>
                {/* Same destination as "Start revising", and on a 360–412 px
                    header the two of them squeezed the wordmark to 12 px, where
                    the nowrap text overlapped the logo. Return from `sm` up. */}
                <Button asChild variant="ghost" size="sm" className="hidden text-muted-foreground hover:text-foreground sm:inline-flex">
                  <Link to="/auth">Log in</Link>
                </Button>
                <Button asChild size="sm" className="sheen gap-1.5">
                  <Link to="/auth" className="exam-public-start">
                    <span className="exam-public-start-long">Start revising</span>
                    <span className="exam-public-start-short">Start</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </Button>
              </>
            )}
          </div>
        </div>
      </header>
      <main className="container max-w-5xl px-4 py-10">
        <Outlet />
      </main>
      {/* The footer is the only route a signed-out visitor has to /support: the
          sidebar's Support link needs an account. */}
      <footer className="border-t border-border/60">
        <div className="container max-w-5xl space-y-3 px-4 py-5">
          <PublicFooterLinks />
          <SiteCopyright className="text-center text-xs text-muted-foreground" />
        </div>
      </footer>
    </div>
  );
}
