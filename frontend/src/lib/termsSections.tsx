// The Terms of Service, as content.
//
// Kept out of `pages/Legal.tsx` so the page keeps its shell and the privacy
// notice keeps its own text untouched: the two documents have different owners,
// different versions and different tests, and editing one must never risk the
// other. `Legal.tsx` imports this array and renders it through its existing
// `LegalShell`.
//
// Two rules for editing:
//   • The legal entity comes from `SITE_LEGAL_NAME`, never a second literal —
//     AGENTS.md makes that the one place the company is named.
//   • Bump `TERMS_VERSION` in `lib/legal.ts` when the substance changes: signup
//     consent records the version a reader accepted, so a silent edit would
//     attribute new words to an old acceptance.
// Namespace import, not just the type: the Vite config bundle transforms this
// file's JSX with the classic runtime, so `React` has to be in scope there.
import * as React from "react";
import type { ReactNode } from "react";
import { Link } from "react-router-dom";
import { PRIVACY_CONTACT_EMAIL, PRIVACY_CONTACT_HREF } from "./legal";
import { SITE_LEGAL_NAME } from "./seoRoutes";

export interface TermsSection {
  heading: string;
  body: ReactNode;
}

/** The terms page's own opening paragraph, shared with the prerendered body. */
export const TERMS_INTRO = `Study honestly, keep your account to yourself, and don't share our materials outside the site — everything on Clutch Marks is watermarked and owned by ${SITE_LEGAL_NAME}. Break the rules and we may suspend your account.`;

const support = (
  <a href={PRIVACY_CONTACT_HREF}>{PRIVACY_CONTACT_EMAIL}</a>
);

