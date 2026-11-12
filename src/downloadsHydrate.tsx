// Hydrates the prerendered `/downloads` body instead of replacing it. The route
// is loaded directly on its own URL, so it does not need the app shell or the
// router; Downloads uses a plain anchor for its one internal link.
import { hydrateRoot } from "react-dom/client";
import Downloads from "./pages/Downloads";
import { AppErrorBoundary } from "@/components/AppErrorBoundary";

export function hydrateDownloads(container: HTMLElement) {
  hydrateRoot(
    container,
    <AppErrorBoundary>
      <Downloads />
    </AppErrorBoundary>,
  );
}
