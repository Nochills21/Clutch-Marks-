// `/downloads` is prerendered and hydrated, so its static body is complete
// before the app bundle runs. Loading that bundle after the page's load event
// keeps the LCP text paint out from behind the full app's script evaluation.
(function () {
  var boot = document.currentScript;
  var src = boot && boot.getAttribute("data-app-src");

  function start() {
    if (!src || document.querySelector("script[data-downloads-app]")) return;
    var script = document.createElement("script");
    script.type = "module";
    script.src = src;
    script.setAttribute("data-downloads-app", "");
    document.body.appendChild(script);
  }

  if (document.readyState === "complete") setTimeout(start, 0);
  else window.addEventListener("load", function () { setTimeout(start, 0); }, { once: true });
})();
