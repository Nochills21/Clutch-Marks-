#!/usr/bin/env node
// Installer design contract. Fails until the branded assets, NSIS wiring and
// relative paths exist. Run from the repo root.
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

const desktop = path.join(__dirname, "..");
const pkg = JSON.parse(fs.readFileSync(path.join(desktop, "package.json"), "utf8"));
const nsis = pkg.build && pkg.build.nsis;
const file = (value) => {
  assert.equal(typeof value, "string", "installer path must be a string");
  assert.ok(!/^(?:[A-Za-z]:[\\/]|\/)/.test(value), `installer path is absolute: ${value}`);
  const resolved = path.resolve(desktop, value);
  assert.ok(resolved === desktop || resolved.startsWith(desktop + path.sep), `installer path escapes desktop/: ${value}`);
  return resolved;
};
const read = (value) => {
  const target = file(value);
  assert.ok(fs.existsSync(target), `missing installer asset: ${value}`);
  return fs.readFileSync(target);
};
const bmp = (value, width, height) => {
  const bytes = read(value);
  assert.equal(bytes.toString("ascii", 0, 2), "BM", `${value} is not a BMP`);
  const pixelOffset = bytes.readUInt32LE(10);
  const headerSize = bytes.readUInt32LE(14);
  const actualWidth = bytes.readInt32LE(18);
  const actualHeight = bytes.readInt32LE(22);
  const planes = bytes.readUInt16LE(26);
  const bits = bytes.readUInt16LE(28);
  const compression = bytes.readUInt32LE(30);
  assert.equal(headerSize, 40, `${value} must use a BITMAPINFOHEADER`);
  assert.equal(actualWidth, width, `${value} must be ${width}px wide`);
  assert.equal(actualHeight, height, `${value} must be ${height}px tall`);
  assert.equal(planes, 1, `${value} must have one colour plane`);
  assert.equal(bits, 24, `${value} must be 24-bit, not ${bits}-bit`);
  assert.equal(compression, 0, `${value} must be uncompressed`);
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  assert.ok(bytes.length >= pixelOffset + rowSize * height, `${value} is truncated`);
  return `${width}x${height}, 24-bit`;
};
const ico = (value) => {
  const bytes = read(value);
  assert.equal(bytes.readUInt16LE(0), 0, "ICO reserved field");
  assert.equal(bytes.readUInt16LE(2), 1, "ICO type must be 1");
  const count = bytes.readUInt16LE(4);
  const sizes = [];
  for (let index = 0; index < count; index += 1) {
    const entry = 6 + index * 16;
    const width = bytes[entry] || 256;
    const height = bytes[entry + 1] || 256;
    const bits = bytes.readUInt16LE(entry + 6);
    const length = bytes.readUInt32LE(entry + 8);
    const offset = bytes.readUInt32LE(entry + 12);
    assert.equal(width, height, "ICO frames must be square");
    assert.equal(bits, 32, "ICO frames must declare 32-bit RGBA");
    assert.ok(length > 0 && offset + length <= bytes.length, "ICO frame points outside the file");
    assert.equal(bytes.toString("hex", offset, offset + 8), "89504e470d0a1a0a", "ICO frame must be PNG");
    assert.equal(bytes.readUInt32BE(offset + 16), width, `ICO ${width}px frame has wrong PNG width`);
    assert.equal(bytes.readUInt32BE(offset + 20), height, `ICO ${width}px frame has wrong PNG height`);
    sizes.push(width);
  }
  assert.deepEqual(sizes, [16, 24, 32, 48, 64, 128, 256], "ICO must carry every Windows size");
  return `${count} sizes, 16-256px`;
};

try {
  assert.ok(nsis, "build.nsis is missing");
  assert.equal(nsis.oneClick, false, "installer must stay assisted, not one-click");
  assert.equal(nsis.perMachine, false, "installer must stay per-user");
  assert.equal(nsis.allowToChangeInstallationDirectory, true, "directory choice must remain");
  assert.equal(pkg.build.win.icon, "build/icon.ico");
  assert.equal(nsis.installerSidebar, "build/installer-sidebar.bmp");
  assert.equal(nsis.uninstallerSidebar, "build/uninstaller-sidebar.bmp");
  assert.equal(nsis.installerHeader, "build/installer-header.bmp");
  assert.equal(nsis.installerIcon, "build/icon.ico");
  assert.equal(nsis.uninstallerIcon, "build/icon.ico");
  assert.equal(nsis.include, "build/installer.nsh");
  assert.ok(!JSON.stringify(pkg.build).includes("C:\\Users"), "a machine-specific path is still in the build config");

  const sidebar = bmp(nsis.installerSidebar, 164, 314);
  const uninstaller = bmp(nsis.uninstallerSidebar, 164, 314);
  const header = bmp(nsis.installerHeader, 150, 57);
  const icon = ico(nsis.installerIcon);
  ico(nsis.uninstallerIcon);

  const include = read(nsis.include).toString("utf8");
  assert.match(
    include,
    /!macro customWelcomePage[\s\S]*?!define MUI_WELCOMEPAGE_TITLE\s+"Welcome to Clutch Marks"[\s\S]*?!define MUI_FINISHPAGE_TITLE\s+"Clutch Marks is ready"[\s\S]*?!define MUI_FINISHPAGE_RUN_TEXT\s+"Launch Clutch Marks"[\s\S]*?!insertmacro MUI_PAGE_WELCOME[\s\S]*?!macroend/,
    "installer welcome and finish copy must be page settings",
  );
  assert.match(
    include,
    /!macro customUnWelcomePage[\s\S]*?!define MUI_WELCOMEPAGE_TITLE\s+"Uninstall Clutch Marks"[\s\S]*?!define MUI_WELCOMEPAGE_TEXT\s+"[^"]+"[\s\S]*?!insertmacro MUI_UNPAGE_WELCOME[\s\S]*?!macroend/,
    "uninstaller welcome copy must be set in its own page macro",
  );
  assert.match(
    include,
    /!macro customUninstallPage[\s\S]*?!define MUI_FINISHPAGE_TITLE\s+"Clutch Marks has been removed"[\s\S]*?!define MUI_FINISHPAGE_TEXT\s+"[^"]+"[\s\S]*?!macroend/,
    "uninstaller finish copy must be set before the stock finish page",
  );
  assert.doesNotMatch(include, /MUI_UNTEXT_/, "MUI_UNTEXT_* are language strings, not page settings");
  assert.doesNotMatch(include, /!macro customFinishPage/, "the stock finish-page launch action must remain");
  assert.doesNotMatch(include, /!(?:system|execute)\b/i, "the include must not run shell commands");

  console.log(`installer design: PASS (${sidebar} sidebar, ${uninstaller} uninstaller, ${header} header, ${icon} icon)`);
} catch (error) {
  console.error(`installer design: FAIL — ${error.message}`);
  process.exit(1);
}
