// App root: theme + query + auth providers, every route (student, admin, topic pages),
// and query-string-preserving redirects from merged legacy routes.
import { Suspense, lazy, type ReactNode } from "react";
import { Toaster as Sonner } from "@/components/ui/sonner";
// The app carries two feedback channels: `useToast()` (the shadcn/radix store
// behind almost every toast call) and sonner, which two pages import directly.
// Only sonner used to be mounted, so every `useToast()` message was dispatched
// into a store nothing rendered — login failures, password-policy rejections
// and admin confirmations all vanished silently. Mount both.
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "next-themes";
import { AuthProvider } from "@/lib/auth";
import { SkinProvider } from "@/components/SkinProvider";
import { AccentProvider } from "@/components/AccentProvider";
import { UIProvider } from "@/components/UIProvider";
import { useUI } from "@/components/UIProvider";
import { AppearanceSync } from "@/components/AppearanceSync";
import { AppUpdateNotice } from "@/components/AppUpdateNotice";
import { SessionReplacedNotice } from "@/components/SessionReplacedNotice";
import { isTransientError } from "@/lib/net";
import { PublicShell } from "@/components/PublicShell";
import { AdminRoute } from "@/components/AdminRoute";
import { ApprovalGate } from "@/components/ApprovalGate";
import { isMaintenanceActive } from "@/lib/maintenance";
import { isDesktopShell } from "@/lib/desktopShell";
// Exam Desk is the default front door and stays eager: it is the most visited
// entry point and must not wait on a second network round trip for its chunk.
// The previous home is fetched only when its interface is actually selected.
import IndexExamDesk from "./pages/IndexExamDesk";
import Maintenance from "./pages/Maintenance";

const IndexClassic = lazy(() => import("./pages/Index"));

// Everything else is fetched on demand. Previously every page was imported
// statically, so all ~40 routes — including every admin screen and the
// jsPDF/html2canvas export libraries — were pulled into a single 1.2 MB
// initial chunk (341 kB gzip) that every visitor downloaded before seeing
// anything.
// The signed-in shell (sidebar, notification centre, content protection) is the
// single biggest thing the landing page used to download for nothing: importing
// it statically put every one of its ui primitives in the entry's graph, and
// Lighthouse measured ~44 KiB of that chunk never executing on `/`. The shell is
// still a route wrapper, so this is a lazy boundary like every page below —
// Suspense already wraps the routes, and a visitor who is not signing in never
// fetches it.
const AppLayout = lazy(() =>
  import("@/components/AppLayout").then((m) => ({ default: m.AppLayout })),
);
const Auth = lazy(() => import("./pages/Auth"));
const AuthCallback = lazy(() => import("./pages/AuthCallback"));
const Dashboard = lazy(() => import("./pages/Dashboard"));
const Lessons = lazy(() => import("./pages/Lessons"));
const Notes = lazy(() => import("./pages/Notes"));
// A note opened as its own page, so the HTML renders with the manuscript design
// instead of inside the library's generic dialog.
const NoteView = lazy(() => import("./pages/NoteView"));
// One page per specification paper: paper notes carry `paper_id` and a null
// `topic_id`, so no topic surface lists them (see frontend/src/lib/specPaperUrls.ts).
const SpecPaper = lazy(() => import("./pages/SpecPaper"));
const LessonNotes = lazy(() => import("./pages/LessonNotes"));
const Quizzes = lazy(() => import("./pages/Quizzes"));
const Practice = lazy(() => import("./pages/Practice"));
const FeedbackPage = lazy(() => import("./pages/FeedbackPage"));
const Leaderboard = lazy(() => import("./pages/Leaderboard"));
const ResetPassword = lazy(() => import("./pages/ResetPassword"));
// Legal.tsx exposes named exports, so map them onto lazy's default-export contract.
const PrivacyPolicy = lazy(() =>
  import("./pages/Legal").then((m) => ({ default: m.PrivacyPolicy })),
);
const TermsOfService = lazy(() =>
  import("./pages/Legal").then((m) => ({ default: m.TermsOfService })),
);
// The refund promise that sits alongside the 3-day trial. Public, like the other
// legal documents: a reader must be able to check it before paying.
const RefundPolicy = lazy(() => import("./pages/RefundPolicy"));
// Public customer support: the URL the Microsoft Store lists for the Windows
// app, so it must render without an account.
const Support = lazy(() => import("./pages/Support"));
// Where Stripe sends a student after Checkout: thank them, say when the first
// payment is taken, then carry them to the dashboard. Transactional and
// account-specific, so it gets no prerendered file (the noindex SPA fallback
// answers it) and sits in PublicShell so a session that has not restored yet
// cannot bounce the confirmation to /auth.
const Downloads = lazy(() => import("./pages/Downloads"));
const ProgressPage = lazy(() => import("./pages/ProgressPage"));
// Account settings: the student's own username, with the signup rules enforced
// by public.set_my_username rather than by the form.
const Settings = lazy(() => import("./pages/Settings"));
const Announcements = lazy(() => import("./pages/Announcements"));

