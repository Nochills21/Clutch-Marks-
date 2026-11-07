# Maintenance deploys and Cloudflare Pages deploy hooks

**Status: documentation only. No deploy hook was created, no deployment was
made, and no DNS or custom-domain setting was changed.**

The maintenance switch is a build-time constant, so every maintenance toggle
needs a new build. This document separates:

1. the path that works today — manual Direct Upload with Wrangler;
2. the deploy-hook path — available only after a **new Git-connected Pages
   project** exists;
3. the maintenance-on/off checklist and rollback.

## Short version

- `MAINTENANCE_MODE` lives in `frontend/src/lib/maintenance.tsx` and is compiled
  into the bundle. There is no runtime switch.
- The current `clutchmarks` Pages project is **Direct Upload**. It has no Git
  source and Cloudflare does not allow converting Direct Upload to Git
  integration, so it cannot use a Pages deploy hook.
- **Today:** build `dist` with `npm run build:cloudflare`, deploy it with
  `wrangler pages deploy --branch main`, and verify the deployment.
- **Deploy hook:** requires a new Git-connected Pages project. A deploy hook
  builds the selected Git branch's HEAD; it does not upload a local `dist`.
- With Git integration, a push to the production branch normally deploys
  automatically. A deploy hook is only needed when automatic deployments are
  disabled, or when you deliberately need to rebuild the same commit. Do not
  push and call the hook, or the commit may build twice.
- The maintenance page is deliberately `index, follow`. Do not add `noindex` as
  part of a routine maintenance toggle; that is a separate SEO decision.
- Never put the deploy-hook URL in the repository, client code, logs or
  screenshots. It is an unauthenticated bearer URL.

## Current project: no usable deploy-hook path

| Item | State |
|---|---|
| Project | `clutchmarks` |
| Integration | Direct Upload; Git provider: none |
| Production branch | No production deployment yet; use explicit `--branch main` |
| Deploy hook | Not available on this project |
| Current origin | Vercel, behind Cloudflare; see `cloudflare-cutover.md` |
| Maintenance source | `frontend/src/lib/maintenance.tsx` |
| Maintenance page | `src/pages/Maintenance.tsx`; intentionally indexable |

Cloudflare's Direct Upload documentation states that a project created with
Direct Upload cannot be switched to Git integration later; a new project is
required. A Cloudflare deploy hook builds a branch from a Git-connected project,
so the current project has no branch for a hook to build.

Do not create a hook on a new project and assume it updates the live domain. A
new project serves a different `pages.dev` hostname and needs its own custom
domain cutover. Until that cutover, the current Direct Upload project is the only
one serving the live domain.

References:

- <https://developers.cloudflare.com/pages/get-started/direct-upload/>
- <https://developers.cloudflare.com/pages/get-started/git-integration/>
- <https://developers.cloudflare.com/pages/configuration/deploy-hooks/>

## Working today: manual Direct Upload

Use this path for the current project until the hosting cutover changes it.

### Maintenance on

1. Start from a clean tree. Do not ship unrelated uncommitted changes with a
   maintenance toggle.

   ```sh
   git status --short
   git rev-parse --short HEAD
   ```

2. Set the switch to `true`:

   ```sh
   # frontend/src/lib/maintenance.tsx
   export const MAINTENANCE_MODE = true;
   ```

3. Confirm the diff is only the maintenance change:

   ```sh
   git diff -- frontend/src/lib/maintenance.tsx
   ```

4. Build the Pages production shape. `CF_PAGES_BRANCH=main` is important: it
   makes `deploymentEnvironment()` produce the production build, not the
   noindex preview build.

   ```sh
   CF_PAGES=1 CF_PAGES_BRANCH=main npm run build:cloudflare
   ```

5. Run the Pages worker probe:

   ```sh
   node scripts/probe-cloudflare-pages.cjs
   ```

6. Deploy explicitly to the production branch. `npm run deploy:cloudflare` does
   not pass `--branch`, so Wrangler infers it from the current Git branch; on a
   feature branch or a detached HEAD that creates a preview deployment, not a
   production one. Pass `--branch main` explicitly.
   (The build shape is decided at build time by `CF_PAGES_BRANCH`, so an
   inferred branch changes the deployment environment, not the bundle.)

   ```sh
   npx wrangler pages deploy dist --project-name clutchmarks --branch main
   ```

7. Record the deployment id, branch and source from:

   ```sh
   npx wrangler pages deployment list --project-name clutchmarks
   ```

