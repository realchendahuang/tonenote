import { execFileSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC_DIR = join(ROOT, "apps/web/public");

function safeRealpath(filePath) {
  const abs = resolve(filePath);
  try {
    return realpathSync(abs);
  } catch {
    return abs;
  }
}

export function isDirectExecution(metaUrl, argv1 = process.argv[1]) {
  if (!argv1) return false;
  try {
    return safeRealpath(fileURLToPath(metaUrl)) === safeRealpath(argv1);
  } catch {
    return false;
  }
}

export function resolveSandLightBg(rootDir = ROOT) {
  try {
    const palettesSrc = readFileSync(
      join(rootDir, "packages/tokens/src/schema/palettes.ts"),
      "utf-8"
    );
    const defaultBlock = /id:\s*["']neutral["'][\s\S]*?light:\s*\{([\s\S]*?)\}/.exec(palettesSrc);
    const bgMatch = defaultBlock?.[1] && /\bbg:\s*["'](#[0-9a-fA-F]{6})["']/.exec(defaultBlock[1]);
    if (bgMatch?.[1]) {
      return bgMatch[1].toLowerCase();
    }
  } catch {
    // Fallback below
  }
  return "#ffffff";
}

function resolveDisplayVersion() {
  try {
    const typesSrc = readFileSync(join(ROOT, "packages/core/src/types.ts"), "utf-8");
    const m = /TONE_UI_VERSION\s*=\s*"([^"]+)"/.exec(typesSrc);
    if (m?.[1]) {
      return `v${m[1].split(".").slice(0, 2).join(".")}`;
    }
  } catch {
    // Fallback below
  }
  return "v1.2";
}

export function resolveRegistryCountLabel(publicDir = PUBLIC_DIR) {
  try {
    const manifestPath = join(publicDir, "r/tone/manifest.json");
    if (existsSync(manifestPath)) {
      const manifest = JSON.parse(readFileSync(manifestPath, "utf-8"));
      const count = Array.isArray(manifest?.items)
        ? manifest.items.length
        : manifest?.items && typeof manifest.items === "object"
          ? Object.keys(manifest.items).length
          : 0;
      if (count > 0) {
        return `${count} Items · DTCG · Skill`;
      }
    }
  } catch {
    // Fallback below
  }
  return "Pure-Static · DTCG · Skill";
}

const SAND_LIGHT_BG = resolveSandLightBg();
const DISPLAY_VERSION = resolveDisplayVersion();
const REGISTRY_PILLAR_LABEL = resolveRegistryCountLabel();

/**
 * Exact Apple G² continuous squircle path for a 30x30 frame (cornerRadius=7.2, smoothing=0.6),
 * inset by (1, 1) inside a 32x32 viewBox to leave crisp room for a 1.5px stroke.
 */
const SQUIRCLE_30_PATH =
  "M 18.48 0 C 22.512 0 24.529 0 26.069 0.785 A 7.2 7.2 0 0 1 29.215 3.931 C 30 5.471 30 7.488 30 11.52 L 30 18.48 C 30 22.512 30 24.529 29.215 26.069 A 7.2 7.2 0 0 1 26.069 29.215 C 24.529 30 22.512 30 18.48 30 L 11.52 30 C 7.488 30 5.471 30 3.931 29.215 A 7.2 7.2 0 0 1 0.785 26.069 C 0 24.529 0 22.512 0 18.48 L 0 11.52 C 0 7.488 0 5.471 0.785 3.931 A 7.2 7.2 0 0 1 3.931 0.785 C 5.471 0 7.488 0 11.52 0 Z";

/**
 * Monolith T (分体丁字) emblem geometry inside a 32x32 viewBox:
 * Architectural Swiss T with a centered stem (x=13..19, width 6) and a detached
 * right cap (x=21.5..28) separated by a 2.5px gap, spanning 24x20 centered.
 */
const MONOLITH_T_PATHS = (
  inkFill,
  accentFill
) => `  <path d="M4 7.5C4 6.67157 4.67157 6 5.5 6H17.5C18.3284 6 19 6.67157 19 7.5V24.5C19 25.3284 18.3284 26 17.5 26H14.5C13.6716 26 13 25.3284 13 24.5V12H5.5C4.67157 12 4 11.3284 4 10.5V7.5Z" fill="${inkFill}" />
  <rect x="21.5" y="6" width="6.5" height="6" rx="1.5" fill="${accentFill}" />`;

const LOGO_LIGHT_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
${MONOLITH_T_PATHS("#1a1a17", "#bc5215")}
</svg>
`;

const LOGO_DARK_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
${MONOLITH_T_PATHS("#f4f4ef", "#e07630")}
</svg>
`;

const LOGO_MONO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <path
    d="${SQUIRCLE_30_PATH}"
    transform="translate(1 1)"
    fill="#111110"
  />
  <g transform="translate(3.84 3.84) scale(0.76)">
${MONOLITH_T_PATHS("#fdfdfc", "#fdfdfc")}
  </g>
</svg>
`;

/**
 * High-contrast app & browser icon framed in a solid dark Apple G² squircle
 * with a crisp hairline edge so it never vanishes against pure-black OR pure-white
 * tab bars, bookmarks, PWA surfaces, or dark cards — even when OS/browser themes diverge.
 */
const ICON_SQUIRCLE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <path
    d="${SQUIRCLE_30_PATH}"
    transform="translate(1 1)"
    fill="#141413"
    stroke="#ffffff"
    stroke-opacity="0.14"
    stroke-width="0.6"
  />
  <g transform="translate(3.84 3.84) scale(0.76)">
${MONOLITH_T_PATHS("#f4f4ef", "#e07630")}
  </g>
</svg>
`;

const FAVICON_SVG = ICON_SQUIRCLE_SVG;

/** Full-bleed dark square for iOS home screen (iOS applies its own continuous squircle mask). */
const APPLE_TOUCH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" fill="#141413" />
  <g transform="translate(3.52 3.52) scale(0.78)">
${MONOLITH_T_PATHS("#f4f4ef", "#e07630")}
  </g>
</svg>
`;

export const OG_IMAGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <defs>
    <pattern id="tone-grid" width="40" height="40" patternUnits="userSpaceOnUse">
      <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#1a1a17" stroke-opacity="0.045" stroke-width="1" />
    </pattern>
  </defs>

  <!-- Radix Sand Light Ground -->
  <rect width="1200" height="630" fill="${SAND_LIGHT_BG}" />
  <rect width="1200" height="630" fill="url(#tone-grid)" />

  <!-- Crisp Architectural Frame -->
  <rect x="44" y="44" width="1112" height="542" rx="22" fill="#ffffff" stroke="#e8e8e3" stroke-width="1.5" />

  <!-- Top Row: Brand House Mark + Wordmark + Version Pill -->
  <g transform="translate(96, 98)">
    <g transform="scale(1.5)">
${MONOLITH_T_PATHS("#1a1a17", "#bc5215")}
    </g>
    <text x="66" y="33" fill="#1a1a17" font-family="Instrument Sans, Inter, -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif" font-size="26" font-weight="600" letter-spacing="-0.024em">Tone UI</text>
    <rect x="862" y="8" width="146" height="32" rx="16" fill="#f7f7f5" stroke="#e8e8e3" stroke-width="1.25" />
    <circle cx="884" cy="24" r="4" fill="#bc5215" />
    <text x="898" y="29" fill="#4e4d49" font-family="IBM Plex Mono, Menlo, monospace" font-size="13.5" font-weight="500">${DISPLAY_VERSION} · MIT</text>
  </g>

  <!-- Center Architectural Headline (Pure Modern Sans — Zero Serif) -->
  <text x="96" y="256" fill="#1a1a17" font-family="Instrument Sans, Inter, -apple-system, BlinkMacSystemFont, PingFang SC, sans-serif" font-size="52" font-weight="600" letter-spacing="-0.025em">Brand House Design System</text>
  <text x="96" y="318" fill="#4e4d49" font-family="MiSans, HarmonyOS Sans SC, PingFang SC, Inter, -apple-system, sans-serif" font-size="28" font-weight="500" letter-spacing="-0.004em">简约不简单，克制不放肆</text>

  <!-- Feature Pillars Strip (Exact 1008px architectural width with centered labels) -->
  <g transform="translate(96, 368)">
    <rect x="0" y="0" width="246" height="44" rx="10" fill="#f7f7f5" stroke="#e8e8e3" stroke-width="1.25" />
    <text x="123" y="27" text-anchor="middle" fill="#1a1a17" font-family="Inter, -apple-system, sans-serif" font-size="14.5" font-weight="500">Radix Sand · 90/9/1 Surfaces</text>

    <rect x="260" y="0" width="256" height="44" rx="10" fill="#f7f7f5" stroke="#e8e8e3" stroke-width="1.25" />
    <text x="388" y="27" text-anchor="middle" fill="#1a1a17" font-family="Inter, -apple-system, sans-serif" font-size="14.5" font-weight="500">Apple G² Continuous Corners</text>

    <rect x="530" y="0" width="234" height="44" rx="10" fill="#f7f7f5" stroke="#e8e8e3" stroke-width="1.25" />
    <text x="647" y="27" text-anchor="middle" fill="#1a1a17" font-family="Inter, -apple-system, sans-serif" font-size="14.5" font-weight="500">${REGISTRY_PILLAR_LABEL}</text>

    <rect x="778" y="0" width="230" height="44" rx="10" fill="#1a1a17" />
    <text x="893" y="27" text-anchor="middle" fill="${SAND_LIGHT_BG}" font-family="IBM Plex Mono, Menlo, monospace" font-size="14" font-weight="500">Base UI · Tailwind v4</text>
  </g>

  <!-- Bottom Row: 6 Calibrated Accents + Canonical Domain -->
  <line x1="96" y1="468" x2="1104" y2="468" stroke="#e8e8e3" stroke-width="1" />
  <g transform="translate(96, 496)">
    <rect x="0" y="0" width="32" height="32" rx="8" fill="#bc5215" />
    <rect x="44" y="0" width="32" height="32" rx="8" fill="#1a1a17" />
    <rect x="88" y="0" width="32" height="32" rx="8" fill="#205ea6" />
    <rect x="132" y="0" width="32" height="32" rx="8" fill="#24837b" />
    <rect x="176" y="0" width="32" height="32" rx="8" fill="#5e409d" />
    <rect x="220" y="0" width="32" height="32" rx="8" fill="#af3029" />
    <text x="274" y="22" fill="#65645f" font-family="IBM Plex Mono, Menlo, monospace" font-size="14">6 Calibrated Accents + Custom OKLCH</text>
    <text x="1008" y="22" text-anchor="end" fill="#65645f" font-family="IBM Plex Mono, Menlo, monospace" font-size="15" font-weight="500">tonenote.chendahuang.com</text>
  </g>
</svg>
`;

export const SITE_WEBMANIFEST = {
  name: "Tone UI",
  short_name: "Tone UI",
  description:
    "Tone UI — Simple, not simplistic; restrained, not loud. Pure architectural neutral surfaces, OKLCH 90/9/1 accents, bilingual typography, and Apple G² continuous corners.",
  start_url: "/",
  display: "standalone",
  background_color: SAND_LIGHT_BG,
  theme_color: SAND_LIGHT_BG,
  icons: [
    {
      src: "/icon-192.png",
      sizes: "192x192",
      type: "image/png",
      purpose: "any",
    },
    {
      src: "/icon-512.png",
      sizes: "512x512",
      type: "image/png",
      purpose: "any",
    },
  ],
};

function renderPngFromSvg(svgPath, outPngPath, width, height) {
  execFileSync(
    "rsvg-convert",
    ["-w", String(width), "-h", String(height), "-o", outPngPath, svgPath],
    { stdio: "inherit" }
  );
}

/**
 * Pack PNG frames into a standard multi-size Windows/browser ICO file.
 */
function buildIcoBuffer(frames) {
  const headerSize = 6;
  const entrySize = 16;
  const dirSize = headerSize + entrySize * frames.length;
  const totalSize = dirSize + frames.reduce((acc, f) => acc + f.data.length, 0);

  const out = Buffer.alloc(totalSize);
  out.writeUInt16LE(0, 0); // reserved
  out.writeUInt16LE(1, 2); // type = 1 (ICO)
  out.writeUInt16LE(frames.length, 4); // count

  let dataOffset = dirSize;
  frames.forEach((frame, idx) => {
    const entryOffset = headerSize + idx * entrySize;
    out.writeUInt8(frame.size >= 256 ? 0 : frame.size, entryOffset + 0); // width
    out.writeUInt8(frame.size >= 256 ? 0 : frame.size, entryOffset + 1); // height
    out.writeUInt8(0, entryOffset + 2); // color count
    out.writeUInt8(0, entryOffset + 3); // reserved
    out.writeUInt16LE(1, entryOffset + 4); // color planes
    out.writeUInt16LE(32, entryOffset + 6); // bits per pixel
    out.writeUInt32LE(frame.data.length, entryOffset + 8); // bytes in resource
    out.writeUInt32LE(dataOffset, entryOffset + 12); // offset of image data
    frame.data.copy(out, dataOffset);
    dataOffset += frame.data.length;
  });

  return out;
}

function main() {
  mkdirSync(PUBLIC_DIR, { recursive: true });
  const tmpDir = mkdtempSync(join(tmpdir(), "tonenote-assets-"));

  try {
    const logoSvgPath = join(PUBLIC_DIR, "logo.svg");
    const logoDarkSvgPath = join(PUBLIC_DIR, "logo-dark.svg");
    const logoMonoSvgPath = join(PUBLIC_DIR, "logo-mono.svg");
    const faviconSvgPath = join(PUBLIC_DIR, "favicon.svg");
    const appleSvgPath = join(tmpDir, "apple-touch-icon.svg");
    const ogSvgPath = join(tmpDir, "og-image.svg");

    writeFileSync(logoSvgPath, LOGO_LIGHT_SVG, "utf-8");
    writeFileSync(logoDarkSvgPath, LOGO_DARK_SVG, "utf-8");
    writeFileSync(logoMonoSvgPath, LOGO_MONO_SVG, "utf-8");
    writeFileSync(faviconSvgPath, FAVICON_SVG, "utf-8");
    writeFileSync(appleSvgPath, APPLE_TOUCH_SVG, "utf-8");
    writeFileSync(ogSvgPath, OG_IMAGE_SVG, "utf-8");
    writeFileSync(
      join(PUBLIC_DIR, "site.webmanifest"),
      `${JSON.stringify(SITE_WEBMANIFEST, null, 2)}\n`,
      "utf-8"
    );

    const icoSizes = [16, 32, 48];
    const frames = icoSizes.map((size) => {
      const pngPath = join(tmpDir, `icon-${size}.png`);
      renderPngFromSvg(faviconSvgPath, pngPath, size, size);
      return { size, data: readFileSync(pngPath) };
    });

    const icoBuf = buildIcoBuffer(frames);
    writeFileSync(join(PUBLIC_DIR, "favicon.ico"), icoBuf);

    renderPngFromSvg(appleSvgPath, join(PUBLIC_DIR, "apple-touch-icon.png"), 180, 180);
    renderPngFromSvg(faviconSvgPath, join(PUBLIC_DIR, "icon-192.png"), 192, 192);
    renderPngFromSvg(faviconSvgPath, join(PUBLIC_DIR, "icon-512.png"), 512, 512);
    renderPngFromSvg(ogSvgPath, join(PUBLIC_DIR, "og-image.png"), 1200, 630);

    console.log(
      `[generate-brand-assets] Generated Tone UI Brand Kit assets in ${PUBLIC_DIR} (logo/logo-dark/logo-mono/favicon.svg, favicon.ico=${icoBuf.length}B, png icons, og-image.png, site.webmanifest).`
    );
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

if (isDirectExecution(import.meta.url)) {
  main();
}
