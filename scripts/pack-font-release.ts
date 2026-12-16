/**
 * Builds clean, license-compliant offline font release archives for GitHub Releases
 * (`realchendahuang/tonenote`, tag `fonts-v1` or custom `--tag`).
 *
 * Keeps binary WOFF2 assets out of the MIT Git source tree while giving non-npm
 * projects (static HTML, Python/Go templates, Electron, offline CI, and npm fallback)
 * permanent, checksummed, self-hostable archives with original vendor LICENSE files.
 *
 * Output directory: `dist/font-release/` (gitignored).
 */

import { createHash } from "node:crypto";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, relative, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { gzipSync } from "node:zlib";
import { resolveToneFontPreset, type ToneFontPresetId } from "../packages/core/src/theme-engine";
import { isDirectExecution } from "./_shared/fs.ts";

const __dirname = dirname(fileURLToPath(import.meta.url));
const ROOT = resolve(__dirname, "..");
const PUBLIC_FONTS_DIR = join(ROOT, "apps/web/public/fonts");
const OUT_DIR = join(ROOT, "dist/font-release");
const STAGE_DIR = join(OUT_DIR, ".stage");

function ensureDir(dir: string) {
  mkdirSync(dir, { recursive: true });
}

function copyChecked(src: string, dest: string) {
  if (!existsSync(src)) {
    throw new Error(`[pack-font-release] Missing required source file: ${src}`);
  }
  ensureDir(dirname(dest));
  copyFileSync(src, dest);
}

function copyDirWoff2(srcDir: string, destDir: string): number {
  if (!existsSync(srcDir)) {
    throw new Error(`[pack-font-release] Missing font directory: ${srcDir}`);
  }
  ensureDir(destDir);
  let count = 0;
  for (const name of readdirSync(srcDir).sort()) {
    if (!name.endsWith(".woff2")) continue;
    copyFileSync(join(srcDir, name), join(destDir, name));
    count += 1;
  }
  if (count === 0) {
    throw new Error(`[pack-font-release] No .woff2 files found in ${srcDir}`);
  }
  return count;
}

function buildStandalonePresetCss(
  presetId: Exclude<ToneFontPresetId, "misans" | "system">
): string {
  const preset = resolveToneFontPreset(presetId);
  const importFile =
    presetId === "harmony" ? "./tone-fonts-cjk-harmony.css" : "./tone-fonts-cjk-oppo.css";
  return [
    `/* Tone UI Standalone CJK Bundle (${preset.sourceName}) */`,
    `/* Drop this file alongside ${importFile} and ./cjk/${presetId}/*.woff2, then link ONLY this stylesheet after tone-tokens.css. */`,
    `@import "${importFile}";`,
    "",
    "@layer components {",
    `  :root,`,
    `  :root:lang(zh),`,
    `  [lang^="zh"] {`,
    `    --tone-font-sans: ${preset.zhSansStack};`,
    `    --tone-font-display: ${preset.zhDisplayStack};`,
    `  }`,
    `  :root:lang(en),`,
    `  [lang^="en"] {`,
    `    --tone-font-sans: ${preset.enSansStack};`,
    `    --tone-font-display: ${preset.enDisplayStack};`,
    `  }`,
    "}",
    "",
  ].join("\n");
}

function sha256File(filePath: string): string {
  return createHash("sha256").update(readFileSync(filePath)).digest("hex");
}

/** Fixed epoch for reproducible POSIX ustar archives (2026-01-01T00:00:00Z). */
const DETERMINISTIC_TAR_MTIME_SEC = Math.floor(Date.UTC(2026, 0, 1, 0, 0, 0) / 1000);

function collectSortedRelativeFiles(baseDir: string, currentDir = baseDir): string[] {
  const out: string[] = [];
  for (const entry of readdirSync(currentDir, { withFileTypes: true }).sort((a, b) =>
    a.name.localeCompare(b.name)
  )) {
    const abs = join(currentDir, entry.name);
    if (entry.isDirectory()) {
      out.push(...collectSortedRelativeFiles(baseDir, abs));
    } else if (entry.isFile()) {
      out.push(relative(baseDir, abs).split("\\").join("/"));
    }
  }
  return out;
}

function writeOctalField(buf: Buffer, offset: number, length: number, value: number): void {
  const oct = Math.max(0, Math.floor(value))
    .toString(8)
    .padStart(length - 1, "0");
  buf.write(oct.slice(-(length - 1)), offset, length - 1, "ascii");
  buf[offset + length - 1] = 0;
}

