/* ==========================================================================
 * Tone UI · Pure-Static Site Assets & Offline Skill CLI Builder
 *
 * Emits every static artifact previously generated dynamically by Cloudflare
 * Worker routes directly into `apps/web/public/` so the site deploys with
 * zero Worker runtime code:
 *   - Offline 24-rule `tone.mjs` compiled via esbuild (audit + scan + fix + init + theme + verify)
 *   - `/.well-known/skills/*` & `/skill/*`
 *   - `/r/tone/fonts-{misans,harmony,oppo,system}.json`
 *   - `/r/tone/theme.json` & `/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json`
 *   - `/r/tone/audit-rules.json`
 *   - `/packs/tone/bundle.zip`
 *   - `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`, `/og/tone.svg`, `/api/systems.json`
 *   - `/_redirects` (including legacy `/packs/tone/native/*` -> `/r/tone/native/*` 301 aliases)
 * ========================================================================== */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { deflateRawSync } from "node:zlib";
import * as esbuild from "esbuild";
import {
  createZipArchive,
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_AUDIT_RULES_CATALOG,
  TONE_FONT_PRESETS,
  TONE_UI_DISPLAY_VERSION,
  TONE_UI_VERSION,
  type SystemPack,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import {
  CANONICAL_PRODUCTION_ORIGIN,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderRobotsTxt,
  renderSitemapXml,
  renderStaticRedirects,
  renderStaticSystemsCatalogJson,
  renderSystemOgSvg,
} from "./site-meta.ts";

const SKILL_SLUG = "tone-ui";
const SKILL_SYSTEM_ID = "TN-BRAND-111";
const GITHUB_FONTS_RELEASE_BASE =
  "https://github.com/realchendahuang/tonenote/releases/download/fonts-v1";

const STATIC_THEME_PRESET_IDS = [
  "obsidian",
  "terracotta",
  "cobalt",
  "forest",
  "indigo",
  "crimson",
] as const;

const AUDIT_RULE_COUNT = TONE_AUDIT_RULES_CATALOG.length;
const LAST_AUDIT_RULE_ID =
  TONE_AUDIT_RULES_CATALOG[AUDIT_RULE_COUNT - 1]?.id ??
  `TONE-${String(AUDIT_RULE_COUNT).padStart(3, "0")}`;

const SKILL_DESCRIPTION = `Tone UI (TN-BRAND-111 ${TONE_UI_DISPLAY_VERSION}) pure-static, progressive-disclosure-first AI-Native Brand House Design System — React 19 Full (@base-ui/react + Tailwind CSS v4 + motion/react, zero Radix UI, zero WebGL2), Vue 3 Core (37 SFCs), Vanilla Core Runtime, and Svelte 5 CSS & Contract Blueprint: Radix Sand warm-neutral surfaces, Pure Ink Monochrome & OKLCH 90/9/1 accents, Apple G² continuous squircle geometry, 3-primitive pure CSS overlay-only glass, @tone-ui/sdk headless runtime, @tone-ui/json-render constrained Generative UI, atomic shadcn v3 registry, native SwiftUI/Compose/MiniProgram token bridges, and built-in offline ${AUDIT_RULE_COUNT}-rule compliance audit (TONE-001–${LAST_AUDIT_RULE_ID}). Always syncs with https://tonenote.chendahuang.com via ETag. Use whenever the user asks to build, style, refactor, or audit UI with Tone UI ("用 Tone UI", "按 Tone 风格写界面", "接入 tone registry", "导出 Tone 原生 Token", "build with Tone UI").`;

function writeTextIfChanged(filePath: string, content: string): void {
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return;
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, content, "utf-8");
}

function writeBinaryIfChanged(filePath: string, bytes: Uint8Array): void {
  if (existsSync(filePath)) {
    const existing = readFileSync(filePath);
    if (existing.byteLength === bytes.byteLength && existing.equals(bytes)) {
      return;
    }
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, bytes);
}

