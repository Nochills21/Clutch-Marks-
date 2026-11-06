/* Appearance boot — must run before first paint.
 *
 * The usual way to avoid a theme flash is an inline <script> in <head>. This site
 * sends `script-src 'self'` and `script-src-attr 'none'` (vercel.json), so an
 * inline snippet is blocked and would leave every load flashing gold before the
 * saved skin applied. A same-origin file is allowed by `script-src 'self'`, so
 * this is that file: a classic script (no type="module", so it is not deferred)
 * placed in <head> ahead of the app bundle.
 *
 * It sets two things and nothing else:
 *   html[data-skin] — "classic" | "studio"
 *   html.class       — "dark" | (absent), matching what next-themes will set
 *
 * The second one is a guess that next-themes corrects on mount. Guessing is
 * still worth it: the app defaults to dark, so a guess of dark is right for
 * almost everyone, and the ones it is wrong for see the correct mode one frame
 * later instead of seeing ink flash on a paper canvas.
 *
 * Keep this file dependency-free and under ~2 KB: it is in the critical path.
 * KEEP IN SYNC: SKIN_STORAGE_KEY in frontend/src/lib/skin.ts (pinned by test).
 */
(function () {
  var SKIN_KEY = "cm.skin";
  var THEME_KEY = "theme";
  var root = document.documentElement;

  try {
    var storedSkin = null;
    var storedTheme = null;
    try {
      storedSkin = window.localStorage.getItem(SKIN_KEY);
      storedTheme = window.localStorage.getItem(THEME_KEY);
    } catch (e) {
      /* Storage blocked (private mode): fall through to the defaults. */
    }

    var skin = storedSkin === "studio" || storedSkin === "classic" ? storedSkin : "classic";
    root.setAttribute("data-skin", skin);

    // next-themes is configured with enableSystem=false and defaultTheme="dark",
    // so "light" is the only value that should remove the class.
    if (storedTheme === "light") {
      root.classList.remove("dark");
      root.classList.add("light");
    } else {
      root.classList.add("dark");
      root.classList.remove("light");
    }
  } catch (e) {
    // A boot script that throws would leave the page unstyled in the wrong skin;
    // classic is always a safe answer.
    try {
      root.setAttribute("data-skin", "classic");
    } catch (ignored) {
      /* nothing left to do */
    }
  }
})();
