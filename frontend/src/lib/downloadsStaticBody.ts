/**
 * The build-time body for `/downloads`.
 *
 * The route is lazy-loaded, so before this existed the HTML a phone received was
 * an empty `<div id="root">`: the H1, both installer cards and the email gate all
 * waited for the React chunk. Lighthouse measured that wait as the LCP. This body
 * is written after `#root` (the same pattern as the study pages) and uses the
 * page's own utility classes, so the browser paints the real content from the
 * document response. `src/main.tsx` removes it immediately before React mounts.
 *
 * Only the initial (locked) state is rendered. A returning visitor whose device
 * already unlocked the gate still sees it for the same brief moment the React
 * page shows it while its effect reads storage.
 */
import { DOWNLOAD_APPS, type DownloadApp } from "./downloadsContent";
import { publicFooterLinksHtml } from "./publicNav";

const escapeHtml = (value: string) =>
  value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

const BUTTON_CLASS =
  "inline-flex shrink-0 items-center justify-center whitespace-nowrap rounded-md text-sm font-medium leading-none ring-offset-background transition-[color,background-color,border-color,box-shadow,transform] duration-150 active:scale-[0.985] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&amp;_svg]:pointer-events-none [&amp;_svg]:size-4 [&amp;_svg]:shrink-0 bg-primary text-primary-foreground hover:bg-primary/90 h-11 px-4 py-2 md:h-10";

const INPUT_CLASS =
  "flex h-11 w-full rounded-md border border-input bg-background px-3 py-2 text-base transition-[border-color,box-shadow] duration-150 ring-offset-background file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 md:h-10 md:text-sm";

const DOWNLOAD_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-download h-4 w-4" aria-hidden="true"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path><polyline points="7 10 12 15 17 10"></polyline><line x1="12" x2="12" y1="15" y2="3"></line></svg>`;

const SHIELD_ALERT_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-alert mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="M12 8v4"></path><path d="M12 16h.01"></path></svg>`;

const SHIELD_CHECK_ICON = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-shield-check h-3.5 w-3.5"><path d="M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z"></path><path d="m9 12 2 2 4-4"></path></svg>`;

const APP_ICONS: Record<DownloadApp["icon"], string> = {
  smartphone: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-smartphone h-5 w-5 shrink-0 text-primary"><rect width="14" height="20" x="5" y="2" rx="2" ry="2"></rect><path d="M12 18h.01"></path></svg>`,
  monitor: `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="lucide lucide-monitor h-5 w-5 shrink-0 text-primary"><rect width="20" height="14" x="2" y="3" rx="2"></rect><line x1="8" x2="16" y1="21" y2="21"></line><line x1="12" x2="12" y1="17" y2="21"></line></svg>`,
};

function appCard(app: DownloadApp): string {
  return `<div class="min-w-0 rounded-lg border bg-card text-card-foreground shadow-sm flex flex-col">
  <div class="flex flex-col space-y-1.5 p-6">
    <h3 class="font-semibold tracking-tight flex items-center gap-2 text-base">${APP_ICONS[app.icon]} ${escapeHtml(app.platform)}</h3>
    <p class="text-sm text-muted-foreground">v${escapeHtml(app.version)} · ${escapeHtml(app.meta)}</p>
  </div>
  <div class="p-6 pt-0 flex flex-1 flex-col gap-4">
    <p class="text-sm leading-relaxed text-muted-foreground">${escapeHtml(app.description)}</p>
    <div class="mt-auto space-y-2">
      ${app.warning ? `<p class="flex items-start gap-1.5 text-xs leading-relaxed text-muted-foreground">${SHIELD_ALERT_ICON}${escapeHtml(app.warning)}</p>` : ""}
      <a href="${escapeHtml(app.file)}" download="${escapeHtml(app.downloadName)}" class="${BUTTON_CLASS} w-full gap-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground focus-visible:ring-offset-2 focus-visible:ring-offset-background">${DOWNLOAD_ICON} ${escapeHtml(app.action)}</a>
      ${app.qr ? `<div class="flex items-start gap-3 rounded-lg border border-border/70 bg-muted/40 p-3">
        <img src="${escapeHtml(app.qr)}" alt="QR code that opens the Android download" width="96" height="96" class="h-24 w-24 shrink-0 rounded bg-white p-1">
        <div class="min-w-0 space-y-1 text-[11px] leading-relaxed text-muted-foreground">
          <p class="text-xs font-medium text-foreground">Scan to install on your phone</p>
          <p>Android asks you to allow installs from this source the first time — tap <strong>Allow</strong> in that prompt, then open the APK again.</p>
        </div>
      </div>` : ""}
      <p class="text-[11px] leading-relaxed text-muted-foreground">${escapeHtml(app.note)}</p>
    </div>
  </div>
</div>`;
}

