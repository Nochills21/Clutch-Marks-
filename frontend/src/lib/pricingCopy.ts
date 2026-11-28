/**
 * The pricing page's copy that both the page and the prerendered document use.
 *
 * The feature list and the intro are read from here by `pages/Pricing.tsx`, and
 * `pricingBodyHtml()` turns the plan snapshot, the same feature list and the
 * page's own FAQ into crawlable text. Every figure is quoted from `plans.ts` —
 * nothing below hardcodes money, so regenerating `plans.generated.ts` moves the
 * prices on the page and in the prerendered HTML together.
 */
import { TRIAL_DAYS } from "./legal";
import { FAQ_ITEMS } from "./seoRoutes";
import { PLAN_ROWS, money, perMonthOf, planById, savingsVsMonthly, totalOf } from "./plans";

export const PLAN_FEATURES = [
  "Everything unlocked",
  "All levels: IGCSE, AS Level & A2 Level",
  "Every lesson, note, quiz & flashcard deck",
  "AI marking of your handwritten scripts",
  "AI study planner",
  "Flashcards & smart revision",
];

/** The page's own opening sentence, used by the page and the static body. */
export const PRICING_INTRO = "Every past paper is free once you sign in — all six subjects, IGCSE to A2, with timed practice and marking. The paid plans unlock the rest: every lesson, note and quiz, the AI marker for your own scripts, and the study planner. Every paid plan starts with a free trial, and you can cancel any time.";

const escapeHtml = (value: string) =>
  value.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/** "every month", "every 3 months", "every year" — the billing interval, in words. */
function termLabel(months: number): string {
  if (months === 1) return "every month";
  if (months === 12) return "every year";
  return `every ${months} months`;
}

/**
 * The pricing page as crawlable text: the plan table, what full access includes,
 * the trial and cancellation rules, and the FAQ the page renders.
 *
 * The FAQ is the same array that becomes the FAQPage structured data, so a
 * crawler reading the static body and a crawler reading the markup are told the
 * same prices. Answers are the page's, not a paraphrase.
 */
export function pricingBodyHtml(): string {
  const rows = PLAN_ROWS.map((plan) => {
    const perMonth = plan.priceTotal > 0 ? `${perMonthOf(plan)}/month` : "$0";
    const billed = plan.priceTotal > 0 ? `${totalOf(plan)} ${termLabel(plan.months)}` : "free forever";
    const note = plan.description ? escapeHtml(plan.description) : "";
    return `      <tr><td style="padding:.3rem 1rem .3rem 0"><strong>${escapeHtml(plan.name)}</strong></td><td style="padding:.3rem 1rem .3rem 0">${escapeHtml(perMonth)}</td><td style="padding:.3rem 1rem .3rem 0">${escapeHtml(billed)}</td><td style="padding:.3rem 0;opacity:.75">${note}</td></tr>`;
  }).join("\n");

  const savings = ["quarterly", "annual"]
    .map((id) => planById(id))
    .filter((plan): plan is NonNullable<typeof plan> => plan !== null)
    .map((plan) => {
      const save = savingsVsMonthly(plan);
      return save ? `      <li style="margin:0 0 .25rem">${escapeHtml(plan.name)}: ${escapeHtml(save.label)}/month less than the monthly plan (${save.percent}% off).</li>` : "";
    })
    .filter(Boolean)
    .join("\n");

  const faq = FAQ_ITEMS.map(
    (item) =>
      `    <h3 style="font-size:1rem;margin:1.25rem 0 .25rem">${escapeHtml(item.q)}</h3>\n    <p style="margin:0 0 .75rem">${escapeHtml(item.a)}</p>`,
  ).join("\n");

  return `    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">Plans and prices</h2>
    <table style="border-collapse:collapse;font-size:.95rem">
      <thead><tr><th style="text-align:left;padding:.3rem 1rem .3rem 0">Plan</th><th style="text-align:left;padding:.3rem 1rem .3rem 0">Rate</th><th style="text-align:left;padding:.3rem 1rem .3rem 0">Billed</th><th style="text-align:left;padding:.3rem 0">Includes</th></tr></thead>
      <tbody>
${rows}
      </tbody>
    </table>
    ${savings ? `<ul style="margin:1rem 0 1.5rem;padding:0 0 0 1.1rem">\n${savings}\n    </ul>` : ""}
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">What a paid plan unlocks</h2>
    <ul style="margin:0 0 1.5rem;padding:0 0 0 1.1rem">
${PLAN_FEATURES.map((feature) => `      <li style="margin:0 0 .25rem">${escapeHtml(feature)}</li>`).join("\n")}
    </ul>
    <p style="margin:0 0 1rem">Every paid plan starts with a ${TRIAL_DAYS}-day free trial with full access: nothing is charged during it, and cancelling before it ends costs nothing. Payment is handled by Stripe by card or Apple Pay; the free plan (past papers, one preview note per level and browsing every level) needs no card. See the <a href="/refunds" style="color:inherit">refund policy</a> for what happens when a payment is taken at the end of a trial.</p>
    <h2 style="font-size:1.15rem;margin:1.5rem 0 .5rem">Frequently asked questions</h2>
${faq}
    <p style="margin:1.5rem 0 0">Prices are in US dollars. Read the <a href="/terms" style="color:inherit">terms of service</a> and the <a href="/privacy" style="color:inherit">privacy policy</a>, or browse <a href="/subjects" style="color:inherit">every subject and level</a>.</p>`;
}