function renderBootstrapSkillMd(origin: string, contentHash: string): string {
  return `---
name: ${SKILL_SLUG}
description: >-
  ${SKILL_DESCRIPTION}
metadata:
  version: "${TONE_UI_VERSION}"
  systemId: "${SKILL_SYSTEM_ID}"
  ssot: "${origin}"
  contentHash: "${contentHash}"
  syncScript: "scripts/tone.mjs"
---

# Tone UI — Pure-Static Progressive-Disclosure Design System Skill (SSOT: \`${origin}\`)

> **Single Source of Truth & Anti-Bloat Rule (\`MUST\`)**: \`${origin}\` is the ONLY authoritative source for Tone UI rules, tokens, component inventories, and Props APIs. **NEVER** dump 155 KB \`tokens.css\`, 59 KB \`DESIGN.md\`, or 20–194 KB L3 \`docs/<slug>.md\` into context — start small at L0 (\`start.md\` / \`lite.md\`) and pull only the exact L1/L2 cards (\`api/<slug>.md\`, \`recipes/*.md\`) required for the active file batch.

## Mandatory 4-Step Progressive Workflow (Zero Half-Migrations · Zero AI-Slop Copy)

Resolve \`<skill-dir>\` as the directory containing this \`SKILL.md\`.

### 1. Start Small at L0 & Sync (~30ms on HTTP 304)

\`\`\`bash
# Fetch L0 Start Router (~2.3 KB, ETag-cached) or Golden-15 Lite Floor (~4.2 KB):
node <skill-dir>/scripts/tone.mjs start
node <skill-dir>/scripts/tone.mjs lite

# Refresh cache & self-update local skill script (~30ms on HTTP 304, uses slim slug-index.json):
node <skill-dir>/scripts/tone.mjs sync --quiet

# Optional: lock permanent guardrails + prebuild gate into a downstream repo:
node <skill-dir>/scripts/tone.mjs init --target all --gate
\`\`\`

### 2. Inventory All Files, Auto-Fix Defaults & Pull Slim L2 APIs / Recipes

Before editing any page, enumerate **every** UI/style file in scope and run the deterministic Tailwind-to-Tone codemod:

\`\`\`bash
# Inventory & score all UI/CSS files + write batched alignment plan (.tone/alignment.json)
node <skill-dir>/scripts/tone.mjs scan src/ --write-plan

# Deterministic cleanup of Tailwind default colors/radii/shadows, font-bold, transition-all
node <skill-dir>/scripts/tone.mjs fix src/ --write

# Pull slim L2 component API cards (~1.8 KB with canonical import path & expanded enums — zero full TSX bloat)
node <skill-dir>/scripts/tone.mjs api button dialog tabs

# Pull copy-paste official screen recipes (settings | dashboard | list-detail | auth | modal-form | landing)
node <skill-dir>/scripts/tone.mjs recipe settings

# Pull 4-phase alignment protocol or independent critic rubric
node <skill-dir>/scripts/tone.mjs guide align

# Search slugs across L0–L4 or print exact atomic shadcn v3 install command
node <skill-dir>/scripts/tone.mjs search dialog --layer L1
node <skill-dir>/scripts/tone.mjs add button dialog --accent terracotta

# Generate custom HEX OKLCH theme CSS locally offline or fetch Web/Native tokens
node <skill-dir>/scripts/tone.mjs theme --accent "#d95d39" --canvas sand --out src/styles/tone-theme-override.css
node <skill-dir>/scripts/tone.mjs tokens tone-css --out src/styles/tone.css
node <skill-dir>/scripts/tone.mjs tokens swiftui --out ToneTokens.swift
\`\`\`

### 3. Dedicated Copy Diet Pass (Mandatory Subtraction Pass)

Before running the final audit, make a dedicated subtraction pass over every edited file and **delete** redundant microcopy:
- Delete ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`) and decorative numbered prefixes (\`01 · OVERVIEW\`).
- Delete \`<p className="text-xs">\` captions and explanatory filler subtitles under headings, cards, and settings rows (*"Manage your settings here"*, *"在这里管理您的…"* , *"点击下方…"*).
- Replace solid/pulsing status dots and pastel status boxes with chromeless \`1.5px\` optical linear icons (\`<ToneBadge tone="..." />\`, \`<ToneStatusIcon />\`, \`<ToneSpinner />\`).

### 4. Hard Offline ${AUDIT_RULE_COUNT}-Rule Compliance Gate & Visual Verify (Mandatory · ~20ms Local)

Run the embedded ${AUDIT_RULE_COUNT}-rule RFC 2119 offline compliance checker across the **entire** UI directory (zero network calls, zero source upload):

\`\`\`bash
node <skill-dir>/scripts/tone.mjs audit src/ --align --receipt
node <skill-dir>/scripts/tone.mjs verify http://localhost:3000
\`\`\`

Fix **every** \`MUST\` violation (\`TONE-001\`–\`${LAST_AUDIT_RULE_ID}\`) — including \`12px\` floor & zero micro eyebrows (\`TONE-009\`), leftover Tailwind palettes (\`TONE-011\`), double-dimming (\`TONE-012\`), AI-slop copy (\`TONE-013\`), legacy Radix/\`asChild\` (\`TONE-014\`), hardcoded colors (\`TONE-015\`), polarity isolation (\`TONE-016\`), undefined \`--tone-*\` vars (\`TONE-017\`), alignment geometry/controls/nested borders (\`TONE-018\`–\`TONE-020\`), retired variants (\`TONE-021\`), primitive skin hacks (\`TONE-022\`), neon glows/inline blur (\`TONE-023\`), and pastel status boxes / status dots / \`Sparkles\`/\`Wand2\` (\`TONE-024\`) — until the receipt verdict prints \`PASS\` with \`MUST: 0\`.

## Invariant Charter (Never Violate)

- **Simple, not simplistic; restrained, not loud** (简约不简单，克制不放肆): 90% warm-neutral Radix Sand ground (\`--tone-bg*\`), 9% monochrome hierarchy (\`--tone-primary\`), max 1% accent (\`--tone-accent\`).
- **Plain neutral panels for layouts; 3-primitive pure CSS glass strictly for overlays**: only \`.tone-glass-bar\`, \`.tone-glass-floating\`, and \`.tone-glass-pill-active\` (tier \`Vessel\` permanently retired); never stack border-in-border or use \`transition-all\`.
- **Hard \`12px\` floor & \`400/500/600\` weights**: never use \`< 12px\` micro-text, \`font-bold/extrabold/black\`, serif/Songti UI, \`Cal Sans\`, or hotlinked \`tonenote.chendahuang.com/fonts/*\`.

## Zero-Shell / Cloud Fallback (Progressive L0 -> L1 -> L2)

If shell execution is unavailable in your environment:
1. Read L0 first: \`${origin}/r/tone/start.md\` (<= 2.5 KB) or \`${origin}/r/tone/lite.md\` (<= 4.5 KB).
2. Pull only needed L1/L2 cards: \`${origin}/r/tone/guides/align.md\`, \`${origin}/r/tone/index/intents.md\`, \`${origin}/r/tone/recipes/index.md\`, and slim \`${origin}/r/tone/api/<slug>.md\` (~1.8 KB).
3. Inspect compliance rules at \`${origin}/r/tone/audit-rules.json\` and run live browser inspection via \`${origin}/packs/tone/tone-inspector.js\`. Load L3 \`${origin}/r/tone/docs/<slug>.md\` or \`${origin}/packs/tone/DESIGN.md\` **only** when editing component internals.
`;
}

