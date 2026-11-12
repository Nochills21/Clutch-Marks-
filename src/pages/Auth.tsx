// Login + signup (student or parent), with password policy and breach check.
// Anyone signs in with their email *or* their username: a username is traded
// for a session server-side by the `login-with-username` edge function, which
// verifies the password and never hands the account's email back to the client.
// Optional parent email at signup auto-links the child to that parent account
// (instant if it exists, queued if not). Students may also claim a username at
// signup — it becomes their login handle and leaderboard name; the auth trigger
// normalises it to lower case and suffixes a name someone already has, so the
// signup itself can never fail on `profiles_username_unique_idx`.
// Includes a forgot-password flow.
import { useEffect, useRef, useState } from "react";
import { useNavigate, useSearchParams, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { PasswordInput } from "@/components/ui/password-input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { useToast } from "@/hooks/useToast";
import { isDesktopShell } from "@/lib/desktopShell";
import { ThemeToggle } from "@/components/ThemeToggle";
import { SEOHead } from "@/components/SEOHead";
import { postLoginPath } from "@/lib/returnTo";
import { captureAttribution, getAttribution, trackSignup } from "@/lib/analytics";
import { PASSWORD_RULES_TEXT, validatePassword, isBreachedPassword } from "@/lib/passwordPolicy";
// One submit at a time, and never a silent one: the 1-second timestamp throttle
// this replaced discarded a retry without a request or a message.
import { createLoginAttemptGate } from "@/lib/loginAttempt";
// Usernames are login handles, so their shape is shared with account settings
// and the database: one definition in @/lib/username, not three copies.
import { USERNAME_MAX, USERNAME_RE, USERNAME_RULES, normalizeUsername } from "@/lib/username";
import { buildSignupConsent } from "@/lib/legal";
import { fetchEnabledProviders, signInWithGoogle, signInWithGoogleCredential, NO_PROVIDERS } from "@/lib/oauthProviders";
import { mountGoogleButton } from "@/lib/googleIdentity";
import { NATIVE_AUTH_ERROR_KEY, isNativeApp, startNativeGoogleSignIn } from "@/lib/nativeAuth";
import { sanitizeErrorMessage } from "@/lib/net";
// The password step is not the last step for an account with a second factor:
// GoTrue hands back an AAL1 session and the admin console (and every admin write)
// stays shut until a code is verified here.
import { listTotpFactors, readAssurance } from "@/lib/mfa";
import { TotpCodeForm } from "@/components/TwoFactor";
import { ArrowLeft, Sparkles, Mail } from "lucide-react";
import { BrandMark } from "@/components/BrandMark";
import { SiteCopyright } from "@/components/SiteCopyright";
import { ForgotPasswordDialog } from "@/components/ForgotPasswordDialog";

/** Google's mark, inline: the brand guidelines forbid recolouring it, so it is
 *  drawn at its own size inside the button rather than using a shared icon. */
function GoogleMark() {
  return (
    <svg viewBox="0 0 18 18" aria-hidden="true" className="h-4 w-4">
      <path fill="#4285F4" d="M17.64 9.2c0-.64-.06-1.25-.16-1.84H9v3.48h4.84a4.14 4.14 0 0 1-1.8 2.72v2.26h2.92c1.7-1.57 2.68-3.88 2.68-6.62Z" />
      <path fill="#34A853" d="M9 18c2.43 0 4.47-.8 5.96-2.18l-2.92-2.26c-.81.54-1.84.86-3.04.86-2.34 0-4.32-1.58-5.03-3.7H.96v2.33A9 9 0 0 0 9 18Z" />
      <path fill="#FBBC05" d="M3.97 10.72a5.41 5.41 0 0 1 0-3.44V4.95H.96a9 9 0 0 0 0 8.1l3.01-2.33Z" />
      <path fill="#EA4335" d="M9 3.58c1.32 0 2.5.45 3.44 1.35l2.58-2.58C13.46.9 11.43 0 9 0A9 9 0 0 0 .96 4.95l3.01 2.33C4.68 5.16 6.66 3.58 9 3.58Z" />
    </svg>
  );
}

export default function Auth() {
  const [loading, setLoading] = useState(false);
  // Held across renders: a submit is ignored only while another is still
  // unanswered, so a retry after an error is never swallowed.
  const attempt = useRef(createLoginAttemptGate()).current;
  const { toast } = useToast();
  const navigate = useNavigate();
  // Set by AppLayout when it bounces a signed-out visitor here; sanitised on
  // the way out so a crafted link cannot turn sign-in into an open redirect.
  const [searchParams] = useSearchParams();

  // Persist first-touch UTM attribution (blog links etc.) before signup.
  useEffect(() => {
    captureAttribution();
  }, []);

  // Social sign-in is only offered when the auth server says the provider is
  // configured — a button that always errors is worse than no button.
  const [providers, setProviders] = useState(NO_PROVIDERS);
  const [socialLoading, setSocialLoading] = useState(false);
  // Google's own button renders into this slot. When Identity Services cannot load (a
  // blocked script, or the origin missing from the OAuth client) the styled button below
  // takes over and uses the redirect flow, which still works.
  const googleSlotRef = useRef<HTMLDivElement>(null);
  const [googleFallback, setGoogleFallback] = useState(false);
  // Inside the APK, GIS cannot run (Google refuses OAuth in a WebView), so the
  // button starts the redirect handshake in Chrome instead. The hook that
  // finishes it is installed in main.tsx by installNativeAuthBridge().
  const nativeApp = isNativeApp();
  useEffect(() => {
    let cancelled = false;
    fetchEnabledProviders().then((p) => { if (!cancelled) setProviders(p); });
    return () => { cancelled = true; };
  }, []);

  // The ID token comes from Google's own button; the auth server verifies its signature,
  // audience and nonce, so nothing here decides who the student is.
  const handleGoogleCredential = async (credential: string, nonce: string) => {
    const error = await signInWithGoogleCredential(credential, nonce);
    if (error) {
      toast({
        title: "Google sign-in failed",
        description: "Please use your email and password instead.",
        variant: "destructive",
      });
      return;
    }
    navigate(postLoginPath(searchParams.get("next")), { replace: true });
  };

  // A failed native return lands back on /auth with the reason in sessionStorage.
  useEffect(() => {
    if (!nativeApp) return;
    const message = window.sessionStorage.getItem(NATIVE_AUTH_ERROR_KEY);
    if (!message) return;
    // Kept briefly: a reload of /auth must not lose the reason, and the phone
    // harness reads this key as evidence that the code reached GoTrue.
    window.setTimeout(() => window.sessionStorage.removeItem(NATIVE_AUTH_ERROR_KEY), 20_000);
    toast({
      title: "Google sign-in failed",
      description: sanitizeErrorMessage(message),
      variant: "destructive",
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nativeApp]);

  // Mounted once per provider state: initialize() is global to GIS, so re-running it on
  // every render would re-render the button while the student is using it.
  useEffect(() => {
    if (nativeApp || isDesktopShell()) return;
    const element = googleSlotRef.current;
    if (!providers.google || !element) return;
    let cancelled = false;
    setGoogleFallback(false);
    void mountGoogleButton(element, {
      credential: (credential, nonce) => {
        void handleGoogleCredential(credential, nonce);
      },
    }).then((mounted) => {
      if (!cancelled && !mounted) setGoogleFallback(true);
    });
    return () => {
      cancelled = true;
      element.replaceChildren();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [providers.google]);

  // The native handshake leaves the WebView for Chrome; success comes back as a
  // deep link, so this only reports a failure to even start the flow.
  const handleNativeGoogle = async () => {
    if (socialLoading) return;
    setSocialLoading(true);
    const error = await startNativeGoogleSignIn();
    if (error) {
      setSocialLoading(false);
      toast({
        title: "Google sign-in unavailable",
        description: sanitizeErrorMessage(error),
        variant: "destructive",
      });
    }
  };

  const handleGoogle = async () => {
    if (socialLoading) return;
    setSocialLoading(true);
    const error = await signInWithGoogle();
    // On success the browser navigates to Google, so this only runs on failure.
    if (error) {
      setSocialLoading(false);
      toast({ title: "Google sign-in unavailable", description: "Please use your email and password instead." });
    }
  };

  const [loginIdentifier, setLoginIdentifier] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  // Set when the password was accepted but the session still owes a TOTP code.
  const [mfaFactorId, setMfaFactorId] = useState<string | null>(null);

  // Set only when the signup succeeded but the project requires the student to
  // confirm their email first: the account exists, there is no session yet, so
  // the form has to hand over to a state that says what to do next.
  const [awaitingConfirmation, setAwaitingConfirmation] = useState<string | null>(null);
  const [signupEmail, setSignupEmail] = useState("");
  // PDPL and contract: account creation is the moment consent is given, so the
  // tick is part of the form and the accepted Terms/Privacy versions are stored
  // with the account (see
  // supabase/migrations/20261008120001_pdpl_consent_export_and_requests.sql).
  const [consentAccepted, setConsentAccepted] = useState(false);
  const [signupPassword, setSignupPassword] = useState("");
  const [signupUsername, setSignupUsername] = useState("");
  const [fullName, setFullName] = useState("");
  const [parentEmail, setParentEmail] = useState("");
  const [role, setRole] = useState<string>("student");

  const GENERIC_LOGIN_ERROR = "Invalid email/username or password";


  // Username sign-in: the edge function resolves the identifier, checks the
  // password against the auth server and returns only a session. There is no
  // client-side fallback that guesses an email — guessing is an account
  // enumeration vector and can't be rate-limited from the browser.
  const signInWithUsername = async (
    identifier: string,
    password: string,
  ): Promise<{ ok: boolean; throttled: boolean }> => {
    const { data, error } = await supabase.functions.invoke("login-with-username", {
      body: { identifier, password },
    });
    const status = (error as { context?: { status?: number } } | null)?.context?.status;
    if (status === 429) return { ok: false, throttled: true };
    const accessToken = (data as { access_token?: string } | null)?.access_token;
    const refreshToken = (data as { refresh_token?: string } | null)?.refresh_token;
    if (error || !accessToken || !refreshToken) return { ok: false, throttled: false };
    // Persist the session exactly as a password grant would have.
    const { error: sessionError } = await supabase.auth.setSession({
      access_token: accessToken,
      refresh_token: refreshToken,
    });
    return { ok: !sessionError, throttled: false };
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (loading || !attempt.enter()) return;

    setLoading(true);
    try {
      // Handles are displayed as @name (settings, leaderboard, admin console),
      // so the sigil is stripped here before deciding what was typed — otherwise
      // "@sam" looks like an address and is sent to the auth server as an email.
      const identifier = normalizeUsername(loginIdentifier);
      // Emails go straight to the auth server; anything else is a username.
      const result = identifier.includes("@")
        ? {
            ok: !(
              await supabase.auth.signInWithPassword({
                email: identifier.toLowerCase(),
                password: loginPassword,
              })
            ).error,
            throttled: false,
          }
        : await signInWithUsername(identifier, loginPassword);

      if (result.throttled) {
        toast({
          title: "Too many attempts",
          description: "Please wait a minute before trying again.",
          variant: "destructive",
        });
      } else if (!result.ok) {
        // Always the same generic message — never reveal whether the account exists
        toast({ title: "Login failed", description: GENERIC_LOGIN_ERROR, variant: "destructive" });
      } else {
        // A verified factor turns the password grant into a two-step sign-in.
        // Ask for the code here rather than letting them wander into a console
        // whose every request the database will refuse.
        const assurance = await readAssurance();
        if (assurance.nextLevel === "aal2" && assurance.currentLevel !== "aal2") {
          const [factor] = (await listTotpFactors()).filter((f) => f.verified);
          if (factor) {
            setMfaFactorId(factor.id);
            setLoading(false);
            return;
          }
        }
        // Return the visitor to the page that sent them here, not to the hub.
        navigate(postLoginPath(searchParams.get("next")), { replace: true });
      }
    } catch {
      toast({ title: "Login failed", description: GENERIC_LOGIN_ERROR, variant: "destructive" });
    } finally {
      // Released on every path — including the MFA hand-off above, which returns
      // from inside the try.
      attempt.exit();
    }
    setLoading(false);
  };

  const handleSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    // Checked here rather than only disabling the button, so the reason is
    // stated instead of the submit silently doing nothing.
    if (!consentAccepted) {
      toast({
        title: "Please accept the Terms of Service",
        description: "Tick the box above to accept the Terms of Service and Privacy Policy — you can read both first.",
        variant: "destructive",
      });
      return;
    }
    // Password policy: minimum length is enforced by the auth server (6);
    // complexity and breach-screening are enforced here with clear feedback.
    const pwError = validatePassword(signupPassword, "student");
    if (pwError) {
      toast({ title: "Password too weak", description: pwError, variant: "destructive" });
      return;
    }
    setLoading(true);
    if (await isBreachedPassword(signupPassword)) {
      toast({
        title: "Choose a safer password",
        description: "That password has appeared in known data breaches. Please pick a different one.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    // Username (students only): optional, but if given it must be usable as a
    // login handle — refuse here rather than let the trigger silently drop it.
    const username = role === "student" ? normalizeUsername(signupUsername) : "";
    if (username && !USERNAME_RE.test(username)) {
      toast({
        title: "Choose a different username",
        description:
          "Usernames are 3–32 characters: lowercase letters, numbers, dots, dashes or underscores.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    const email = signupEmail.toLowerCase().trim();
    // Parent link: students may attach a parent's email. It must differ from
    // their own — the server ignores equal emails, we block it here with a
    // clear message instead.
    const parent = parentEmail.toLowerCase().trim();
    if (role === "student" && parent && parent === email) {
      toast({
        title: "Parent email invalid",
        description: "Your parent's email must be different from your own.",
        variant: "destructive",
      });
      setLoading(false);
      return;
    }
    const { data, error } = await supabase.auth.signUp({
      email,
      password: signupPassword,
      options: {
        emailRedirectTo: `${window.location.origin}/dashboard`,
        data: {
          full_name: fullName,
          role,
          // Only sent when the student claimed one; the trigger treats it as
          // untrusted input and normalises/de-duplicates it.
          username: username || undefined,
          // Only sent for students; ignored server-side otherwise.
          parent_email: role === "student" && parent ? parent : undefined,
          // Blog/ad attribution (first-touch UTM), stored in user metadata.
          attribution: getAttribution() ?? undefined,
          // PDPL: which document versions were accepted, and when. Recorded
          // server-side by the auth trigger, so the account carries the evidence.
          consent: buildSignupConsent(),
        },
      },
    });
    if (!error) trackSignup(role);
    setLoading(false);
    if (error) {
      toast({ title: "Signup failed", description: error.message, variant: "destructive" });
      return;
    }
    // The trigger may have suffixed a username someone else already had. Read
    // back what was actually stored so the student is told the handle they can
    // log in with, instead of discovering a different one on their next visit.
    let grantedUsername = username;
    if (data.session && data.user && username) {
      const { data: profile } = await supabase
        .from("profiles")
        .select("username")
        .eq("user_id", data.user.id)
        .maybeSingle();
      grantedUsername = profile?.username ?? username;
    }
    const usernameNote = grantedUsername
      ? grantedUsername === username
        ? `You can sign in with @${grantedUsername} or your email.`
        : `@${username} was already taken, so your username is @${grantedUsername} — sign in with that or your email.`
      : null;
    const baseDescription = role === "parent"
      ? "Children who signed up with your email are linked automatically."
      : parent
        ? "Account ready — we've linked your parent's account to yours."
        : "Your account is ready — pick your subjects and start studying.";
    toast({
      title: role === "parent" ? "Parent account created" : "Welcome to Clutch Marks!",
      description: usernameNote ? `${baseDescription} ${usernameNote}` : baseDescription,
    });
    // Signup used to end here: the account existed and, with email confirmation
    // off, the session was already live, but the student stayed on the form with
    // a toast that faded. The flow's first step — "pick your subjects and start
    // studying" — was one click away and nothing said so. Every other way in
    // (login, the Google callback, the emailed link, a password reset) already
    // lands on /dashboard, so this one does too rather than inventing a second
    // destination.
    if (data.session) {
      navigate("/dashboard", { replace: true });
    } else {
      setAwaitingConfirmation(email);
    }
  };

  // `border-input`, not `border-border`: the decorative hairline is 1.4:1 against
  // this translucent field surface, which sloplint 40 reports as an unreadable
  // control edge. `--input` is the token that carries 3:1.
  const inputClasses = "h-11 bg-secondary/50 border-input focus:border-primary/50 focus:ring-primary/20";

  return (
    <div className="exam-auth relative flex min-h-screen items-center justify-center overflow-hidden px-4 geo-pattern">
      <SEOHead path="/auth" />
      {/* Ambient neon glows */}
      <div className="absolute inset-0 -z-10 bg-background">
        <div data-exam-orb className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/3 w-[800px] h-[800px] rounded-full bg-primary/[0.08] blur-[120px]" />
        <div data-exam-orb className="absolute bottom-0 right-0 translate-x-1/4 translate-y-1/4 w-[500px] h-[500px] rounded-full bg-[hsl(var(--neon-purple))]/[0.06] blur-[100px]" />
        <div data-exam-orb className="absolute top-1/2 left-0 -translate-x-1/3 w-[400px] h-[400px] rounded-full bg-[hsl(var(--neon-cyan))]/[0.04] blur-[80px]" />
      </div>

      <div className="absolute top-0 left-0 right-0 flex items-center justify-between p-4 lg:p-6">
        <Button asChild variant="ghost" size="sm" className="gap-2 text-muted-foreground hover:text-foreground">
          <Link to="/"><ArrowLeft className="h-4 w-4" /> Back</Link>
        </Button>
        <ThemeToggle />
      </div>

      <div className="w-full max-w-[420px]">
        <div className="mb-8 text-center">
          <BrandMark size={56} className="mx-auto mb-5" />
          <h1 className="text-3xl font-bold tracking-tight">Welcome back</h1>
          <p className="mt-2 text-muted-foreground">Sign in to continue your studies</p>
        </div>

        <Card className="exam-cover neon-border bg-card/80 backdrop-blur-xl shadow-2xl">
          {awaitingConfirmation ? (
            <CardContent className="space-y-5 p-7 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/20 bg-primary/10">
                <Mail className="h-6 w-6 text-primary" />
              </div>
              <div className="space-y-2">
                <h2 className="text-lg font-semibold">Check your inbox</h2>
                <p className="text-sm text-muted-foreground">
                  We sent a confirmation link to{" "}
                  <span className="font-medium text-foreground">{awaitingConfirmation}</span>. Open it
                  to finish setting up your account, then sign in.
                </p>
                {normalizeUsername(signupUsername) && (
                  <p className="text-xs text-muted-foreground">
                    Your username <span className="font-medium text-foreground">@{normalizeUsername(signupUsername)}</span>{" "}
                    is saved — once the address is confirmed you can sign in with it or your email.
                  </p>
                )}
                <p className="text-xs text-muted-foreground">
                  Nothing after a few minutes? Check your spam folder, then try signing in — if the
                  address already had an account, your password still works.
                </p>
              </div>
              <Button className="w-full" onClick={() => setAwaitingConfirmation(null)}>
                Back to sign in
              </Button>
            </CardContent>
          ) : (
          <Tabs defaultValue="login">
            <CardHeader className="pb-4">
              <TabsList className="grid w-full grid-cols-2 bg-secondary/60">
                <TabsTrigger value="login" className="data-[state=active]:bg-card data-[state=active]:shadow-sm font-semibold">Log In</TabsTrigger>
                <TabsTrigger value="signup" className="data-[state=active]:bg-card data-[state=active]:shadow-sm font-semibold">Sign Up</TabsTrigger>
              </TabsList>

              {/* One button for both tabs: Google is a sign-in *and* a sign-up,
                  and asking the student which they meant first is a needless
                  decision. Rendered only when the provider is configured. */}
              {providers.google && !isDesktopShell() && (
                <div className="space-y-4 pt-4">
                  {nativeApp && (
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full gap-2.5 bg-secondary/40 text-sm font-medium"
                      onClick={handleNativeGoogle}
                      disabled={socialLoading || loading}
                    >
                      <GoogleMark />
                      {socialLoading ? "Opening Google…" : "Continue with Google"}
                    </Button>
                  )}
                  {!nativeApp && (
                    <>
                  {/* Google renders this itself, inside an iframe served from
                      accounts.google.com, so the account chooser names clutchmarks.study.
                      The redirect flow it replaced named the project's supabase.co
                      callback — a domain the student has no reason to trust at the
                      moment they are handing over an account. */}
                  <div ref={googleSlotRef} className="flex w-full justify-center" />
                  {googleFallback ? (
                    <Button
                      type="button"
                      variant="outline"
                      className="h-11 w-full gap-2.5 bg-secondary/40 text-sm font-medium"
                      onClick={handleGoogle}
                      disabled={socialLoading || loading}
                    >
                      <GoogleMark />
                      {socialLoading ? "Opening Google…" : "Continue with Google"}
                    </Button>
                  ) : (
                    // Google's button is a cross-origin iframe we cannot read. If the origin is
                    // missing from the OAuth client's Authorized JavaScript origins, Google shows
                    // *its own* error inside that frame and tells us nothing — so the redirect
                    // flow stays one click away instead of leaving a dead button.
                    <button
                      type="button"
                      onClick={handleGoogle}
                      disabled={socialLoading || loading}
                      className="whitespace-nowrap text-[12px] text-muted-foreground underline-offset-4 hover:text-foreground hover:underline disabled:opacity-60"
                    >
                      {/* `whitespace-nowrap` + the shorter label: at 320 px the old
                          string wrapped to two lines inside the fallback control. */}
                      {socialLoading ? "Opening Google…" : "Google not working? Use basic sign-in"}
                    </button>
                  )}
                    </>
                  )}
                  <div className="flex items-center gap-3" aria-hidden="true">
                    <span className="h-px flex-1 bg-border" />
                    <span className="text-[12px] md:text-[11px] uppercase tracking-[0.14em] text-muted-foreground">or</span>
                    <span className="h-px flex-1 bg-border" />
                  </div>
                  <p className="text-center text-[11px] leading-relaxed text-muted-foreground">
                    By continuing with Google, you agree to our{" "}
                    <Link to="/terms" className="text-primary underline">Terms of Service</Link> and{" "}
                    <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>.
                  </p>
                </div>
              )}
            </CardHeader>

            <TabsContent value="login">
              {mfaFactorId ? (
                <CardContent className="space-y-4 pt-0">
                  <div className="space-y-1">
                    <p className="text-sm font-medium">Two-factor authentication</p>
                    <p className="text-xs text-muted-foreground">
                      Your password was accepted. Enter the code from your authenticator app to finish
                      signing in.
                    </p>
                  </div>
                  <TotpCodeForm
                    factorId={mfaFactorId}
                    submitLabel="Sign in"
                    onVerified={() => navigate(postLoginPath(searchParams.get("next")), { replace: true })}
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="w-full"
                    onClick={() => {
                      setMfaFactorId(null);
                      setLoginPassword("");
                      void supabase.auth.signOut({ scope: "local" });
                    }}
                  >
                    Use a different account
                  </Button>
                </CardContent>
              ) : (
              <form onSubmit={handleLogin}>
                <CardContent className="space-y-4 pt-0">
                  <div className="space-y-2">
                    <Label htmlFor="login-identifier" className="text-sm font-medium">Email or username</Label>
                    <Input id="login-identifier" type="text" autoComplete="username" placeholder="you@example.com" value={loginIdentifier} onChange={e => setLoginIdentifier(e.target.value)} required className={inputClasses} />
                    <p className="text-xs text-muted-foreground">Use the email you signed up with, or your Clutch Marks username.</p>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="login-password" className="text-sm font-medium">Password</Label>
                    <PasswordInput id="login-password" autoComplete="current-password" placeholder="••••••••" value={loginPassword} onChange={e => setLoginPassword(e.target.value)} required className={inputClasses} />
                  </div>
                  <Button type="submit" className="w-full h-11 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] hover:opacity-90 transition-opacity shadow-md glow-shadow font-semibold text-sm text-primary-foreground" disabled={loading}>
                    {loading ? "Signing in…" : "Sign In"}
                  </Button>
                  <p className="text-center text-xs">
                    <ForgotPasswordDialog />
                  </p>
                </CardContent>
              </form>
              )}
            </TabsContent>

            <TabsContent value="signup">
              <form onSubmit={handleSignup}>
                <CardContent className="space-y-4 pt-0">
                  <div className="space-y-2">
                    <Label htmlFor="full-name" className="text-sm font-medium">Full Name</Label>
                    <Input id="full-name" placeholder="Your full name" value={fullName} onChange={e => setFullName(e.target.value)} required className={inputClasses} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="signup-email" className="text-sm font-medium">Email</Label>
                    <Input id="signup-email" type="email" placeholder="you@example.com" value={signupEmail} onChange={e => setSignupEmail(e.target.value)} required className={inputClasses} />
                  </div>
                  {role === "student" && (
                    <div className="space-y-2">
                      <Label htmlFor="signup-username" className="text-sm font-medium">
                        Username <span className="text-muted-foreground font-normal">(optional)</span>
                      </Label>
                      <Input
                        id="signup-username"
                        type="text"
                        autoComplete="username"
                        placeholder="yourname"
                        value={signupUsername}
                        onChange={e => setSignupUsername(e.target.value)}
                        maxLength={USERNAME_MAX}
                        className={inputClasses}
                      />
                      <p className="text-xs text-muted-foreground">
                        Sign in with this instead of your email, and it's the name on the leaderboard.
                        {USERNAME_RULES}
                      </p>
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="signup-password" className="text-sm font-medium">Password</Label>
                    <PasswordInput id="signup-password" autoComplete="new-password" placeholder="6+ chars, mixed case, number, symbol" value={signupPassword} onChange={e => setSignupPassword(e.target.value)} required minLength={6} className={inputClasses} />
                    <p className="text-xs text-muted-foreground">{PASSWORD_RULES_TEXT}</p>
                  </div>
                  <div className="space-y-2">
                    <Label className="text-sm font-medium">I am a</Label>
                    <Select value={role} onValueChange={setRole}>
                      <SelectTrigger className="h-11 bg-secondary/50 border-border"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        <SelectItem value="student">Student</SelectItem>
                        <SelectItem value="parent">Parent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  {role === "student" && (
                    <div className="space-y-2">
                      <Label htmlFor="parent-email" className="text-sm font-medium">Parent's email <span className="text-muted-foreground font-normal">(optional)</span></Label>
                      <Input id="parent-email" type="email" placeholder="parent@example.com" value={parentEmail} onChange={e => setParentEmail(e.target.value)} className={inputClasses} />
                      <p className="text-xs text-muted-foreground">If your parent already has an account they'll see your progress; otherwise they'll be linked automatically when they sign up.</p>
                    </div>
                  )}
                  <div className="flex items-start gap-3">
                    <Checkbox
                      id="signup-consent"
                      checked={consentAccepted}
                      onCheckedChange={(value) => setConsentAccepted(value === true)}
                      required
                      aria-required="true"
                      className="mt-0.5"
                    />
                    <Label
                      htmlFor="signup-consent"
                      className="cursor-pointer text-xs font-normal leading-relaxed text-muted-foreground"
                    >
                      I accept the{" "}
                      <Link to="/terms" className="text-primary underline">Terms of Service</Link> and the{" "}
                      <Link to="/privacy" className="text-primary underline">Privacy Policy</Link>, including
                      how my answers and study activity are used to mark my work. I can withdraw this at any
                      time by deleting my account.
                    </Label>
                  </div>
                  <Button type="submit" className="w-full h-11 bg-gradient-to-r from-primary to-[hsl(var(--neon-purple))] hover:opacity-90 transition-opacity shadow-md glow-shadow font-semibold text-sm text-primary-foreground" disabled={loading}>
                    {loading ? "Creating account…" : "Create Account"}
                  </Button>
                  <p className="text-center text-xs text-muted-foreground pt-1">
                    No approval needed — pick your subjects and start studying
                  </p>
                </CardContent>
              </form>
            </TabsContent>
          </Tabs>
          )}
        </Card>

        <div className="mt-6 flex justify-center">
          <div className="inline-flex items-center gap-1.5 text-xs text-muted-foreground/60">
            <Sparkles className="h-3 w-3" /> Powered by Clutch Marks
          </div>
        </div>
        <SiteCopyright className="mt-3 text-center text-[11px] text-muted-foreground/60" />
      </div>
    </div>
  );
}
