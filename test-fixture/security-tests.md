# Attack list for the test copy

Run every one of these against the **test** project. If the copy is stood up
correctly, a success here is a real finding — you cannot be misled by a live
student's data, and a mistake cannot delete a real account.

## 1. Answer-key extraction (the one that has been found before)

```
GET /rest/v1/questions?select=id,correct_option
GET /rest/v1/questions?select=*
```

Both must answer **42501**, using only the publishable key. `correct_option` is a
column-level restriction, so `select=*` must fail even though `select=id,stem`
succeeds. The admin path is `rpc/admin_quiz_questions` and requires AAL2.

## 2. RLS bypass by identity

For each of these, sign in as the seeded student, then as the seeded parent,
then anonymously, and repeat:

- `GET /rest/v1/profiles?select=email,username` — student must see only their
  own row; parent only their linked child; anon nothing.
- `GET /rest/v1/subscriptions` — only own rows.
- `PATCH /rest/v1/profiles?id=eq.<other-user>` — must change 0 rows.
- `PATCH /rest/v1/profiles?id=eq.<self>` with `email` — must be refused
  (`protect_profile_identity_fields`).

## 3. Privilege escalation

- `POST /rest/v1/user_roles` with `role: admin` as a student → refused.
- `PATCH /rest/v1/user_roles?user_id=eq.<self>` → refused by
  `enforce_user_roles_writer`.
- The seeded **admin** signs in with a password only (AAL1): every
  `/admin/*` read and every admin RPC must still refuse until a TOTP code is
  presented.

## 4. SQL injection through PostgREST

PostgREST parameterises values, so the interesting surface is **filters and
operator strings**, not `data`:

- `?username=eq.sam_1` — the underscore is a LIKE wildcard if any code builds
  an `ilike` from user input; confirm a handle like `sam_1` cannot match
  `samx1`.
- `?select=*,profiles(*)` chained embeds — must not widen what is readable.
- `?order=id;drop table questions--` — must 400, not execute.
- The RPCs that take text (`lookup_student_for_linking`,
  `set_my_username`, `link_student_by_email`) with quotes, semicolons and
  `%_` payloads — all must be refused or treated literally.

## 5. Object-level authorisation

- `/storage/v1/object/homework-uploads/<other-uid>/...` → 403. The bucket
  policy keys on `storage.foldername(name)[1] = auth.uid()`.
- `ai-correction` with `answerFiles` pointing outside the caller's folder → 403.
- `serve-material` for a `study-materials` file without a plan → `403 plan_required`.
  (A `past-papers` mark scheme is the exception: 200 for any signed-in account.)

## 6. Rate limits and cost

- Six `ai-correction` calls in an hour, then a seventh → 503 with the
  `rate_limit_events` row charged, **not** a `plan_required` card.
- Ten `billing` Checkout starts, then an eleventh → 503.
- Neither limit may fail open, and neither may be chargeable to another uid.

## 7. Payments

- `POST /functions/v1/billing` for the comped student (active row, **no**
  `stripe_subscription_id`) → must start Checkout, never `already_subscribed`.
- The same account's "Manage billing" must not call the portal (404
  `no_customer`).
- `stripe-webhook` with a forged or absent signature → 400, and no row written.

## 8. Transport and headers

- CSP present, `script-src 'self'`, no inline script; HSTS; COOP; no
  `X-Powered-By`.
- Login response is not cacheable and carries no token in a URL.

## 9. Destructive-surface check

- `TRUNCATE public.questions` with the publishable key and a student token →
  must fail. RLS does not filter TRUNCATE, so this is a GRANT check, not a
  policy check.
- `DELETE /rest/v1/questions` as a student → 0 rows.
