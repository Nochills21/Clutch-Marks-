// Navigation: role-specific link sets (admin/student/parent) and the
// student-preview toggle for admins. Calendar is handled by the study planner.
import { BookOpen, LayoutDashboard, FileText, Brain, BarChart3,
  Megaphone, LogOut, Users, FileCheck,
  Layers, Library, BookMarked, Archive, Sparkles, Database,
  Target, Eye, EyeOff, History, CreditCard, MessageSquareHeart, Trophy, MailX,
  ShieldCheck, Wand2, ShieldAlert, ListChecks, ClipboardCheck, Gauge, PenLine, CalendarDays, LogIn, Scale, Terminal,
  Settings as SettingsIcon, Instagram, Smartphone, ArrowRight,
} from "lucide-react";
import { NavLink } from "@/components/NavLink";
import { useAuth, enterStudentPreview } from "@/lib/auth";
import {
  Sidebar, SidebarContent, SidebarGroup, SidebarGroupContent, SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton, SidebarMenuItem, SidebarFooter, SidebarHeader,
  useSidebar,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { Link, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { BrandLockup } from "@/components/BrandMark";
import { SiteCopyright } from "@/components/SiteCopyright";
import { useTeacherScope } from "@/hooks/useTeacherScope";
import { liveSocials } from "@/lib/socials";
import { APP_VERSION } from "@/lib/changelog";


// Exported for the desktop rail: one source of destinations means the rail, its
// All-pages panel and this sidebar cannot drift apart.
export const studentLinkGroups = [
  {
    title: "Get started",
    links: [
      { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
      { title: "Subjects", url: "/subjects", icon: Library },
    ],
  },
  {
    title: "Study & practise",
    links: [
      // One entry for everything written: notes hub (lessons are reached from it).
      { title: "Notes", url: "/notes", icon: FileText },
      { title: "Flashcards", url: "/flashcards", icon: Layers },
      { title: "Quizzes", url: "/quizzes", icon: Brain },
      { title: "Practise", url: "/practice", icon: Target },
      { title: "Past Papers", url: "/past-papers", icon: Archive },
      // The only page that runs code: pseudocode at the student's own level.
      { title: "Pseudocode lab", url: "/pseudocode", icon: Terminal },
      { title: "AI Marker", url: "/ai-marker", icon: Wand2 },
    ],
  },
  {
    title: "Progress",
    links: [
      // One page for the broad picture and the objective-level review loop.
      { title: "Progress", url: "/progress", icon: BarChart3 },
      { title: "Command words", url: "/command-words", icon: PenLine },
      { title: "Exam plan", url: "/exam-plan", icon: CalendarDays },
      { title: "Study Planner", url: "/study-planner", icon: Sparkles },
      { title: "Leaderboard", url: "/leaderboard", icon: Trophy },
    ],
  },
  {
    title: "Account",
    links: [
      // Identity first: the username is also the sign-in handle.
      { title: "Settings", url: "/settings", icon: SettingsIcon },
      { title: "Feedback", url: "/feedback", icon: MessageSquareHeart },
      { title: "Upgrade", url: "/pricing", icon: CreditCard },
    ],
  },
];

export const adminLinks = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  // Build and publish curriculum first, then review the student/account work.
  { title: "Subjects", url: "/admin/subjects", icon: Library },
  { title: "Manage Lessons", url: "/admin/lessons", icon: FileText },
  { title: "Study Materials", url: "/admin/materials", icon: FileText },
  { title: "Manage Quizzes", url: "/admin/quizzes", icon: Brain },
  { title: "Question Bank", url: "/admin/question-bank", icon: Database },
  { title: "Manage Flashcards", url: "/admin/flashcards", icon: Layers },
  { title: "Past Papers", url: "/admin/past-papers", icon: Archive },
  { title: "Announcements", url: "/admin/announcements", icon: Megaphone },
  { title: "Accounts", url: "/admin/accounts", icon: Users },
  { title: "Grade Book", url: "/admin/gradebook", icon: BookMarked },
  { title: "Submissions", url: "/admin/submissions", icon: FileCheck },
  { title: "Audit Log", url: "/admin/audit-log", icon: History },
  // Content health: damage that is invisible in the console (a replacement
  // character, a 1-based answer index, a material_type students never read)
  // surfaces here without waiting for an audit.
  { title: "Content Integrity", url: "/admin/content-integrity", icon: ShieldAlert },
  // Security signals: signups per hour, who is spending throttled budgets,
  // grading volume — the trail an attack leaves, read from the tables that
  // already record it.
  { title: "Security", url: "/admin/security", icon: ShieldCheck },
  // Coverage: the boards' own subtopic lists against our topics, so "the whole
  // specification is covered" is a number an admin can read, per spec.
  { title: "Syllabus Coverage", url: "/admin/syllabus-coverage", icon: ListChecks },
  // Publication lifecycle: nothing reaches students until it is approved and
  // published here.
  { title: "Content Review", url: "/admin/review", icon: ClipboardCheck },
  // AI marking quota: papers marked today and Gemini refusals, from the audit log.
  { title: "AI Quota", url: "/admin/ai-quota", icon: Gauge },
  // Phase 3.2: marks a student awarded themselves, for an admin to confirm or
  // remove. The award counts immediately; this is the review half.
  { title: "Mark Disputes", url: "/admin/mark-disputes", icon: Scale },
  { title: "Payments", url: "/admin/payments", icon: CreditCard },
  { title: "Feedback", url: "/admin/feedback", icon: MessageSquareHeart },
  { title: "Email Health", url: "/admin/suppressions", icon: MailX },
  // PDPL: the queue behind the notification admins get when a reader files a
  // request from /data-rights.
  { title: "Data Requests", url: "/admin/data-requests", icon: ShieldCheck },
];

// App version shown in small writing at the bottom of the sidebar.
// APP_VERSION comes from package.json through @/lib/changelog, the same value
// the release notes use.
// 1.2.0 — every archive paper is filed under a topic of its own level, so the
// past-paper archive's subject/topic/level pickers (and a topic page's "Past
// papers" link) return real papers instead of widening to the subject; plus the
// ⌘K search palette and the topic page's study links.
// 1.2.1 — the site copy, structured data and llms.txt name all six subjects
// (the archive now holds Biology, Chemistry and English rows too), and long
// equations, code and tables scroll inside the note instead of pushing a phone
// page sideways.
// 1.2.2 — every route to a person reads one support address; the signup email is
// a full onboarding letter (start-here steps, the feature map, the study loop)
// with a plain-text part; the review queue records every answered question, so a
// mistake anywhere can be revisited, and the "Practise mistakes" links open it.
// 1.3.0 — the Lovable exit: the app marks through Gemini, the purchase is
// confirmed in-app, and no badge or API key of the old builder remains.
// 1.4.0 — a fourth account type: a teacher owns one subject (role + grant, made
// only from the admin console), reads all of its levels in full, and gets the
// plan upgrade on every other subject.
// 1.5.0 — the note reader gains a five-minute cram view selected from the note
// itself, and every question card now carries its board, specification point,
// difficulty and syllabus, with a specification-only filter and a layered
// solution reveal on the topic quiz.
// Brand glyphs for the footer links. lucide ships neither mark, so the footer
// carries the real ones. A channel with no href is not rendered at all (see
// lib/socials.ts).
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}

function TikTokIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M12.525.02c1.31-.02 2.61-.01 3.91-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-1.44-.05-2.89-.35-4.2-.97-.57-.26-1.1-.59-1.62-.93-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.71-.02-.5-.03-1-.01-1.49.18-1.9 1.12-3.72 2.58-4.96 1.66-1.44 3.98-2.13 6.15-1.72.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37-.63.41-1.11 1.04-1.36 1.75-.21.51-.15 1.07-.14 1.61.24 1.64 1.82 3.02 3.5 2.87 1.12-.01 2.19-.66 2.77-1.61.19-.33.4-.67.41-1.06.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07z" />
    </svg>
  );
}