const AdminLessons = lazy(() => import("./pages/admin/AdminLessons"));
const AdminQuizzes = lazy(() => import("./pages/admin/AdminQuizzes"));
const AdminMaterials = lazy(() => import("./pages/admin/AdminMaterials"));
const AdminAnnouncements = lazy(() => import("./pages/admin/AdminAnnouncements"));
const AdminUsers = lazy(() => import("./pages/admin/AdminUsers"));
const AdminSubmissions = lazy(() => import("./pages/admin/AdminSubmissions"));
const AdminGradeBook = lazy(() => import("./pages/admin/AdminGradeBook"));
const AdminFlashcards = lazy(() => import("./pages/admin/AdminFlashcards"));
const AdminQuestionBank = lazy(() => import("./pages/admin/AdminQuestionBank"));
const Flashcards = lazy(() => import("./pages/Flashcards"));
const PastPapers = lazy(() => import("./pages/PastPapers"));
// One permanent page per paper. Public, so a shared paper link opens without
// signing in and a crawler finds the paper's own title and board link.
const PastPaper = lazy(() => import("./pages/PastPaper"));
// The pseudocode lab: a browser-side interpreter for the boards' own pseudocode.
// Public and client-only, so it sits with the study pages rather than behind the
// approval gate — a signed-out visitor can use it, and it makes no network call.
const Pseudocode = lazy(() => import("./pages/Pseudocode"));
const AiMarker = lazy(() => import("./pages/AiMarker"));
const AdminPastPapers = lazy(() => import("./pages/admin/AdminPastPapers"));
const AdminAuditLog = lazy(() => import("./pages/admin/AdminAuditLog"));
const AdminSecurity = lazy(() => import("./pages/admin/AdminSecurity"));
const StudyPlanner = lazy(() => import("./pages/StudyPlanner"));
const Subjects = lazy(() => import("./pages/Subjects"));
const Pricing = lazy(() => import("./pages/Pricing"));
const CheckoutSuccess = lazy(() => import("./pages/CheckoutSuccess"));
const AdminPayments = lazy(() => import("./pages/admin/AdminPayments"));
const AdminFeedback = lazy(() => import("./pages/admin/AdminFeedback"));
const AdminSuppressions = lazy(() => import("./pages/admin/AdminSuppressions"));
const Subject = lazy(() => import("./pages/Subject"));
const TopicNotes = lazy(() => import("./pages/TopicNotes"));
const TopicQuiz = lazy(() => import("./pages/TopicQuiz"));
const TopicPapers = lazy(() => import("./pages/TopicPapers"));
const AdminSubjects = lazy(() => import("./pages/admin/AdminSubjects"));
const AdminDataRequests = lazy(() => import("./pages/admin/AdminDataRequests"));
const AdminContentIntegrity = lazy(() => import("./pages/admin/AdminContentIntegrity"));
// Coverage of the boards' own specifications: the claim "every statement is
// covered, and here is where" has to be checkable by an admin, not asserted.
const AdminSyllabusCoverage = lazy(() => import("./pages/admin/AdminSyllabusCoverage"));
const AdminReview = lazy(() => import("./pages/admin/AdminReview"));
const AdminAiQuota = lazy(() => import("./pages/admin/AdminAiQuota"));
// Phase 3.2: marks a student awarded themselves against the marker's checklist.
const AdminMarkDisputes = lazy(() => import("./pages/admin/AdminMarkDisputes"));
// Exam-technique surfaces: the command-word trainer, the exam-timetable plan and
// the night-before brief. All account-scoped, so they live behind ApprovalGate
// and are declared SPA-only (see spaRoutes.ts) rather than in ROUTE_META.
const CommandWords = lazy(() => import("./pages/CommandWords"));
// Exam plan: the student's sittings, each with a revision schedule paced backwards
// from its date. Account-scoped, so it is SPA-only (see spaRoutes.ts).
const ExamPlan = lazy(() => import("./pages/ExamPlan"));
// PDPL rights page: public, because a reader must be able to find out how to
// exercise their rights before they have an account (and after they close one).
const DataRights = lazy(() => import("./pages/DataRights"));

