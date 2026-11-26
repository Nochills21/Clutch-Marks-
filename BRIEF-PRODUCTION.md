# Clutch Marks desktop and Android: production-readiness brief

This file is separate from `BRIEF.md` because that file is the approved web-overhaul
brief. The product decisions here come from the already-approved `BRIEF-DESKTOP.md`
and `BRIEF-ANDROID.md`; this pass makes those builds shippable rather than redesigning
them.

## What it is

The existing Clutch Marks Windows desktop shell (Electron) and Android shell
(Capacitor 8) prepared for release: current release artifacts, a working release
check, fixed production blockers, a security review, and an honest launch checklist.

**For:** students revising on a Windows laptop or an Android phone, using the same
Supabase account and the same paid gates as the website.

**Success:** a current signed Android APK, a current Windows installer whose signing
state is stated accurately, and evidence that sign-in, study, offline behaviour, the
desktop shell and both dependency trees meet the release gates. Anything that needs
an owner-only secret is called out instead of being faked.

## Findings before work

- Android toolchain: JDK 21 and SDK 36 are present. `mobile/keystore/keystore.properties`
  and the release keystore are present. The existing 1.5.0 release APK is signed and
  passes identity, asset, deep-link and signature checks, but was built on 2026-11-07
  and is stale against the current web tree.
- Windows release configuration passes. The current 1.5.0 installer is unsigned;
  `verify:signature` reports `NotSigned`, and `verify:update-metadata` fails because
  the unsigned build has no `publisherName`. A trusted Authenticode certificate and
  the release token are not present on this machine.
- Current code gates: `npm run typecheck` exit 0, Vitest 1,013/1,013, native bridge
  21/21. Desktop source verification currently exits 1 with `spawn UNKNOWN`; that is
  a production blocker to diagnose, not a reason to weaken the gate.
- The weekly secret scan remains red on inert historical matches; no live credential
  is in the app bundle. Root `npm audit` reports three moderate advisories in the
  build-only `glob`/`minimatch` chain.

## Scope (v1)

- **Android release:** rebuild the signed release APK from the current tree; verify
  package, version, SDK levels, bundled assets, deep link and APK v2 signature. Build
  the signed AAB with the existing local Gradle toolchain, without new services.
- **Windows release:** rebuild the NSIS installer from the current renderer and run
  the packaged verification. Refresh an unsigned local build only; the signed path
  stays fail-closed until the owner supplies the certificate, password and release
  token.
- **Production blockers:** fix only defects found by the release checks, including
  the desktop verification harness, offline-cache cleanup on sign-out, and a clear
  session-expiry reason where the current flow still drops the student at login.
  Do not add new student features.
- **Security:** review secrets, dependency advisories, Electron bridge/protocol,
  Android exported components/permissions, and release metadata. Fix what is
  actionable here; record owner-only items.
- **Verification:** rerun the affected typecheck, unit, native, build, packaged and
  artifact checks. Record exact commands, counts and artifact hashes.
- **Launch:** update `LAUNCH-CHECKLIST-DESKTOP.md`, `HANDOVER-DESKTOP.md`,
  `HANDOVER-ANDROID.md` and a production handover with what ships, what is blocked,
  and how to roll back.

**Out of scope:** buying a code-signing certificate, publishing to Google Play or the
Microsoft Store, push notifications, new pages, database schema changes, a redesign,
iOS, new paid services, and per-user JavaScript error tracking.

## Design

Keep the Clutch Marks identity and both shells exactly as approved: dark luxe base,
gold signature, Fraunces + Inter + JetBrains Mono, iris desktop accent, glass rail and
dock, Android safe areas and 44 px+ touch targets. This pass does not restyle screens.
Any changed state (offline, signed out, update pending) must keep its text label,
contrast, focus ring and keyboard behaviour.

## Stack

React 18 + Vite 7 + TypeScript 5.8, Tailwind 3.4, shadcn/ui on Radix, React Router 7,
Supabase (Postgres/Auth/Storage/RLS), Stripe Checkout in the system browser, Electron
45.3 with electron-builder 26, Capacitor 8 with the existing Android project. No new
runtime dependency unless a release check cannot be done with the current toolchain.

## Integrations

Supabase, Stripe, Resend and Gemini stay as they are. No new service, account, secret
or database change. The Supabase publishable key remains the only client build value.

## Constraints and risks

- The live Supabase database is production. No schema change is part of this pass.
- The Android keystore is irreplaceable; it must not be printed, copied into the app,
  or regenerated. The release build reads it from the existing ignored properties file.
- Windows Authenticode needs a trusted PFX and a release-repo token that only the owner
  can supply. An unsigned build must never be described as signed or production-safe.
- The current working tree contains unrelated delivery work. Changes are limited to
  the files this pass needs and are not committed or pushed unless asked.
- Google sign-in on a physical Android phone needs the owner's device and account; the
  local deep-link and GoTrue exchange can be tested, but consent cannot be simulated.
- A new OV certificate can still have limited SmartScreen reputation; that is outside
  this repository's control.

## Assumptions (please check)

1. "Production ready" means release-grade local artifacts and honest blockers, not a
   public store submission. Store uploads and certificate purchase are owner actions.
2. Android distribution is the signed APK (and an AAB if the toolchain builds one);
   Play Console setup and its 12-tester requirement are not part of this pass.
3. The Windows installer may remain unsigned for local testing, with the signed pipeline
   still refusing to run without the three owner secrets.
4. No new paid service or error-tracking account is being added.
5. Existing approved scope for offline reads and queued flashcard reviews still applies;
   queued practice attempts remain out because the database has no user INSERT policy.
