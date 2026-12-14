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

import { execFileSync } from "node:child_process";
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
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import { resolveToneFontPreset, type ToneFontPresetId } from "../packages/core/src/theme-engine";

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

function packTarGz(
  stageSubDir: string,
  archiveName: string
): { path: string; size: number; sha256: string } {
  const archivePath = join(OUT_DIR, archiveName);
  const entries = readdirSync(stageSubDir).sort();
  execFileSync("tar", ["-czf", archivePath, "-C", stageSubDir, ...entries], {
    env: {
      ...process.env,
      // Prevent macOS tar from embedding AppleDouble ._* extended-attribute junk files.
      COPYFILE_DISABLE: "1",
    },
    stdio: "inherit",
  });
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

  // Write SHA256SUMS.txt and clean staging dir
  const sumsContent = `${archives.map((a) => `${a.sha256}  ${a.name}`).join("\n")}\n`;
  writeFileSync(join(OUT_DIR, "SHA256SUMS.txt"), sumsContent, "utf8");
  rmSync(STAGE_DIR, { recursive: true, force: true });

  console.log("[pack-font-release] Built offline font release archives in dist/font-release/:");
  for (const a of archives) {
    console.log(
      `  - ${a.name} (${formatBytes(a.size)}, ${a.chunks} woff2)  sha256:${a.sha256.slice(0, 12)}…`
    );
  }
}

main();