const NotFound = lazy(() => import("./pages/NotFound"));

// The desktop chrome is only mounted inside the Electron window. `lazy` alone
// would still fetch its chunk on the web, so `Frame` renders it only when the
// preload bridge exists: a browser visitor downloads neither the rail nor the
// dock.
const DesktopFrame = lazy(() =>
  import("@/components/DesktopShell").then((m) => ({ default: m.DesktopFrame })),
);

function Frame({ children }: { children: ReactNode }) {
  return isDesktopShell() ? <DesktopFrame>{children}</DesktopFrame> : <>{children}</>;
}

// The home page is the one route whose component changes with the interface.
// Everything else keeps its component and is re-skinned by html[data-ui].
function HomeRoute() {
  const { version } = useUI();
  return version === "exam" ? <IndexExamDesk /> : <IndexClassic />;
}

// Defaults matter here: a bare `new QueryClient()` refetches on every window
// focus and every remount, which on a slow connection meant a burst of requests
// each time a student switched back to the tab. These values keep the cached
// data authoritative for a minute and retry only genuinely transient failures.
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 5 * 60_000,
      refetchOnWindowFocus: false,
      retry: (failureCount, error) => {
        if (failureCount >= 2) return false;
        // Never retry a request the server actively rejected (RLS denial, bad
        // payload): repeating it cannot help and doubles the load.
        const status = (error as { status?: number; statusCode?: number } | null);
        const code = status?.status ?? status?.statusCode;
        if (typeof code === "number") return code === 429 || code >= 500;
        return isTransientError(error);
      },
      // Jittered backoff so a recovering backend is not stampeded.
      retryDelay: (attempt) => Math.min(4_000, 400 * 2 ** attempt) + Math.random() * 250,
    },
    mutations: {
      // Writes are never auto-retried: a timeout does not mean the insert failed.
      retry: 0,
    },
  },
});

// Redirect that preserves the query string (e.g. /review?level=…&mode=… → /practice?…).
function RedirectPreservingQuery({ to }: { to: string }) {
  const location = useLocation();
  return <Navigate to={{ pathname: to, search: location.search }} replace />;
}

// Shown while a route's chunk downloads. Deliberately tiny and layout-neutral:
// it replaces the spinner, not the page chrome, so navigating between sections
// does not visibly tear down the sidebar.
function RouteFallback() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center" role="status" aria-live="polite">
      <div className="h-6 w-6 animate-spin rounded-full border-2 border-primary/30 border-t-primary" />
      <span className="sr-only">Loading…</span>
    </div>
  );
}

