# Custom-domain cutover — Vercel to Cloudflare Pages

**Status: PLAN ONLY. No DNS record, nameserver, Pages custom-domain or Vercel
domain setting has been changed by this document.** Every DNS mutation below is
a separate, owner-approved change window.

Date: 2026-11-07.

## Decision

Move the apex `clutchmarks.study` (and its `www` redirect) from the Vercel
frontend to the existing Cloudflare Pages project `clutchmarks`.

The zone is already active on Cloudflare nameservers, so this is **not** a
nameserver or registrar migration. It is a swap of the apex and `www` origin
records, with rollback to the Vercel values captured immediately before the
change.

Recommended sequence: **cut the hosting over while the site is still in
maintenance**, then make a separate maintenance-off launch release. That keeps
a DNS/origin failure separate from an application-release failure. If the owner
wants a single launch cutover instead, all application and auth checks below
become pre-cutover gates, and the rollback window is the same.

Do not use the obsolete nameserver steps in `deploy-vercel-render.md` §B or
`domain-launch-runbook.md`; those pages predate the current Cloudflare zone.

## Current state (verified 2026-11-07)

| Item | Current state |
|---|---|
| Nameservers | `brady.ns.cloudflare.com`, `faye.ns.cloudflare.com` — Cloudflare zone is active |
| Apex and `www` | Proxied through Cloudflare; origin is still Vercel (`X-Vercel-Id` / `X-Vercel-Mitigated` in responses) |
| Public browser | `https://clutchmarks.study/` loads the maintenance page ("Under maintenance — Clutch Marks") |
| `curl` without a browser | Vercel returns `429 Too Many Requests` with a Vercel challenge; this is not proof the user-facing site is down |
| Maintenance robots | The maintenance page deliberately advertises `index, follow`; do not change it as part of a maintenance toggle. A noindex maintenance build is a separate SEO decision. |
| Pages project | `clutchmarks`; Git provider: none (direct upload) |
| Pages deployments | Only `preview` and `preview-health`; **no production (`main`) deployment** |
| Pages production host | `https://clutchmarks.pages.dev/` currently returns `404` |
| Pages custom domains | `wrangler pages project list` shows only `clutchmarks.pages.dev`; confirm in the dashboard that no custom domain is pending |
| API | `api.clutchmarks.study` is a CNAME to the Render service; a 20-second `/healthz` probe timed out, so re-check before cutover |
| Email DNS | MX, `send` MX/SPF, `resend._domainkey`, `_dmarc` resolve; preserve all of them |
| Auth | Supabase Site URL and redirect allow-list already use `https://clutchmarks.study` and `www`; same origin after cutover |
| Stripe | `SITE_URL` is already `https://clutchmarks.study`; no Stripe domain setting changes |
| Repo target | Cloudflare build scripts are in the working tree but not on `origin/main`; the Pages project is not Git-connected |

The public DNS cannot reveal a proxied record's origin. The rollback target
must therefore come from an exported Cloudflare DNS snapshot, not from this
table or from the older runbooks.

### Known values that must not be assumed

The old docs list Vercel apex A records `216.198.79.1` and `64.29.17.1`, but
that is historical. `cname.vercel-dns.com` currently resolves to
`66.33.60.34` and `76.76.21.164`; those are not necessarily the apex records
either. Public DNS returns Cloudflare proxy addresses for the apex and `www`,
not the Vercel origin.

The snapshot is authoritative. Do not reconstruct the rollback from memory.

## Non-goals and hard constraints

- Do not change nameservers. The zone is already on Cloudflare; moving it back
  to Vercel would also affect email and the API.
- Do not touch `api`, `_domainconnect`, MX, SPF, DKIM, DMARC or CAA records.
- Do not delete the Vercel project, its deployment, or the Pages project.
- Do not attach the Pages custom domain until the DNS snapshot exists.
- Do not treat the maintenance page's deliberate `index, follow` policy as a
  cutover bug. A noindex maintenance build is a separate SEO decision; do not
  change it as part of a maintenance toggle.
