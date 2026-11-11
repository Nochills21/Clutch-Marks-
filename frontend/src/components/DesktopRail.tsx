// The rail: seven destinations, then every other page behind one button.
//
// The link lists are imported from AppSidebar rather than copied. That matters:
// a hard-coded rail would drift the moment a page is added or renamed, and the
// "All pages" panel would then be the only place the new page exists. One source
// means the rail, the panel and the web sidebar cannot disagree.
//
// Icons carry no text, so each target has an aria-label and a hover/focus label.
import { useEffect } from "react";
import { NavLink, useNavigate } from "react-router-dom";
import { LayoutGrid, Settings as SettingsIcon, type LucideIcon } from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { useAuth } from "@/lib/auth";
import { adminLinks, parentLinks, studentLinkGroups } from "@/components/AppSidebar";
import { cn } from "@/lib/utils";

type RailLink = { title: string; url: string; icon: LucideIcon };
type RailGroup = { title: string; links: RailLink[] };

/** The seven the rail keeps; the rest live in the panel. */
const PRIMARY_ROUTES = [
  "/dashboard",
  "/subjects",
  "/notes",
  "/flashcards",
  "/quizzes",
  "/past-papers",
  "/progress",
];

function groupsForRole(role: string | undefined): RailGroup[] {
  if (role === "admin") return [{ title: "Console", links: adminLinks }];
  if (role === "parent") return [{ title: "Family", links: parentLinks }];
  return studentLinkGroups as RailGroup[];
}

export function DesktopRail() {
  const { role } = useAuth();
  const navigate = useNavigate();
  const groups = groupsForRole(role);
  const flat = groups.flatMap((group) => group.links);
  const settings = flat.find((link) => link.url === "/settings");

  // The rail is the seven places a student goes; an admin's or parent's first
  // seven are their own pages, because none of the student routes apply to them.
  const primary =
    role === "admin" || role === "parent"
      ? flat.slice(0, 7)
      : PRIMARY_ROUTES.map((url) => flat.find((link) => link.url === url)).filter(
          (link): link is RailLink => !!link,
        );

  // Ctrl/Cmd + 1…7 selects a rail destination; Ctrl/Cmd + 0 opens All pages.
  // Handled here rather than per-item, so the shortcut list has one owner.
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if (!(event.ctrlKey || event.metaKey) || event.altKey || event.shiftKey) return;
      const match = /^([1-7])$/.exec(event.key);
      if (match) {
        const target = primary[Number(match[1]) - 1];
        if (target) {
          event.preventDefault();
          navigate(target.url);
        }
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [navigate, primary]);

  return (
    <nav
      data-desktop-rail
      aria-label="Main"
      className="fixed bottom-[var(--desk-dock-height)] left-0 top-[var(--desk-titlebar-height)] z-40 flex w-[var(--desk-rail-width)] flex-col items-center gap-1 border-r border-[hsl(var(--desk-bar-edge))] bg-[hsl(var(--desk-glass))] py-3 backdrop-blur-xl"
    >
      {primary.map((link) => (
        <RailTarget key={link.url} link={link} />
      ))}

      <div className="mt-auto flex flex-col items-center gap-1">
        <AllPages groups={groups} />
        {settings && <RailTarget link={settings} />}
      </div>
    </nav>
  );
}

function RailTarget({ link }: { link: RailLink }) {
  const Icon = link.icon;
  return (
    <NavLink
      to={link.url}
      end={link.url === "/dashboard"}
      aria-label={link.title}
      data-desktop-route={link.url}
      className={({ isActive }) =>
        cn(
          "group relative grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-colors duration-150",
          "hover:bg-[hsl(var(--desk-raised))] hover:text-foreground",
          "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
          isActive && "bg-primary/10 text-primary",
        )
      }
    >
      {({ isActive }) => (
        <>
          {isActive && (
            <span
              aria-hidden="true"
              className="absolute left-[-6px] top-1/2 h-5 w-[3px] -translate-y-1/2 rounded-full bg-primary"
            />
          )}
          <Icon className="h-[18px] w-[18px]" aria-hidden="true" />
          <span className="pointer-events-none absolute left-full z-50 ml-2 hidden whitespace-nowrap rounded-md border border-border bg-popover px-2 py-1 text-[12px] text-popover-foreground shadow-md group-hover:block group-focus-visible:block">
            {link.title}
          </span>
        </>
      )}
    </NavLink>
  );
}

function AllPages({ groups }: { groups: RailGroup[] }) {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="All pages"
          title="All pages (Ctrl 0)"
          className="grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-colors duration-150 hover:bg-[hsl(var(--desk-raised))] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          <LayoutGrid className="h-[18px] w-[18px]" aria-hidden="true" />
        </button>
      </PopoverTrigger>
      <PopoverContent side="right" align="end" sideOffset={12} className="w-72 p-2">
        <div className="max-h-[70vh] overflow-y-auto">
          {groups.map((group) => (
            <div key={group.title} className="py-1">
              <p className="px-2 py-1 text-[12px] font-medium text-muted-foreground">{group.title}</p>
              {/* Settings is pinned at the rail's foot; keeping it in the list
                  too would render the same destination twice. */}
              {group.links
                .filter((link) => link.url !== "/settings")
                .map((link) => (
                  <NavLink
                    key={link.url}
                    to={link.url}
                    data-desktop-route={link.url}
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary",
                        isActive && "bg-primary/10 font-medium text-primary",
                      )
                    }
                  >
                    <link.icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
                    <span className="truncate">{link.title}</span>
                  </NavLink>
                ))}
            </div>
          ))}
        </div>
      </PopoverContent>
    </Popover>
  );
}
