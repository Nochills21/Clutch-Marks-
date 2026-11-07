// @vitest-environment node
// Node, not jsdom: this runs under the project's default jsdom environment, which
// implements getRandomValues but not SubtleCrypto. The nonce is only correct if the hash
// is real, so the test runs where WebCrypto is the browser's.
import { describe, expect, it } from "vitest";
import { base64Url, noncePair, randomNonce, sha256Hex } from "./googleNonce";

describe("googleNonce", () => {
  it("hashes exactly as GoTrue does before comparing", async () => {
    // sha256("abc"), the standard vector: if this drifts, every Google sign-in fails with
    // "Nonces mismatch" and no other test would notice.
    expect(await sha256Hex("abc")).toBe("ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad");
    expect(await sha256Hex("")).toBe("e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855");
  });

  it("emits lower-case hex of the right length, never bytes or base64", async () => {
    const hashed = await sha256Hex("clutch marks");
    expect(hashed).toMatch(/^[0-9a-f]{64}$/);
  });

  it("makes a nonce Google will accept: base64url, unpadded, 43 characters", () => {
    const nonce = randomNonce();
    expect(nonce).toMatch(/^[A-Za-z0-9_-]{43}$/);
    expect(nonce).not.toContain("=");
    expect(nonce).not.toContain("+");
    expect(nonce).not.toContain("/");
  });

  it("pairs the raw value with the hash of that same value", async () => {
    const { raw, hashed } = await noncePair();
    expect(hashed).toBe(await sha256Hex(raw));
    expect(raw).not.toBe(hashed);
  });

  it("does not reuse a nonce", () => {
    const seen = new Set(Array.from({ length: 50 }, () => randomNonce()));
    expect(seen.size).toBe(50);
  });

  it("base64url encodes without padding", () => {
    expect(base64Url(new Uint8Array([0xfb, 0xff]))).toBe("-_8");
    expect(base64Url(new Uint8Array([]))).toBe("");
  });
});