- Do not use a bare `curl` success/failure as the rollback verdict. Vercel's
  bot challenge makes an otherwise healthy site answer `429` to some clients.
- Do not commit a Cloudflare API token or a DNS export.

## Preflight gates

All gates must pass before the first DNS or custom-domain change. Stop and
reschedule rather than skipping a gate.

### P0 — Owner, window and rollback authority

- [ ] Owner approves the 30–60 minute window and names the rollback decision
      maker.
- [ ] Announce that the site remains in maintenance for the window.
- [ ] Confirm the Vercel project and maintenance deployment are still live.
- [ ] Confirm who can edit Cloudflare DNS, Pages custom domains and Vercel
      domains.

### P1 — Exact DNS snapshot

- [ ] Export every DNS record in the `clutchmarks.study` zone through the
      Cloudflare dashboard (DNS → Export) or a scoped API token.
- [ ] Store the export encrypted outside the repository. It contains public DNS
      values, but it is still operational data.
- [ ] Record `type`, `name`, `content`, `proxied`, `ttl` and `priority` for
      every record, including:
      - apex A/AAAA/CNAME records;
      - `www`;
      - `api`;
      - `_domainconnect`;
      - `CAA`;
      - apex MX;
      - `send` MX and TXT;
      - `resend._domainkey` TXT;
      - `_dmarc` TXT;
      - any other verification TXT records.
- [ ] Confirm the apex/www records currently point at Vercel. Do not infer the
      unproxied values from `nslookup`; proxied records return Cloudflare IPs.
- [ ] Confirm the proxy status of each web record. The snapshot must preserve
      the exact current status on rollback, even if an older doc says
      "DNS-only".

Useful API shape, with the token supplied through a local secret store and
never written to the repo:

```sh
# Read-only; requires a scoped CLOUDFLARE_API_TOKEN.
curl -sS \
  -H "Authorization: Bearer $CLOUDFLARE_API_TOKEN" \
  "https://api.cloudflare.com/client/v4/zones/b5964f0c9a7c36cb2019e30d833b30b6/dns_records?per_page=100"
```

Store the raw JSON, not a hand-edited summary. If the Cloudflare connector is
signed out, use the dashboard export instead; do not guess.

### P2 — Production Pages deployment, before any custom domain

- [ ] Freeze and record the exact production tree. Either commit the Cloudflare
      build target and the intended app state, or record the direct-upload
      provenance. `origin/main` does not currently contain the
      `build:cloudflare` scripts.
- [ ] Ensure the production build has the real public environment:
      `VITE_SITE_URL=https://clutchmarks.study`, the public Supabase URL/key and
      the optional Plausible domain. Do not put secrets in `VITE_*`.
- [ ] Build with `CF_PAGES_BRANCH=main`, not `preview`:
      `CF_PAGES=1 CF_PAGES_BRANCH=main npm run build:cloudflare`.
- [ ] Verify the production build's SEO shape. The build must be a production
      build, not a preview build: `/` and the study pages carry the intended
      robots directive, not `noindex, nofollow`. If maintenance remains on, the
      maintenance page keeps its deliberate `index, follow`; do not change that
      as part of the cutover. If maintenance is off, expect `index, follow` and
      the production canonical.
- [ ] Deploy to the Pages production branch:
      `npx wrangler pages deploy dist --project-name clutchmarks --branch main`.
      This makes `clutchmarks.pages.dev` live; it does not touch the custom
      domain.
- [ ] Verify `https://clutchmarks.pages.dev/` returns the expected maintenance
      or app page; the worker must still return `X-Robots-Tag: noindex, nofollow`
      on `*.pages.dev`.
- [ ] Run `node scripts/probe-cloudflare-pages.cjs` and the Cloudflare Pages
      tests.
- [ ] If maintenance is off, run the route-health sweep against the production
      host. If maintenance is on, do not treat a route-health pass as proof:
      the maintenance page can satisfy the current classifier. Use the
      maintenance-off QA preview or add the maintenance guard first.
- [ ] Check the Pages deployment list: exactly one production deployment on
      `main`, plus the existing previews.

