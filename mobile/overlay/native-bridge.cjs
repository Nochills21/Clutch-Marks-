/**
 * Native shell bridge — injected ONLY into mobile/www by prepare-www.cjs.
 *
 * The browser build never loads this file, so nothing here can change how the
 * site behaves on the web.
 *
 * Two jobs:
 *   1. Make outbound navigations (Stripe Checkout and the billing portal, the
 *      past-paper PDFs, Zoom/video links, the formula-sheet downloads) leave the
 *      app instead of replacing it. The WebView cannot render a PDF, and Stripe
 *      refuses to run inside a WebView, so `location.assign` is the one path the
 *      native WebViewClient intercepts and hands to Chrome. This file just has
 *      to stop the SPA router from swallowing those clicks first.
 *   2. Wire the Android hardware back button to history, and mark the document
 *      so native-only CSS can hang off `html.native-app`.
 *
 * Exported for node when required (mobile/scripts/test-native-bridge.cjs), so
 * the URL rules are assertions rather than hopes. In the browser `module` does
 * not exist and `install()` runs immediately.
 */
(function (root) {
  "use strict";

  /**
   * Where a URL belongs.
   *
   * - "internal" — our own origin; the SPA router (or the bundled asset server)
   *   handles it.
   * - "external" — a real http(s) destination: Chrome, not this WebView.
   * - "scheme"   — mailto:/tel:/intent: — the OS handles it.
   * - "invalid"  — not a URL at all; leave the click alone.
   *
   * A same-origin *.pdf counts as external: the sheets are bundled, but the
   * WebView has no PDF renderer, and the live site serves the same paths, so
   * sending it to Chrome opens the real file.
   */
  function classifyUrl(href, base, appHost) {
    var value = String(href == null ? "" : href).trim();
    if (!value) return "invalid";
    if (value.charAt(0) === "#") return "internal";
    var url;
    try {
      url = new URL(value, base || "https://" + appHost + "/");
    } catch (err) {
      return "invalid";
    }
    if (url.protocol === "http:" || url.protocol === "https:") {
      if (url.hostname !== appHost) return "external";
      return /\.pdf$/i.test(url.pathname) ? "external" : "internal";
    }
    if (url.protocol === "file:") return "internal";
    return "scheme";
  }

  function appHostOf(win) {
    var configured =
      win.Capacitor &&
      win.Capacitor.config &&
      win.Capacitor.config.server &&
      win.Capacitor.config.server.hostname;
    var host =
      configured || (win.location && win.location.hostname) || "localhost";
    return String(host).toLowerCase();
  }

  function install(win, doc) {
    var appHost = appHostOf(win);
    var base = win.location.href;

    doc.documentElement.classList.add("native-app");
    doc.documentElement.setAttribute("data-native-app", "1");

    // window.open(url) is the app's PDF path (Quizzes/AdminSubmissions/
    // AdminUsers). Android WebView has no popup window, so every call becomes a
    // same-frame navigation, which the native client routes out of the app.
    var nativeOpen = win.open;
    win.open = function (url) {
      if (url == null || url === "") {
        return nativeOpen ? nativeOpen.apply(win, arguments) : null;
      }
      var kind = classifyUrl(url, base, appHost);
      if (kind === "external" || kind === "scheme") {
        win.location.assign(new URL(String(url), base).href);
        return null;
      }
      if (kind === "internal") {
        win.location.assign(new URL(String(url), base).href);
      }
      // "invalid": let the caller's own handling (or nothing) happen.
      return null;
    };

    // target="_blank" and absolute off-origin anchors. Capture phase so the
    // router's own click handling never sees an external link first.
    doc.addEventListener(
      "click",
      function (event) {
        if (event.defaultPrevented || event.button !== 0) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        var target = event.target;
        var anchor =
          target && target.closest ? target.closest("a[href]") : null;
        if (!anchor) return;
        var raw = anchor.getAttribute("href");
        var kind = classifyUrl(raw, base, appHost);
        if (kind !== "external" && kind !== "scheme") return;
        event.preventDefault();
        win.location.assign(new URL(raw, base).href);
      },
      true
    );

    // The hardware back button is handled in MainActivity (webView.canGoBack()
    // -> goBack(), else finish). The Capacitor App plugin is registered natively
    // but its JS proxy is not part of this bundle, so a listener here would never
    // fire — a no-op that reads like support is worse than none.
  }

  var api = { classifyUrl: classifyUrl, appHostOf: appHostOf, install: install };

  if (typeof module !== "undefined" && module.exports) {
    // Node (mobile/scripts/test-native-bridge.cjs): export the rules only.
    module.exports = api;
  } else if (root && root.document) {
    // Browser: install immediately, before the app's own bundle runs.
    install(root, root.document);
  }
})(typeof globalThis !== "undefined" ? globalThis : this);
