// Verification: verify the email configuration changes behave correctly.
// Headless test that drives the actual source code and asserts expected state.
import { existsSync, readdirSync, readFileSync } from "fs";
import path from "path";
import { describe, it, expect } from "vitest";
import { DOWNLOAD_APPS } from "./downloadsContent";
import { protectPublishedEmails } from "./publishedEmailHtml";
import { staticBodyHtml } from "./staticPageBodies";
import { supportBodyHtml } from "./supportStaticBody";

const RELEASE_ROOT = "https://github.com/Nochills21/Clutch-Marks-Releases/releases/download";

// The test runs from the repo root — use process.cwd() as the base.
const root = process.cwd();

const read = (p: string) => readFileSync(root + p, "utf8");

/**
 * Locate the built Legal chunk.
 *
 * Vite names chunks by content hash, so pinning the filename (the test used to
 * read `Legal-0_rAszy6.js`) made this fail the moment Legal.tsx — or anything it
 * imports — changed, even though the behaviour under test was fine. Find
 * whichever `Legal-*.js` the current build emitted instead.
 */
const legalChunkPath = () => {
  const dir = root + "/dist/assets";
  if (!existsSync(dir)) throw new Error("dist/assets is missing — run `npm run build` before the test suite");
  const file = readdirSync(dir).find((f) => /^Legal-.*\.js$/.test(f));
  if (!file) throw new Error("no Legal-*.js chunk in dist/assets — run `npm run build` before the test suite");
  return `${dir}/${file}`;
};