function buildDeterministicUstarHeader(relPath: string, size: number, mode = 0o644): Buffer {
  const header = Buffer.alloc(512, 0);
  let name = relPath;
  let prefix = "";
  if (Buffer.byteLength(relPath, "utf8") > 100) {
    const slashIdx = relPath.lastIndexOf("/");
    if (slashIdx <= 0) {
      throw new Error(`[pack-font-release] Archive path exceeds ustar name limit: ${relPath}`);
    }
    prefix = relPath.slice(0, slashIdx);
    name = relPath.slice(slashIdx + 1);
    if (Buffer.byteLength(name, "utf8") > 100 || Buffer.byteLength(prefix, "utf8") > 155) {
      throw new Error(`[pack-font-release] Archive path exceeds ustar split limit: ${relPath}`);
    }
  }

  header.write(name, 0, 100, "utf8");
  writeOctalField(header, 100, 8, mode);
  writeOctalField(header, 108, 8, 0); // uid = 0
  writeOctalField(header, 116, 8, 0); // gid = 0
  writeOctalField(header, 124, 12, size);
  writeOctalField(header, 136, 12, DETERMINISTIC_TAR_MTIME_SEC);
  header.fill(0x20, 148, 156); // checksum placeholder spaces
  header[156] = 0x30; // '0' regular file
  header.write("ustar\0", 257, 6, "ascii");
  header.write("00", 263, 2, "ascii");
  if (prefix) {
    header.write(prefix, 345, 155, "utf8");
  }

  let checksum = 0;
  for (let i = 0; i < 512; i += 1) {
    checksum += header[i]!;
  }
  const chkOct = checksum.toString(8).padStart(6, "0");
  header.write(chkOct, 148, 6, "ascii");
  header[154] = 0;
  header[155] = 0x20;
  return header;
}

/**
 * Builds a bit-for-bit reproducible `.tar.gz` archive (POSIX ustar, uid/gid=0,
 * fixed mtime, sorted file order, normalized gzip header OS byte = Unix).
 */
export function packTarGz(
  stageSubDir: string,
  archiveName: string,
  outDir = OUT_DIR
): { path: string; size: number; sha256: string } {
  const archivePath = join(outDir, archiveName);
  const files = collectSortedRelativeFiles(stageSubDir);
  const chunks: Buffer[] = [];

  for (const relPath of files) {
    const data = readFileSync(join(stageSubDir, relPath));
    chunks.push(buildDeterministicUstarHeader(relPath, data.length));
    chunks.push(data);
    const rem = data.length % 512;
    if (rem !== 0) {
      chunks.push(Buffer.alloc(512 - rem, 0));
    }
  }
  // End-of-archive marker: two 512-byte zero blocks
  chunks.push(Buffer.alloc(1024, 0));

  const tarBuffer = Buffer.concat(chunks);
  const gzipBuffer = gzipSync(tarBuffer, { level: 9 });
  // Normalize RFC 1952 header mtime (bytes 4..7 = 0) and OS byte (byte 9 = 3 Unix)
  gzipBuffer[4] = 0;
  gzipBuffer[5] = 0;
  gzipBuffer[6] = 0;
  gzipBuffer[7] = 0;
  gzipBuffer[9] = 3;

  ensureDir(outDir);
  writeFileSync(archivePath, gzipBuffer);
  return {
    path: archivePath,
    size: statSync(archivePath).size,
    sha256: sha256File(archivePath),
  };
}

function formatBytes(bytes: number): string {
  if (bytes >= 1024 * 1024) return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  return `${(bytes / 1024).toFixed(1)} KB`;
}