export const SOCIAL_ICONS = {
  instagram: Instagram,
  whatsapp: WhatsAppIcon,
  tiktok: TikTokIcon,
} as const;

export const parentLinks = [
  { title: "Dashboard", url: "/dashboard", icon: LayoutDashboard },
  { title: "Child Progress", url: "/progress", icon: BarChart3 },
  { title: "Settings", url: "/settings", icon: SettingsIcon },
  { title: "Feedback", url: "/feedback", icon: MessageSquareHeart },
];

export function AppSidebar() {
  const { role, user, signOut, studentPreview, exitStudentPreview } = useAuth();
  const { isMobile, setOpenMobile } = useSidebar();
  const { pathname } = useLocation();
  // "teacher" alone does not say what is open; the subject is the whole point of
  // the account, so it goes under the wordmark.
  const teacher = useTeacherScope();

  // On a phone the sidebar is a slide-over sheet, and it stayed open over the
  // page you had just navigated to — the nav felt broken because every tap left
  // the menu covering the result. It closes itself once the route changes.
  useEffect(() => {
    if (isMobile) setOpenMobile(false);
  }, [pathname, isMobile, setOpenMobile]);
  // While previewing, role is masked to "student" — use the real admin flag for the toggle.
  const isAdmin = studentPreview || role === "admin";
  const linkGroups = role === "admin"
    ? [{ title: "Console", links: adminLinks }]
    : role === "parent"
      ? [{ title: "Family", links: parentLinks }]
      : studentLinkGroups;

  return (
    <Sidebar className="border-r-0">
      <SidebarHeader className="px-5 pt-6 pb-4">
        <Link to={role === "admin" ? "/admin/subjects" : user ? "/dashboard" : "/"} className="block">
          {/* The public content pages render inside this shell for signed-out
              visitors too, and the subtitle used to read "loading" forever for
              them because it was `role ?? "loading"`. */}
          <BrandLockup
            subtitle={
              role === "teacher" && teacher.subjectName
                ? `teacher · ${teacher.subjectName}`
                : role ?? (user ? "student" : "visitor")
            }
          />
        </Link>
      </SidebarHeader>

      <div className="px-5">
        <hr className="rule-gold" />
      </div>

      {/* Phone only. The apps entry otherwise lives in the footer, which in the
          slide-over sheet is below the fold of a menu the reader had to open
          first — so it was reachable only by opening the hamburger and
          scrolling. This compact row sits above the nav, outside
          `SidebarContent`, so it cannot scroll away. Desktop keeps the footer
          card (the whole list fits there) via `md:hidden`. */}
      <div className="px-3 pt-3 md:hidden">
        <Link
          to="/downloads"
          className="group flex min-h-10 items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/[0.07] px-3 py-2 text-sidebar-foreground transition-colors hover:border-primary/60 hover:bg-primary/10"
        >
          <Smartphone className="h-4 w-4 shrink-0 text-primary" />
          <span className="min-w-0 flex-1 truncate text-[13px] font-semibold leading-tight">
            Get the apps
          </span>
          {/* Shorter than the footer's "Android APK · Windows": the sheet is
              288px wide and this line must not wrap at 10px. */}
          <span className="shrink-0 text-[10px] uppercase tracking-wide text-sidebar-foreground/50">
            APK · Windows
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sidebar-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
        </Link>
      </div>

      <SidebarContent className="px-3">
        {studentPreview && (
          <div className="mx-1 mt-3 flex items-center justify-between gap-2 rounded-xl border border-primary/40 bg-primary/10 px-3 py-2">
            <span className="flex items-center gap-1.5 text-[12px] md:text-[11px] font-semibold text-primary">
              <Eye className="h-3.5 w-3.5" /> Viewing as student
            </span>
            <button
              onClick={exitStudentPreview}
              className="text-[12px] md:text-[11px] font-medium text-primary/80 underline underline-offset-2 hover:text-primary"
            >
              Exit
            </button>
          </div>
        )}
        {linkGroups.map((group) => (
          <SidebarGroup key={group.title} className="pt-3">
            <SidebarGroupLabel className="eyebrow px-3 mb-2 text-sidebar-foreground/35">
              {group.title}
            </SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="space-y-0.5">
                {group.links.map((item) => (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton asChild>
                      <NavLink
                        to={item.url}
                        end={item.url === "/dashboard"}
                        className="group relative flex min-h-11 items-center gap-3 rounded-lg px-3 py-2.5 text-[13px] font-medium text-sidebar-foreground/65 transition-colors duration-200 hover:bg-sidebar-accent hover:text-sidebar-accent-foreground md:min-h-0"
                        activeClassName="bg-sidebar-accent text-sidebar-foreground font-semibold before:absolute before:left-0 before:top-1/2 before:h-4 before:w-[2px] before:-translate-y-1/2 before:rounded-full before:bg-primary"
                      >
                        <item.icon className="h-[17px] w-[17px] shrink-0 opacity-80 group-hover:opacity-100" />
                        <span>{item.title}</span>
                      </NavLink>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}

      </SidebarContent>


      {/* The base footer carries gap-2 and p-2; `space-y-2` used to stack on
          top of that gap, doubling every step to 16px. One gap, one padding,
          so the apps entry pays for itself in height. */}
      <SidebarFooter className="gap-1 px-3 pt-2 pb-3">
        {isAdmin && (
          studentPreview ? (
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2 border-primary/40 text-primary hover:bg-primary/10 hover:text-primary"
              onClick={exitStudentPreview}
            >
              <EyeOff className="h-4 w-4" /> Exit Student Preview
            </Button>
          ) : (
            <Button
              variant="outline"
              size="sm"
              className="w-full gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground"
              onClick={enterStudentPreview}
            >
              <Eye className="h-4 w-4" /> Student Preview
            </Button>
          )
        )}
        <Separator className="bg-sidebar-border/50" />
        {/* The sidebar is on every signed-in page, so this is where "we have
            apps" is unmissable — the public /downloads page alone was only
            found by readers who already knew it existed. */}
        <Link
          to="/downloads"
          className="group flex items-center gap-2.5 rounded-lg border border-primary/30 bg-primary/[0.07] px-2.5 py-1.5 text-sidebar-foreground transition-colors hover:border-primary/60 hover:bg-primary/10"
        >
          <Smartphone className="h-4 w-4 shrink-0 text-primary" />
          <span className="min-w-0 flex-1">
            <span className="block text-[12px] font-semibold leading-tight">Get the apps</span>
            <span className="block truncate text-[10px] leading-tight text-sidebar-foreground/55">
              Android APK · Windows
            </span>
          </span>
          <ArrowRight className="h-3.5 w-3.5 shrink-0 text-sidebar-foreground/40 transition-transform group-hover:translate-x-0.5 group-hover:text-primary" />
        </Link>
        <div className="flex items-center justify-end gap-3">
          {/* Signed-out visitors reach this shell through the public study
              pages, where an unconditional "Sign Out" offered to sign out of
              nothing and there was no way in. */}
          {user ? (
            <Button
              variant="ghost"
              size="sm"
              className="shrink-0 gap-2 text-sidebar-foreground/40 hover:text-sidebar-foreground hover:bg-sidebar-accent text-xs"
              onClick={signOut}
            >
              <LogOut className="h-4 w-4" /> Sign Out
            </Button>
          ) : (
            <Button asChild variant="ghost" size="sm" className="shrink-0 gap-2 text-sidebar-foreground/60 hover:text-sidebar-foreground text-xs">
              <Link to="/auth">
                <LogIn className="h-4 w-4" /> Log in
              </Link>
            </Button>
          )}
          {/* The version used to own a full row; it rides beside Sign Out now. */}
          <span
            className="pr-1 text-[10px] tabular-nums text-sidebar-foreground/45"
            title={`Version ${APP_VERSION}`}
          >
            v{APP_VERSION}
          </span>
        </div>
        <div className="flex items-center justify-center gap-1">
            <a
              href="/privacy"
              className="text-[12px] md:text-[11px] text-sidebar-foreground/65 hover:text-sidebar-foreground px-1"
            >
              Privacy
            </a>
            <span className="text-sidebar-foreground/20 text-[12px] md:text-[11px]">·</span>
            <a
              href="/terms"
              className="text-[12px] md:text-[11px] text-sidebar-foreground/65 hover:text-sidebar-foreground px-1"
            >
              Terms
            </a>
            <span className="text-sidebar-foreground/20 text-[12px] md:text-[11px]">·</span>
            <a
              href="/refunds"
              className="text-[12px] md:text-[11px] text-sidebar-foreground/65 hover:text-sidebar-foreground px-1"
            >
              Refunds
            </a>
            <span className="text-sidebar-foreground/20 text-[12px] md:text-[11px]">·</span>
            <a
              href="/support"
              title="Customer support"
              className="text-[12px] md:text-[11px] text-sidebar-foreground/65 hover:text-sidebar-foreground px-1"
            >
              Support
            </a>
        </div>
        {liveSocials().length > 0 && (
          <div className="flex items-center justify-center gap-1" data-testid="sidebar-socials">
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
                  className="rounded-md p-1.5 text-sidebar-foreground/35 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground"
                >
                  <Icon className="h-4 w-4" />
                </a>
              );
            })}
          </div>
        )}
        <SiteCopyright className="text-center text-[11px] md:text-[10px] text-sidebar-foreground/55" />
      </SidebarFooter>
    </Sidebar>
  );
}
