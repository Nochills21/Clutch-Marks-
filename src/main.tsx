// Vite entrypoint: checks build configuration, mounts the React app, and wraps
// it in the top-level error boundary.
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { describeConfigProblems, isConfigured } from "@/lib/env";
import "./index.css";

/**
 * Shown instead of the app when required build variables are missing. Without
 * this the app mounted with an undefined Supabase URL and every request failed
 * with an unexplained error.
 */
function ConfigError({ message }: { message: string }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-background px-6">
      <div className="w-full max-w-lg space-y-4 text-center">
        <p className="text-xs font-semibold uppercase tracking-[0.18em] text-primary">
          Clutch Marks
        </p>
        <h1 className="text-2xl font-bold text-foreground">Configuration error</h1>
        <p className="text-sm text-muted-foreground">{message}</p>
      </div>
    </div>
  );
}

const container = document.getElementById("root")!;
const path = window.location.pathname.replace(/\/+$/, "") || "/";
// `/downloads` is the one route whose static body lives *inside* #root and is
// hydrated in place. Replacing it with a fresh React render would paint the
// same paragraph a second time and make that later paint the LCP; hydrating
// keeps the first paint as the final one.
const isHydratedDownloads =
  path === "/downloads" && container.getAttribute("data-prerender-body") === "downloads";

if (!isConfigured) {
  createRoot(container).render(<ConfigError message={describeConfigProblems()} />);
} else if (isHydratedDownloads) {
  void import("./downloadsHydrate").then(({ hydrateDownloads }) => hydrateDownloads(container));
} else {
  // No head-provider wrapper: SEOHead writes <title>/<meta>/<link>/JSON-LD
  // directly. react-helmet-async 3.0.0 emitted nothing here, and wrapping the
  // app in a provider that manages no tags only hid that.
  createRoot(container).render(
    <AppErrorBoundary>
      <App />
    </AppErrorBoundary>,
  );
}