function main() {
  if (!existsSync(join(PUBLIC_FONTS_DIR, "tone-fonts.css"))) {
    throw new Error(
      `[pack-font-release] Missing generated fonts in ${PUBLIC_FONTS_DIR}. Run \`pnpm run build:fonts\` first.`
    );
  }

  rmSync(OUT_DIR, { recursive: true, force: true });
  ensureDir(STAGE_DIR);

  const archives: Array<{
    name: string;
    label: string;
    chunks: number;
    size: number;
    sha256: string;
  }> = [];

  try {
    // 1. Latin + Mono (SIL OFL 1.1)
    {
      const dir = join(STAGE_DIR, "latin-mono");
      ensureDir(dir);
      copyChecked(join(PUBLIC_FONTS_DIR, "tone-fonts.css"), join(dir, "tone-fonts.css"));
      const latinCount = copyDirWoff2(join(PUBLIC_FONTS_DIR, "latin"), join(dir, "latin"));
      const monoCount = copyDirWoff2(join(PUBLIC_FONTS_DIR, "mono"), join(dir, "mono"));
      copyChecked(
        join(ROOT, "node_modules/@fontsource-variable/instrument-sans/LICENSE"),
        join(dir, "licenses/LICENSE-Instrument-Sans.txt")
      );
      copyChecked(
        join(ROOT, "node_modules/inter-ui/LICENSE.txt"),
        join(dir, "licenses/LICENSE-Inter.txt")
      );
      copyChecked(
        join(ROOT, "node_modules/@ibm/plex-mono/LICENSE.txt"),
        join(dir, "licenses/LICENSE-IBM-Plex-Mono.txt")
      );
      writeFileSync(
        join(dir, "README.md"),
        [
          "# Tone UI Offline Font Pack — Latin & Mono",
          "",
          "Contains self-hosted WOFF2 variable/static fonts for Tone UI:",
          "- **Instrument Sans Variable** (`Tone Display`) — SIL OFL 1.1",
          "- **Inter v4.1 Variable (opsz)** (`Tone Sans`) — SIL OFL 1.1",
          "- **IBM Plex Mono** (`Tone Mono`) — SIL OFL 1.1",
          "",
          "## Usage (Static HTML / Any Web Framework)",
          "Extract into your public fonts directory (e.g. `public/fonts/`) and load:",
          "```html",
          '<link rel="stylesheet" href="/fonts/tone-fonts.css" />',
          "```",
          "",
          "Original SIL Open Font License 1.1 texts are bundled under `./licenses/`.",
          "",
        ].join("\n")
      );
      const res = packTarGz(dir, "tone-fonts-latin-mono.tar.gz");
      archives.push({
        name: "tone-fonts-latin-mono.tar.gz",
        label: "Instrument Sans + Inter v4.1 + IBM Plex Mono (SIL OFL 1.1)",
        chunks: latinCount + monoCount,
        size: res.size,
        sha256: res.sha256,
      });
    }

    // 2. CJK Default — MiSans VF (Xiaomi HyperOS)
    {
      const dir = join(STAGE_DIR, "cjk-misans");
      ensureDir(dir);
      copyChecked(
        join(PUBLIC_FONTS_DIR, "tone-fonts-cjk-misans.css"),
        join(dir, "tone-fonts-cjk-misans.css")
      );
      copyChecked(
        join(PUBLIC_FONTS_DIR, "tone-fonts-cjk-misans.css"),
        join(dir, "tone-fonts-cjk.css")
      );
      const count = copyDirWoff2(join(PUBLIC_FONTS_DIR, "cjk/misans"), join(dir, "cjk/misans"));
      copyChecked(
        join(ROOT, "node_modules/@luzixu/mi-sans/LICENSE"),
        join(dir, "licenses/LICENSE-MiSans.txt")
      );
      copyChecked(
        join(ROOT, "node_modules/@luzixu/mi-sans/LICENSE.pdf"),
        join(dir, "licenses/LICENSE-MiSans.pdf")
      );
      writeFileSync(
        join(dir, "README.md"),
        [
          "# Tone UI Offline CJK Font Pack — MiSans VF (Default)",
          "",
          "Frequency-clustered WOFF2 variable slices (`wght 150..700`, `size-adjust: 100%`, CJK-only `unicode-range`).",
          "",
          "## License Notice (Not MIT)",
          "- **Typeface**: MiSans VF by Xiaomi Inc. (HyperOS)",
          "- **License**: Free for personal and commercial use (Web/App embedding allowed; do not modify glyphs or resell the font standalone). Please keep attribution (`MiSans by Xiaomi Inc.`) and the official `licenses/LICENSE-MiSans.pdf`.",
          "- This archive is distributed separately from ToneNote's MIT source code.",
          "",
          "## Usage",
          "Extract into the same directory as `tone-fonts.css` (e.g. `public/fonts/`) and load:",
          "```html",
          '<link rel="stylesheet" href="/fonts/tone-fonts.css" />',
          '<link rel="stylesheet" href="/fonts/tone-fonts-cjk-misans.css" />',
          "```",
          "Works out of the box with Tone UI `tokens.css` (`--tone-font-sans` already binds `Tone CJK Sans`).",
          "",
        ].join("\n")
      );
      const res = packTarGz(dir, "tone-fonts-cjk-misans.tar.gz");
      archives.push({
        name: "tone-fonts-cjk-misans.tar.gz",
        label: "MiSans VF (Xiaomi HyperOS · Free Commercial · Default CJK)",
        chunks: count,
        size: res.size,
        sha256: res.sha256,
      });
    }

    // 3. CJK Optional — HarmonyOS Sans (Huawei · Hanyi)
    {
      const dir = join(STAGE_DIR, "cjk-harmony");
      ensureDir(dir);
      copyChecked(
        join(PUBLIC_FONTS_DIR, "tone-fonts-cjk-harmony.css"),
        join(dir, "tone-fonts-cjk-harmony.css")
      );
      writeFileSync(
        join(dir, "tone-fonts-cjk-harmony-standalone.css"),
        buildStandalonePresetCss("harmony")
      );
      const count = copyDirWoff2(join(PUBLIC_FONTS_DIR, "cjk/harmony"), join(dir, "cjk/harmony"));
      copyChecked(
        join(ROOT, "node_modules/@luzixu/harmonyos-sans/LICENSE"),
        join(dir, "licenses/LICENSE-HarmonyOS-Sans.txt")
      );
      writeFileSync(
        join(dir, "README.md"),
        [
          "# Tone UI Offline CJK Font Pack — HarmonyOS Sans",
          "",
          "Frequency-clustered WOFF2 variable slices (`wght 40..900`, `size-adjust: 100%`, CJK-only `unicode-range`).",
          "",
          "## License Notice (Not MIT)",
          "- **Typeface**: HarmonyOS Sans by Huawei Device Co., Ltd. (Hanyi)",
          "- **License**: Free for personal and commercial use (Web/App embedding allowed; do not modify glyphs or resell the font standalone). See `licenses/LICENSE-HarmonyOS-Sans.txt`.",
          "- This archive is distributed separately from ToneNote's MIT source code.",
          "",
          "## Usage",
          "Extract into `public/fonts/` and load the zero-config standalone stylesheet after `tone-tokens.css`:",
          "```html",
          '<link rel="stylesheet" href="/fonts/tone-fonts.css" />',
          '<link rel="stylesheet" href="/fonts/tone-fonts-cjk-harmony-standalone.css" />',
          "```",
          "(Or load `tone-fonts-cjk-harmony.css` if switching presets dynamically via `@tonenote/core`.)",
          "",
        ].join("\n")
      );
      const res = packTarGz(dir, "tone-fonts-cjk-harmony.tar.gz");
      archives.push({
        name: "tone-fonts-cjk-harmony.tar.gz",
        label: "HarmonyOS Sans (Huawei · Free Commercial)",
        chunks: count,
        size: res.size,
        sha256: res.sha256,
      });
    }

    // 4. CJK Optional — OPPO Sans 4.0 (OPPO · Hanyi)
    {
      const dir = join(STAGE_DIR, "cjk-oppo");
      ensureDir(dir);
      copyChecked(
        join(PUBLIC_FONTS_DIR, "tone-fonts-cjk-oppo.css"),
        join(dir, "tone-fonts-cjk-oppo.css")
      );
      writeFileSync(
        join(dir, "tone-fonts-cjk-oppo-standalone.css"),
        buildStandalonePresetCss("oppo")
      );
      const count = copyDirWoff2(join(PUBLIC_FONTS_DIR, "cjk/oppo"), join(dir, "cjk/oppo"));
      copyChecked(
        join(ROOT, "node_modules/@luzixu/oppo-sans/LICENSE"),
        join(dir, "licenses/LICENSE-OPPO-Sans.txt")
      );
      writeFileSync(
        join(dir, "README.md"),
        [
          "# Tone UI Offline CJK Font Pack — OPPO Sans 4.0",
          "",
          "Frequency-clustered WOFF2 variable slices (`wght 100..700`, `size-adjust: 100%`, CJK-only `unicode-range`).",
          "",
          "## License Notice (Not MIT)",
          "- **Typeface**: OPPO Sans 4.0 by Guangdong OPPO Mobile Telecommunications Corp., Ltd.",
          "- **License**: Free for personal and commercial use (Web/App embedding allowed; do not modify glyphs or resell the font standalone). See `licenses/LICENSE-OPPO-Sans.txt`.",
          "- This archive is distributed separately from ToneNote's MIT source code.",
          "",
          "## Usage",
          "Extract into `public/fonts/` and load the zero-config standalone stylesheet after `tone-tokens.css`:",
          "```html",
          '<link rel="stylesheet" href="/fonts/tone-fonts.css" />',
          '<link rel="stylesheet" href="/fonts/tone-fonts-cjk-oppo-standalone.css" />',
          "```",
          "(Or load `tone-fonts-cjk-oppo.css` if switching presets dynamically via `@tonenote/core`.)",
          "",
        ].join("\n")
      );
      const res = packTarGz(dir, "tone-fonts-cjk-oppo.tar.gz");
      archives.push({
        name: "tone-fonts-cjk-oppo.tar.gz",
        label: "OPPO Sans 4.0 (OPPO · Free Commercial)",
        chunks: count,
        size: res.size,
        sha256: res.sha256,
      });
    }

    // Write SHA256SUMS.txt
    const sumsContent = `${archives.map((a) => `${a.sha256}  ${a.name}`).join("\n")}\n`;
    writeFileSync(join(OUT_DIR, "SHA256SUMS.txt"), sumsContent, "utf8");
  } finally {
    rmSync(STAGE_DIR, { recursive: true, force: true });
  }

  console.log("[pack-font-release] Built offline font release archives in dist/font-release/:");
  for (const a of archives) {
    console.log(
      `  - ${a.name} (${formatBytes(a.size)}, ${a.chunks} woff2)  sha256:${a.sha256.slice(0, 12)}…`
    );
  }
}

if (isDirectExecution(import.meta.url)) {
  main();
}
