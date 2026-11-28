/**
 * Shared SEO metadata for public routes.
 *
 * Used by:
 *  - the build-time prerender plugin (writes static per-route HTML so
 *    non-JavaScript crawlers get correct OpenGraph/Twitter tags)
 *  - page components via <SEOHead />
 */

import { PAID_PLAN_IDS, cheapestPerMonth, planById, perMonthOf, totalOf } from "./plans";
import { liveSocials } from "./socials";
import { subjectCoverage, subjectList } from "./subjectCatalogue";

// Read Vite's env defensively: this module is imported by the build-time
// prerender plugin, and inside the bundled vite.config the `import.meta.env`
// define is not applied — so the bare property access used to throw at config
// load time and take the whole dev server down with it.
const viteEnv = ((import.meta as { env?: Record<string, string | undefined> }).env) ?? {};

export const SITE_URL = viteEnv.VITE_SITE_URL || "https://clutchmarks.study";
export const SITE_NAME = "Clutch Marks";
/**
 * The legal entity behind the site. It appears in copy that is a legal claim
 * rather than a product name: the Organization's `legalName`, the copyright
 * line, the privacy notice's controller and the terms' ownership clause.
 * `site.ts` re-exports it so the UI has one literal to read, and this module
 * stays free of `env.ts` (the prerender plugin imports it at build time).
 */
export const SITE_LEGAL_NAME = "Clutch Marks LLC";

/**
 * Robots directives, written out instead of left to Google's defaults.
 *
 * With no `robots` meta at all, Google chooses its own snippet/image limits,
 * and a stale result title can sit there through many recrawls.
 * `max-image-preview:large` is what lets the preview artwork show in results.
 */
export const ROBOTS_INDEX =
  "index, follow, max-image-preview:large, max-snippet:-1, max-video-preview:-1";

/** Auth/private pages: keep them out of the index, but keep following links. */
export const ROBOTS_NOINDEX = "noindex, follow";

/**
 * A host that must never represent the site (Vercel preview/branch aliases,
 * any non-canonical origin). Those deployments sit behind Vercel Deployment
 * Protection, so a crawler that lands on one is served Vercel's own SSO page —
 * which is how "Login – Vercel" gets attached to the brand in search results.
 */
export const ROBOTS_NOINDEX_NOFOLLOW = "noindex, nofollow";

export interface RouteMeta {
  path: string;
  title: string;
  description: string;
  /** Social card for this route, as a path under /public (see scripts/make-og-image.mjs). */
  ogImage?: string;
  jsonLd?: Record<string, unknown> | Record<string, unknown>[];
  /** Keep this route out of the index (auth, sign-in, account pages). */
  noindex?: boolean;
}

const organization = {
  "@type": "EducationalOrganization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME,
  legalName: SITE_LEGAL_NAME,
  url: `${SITE_URL}/`,
  // The same live channels the footer renders, so a profile is never listed in
  // one public surface and missing from the brand's structured data.
  sameAs: liveSocials().map((social) => social.href),
  // Enumerated from the topic manifest, not typed by hand: the hand-typed
  // version still said "Maths, Physics and Computer Science" after Chemistry,
  // Biology and English shipped pages.
  description: `Online revision platform for ${subjectCoverage()} — notes, exam-style topic questions with instant marking, and a past-paper archive.`,
  logo: {
    "@type": "ImageObject",
    url: `${SITE_URL}/icon-512.png`,
    width: 512,
    height: 512,
  },
};

/** Fallback social card, used by any route without its own ogImage. */
export const DEFAULT_OG_IMAGE = "/og.png";

/**
 * Cache-buster on the card URL.
 *
 * Slack, WhatsApp, Facebook, LinkedIn and X key their preview on the whole URL
 * and keep serving the old image for weeks, so a card redrawn at the same URL is
 * invisible where it matters. Bump this whenever `scripts/make-og-image.mjs`
 * output changes; both the prerendered HTML and the runtime head read it.
 */
export const OG_CARD_VERSION = "3";

/** Absolute social-card URL for a route (og:image / twitter:image). */
export function ogImageUrl(meta: Pick<RouteMeta, "ogImage">): string {
  return `${SITE_URL}${meta.ogImage ?? DEFAULT_OG_IMAGE}?v=${OG_CARD_VERSION}`;
}

/**
 * "Full access is $10/month, $8.33/month when billed quarterly ($25), …" — the
 * one sentence the FAQ and the JSON-LD both use, assembled from `plans`.
 */