export function downloadsBodyHtml(): string {
  const html = `<main class="exam-downloads mx-auto max-w-2xl space-y-6 py-6">
  <div>
    <a href="/" class="exam-inline-link mb-3">← Back to Clutch Marks</a>
    <h1 class="text-3xl font-bold tracking-tight">Downloads</h1>
    <p class="exam-downloads-lede text-muted-foreground mt-2">Get the Clutch Marks apps for Android and Windows, or take a printable formula sheet into your revision folder. Both use the same account as the site.</p>
    <nav aria-label="On this page" class="mt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-sm"><a href="#apps" class="exam-inline-link">Apps for Android &amp; Windows</a><a href="#formula-sheets" class="exam-inline-link">Formula sheets</a></nav>
  </div>

  <section id="apps" aria-labelledby="app-downloads-heading" class="scroll-mt-24 space-y-3">
    <div class="flex items-center justify-between gap-3">
      <h2 id="app-downloads-heading" class="text-lg font-semibold">Apps for Android &amp; Windows</h2>
    </div>
    <p class="text-sm text-muted-foreground">Pick your device — each button downloads that platform's installer straight from this page.</p>
    <div class="grid gap-4 sm:grid-cols-2">
${DOWNLOAD_APPS.map(appCard).join("\n")}
    </div>
  </section>

  <section id="formula-sheets" aria-labelledby="formula-sheets-heading" class="scroll-mt-24 space-y-3 pt-2">
    <div class="flex items-center gap-3">
      <h2 id="formula-sheets-heading" class="text-lg font-semibold">Formula sheets</h2>
      <span class="h-px flex-1 bg-border" aria-hidden="true"></span>
    </div>
    <p class="text-muted-foreground">Every formula, equation and must-recall fact worth memorising, on printable pages and matched to the right exam board: <strong>Cambridge</strong> for IGCSE Maths, Physics and Computer Science, <strong>Edexcel</strong> for AS/A2 Maths and Physics. Chemistry, Biology and English revision lives in the <a href="/notes" class="font-semibold text-primary underline decoration-primary/30 underline-offset-4">topic notes</a> for those subjects; every equation there carries its symbol key.</p>
  </section>

  <div class="min-w-0 rounded-lg border bg-card text-card-foreground shadow-sm">
    <div class="flex flex-col space-y-1.5 p-6">
      <h3 class="font-semibold tracking-tight text-lg">Get all 9 sheets</h3>
      <p class="text-sm text-muted-foreground">Enter your email to unlock all 9 sheets. We'll save the address and use it only to tell you when these sheets change — nothing else, and replying to any of those emails stops them.</p>
    </div>
    <div class="p-6 pt-0 space-y-3">
      <div class="space-y-1.5">
        <label class="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70" for="dl-email">Email</label>
        <input type="email" class="${INPUT_CLASS}" id="dl-email" placeholder="you@example.com" value="">
      </div>
      <button class="${BUTTON_CLASS} w-full gap-2">${DOWNLOAD_ICON} Show all 9 sheets</button>
      <p class="flex items-center gap-1.5 text-xs text-muted-foreground">${SHIELD_CHECK_ICON} No card, no marketing list, no third parties — see the <a href="/privacy" class="underline">privacy policy</a>.</p>
    </div>
  </div>

  <footer class="border-t border-border/60 pt-5">
${publicFooterLinksHtml()}
  </footer>
</main>`;
  // React's server output has no whitespace text nodes between block elements;
  // newlines here would make the HTML parser create nodes hydration cannot match.
  return html.replace(/>\s+</g, "><").trim();
}
