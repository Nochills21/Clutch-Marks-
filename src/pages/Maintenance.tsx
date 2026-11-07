// Site-wide maintenance page.
//
// Rendered INSTEAD of the application while MAINTENANCE_MODE is on (see
// src/lib/maintenance.tsx). Clutch Marks is down briefly while backend problems
// are fixed and the experience is improved, so every route answers with this
// page and nothing else in the app mounts: no session restore, no Supabase
// queries, no study content.
//
// Robot handling: this is a short, human-facing outage (under a couple of
// hours), not a decommissioning. The page is deliberately NOT noindex — the
// site is already indexed with 700+ real pages, and a temporary page that tells
// crawlers to drop those URLs would cost rankings long after the maintenance
// window closed.

import { useLocation } from "react-router-dom";
import { SEOHead } from "@/components/SEOHead";
import { SITE } from "@/lib/site";
import { supportMailto } from "@/lib/support";

const Maintenance = () => {
  const location = useLocation();

  // Show the address the visitor actually asked for, so a bookmark or a search
  // result does not look like it silently went somewhere else.
  const requestedPath = location.pathname;
  const showRequestedPath = requestedPath !== "/" && requestedPath !== "/maintenance";

  return (
    <>
      <SEOHead
        title="Under maintenance — Clutch Marks"
        description="Clutch Marks is down briefly while we fix backend problems and improve the experience. The site will be back in 1 to 2 hours."
        path={requestedPath}
      />
      <div className="flex min-h-screen items-center justify-center bg-muted">
        <div className="max-w-lg px-4 text-center">
          {/* Brand mark so the page still reads as Clutch Marks, not a generic error. */}
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
            <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M12 2L2 7l10 5 10-5-10-5zm0 9l2.5-1.25L12 8.5l-2.5 1.25L12 11zm0 2.5l-5-2.5-5 2.5" />
            </svg>
            Clutch Marks
          </div>

          <h1 className="mb-3 text-3xl font-bold tracking-tight">Under maintenance</h1>
          <p className="mb-4 text-lg text-muted-foreground">
            Clutch Marks is down briefly while we fix backend problems and improve the experience. The site will be back in 1 to 2 hours.
          </p>

          {showRequestedPath && (
            <p className="mb-5 text-sm text-muted-foreground">
              You were looking at <code className="break-all">{requestedPath}</code>. That page will be available again shortly.
            </p>
          )}

          {/* Keep a support route open: someone with a payment or login problem in
              the middle of the window needs a human, not a dead end. */}
          <div className="mt-8 flex flex-col items-center gap-3">
            <a
              href={requestedPath}
              className="inline-flex items-center gap-2 rounded-lg border border-input bg-background px-4 py-2 text-sm text-foreground hover:bg-secondary/50"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 12a9 9 0 1 1-2.64-6.36" />
                <path d="M21 3v6h-6" />
              </svg>
              Try this page again
            </a>
            <p className="text-sm text-muted-foreground">
              Questions? Email{" "}
              <a href={supportMailto("Clutch Marks — maintenance")} className="text-primary underline hover:text-primary/90">
                {SITE.supportEmail}
              </a>
            </p>
          </div>

          <p className="mt-10 text-xs text-muted-foreground">
            Nothing is lost — your account, progress and revision history are safe.
          </p>
        </div>
      </div>
    </>
  );
};

export default Maintenance;