function renderInstallScript(origin: string, contentHash: string): string {
  return `#!/usr/bin/env sh
# Tone UI Pure-Static Live-Sync Agent Skill Installer (SSOT: ${origin}, hash: ${contentHash})
# Usage: curl -fsSL ${origin}/skill/install.sh | sh
set -eu

ORIGIN="\${TONE_UI_ORIGIN:-${origin}}"
SKILL_NAME="${SKILL_SLUG}"
CANONICAL_ROOT="\${TONE_SKILL_HOME:-\${HOME}/.agents/skills}"
CANONICAL_DIR="\${CANONICAL_ROOT}/\${SKILL_NAME}"

download_file() {
  src_url="$1"
  dest_path="$2"
  dest_dir="$(dirname "$dest_path")"
  mkdir -p "$dest_dir"
  tmp_file="\${dest_path}.tmp.$$"
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL --retry 2 --connect-timeout 10 "$src_url" -o "$tmp_file"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$tmp_file" "$src_url"
  else
    echo "[tone-ui] Error: curl or wget is required." >&2
    exit 1
  fi
  mv "$tmp_file" "$dest_path"
}

link_skill_dir() {
  target_parent="$1"
  target_link="\${target_parent}/\${SKILL_NAME}"
  [ "$target_link" = "$CANONICAL_DIR" ] && return 0
  mkdir -p "$target_parent"
  if [ -L "$target_link" ]; then
    rm -f "$target_link"
  elif [ -d "$target_link" ]; then
    backup="\${target_link}.bak.$(date +%s)"
    mv "$target_link" "$backup"
    echo "[tone-ui] Backed up previous skill directory -> $backup"
  fi
  if ln -s "$CANONICAL_DIR" "$target_link" 2>/dev/null; then
    echo "[tone-ui] Linked   $target_link -> $CANONICAL_DIR"
  else
    mkdir -p "\${target_link}/scripts"
    cp "\${CANONICAL_DIR}/SKILL.md" "\${target_link}/SKILL.md"
    cp "\${CANONICAL_DIR}/scripts/tone.mjs" "\${target_link}/scripts/tone.mjs"
    chmod +x "\${target_link}/scripts/tone.mjs"
    echo "[tone-ui] Copied   $target_link"
  fi
}

echo "[tone-ui] Installing Live-Sync Skill from \${ORIGIN}..."
download_file "\${ORIGIN}/.well-known/skills/\${SKILL_NAME}/SKILL.md" "\${CANONICAL_DIR}/SKILL.md"
download_file "\${ORIGIN}/.well-known/skills/\${SKILL_NAME}/scripts/tone.mjs" "\${CANONICAL_DIR}/scripts/tone.mjs"
chmod +x "\${CANONICAL_DIR}/scripts/tone.mjs"
echo "[tone-ui] Installed \${CANONICAL_DIR}"

if [ "\${TONE_NO_LINK:-0}" != "1" ]; then
  [ -d "\${HOME}/.claude" ] && link_skill_dir "\${HOME}/.claude/skills"
  [ -d "\${HOME}/.cursor" ] && link_skill_dir "\${HOME}/.cursor/skills"
  [ -d "\${HOME}/.codex" ] && link_skill_dir "\${HOME}/.codex/skills"
  [ -d "\${HOME}/.gemini/antigravity" ] && link_skill_dir "\${HOME}/.gemini/antigravity/skills"
  [ -d "\${HOME}/.gemini/config" ] && link_skill_dir "\${HOME}/.gemini/config/skills"
fi

if command -v node >/dev/null 2>&1; then
  TONE_UI_ORIGIN="$ORIGIN" node "\${CANONICAL_DIR}/scripts/tone.mjs" sync --quiet --no-self-update || true
fi

echo ""
echo "[tone-ui] Ready! Offline ${AUDIT_RULE_COUNT}-rule audit (TONE-001–${LAST_AUDIT_RULE_ID}) + Progressive Disclosure L0–L2 + OKLCH theme CLI installed."
echo "          Start (L0):   node \${CANONICAL_DIR}/scripts/tone.mjs start"
echo "          Lock a repo:  node \${CANONICAL_DIR}/scripts/tone.mjs init --target all --gate"
echo "          Audit a repo: node \${CANONICAL_DIR}/scripts/tone.mjs audit src/ --align --receipt"
`;
}