8. Verify the live custom domain in a real browser. If the domain is still on
   Vercel, a bare `curl` may receive a Vercel `429` challenge; that is not a
   Pages deployment result. Check for:
   - the heading “Under maintenance”;
   - no application/auth UI mounted;
   - the expected certificate and no redirect loop;
   - the custom domain has no accidental `X-Robots-Tag: noindex`;
   - the page's meta robots policy is the approved one (currently `index,
     follow`).

`https://clutchmarks.pages.dev` itself carries `X-Robots-Tag: noindex,
nofollow` from the worker. Do not use that header to judge the custom domain.

### Maintenance off

Repeat the same steps with `MAINTENANCE_MODE = false`, then verify the real app:

```sh
CF_PAGES=1 CF_PAGES_BRANCH=main npm run build:cloudflare
node scripts/probe-cloudflare-pages.cjs
npx wrangler pages deploy dist --project-name clutchmarks --branch main
npx wrangler pages deployment list --project-name clutchmarks
```

`--branch main` selects the production environment. The `CF_PAGES_BRANCH=main`
prefix above only shapes the locally built bundle; the deploy command is what
puts it in production.

After deployment:

- Load a real study route in a browser, not just `/`.
- Run the route-health sweep against the Pages host when maintenance is off.
- Sign in, use Google sign-in, request a password reset and restore a session.
- Check one quiz and one Stripe Checkout return.
- Confirm canonical URLs, `robots.txt`, `sitemap.xml` and the indexable robots
  policy.
- Keep the previous maintenance deployment id available for rollback.

### Direct Upload caveat

Direct Upload has no Git provenance. The build is whatever is in `dist` on the
machine doing the upload. Before production:

- record the exact commit and `git status`;
- do not deploy from a dirty tree unless the dirty state is intentionally the
  artifact being shipped;
- keep the previous deployment id and, for a retry, the exact `dist` artifact.

The browser-facing SEO build must be `CF_PAGES_BRANCH=main`. A preview build is
`noindex, nofollow` on every page. Use `CF_PAGES_BRANCH=preview` only for a
noindex preview verification.

## Future: Git-connected project with a deploy hook

This is the workflow the hook is designed for, but it requires a new Pages
project. It is not a configuration change you can apply to the current
Direct Upload project.

### Prerequisites

- The Cloudflare build target is committed to the branch the hook will build
  (`package.json` has `build:cloudflare`; `cloudflare/_worker.js`,
  `scripts/prepare-cloudflare-pages.cjs`, the SEO environment handling and the
  app changes are in the same commit). It is not enough that they exist in a
  local working tree.
- The branch is pushed to GitHub.
- A new Pages project exists, connected to that Git repository.
- The new project has the production branch set to `main` and the real public
  build variables configured.
- The custom domain is not attached until the cutover runbook says so.

Suggested project example: `clutchmarks-git`. The current `clutchmarks` project
stays untouched until the domain cutover.

### Project settings

| Setting | Value |
|---|---|
| Git repository | the repository containing this code |
| Production branch | `main` |
| Build command | `npm run build:cloudflare` |
| Build output directory | `dist` |
| Node version | `22` (or `20`; the repo requires `>=20`) |
| `VITE_SUPABASE_URL` | public Supabase URL |
| `VITE_SUPABASE_PUBLISHABLE_KEY` | public publishable key |
| `VITE_SITE_URL` | `https://clutchmarks.study` |
| `VITE_PLAUSIBLE_DOMAIN` | optional, same value as production |
| `VITE_API_URL` | optional, same value as production |

Do not set `CF_PAGES_BRANCH` manually in the Pages project. Cloudflare injects
it for the build; `main` produces the production shape.

### Create the hook

1. Cloudflare dashboard → Workers & Pages → the **new Git-connected** Pages
   project.
2. Settings → Builds & deployments → Deploy hooks → Add deploy hook.
3. Name it for the purpose, for example `maintenance-main`.
4. Branch to build: `main`. A non-production branch would create a preview, not
   a production deployment.
5. Copy the URL immediately. Store it in a password manager or GitHub Actions
   secret as `CLOUDFLARE_PAGES_DEPLOY_HOOK`. Do not commit it, paste it into a
   document, or put it in a `VITE_*` variable.
6. If automatic deployments are enabled for `main`, decide:
   - use automatic deployments and **do not** call the hook; or
   - disable automatic deployments and use the hook as the sole trigger.
   Doing both creates duplicate builds.

### Trigger

The hook builds the current HEAD of the selected branch. It does not deploy a
local `dist`.

```sh
# The URL is supplied from the environment; never inline it in a repo file.
curl -fsS -X POST "$CLOUDFLARE_PAGES_DEPLOY_HOOK" \
  -o .freebuff-tmp/pages-hook-response.json \
  -w 'HTTP %{http_code}\n'
```

