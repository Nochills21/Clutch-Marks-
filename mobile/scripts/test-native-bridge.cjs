#!/usr/bin/env node
/**
 * Asserts the native bridge's URL rules. The bridge decides what leaves the
 * WebView — Stripe must, a study route must not, and a PDF must even though it
 * is same-origin — so those rules are tested instead of trusted.
 *
 * Prints a single decisive marker on success: `native-bridge: N/N checks passed`.
 */
"use strict";

const assert = require("assert");
const path = require("path");

const bridge = require(path.join(__dirname, "..", "overlay", "native-bridge.cjs"));

const HOST = "clutchmarks.study";
const BASE = `https://${HOST}/auth`;

const cases = [
  ["an app route stays inside", "/notes/magnetism-notes", BASE, "internal"],
  ["an absolute app URL stays inside", `https://${HOST}/study/physics/igcse`, BASE, "internal"],
  ["a hash link stays inside", "#faq", BASE, "internal"],
  ["lower-case host comparison", `https://CLUTCHMARKS.STUDY/quizzes`, BASE, "internal"],
  ["Stripe Checkout leaves", "https://checkout.stripe.com/c/pay/cs_test_123", BASE, "external"],
  ["the billing portal leaves", "https://billing.stripe.com/p/session/test", BASE, "external"],
  ["a Supabase signed URL leaves", "https://abc.supabase.co/storage/v1/object/sign/x.pdf?token=y", BASE, "external"],
  ["a past-paper link leaves", "https://pastpapers.papacambridge.com/x.pdf", BASE, "external"],
  ["Zoom leaves", "https://zoom.us/j/12345", BASE, "external"],
  ["a same-origin PDF leaves (no PDF renderer in a WebView)", `https://${HOST}/downloads/maths.pdf`, BASE, "external"],
  ["a same-origin PDF path leaves", "/downloads/physics.pdf", BASE, "external"],
  ["a PDF query string still leaves", `https://${HOST}/x.PDF?token=1`, BASE, "external"],
  ["mailto is an OS scheme", "mailto:hello@example.com", BASE, "scheme"],
  ["tel is an OS scheme", "tel:+441234567890", BASE, "scheme"],
  ["javascript: is not a navigation", "javascript:void(0)", BASE, "scheme"],
  ["an empty href is not a URL", "", BASE, "invalid"],
  ["a relative path is internal", "../pricing", `https://${HOST}/notes/abc`, "internal"],
];

let passed = 0;
for (const [label, href, base, expected] of cases) {
  const actual = bridge.classifyUrl(href, base, HOST);
  assert.strictEqual(actual, expected, `${label}: expected ${expected}, got ${actual}`);
  passed += 1;
}

// appHostOf must prefer Capacitor's configured hostname over window.location,
// because the WebView's document host is what Google sees and what the native
// client compares against.
assert.strictEqual(
  bridge.appHostOf({ Capacitor: { config: { server: { hostname: "clutchmarks.study" } } }, location: { hostname: "localhost" } }),
  "clutchmarks.study",
  "configured hostname wins"
);
passed += 1;
assert.strictEqual(
  bridge.appHostOf({ location: { hostname: "localhost" } }),
  "localhost",
  "falls back to location.hostname"
);
passed += 1;

// install() must never throw on a bare document and must mark the document.
const classes = new Set();
const listeners = [];
const fakeDoc = {
  documentElement: { classList: { add: (c) => classes.add(c) }, setAttribute: () => {} },
  addEventListener: (type) => listeners.push(type),
};
const fakeWin = {
  location: { href: BASE, hostname: HOST, assign: () => {} },
  history: { back: () => {} },
  open: () => null,
};
bridge.install(fakeWin, fakeDoc);
assert.ok(classes.has("native-app"), "install marks html.native-app");
assert.ok(listeners.includes("click"), "install listens for clicks in the capture phase");
assert.strictEqual(typeof fakeWin.open, "function", "window.open is replaced");
passed += 2;

console.log(`native-bridge: ${passed}/${passed} checks passed`);
