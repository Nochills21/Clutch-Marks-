// Desktop chrome around every route.
//
// This is a frame, not a page: it wraps the router so the title bar and rail are
// present on the marketing pages, the sign-in screen and the admin console too.
// Inside the authenticated shell, AppLayout drops its own sidebar and top bar so
// there is exactly one navigation model on screen.
//
// On the web, `DesktopFrame` renders its children and nothing else, so the
// bundle that ships to Vercel is unchanged in behaviour.
import { useEffect, type ReactNode } from "react";
import { DesktopTitleBar } from "@/components/DesktopTitleBar";
import { DesktopRail } from "@/components/DesktopRail";
import { DesktopDock } from "@/components/DesktopDock";
import {
  applyDesktopAttribute,
  ensureDesktopAccent,
  isDesktopShell,
  type DesktopBridge,
} from "@/lib/desktopShell";

export function DesktopFrame({ children }: { children: ReactNode }) {
  if (!isDesktopShell()) return <>{children}</>;
  return <DesktopChrome bridge={window.clutchDesktop!}>{children}</DesktopChrome>;
}

function DesktopChrome({ children, bridge }: { children: ReactNode; bridge: DesktopBridge }) {
  useEffect(() => {
    ensureDesktopAccent();
    return applyDesktopAttribute();
  }, []);

  return (
    <div data-desktop-shell className="flex h-screen w-full flex-col bg-background">
      <DesktopTitleBar bridge={bridge} />
      <DesktopRail />
      <div className="desk-scroll min-h-0 flex-1 pb-[var(--desk-dock-height)] pl-[var(--desk-rail-width)] pt-[var(--desk-titlebar-height)]">
        {children}
      </div>
      <DesktopDock />
    </div>
  );
}