Do not proceed if the build is a preview build. A preview build is
`noindex, nofollow` on every page, and the custom domain would become
non-indexable.

### P3 — Custom domains and certificates

- [ ] In Pages → `clutchmarks` → Custom domains, add
      `clutchmarks.study` and `www.clutchmarks.study`.
- [ ] Stop before accepting any automatic DNS overwrite. P1 must already be
      complete.
- [ ] Wait for both domains to show **Active** and for Cloudflare's certificate
      to be issued.
- [ ] Verify the expected target is `clutchmarks.pages.dev`.
- [ ] Do not change apex/www DNS yet.

### P4 — `www` redirect is ready

- [ ] Add a Cloudflare redirect rule for
      `www.clutchmarks.study/*` → `https://clutchmarks.study/$1`, preserving the
      query string, before switching `www`.
- [ ] Cloudflare Single Redirects can return `301`/`302`; use `301` unless the
      owner requires the current Vercel `308` method semantics. If `308` must
      be preserved, implement the host check in `cloudflare/_worker.js` and
      deploy the worker before the DNS switch.
- [ ] Test the rule while `www` still points at Vercel: the browser should land
      on the apex maintenance page, not a second copy of the app.
- [ ] Verify no redirect loop between Cloudflare and Pages.

### P5 — Maintenance and SEO

- [ ] Decide explicitly: cut over under maintenance, or wait until the
      maintenance-off launch.
- [ ] Confirm the intended maintenance robots policy. The current code
      deliberately uses `index, follow`; do not add noindex as part of a routine
      maintenance toggle. If the owner wants a temporary noindex for a cutover,
      treat that as a separate, reviewed SEO change.
- [ ] Confirm the production Pages build's `/` and study pages have the
      intended robots directive; custom-domain pages must not inherit the
      worker's `X-Robots-Tag` (that header is for `*.pages.dev` only).
- [ ] Confirm canonical URLs and sitemap still use `https://clutchmarks.study`.

### P6 — Vercel challenge is understood

- [ ] Reproduce the current `429` with a bare `curl` and confirm a real browser
      still reaches the maintenance page. This was true on 2026-11-07.
- [ ] Decide whether the Vercel challenge is intentional. If it is not,
      disable it in Vercel before cutover so a rollback is healthy for
      non-browser clients.
- [ ] If it is intentional, record that rollback verification is
      browser-based. Do not "fix" a rollback by disabling security controls
      without the owner's decision.
