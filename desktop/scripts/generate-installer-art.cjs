#!/usr/bin/env node
// Generates the NSIS artwork from public/brand/mark-512.png. The BMPs are
// hand-encoded as 24-bit files because MUI's bitmap loader is unreliable with
// 32-bit alpha BMPs. Run with --check to prove the checked-in bytes are current.
const fs = require("node:fs");
const path = require("node:path");
const sharp = require("sharp");

const desktop = path.join(__dirname, "..");
const root = path.join(desktop, "..");
const build = path.join(desktop, "build");
const mark = fs.readFileSync(path.join(root, "public", "brand", "mark-512.png"));
const markUri = `data:image/png;base64,${mark.toString("base64")}`;
const ink = "#11110F";
const cream = "#FBF7EE";
const gold = "#F1B34A";
const cyan = "#39B9EE";
const muted = "#6B6358";
const sizes = [16, 24, 32, 48, 64, 128, 256];

const sidebarSvg = (variant) => {
  const uninstall = variant === "uninstaller";
  const footer = uninstall
    ? `<text x="28" y="269" font-family="'Segoe UI', Arial, sans-serif" font-size="9.4" font-weight="600" fill="${cream}">Your notes and progress</text>
       <text x="28" y="284" font-family="'Segoe UI', Arial, sans-serif" font-size="9.4" font-weight="600" fill="${cream}">stay in your account.</text>`
    : `<text x="28" y="269" font-family="'Segoe UI', Arial, sans-serif" font-size="9.4" font-weight="600" fill="${cream}">Notes, cards and</text>
       <text x="28" y="284" font-family="'Segoe UI', Arial, sans-serif" font-size="9.4" font-weight="600" fill="${cream}">past papers in one place.</text>`;
  return `<svg xmlns="http://www.w3.org/2000/svg" width="164" height="314" viewBox="0 0 164 314">
  <defs>
    <linearGradient id="paper" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0" stop-color="#FCF8F0"/>
      <stop offset="1" stop-color="#F1E7D5"/>
    </linearGradient>
    <linearGradient id="rail" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="${gold}"/>
      <stop offset=".72" stop-color="${cyan}"/>
      <stop offset="1" stop-color="${ink}"/>
    </linearGradient>
    <pattern id="dots" width="12" height="12" patternUnits="userSpaceOnUse">
      <circle cx="1" cy="1" r=".7" fill="${ink}" opacity=".055"/>
    </pattern>
    <clipPath id="markClip"><rect x="34" y="26" width="96" height="96" rx="20"/></clipPath>
  </defs>
  <rect width="164" height="314" fill="url(#paper)"/>
  <rect width="164" height="242" fill="url(#dots)"/>
  <circle cx="166" cy="-8" r="98" fill="${gold}" opacity=".13"/>
  <circle cx="150" cy="218" r="60" fill="${cyan}" opacity=".07"/>
  <rect width="4" height="242" fill="url(#rail)"/>
  <rect x="28" y="20" width="108" height="108" rx="26" fill="${ink}"/>
  <image href="${markUri}" x="34" y="26" width="96" height="96" preserveAspectRatio="xMidYMid meet" clip-path="url(#markClip)"/>
  <text x="28" y="165" font-family="Georgia, 'Times New Roman', serif" font-size="17" font-weight="700" fill="${ink}">Clutch Marks</text>
  <text x="28" y="184" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" fill="${ink}">Your study desk</text>
  <text x="28" y="198" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" fill="${muted}">for Windows</text>
  <rect x="28" y="214" width="34" height="3" rx="1.5" fill="${gold}"/>
  <rect y="242" width="164" height="72" fill="${ink}"/>
  ${footer}
  <text x="28" y="303" font-family="'Segoe UI', Arial, sans-serif" font-size="7.2" fill="#AFA597">clutchmarks.study</text>
  <circle cx="143" cy="299" r="2.5" fill="${gold}"/>
</svg>`;
};

const headerSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="150" height="57" viewBox="0 0 150 57">
  <defs>
    <clipPath id="markClip"><rect x="8" y="12" width="32" height="32" rx="9"/></clipPath>
  </defs>
  <rect width="150" height="57" fill="#FFFFFF"/>
  <circle cx="150" cy="0" r="48" fill="${gold}" opacity=".11"/>
  <rect x="4" y="8" width="40" height="40" rx="12" fill="${ink}"/>
  <image href="${markUri}" x="8" y="12" width="32" height="32" preserveAspectRatio="xMidYMid meet" clip-path="url(#markClip)"/>
  <text x="52" y="24" font-family="Georgia, 'Times New Roman', serif" font-size="13" font-weight="700" fill="${ink}">Clutch Marks</text>
  <text x="52" y="36" font-family="'Segoe UI', Arial, sans-serif" font-size="7.5" fill="${muted}">Windows desktop</text>
  <rect x="52" y="43" width="26" height="2.5" rx="1.25" fill="${gold}"/>
  <circle cx="143" cy="47" r="3" fill="${cyan}"/>
</svg>`;

const previewSvg = (sidebar, header, icon) => `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="500" viewBox="0 0 800 500">
  <rect width="800" height="500" fill="#E9E1D3"/>
  <text x="50" y="36" font-family="Georgia, 'Times New Roman', serif" font-size="15" font-weight="700" fill="${ink}">Installer artwork</text>
  <text x="50" y="49" font-family="'Segoe UI', Arial, sans-serif" font-size="8.5" fill="${muted}">Clutch Marks for Windows · native NSIS sizes</text>
  <rect x="56" y="66" width="620" height="386" rx="10" fill="#D4C7B5" opacity=".32"/>
  <rect x="50" y="60" width="620" height="386" rx="10" fill="#FFFFFF" stroke="#D8CCBA"/>
  <clipPath id="windowClip"><rect x="50" y="60" width="620" height="386" rx="10"/></clipPath>
  <g clip-path="url(#windowClip)">
    <image href="data:image/png;base64,${sidebar.toString("base64")}" x="50" y="60" width="164" height="314"/>
    <rect x="50" y="374" width="164" height="72" fill="#FBF7EE"/>
    <image href="data:image/png;base64,${header.toString("base64")}" x="220" y="60" width="150" height="57"/>
    <text x="220" y="151" font-family="Georgia, 'Times New Roman', serif" font-size="22" font-weight="700" fill="${ink}">Welcome to Clutch Marks</text>
    <rect x="220" y="165" width="34" height="3" rx="1.5" fill="${gold}"/>
    <text x="220" y="194" font-family="'Segoe UI', Arial, sans-serif" font-size="12" fill="${ink}">Clutch Marks brings your subjects, notes, flashcards</text>
    <text x="220" y="211" font-family="'Segoe UI', Arial, sans-serif" font-size="12" fill="${ink}">and progress into one calm study desk on Windows.</text>
    <text x="220" y="241" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" fill="${muted}">This will install Clutch Marks for your Windows account.</text>
    <text x="220" y="257" font-family="'Segoe UI', Arial, sans-serif" font-size="10.5" fill="${muted}">You can choose the folder on the next pages.</text>
    <rect x="560" y="370" width="78" height="30" rx="4" fill="${ink}"/>
    <text x="588" y="389" font-family="'Segoe UI', Arial, sans-serif" font-size="10" fill="${cream}">Next</text>
    <rect x="470" y="370" width="78" height="30" rx="4" fill="#F3EEE4" stroke="#D8CCBA"/>
    <text x="494" y="389" font-family="'Segoe UI', Arial, sans-serif" font-size="10" fill="${ink}">Cancel</text>
  </g>
  <rect x="700" y="60" width="70" height="70" rx="16" fill="#D4C7B5" opacity=".28"/>
  <image href="data:image/png;base64,${icon.toString("base64")}" x="704" y="64" width="62" height="62"/>
  <text x="700" y="148" font-family="'Segoe UI', Arial, sans-serif" font-size="8.5" fill="${muted}">App and installer icon</text>
  <text x="50" y="476" font-family="'Segoe UI', Arial, sans-serif" font-size="9" fill="${muted}">Design preview generated from the installer assets. Not a screenshot of the running setup.</text>