export interface FontPresetRegistryItem {
  $schema: string;
  name: string;
  type: "registry:style";
  title: string;
  description: string;
  dependencies: string[];
  registryDependencies: string[];
  files: Array<{
    path: string;
    type: "registry:file";
    target: string;
    content: string;
  }>;
  docs: string;
  meta: {
    version: string;
    slug: string;
    layer: "L0";
    preset: string;
    cjkSource: string;
    cjkPackage: string | null;
    contentHash?: string;
    offlineArchives: {
      releaseTag: string;
      latinMono: string;
      cjk: string | null;
      checksums: string;
    };
  };
}

export function buildFontPresetItem(
  origin: string,
  presetId: string,
  contentHash?: string
): FontPresetRegistryItem {
  const preset = resolveToneFontPreset(presetId);
  const deps = [
    "@fontsource-variable/instrument-sans",
    "inter-ui",
    ...(preset.npmPackage ? [preset.npmPackage] : []),
    "@ibm/plex-mono",
  ];
  const cjkImport = preset.npmPackage ? `@import "${preset.npmPackage}/wght.css";` : null;
  const cjkArchiveUrl =
    preset.id === "system"
      ? null
      : `${GITHUB_FONTS_RELEASE_BASE}/tone-fonts-cjk-${preset.id}.tar.gz`;
  const latinArchiveUrl = `${GITHUB_FONTS_RELEASE_BASE}/tone-fonts-latin-mono.tar.gz`;
  const attributionLine = preset.attribution
    ? ` * - CJK Preset: ${preset.sourceName} (${preset.attribution} · ${preset.license})`
    : ` * - CJK Preset: ${preset.sourceName} (0 KB CJK WebFont; relies on native OS fonts)`;
  const cssContent = [
    "/* ==========================================================================",
    ` * Tone UI Self-Hosted Bilingual Fonts (${preset.labelEn} Preset)`,
    " * - Bundled locally inside your own app via npm (zero external CDN / zero hotlinking)",
    attributionLine,
    ` * - Packages: ${deps.join(", ")}`,
    ` * - Offline / Non-npm fallback: ${latinArchiveUrl}${cjkArchiveUrl ? ` + ${cjkArchiveUrl}` : ""}`,
    " * ========================================================================== */",
    '@import "@fontsource-variable/instrument-sans/wght.css";',
    '@import "@fontsource-variable/instrument-sans/wght-italic.css";',
    '@import "inter-ui/inter-variable.css";',
    ...(cjkImport ? [cjkImport] : []),
    '@import "@ibm/plex-mono/css/ibm-plex-mono-default.min.css";',
    "",
  ].join("\n");

  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: preset.id === "misans" ? "fonts" : `fonts-${preset.id}`,
    type: "registry:style",
    title: `Tone UI Self-Hosted Bilingual Fonts (${preset.labelEn})`,
    description: `Installs Tone UI's curated cross-OS font stack (${preset.sourceName} + Instrument Sans + Inter v4.1 opsz + IBM Plex Mono) locally via npm (or via GitHub Releases fonts-v1 offline tarballs for static HTML / non-npm apps).`,
    dependencies: deps,
    registryDependencies: [`${origin}/r/tone/base.json`],
    files: [
      {
        path: "styles/tone-fonts.css",
        type: "registry:file",
        target: "src/styles/tone-fonts.css",
        content: cssContent,
      },
    ],
    docs: `Import "./styles/tone-fonts.css" once in your root layout. Static presets: /r/tone/fonts-misans.json, /r/tone/fonts-harmony.json, /r/tone/fonts-oppo.json, /r/tone/fonts-system.json.${preset.attribution ? ` Attribution: ${preset.sourceName} by ${preset.attribution}.` : ""}`,
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      layer: "L0",
      preset: preset.id,
      cjkSource: preset.sourceName,
      cjkPackage: preset.npmPackage,
      ...(contentHash ? { contentHash } : {}),
      offlineArchives: {
        releaseTag: "fonts-v1",
        latinMono: latinArchiveUrl,
        cjk: cjkArchiveUrl,
        checksums: `${GITHUB_FONTS_RELEASE_BASE}/SHA256SUMS.txt`,
      },
    },
  };
}

