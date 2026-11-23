import { execFileSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";

const ROOT = resolve(import.meta.dirname, "..");
const PUBLIC_DIR = join(ROOT, "apps/web/public");
const BRANDS_DIR = join(ROOT, "registry/brands");
const BRAND_DIRS = readdirSync(BRANDS_DIR, { withFileTypes: true }).filter(
  (entry) => entry.isDirectory() && !entry.name.startsWith("_")
);
const TOTAL_SYSTEMS = BRAND_DIRS.length;
const BRAND_COUNT = BRAND_DIRS.filter((entry) => {
  const manifest = JSON.parse(readFileSync(join(BRANDS_DIR, entry.name, "brand.json"), "utf-8"));
  return (manifest.kind ?? "brand") === "brand";
}).length;
const MOVEMENT_COUNT = TOTAL_SYSTEMS - BRAND_COUNT;

const LOGO_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="7.5" fill="#111110" />
  <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="#fafaf9" />
  <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="#fafaf9" />
  <circle cx="22.1" cy="21.1" r="2.4" fill="#fafaf9" />
</svg>
`;

const FAVICON_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <style>
    .bg { fill: #111110; }
    .fg { fill: #fafaf9; }
    @media (prefers-color-scheme: dark) {
      .bg { fill: #fafaf9; }
      .fg { fill: #111110; }
    }
  </style>
  <rect class="bg" width="32" height="32" rx="7.5" />
  <rect class="fg" x="7.5" y="8.5" width="17" height="2.7" rx="0.5" />
  <rect class="fg" x="14.65" y="8.5" width="2.7" height="15" rx="0.5" />
  <circle class="fg" cx="22.1" cy="21.1" r="2.4" />
</svg>
`;

const APPLE_TOUCH_SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32" fill="none">
  <rect width="32" height="32" rx="0" fill="#111110" />
  <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="#fafaf9" />
  <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="#fafaf9" />
  <circle cx="22.1" cy="21.1" r="2.4" fill="#fafaf9" />
</svg>
`;

const OG_IMAGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630" fill="none">
  <rect width="1200" height="630" fill="#fafaf9" />
  <rect x="44" y="44" width="1112" height="542" rx="18" fill="#ffffff" stroke="#e7e5e0" stroke-width="1.5" />

  <!-- Top-left ToneNote mark + wordmark -->
  <g transform="translate(104, 102)">
    <g transform="scale(1.375)">
      <rect width="32" height="32" rx="7.5" fill="#111110" />
      <rect x="7.5" y="8.5" width="17" height="2.7" rx="0.5" fill="#fafaf9" />
      <rect x="14.65" y="8.5" width="2.7" height="15" rx="0.5" fill="#fafaf9" />
      <circle cx="22.1" cy="21.1" r="2.4" fill="#fafaf9" />
    </g>
    <text x="62" y="29" fill="#111110" font-family="Helvetica Neue, Inter, sans-serif" font-size="22" font-weight="500" letter-spacing="-0.02em">ToneNote</text>
    <line x1="176" y1="11" x2="176" y2="33" stroke="#d9d7d1" stroke-width="1.5" />
    <text x="194" y="29" fill="#4a4945" font-family="Songti SC, STSong, Noto Serif SC, serif" font-size="22" font-weight="400" letter-spacing="0.06em">氛围手册</text>
  </g>

  <!-- Center quiet title block -->
  <text x="104" y="268" fill="#111110" font-family="Songti SC, STSong, Noto Serif SC, serif" font-size="44" font-weight="400" letter-spacing="0.02em">收藏顶级界面美学，</text>
  <text x="104" y="328" fill="#111110" font-family="Songti SC, STSong, Noto Serif SC, serif" font-size="44" font-weight="400" letter-spacing="0.02em">写成 AI 读得懂的氛围手册。</text>
  <text x="106" y="378" fill="#787670" font-family="Helvetica Neue, Inter, sans-serif" font-size="20" font-weight="400" letter-spacing="-0.01em">Curating iconic UI aesthetics into context packs coding agents actually follow.</text>

  <!-- Bottom specimen strips + domain -->
  <g transform="translate(104, 464)">
    <!-- Claude specimen -->
    <rect x="0" y="0" width="166" height="54" rx="10" fill="#faf9f5" stroke="#e2dfd5" stroke-width="1.25" />
    <circle cx="24" cy="27" r="6" fill="#d97757" />
    <text x="42" y="32" fill="#141413" font-family="Georgia, serif" font-size="16" font-weight="400">Claude</text>

    <!-- Notion specimen -->
    <rect x="180" y="0" width="166" height="54" rx="10" fill="#ffffff" stroke="#dfdcd9" stroke-width="1.25" />
    <circle cx="204" cy="27" r="6" fill="#0075de" />
    <text x="222" y="32" fill="#37352f" font-family="Helvetica Neue, Inter, sans-serif" font-size="15.5" font-weight="500">Notion</text>

    <!-- Apple specimen -->
    <rect x="360" y="0" width="166" height="54" rx="10" fill="#f5f5f7" stroke="#d2d2d7" stroke-width="1.25" />
    <circle cx="384" cy="27" r="6" fill="#0071e3" />
    <text x="402" y="32" fill="#1d1d1f" font-family="Helvetica Neue, Inter, sans-serif" font-size="15.5" font-weight="500">Apple</text>

    <!-- Total count badge -->
    <rect x="540" y="0" width="144" height="54" rx="10" fill="#111110" />
    <text x="612" y="32" text-anchor="middle" fill="#fafaf9" font-family="Menlo, JetBrains Mono, monospace" font-size="14" font-weight="500">${TOTAL_SYSTEMS} Systems</text>
  </g>

  <text x="1096" y="497" text-anchor="end" fill="#787670" font-family="Menlo, JetBrains Mono, monospace" font-size="15">tonenote.cherrybook.cc</text>
</svg>
`;

const SITE_WEBMANIFEST = {
  name: "ToneNote · 氛围手册",
  short_name: "ToneNote",
  description: `收藏顶级界面美学，写成 AI 读得懂的氛围手册。收录 ${TOTAL_SYSTEMS} 套开源 UI 设计系统与美学流派（${BRAND_COUNT} 品牌 + ${MOVEMENT_COUNT} 流派）。`,
  start_url: "/",
  display: "standalone",
  background_color: "#fafaf9",
  theme_color: "#fafaf9",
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
    const faviconSvgPath = join(PUBLIC_DIR, "favicon.svg");
    const appleSvgPath = join(tmpDir, "apple-touch-icon.svg");
    const ogSvgPath = join(tmpDir, "og-image.svg");

    writeFileSync(logoSvgPath, LOGO_SVG, "utf-8");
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
      renderPngFromSvg(logoSvgPath, pngPath, size, size);
      return { size, data: readFileSync(pngPath) };
    });

    const icoBuf = buildIcoBuffer(frames);
    writeFileSync(join(PUBLIC_DIR, "favicon.ico"), icoBuf);

    renderPngFromSvg(appleSvgPath, join(PUBLIC_DIR, "apple-touch-icon.png"), 180, 180);
    renderPngFromSvg(logoSvgPath, join(PUBLIC_DIR, "icon-192.png"), 192, 192);
    renderPngFromSvg(logoSvgPath, join(PUBLIC_DIR, "icon-512.png"), 512, 512);
    renderPngFromSvg(ogSvgPath, join(PUBLIC_DIR, "og-image.png"), 1200, 630);

    console.log(
      `[generate-brand-assets] Generated public assets for ${TOTAL_SYSTEMS} Systems (${BRAND_COUNT} Brands + ${MOVEMENT_COUNT} Movements) in ${PUBLIC_DIR} (favicon.ico=${icoBuf.length}B).`
    );
  } finally {
    rmSync(tmpDir, { recursive: true, force: true });
  }
}

main();
