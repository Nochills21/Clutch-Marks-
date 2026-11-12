// Vite entrypoint: checks build configuration, mounts the React app, and wraps
// it in the top-level error boundary.
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";
import { describeConfigProblems, isConfigured } from "@/lib/env";
import { installNativeAuthBridge } from "@/lib/nativeAuth";
import * as nativeAuthBoot from "@/lib/nativeAuthBoot.json";
import "./index.css";
// The accent palettes must come after index.css: the built stylesheet flattens
// Tailwind's layers, so source order is what lets a chosen accent outrank the
// base mode and skin palettes. accent.test.ts pins this order.
import "./accents.css";
// Desktop chrome tokens. Imported last so the shell can read the accent values
// the palettes above just set; its layout rules key off html[data-shell].
import "./desktop.css";
// Exam Desk is the last appearance layer: it re-points the base, skin and accent
// tokens at the paper palette, then sharpens the shared primitives. It must come
// after accents.css or a chosen accent's gold would repaint the action colour.
import "./exam.css";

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
// hydrated in place. Replacing it with a fresh React render (as every other
// route does) would paint the same paragraph a second time and make that later,
// larger paint the LCP; hydrating keeps the first paint as the final one.
const isHydratedDownloads =
  path === "/downloads" && container.getAttribute("data-prerender-body") === "downloads";

// The other prerendered study and hub bodies are written *after* #root (React
// clears that element on mount, so they cannot live inside it). Removing them
// here — before the first render, rather than in an effect — keeps the app's DOM
// free of a second copy of the page without a flash of duplicated content or the
// layout shift an effect would cause. A crawler that runs no JavaScript never
// reaches this line and reads the copy as the page, which is the point of it.
if (!isHydratedDownloads) {
  for (const block of document.querySelectorAll("[data-prerender-body]")) block.remove();
}

// The Android shell returns from Google through study.clutchmarks.app://auth-callback.
// MainActivity calls window.__clutchmarksAuthRedirect (or leaves the URL on
// __cmNativeAuthUrl for a cold start); publishing that hook here, before React
// mounts, is what turns the deep link into an exchangeCodeForSession() call.
// No-op on the web. The marker lives in nativeAuthBoot.json, the same file
// mobile/scripts/check-native-auth-boot.cjs reads, so the call site and the
// build guard cannot drift; a bundle that loses this call cannot ship.
installNativeAuthBridge(nativeAuthBoot.marker);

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
