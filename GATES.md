# Cloudflare Pages production target

Cloudflare Pages must serve the existing Vite build without losing the 872
prerendered study pages, must answer the same redirects and fallback shapes as
`vercel.json`, and must attach the Vercel security headers. The Vercel target
must keep building unchanged.

- [ ] G1: the Cloudflare worker config is exactly the Vercel config
  CHECK: node scripts/prepare-cloudflare-pages.cjs --check
  EXPECT: cloudflare pages: config matches vercel.json

- [ ] G2: redirects, fallback matching and headers behave as declared
  CHECK: node node_modules/vitest/vitest.mjs run --no-color frontend/src/lib/cloudflarePages.test.ts
  EXPECT: Test Files  1 passed

- [ ] G3: the app typechecks and the Cloudflare production build succeeds
  CHECK: node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json && node node_modules/typescript/bin/tsc --noEmit -p tsconfig.node.json && npm run build:cloudflare
  EXPECT: cloudflare pages: config matches vercel.json

- [ ] G4: Cloudflare Pages serves an asset first, falls back only where Vercel does, and keeps the headers
  CHECK: node scripts/probe-cloudflare-pages.cjs
  EXPECT: cloudflare pages: asset-first fallback, redirects and headers verified