function priceAnswer(): string {
  const monthly = planById("monthly");
  const quarterly = planById("quarterly");
  const annual = planById("annual");
  if (!monthly || !quarterly || !annual) return "See the pricing page for the current price list.";
  const term = (months: number, singular: string, plural: string) =>
    months === 1 ? singular : months === 12 ? "annually" : months === 3 ? "quarterly" : `${plural} ${months} months`;
  const paid = `${perMonthOf(monthly)}/month`;
  const quarter = `${perMonthOf(quarterly)}/month when billed ${term(quarterly.months, "monthly", "every")} (${totalOf(quarterly)})`;
  const year = `${perMonthOf(annual)}/month when billed ${term(annual.months, "monthly", "every")} (${totalOf(annual)})`;
  return `You can preview every level for free. Full access is ${paid}, ${quarter}, or ${year}.`;
}

/** Shared FAQ copy — also rendered on /pricing. Keep answers factual. */
export const FAQ_ITEMS: { q: string; a: string }[] = [
  {
    q: "What subjects and levels does Clutch Marks cover?",
    // Every subject with topics, and each at the levels it is actually taught
    // at (English has no AS/A2 course). Rendered on /pricing and emitted as
    // FAQPage structured data — Google penalises an answer that disagrees with
    // the page, so the sentence is generated once, here.
    //
    // The last clause has to stay true of the archive as it now works: we file
    // papers under all six subjects but host none of them — every card links to
    // the exam board's own page (see docs/past-papers.md). An FAQ answer is
    // exactly the kind of copy a prospective student checks, so it must not
    // claim a library of board PDFs we deliberately do not keep.
    a: `${subjectCoverage()}. Every subject has topic notes and exam-style questions with instant marking; the past-paper archive files papers under all six subjects and links each one to the exam board's own page, where the paper and mark scheme are free to read.`,
  },
  {
    q: "How much does Clutch Marks cost?",
    // Built from the plan snapshot, so a price change cannot leave the FAQ
    // quoting last month's money. Google ignores FAQ markup that disagrees with
    // the visible page, and this answer is the one rendered on /pricing.
    a: priceAnswer(),
  },
  {
    q: "How do I pay?",
    a: "Checkout is handled by Stripe. Pay by card or Apple Pay — Apple Pay appears automatically on supported devices. Every paid plan starts with a 3-day free trial, and the first payment is taken when the trial ends.",
  },
  {
    q: "Is there a free trial?",
    a: "Yes. Every paid plan starts with a 3-day free trial with full access, and nothing is charged during it. Cancel before it ends and you pay nothing. If a payment is taken at the end of your trial, the refund policy covers it.",
  },
  {
    q: "Can I cancel any time?",
    a: "Yes. Open Manage billing on the pricing page and cancel in Stripe's customer portal. You keep access until the end of the period you have already paid for, or until your trial ends.",
  },
  {
    q: "Do I need a credit card to start?",
    a: "Only for the free trial. The free plan (past papers, one preview note per level and browsing every level) needs no card; a paid plan asks for a card or Apple Pay up front because the trial converts automatically after 3 days.",
  },
];

/** FAQPage node for any route that renders the FAQ. */
const faqPage = () => ({
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_ITEMS.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
});

/** Course + offers node for the pricing page. Prices mirror the plan cards. */
const course = {
  "@context": "https://schema.org",
  "@type": "Course",
  name: "Clutch Marks — IGCSE, AS and A2 Revision",
  description: `Self-paced revision for ${subjectCoverage()}: topic notes, exam-style questions with instant AI marking, flashcards and past papers.`,
  url: `${SITE_URL}/pricing`,
  inLanguage: "en",
  educationalLevel: ["IGCSE", "AS Level", "A2 Level"],
  provider: organization,
  // One Offer per paid plan, priced at what is actually billed for the term.
  offers: PAID_PLAN_IDS.map((id) => planById(id))
    .filter((plan) => plan !== null)
    .map((plan) => ({
      "@type": "Offer",
      name: plan!.name,
      price: String(plan!.priceTotal),
      priceCurrency: "USD",
    })),
};

/** Pricing-page structured data. Keep in sync with the visible FAQ on /pricing
 *  and the plan cards — Google ignores FAQ markup whose Q&A is not on the page. */
export const PRICING_JSON_LD = [course, faqPage()];

/**
 * BreadcrumbList for a topic page, mirroring the visible <TopicBreadcrumb>.
 *
 * Google renders breadcrumb rich results from this markup, and it is the only
 * structured data that tells a crawler the topic page sits under a subject and
 * level rather than floating on its own. Markup must match the on-page trail:
 * a crumb that is not a real, reachable URL is ignored (or penalised), so every
 * item here is one of the app's actual routes.
 */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

