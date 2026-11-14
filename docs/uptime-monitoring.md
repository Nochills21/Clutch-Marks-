# Uptime and route-error alerts

`/downloads` and `/auth` are the two public routes a release must keep working.
The scheduled workflow `.github/workflows/uptime.yml` loads both every five
minutes and turns a failure into a GitHub issue (or a comment on the existing
issue), mentioning the repository owner. The next green run closes the issue.

## What counts as a failure

- a non-200 response, including a 5xx or an access challenge
- a redirect away from the requested route
- a body without the route's rendered markers
  (`data-prerender-body="downloads"` and `Clutch Marks apps` for the download
  page; `Log In or Sign Up` for sign-in)
- a missing `Content-Security-Policy` or `Strict-Transport-Security` header
- a timeout after 20 seconds

The markers matter: a 200 response can still be a maintenance page, an error
page, or a stale shell. Checking only the status would call those healthy.

## Run it by hand

```bash
npm run monitor:uptime
node scripts/uptime-check.cjs --self-test
```

`UPTIME_BASE_URL` overrides the default `https://clutchmarks.study`, for example
when checking a preview:

```bash
UPTIME_BASE_URL=https://your-preview.vercel.app npm run monitor:uptime
```

The self-test starts a local server and proves three cases: a healthy response,
an HTTP error, and a 200 response with the expected marker missing.

## Turning it on

The workflow must be committed to the default branch before GitHub can schedule
it. Once it is on `main`, check the Actions tab for the first run and use **Run
workflow** to test the alert path without waiting for the timer. The repository
owner needs GitHub notifications enabled for issues; the alert mentions them
explicitly.

`UPTIME_BASE_URL` is optional. Set it under **Settings → Secrets and variables →
Actions → Variables** only when the production origin changes. A manual dispatch
can also pass a `base_url` input, which is useful for a deliberate negative test
against a known-bad URL.

## Limits

- GitHub schedules are best-effort and can be delayed by several minutes. This is
  not a paging service and does not replace an external monitor with an on-call
  route.
- GitHub pauses scheduled workflows after 60 days without repository activity.
  A commit or a manual run wakes it again.
- The check runs from GitHub's network and verifies the public HTML shell. It
  does not sign in, call Supabase, or prove a real user's session works.
- It catches route-level errors (down, error page, missing shell, lost headers),
  not individual JavaScript exceptions in a visitor's browser. Per-user
  exception tracking needs a browser error tracker such as Sentry with its own
  DSN and CSP entry.