</svg>`;

const renderRgb = async (svg, width, height) => {
  const { data, info } = await sharp(Buffer.from(svg))
    .resize(width, height, { fit: "fill" })
    .removeAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });
  if (info.channels !== 3) throw new Error(`expected 3 channels, got ${info.channels}`);
  return { data, width, height };
};

const encodeBmp = ({ data, width, height }) => {
  const rowSize = Math.ceil((width * 3) / 4) * 4;
  const out = Buffer.alloc(54 + rowSize * height);
  out.write("BM", 0, "ascii");
  out.writeUInt32LE(out.length, 2);
  out.writeUInt32LE(54, 10);
  out.writeUInt32LE(40, 14);
  out.writeInt32LE(width, 18);
  out.writeInt32LE(height, 22);
  out.writeUInt16LE(1, 26);
  out.writeUInt16LE(24, 28);
  out.writeUInt32LE(0, 30);
  out.writeUInt32LE(rowSize * height, 34);
  out.writeInt32LE(2835, 38);
  out.writeInt32LE(2835, 42);
  for (let y = 0; y < height; y += 1) {
    const source = (height - 1 - y) * width * 3;
    const target = 54 + y * rowSize;
    for (let x = 0; x < width; x += 1) {
      const from = source + x * 3;
      const to = target + x * 3;
      out[to] = data[from + 2];
      out[to + 1] = data[from + 1];
      out[to + 2] = data[from];
    }
  }
  return out;
};

const encodeIco = (frames) => {
  const header = Buffer.alloc(6 + frames.length * 16);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(frames.length, 4);
  let offset = header.length;
  frames.forEach((frame, index) => {
    const entry = 6 + index * 16;
    const size = sizes[index];
    header[entry] = size === 256 ? 0 : size;
    header[entry + 1] = size === 256 ? 0 : size;
    header.writeUInt16LE(1, entry + 4);
    header.writeUInt16LE(32, entry + 6);
    header.writeUInt32LE(frame.length, entry + 8);
    header.writeUInt32LE(offset, entry + 12);
    offset += frame.length;
  });
  return Buffer.concat([header, ...frames]);
};

async function renderAssets() {
  const sidebar = await renderRgb(sidebarSvg("installer"), 164, 314);
  const uninstaller = await renderRgb(sidebarSvg("uninstaller"), 164, 314);
  const header = await renderRgb(headerSvg, 150, 57);
  const pngSidebar = await sharp(Buffer.from(sidebarSvg("installer"))).png().toBuffer();
  const pngUninstaller = await sharp(Buffer.from(sidebarSvg("uninstaller"))).png().toBuffer();
  const pngHeader = await sharp(Buffer.from(headerSvg)).png().toBuffer();
  const frames = await Promise.all(
    sizes.map((size) => sharp(mark).resize(size, size, { fit: "cover" }).png().toBuffer()),
  );
  const icon = encodeIco(frames);
  const preview = await sharp(
    Buffer.from(previewSvg(pngSidebar, pngHeader, frames[frames.length - 1])),
  )
    .png()
    .toBuffer();

  return new Map([
    ["build/installer-sidebar.bmp", encodeBmp(sidebar)],
    ["build/uninstaller-sidebar.bmp", encodeBmp(uninstaller)],
    ["build/installer-header.bmp", encodeBmp(header)],
    ["build/icon.ico", icon],
    ["build/installer-sidebar.png", pngSidebar],
    ["build/uninstaller-sidebar.png", pngUninstaller],
    ["build/installer-header.png", pngHeader],
    ["build/icon-256.png", frames[frames.length - 1]],
    ["build/installer-preview.png", preview],
  ]);
}

async function main() {
  const assets = await renderAssets();
  if (process.argv.includes("--check")) {
    const stale = [];
    for (const [relative, expected] of assets) {
      const target = path.join(desktop, relative);
      if (!fs.existsSync(target) || !fs.readFileSync(target).equals(expected)) stale.push(relative);
    }
    if (stale.length) {
      console.error(`installer art: FAIL — stale or missing: ${stale.join(", ")}`);
      process.exit(1);
    }
    console.log(`installer art: PASS (${assets.size} files match the brand source)`);
    return;
  }

  fs.mkdirSync(build, { recursive: true });
  for (const [relative, bytes] of assets) {
    fs.writeFileSync(path.join(desktop, relative), bytes);
    console.log(`wrote ${relative} (${bytes.length} bytes)`);
  }
}

main().catch((error) => {
  console.error(`installer art: FAIL — ${error.message}`);
  process.exit(1);
});