function buildStaticThemePresetItem(origin: string, accentId: string): Record<string, unknown> {
  const derived = deriveToneOklchTheme({ accent: accentId, canvas: "sand", font: "misans" });
  return {
    $schema: "https://ui.shadcn.com/schema/registry-item.json",
    name: accentId === "obsidian" ? "tone-theme" : `tone-theme-${accentId}`,
    type: "registry:style",
    title: `Tone UI Theme (${derived.presetId ?? derived.accentHex} · ${derived.canvasId})`,
    description: `Static Tone UI OKLCH theme override with ${derived.canvasId} neutral ground, MiSans VF bilingual typography, family-harmonized semantics, and locked Apple G² corners (WCAG 2.1 + APCA verified): accent=${derived.accentHex}.`,
    dependencies: [],
    registryDependencies: [`${origin}/r/tone/base.json`],
    cssVars: {
      light: {
        background: derived.lightVars["--tone-bg"],
        foreground: derived.lightVars["--tone-ink"],
        card: derived.lightVars["--tone-bg-surface"],
        "card-foreground": derived.lightVars["--tone-ink"],
        popover: derived.lightVars["--tone-bg-popover"],
        "popover-foreground": derived.lightVars["--tone-ink"],
        primary: derived.lightVars["--tone-primary"],
        "primary-foreground": derived.lightVars["--tone-ink-on-primary"],
        secondary: derived.lightVars["--tone-bg-subtle"],
        "secondary-foreground": derived.lightVars["--tone-ink"],
        muted: derived.lightVars["--tone-bg-subtle"],
        "muted-foreground": derived.lightVars["--tone-ink-muted"],
        accent: derived.lightVars["--tone-accent"],
        "accent-foreground": derived.lightVars["--tone-ink-on-accent"],
        destructive: derived.lightVars["--tone-danger"],
        "destructive-foreground": "#ffffff",
        border: derived.lightVars["--tone-border"],
        input: derived.lightVars["--tone-border-strong"],
        ring: derived.lightVars["--tone-ring"],
        radius: derived.lightVars["--tone-radius-md"],
      },
      dark: {
        background: derived.darkVars["--tone-bg"],
        foreground: derived.darkVars["--tone-ink"],
        card: derived.darkVars["--tone-bg-surface"],
        "card-foreground": derived.darkVars["--tone-ink"],
        popover: derived.darkVars["--tone-bg-popover"],
        "popover-foreground": derived.darkVars["--tone-ink"],
        primary: derived.darkVars["--tone-primary"],
        "primary-foreground": derived.darkVars["--tone-ink-on-primary"],
        secondary: derived.darkVars["--tone-bg-stage"],
        "secondary-foreground": derived.darkVars["--tone-ink"],
        muted: derived.darkVars["--tone-bg-stage"],
        "muted-foreground": derived.darkVars["--tone-ink-muted"],
        accent: derived.darkVars["--tone-accent"],
        "accent-foreground": derived.darkVars["--tone-ink-on-accent"],
        destructive: derived.darkVars["--tone-danger"],
        "destructive-foreground": "#ffffff",
        border: derived.darkVars["--tone-border"],
        input: derived.darkVars["--tone-border-strong"],
        ring: derived.darkVars["--tone-ring"],
      },
    },
    files: [
      {
        path: "styles/tone-theme-override.css",
        type: "registry:file",
        target: "src/styles/tone-theme-override.css",
        content: `${derived.css}\n`,
      },
    ],
    docs: 'Import "./styles/tone-theme-override.css" right after "./styles/tone-tokens.css". For arbitrary custom HEX colors or canvas presets, run `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent "#e54d2e" --canvas sand --out src/styles/tone-theme-override.css`.',
    meta: {
      version: TONE_UI_VERSION,
      slug: "tone",
      accentHex: derived.accentHex,
      canvasId: derived.canvasId,
      fontId: derived.fontId,
      familyId: derived.familyId,
      presetId: derived.presetId,
      semanticCollision: derived.semanticCollision,
      wcag: derived.wcag,
      apca: derived.apca,
    },
  };
}