// Dark-luxe is the designed default; the light paper theme stays available via
// the toggle. `enableSystem` is off so first paint matches the brand instead of
// the visitor's OS setting, which used to hand most people the light theme by
// accident.
const App = () => (
  <ThemeProvider
    attribute="class"
    defaultTheme="dark"
    enableSystem={false}
    // next-themes removes only the listed classes when the theme changes, so a
    // mode this app no longer offers is scrubbed from storage by theme-boot.js.
    themes={["light", "dark"]}
    disableTransitionOnChange
  >
    {/* The skin axis is independent of next-themes: that library owns
        `html.class` (light/dark), this one owns `html[data-skin]`. Mounted above
        the router so the Appearance panel and every page read one source. */}
    <SkinProvider>
    <AccentProvider>
    <UIProvider>
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Sonner />
        <Toaster />
        {/* react-router-dom 7: `startTransition` and the relative splat-path
            resolution are the defaults now, so the v7_* future flags this
            component used to opt into no longer exist. */}
        <BrowserRouter>
          {isMaintenanceActive() ? (
            /* Site is down (database + DNS moving to Cloudflare): render the
               maintenance page and nothing else. Returning here — before
               AuthProvider — means no session restore and no Supabase request
               is made, so no route in the app can work in the meantime. */
            <Maintenance />
          ) : (
            <AuthProvider>
              {/* Explains the signed-out tab when a newer sign-in replaced it. */}
              <SessionReplacedNotice />
              {/* Android only: says when a newer APK is published, downloads and
                  verifies it, then hands the file to Android's installer (the
                  system still asks the student to confirm). */}
              <AppUpdateNotice />
              {/* Reads the account's mode, skin and accent once the session
                  exists, and writes them back when they change. Without this
                  mount the preferences were saved per device only. */}
              <AppearanceSync />
              <Suspense fallback={<RouteFallback />}>
                <Frame>
                <Routes>
                  <Route path="/" element={<HomeRoute />} />
                  <Route path="/auth" element={<Auth />} />
                  {/* Where Google (and any future social provider) comes back with
                      its session. Must stay outside AppLayout: there is no signed-in
                      user yet when the redirect lands. */}
                  <Route path="/auth/callback" element={<AuthCallback />} />
                  {/* Public: blog-funnel gated download page (no auth required). */}
                  <Route path="/downloads" element={<Downloads />} />
                  {/* Kept as a direct URL for the maintenance notice itself, so a
                      shared link to it still works once the site is back up. */}
                  <Route path="/maintenance" element={<Maintenance />} />
                  {/* Public marketing/legal pages: reachable (and indexable) without
                      signing in. Their actions still require an account. */}
                  <Route element={<PublicShell />}>
                    <Route path="/pricing" element={<Pricing />} />
                    <Route path="/privacy" element={<PrivacyPolicy />} />
                    <Route path="/terms" element={<TermsOfService />} />
                    <Route path="/refunds" element={<RefundPolicy />} />
                    <Route path="/support" element={<Support />} />
                    <Route path="/checkout/success" element={<CheckoutSuccess />} />
                    {/* PDPL: where the privacy notice sends a reader to exercise a right. */}
                    <Route path="/data-rights" element={<DataRights />} />
                  </Route>

                  <Route element={<AppLayout />}>
                    {/* Every study page is behind the sign-in wall (2026-11-16):
                      notes, lessons, quizzes, past papers and the per-topic pages
                      all sit under AppLayout, which sends a signed-out visitor to
                      /auth with a `next` back to the page. Only PublicShell's
                      marketing/legal pages render without an account. */}
                    <Route element={<ApprovalGate />}>
                      {/* Personal / account pages stay gated -- they are never indexed. */}
                      <Route path="/practice" element={<Practice />} />
                      <Route path="/study-planner" element={<StudyPlanner />} />
                      <Route path="/progress" element={<ProgressPage />} />
                      <Route path="/settings" element={<Settings />} />
                      {/* One page now: Progress owns the overview and mastery tabs. */}
                      <Route path="/mastery" element={<Navigate to="/progress?tab=mastery" replace />} />
                      <Route path="/command-words" element={<CommandWords />} />
                      <Route path="/exam-plan" element={<ExamPlan />} />
                      <Route path="/dashboard" element={<Dashboard />} />
                      <Route path="/leaderboard" element={<Leaderboard />} />
                      <Route path="/feedback" element={<FeedbackPage />} />
                      <Route path="/reset-password" element={<ResetPassword />} />
                      <Route path="/announcements" element={<Announcements />} />
                      {/* AI marking is a paid feature; the page itself is account-gated
                          and the worker enforces the plan server-side. */}
                      <Route path="/ai-marker" element={<AiMarker />} />
                      <Route path="/lessons/:lessonId/notes" element={<LessonNotes />} />
                      <Route path="/heatmap" element={<RedirectPreservingQuery to="/progress" />} />
                      <Route path="/smart-revision" element={<RedirectPreservingQuery to="/practice" />} />
                      <Route path="/homework" element={<Navigate to="/quizzes" replace />} />
                      <Route path="/review" element={<RedirectPreservingQuery to="/practice" />} />
                      <Route path="/subject-progress" element={<RedirectPreservingQuery to="/progress" />} />
                      <Route path="/revision" element={<Navigate to="/notes" replace />} />
                    </Route>

                    {/* Public study content: visible without signing in. */}
                    <Route path="/subjects" element={<Subjects />} />
                    <Route path="/study/:slug/:level" element={<Subject />} />
                    <Route path="/study/:slug/:level/:topic/notes" element={<TopicNotes />} />
                    <Route path="/study/:slug/:level/:topic/quiz" element={<TopicQuiz />} />
                    <Route path="/study/:slug/:level/:topic/papers" element={<TopicPapers />} />
                    <Route path="/study/:slug/:level/paper/:paper" element={<SpecPaper />} />
                    <Route path="/lessons" element={<Lessons />} />
                    <Route path="/notes" element={<Notes />} />
                    <Route path="/notes/:materialId" element={<NoteView />} />
                    <Route path="/quizzes" element={<Quizzes />} />
                    {/* The deck catalogue is public (2026-11-25) so the indexed
                        page is one a signed-out reader can actually open; starting
                        a review still needs an account. */}
                    <Route path="/flashcards" element={<Flashcards />} />
                    <Route path="/past-papers" element={<PastPapers />} />
                    <Route path="/past-papers/:paperId" element={<PastPaper />} />
                    <Route path="/pseudocode" element={<Pseudocode />} />

                    <Route element={<AdminRoute />}>
                      <Route path="/admin/subjects" element={<AdminSubjects />} />
                      <Route path="/admin/lessons" element={<AdminLessons />} />
                      <Route path="/admin/quizzes" element={<AdminQuizzes />} />
                      <Route path="/admin/materials" element={<AdminMaterials />} />
                      <Route path="/admin/announcements" element={<AdminAnnouncements />} />
                      <Route path="/admin/accounts" element={<AdminUsers />} />
                      <Route path="/admin/users" element={<Navigate to="/admin/accounts" replace />} />
                      <Route path="/admin/students" element={<Navigate to="/admin/accounts" replace />} />
                      <Route path="/admin/admins" element={<Navigate to="/admin/accounts" replace />} />
                      <Route path="/admin/flashcards" element={<AdminFlashcards />} />
                      <Route path="/admin/question-bank" element={<AdminQuestionBank />} />
                      <Route path="/admin/submissions" element={<AdminSubmissions />} />
                      <Route path="/admin/gradebook" element={<AdminGradeBook />} />
                      <Route path="/admin/past-papers" element={<AdminPastPapers />} />
                      <Route path="/admin/audit-log" element={<AdminAuditLog />} />
                      <Route path="/admin/payments" element={<AdminPayments />} />
                      <Route path="/admin/feedback" element={<AdminFeedback />} />
                      <Route path="/admin/suppressions" element={<AdminSuppressions />} />
                      <Route path="/admin/data-requests" element={<AdminDataRequests />} />
                      <Route path="/admin/content-integrity" element={<AdminContentIntegrity />} />
                      <Route path="/admin/security" element={<AdminSecurity />} />
                      <Route path="/admin/syllabus-coverage" element={<AdminSyllabusCoverage />} />
                      <Route path="/admin/review" element={<AdminReview />} />
                      <Route path="/admin/ai-quota" element={<AdminAiQuota />} />
                      <Route path="/admin/mark-disputes" element={<AdminMarkDisputes />} />
                    </Route>
                  </Route>
                  <Route path="*" element={<NotFound />} />
                </Routes>
                </Frame>
              </Suspense>
            </AuthProvider>
          )}
        </BrowserRouter>
      </TooltipProvider>
    </QueryClientProvider>
    </UIProvider>
    </AccentProvider>
    </SkinProvider>
  </ThemeProvider>
);

export default App;
