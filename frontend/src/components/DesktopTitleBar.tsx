// The window's own title bar.
//
// The window is frameless, so this bar is simultaneously the drag handle and the
// place the OS controls would have been. Every control is a real button with an
// accessible name: the icons are 14 px and carry no text.
//
// The bar shows the section the reader is in (from the route) rather than the
// document title: a desktop window already names the app, and "Notes" is the
// fact a student needs when several windows are open.
import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Maximize2, Minimize2, Minus, X } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SearchPalette } from "@/components/SearchPalette";
import { dragRegion, noDragRegion, type DesktopBridge } from "@/lib/desktopShell";
import { cn } from "@/lib/utils";

const SECTION_LABELS: Record<string, string> = {
  "": "Home",
  dashboard: "Dashboard",
  subjects: "Subjects",
  study: "Study",
  notes: "Notes",
  lessons: "Lessons",
  flashcards: "Flashcards",
  quizzes: "Quizzes",
  practice: "Practise",
  "past-papers": "Past papers",
  progress: "Progress",
  leaderboard: "Leaderboard",
  settings: "Settings",
  "ai-marker": "AI Marker",
  "study-planner": "Study planner",
  "exam-plan": "Exam plan",
  "command-words": "Command words",
  prices: "Plans",
  pricing: "Plans",
  auth: "Sign in",
  admin: "Admin",
  announcements: "Announcements",
  feedback: "Feedback",
  pseudocode: "Pseudocode",
  downloads: "Downloads",
  privacy: "Privacy",
  terms: "Terms",
  refunds: "Refunds",
  "data-rights": "Your data",
};

function sectionFor(pathname: string): string {
  const first = pathname.split("/").filter(Boolean)[0] ?? "";
  return SECTION_LABELS[first] ?? first.replace(/-/g, " ");
}

export function DesktopTitleBar({ bridge }: { bridge: DesktopBridge }) {
  const { pathname } = useLocation();
  const [maximized, setMaximized] = useState(false);

  useEffect(() => {
    let alive = true;
    void bridge.isMaximized().then((value) => {
      if (alive) setMaximized(value);
    });
    const off = bridge.onWindowState((value) => setMaximized(value));
    return () => {
      alive = false;
      off();
    };
  }, [bridge]);

  return (
    <header
      data-desktop-titlebar
      style={dragRegion}
      onDoubleClick={() => void bridge.maximize()}
      className="fixed inset-x-0 top-0 z-50 flex h-[var(--desk-titlebar-height)] items-center gap-3 border-b border-[hsl(var(--desk-bar-edge))] bg-[hsl(var(--desk-glass))] pl-3 backdrop-blur-xl"
    >
      <div className="flex min-w-0 items-center gap-2">
        <BrandMark size={20} />
        <span className="hidden text-[13px] font-semibold leading-none text-foreground sm:inline">
          Clutch Marks
        </span>
        <span aria-hidden="true" className="hidden text-muted-foreground/50 sm:inline">
          /
        </span>
        <span className="truncate text-[13px] leading-none text-muted-foreground">
          {sectionFor(pathname)}
        </span>
      </div>

      <div
        className="flex flex-1 justify-end"
        style={noDragRegion}
        onDoubleClick={(event) => event.stopPropagation()}
      >
        <SearchPalette />
      </div>

      <div
        className="flex h-full items-stretch"
        style={noDragRegion}
        onDoubleClick={(event) => event.stopPropagation()}
      >
        <WindowButton label="Minimise window" onClick={() => void bridge.minimize()}>
          <Minus className="h-3.5 w-3.5" />
        </WindowButton>
        <WindowButton
          label={maximized ? "Restore window" : "Maximise window"}
          onClick={() => void bridge.maximize()}
        >
          {maximized ? <Minimize2 className="h-3 w-3" /> : <Maximize2 className="h-3 w-3" />}
        </WindowButton>
        <WindowButton label="Close window" danger onClick={() => void bridge.close()}>
          <X className="h-3.5 w-3.5" />
        </WindowButton>
      </div>
    </header>
  );
}

function WindowButton({
  label,
  onClick,
  children,
  danger,
}: {
  label: string;
  onClick: () => void;
  children: React.ReactNode;
  danger?: boolean;
}) {
  return (
    <button
      type="button"
      data-desktop-window
      aria-label={label}
      title={label}
      onClick={onClick}
      className={cn(
        "grid h-full w-[46px] place-items-center text-muted-foreground transition-colors duration-150",
        "hover:bg-[hsl(var(--desk-raised))] hover:text-foreground",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary",
        danger && "hover:bg-destructive hover:text-destructive-foreground",
      )}
    >
      {children}
    </button>
  );
}
