// The only bridge between the page and the main process.
//
// Seven methods, all plain data. No `ipcRenderer`, no `require`, no `process`,
// no filesystem, no shell: a compromised renderer gains window controls and an
// allow-listed "open in browser", nothing more.
//
// The `data-shell` attribute is set here, before the bundle runs, so the first
// React paint already knows it is the desktop app. It is set again on
// DOMContentLoaded because the preload can run before <html> exists.
const { contextBridge, ipcRenderer } = require("electron");

function markShell() {
  try {
    document.documentElement.setAttribute("data-shell", "desktop");
  } catch {
    // No document yet; the DOMContentLoaded pass below is the backstop.
  }
}

markShell();
try {
  document.addEventListener("DOMContentLoaded", markShell, { once: true });
} catch {
  // Nothing to do: the React shell sets the attribute in a layout effect too.
}

contextBridge.exposeInMainWorld("clutchDesktop", {
  minimize: () => ipcRenderer.invoke("desktop:window", "minimize"),
  maximize: () => ipcRenderer.invoke("desktop:window", "maximize"),
  close: () => ipcRenderer.invoke("desktop:window", "close"),
  isMaximized: () => ipcRenderer.invoke("desktop:window", "isMaximized"),
  version: () => ipcRenderer.invoke("desktop:version"),
  openExternal: (url) => ipcRenderer.invoke("desktop:open-external", url),
  onWindowState: (listener) => {
    const handler = (_event, maximized) => listener(!!maximized);
    ipcRenderer.on("desktop:window-state", handler);
    return () => ipcRenderer.removeListener("desktop:window-state", handler);
  },
});