A `2xx` response only means the trigger was accepted. Confirm a deployment was
actually created and built:

```sh
npx wrangler pages deployment list --project-name <new-project>
```

Use the dashboard build log if the deployment fails. Do not assume the hook
succeeded because the HTTP request returned `200`.

### Maintenance-on checklist for the Git project

- [ ] `git status --short` is clean except the intended toggle.
- [ ] `MAINTENANCE_MODE = true`.
- [ ] `CF_PAGES=1 CF_PAGES_BRANCH=main npm run build:cloudflare` passes locally.
- [ ] `node scripts/probe-cloudflare-pages.cjs` passes.
- [ ] Commit only the maintenance change and push to `main`.
- [ ] Wait for CI to pass (`CI` workflow) before treating the commit as
      deployable.
- [ ] Trigger the hook only if automatic deployments are disabled; otherwise
      let the push-triggered build run.
- [ ] Freeze other `main` commits until the deployment completes; the hook
      builds the branch HEAD, not a pinned SHA.
- [ ] Confirm the deployment's branch, environment and commit SHA.
- [ ] Verify “Under maintenance” in a browser on the custom domain.
- [ ] Keep the previous production deployment id.

### Maintenance-off checklist for the Git project

- [ ] `MAINTENANCE_MODE = false`.
- [ ] Local production build and worker probe pass.
- [ ] Commit, push, CI passes.
- [ ] Trigger the hook only if automatic deployments are disabled.
- [ ] Confirm the deployment SHA is the intended commit.
- [ ] Load `/` and a study route; no maintenance heading.
- [ ] Run route health against the Pages host/custom domain.
- [ ] Verify sign-in, Google sign-in, password reset, session restore, one quiz,
      one Stripe Checkout return and billing portal.
- [ ] Verify canonicals, `robots.txt`, `sitemap.xml`, indexable robots and no
      `X-Robots-Tag: noindex` on the custom domain.
- [ ] Keep the previous maintenance deployment id for rollback.

## Rollback

### Before deploying

Record the current production deployment id, branch, commit SHA and the exact
`dist`/build-source state. For a maintenance toggle, the safest rollback target
is the **previous deployment**, not a new build from a reverted tree.

### If a maintenance deploy is bad

1. Stop triggering builds.
2. In the Pages project, roll back to the previous known-good deployment if the
   dashboard offers it for that project.
3. If rollback by deployment is unavailable, revert the maintenance commit,
   push, and allow the normal trigger (auto-deploy or hook) to build the
   reverted HEAD.
4. Verify the old outcome — maintenance page or app — in a browser.
5. Do not change DNS as part of a maintenance rollback.

### If the hook builds the wrong commit

The hook does not pin a commit. A later push to the branch changes what it
builds. Stop, identify the deployment SHA, and either:

- deploy the intended commit through a controlled branch/merge and trigger
  again, or
- roll back to the previous deployment.

Do not send repeated hooks as a substitute for fixing the branch head.

### If the hook URL is exposed

Delete/recreate the deploy hook in the Pages dashboard, update the secret, and
confirm the old URL no longer triggers builds. The hook is unauthenticated; the
URL is the credential.

## What not to do

- Do not try to add a deploy hook to the current Direct Upload project.
- Do not create a new Git project and attach the custom domain as part of a
  maintenance toggle; use `cloudflare-cutover.md`.
- Do not call a maintenance hook and an auto-deploy for the same push.
- Do not use a preview-branch hook for a production maintenance toggle.
- Do not expose the hook URL in the repo, chat, logs or screenshots.
- Do not change the intentional `index, follow` maintenance policy as part of a
  toggle. A noindex maintenance build is a separate SEO decision.
- Do not deploy a dirty Direct Upload `dist` and call it the commit.

## Decision matrix

| Need | Current Direct Upload project | New Git-connected project |
|---|---|---|
| Toggle maintenance now | Manual Wrangler deploy | Requires new project/cutover |
| Deploy on push | No | Yes, if automatic deployments are on |
| Explicit rebuild of a commit | Rebuild and upload manually | Deploy hook POST |
| Deploy hook available | No | Yes |
| Custom domain | Current Vercel origin | Needs its own cutover |
| Preview noindex | `--branch preview` upload | Non-production branch build |

## Related docs

- `docs/cloudflare-pages.md` — Pages build, worker and headers.
- `docs/cloudflare-cutover.md` — custom-domain cutover and rollback.
- `docs/android-google-signin.md` — maintenance-off Android test builds.
- `frontend/src/lib/maintenance.tsx` — the source switch.
- `src/pages/Maintenance.tsx` — the maintenance page and its intentional robots
  policy.
