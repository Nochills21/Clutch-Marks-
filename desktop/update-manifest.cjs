// The second half of the Windows updater: "a newer build exists, here is the
// installer".
//
// electron-updater is the good path — it downloads, verifies the publisher and
// runs the NSIS installer — but it reads `latest.yml` from a *published* GitHub
// release, and the releases that carry the unsigned installer are download-only
// prereleases (deliberately: the updater must never install an unsigned build
// over a signed one). Until a certificate exists there is no release for it to
// read, so an installed 2.0.0 would never hear that 2.0.1 shipped.
//
// The release manifest (`public/downloads/releases.json`, written by
// `scripts/write-release-manifest.cjs`) closes exactly that hole: it is served
// from our own site, it names the installer for the same version the Downloads
// page offers, and acting on it is a browser download the student confirms.
// When a signed `latest.yml` release appears, electron-updater wins and this
// check stays silent — see `setupAutoUpdate` in main.cjs.
"use strict";

const MANIFEST_URL = "https://clutchmarks.study/downloads/releases.json";

/** Compare `x.y.z` numerically; 1 when `a` is newer, -1 when `b` is, 0 for a tie. */
function compareVersions(a, b) {
  const parse = (value) =>
    String(value == null ? "" : value)
      .trim()
      .replace(/^v/i, "")
      .split(/[.+-]/)
      .slice(0, 3)
      .map((part) => Number.parseInt(part, 10) || 0);
  const left = parse(a);
  const right = parse(b);
  for (let i = 0; i < 3; i += 1) {
    if ((left[i] || 0) !== (right[i] || 0)) return (left[i] || 0) > (right[i] || 0) ? 1 : -1;
  }
  return 0;
}

/**
 * The Windows update to offer, or null.
 *
 * Strictly newer only: an installed 2.0.2 must not be told to "update" to the
 * 2.0.1 installer that is still the published one, and a reinstall from an old
 * `.exe` must not be offered a downgrade.
 */
function windowsUpdateFor(manifest, currentVersion) {
  const channel = manifest && manifest.windows;
  if (!channel || !channel.version || !channel.url) return null;
  if (!/^https:\/\//.test(channel.url)) return null;
  return compareVersions(channel.version, currentVersion) > 0 ? channel : null;
}

module.exports = { MANIFEST_URL, compareVersions, windowsUpdateFor };
