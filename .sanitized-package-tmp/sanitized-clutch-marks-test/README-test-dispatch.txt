TEST DISPATCH — sanitized Clutch Marks build
---------------------------------------------
This archive is the sanitized/test version only.

What it is:
- dist-sanitized/  -> the sanitized static build
- test-fixture/    -> an empty test env template (.env.test.example)

What it is NOT:
- Not the real production app.
- Not connected to the real Clutch Marks Supabase project.
- Not carrying a real Supabase URL, project id, publishable key, or secret key.

Runtime Supabase target for this build:
- The sanitized build only knows about the TEST Supabase host:
    snrcwcgcwklppwcqondu.supabase.co
- If a required env value is missing, the client falls back to:
    http://127.0.0.1:54321

Do not paste real Clutch Marks credentials into this build. If someone fills in
the env file, that becomes the backend it talks to — so keep it pointed at the
test project/fixture, or leave it empty.

If your friend is smoke-testing, the safest first check is:
- serve dist-sanitized/ locally
- open a few pages
- confirm sign-in/auth paths do not accidentally reach the real project

