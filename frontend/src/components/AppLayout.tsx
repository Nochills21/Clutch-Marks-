// Shell: sidebar + topbar + routed content; device-aware layout.
import { useEffect } from "react";
import { Outlet, Navigate, useLocation } from "react-router-dom";
import { useAuth } from "@/lib/auth";
import { AppSidebar } from "@/components/AppSidebar";
import { SidebarProvider, SidebarTrigger } from "@/components/ui/sidebar";
import { ThemeToggle } from "@/components/ThemeToggle";
import { NotificationCenter } from "@/components/NotificationCenter";
import { ContentProtection } from "@/components/ContentProtection";
import { OfflineSync } from "@/components/OfflineSync";
import { SearchPalette } from "@/components/SearchPalette";
import { ChangelogDialog } from "@/components/ChangelogDialog";
import { SubjectFilterNotice } from "@/components/SubjectFilterNotice";
import { useDeviceType } from "@/hooks/useDevice";
import { isDesktopShell } from "@/lib/desktopShell";
import { isSignedOutOkPath } from "@/lib/authBootstrap";
import { PublicShell } from "@/components/PublicShell";

// Most routes in this shell need an account: progress, practice, the planner,
// settings, the dashboard, the past-paper archive. A signed-out deep link to one
// of those is sent to /auth with `next`, so signing in returns the visitor to the
// page they asked for instead of dropping them on the dashboard.
//
// The study pages are the exception (2026-11-25). Notes, quizzes, flashcards and
// the subject/topic pages render for a signed-out reader through the marketing
// shell, because the prerendered HTML a crawler reads is the same page a visitor
// must be able to see — a page only Googlebot could read is cloaking, and it was
// the reason Search Console showed those URLs ranking with no clicks. The rule
// lives in `authBootstrap.ts` (`isSignedOutOkPath`) so the redirect and the SEO
// classification cannot drift.

export function AppLayout() {
  const { user, loading } = useAuth();
  const device = useDeviceType();
  const { pathname, search, hash } = useLocation();
  // Carry the page they asked for through the sign-in form. Without this a
  // signed-out deep link ended on /dashboard and the visitor had to find the
  // page again; `postLoginPath` re-validates whatever comes back.
  const signInHref = `/auth?next=${encodeURIComponent(`${pathname}${search}`)}`;

  // A new route opens at its top. Without this, navigating from the bottom of a
  // long notes page landed halfway down the next page, which reads as a broken
  // link rather than a fast one. A URL carrying a hash keeps the browser's own
  // anchor behaviour, so deep links still jump to their section.
  useEffect(() => {
    if (hash) return;
    window.scrollTo({ top: 0, left: 0, behavior: "auto" });
  }, [pathname, hash]);


  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <div className="flex flex-col items-center gap-3">
          <div className="h-10 w-10 animate-spin rounded-full border-[3px] border-primary/30 border-t-primary" />
          <p className="text-sm text-muted-foreground">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    // A public study page keeps the marketing chrome: an anonymous reader gets
    // the site header (with Log in / Start revising), the page itself and the
    // footer, rather than a bare content column with no way back into the app.
    if (isSignedOutOkPath(pathname)) return <PublicShell />;
    return <Navigate to={signInHref} replace />;
  }

  // In the desktop window the chrome lives above the router (DesktopShell), so
  // this shell keeps only the guards and the page surface. Rendering the
  // sidebar and top bar here as well would put two navigations on screen.
  if (isDesktopShell()) {
    return (
      <>
        <ContentProtection />
        <OfflineSync />
        <ChangelogDialog />
        <main className="p-4 sm:p-5 md:p-7 lg:p-9">
          <div className="mx-auto w-full max-w-[1400px]">
            <SubjectFilterNotice />
            <div key={pathname} className="cm-page-in">
              <Outlet />
            </div>
          </div>
        </main>
      </>
    );
  }

  return (
    <SidebarProvider defaultOpen={device === "laptop"}>
      <ContentProtection />
      {/* Sends flashcard reviews and practice attempts made offline. Renders
          nothing; without it the outbox would only ever grow. */}
      <OfflineSync />
      {/* Once per version, for signed-in readers only; the component itself
          returns nothing when the notes are switched off or already seen. */}
      <ChangelogDialog />
      <div className="flex min-h-screen w-full bg-background">
        <AppSidebar />
        <div className="flex-1 flex flex-col min-w-0">
          <header data-exam-chrome className="sticky top-0 z-30 flex h-14 items-center gap-2 sm:gap-3 border-b border-border/60 bg-background/75 backdrop-blur-xl px-3 sm:px-4 lg:px-8">
            <SidebarTrigger className="h-11 w-11 md:h-9 md:w-9" />
            <div className="flex-1" />
            {/* One way into any topic from any page. The component owns its own
                ⌘K listener, so the palette exists even when this button is
                scrolled past. */}
            <SearchPalette />
            <ThemeToggle />
            <NotificationCenter />
          </header>
          {/* A max width on the routed content, not on `main`: past ~1400 px the
              page otherwise ran edge to edge, which sloplint 44d read as content
              starting 36 px from the edge of a 1920 px screen. */}
          <main className="flex-1 p-4 sm:p-5 md:p-7 lg:p-9">
            <div className="mx-auto w-full max-w-[1400px]">
            {/* Says what the subject picker is hiding, and undoes it. */}
            <SubjectFilterNotice />
            {/* Keyed on pathname so the enter animation replays per navigation;
                a query-string change alone keeps the page mounted. */}
            <div key={pathname} className="cm-page-in">
              <Outlet />
            </div>
            </div>
          </main>
        </div>
      </div>

    </SidebarProvider>
  );
}