export const TERMS_SECTIONS: TermsSection[] = [
  {
    heading: "Who we are, and what these terms cover",
    body: (
      <>
        <p>
          Clutch Marks is operated by <strong>{SITE_LEGAL_NAME}</strong> (“Clutch Marks”, “we”, “us”).
          These Terms of Service (the “Terms”) are a binding agreement between you and{" "}
          {SITE_LEGAL_NAME} and govern your access to and use of this website, its lessons, notes,
          quizzes, flashcards, past-paper index, AI marking and every other feature we offer (the
          “Service”).
        </p>
        <p>
          By creating an account, signing in, or using the Service you accept these Terms. If you do
          not accept them, do not use the Service. These Terms apply together with our{" "}
          <Link to="/privacy">Privacy Policy</Link> and our{" "}
          <Link to="/refunds">Refund Policy</Link>, which form part of them. Where those documents
          and these Terms disagree about money, the Refund Policy governs refunds; about personal
          data, the Privacy Policy governs.
        </p>
        <p>
          You must be old enough to enter into a contract where you live, or have a parent or
          guardian's permission to use the Service. If you are under 18, please involve them.
        </p>
      </>
    ),
  },
  {
    heading: "Your account",
    body: (
      <>
        <p>
          One account per person. Keep the details you give us accurate, keep your password to
          yourself, and do not let anyone else use your account. You are responsible for everything
          done through your account, whether or not you did it yourself.
        </p>
        <p>
          Tell us at {support} straight away if you think someone else has your password or your
          account has been used without you. Choose a username that does not impersonate another
          person, a teacher, an exam board or us, and that is not offensive; we may change or remove
          one that is.
        </p>
      </>
    ),
  },
  {
    heading: "Your licence to use Clutch Marks",
    body: (
      <>
        <p>
          While you comply with these Terms and pay any fee that applies to what you use, we grant
          you a personal, limited, non-exclusive, non-transferable and revocable licence to access
          the Service and its materials for your own study.
        </p>
        <p>
          That licence is for one person studying. It does not allow you to use the Service to teach
          a class or tutor commercially, to build or train a competing product, to provide the
          materials to a school or agency, or to resell access in any form. What the free tier
          includes may change; what a paid plan includes is described on the{" "}
          <Link to="/pricing">Pricing page</Link> at the time you buy it.
        </p>
      </>
    ),
  },
  {
    heading: "Our materials belong to Clutch Marks",
    body: (
      <>
        <p>
          Everything we make is owned by {SITE_LEGAL_NAME} or its licensors and is protected by
          copyright, database and other intellectual-property laws. That includes the lesson notes,
          revision notes and summaries, command-word guides, worked examples, diagrams and
          illustrations, quizzes, question banks, answer explanations, flashcards, the way the
          past-paper archive is organised and indexed, the software, the design, and the wording of
          every page.
        </p>
        <p>
          You may read, study and revise from our materials inside the Service. You may not copy,
          scrape, bulk-download, screenshot for distribution, republish, translate, sell, rent,
          upload elsewhere or feed into another product any substantial part of them, and you may
          not remove or obscure a watermark, credit line or copyright notice.
        </p>
        <p>
          Materials are watermarked and can be traced to the account that opened them. Sharing your
          account or distributing paid content can end in suspension without a refund and, where the
          law allows it, a claim for the damage caused. Access to a document is not ownership of it.
        </p>
      </>
    ),
  },
  {
    heading: "Past papers and other boards' material",
    body: (
      <>
        <p>
          Past papers, mark schemes, specifications, examiner reports and syllabus documents belong
          to the exam boards that publish them — Cambridge International, OxfordAQA, AQA, Pearson
          Edexcel and others — not to us. We claim no ownership of them, and we are not affiliated
          with, endorsed by or approved by any board.
        </p>
        <p>
          Our archive exists to help you find the right paper: it indexes papers and links to the
          board's own official pages, and where a paper or its details appear here the credit and the
          rights stay with the board. A file served from our own storage is inadvertent — it is not
          published by us as a claim of right, and it is not offered as a substitute for the board's
          official copy. If you own rights in something on this site and want it gone, write to{" "}
          {support} with the item and where it appears, and we will remove it promptly and without
          argument. We will not require you to justify the request beyond identifying the work and
          your interest in it.
        </p>
        <p>
          Always check the board's current specification and the board's own terms before relying on
          a paper, and use papers for your own revision only.
        </p>
      </>
    ),
  },
  {
    heading: "What you send us",
    body: (
      <>
        <p>
          You keep ownership of what you write — your answers, essays, notes, uploaded scripts and
          feedback. By sending it you give us a worldwide, non-exclusive, royalty-free licence to
          store, process, transmit and display it for as long as needed to run the Service: to mark
          your work, show your progress, answer your support request and improve the content. That
          licence lasts while your account exists and for the retention periods described in the{" "}
          <Link to="/privacy">Privacy Policy</Link>, and it ends when the material is deleted.
        </p>
        <p>
          Do not upload anything you do not have the right to share, anything containing another
          person's personal data, or anything unlawful. You are responsible for what you send. AI
          marking sends the text you submit to our AI provider to produce a result — do not paste
          personal details into an answer.
        </p>
      </>
    ),
  },
  {
    heading: "Acceptable use",
    body: (
      <>
        <p>You agree not to:</p>
        <ul className="list-disc pl-5 space-y-1">
          <li>scrape, crawl, bulk-download or systematically copy the Service or its materials;</li>
          <li>use bots, scripts or automation to earn XP, streaks or marks, or to defeat a rate limit;</li>
          <li>circumvent a paywall, a preview limit or any access control;</li>
          <li>share, sell, sublicense or lend your account or your sign-in details;</li>
          <li>attempt to access another person's account, data or files;</li>
          <li>upload malware, or do anything that overloads, disrupts or damages the Service;</li>
          <li>impersonate a person, a school, an exam board or us;</li>
          <li>
            use the Service to cheat in a live examination, coursework or assessment your school or
            board is supervising — we will cooperate with a board or school investigating that;
          </li>
          <li>reverse-engineer or attempt to extract the source of the Service, except where the law says you may;</li>
          <li>use our content to train, fine-tune or ground another model or product.</li>
        </ul>
      </>
    ),
  },
  {
    heading: "Payments, renewals and refunds",
    body: (
      <>
        <p>
          Prices, plan lengths and what each plan includes are shown on the{" "}
          <Link to="/pricing">Pricing page</Link>, and the price you agree to at checkout is the price
          that applies to that purchase. Payment is taken by our payment provider, Stripe; we do not
          see or store your full card details.
        </p>
        <p>
          Where a plan renews automatically, we say so at checkout, and you can stop the next renewal
          at any time from “Manage billing”. Cancelling stops future charges and your access
          continues until the end of the term you have already paid for. If a payment fails, is
          reversed or is charged back, access returns to the free tier unless and until it is settled.
          Prices may change for future terms; a change never alters a term you have already paid for.
        </p>
        <p>
          Our <Link to="/refunds">Refund Policy</Link> is part of these Terms and sets out the
          three-day refund promise and how to ask for it. If you think a charge is wrong, contact us
          before raising a chargeback — we can usually fix it faster.
        </p>
      </>
    ),
  },
  {
    heading: "Availability, changes and support",
    body: (
      <>
        <p>
          We work to keep the Service available and accurate, but we do not promise uninterrupted or
          error-free operation. We may carry out maintenance, change features, add or remove content,
          or withdraw a feature, and we may set limits on use to protect the Service and its users.
        </p>
        <p>
          If you find a mistake in a note, a question or an answer, tell us and we will look at it.
          Support, questions and complaints go to {support}; we aim to reply within a few working
          days.
        </p>
      </>
    ),
  },
  {
    heading: "No affiliation with exam boards",
    body: (
      <>
        <p>
          Cambridge International, OxfordAQA, AQA, Pearson Edexcel and the other examination boards
          named on this site are the trademark owners of those names. We use the names only to
          describe the syllabus a page covers. Nothing on the Service is approved, endorsed, sponsored
          or verified by any board, and no board is responsible for our content or for any result you
          get.
        </p>
      </>
    ),
  },
  {
    heading: "Disclaimers",
    body: (
      <>
        <p>
          The Service and its content are provided “as is” and “as available”. We do not promise a
          particular grade, a pass, an offer or any other outcome, and we do not promise that every
          page matches the current specification of a board or is free from mistakes.
        </p>
        <p>
          We are not a school, a college, an examination centre or a qualification provider, and
          nothing on the Service is professional, legal, financial or medical advice. Check anything
          that matters against the board's own published material and your school's guidance.
        </p>
      </>
    ),
  },
  {
    heading: "Limitation of liability",
    body: (
      <>
        <p>
          To the fullest extent the law allows, {SITE_LEGAL_NAME} is not liable for indirect,
          incidental, special, consequential or punitive loss, or for loss of profit, revenue,
          goodwill, opportunity, data or marks, however it arises and whether or not we were told it
          might.
        </p>
        <p>
          Our total liability arising out of or in connection with the Service or these Terms is
          limited to the amount you paid us for the Service in the twelve months before the event
          giving rise to the claim.
        </p>
        <p>
          Nothing in these Terms excludes or limits liability that cannot lawfully be excluded —
          including liability for fraud or fraudulent misrepresentation, for death or personal injury
          caused by our negligence, or any right you have under mandatory consumer law. If you are a
          consumer, you keep every right your local law gives you.
        </p>
      </>
    ),
  },
  {
    heading: "Indemnity",
    body: (
      <>
        <p>
          You agree to indemnify and hold {SITE_LEGAL_NAME}, its officers and its staff harmless from
          any claim, loss, liability and cost (including reasonable legal fees) arising from your
          breach of these Terms, your misuse of the Service, or material you upload that infringes
          someone else's rights or breaks the law.
        </p>
      </>
    ),
  },
  {
    heading: "Suspension and termination",
    body: (
      <>
        <p>
          We may suspend or end your access if you materially breach these Terms, if a payment is not
          made, if your use puts other users, the Service or us at risk, or if the law requires it.
          Where it is reasonable to do so we will tell you why first. You may stop using the Service
          and delete your account at any time.
        </p>
        <p>
          When access ends, your licence to use the materials ends immediately. We keep personal data
          for the periods set out in the <Link to="/privacy">Privacy Policy</Link>, and the sections
          of these Terms that by their nature should survive — ownership, disclaimers, limitation of
          liability, indemnity and governing law — continue to apply.
        </p>
      </>
    ),
  },
  {
    heading: "Copyright complaints and takedown",
    body: (
      <>
        <p>
          If you believe something on the Service infringes your rights, email {support} with: your
          name and contact details; a description of the work you own; the page or file where it
          appears; a statement that you have a good-faith belief the use is not authorised; a
          statement that the information is accurate and that you are the owner or authorised to act
          for them; and your signature (an email is enough).
        </p>
        <p>
          We act on valid notices promptly, usually within a few working days: we remove or disable
          the item, tell the person who supplied it where that is appropriate, and keep a record of
          the notice and the action. If you knowingly make a false or misleading complaint you may be
          liable for the loss it causes.
        </p>
      </>
    ),
  },
  {
    heading: "Governing law and disputes",
    body: (
      <>
        <p>
          These Terms are governed by the laws of the United States and of the state in which{" "}
          {SITE_LEGAL_NAME} is organised, without regard to conflict-of-laws rules.
        </p>
        <p>
          Before starting proceedings, write to {support} and give us 30 days to resolve the dispute.
          If we cannot, the courts located in that state have jurisdiction — except that, if
          mandatory consumer law gives you the right to bring a claim where you live, you may do so.
        </p>
      </>
    ),
  },
  {
    heading: "Changes to these terms",
    body: (
      <>
        <p>
          We may change these Terms. A material change gets a new version number and a notice in the
          app or by email before it takes effect, and the version you accepted is recorded with your
          account. Continuing to use the Service after the effective date means you accept the new
          version; if you do not accept it, stop using the Service and delete your account.
        </p>
        <p>
          This page shows the version and the date it was last updated. Earlier versions can be
          requested from {support}.
        </p>
      </>
    ),
  },
  {
    heading: "General",
    body: (
      <>
        <p>
          If a provision of these Terms is found unenforceable, the rest stays in force. A failure to
          enforce a provision is not a waiver of it. You may not assign or transfer your rights under
          these Terms; we may assign ours as part of a merger, acquisition or sale of assets. These
          Terms, the Privacy Policy and the Refund Policy are the entire agreement between us about
          the Service. Headings are for convenience only. Communications by email to the address on
          your account are treated as given in writing.
        </p>
      </>
    ),
  },
  {
    heading: "Contact us",
    body: (
      <>
        <p>
          Questions about these Terms, a request, or a complaint: {support}. We are{" "}
          {SITE_LEGAL_NAME}. For personal-data requests, the{" "}
          <Link to="/data-rights">data rights page</Link> is the fastest route.
        </p>
      </>
    ),
  },
];