/**
 * Head fields for a route: the shared table's values, unless the page supplies
 * its own.
 *
 * Only parameterised pages (the /study/:slug/:level/:topic/... trio) should
 * supply their own — the table cannot know which topic is being rendered. Every
 * literal route reads its title and description from ROUTE_META so the static
 * (prerendered) and runtime (React) heads cannot disagree. They used to: pages
 * carried their own literals, and /practice alone shipped four different
 * descriptions depending on which render branch ran, so the same URL described
 * itself differently to Googlebot-with-JS and Googlebot-without.
 */
export function headFor(
  path: string,
  own?: { title?: string; description?: string },
): { title: string; description: string; noindex: boolean } {
  const meta = getRouteMeta(path);
  return {
    title: own?.title ?? meta?.title ?? SITE_NAME,
    description: own?.description ?? meta?.description ?? "",
    // OR, not override: a page can add noindex but never remove it from a route
    // the table already marked private.
    noindex: Boolean(meta?.noindex),
  };
}

export const ROUTE_META: RouteMeta[] = [
  {
    path: "/",
    // Must stay identical to the <SEOHead> on src/pages/Index.tsx. This entry is
    // what the prerenderer writes into the static HTML; the component is what
    // runs in the browser. When the two disagreed, the same URL carried two
    // different titles depending on whether Google executed JavaScript — the
    // kind of inconsistency that leaves a stale title in the index for weeks.
    title: "Clutch Marks — Revision Material, Topic Questions & Past Papers",
    // "a past-paper archive" rather than "past papers for every subject": the
    // archive files rows under all six subjects, but only three of them have
    // hosted paper and mark-scheme files. The precise per-subject claim is the
    // FAQ answer's job, where it can be stated honestly in one sentence.
    //
    // The description is the landing page's small print, so it names the whole
    // toolkit — material, questions, flashcards, the AI marker, the planner and
    // the archive. seoConsistency.test.ts caps it at 200 characters (a longer
    // snippet is truncated anyway), and that ceiling is what keeps this list
    // from growing into a paragraph: the subject coverage alone costs 97.
    description: `Revision material, questions, flashcards, an AI marker, a study planner and a past-paper archive for ${subjectCoverage()}.`,
    jsonLd: [
      {
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: SITE_NAME,
        // Helps Google's Site Names feature pick "Clutch Marks" for the domain
        // instead of whatever title a stale/odd crawl left behind.
        alternateName: ["ClutchMarks", "clutchmarks.study"],
        url: `${SITE_URL}/`,
        description: `Study ${subjectCoverage()} with interactive lessons, practice quizzes and revision tools.`,
      },
      { "@context": "https://schema.org", ...organization },
    ],
  },
  {
    path: "/auth",
    title: "Log In or Sign Up — Clutch Marks",
    description: `Log in to Clutch Marks or create an account to access lessons, topic notes, quizzes and past papers for ${subjectList()}.`,
    // A sign-in page must never be what Google shows for the domain.
    noindex: true,
  },
  {
    // Where Google hands the session back. A redirect endpoint has nothing to
    // index, and a crawl would only ever see a spinner.
    path: "/auth/callback",
    title: "Signing in — Clutch Marks",
    description: "Completing sign-in.",
    noindex: true,
  },
  // The study surfaces are public and indexable since 2026-11-25: `AppLayout`
  // renders them for a signed-out reader through `PublicShell`, so the page a
  // crawler reads is the page a visitor gets. Before that the shell bounced every
  // one of them to /auth while the build handed Googlebot 18 KB of content, which
  // is cloaking — and Search Console showed the results: those URLs at position 1
  // with 0 clicks. What stays noindex is account-scoped (progress, practice, the
  // planner, settings, the dashboard) and the past-paper archive, which the owner
  // keeps out of search on purpose.
  {
    path: "/subjects",
    ogImage: "/og/subjects.png",
    title: "Subjects & Levels — Clutch Marks",
    description: `${subjectCoverage()}: lessons, revision materials, exams and the AI question bank for every topic.`,
  },
  {
    path: "/lessons",
    ogImage: "/og/lessons.png",
    title: "Lessons — Clutch Marks",
    description: `Browse structured lessons covering the full syllabus with video and text content for ${subjectList()}.`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Lessons",
      url: `${SITE_URL}/lessons`,
      description:
        "Structured lessons covering the full syllabus with video and text content.",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: organization,
    },
  },
  {
    path: "/notes",
    ogImage: "/og/notes.png",
    title: "Topic Notes — Clutch Marks",
    // Names the subjects: a student searching "igcse chemistry notes" is looking
    // at this page's description in the result before they click, and a generic
    // sentence gave the snippet nothing to match. Generated, so the sentence
    // covers whatever the catalogue publishes rather than a typed list.
    description: `Topic notes for ${subjectList()}: search by subject, level and keyword, open or download a note, and track what you've studied.`,
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Topic Notes",
      url: `${SITE_URL}/notes`,
      description: `Downloadable topic notes for ${subjectCoverage()}.`,
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: organization,
    },
  },
  {
    path: "/quizzes",
    ogImage: "/og/quizzes.png",
    title: "Quizzes — Clutch Marks",
    description: `Timed exam-style topic quizzes with instant marking and worked answers for ${subjectList()}.`,
  },
  {
    // Indexable since 2026-11-28: the archive was noindex because it was behind
    // the sign-in wall, and a gated page cannot honestly be indexed. The papers
    // are free, so the page reads publicly and the actions (sit, mark, keep
    // progress) are what need an account.
    path: "/past-papers",
    ogImage: "/og/past-papers.png",
    title: "Past Papers & Mark Schemes — Clutch Marks",
    // No subject list, and no "download" anywhere: the archive indexes papers
    // by subject, level, board, session and topic and sends the reader to the
    // board for the file itself.
    description:
      "Free past papers and mark schemes by subject, level, board, session and topic — every paper has its own page linking to the exam board's official copy, with AI marking of your written script.",
    jsonLd: {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: "Past Papers & Mark Schemes",
      url: `${SITE_URL}/past-papers`,
      // Same sentence as the meta description: structured data that disagrees
      // with the page it describes is ignored at best.
      description:
        "Free past papers and mark schemes by subject, level, board, session and topic — each linked to the exam board's own page, with AI marking of your written script.",
      isPartOf: { "@type": "WebSite", name: SITE_NAME, url: `${SITE_URL}/` },
      publisher: organization,
    },
  },
  {
    // A free, client-side interpreter for the boards' own pseudocode. It runs in
    // the browser with no account, so it is public and indexable like the notes.
    path: "/pseudocode",
    title: "Pseudocode Interpreter — Clutch Marks",
    description:
      "Run Cambridge IGCSE 0478 and AS/A2 9618 pseudocode in your browser: output, every variable's final value, and a line-numbered error for each mistake.",
  },
  {
    path: "/flashcards",
    ogImage: "/og/flashcards.png",
    title: "Flashcards — Clutch Marks",
    description:
      "Study key terms and concepts with spaced-repetition flashcards built for exam recall.",
    // The deck catalogue renders for a signed-out reader; starting a review
    // asks them to sign in. Indexable since 2026-11-25.
  },
  {
    path: "/practice",
    ogImage: "/og/practice.png",
    title: "Practise — Clutch Marks",
    description:
      "Topic questions, smart drills on your weakest areas, and every question you got wrong or saved — one practice hub.",
    noindex: true,
  },
  {
    path: "/study-planner",
    ogImage: "/og/study-planner.png",
    title: "Study Planner — Clutch Marks",
    description:
      "Create personalised study plans and organise your exam preparation schedule week by week.",
    noindex: true,
  },
  // ---- Parameterised study pages -----------------------------------------
  // Templates, not copy: the real value of a placeholder depends on which topic
  // is in the URL, so these entries exist to declare the route shape and the
  // wording pattern. `topicSeo.ts` fills them in for the pages, the prerenderer
  // and the sitemap, and seoConsistency.test.ts substitutes the same placeholders
  // here and asserts the two still agree — keeping this table from quietly
  // becoming fiction. Because the wording does not live here, these entries carry
  // no jsonLd: the LearningResource + BreadcrumbList for a topic page is built
  // only in topicSeo.ts.
  {
    path: "/study/:slug/:level",
    title: ":subject :levelLabel — Clutch Marks",
    description: "Lessons, revision materials, exams and a question bank for :subject :levelLabel.",
  },
  {
    path: "/study/:slug/:level/:topic/notes",
    title: ":topic — Notes | :subject :levelLabel | Clutch Marks",
    description: "Revision notes, topic questions and past papers for :topic in :subject :levelLabel.",
  },
  {
    path: "/study/:slug/:level/:topic/quiz",
    title: ":topic — Quiz | :subject :levelLabel | Clutch Marks",
    description:
      "Exam-style topic questions for :topic in :subject :levelLabel. Instant marking, worked answers and AI feedback.",
  },
  {
    noindex: true,
    path: "/study/:slug/:level/:topic/papers",
    title: ":topic — Papers | :subject :levelLabel | Clutch Marks",
    description:
      "Past papers and mark schemes for :topic in :subject :levelLabel. Practise under real exam conditions with papers sorted by year.",
  },
  {
    path: "/announcements",
    title: "Announcements — Clutch Marks",
    description:
      "Read the latest Clutch Marks announcements about lessons, exams and platform updates.",
    // Behind the approval gate; a crawler sees the sign-in redirect.
    noindex: true,
  },
  {
    path: "/progress",
    title: "Progress — Clutch Marks",
    description:
      "Track per-subject aggregates, per-topic mastery and your objective-level review loop in one colour-coded view of your strengths and weaknesses.",
    // Personal to the signed-in student: a crawler only ever sees the sign-in
    // redirect, so there is nothing here for the index to hold.
    noindex: true,
  },
  {
    path: "/pricing",
    title: "Plans & Pricing — Clutch Marks",
    description:
      `Unlock every subject and level from ${cheapestPerMonth()?.label ?? "the annual plan"}/month — preview any level free. Start a 3-day free trial; pay by card or Apple Pay.`,
    ogImage: "/og/pricing.png",
    jsonLd: PRICING_JSON_LD,
  },
  {
    path: "/refunds",
    title: "Refund Policy — Clutch Marks",
    description:
      "How Clutch Marks refunds work around the 3-day free trial: what is charged and when, cancelling during the trial, and how to request a refund.",
  },
  {
    path: "/support",
    title: "Customer support — Clutch Marks",
    description:
      "How to reach Clutch Marks support: email and response times, sign-in help, billing, refunds, app downloads, content reports and data requests.",
  },
  {
    path: "/downloads",
    title: "Downloads — Clutch Marks",
    // The page now carries the two app installers as well as the nine sheets.
    // Keep the syllabus codes: they are what a student searching "IGCSE 0580
    // formula sheet" matches against, and the app downloads do not replace that
    // search intent.
    description:
      "Download Clutch Marks for Android (APK) and Windows, plus formula and reference sheets for IGCSE 0580, 0625, 0478 and A-level Maths, Physics and Computer Science."
  },
  {
    path: "/privacy",
    title: "Privacy Policy — Clutch Marks",
    description:
      "How Clutch Marks collects, uses and protects student and parent data — in plain language."
  },
  {
    path: "/terms",
    title: "Terms of Service — Clutch Marks",
    description:
      "The terms for using Clutch Marks: content ownership, past papers and exam-board rights, acceptable use, payments, liability and takedown."
  },
  {
    path: "/data-rights",
    title: "Your data rights — Clutch Marks",
    description:
      "Download everything Clutch Marks holds about your account, or ask us to correct, export or delete it. How we answer data requests, and how to escalate a complaint."
  },

  // ---- Utility and account routes ----------------------------------------
  // Crawlable but never indexable. Deliberately NOT disallowed in
  // public/robots.txt: a Disallow would block the fetch, and a blocked fetch
  // means this noindex is never read (that is how /auth stayed indexed).
  // Deliberately absent from public/sitemap.xml, which only lists indexable
  // routes — seoConsistency.test.ts enforces both of those rules.
  {
    path: "/dashboard",
    title: "Dashboard — Clutch Marks",
    description:
      "Your Clutch Marks console: today's tasks, this week's progress and the subjects you study.",
    noindex: true,
  },
  {
    path: "/settings",
    title: "Account settings — Clutch Marks",
    description:
      "Change your Clutch Marks username, and see the email you sign in with.",
    // Account-scoped: the page is the student's own identity, so there is
    // nothing here for an index to hold beyond the sign-in redirect.
    noindex: true,
  },
  {
    path: "/leaderboard",
    title: "Leaderboard — Clutch Marks",
    description:
      "An optional leaderboard for students who choose to be listed. Nobody is ranked unless they opt in.",
    noindex: true,
  },
  {
    path: "/feedback",
    title: "Feedback — Clutch Marks",
    description: "Send the Clutch Marks team a bug report or a suggestion.",
    noindex: true,
  },
  {
    path: "/reset-password",
    title: "Reset Password — Clutch Marks",
    description: "Set a new password for your Clutch Marks account.",
    noindex: true,
  },
];


export function getRouteMeta(path: string): RouteMeta | undefined {
  return ROUTE_META.find((r) => r.path === path);
}
