import type { CapacitorConfig } from "@capacitor/cli";

/**
 * Android shell for Clutch Marks.
 *
 * The web app is bundled into the APK (`www/` is a `vite build --outDir
 * mobile/www` output), not loaded from the live site: a remote-URL shell fails
 * offline and is the shape app stores reject as a thin WebView wrapper.
 *
 * `server.hostname` is the real origin on purpose. The WebView's document
 * origin becomes https://clutchmarks.study, which is the origin Google Identity
 * Services already authorises for web sign-in — with the default `localhost`
 * origin GIS answers `origin_mismatch` inside its own iframe and the Google
 * button silently does nothing. It also keeps same-origin absolute URLs (the
 * `/downloads/*.pdf` sheets) meaning the same thing they mean on the web.
 *
 * SystemBars: Capacitor 8 targets SDK 36, where Android 16 enforces
 * edge-to-edge; `env(safe-area-inset-*)` reports 0 on WebView < 140, so the
 * `native` handling (inset the WebView, no CSS variables) is the one that
 * cannot leave the header under the status bar. The web app is served with
 * `viewport-fit=contain` by prepare-www.cjs for the same reason.
 */
const config: CapacitorConfig = {
  appId: "study.clutchmarks.app",
  appName: "Clutch Marks",
  webDir: "www",
  android: {
    // The brand's dark surface. Also the window background, so the strip behind
    // the status and navigation bars is the app's own colour.
    backgroundColor: "#0B0B0D",
    allowMixedContent: false,
    webContentsDebuggingEnabled: false,
  },
  server: {
    androidScheme: "https",
    hostname: "clutchmarks.study",
  },
  plugins: {
    SystemBars: {
      insetsHandling: "native",
    },
    Keyboard: {
      // Android 15+ ignores android:windowSoftInputMode="adjustResize" for
      // edge-to-edge windows; the plugin resizes the WebView instead so the
      // login/practice inputs are not hidden behind the keyboard.
      resize: "native",
      resizeOnFullScreen: true,
    },
  },
};

export default config;
