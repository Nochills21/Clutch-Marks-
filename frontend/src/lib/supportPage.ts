/**
 * The customer support page's copy, shared by the React page and the
 * build-time static body.
 *
 * Microsoft Store lists a support URL for the Windows app, and a reviewer
 * opens it without an account. So the page has to answer the reader's actual
 * questions in text — an email address, what happens after you write, how to
 * cancel, how refunds work, what to do when an install fails — rather than
 * pointing at a sign-in wall.
 *
 * One source for both renderers: `src/pages/Support.tsx` renders these objects,
 * `supportStaticBody.ts` writes the same words into the prerendered HTML a
 * crawler and the Store's review tool read. A second copy is how the page and
 * its snippet end up disagreeing.
 */
import { TRIAL_DAYS } from "./legal";

/** How long a support email takes to get an answer. Stated on the page and in the FAQ. */
export const SUPPORT_RESPONSE_DAYS = 2;

export const SUPPORT_LAST_UPDATED = "25 November 2026";

export interface SupportLink {
  label: string;
  /** App route (starts with `/`) or an absolute URL. */
  to: string;
}

export interface SupportSection {
  heading: string;
  /** Plain text; `{email}` becomes the support address in both renderers. */
  paragraphs: string[];
  links?: SupportLink[];
}

// The opening line deliberately leaves the address to the card below it: the
// prerendered copy is the one Cloudflare's email obfuscator rewrites, and a
// sentence with no address in it cannot be rewritten into "[email protected]".
export const SUPPORT_INTRO =
  "Clutch Marks support is run by the team that builds the platform. A person reads every message — the same inbox handles account, billing, download, content and privacy questions. We answer within " +
  `${SUPPORT_RESPONSE_DAYS} working days.`;

export const SUPPORT_SECTIONS: SupportSection[] = [
  {
    heading: "Email us",
    paragraphs: [
      "Send your message to {email}. Include the email address on your account, what you were doing when the problem happened, and the device or browser you used (for the Windows app, the version shown in Settings).",
      "One message per problem is easier for us to follow than a reply that adds a second issue. If you are writing about a page, paste its URL — every note, topic and paper page has its own address.",
      "Support hours are Monday to Friday. We answer within " +
        `${SUPPORT_RESPONSE_DAYS} working days, and a message sent at the weekend is read on the next working day.`,
    ],
    links: [{ label: "Email {email}", to: "mailto:{email}" }],
  },
  {
    heading: "Signing in and your account",
    paragraphs: [
      "If you cannot sign in, use “Forgot password” on the sign-in page and follow the emailed link; the link is single-use and expires. You can sign in with either the email address on the account or your username.",
      "A username can be changed yourself in Settings. The email address is the account's identity and support changes it for you, because a change of address is also a change of who can recover the account.",
      "Deleting the account and its data is a request you can make from the data rights page, or by email. It is permanent: notes progress, quiz history and flashcards go with it.",
    ],
    links: [
      { label: "Sign in", to: "/auth" },
      { label: "Account settings", to: "/settings" },
      { label: "Your data rights", to: "/data-rights" },
    ],
  },
  {
    heading: "Plans, payments and refunds",
    paragraphs: [
      "The current prices are on the pricing page, and every paid plan starts with a " +
        `${TRIAL_DAYS}-day free trial. Checkout is handled by Stripe, which also takes the card details — Clutch Marks never stores them.`,
      "Cancel any time from “Manage billing” on the pricing page; you keep access until the end of the period you have paid for (or until the trial ends, if you cancel during it).",
      "Refunds are described in full in the refund policy. If you bought the app or a subscription through the Microsoft Store, Microsoft handles the payment and the refund — request it from your Microsoft account's order history, and we will help with anything the Store cannot answer.",
    ],
    links: [
      { label: "Plans & pricing", to: "/pricing" },
      { label: "Refund policy", to: "/refunds" },
    ],
  },
  {
    heading: "Downloads and the apps",
    paragraphs: [
      "The Windows installer and the Android APK are on the downloads page, each stamped with its own version. An app installed from the Microsoft Store updates through the Store; the standalone installer is replaced by downloading the newer file.",
      "If an install fails, tell us the Windows or Android version, the error text, and whether an older version was installed. Uninstalling the old copy first fixes most Windows upgrade failures.",
    ],
    links: [{ label: "Downloads", to: "/downloads" }],
  },
  {
    heading: "Content, marking and past papers",
    paragraphs: [
      "Found a mistake in a note or a question? Send the page URL and the sentence you think is wrong. Content reports go to the same inbox and are read by the people who can correct the note.",
      "If you disagree with an AI marking, use the claim action beside the mark point in the marked script — it records the dispute against that marking, which an email cannot do. Write to us instead if the claim button itself is missing or broken.",
      "The past-paper archive links each paper to the exam board's own page rather than hosting the file, so a paper or mark scheme that is missing from the board's site is theirs to fix, not ours. We will still take a report about a broken link.",
    ],
    links: [{ label: "Past papers", to: "/past-papers" }],
  },
  {
    heading: "Privacy and your data",
    paragraphs: [
      "The privacy notice says what we hold, why, who processes it and how long each category is kept. Requests to see, correct, export or delete your data are made from the data rights page and answered within 30 days.",
      "A parent or guardian asking about a student's account should write from the address on that account where possible; we will ask for enough to confirm the account before changing anything.",
    ],
    links: [
      { label: "Privacy policy", to: "/privacy" },
      { label: "Your data rights", to: "/data-rights" },
    ],
  },
  {
    heading: "If something goes wrong with support",
    paragraphs: [
      "If an answer has not resolved your problem, reply in the same email thread and say so — the thread keeps the history, and it is escalated to the person who owns that area.",
      "A complaint about how we handled your data can also be raised with the data protection regulator named in the privacy notice; the notice explains when and how.",
    ],
    links: [{ label: "Privacy policy", to: "/privacy" }],
  },
];

export const SUPPORT_FAQ: { q: string; a: string }[] = [
  {
    q: "How quickly will I get a reply?",
    a: `Within ${SUPPORT_RESPONSE_DAYS} working days, Monday to Friday. Include the account email and the page URL so the first reply can be an answer rather than a question.`,
  },
  {
    q: "I forgot my password — can you reset it for me?",
    a: "Use “Forgot password” on the sign-in page: the reset link goes to the account's own email address, and support cannot see or set a password.",
  },
  {
    q: "How do I cancel my subscription?",
    a: `Open “Manage billing” on the pricing page and cancel in Stripe's portal. You keep access until the end of the period you have paid for. A subscription bought through the Microsoft Store is cancelled in your Microsoft account.`,
  },
  {
    q: "Can I get a refund?",
    a: `The refund policy sets out the promise: a full refund of the first payment when it is asked for within ${TRIAL_DAYS} days of the charge. Purchases made through the Microsoft Store are refunded by Microsoft.`,
  },
  {
    q: "The Windows or Android app will not install. What do you need?",
    a: "Your Windows or Android version, the exact error, and whether an older copy was installed. Uninstalling the old version first clears most upgrade failures.",
  },
  {
    q: "Do you cover my subject and level?",
    a: "Notes, topic questions and past papers cover Cambridge IGCSE, AS and A2 and OxfordAQA International qualifications in Maths, Physics, Chemistry, Biology, Computer Science and English. The subjects page lists every qualification with its topics.",
  },
];

/** Replace the copy's tokens with the live values, for either renderer. */
export function fillSupportCopy(text: string, email: string): string {
  return text.replace(/\{email\}/g, email);
}
