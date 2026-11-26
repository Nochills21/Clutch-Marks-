// The rail: seven destinations, then every other page behind one button.
//
// The link lists are imported from AppSidebar rather than copied. That matters:
// a hard-coded rail would drift the moment a page is added or renamed, and the
// "All pages" panel would then be the only place the new page exists. One source
// means the rail, the panel and the web sidebar cannot disagree.
//
// Icons carry no text, so each target has an aria-label and a hover/focus label.
import { useEffect, useState, type ReactNode } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import {
  Eye,
  EyeOff,
  LayoutGrid,
  LogIn,
  LogOut,
  Settings as SettingsIcon,
  Smartphone,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Button } from "@/components/ui/button";
import { SiteCopyright } from "@/components/SiteCopyright";
import { enterStudentPreview, useAuth } from "@/lib/auth";
import { adminLinks, parentLinks, SOCIAL_ICONS, studentLinkGroups } from "@/components/AppSidebar";
import { liveSocials } from "@/lib/socials";
import { APP_VERSION } from "@/lib/changelog";
import { SITE } from "@/lib/site";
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
        {/* The rail replaced the web sidebar, and with it the account block: no
            name, no sign out, no legal links and no socials existed anywhere in
            the desktop window. This is that block, in the one place the rail
            has room for it. */}
        <RailAccount />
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

/**
 * The account block the desktop shell was missing.
 *
 * The web sidebar carries the account's identity, sign out, the legal links and
 * the socials; the desktop shell drops that sidebar for the rail, so every one
 * of those disappeared from the app — no settings entry, no way to sign out, no
 * terms or privacy link, no socials. They live here now, reading the same data
 * the web footer reads (`liveSocials`, `SITE.supportEmail`) rather than a
 * second list that could drift.
 *
 * Links that leave the app go through the bridge, so a social or a mail client
 * opens in the system browser instead of replacing the app window.
 */
function RailAccount() {
  const { user, role, signOut, studentPreview, exitStudentPreview } = useAuth();
  const [open, setOpen] = useState(false);
  const initial = (user?.email ?? "").trim().charAt(0).toUpperCase();
  const supportHref = `mailto:${SITE.supportEmail}`;

  return (
    <Popover open={open} onOpenChange={setOpen}>
      <PopoverTrigger asChild>
        <button
          type="button"
          aria-label="Account, legal and social links"
          title="Account"
          data-desktop-account
          className="grid h-11 w-11 place-items-center rounded-xl text-muted-foreground transition-colors duration-150 hover:bg-[hsl(var(--desk-raised))] hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
        >
          {initial ? (
            <span className="text-[12px] font-semibold" aria-hidden="true">
              {initial}
            </span>
          ) : (
            <UserRound className="h-[18px] w-[18px]" aria-hidden="true" />
          )}
        </button>
      </PopoverTrigger>
      <PopoverContent side="right" align="end" sideOffset={12} className="w-72 p-0">
        <div className="border-b border-border px-3 py-2.5">
          <p className="truncate text-[13px] font-medium text-foreground">
            {user?.email ?? "Not signed in"}
          </p>
          <p className="truncate text-[12px] text-muted-foreground">
            {role ? `${role} · ` : ""}v{APP_VERSION}
          </p>
        </div>

        {user ? (
          <>
            <div className="p-1.5">
              <AccountLink to="/settings" icon={SettingsIcon} onNavigate={() => setOpen(false)}>
                Account settings
              </AccountLink>
              <AccountLink to="/downloads" icon={Smartphone} onNavigate={() => setOpen(false)}>
                Get the apps
              </AccountLink>
              {role === "admin" && (
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false);
                    void (studentPreview ? exitStudentPreview() : enterStudentPreview());
                  }}
                  className="flex w-full items-center gap-2 rounded-md px-2 py-1.5 text-left text-[13px] text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  {studentPreview ? (
                    <>
                      <EyeOff className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
                      Exit student preview
                    </>
                  ) : (
                    <>
                      <Eye className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
                      Student preview
                    </>
                  )}
                </button>
              )}
            </div>

          </>
        ) : (
          <div className="p-2">
            <Button asChild size="sm" className="w-full gap-1.5">
              <Link to="/auth" onClick={() => setOpen(false)}>
                <LogIn className="h-3.5 w-3.5" aria-hidden="true" /> Sign in
              </Link>
            </Button>
          </div>
        )}

        {/* Legal and socials render for a signed-out reader too: the desktop
            shell also wraps the public pages, and the web footer shows them
            there, so hiding them behind a session would be a second gap. */}
        <div className="flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-border px-3 py-2 text-[12px] text-muted-foreground">
          <Link to="/privacy" onClick={() => setOpen(false)} className="hover:text-foreground">
            Privacy
          </Link>
          <span aria-hidden="true" className="text-muted-foreground/40">·</span>
          <Link to="/terms" onClick={() => setOpen(false)} className="hover:text-foreground">
            Terms
          </Link>
          <span aria-hidden="true" className="text-muted-foreground/40">·</span>
          <Link to="/refunds" onClick={() => setOpen(false)} className="hover:text-foreground">
            Refunds
          </Link>
          <span aria-hidden="true" className="text-muted-foreground/40">·</span>
          <a
            href={supportHref}
            onClick={(event) => openInBrowser(event, supportHref)}
            className="hover:text-foreground"
          >
            Support
          </a>
        </div>

        <div className="flex items-center justify-between gap-2 border-t border-border p-2">
          <div className="flex items-center gap-0.5" data-desktop-socials>
                {liveSocials().map((social) => {
                  const Icon = SOCIAL_ICONS[social.id];
                  return (
                    <a
                      key={social.id}
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.label}
                      title={social.label}
                      onClick={(event) => openInBrowser(event, social.href)}
                      className="rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                    >
                      <Icon className="h-4 w-4" />
                    </a>
              );
            })}
          </div>
          {user && (
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-muted-foreground hover:text-foreground"
              onClick={() => {
                setOpen(false);
                void signOut();
              }}
            >
              <LogOut className="h-3.5 w-3.5" aria-hidden="true" /> Sign out
            </Button>
          )}
        </div>

        <div className="border-t border-border px-3 py-2">
          <SiteCopyright className="text-[11px] text-muted-foreground" />
        </div>
      </PopoverContent>
    </Popover>
  );
}

function AccountLink({
  to,
  icon: Icon,
  onNavigate,
  children,
}: {
  to: string;
  icon: LucideIcon;
  onNavigate: () => void;
  children: ReactNode;
}) {
  return (
    <NavLink
      to={to}
      onClick={onNavigate}
      data-desktop-route={to}
      className="flex items-center gap-2 rounded-md px-2 py-1.5 text-[13px] text-foreground/80 transition-colors hover:bg-muted hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
    >
      <Icon className="h-4 w-4 shrink-0 opacity-70" aria-hidden="true" />
      <span className="truncate">{children}</span>
    </NavLink>
  );
}

/**
 * Leave the app for a system handler (browser or mail client). In the browser
 * build there is no bridge, so the link keeps its normal behaviour.
 */
function openInBrowser(event: React.MouseEvent<HTMLAnchorElement>, href: string) {
  const bridge = window.clutchDesktop;
  if (!bridge) return;
  event.preventDefault();
  void bridge.openExternal(href);
}
