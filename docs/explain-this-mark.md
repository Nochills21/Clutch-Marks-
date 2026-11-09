# "Explain this mark"

A one-tap explanation of a single lost mark inside the AI Marker. Not a chat: the
browser sends a reference to an already-saved correction, and the worker reads
the question, the student's answer, the mark-scheme point and the examiner's
evidence from `ai_correction`. No free text reaches the model and no mark can be
changed.

## Surface

Each **MISS** row in the AI Marker's checklist (`SolvedPaperMarker`) and in the
saved-paper breakdown under **My marked papers** (`MarkedPapersHistory`) gets
**Explain this mark**. It opens `ExplainMarkDialog`, which shows three sections:
what the examiner saw, what the scheme wanted, and what to do next time. PASS
rows get nothing — their evidence already earned the mark. Both surfaces reuse
the same dialog and the same `auditRef` that the correction already carries, so
the explanation survives closing the marking dialog.

## Contract

```
POST ai-explain   { auditRef: uuid, questionIndex: int, pointIndex: int }
200               { explanation: { what_went_wrong, what_the_examiner_wanted,
                                   do_this_next_time }, model, cached }
400               stale/absent checklist, non-MISS point, bad indices
401               no/invalid token
403               plan_required
404               auditRef is not this caller's correction
429               rate_limited / ai_busy
502               ai_failed
503               plan check or rate limiter unavailable; no key
```

`auditRef` is the uuid the student already receives on every corrected paper,
and the existing mark-dispute flow already keys on it. The worker scopes the
lookup by `user_id`, so a non-owner gets 404 rather than confirmation that the
ref exists.

## Controls

- Plan gate: `has_active_plan` (admins exempt), checked server-side.
- Rate limit: `consume_rate_limit('ai_explain', uid, 20, 3600)`, fails closed.
- Dedupe: `sha256(auditRef|question|point|model)` in `ai_audit_log.input_hash`;
  a repeat tap returns `cached: true` and makes no model call.
- Audit: `action = 'mark_explanation'`, with `cost_cents` computed from Gemini's
  `usageMetadata` (the marker still writes 0).
- Output is plain React text, never HTML.

## Cost

Gemini 3.5 Flash-Lite, list price $0.30/M input and $2.50/M output. Measured
stored payloads average ~1,150 characters, so a call is roughly 800 input and
250 output tokens: **≈ $0.0009 (0.1¢)**. A full 20-question paper, about 50 MISS
taps, is ≈ 5¢; 10,000 explanations a month is ≈ $9.

The free tier is fine at launch scale (one request per tap). Enable billing if
`quota_exhausted` appears for `mark_explanation`, or if AI Studio's rate-limit
page shows marking plus explanations within ~20% of the daily cap.

## Deployment

```
node .freebuff/apply-sql-file.cjs supabase/migrations/20261107140000_ai_explain_action.sql --apply
"$BUN" .freebuff/redeploy-manage-accounts.cjs ai-explain
node .freebuff/probe-ai-explain.cjs
```

## `base.sql`

Regenerated and smoke-tested on 2026-11-08. The snapshot now carries
`ai_audit_log_action_check` **with** `mark_explanation` (and the index the
migration added), so a restore no longer recreates the CHECK without the value
— which would have made every explanation fail its audit insert. It also picked
up `profiles.theme` / `profiles.skin` from `20261107130000`. To repeat after a
schema change:

```
"$BUN" .freebuff/golden-dump.cjs && node .freebuff/smoke-base.cjs
```