export interface BuildStaticSiteAssetsOptions {
  rootDir: string;
  publicDir: string;
  publicPacksDir: string;
  publicRegistryDir: string;
  manifestIndex: ToneNoteManifestIndex;
  tonePack: SystemPack;
  origin?: string;
}

export function staticSiteAssetsComplete(opts: {
  publicDir: string;
  publicPacksDir: string;
  publicRegistryDir: string;
}): boolean {
  const required = [
    join(opts.publicDir, "llms.txt"),
    join(opts.publicDir, "llms-full.txt"),
    join(opts.publicDir, "robots.txt"),
    join(opts.publicDir, "sitemap.xml"),
    join(opts.publicDir, "_redirects"),
    join(opts.publicDir, "og/tone.svg"),
    join(opts.publicDir, "api/systems.json"),
    join(opts.publicDir, ".well-known/skills/index.json"),
    join(opts.publicDir, ".well-known/skills/tone-ui/SKILL.md"),
    join(opts.publicDir, ".well-known/skills/tone-ui/scripts/tone.mjs"),
    join(opts.publicDir, "skill/install.sh"),
    join(opts.publicDir, "skill/SKILL.md"),
    join(opts.publicDir, "skill/tone.mjs"),
    join(opts.publicRegistryDir, "tone/theme.json"),
    join(opts.publicRegistryDir, "tone/themes/terracotta.json"),
    join(opts.publicRegistryDir, "tone/fonts-harmony.json"),
    join(opts.publicRegistryDir, "tone/audit-rules.json"),
    join(opts.publicPacksDir, "tone/bundle.zip"),
  ];
  return required.every((p) => existsSync(p));
}