describe("Email configuration changes", () => {
  it("SITE.supportEmail re-exports the monitored mailbox from support.ts", () => {
    // The literal moved to @/lib/support so the crash boundary can read it
    // without importing site.ts (which builds strings from the subject
    // catalogue). The invariant is unchanged: one literal, one mailbox.
    const supportContent = read("/frontend/src/lib/support.ts");
    expect(supportContent).toContain('SUPPORT_EMAIL = "support@clutchmarks.study"');

    const siteContent = read("/frontend/src/lib/site.ts");
    expect(siteContent).toContain("supportEmail: SUPPORT_EMAIL");
    expect(siteContent).not.toContain("support@clutchmarks.study");
  });

  it("only support.ts hard-codes the address", () => {
    // Every other surface must read the shared constant: a literal here and a
    // literal there is how one page ends up publishing a different inbox.
    const roots = ["src", "frontend/src"];
    const allowed = new Set(["/frontend/src/lib/support.ts"]);
    const offenders: string[] = [];
    const walk = (rel: string) => {
      for (const entry of readdirSync(root + rel, { withFileTypes: true })) {
        if (entry.name === "node_modules" || entry.name === "dist") continue;
        const p = `${rel}/${entry.name}`;
        if (entry.isDirectory()) {
          walk(p);
          continue;
        }
        if (!/\.(tsx?|jsx?)$/.test(entry.name) || /\.test\./.test(entry.name)) continue;
        if (allowed.has(p)) continue;
        if (read(p).includes("support@clutchmarks.study")) offenders.push(p);
      }
    };
    for (const dir of roots) walk("/" + dir);
    expect(offenders, `hard-coded support address in ${offenders.join(", ")}`).toEqual([]);
  });

  // This used to count the literal address in Legal.tsx (three times). The PDPL
  // notice now takes it from @/lib/legal, which takes it from SITE.supportEmail,
  // because a compliance document that repeats its own contact address is how
  // one of them ends up wrong. The invariant is therefore the wiring: the page
  // must use the shared constant, and the shared constant must resolve to the
  // address asserted at the top of this file.
  it("the legal pages and the data-rights page use the shared support address", () => {
    const legalContent = read("/src/pages/Legal.tsx");
    expect(legalContent).toContain('from "@/lib/legal"');
    expect(legalContent).toContain("PRIVACY_CONTACT_HREF");
    expect(legalContent).toContain("PRIVACY_CONTACT_EMAIL");

    const shared = read("/frontend/src/lib/legal.ts");
    expect(shared).toContain("SUPPORT_EMAIL");

    const rightsContent = read("/src/pages/DataRights.tsx");
    expect(rightsContent).toMatch(/PRIVACY_CONTACT_(EMAIL|HREF)/);
  });

  it("AppSidebar.tsx opens the support page rather than a bare mailto", () => {
    // The shell used to fire a `mailto:` straight from the postage-stamp footer;
    // a student on a phone with no mail client got nothing. Support opens
    // /support, which carries the address and the answers — and no second
    // hard-coded address lives in the shell.
    const sidebarContent = read("/frontend/src/components/AppSidebar.tsx");
    expect(sidebarContent).toContain('href="/support"');
    expect(sidebarContent).not.toMatch(/mailto:[a-z0-9._%+-]+@/i);
  });

  it("a signed-out visitor can reach /support from every public page", () => {
    // The page used to be linked only from the signed-in sidebar, so a reviewer
    // reading /pricing or /downloads had no route to it at all.
    for (const path of ["/", "/pricing", "/privacy", "/terms", "/refunds", "/downloads"]) {
      expect(staticBodyHtml(path), path).toContain('href="/support"');
    }
  });

  it("no public page's static HTML leaves an address for Cloudflare to obfuscate", () => {
    // Measured live 2026-11-25: /privacy, /terms, /refunds and /data-rights
    // served "[email protected]" because Scrape Shield rewrote the address in
    // their prerendered bodies. The support page had the treatment; these did
    // not.
    for (const path of ["/support", "/pricing", "/privacy", "/terms", "/refunds", "/data-rights"]) {
      const html = staticBodyHtml(path);
      expect(html, `${path} still contains the plain address`).not.toContain("support@clutchmarks.study");
      expect(html, `${path} still contains a literal mailto:`).not.toMatch(/mailto:support/i);
    }
    // The two documents that actually name the mailbox keep it, readable.
    for (const path of ["/privacy", "/terms", "/refunds", "/data-rights"]) {
      expect(staticBodyHtml(path), `${path} lost the address`).toContain("support&#64;clutchmarks.study");
    }
  });

  it("protects the published address and nothing else", () => {
    // A blanket `@` rewrite would corrupt inline CSS and any address-shaped text
    // that is not ours, so the helper only touches the addresses we publish.
    expect(protectPublishedEmails("@media (min-width: 40rem) { .x { color: red } }")).toBe(
      "@media (min-width: 40rem) { .x { color: red } }",
    );
    expect(protectPublishedEmails("someone@example.com")).toBe("someone@example.com");
    const protectedOnce = protectPublishedEmails(
      '<a href="mailto:support@clutchmarks.study?subject=Hi">support@clutchmarks.study</a>',
    );
    expect(protectedOnce).toBe(
      '<a href="&#109;ailto:support&#64;clutchmarks.study?subject=Hi">support&#64;clutchmarks.study</a>',
    );
    // Idempotent: the support body is built with the same helpers and then
    // passes through the page shell.
    expect(protectPublishedEmails(protectedOnce)).toBe(protectedOnce);
  });

  it("the support page's static body writes the address so Cloudflare cannot obfuscate it", () => {
    // Cloudflare's Scrape Shield rewrites a plain address on the way out into a
    // `__cf_email__` span reading "[email protected]" — measured on the deployed
    // /support page on 2026-11-25. The prerendered body therefore writes the
    // `@` as an entity: the browser still renders the address (and decodes the
    // mailto), while the rewriter's text pattern does not match.
    const html = supportBodyHtml();
    expect(html).toContain("support&#64;clutchmarks.study");
    // The scheme is entity-written too: Cloudflare rewrites an href that says
    // `mailto:` even when the address inside is an entity.
    expect(html).toContain('href="&#109;ailto:support&#64;clutchmarks.study"');
    expect(html).not.toContain("support@clutchmarks.study");
    expect(html).not.toMatch(/mailto:support/);
  });

  it("No clutchmarks.com support email in frontend", () => {
    const siteContent = read("/frontend/src/lib/site.ts");
    expect(siteContent).not.toMatch(/support@clutchmarks\.com/);

    const legalContent = read("/src/pages/Legal.tsx");
    expect(legalContent).not.toMatch(/href="mailto:support@clutchmarks\.com"/);
  });

  it("welcome-email links the installers the downloads page ships", () => {
    const welcomeContent = read("/supabase/functions/welcome-email/index.ts");
    // The letter is built in Deno and cannot import the web bundle, so the two
    // versions are literals there and in `downloadsContent.ts`. This is the check
    // that keeps them together: a release that moves one and not the other sends
    // every new student a link that 404s.
    for (const app of DOWNLOAD_APPS) {
      // The page composes its URL from `version`; the letter keeps the number in
      // a literal beside the same release tag. Same version in both is the whole
      // invariant — the filenames and the tag are the ones this repo publishes.
      expect(app.file.startsWith(`${RELEASE_ROOT}/v${app.version}-downloads/`)).toBe(true);
      const constant = app.platform === "Android" ? "ANDROID_APP_VERSION" : "WINDOWS_APP_VERSION";
      expect(welcomeContent).toContain(`const ${constant} = "${app.version}"`);
    }
    // The URL shapes the letter builds from those versions, so the tag and
    // filename cannot drift while the number agrees.
    expect(welcomeContent).toContain(
      "/v${ANDROID_APP_VERSION}-downloads/clutchmarks-${ANDROID_APP_VERSION}-release.apk",
    );
    expect(welcomeContent).toContain(
      "/v${WINDOWS_APP_VERSION}-downloads/Clutch-Marks-Setup-${WINDOWS_APP_VERSION}.exe",
    );
    // The old line sent new students to the PWA ("add the site to your phone's
    // home screen"), which installs a browser shortcut rather than the app.
    expect(welcomeContent.toLowerCase()).not.toContain("home screen");
  });

  it("welcome-email function reads WELCOME_FROM_EMAIL env var", () => {
    // The deployed source, not backend/supabase/functions: that tree is a stale
    // copy the deploy script never reads, so a guard pointed at it proves
    // nothing about what ships.
    const welcomeContent = read("/supabase/functions/welcome-email/index.ts");
    expect(welcomeContent).toContain("WELCOME_FROM_EMAIL");
    expect(welcomeContent).toMatch(
      /const FROM = Deno\.env\.get\("WELCOME_FROM_EMAIL"\)/
    );
  });

  it("welcome-email replies to the monitored support inbox", () => {
    const welcomeContent = read("/supabase/functions/welcome-email/index.ts");
    expect(welcomeContent).toContain('SUPPORT_EMAIL = Deno.env.get("SUPPORT_EMAIL")');
    expect(welcomeContent).toContain("reply_to: SUPPORT_EMAIL");
    // Both bodies (student and parent) carry a contact line.
    const footers = welcomeContent.match(/write to \$\{SUPPORT_EMAIL\}/g) ?? [];
    expect(footers.length).toBe(2);
  });

  it("email-events function reads RESEND_WEBHOOK_SECRET env var", () => {
    const eventsContent = read("/supabase/functions/email-events/index.ts");
    expect(eventsContent).toContain("RESEND_WEBHOOK_SECRET");
    expect(eventsContent).toMatch(
      /const secret = Deno\.env\.get\("RESEND_WEBHOOK_SECRET"\)/
    );
  });

  it("the built Legal chunk can reach the support address", () => {
    // The notice no longer carries the address inline: it imports it from
    // @/lib/legal → SITE.supportEmail, so the literal ships in whichever shared
    // chunk the entry also pulls in. What matters for a reader is that the page
    // actually gets an address, so walk the Legal chunk's own imports and assert
    // it is reachable — this still fails if the address is dropped entirely.
    const seen = new Set<string>();
    const queue = [legalChunkPath()];
    let reachable = false;
    while (queue.length && !reachable) {
      const file = queue.pop() as string;
      if (seen.has(file)) continue;
      seen.add(file);
      const code = readFileSync(file, "utf8");
      if (code.includes("support@clutchmarks.study")) {
        reachable = true;
        break;
      }
      for (const match of code.matchAll(/from"\.\/([\w.@-]+\.js)"/g)) {
        queue.push(path.join(path.dirname(file), match[1]));
      }
    }
    expect(reachable, "no support address is reachable from the built Legal chunk").toBe(true);
  });
});
