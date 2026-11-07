# Gates: "Explain this mark" v1

Scope: one-tap explanation of a lost mark inside the AI Marker, grounded server-side in the saved `ai_correction` row. Separate ledger on purpose — `GATES.md` is held by another task.

- [ ] EM1: the constraint migration is transactional and clean in a rollback dry run
  CHECK: node .freebuff/apply-sql-file.cjs supabase/migrations/20261107140000_ai_explain_action.sql && node -e "console.log('migration dry run: clean')"
  EXPECT: migration dry run: clean
  EVIDENCE: pending

- [ ] EM2: the prompt builder and parser pass their unit tests
  CHECK: node node_modules/vitest/vitest.mjs run frontend/src/lib/explainPrompt.test.ts && node -e "console.log('explain prompt: green')"
  EXPECT: explain prompt: green
  EVIDENCE: pending

- [ ] EM3: the app still type-checks
  CHECK: node node_modules/typescript/bin/tsc --noEmit -p tsconfig.app.json && node -e "console.log('typecheck: clean')"
  EXPECT: typecheck: clean
  EVIDENCE: pending

- [ ] EM4: the live constraint accepts the new action, the worker is deployed gated, and it refuses anonymous callers
  CHECK: node .freebuff/probe-ai-explain.cjs
  EXPECT: ai-explain: probe passed
  EVIDENCE: pending

- [ ] EM5: the dialog and button are wired into the MISS branch and nothing else
  CHECK: node .freebuff/check-explain-wiring.cjs
  EXPECT: explain wiring: ok
  EVIDENCE: pending
