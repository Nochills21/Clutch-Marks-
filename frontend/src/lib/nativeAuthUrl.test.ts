import { describe, expect, it } from "vitest";
import { NATIVE_AUTH_REDIRECT, parseNativeAuthRedirect } from "./nativeAuthUrl";

describe("parseNativeAuthRedirect", () => {
  it("builds the redirect from the package scheme", () => {
    expect(NATIVE_AUTH_REDIRECT).toBe("study.clutchmarks.app://auth-callback");
  });

  it("accepts the PKCE code", () => {
    expect(parseNativeAuthRedirect("study.clutchmarks.app://auth-callback?code=abc123")).toEqual({
      kind: "code",
      code: "abc123",
    });
  });

  it("surfaces an explicit refusal", () => {
    expect(
      parseNativeAuthRedirect(
        "study.clutchmarks.app://auth-callback?error=access_denied&error_description=The+user+cancelled",
      ),
    ).toEqual({ kind: "error", message: "The user cancelled" });
  });

  it("ignores another scheme", () => {
    expect(parseNativeAuthRedirect("https://clutchmarks.study/auth/callback?code=abc")).toEqual({
      kind: "ignore",
    });
  });

  it("ignores the right scheme with another host", () => {
    expect(parseNativeAuthRedirect("study.clutchmarks.app://something-else?code=abc")).toEqual({
      kind: "ignore",
    });
  });

  it("ignores a link with no code and no error", () => {
    expect(parseNativeAuthRedirect("study.clutchmarks.app://auth-callback")).toEqual({
      kind: "ignore",
    });
  });

  it("accepts the exact URL Android hands over, without the URL constructor", () => {
    // The APK's WebView parses this scheme with an empty hostname, so the
    // parser must not depend on `new URL()`. This is the shape GoTrue sends.
    const raw = "study.clutchmarks.app://auth-callback?code=9f1c2d3e-aaaa";
    expect(parseNativeAuthRedirect(raw)).toEqual({ kind: "code", code: "9f1c2d3e-aaaa" });
    // Node's parser says "auth-callback" here; the APK's Chromium 113 returns
    // "" for the same string (measured on device), which is the divergence the
    // hand-rolled split above exists to survive.
    expect(new URL(raw).hostname).toBe("auth-callback");
  });

  it("ignores a host that only starts with the callback host", () => {
    expect(parseNativeAuthRedirect("study.clutchmarks.app://auth-callback.evil?code=abc")).toEqual({
      kind: "ignore",
    });
    expect(parseNativeAuthRedirect("study.clutchmarks.app://auth-callback-extra?code=abc")).toEqual({
      kind: "ignore",
    });
    expect(parseNativeAuthRedirect("study.clutchmarks.app://xauth-callback?code=abc")).toEqual({
      kind: "ignore",
    });
  });

  it("accepts an upper-case scheme and host, and drops a fragment", () => {
    expect(parseNativeAuthRedirect("STUDY.CLUTCHMARKS.APP://AUTH-CALLBACK?code=abc#frag")).toEqual({
      kind: "code",
      code: "abc",
    });
  });

  it("ignores junk and empty input", () => {
    expect(parseNativeAuthRedirect("not a url")).toEqual({ kind: "ignore" });
    expect(parseNativeAuthRedirect("")).toEqual({ kind: "ignore" });
    expect(parseNativeAuthRedirect(null)).toEqual({ kind: "ignore" });
    expect(parseNativeAuthRedirect(undefined)).toEqual({ kind: "ignore" });
  });
});