- [ ] Confirm Vercel Deployment Protection is off (the repo's documented state)
      and that the maintenance page is publicly reachable.

### P7 — Auth, payments, API and email

- [ ] Supabase Auth Site URL is `https://clutchmarks.study`; redirect allow-list
      contains `https://clutchmarks.study/**` and
      `https://www.clutchmarks.study/**`.
- [ ] Google OAuth Authorized JavaScript origin contains exactly
      `https://clutchmarks.study`; the origin does not change in this cutover.
- [ ] Stripe `SITE_URL` is `https://clutchmarks.study`; Checkout and the billing
      portal still build same-origin return URLs.
- [ ] `api.clutchmarks.study/healthz` returns `ok` (retry with a longer timeout;
      a Render free instance may cold-start).
- [ ] `api` DNS and proxy status are unchanged.
- [ ] Resend sends and inbound mail still work; MX/SPF/DKIM/DMARC are unchanged.
- [ ] Cloudflare Email Routing is not enabled in a way that replaces the
      existing apex MX.
- [ ] CAA records still allow the CA Cloudflare uses for the Pages certificate.

## Cutover sequence (future, only after P0–P7)

### 1. Stage Pages

1. Deploy the production `main` branch to Pages as in P2.
2. Confirm `clutchmarks.pages.dev` serves the expected build.
3. Keep Vercel serving the custom domain.

### 2. Attach the custom domains

1. Add apex and `www` in Pages custom domains.
2. Wait for **Active** status and certificates.
3. Do not change DNS yet.

### 3. Prepare `www`

1. Enable the `www` redirect rule.
2. Verify it against the still-Vercel `www` origin.
3. Confirm the destination is the apex, preserving path and query.

### 4. Switch `www`

1. Change the `www` record to the Pages target
   (`clutchmarks.pages.dev`), proxied, with the same TTL policy as the zone.
2. Keep `api`, `_domainconnect`, MX, TXT and CAA untouched.
3. Verify `https://www.clutchmarks.study/...` redirects to the apex with the
   path and query preserved.

If the existing `www` record is a CNAME to Vercel, change only that CNAME. If it
is an A/AAAA pair, replace it with the Pages custom-domain CNAME or the target
Cloudflare shows. Do not copy a target from a blog post or an older runbook.

### 5. Switch the apex

1. In Cloudflare DNS, replace the apex A/AAAA/CNAME records that point at
   Vercel with the Pages custom-domain target. Cloudflare supports CNAME
   flattening at the apex, so a proxied `CNAME @ → clutchmarks.pages.dev` is
   normally the clean shape.
2. Leave `api`, `_domainconnect`, MX, TXT and CAA unchanged.
3. Purge the Cloudflare cache for `clutchmarks.study/*`.
4. Do not delete the old values; they are in the P1 snapshot and in the Vercel
   project.

Cloudflare Pages may have created the DNS record when the custom domain was
attached. If so, verify that it is the only apex web record and that the old
Vercel A/AAAA records are gone. Do not leave both paths live.

### 6. Verify before closing the window

- [ ] NS still `brady.ns.cloudflare.com` / `faye.ns.cloudflare.com`.
- [ ] Apex returns `200` with `Server: cloudflare` and a `CF-RAY`.
- [ ] No `X-Vercel-Id` or `X-Vercel-Mitigated` remains on the apex.
- [ ] Browser shows the maintenance page (or the app if this is a launch
      cutover).
- [ ] `www` redirects to the apex; no redirect loop and no duplicate app.
- [ ] `/homework` → `/quizzes` 301.
- [ ] A real prerendered study URL returns its own canonical, not the fallback.
- [ ] An unknown URL returns 404; `/spa-fallback.html` is not indexed.
- [ ] `robots.txt`, `sitemap.xml` and canonicals use `clutchmarks.study`.
- [ ] The custom domain does **not** carry `X-Robots-Tag: noindex`; the
      maintenance page keeps its approved meta robots policy (currently
      `index, follow`).
- [ ] CSP, HSTS, COOP, `X-Frame-Options` and `Permissions-Policy` are present.
- [ ] `api.clutchmarks.study/healthz` still answers.
- [ ] Email DNS still resolves; send a test message.
- [ ] Browser console is clean. The current Vercel challenge produces an inline
      CSP console error; that should disappear once Pages serves the origin.
- [ ] If maintenance is off: sign in, Google sign-in, password reset, session
      restore, one quiz, one Stripe Checkout return and the billing portal.
- [ ] If maintenance is off: run route health and the full SEO checks on the
      custom domain.

### 7. Observation and launch

- Keep the maintenance page and Vercel origin available for the rollback
  window (at least 24 hours is prudent).
- After the rollback window and owner approval, deploy the maintenance-off
  release as a separate Pages production deployment.
- That launch has its own gates: route health, auth, payments, email, SEO and
  analytics. A failure there should normally be fixed by redeploying
  maintenance rather than by rolling DNS back, unless the Pages origin itself
  is failing.
- See [maintenance-deploy-hook.md](./maintenance-deploy-hook.md) for the
  maintenance toggle and deployment workflow.

## Rollback

### Rollback triggers

Roll back if any of these persists after a short retry:

- apex returns a Pages error, wrong site, certificate error, or a redirect loop;
- `www` does not redirect or serves a duplicate app;
- auth/session or password-reset flows break on the custom domain;
- the API, email or another preserved DNS name breaks;
- the custom domain is unexpectedly `noindex` or the canonical/sitemap is
  wrong;
- the owner decides the risk is unacceptable.

If the failure happens **before** any DNS change, simply remove the Pages custom
domains and leave the site on Vercel. No rollback traffic window is needed.

### Rollback steps

1. **Stop.** Announce the rollback and record the failing URL, timestamp,
   browser/network and response headers.
2. **Restore the apex exactly from the P1 snapshot.** Restore every apex web
   record with its original `content`, `proxied` and `ttl`. Do not use values
   from this document when they disagree with the snapshot.
   - If the snapshot had A records, recreate the exact A records.
   - If it had a CNAME, recreate the CNAME.
   - If the current state was proxied, restore it proxied; if it was DNS-only,
     restore DNS-only.
3. **Restore `www` exactly from the snapshot.** The historical target is
   `cname.vercel-dns.com`, but the snapshot wins. Restore its proxy status too.
4. **Restore any other record touched by the cutover.** `api`,
   `_domainconnect`, CAA, MX and TXT should not have been touched; compare the
   zone against the snapshot and fix any drift.
5. **Remove the Pages custom domains** for `clutchmarks.study` and
   `www.clutchmarks.study` so they do not keep claiming the hostnames. Keep the
   Pages project and deployment for a retry.
6. **Purge Cloudflare's cache** for `clutchmarks.study/*`. The old records are
   proxied; allow up to the record TTL (commonly 300 seconds) for recursive
   resolvers. A browser hard-refresh may be needed.
7. **Verify with a real browser**, because Vercel may challenge non-browser
   clients:
   - the maintenance page loads at the apex;
   - `www` reaches the apex redirect;
   - response headers include Vercel's `X-Vercel-Id` again;
   - the certificate is valid;
   - `api`, email and auth endpoints are unaffected.
8. **Confirm no nameserver change is needed.** The zone remains on Cloudflare.
   Do not switch nameservers to Vercel as part of a frontend rollback; that
   would put the whole zone, including email and the API, on a different
   authority and create a much longer outage.
9. **Postmortem.** Record which gate failed, why, and what must change before a
   retry. Keep the Pages production deployment and the P1 export.

### Rollback timing

- Cloudflare is already authoritative, so an apex record restore is visible to
  Cloudflare almost immediately.
- Proxied DNS is normally cached for up to 300 seconds by recursive resolvers;
  browser and OS caches can add time.
- There is no registrar/nameserver propagation in this plan.
- HSTS does not prevent the switch: both Vercel and Pages serve valid HTTPS.
  Do not lower HSTS as a rollback shortcut.

## Explicitly deferred

- Nameserver changes (not needed; already Cloudflare).
- Registrar transfer.
- Moving `api` off Render.
- Changing Supabase/Google/Stripe origins (the origin stays the same).
- Deleting Vercel or the Pages project.
- Any DNS edit in this planning task.

## Open items / blockers

1. **Exact DNS export unavailable in this session.** The Cloudflare connector
   required sign-in. P1 must be completed from the dashboard or a scoped API
   token before any change.
2. **The maintenance page is intentionally indexable.** Do not change its
   robots policy as part of a routine toggle; a noindex maintenance build is a
   separate SEO decision.
3. **No Pages production deployment exists.** The production branch must be
   deployed and verified first.
4. **The Pages project is direct-upload and uncommitted.** `origin/main` does
   not contain the Cloudflare build target. Commit the intended production
   tree, or record the direct-upload artifact, before cutover.
5. **Vercel challenge.** Browser access works; bare curl gets 429. Decide
   whether that is intentional and make the rollback check browser-based if it
   stays.
6. **`api.clutchmarks.study/healthz` timed out at 20 seconds.** Retry with a
   longer timeout (Render free-tier cold start) and confirm before cutover.
7. **Confirm no pending Pages custom domain** in the dashboard before adding
   apex/www.

## References

- `docs/cloudflare-pages.md` — Pages target, build, worker and preview rules.
- `docs/deploy-vercel-render.md` — historical Vercel/Render wiring; its §B
  nameserver step is superseded.
- `docs/infrastructure.md` — platform inventory; its "DNS authority is Vercel"
  statement is historical.
- `docs/domain-launch-runbook.md` — older domain launch notes; marked
  superseded.
