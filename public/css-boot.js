// The critical CSS in the page already styles the first paint. This turns the
// preloaded full stylesheet into a real stylesheet after load, so the ~190 KiB
// app bundle never blocks that paint. It is a classic script so it can run in
// browsers that do not support modules; the CSP allows same-origin scripts.
(function () {
  function enable() {
    var preload = document.getElementById("app-css-preload");
    if (!preload || document.querySelector("link[data-app-css]")) return;
    var link = document.createElement("link");
    link.rel = "stylesheet";
    link.href = preload.href;
    link.setAttribute("data-app-css", "");
    document.head.appendChild(link);
  }

  if (document.readyState === "complete") enable();
  else window.addEventListener("load", enable, { once: true });
})();