export function buildStaticSiteAssets(opts: BuildStaticSiteAssetsOptions): void {
  const {
    rootDir,
    publicDir,
    publicPacksDir,
    publicRegistryDir,
    manifestIndex,
    tonePack,
    origin = CANONICAL_PRODUCTION_ORIGIN,
  } = opts;
  const contentHash = manifestIndex.contentHash;
  const tonePackDir = join(publicPacksDir, "tone");
  const toneRegDir = join(publicRegistryDir, "tone");

  // 1. Static font preset registry items (`fonts.json` + `fonts-{misans,harmony,oppo,system}.json`)
  for (const preset of TONE_FONT_PRESETS) {
    const item = buildFontPresetItem(origin, preset.id, contentHash);
    const json = `${JSON.stringify(item, null, 2)}\n`;
    writeTextIfChanged(join(toneRegDir, `fonts-${preset.id}.json`), json);
    if (preset.id === "misans") {
      writeTextIfChanged(join(toneRegDir, "fonts.json"), json);
    }
  }

  // 2. Static theme preset registry items (`theme.json` + `themes/{obsidian..crimson}.json`)
  for (const accentId of STATIC_THEME_PRESET_IDS) {
    const item = buildStaticThemePresetItem(origin, accentId);
    const json = `${JSON.stringify(item, null, 2)}\n`;
    writeTextIfChanged(join(toneRegDir, "themes", `${accentId}.json`), json);
    if (accentId === "obsidian") {
      writeTextIfChanged(join(toneRegDir, "theme.json"), json);
    }
  }

  // 3. Static compliance audit rules catalog (`/r/tone/audit-rules.json`)
  writeTextIfChanged(
    join(toneRegDir, "audit-rules.json"),
    `${JSON.stringify(
      {
        systemId: SKILL_SYSTEM_ID,
        version: TONE_UI_VERSION,
        contentHash,
        rules: TONE_AUDIT_RULES_CATALOG,
      },
      null,
      2
    )}\n`
  );

  // 4. Remove duplicate physical native files under `/packs/tone/native/*`
  //    (canonical native tokens live once under `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}`
  //    and legacy `/packs/tone/native/*` URLs 301-redirect via `_redirects`).
  const duplicateNativeDir = join(tonePackDir, "native");
  if (existsSync(duplicateNativeDir)) {
    rmSync(duplicateNativeDir, { recursive: true, force: true });
  }

  // 5. Static DEFLATE `bundle.zip` under `/packs/tone/bundle.zip`
  const zipEntries: Array<{ name: string; content: string }> = [];
  const bundleFiles = [
    "pack.json",
    "SKILL.md",
    "DESIGN.md",
    "tokens.css",
    "tone.css",
    "tailwind-v4.css",
    "shadcn-theme.css",
    "tokens.json",
    "figma-variables.json",
    "primitives.tsx",
    "extensions.tsx",
    "showcase.tsx",
  ];
  for (const rel of bundleFiles) {
    const abs = join(tonePackDir, rel);
    if (existsSync(abs)) {
      zipEntries.push({ name: `tone/${rel}`, content: readFileSync(abs, "utf-8") });
    }
  }
  for (const scene of tonePack.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const abs = join(tonePackDir, scene.file);
    if (existsSync(abs)) {
      zipEntries.push({ name: `tone/${scene.file}`, content: readFileSync(abs, "utf-8") });
    }
  }
  const zipBytes = createZipArchive(zipEntries, {
    compress: (data) => {
      const out = deflateRawSync(data, { level: 9 });
      return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
    },
  });
  writeBinaryIfChanged(join(tonePackDir, "bundle.zip"), zipBytes);

  // 6. Compile single-file zero-dependency offline `tone.mjs` via esbuild (minified · 24 rules + tokens + OKLCH)
  const builtTokensCss = existsSync(join(tonePackDir, "tokens.css"))
    ? readFileSync(join(tonePackDir, "tokens.css"), "utf-8")
    : tonePack.tokensCss;
  const declaredToneVars = [
    ...new Set([...builtTokensCss.matchAll(/(--[a-zA-Z0-9_-]+)\s*:/g)].map((m) => m[1]!)),
  ].sort((a, b) => a.localeCompare(b));

  // 6a. Build pure headless (no-HUD) inspector core IIFE for offline CDP injection in `tone.mjs verify`
  const inspectorCoreBuild = esbuild.buildSync({
    stdin: {
      contents: `
        import {
          inspectToneDocument,
          serializeInspectorReport,
          TONE_INSPECTOR_RULE_IDS,
        } from "./packages/vanilla/src/inspector.ts";
        globalThis.__toneVerifyInspect = (opts) =>
          serializeInspectorReport(
            inspectToneDocument({ ...(opts ?? {}), includeElementRefs: false })
          );
        globalThis.__toneVerifyRuleIds = TONE_INSPECTOR_RULE_IDS;
      `,
      resolveDir: rootDir,
      loader: "ts",
    },
    bundle: true,
    minify: true,
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    write: false,
  });
  const inspectorCoreCode = inspectorCoreBuild.outputFiles[0]?.text ?? "";

  // 6b. Read offline single-file comparator template for `tone.mjs compare`
  const compareTemplatePath = join(rootDir, "scripts/skill-cli/compare-template.html");
  const compareTemplateHtml = existsSync(compareTemplatePath)
    ? readFileSync(compareTemplatePath, "utf-8")
    : "";

  const skillCliEntry = join(rootDir, "scripts/skill-cli/entry.ts");
  const builtCli = esbuild.buildSync({
    entryPoints: [skillCliEntry],
    bundle: true,
    minify: true,
    format: "esm",
    platform: "node",
    target: ["node18"],
    write: false,
    banner: {
      js: [
        "#!/usr/bin/env node",
        `/* Tone UI v${TONE_UI_VERSION} · Pure-Static Offline ${AUDIT_RULE_COUNT}-Rule Skill CLI (hash: ${contentHash}) */`,
      ].join("\n"),
    },
    define: {
      __TONE_ORIGIN__: JSON.stringify(origin),
      __TONE_BUILD_HASH__: JSON.stringify(contentHash),
      __TONE_DECLARED_VARS__: JSON.stringify(declaredToneVars),
      __TONE_INSPECTOR_CORE__: JSON.stringify(inspectorCoreCode),
      __TONE_COMPARE_TEMPLATE__: JSON.stringify(compareTemplateHtml),
    },
  });
  const toneMjsCode = builtCli.outputFiles[0]?.text ?? "";

  const bootstrapSkillMd = renderBootstrapSkillMd(origin, contentHash);
  const installSh = renderInstallScript(origin, contentHash);
  const skillSha256 = createHash("sha256").update(bootstrapSkillMd, "utf8").digest("hex");
  const cliSha256 = createHash("sha256").update(toneMjsCode, "utf8").digest("hex");
  const wellKnownIndex = {
    schemaVersion: 1,
    version: TONE_UI_VERSION,
    contentHash,
    updatedAt: manifestIndex.generatedAt,
    origin,
    installUrl: `${origin}/skill/install.sh`,
    skills: [
      {
        name: SKILL_SLUG,
        description: SKILL_DESCRIPTION,
        version: TONE_UI_VERSION,
        contentHash,
        files: ["SKILL.md", "scripts/tone.mjs"],
        checksums: {
          "SKILL.md": skillSha256,
          "scripts/tone.mjs": cliSha256,
        },
      },
    ],
  };

  writeTextIfChanged(
    join(publicDir, ".well-known/skills/index.json"),
    `${JSON.stringify(wellKnownIndex, null, 2)}\n`
  );
  writeTextIfChanged(join(publicDir, ".well-known/skills/tone-ui/SKILL.md"), bootstrapSkillMd);
  writeTextIfChanged(join(publicDir, ".well-known/skills/tone-ui/scripts/tone.mjs"), toneMjsCode);
  writeTextIfChanged(join(publicDir, "skill/SKILL.md"), bootstrapSkillMd);
  writeTextIfChanged(join(publicDir, "skill/tone.mjs"), toneMjsCode);
  writeTextIfChanged(join(publicDir, "skill/install.sh"), installSh);

  // 7. Root SEO, LLMs index, OG card SVG, static CLI catalog JSON & redirects
  writeTextIfChanged(join(publicDir, "llms.txt"), renderLlmsTxt(origin));
  writeTextIfChanged(join(publicDir, "llms-full.txt"), renderLlmsFullTxt(manifestIndex, origin));
  writeTextIfChanged(join(publicDir, "robots.txt"), renderRobotsTxt(origin));
  writeTextIfChanged(
    join(publicDir, "sitemap.xml"),
    renderSitemapXml(manifestIndex.generatedAt, origin)
  );
  writeTextIfChanged(
    join(publicDir, "api/systems.json"),
    renderStaticSystemsCatalogJson(manifestIndex, origin)
  );
  const toneEntry = manifestIndex.systems.find((s) => s.slug === "tone");
  if (toneEntry) {
    writeTextIfChanged(join(publicDir, "og/tone.svg"), renderSystemOgSvg(toneEntry));
  }
  writeTextIfChanged(join(publicDir, "_redirects"), renderStaticRedirects());
}
