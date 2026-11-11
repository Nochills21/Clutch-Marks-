/* Appearance boot — must run before first paint.
 *
 * The usual way to avoid a theme flash is an inline <script> in <head>. This site
 * sends `script-src 'self'` and `script-src-attr 'none'` (vercel.json), so an
 * inline snippet is blocked and would leave every load flashing gold before the
 * saved skin applied. A same-origin file is allowed by `script-src 'self'`, so
 * this is that file: a classic script (no type="module", so it is not deferred)
 * placed in <head> ahead of the app bundle.
 *
 * It sets four things and nothing else:
 *   html[data-skin]   — "classic" | "studio"
 *   html[data-accent] — "gold" | "crimson" | "emerald" | "royal" | "iris"
 *   html[data-ui]     — "exam" | "classic"
 *   html.class        — "light" | "dark", matching what next-themes will set
 *
 * The mode is next-themes' key, so the guess and the library agree. "system" is
 * resolved here with matchMedia, before paint. An absent value means the brand
 * default (dark). A stored `vibrant` — a mode this app used to offer — is
 * painted as dark, and its class is removed below.
 *
 * `?ui=classic` is an explicit escape hatch to the old interface and outranks
 * the saved choice for that load, so a shared link can show either version
 * without changing the recipient's preference.
 *
 * Keep this file dependency-free and under ~3 KB: it is in the critical path.
 * KEEP IN SYNC: SKIN_STORAGE_KEY, ACCENT_STORAGE_KEY and UI_STORAGE_KEY in
 * frontend/src/lib, and the theme list in src/App.tsx (pinned by skin.test.ts,
 * accent.test.ts, uiVersion.test.ts and themeMode.test.ts).
 */
(function () {
  var SKIN_KEY = "cm.skin";
  var THEME_KEY = "theme";
  var ACCENT_KEY = "clutch-marks-accent";
  var UI_KEY = "clutch-marks-ui";
  var MODES = ["light", "dark", "vibrant"];
  var ACCENTS = ["gold", "crimson", "emerald", "royal", "iris"];
  var UIS = ["classic", "exam"];
  var root = document.documentElement;

  try {
    var storedSkin = null;
    var storedTheme = null;
    var storedAccent = null;
    var storedUI = null;
    try {
      storedSkin = window.localStorage.getItem(SKIN_KEY);
      storedTheme = window.localStorage.getItem(THEME_KEY);
      storedAccent = window.localStorage.getItem(ACCENT_KEY);
      storedUI = window.localStorage.getItem(UI_KEY);
    } catch (e) {
      /* Storage blocked (private mode): fall through to the defaults. */
    }

    var skin = storedSkin === "studio" || storedSkin === "classic" ? storedSkin : "classic";
    root.setAttribute("data-skin", skin);

    // Gold is the default, but the attribute is always written: the skin palettes
    // also set the accent tokens, so an absent attribute would let Studio's
    // cobalt win over a chosen gold. An unknown value (including the retired
    // "vibrant" accent) falls back to gold rather than leaving the DOM unset.
    var accent = ACCENTS.indexOf(storedAccent) === -1 ? "gold" : storedAccent;
    root.setAttribute("data-accent", accent);

    // Exam Desk is the default; the previous interface stays reachable with a
    // saved choice or `?ui=classic`. An unrecognised query value is ignored
    // rather than painted as an unstyled third interface.
    var requestedUI = null;
    try {
      requestedUI = new URLSearchParams(window.location.search).get("ui");
    } catch (e) {
      /* very old browser: fall back to storage and the default */
    }
    var ui = UIS.indexOf(requestedUI) !== -1
      ? requestedUI
      : UIS.indexOf(storedUI) !== -1
        ? storedUI
        : "exam";
    root.setAttribute("data-ui", ui);

    // Studio's display face is Clash Display (self-hosted, scripts/fetch-fonts.cjs).
    // Preload it only for studio: a classic visitor should not pay for a face
    // their skin never renders, and this script runs before first paint, so the
    // request starts as early as a static <link> would. Same-origin font
    // preloads still need crossorigin or the fetch is made twice.
    if (skin === "studio") {
      var preload = document.createElement("link");
      preload.rel = "preload";
      preload.as = "font";
      preload.type = "font/woff2";
      preload.crossOrigin = "";
      preload.href = "/fonts/clash-display-700.woff2";
      document.head.appendChild(preload);
    }

    // next-themes removes only the classes it manages, so a stale `vibrant` from
    // an earlier visit has to be cleared here too — otherwise switching back to
    // light would keep the composition colours until hydration finished.
    for (var i = 0; i < MODES.length; i++) root.classList.remove(MODES[i]);

    if (storedTheme === "vibrant") {
      // The mode was removed from the app. Paint the dark palette it used to sit
      // on rather than leaving the visitor with no mode class at all.
      root.classList.add("dark");
    } else {
      // Matches next-themes: defaultTheme="dark" with enableSystem off. "system"
      // is still honoured because an older visit may have stored it; an absent
      // or corrupt value is the brand dark.
      var prefersLight =
        storedTheme === "light" ||
        (storedTheme === "system" &&
          typeof window.matchMedia === "function" &&
          window.matchMedia("(prefers-color-scheme: light)").matches);

      if (prefersLight) {
        root.classList.add("light");
      } else {
        root.classList.add("dark");
      }
    }
  } catch (e) {
    // A boot script that throws would leave the page unstyled in the wrong skin;
    // classic is always a safe answer, and Exam Desk is the safe interface.
    try {
      root.setAttribute("data-skin", "classic");
      root.setAttribute("data-accent", "gold");
      root.setAttribute("data-ui", "exam");
    } catch (ignored) {
      /* nothing left to do */
    }
  }
})();
