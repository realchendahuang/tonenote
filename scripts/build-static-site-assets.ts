/* ==========================================================================
 * Tone UI · Pure-Static Site Assets & Offline Skill CLI Builder
 *
 * Emits every static artifact previously generated dynamically by Cloudflare
 * Worker routes directly into `apps/web/public/` so the site deploys with
 * zero Worker runtime code:
 *   - Offline 52-rule three-layer `tone.mjs` compiled via esbuild (audit + scan + fix + init + theme + verify)
 *   - `/.well-known/skills/*` & `/skill/*`
 *   - `/r/tone/fonts-{misans,harmony,oppo,system}.json`
 *   - `/r/tone/theme.json` & `/r/tone/themes/{obsidian,terracotta,cobalt,forest,indigo,crimson}.json`
 *   - `/r/tone/audit-rules.json` & `/r/tone/principles.json`
 *   - `/packs/tone/bundle.zip`
 *   - `/llms.txt`, `/llms-full.txt`, `/robots.txt`, `/sitemap.xml`, `/og/tone.svg`, `/api/systems.json`
 *   - `/_redirects` (including legacy `/packs/tone/native/*` -> `/r/tone/native/*` 301 aliases)
 * ========================================================================== */

import { createHash } from "node:crypto";
import { existsSync, mkdirSync, readFileSync, rmSync } from "node:fs";
import { basename, join } from "node:path";
import { deflateRawSync } from "node:zlib";
import * as esbuild from "esbuild";
import ts from "typescript";
import {
  LEGACY_SYSTEM_TOPIC_ALIASES,
  SYSTEM_TOPICS,
} from "../apps/web/src/components/system/system-topics.ts";
import {
  ACTIVE_SITE_LOCALES,
  createZipArchive,
  DEFAULT_SITE_LOCALE,
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_AUDIT_RULES_CATALOG,
  TONE_FONT_PRESETS,
  TONE_INSTALL_SH_LINK_ROOTS,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_PRINCIPLES,
  TONE_PRINCIPLES_CHARTER,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_UI_DISPLAY_VERSION,
  TONE_UI_VERSION,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
  type SystemPack,
  type ToneNoteManifestIndex,
} from "../packages/core/src/index.ts";
import { TONE_ACCENT_PRESETS } from "../packages/core/src/theme-engine.ts";
import { extractDeclaredCssVars } from "./_shared/css.ts";
import { pruneStaleFiles, writeBufferIfChanged, writeTextIfChanged } from "./_shared/fs.ts";
import { applySpanEdits, type SourceSpanEdit } from "./_shared/ts-ast.ts";
import { buildEmbeddedOfflineDocsSnapshot } from "./build-progressive-docs.ts";
import {
  renderGeneratedTokensCss,
  renderToneTokenSlices,
  TONE_TOKEN_SLICE_IDS,
} from "./build-tokens.ts";
import {
  CANONICAL_PRODUCTION_ORIGIN,
  listSitemapShardRelPaths,
  renderLlmsFullTxt,
  renderLlmsTxt,
  renderRobotsTxt,
  renderSitemapBundle,
  renderStaticRedirects,
  renderStaticSystemsCatalogJson,
  renderSystemOgSvg,
} from "./site-meta.ts";

const SKILL_SLUG = "tone-ui";
const SKILL_SYSTEM_ID = "TN-BRAND-111";
const GITHUB_FONTS_RELEASE_BASE =
  "https://github.com/realchendahuang/tonenote/releases/download/fonts-v1";

const STATIC_THEME_PRESET_IDS: readonly string[] = TONE_ACCENT_PRESETS.map((p) => p.id);

const AUDIT_RULE_COUNT = TONE_AUDIT_RULES_CATALOG.length;
const VISUAL_RULE_COUNT = TONE_VISUAL_AUDIT_RULES_CATALOG.length;
const MOTION_RULE_COUNT = TONE_MOTION_AUDIT_RULES_CATALOG.length;
const LAST_MOTION_RULE_NUM = String(MOTION_RULE_COUNT).padStart(3, "0");
const LAST_AUDIT_RULE_ID =
  TONE_AUDIT_RULES_CATALOG[AUDIT_RULE_COUNT - 1]?.id ??
  `TONE-${String(AUDIT_RULE_COUNT).padStart(3, "0")}`;

const SKILL_DESCRIPTION =
  `Tone UI (${SKILL_SYSTEM_ID} ${TONE_UI_DISPLAY_VERSION}) pure-static, progressive-disclosure Brand House design system for React 19 (@base-ui/react + Tailwind CSS v4), Vue 3 / Nuxt, Vanilla CSS/JS, Svelte 5, and native token bridges — Pure Architectural Neutral 90/9/1 surfaces, Pure Ink & OKLCH accents, Apple G² squircles, 3-primitive overlay-only CSS glass, @tone-ui/sdk, @tone-ui/json-render, and ${TONE_TOTAL_AUDIT_RULE_COUNT}-rule three-layer compliance audit (${AUDIT_RULE_COUNT} static TONE-001–${LAST_AUDIT_RULE_ID} + ${VISUAL_RULE_COUNT} runtime visual TONE-VIS-* + ${MOTION_RULE_COUNT} runtime motion TONE-MOT-001–${LAST_MOTION_RULE_NUM}). ` +
  `Use when building, styling, migrating, or auditing UI with Tone UI ("用 Tone UI", "按 Tone 风格写界面", "对齐 Tone UI", "接入 tone registry", "导出 Tone 原生 Token", "build with Tone UI"). ` +
  `Do NOT trigger for backend APIs, database/build/test-only tasks, projects explicitly using another design system (e.g. MUI, Ant Design), or fully specified trivial text/count tweaks with no styling or layout change (even if phrased as "optimize/优化"). ` +
  `使用 Tone UI 构建、对齐或审计界面与原生 Token 时触发；不用于纯后端/接口/单测修改、已指定其他设计系统的项目，或改法完全明确且不涉及样式与布局的日常文案/数值微调（哪怕带有“优化”字样）。`;

export function minifyCompareTemplateHtml(html: string): string {
  if (!html) return html;
  const dataMarker = "/*__TONE_COMPARE_DATA__*/ null";
  const sentinel = "__TONE_COMPARE_DATA_SENTINEL__";
  const placeholders = new Map<string, string>();
  let blockIndex = 0;

  // 1. Extract & minify `<style>` and `<script>` blocks into opaque placeholders FIRST so
  //    HTML comment/whitespace minification can NEVER mutate inline JS/CSS string literals.
  let skeleton = html.replace(
    /<style\b([^>]*)>([\s\S]*?)<\/style>/gi,
    (_m, attrs: string, css: string) => {
      const res = esbuild.transformSync(css, { loader: "css", minify: true });
      if (res.warnings.length > 0) {
        throw new Error(
          `[build-static-site-assets] esbuild warnings minifying compare-template <style>: ${res.warnings.map((w) => w.text).join("; ")}`
        );
      }
      const token = `__TONE_COMPARE_BLOCK_${blockIndex++}__`;
      placeholders.set(token, `<style${attrs}>${res.code.trim()}</style>`);
      return token;
    }
  );

  skeleton = skeleton.replace(
    /<script\b([^>]*)>([\s\S]*?)<\/script>/gi,
    (_m, attrs: string, js: string) => {
      const hasMarker = js.includes(dataMarker);
      const prepared = hasMarker ? js.replace(dataMarker, () => sentinel) : js;
      const res = esbuild.transformSync(prepared, {
        loader: "js",
        minify: true,
        target: ["es2020"],
      });
      if (res.warnings.length > 0) {
        throw new Error(
          `[build-static-site-assets] esbuild warnings minifying compare-template <script>: ${res.warnings.map((w) => w.text).join("; ")}`
        );
      }
      const restored = hasMarker
        ? res.code.trim().replace(sentinel, () => dataMarker)
        : res.code.trim();
      if (hasMarker && !restored.includes(dataMarker)) {
        throw new Error(
          "[build-static-site-assets] Minifying compare-template <script> dropped the required data marker."
        );
      }
      const token = `__TONE_COMPARE_BLOCK_${blockIndex++}__`;
      placeholders.set(token, `<script${attrs}>${restored}</script>`);
      return token;
    }
  );

  // 2. Minify ONLY the HTML skeleton (safe from touching JS/CSS strings)
  let out = skeleton
    .replace(/<!--[\s\S]*?-->/g, "")
    .replace(/>\s+</g, "><")
    .trim();

  // 3. Re-insert blocks via functional replacement (immune to `$` metacharacters)
  for (const [token, block] of placeholders) {
    out = out.replace(token, () => block);
  }
  return out;
}

function isStringRawTag(expr: ts.LeftHandSideExpression): boolean {
  return (
    ts.isPropertyAccessExpression(expr) &&
    ts.isIdentifier(expr.expression) &&
    expr.expression.text === "String" &&
    expr.name.text === "raw"
  );
}

export function minifyEmbeddedBrowserProbesInBundle(code: string): string {
  // Minify `String.raw\`...\`` browser probe scripts (motion-audit-core & verify)
  // into compact JSON string literals via TypeScript AST + esbuild (100% AST-safe;
  // skips template interpolations, handles escaped backticks, and never swallows errors).
  const sf = ts.createSourceFile("tone.mjs", code, ts.ScriptTarget.Latest, true, ts.ScriptKind.JS);
  const edits: SourceSpanEdit[] = [];

  const visit = (node: ts.Node): void => {
    if (
      ts.isTaggedTemplateExpression(node) &&
      isStringRawTag(node.tag) &&
      ts.isNoSubstitutionTemplateLiteral(node.template)
    ) {
      const fullStart = node.getStart(sf);
      const fullEnd = node.getEnd();
      const rawBody = node.template.rawText ?? node.template.text;
      if (rawBody.length >= 180) {
        const trimmed = rawBody.trim();
        if (
          trimmed.startsWith("(() =>") ||
          trimmed.startsWith("(async () =>") ||
          trimmed.startsWith("(function") ||
          trimmed.startsWith("function ") ||
          trimmed.startsWith("function(")
        ) {
          const isAnonymousFunctionDecl = /^function\s*\(/.test(trimmed);
          const sentinel = "globalThis.__toneProbe=";
          // Assign to globalThis sentinel so esbuild minifySyntax never tree-shakes pure IIFEs
          // (such as OVERLAY_API_SCRIPT) into an empty string.
          const parseInput = `${sentinel}(${rawBody})`;
          const res = esbuild.transformSync(parseInput, {
            loader: "js",
            minify: true,
            target: ["es2020"],
          });
          if (res.warnings.length > 0) {
            throw new Error(
              `[build-static-site-assets] esbuild warnings minifying embedded browser probe: ${res.warnings.map((w) => w.text).join("; ")}`
            );
          }
          let minCode = res.code.trim().replace(/;$/, "");
          if (minCode.startsWith(sentinel)) {
            minCode = minCode.slice(sentinel.length).trim();
            if (isAnonymousFunctionDecl && minCode.startsWith("(") && minCode.endsWith(")")) {
              minCode = minCode.slice(1, -1);
            }
            if (minCode.length >= 32) {
              const serialized = JSON.stringify(minCode);
              if (serialized.length < fullEnd - fullStart) {
                edits.push({ start: fullStart, end: fullEnd, replacement: serialized });
              }
            }
          }
        }
      }
      return;
    }
    ts.forEachChild(node, visit);
  };

  visit(sf);
  return applySpanEdits(code, edits);
}

function writeBinaryIfChanged(filePath: string, bytes: Uint8Array): void {
  writeBufferIfChanged(filePath, Buffer.from(bytes.buffer, bytes.byteOffset, bytes.byteLength));
}

export function encodeDeflateB64Payload(text: string): string {
  if (!text) return "";
  const compressed = deflateRawSync(Buffer.from(text, "utf-8"), { level: 9 }).toString("base64");
  const prefixed = `deflate-b64:${compressed}`;
  return prefixed.length < text.length ? prefixed : text;
}

export function renderReviewSkillMd(origin: string): string {
  const p0List = TONE_PRINCIPLES.filter((p) => p.tier === "p0");
  const p1List = TONE_PRINCIPLES.filter((p) => p.tier === "p1");
  const p0Lines = p0List
    .map((p) => `${p.index + 1}. **${p.code} · ${p.enName}** — ${p.enRule}`)
    .join("\n");
  const p1Lines = p1List
    .map((p) => `${p.index + 1}. **${p.code} · ${p.enName}** — ${p.enRule}`)
    .join("\n");
  const totalCount = TONE_PRINCIPLES.length;

  return `---
name: tone-ui-review
description: >-
  Review any interface screenshot, live URL, or frontend code in plain language against Tone UI's
  ${totalCount} Design Principles (${p0List.length} P0 Supreme Axioms + ${p1List.length} P1 Interaction & Inclusion Rules) — no component library lock-in.
  Supports both standalone human chat reviews and sanitized multi-agent blind review via tone.mjs handoff
  (structured JSON verdicts, --validate-verdict, and a 2-round anti-oscillation circuit breaker).
license: MIT
---

# Tone UI Review — ${totalCount} Design Principles (Works on Any Stack)

Use this file directly in Claude, Cursor, Codex, or any chat window — no CLI install and no Tone UI component migration required.

## Core Posture
- **Report only, do not edit files** unless the user explicitly asks you to fix code afterward.
- **P0 Conflict Precedence**: ${TONE_PRINCIPLES_CHARTER.en} Whenever any layout, copy, or component choice conflicts with P0, **P0 wins**.
- **Plain language only**: never hide behind vague words ("premium", "clean", "modern") or linter jargon. Name a visible fact and what it costs the person using the screen.
- **Read intent first**: before criticizing, confirm who the screen is for and what single job it must help them finish.
- **Human makes the final call**: offer clear observations, trade-offs, and one small experiment; never rewrite someone's brand or layout uninvited.

## Tier P0 · ${p0List.length} Supreme Design Principles (Mental Model & Visual Order · Veto Power)
${p0Lines}

## Tier P1 · ${p1List.length} Interaction & Inclusion Rules (Backed by ${TONE_TOTAL_AUDIT_RULE_COUNT} Auto Checks)
${p1Lines}

## Standalone Chat Reply Format (Default)

### Summary
One plain sentence: what I think you're going for, who it's for, and the main job this screen needs to finish.

### What's off
- **[Location]**: Visible fact -> what it costs the user -> concrete target *(Principle code & name, e.g. P0-07 Clear Copy)*
*(List at most 5 high-impact items. If an entire section skeleton is broken or violates P0-03/P0-04, say \`Rebuild: <block + reason>\` first instead of micro-patching.)*

### Questions to push it
1. One sharp question that makes you look again at hierarchy, copy, or priority *(Principle name)*.
2. Optional second question if a real product trade-off is hiding underneath.

### One thing to try
One concrete experiment small enough to test in ten minutes to see if the screen immediately feels clearer.

### Working well
1–2 specific choices that are already strong and should NOT be flattened when making edits.

---

## Multi-Agent & CLI Blind Review (\`tone.mjs handoff\`)
When running an isolated AI-to-AI visual critic or black-box UX walkthrough (\`Generator != Critic\`), build a mechanically sanitized packet (strips source code, git diffs, author rationale, and prior scores; records \`packetHash\` and \`withheld[]\`):

\`\`\`bash
# Visual blind critic packet (Light/Dark shots + audit receipt + 1-line anchor only)
node ~/.agents/skills/tone-ui/scripts/tone.mjs handoff --to reviewer --review-pack .tone/review-pack --receipt .tone/audit-receipt.json --mode scored --round 1

# Black-box UX walkthrough packet (live URL + viewport + fixtures + safety bounds only)
node ~/.agents/skills/tone-ui/scripts/tone.mjs handoff --to ux --url http://localhost:3000 --viewport 1440x900 --round 1
\`\`\`

### Structured JSON Verdict Schema
Return a JSON object (or fenced \`json\` block) validated deterministically by \`tone.mjs handoff --validate-verdict\`:

\`\`\`json
{
  "decision": "pass | patch | redo",
  "role": "reviewer | ux",
  "round": 1,
  "mode": "scored | unscored",
  "executorId": "<isolated-agent-session-id>",
  "model": "<model-name>",
  "packetHash": "<from-handoff-packet>",
  "evidenceRefs": ["light-desktop.webp", "dark-desktop.webp"],
  "keep": ["<specific choices to preserve untouched>"],
  "blockers": [
    {
      "severity": "veto | must | should",
      "principleId": "P0-04",
      "ruleId": "TONE-001",
      "region": "<location>",
      "fact": "<visible fact or observed action/result>",
      "cost": "<user impact>",
      "fixHint": "<concrete target>"
    }
  ],
  "unverified": []
}
\`\`\`
*(For \`role: "ux"\`, replace \`severity\` with \`frictionType: "blocked" | "misled" | "hesitated"\` and include \`task\` + \`outcome\`.)*

### Deterministic Validation & 2-Round Anti-Oscillation Circuit Breaker (\`maxRounds: 2\`)
\`\`\`bash
node ~/.agents/skills/tone-ui/scripts/tone.mjs handoff --validate-verdict .tone/verdict.json --role reviewer --round 1
\`\`\`
- **Preservation locks**: fixing \`blockers[]\` must preserve every item in \`keep[]\`.
- **2-round circuit breaker**: AI-to-AI review is hard-capped at \`maxRounds: 2\`. If \`round >= 2\` and \`decision !== "pass"\`, \`--validate-verdict\` exits with code \`2\` (\`circuitBreaker.triggered: true\`) — **freeze edits and escalate the concrete \`blockers[]\` vs \`keep[]\` trade-off to the human** instead of looping.
- **Honest degradation**: missing isolated \`executorId\` -> declare \`未独立评审\`; no vision input -> \`未验证实际视觉\`; no live browser -> \`静态 UX 走查\`.

---

## Want Auto-Checks & One-Shot Self-Healing Fixes Too?
This standalone file reviews any interface with zero setup. If you also want **${TONE_TOTAL_AUDIT_RULE_COUNT} automated checks** (code + live Light/Dark browser visuals + motion), offline scaffolding, and one-shot auto-fixes:
- **Agent setup (prompt-first)**: ${origin}/en/ai (optional shell install: \`curl -fsSL ${origin}/skill/install.sh | sh\`)
- **One-shot audit + auto-fix**: \`node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/ --fix --write --align --receipt\`
- **Browser visual check (zero install)**: load \`${origin}/packs/tone/tone-inspector.js\` in DevTools console
- **Multi-agent & AI docs**: ${origin}/r/tone/guides/multi-agent.md · ${origin}/en/ai
`;
}

export function deriveDistributionSkillMd(
  sourceSkillMd: string,
  origin: string,
  contentHash: string
): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  let out = sourceSkillMd.replace(/\r\n/g, "\n");
  if (cleanOrigin !== CANONICAL_PRODUCTION_ORIGIN) {
    out = out.replaceAll(CANONICAL_PRODUCTION_ORIGIN, cleanOrigin);
  }
  if (/^  contentHash:/m.test(out)) {
    out = out.replace(/^  contentHash:.*$/m, `  contentHash: "${contentHash}"`);
  } else if (/^  ssot:/m.test(out)) {
    out = out.replace(/^(  ssot:.*)$/m, `$1\n  contentHash: "${contentHash}"`);
  }
  return out.endsWith("\n") ? out : `${out}\n`;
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

case "$ORIGIN" in
  https://*|http://localhost:*|http://127.0.0.1:*|http://localhost|http://127.0.0.1) ;;
  *)
    if [ "\${TONE_ALLOW_INSECURE_ORIGIN:-0}" != "1" ]; then
      echo "[tone-ui] Error: Refusing non-HTTPS origin '$ORIGIN' (set TONE_ALLOW_INSECURE_ORIGIN=1 to override)." >&2
      exit 1
    fi
    ;;
esac

TMP_DIR="$(mktemp -d 2>/dev/null || mktemp -d -t tone-ui-install)"
cleanup() {
  rm -rf "$TMP_DIR"
}
trap cleanup EXIT INT TERM

fetch_to() {
  src_url="$1"
  out_path="$2"
  if command -v curl >/dev/null 2>&1; then
    curl -fsSL --retry 2 --connect-timeout 10 "$src_url" -o "$out_path"
  elif command -v wget >/dev/null 2>&1; then
    wget -qO "$out_path" "$src_url"
  else
    echo "[tone-ui] Error: curl or wget is required." >&2
    exit 1
  fi
}

sha256_file() {
  target_file="$1"
  if command -v sha256sum >/dev/null 2>&1; then
    sha256sum "$target_file" | awk '{print $1}'
  elif command -v shasum >/dev/null 2>&1; then
    shasum -a 256 "$target_file" | awk '{print $1}'
  elif command -v openssl >/dev/null 2>&1; then
    openssl dgst -sha256 "$target_file" | awk '{print $NF}'
  else
    echo ""
  fi
}

extract_expected_sha() {
  index_path="$1"
  rel_key="$2"
  if command -v node >/dev/null 2>&1; then
    node -e '
      const fs = require("node:fs");
      const doc = JSON.parse(fs.readFileSync(process.argv[1], "utf8"));
      const skill = Array.isArray(doc.skills) ? doc.skills.find((s) => s && s.name === process.argv[2]) : null;
      const sha = skill && skill.checksums && typeof skill.checksums[process.argv[3]] === "string" ? skill.checksums[process.argv[3]] : "";
      process.stdout.write(sha);
    ' "$index_path" "$SKILL_NAME" "$rel_key" 2>/dev/null || true
  else
    grep -o "\\"\${rel_key}\\"[[:space:]]*:[[:space:]]*\\"[0-9a-f]\\{64\\}\\"" "$index_path" 2>/dev/null | head -n 1 | sed 's/.*:[[:space:]]*"\\([0-9a-f]\\{64\\}\\)".*/\\1/' || true
  fi
}

verify_sha256() {
  file_path="$1"
  expected="$2"
  label="$3"
  if [ -z "$expected" ]; then
    echo "[tone-ui] Error: Missing SHA-256 checksum for \${label} in index.json." >&2
    exit 1
  fi
  actual="$(sha256_file "$file_path")"
  if [ -z "$actual" ]; then
    echo "[tone-ui] Warning: No sha256 tool found; skipping checksum check for \${label}." >&2
    return 0
  fi
  if [ "$actual" != "$expected" ]; then
    echo "[tone-ui] Error: SHA-256 mismatch for \${label} (expected \${expected}, got \${actual})." >&2
    exit 1
  fi
}

download_verified_file() {
  src_url="$1"
  dest_path="$2"
  expected_sha="$3"
  label="$4"
  staged_file="\${TMP_DIR}/$(basename "$dest_path").$$"
  fetch_to "$src_url" "$staged_file"
  verify_sha256 "$staged_file" "$expected_sha" "$label"
  mkdir -p "$(dirname "$dest_path")"
  mv "$staged_file" "$dest_path"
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
INDEX_JSON="\${TMP_DIR}/index.json"
fetch_to "\${ORIGIN}/.well-known/skills/index.json" "$INDEX_JSON"
EXPECTED_SKILL_SHA="$(extract_expected_sha "$INDEX_JSON" "SKILL.md")"
EXPECTED_CLI_SHA="$(extract_expected_sha "$INDEX_JSON" "scripts/tone.mjs")"
download_verified_file "\${ORIGIN}/.well-known/skills/\${SKILL_NAME}/SKILL.md" "\${CANONICAL_DIR}/SKILL.md" "$EXPECTED_SKILL_SHA" "SKILL.md"
download_verified_file "\${ORIGIN}/.well-known/skills/\${SKILL_NAME}/scripts/tone.mjs" "\${CANONICAL_DIR}/scripts/tone.mjs" "$EXPECTED_CLI_SHA" "scripts/tone.mjs"
chmod +x "\${CANONICAL_DIR}/scripts/tone.mjs"
echo "[tone-ui] Installed \${CANONICAL_DIR} (SHA-256 verified)"

if [ "\${TONE_NO_LINK:-0}" != "1" ]; then
${TONE_INSTALL_SH_LINK_ROOTS.map(
  (rel) => `  [ -d "\${HOME}/${rel}" ] && link_skill_dir "\${HOME}/${rel}/skills"`
).join("\n")}
fi

if command -v node >/dev/null 2>&1; then
  TONE_UI_ORIGIN="$ORIGIN" node "\${CANONICAL_DIR}/scripts/tone.mjs" sync --quiet --no-self-update || true
  node "\${CANONICAL_DIR}/scripts/tone.mjs" status || true
fi

echo ""
echo "[tone-ui] Ready! ${TONE_TOTAL_AUDIT_RULE_COUNT}-rule three-layer gate (${AUDIT_RULE_COUNT} static + ${VISUAL_RULE_COUNT} visual + ${MOTION_RULE_COUNT} motion) + Progressive Disclosure L0–L2 + CDP verify/compare + spring & OKLCH CLI installed."
echo "          Start (L0):   node \${CANONICAL_DIR}/scripts/tone.mjs start"
echo "          Lock a repo:  node \${CANONICAL_DIR}/scripts/tone.mjs init --target auto --gate"
echo "          Audit a repo: node \${CANONICAL_DIR}/scripts/tone.mjs audit src/ --align --receipt"
echo "          Physics CLI:  node \${CANONICAL_DIR}/scripts/tone.mjs spring all"
echo "          Update check: node \${CANONICAL_DIR}/scripts/tone.mjs check-update"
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
  const fontStackOverrideBlock =
    preset.id === "misans"
      ? []
      : [
          "",
          "/* Pin selected CJK preset ahead of default MiSans stack (safe in both Tailwind v4 & plain CSS) */",
          "@layer components {",
          "  :root,",
          "  :root:lang(zh),",
          '  [lang^="zh"] {',
          `    --tone-font-sans: ${preset.zhSansStack};`,
          `    --tone-font-display: ${preset.zhDisplayStack};`,
          "  }",
          "  :root:lang(en),",
          '  [lang^="en"] {',
          `    --tone-font-sans: ${preset.enSansStack};`,
          `    --tone-font-display: ${preset.enDisplayStack};`,
          "  }",
          "}",
        ];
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
    ...fontStackOverrideBlock,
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
        accent: derived.lightVars["--tone-bg-subtle"],
        "accent-foreground": derived.lightVars["--tone-ink"],
        "brand-accent": derived.lightVars["--tone-accent"],
        "brand-accent-foreground": derived.lightVars["--tone-ink-on-accent"],
        destructive: derived.lightVars["--tone-danger"],
        "destructive-foreground": derived.lightVars["--tone-ink-on-danger"] ?? "#ffffff",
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
        accent: derived.darkVars["--tone-bg-stage"],
        "accent-foreground": derived.darkVars["--tone-ink"],
        "brand-accent": derived.darkVars["--tone-accent"],
        "brand-accent-foreground": derived.darkVars["--tone-ink-on-accent"],
        destructive: derived.darkVars["--tone-danger"],
        "destructive-foreground": derived.darkVars["--tone-ink-on-danger"] ?? "#ffffff",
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
    docs: 'In Tailwind CSS v4, import `@import "./styles/tone-theme-override.css" layer(components);` right after `tone-tokens.css` (or `tone.css`); in plain CSS, import `./styles/tone-theme-override.css` directly. For arbitrary custom HEX colors or canvas presets, run `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent "#e54d2e" --canvas sand --out src/styles/tone-theme-override.css`.',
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

export function renderLegacySystemTopicRedirects(): string[] {
  const rules: string[] = [];
  for (const [alias, target] of Object.entries(LEGACY_SYSTEM_TOPIC_ALIASES)) {
    rules.push(`/system/${alias} /${DEFAULT_SITE_LOCALE}/system/${target} 301`);
    rules.push(`/system/${alias}/ /${DEFAULT_SITE_LOCALE}/system/${target} 301`);
    for (const loc of ACTIVE_SITE_LOCALES) {
      rules.push(`/${loc}/system/${alias} /${loc}/system/${target} 301`);
      rules.push(`/${loc}/system/${alias}/ /${loc}/system/${target} 301`);
    }
  }
  return rules;
}

export function renderBareSystemTopicRedirects(): string[] {
  const rules: string[] = [];
  for (const topic of SYSTEM_TOPICS) {
    if (topic.slug in LEGACY_SYSTEM_TOPIC_ALIASES) continue;
    rules.push(`/system/${topic.slug} /${DEFAULT_SITE_LOCALE}/system/${topic.slug} 301`);
  }
  return rules;
}

export const MIGRATED_PATTERN_UI_SLUGS: readonly string[] = [
  "prompt-composer",
  "approval-card",
  "tool-trace",
  "status-view",
  "tour",
];

export function renderPatternComponentRedirects(): string[] {
  const rules: string[] = [];
  for (const slug of MIGRATED_PATTERN_UI_SLUGS) {
    rules.push(`/components/${slug} /${DEFAULT_SITE_LOCALE}/patterns/${slug} 301`);
    for (const loc of ACTIVE_SITE_LOCALES) {
      rules.push(`/${loc}/components/${slug} /${loc}/patterns/${slug} 301`);
    }
  }
  return rules;
}

export function renderFullStaticRedirects(): string {
  const base = renderStaticRedirects().trimEnd();
  const bareTopicRules = renderBareSystemTopicRedirects();
  const aliasRules = renderLegacySystemTopicRedirects();
  const patternUiRules = renderPatternComponentRedirects();
  return [
    base,
    "# Bare canonical /system/<topic> 301 redirects",
    ...bareTopicRules,
    "# Legacy /system/<alias> 301 redirects",
    ...aliasRules,
    "# Migrated UI slugs routed under /patterns/<slug>",
    ...patternUiRules,
    "",
  ].join("\n");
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
  rootDir: string;
  publicDir: string;
  publicPacksDir: string;
  publicRegistryDir: string;
}): boolean {
  const required = [
    join(opts.publicDir, "llms.txt"),
    join(opts.publicDir, "llms-full.txt"),
    join(opts.publicDir, "robots.txt"),
    join(opts.publicDir, "sitemap.xml"),
    join(opts.publicDir, "feed.xml"),
    join(opts.publicDir, ".well-known/security.txt"),
    ...listSitemapShardRelPaths().map((rel) => join(opts.publicDir, rel)),
    join(opts.publicDir, "_redirects"),
    join(opts.publicDir, "og/tone.svg"),
    join(opts.publicDir, "api/systems.json"),
    join(opts.publicDir, ".well-known/skills/index.json"),
    join(opts.publicDir, ".well-known/skills/tone-ui/SKILL.md"),
    join(opts.publicDir, ".well-known/skills/tone-ui/scripts/tone.mjs"),
    join(opts.publicDir, "skill/install.sh"),
    join(opts.publicDir, "skill/SKILL.md"),
    join(opts.publicDir, "skill/tone.mjs"),
    join(opts.publicDir, "skill/review.md"),
    join(opts.rootDir, "skills/tone-ui/SKILL.md"),
    join(opts.rootDir, "skills/tone-ui/scripts/tone.mjs"),
    join(opts.publicRegistryDir, "tone/theme.json"),
    ...STATIC_THEME_PRESET_IDS.map((id) => join(opts.publicRegistryDir, `tone/themes/${id}.json`)),
    join(opts.publicRegistryDir, "tone/fonts.json"),
    ...TONE_FONT_PRESETS.map((p) => join(opts.publicRegistryDir, `tone/fonts-${p.id}.json`)),
    join(opts.publicRegistryDir, "tone/audit-rules.json"),
    join(opts.publicRegistryDir, "tone/principles.json"),
    join(opts.publicRegistryDir, "tone/comparisons.md"),
    join(opts.publicRegistryDir, "tone/comparisons-genui.md"),
    join(opts.publicPacksDir, "tone/bundle.zip"),
  ];
  return required.every((p) => existsSync(p));
}

function escapeXml(value: string): string {
  return value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
}

function renderAtomFeedXml(manifestIndex: ToneNoteManifestIndex, origin: string): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const updatedIso = Number.isNaN(Date.parse(manifestIndex.generatedAt))
    ? "2026-12-20T00:00:00.000Z"
    : new Date(manifestIndex.generatedAt).toISOString();
  const repoUrl = "https://github.com/realchendahuang/tonenote";
  const versionTag = `v${TONE_UI_VERSION}`;

  const entries = [
    {
      id: `${cleanOrigin}/#release-${versionTag}`,
      title: `Tone UI ${versionTag} (${SKILL_SYSTEM_ID}) — Pure-Static Design System & GenUI Stack`,
      link: `${repoUrl}/releases/tag/${versionTag}`,
      summary: `Single TypeScript token schema powering React 19, Vue 3, Vanilla CSS, Svelte 5 contracts, 6 native mobile token bridges, constrained Generative UI (@tone-ui/json-render), and ${TONE_TOTAL_AUDIT_RULE_COUNT} static/visual/motion compliance rules.`,
    },
    {
      id: `${cleanOrigin}/en/ai#${versionTag}`,
      title: `Tone UI ${versionTag} — AI Entrypoints, L0-L3 Progressive Docs & Skill Bundle`,
      link: `${cleanOrigin}/en/ai`,
      summary: `Prompt-first agent onboarding, L0 start card (/r/tone/start.md), root index (/llms.txt), single-source SKILL.md (/packs/tone/SKILL.md), and offline zero-dependency tone.mjs CLI.`,
    },
    {
      id: `${cleanOrigin}/en/comparisons#${versionTag}`,
      title: `Tone UI ${versionTag} — Honest Comparisons vs. Design Systems & GenUI Runtimes`,
      link: `${cleanOrigin}/en/comparisons`,
      summary: `Side-by-side comparison of Tone UI vs. shadcn/ui, Base UI, Oil UI, and Impeccable, plus companion GenUI comparison (/en/comparisons/genui) vs. OpenUI, Vercel json-render, Google A2UI v1.0, and AG-UI.`,
    },
    {
      id: `${cleanOrigin}/en/system#${versionTag}`,
      title: `Tone UI ${versionTag} — Visual System, Tokens, Motion & Accessibility Specifications`,
      link: `${cleanOrigin}/en/system`,
      summary: `Interactive Pure Architectural Neutral (#ffffff / #0a0a0b, sand optional preset), Pure Ink, OKLCH accents, Apple G2 continuous corners, solid-first surfaces, spatial navigation, and bilingual CJK typography specs.`,
    },
  ];

  const entriesXml = entries
    .map(
      (entry) => `  <entry>
    <id>${escapeXml(entry.id)}</id>
    <title>${escapeXml(entry.title)}</title>
    <link rel="alternate" type="text/html" href="${escapeXml(entry.link)}" />
    <updated>${escapeXml(updatedIso)}</updated>
    <summary>${escapeXml(entry.summary)}</summary>
  </entry>`
    )
    .join("\n");

  return `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns="http://www.w3.org/2005/Atom">
  <id>${escapeXml(`${cleanOrigin}/feed.xml`)}</id>
  <title>Tone UI — Releases &amp; Specification Changelog</title>
  <subtitle>Pure-static design system, multi-framework registry, GenUI runtime, and AI skill updates from ${escapeXml(cleanOrigin)}.</subtitle>
  <updated>${escapeXml(updatedIso)}</updated>
  <link rel="self" type="application/atom+xml" href="${escapeXml(`${cleanOrigin}/feed.xml`)}" />
  <link rel="alternate" type="text/html" href="${escapeXml(`${cleanOrigin}/en`)}" />
  <author>
    <name>Tone UI</name>
    <uri>${escapeXml(repoUrl)}</uri>
  </author>
  <icon>${escapeXml(`${cleanOrigin}/icon-192.png`)}</icon>
${entriesXml}
</feed>
`;
}

function renderSecurityTxt(origin: string, generatedAtIso: string): string {
  const cleanOrigin = origin.replace(/\/+$/, "");
  const baseMs = Date.parse(generatedAtIso);
  const expiresDate = new Date(Number.isNaN(baseMs) ? Date.now() : baseMs);
  expiresDate.setUTCFullYear(expiresDate.getUTCFullYear() + 1);
  return [
    "Contact: https://github.com/realchendahuang/tonenote/security/advisories/new",
    `Expires: ${expiresDate.toISOString()}`,
    "Preferred-Languages: en, zh",
    `Canonical: ${cleanOrigin}/.well-known/security.txt`,
    "Policy: https://github.com/realchendahuang/tonenote/security",
    "",
  ].join("\n");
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

  // 3. Static & runtime compliance audit rules catalog (`/r/tone/audit-rules.json` · 52 orthogonal rules)
  //    plus machine-readable `/r/tone/principles.json` with bidirectional principle <-> rule mapping.
  const ruleToPrinciples = new Map<string, string[]>();
  for (const principle of TONE_PRINCIPLES) {
    for (const ruleId of principle.rules) {
      const list = ruleToPrinciples.get(ruleId) ?? [];
      if (!list.includes(principle.code)) list.push(principle.code);
      ruleToPrinciples.set(ruleId, list);
    }
  }
  const withPrinciples = <T extends { readonly id: string }>(entries: readonly T[]) =>
    entries.map((entry) => ({
      ...entry,
      principleIds: ruleToPrinciples.get(entry.id) ?? [],
    }));
  writeTextIfChanged(
    join(toneRegDir, "audit-rules.json"),
    `${JSON.stringify(
      {
        systemId: SKILL_SYSTEM_ID,
        version: TONE_UI_VERSION,
        contentHash,
        totalRules: TONE_TOTAL_AUDIT_RULE_COUNT,
        principlesUrl: `${origin}/r/tone/principles.json`,
        rules: withPrinciples(TONE_AUDIT_RULES_CATALOG),
        runtime: {
          visual: withPrinciples(TONE_VISUAL_AUDIT_RULES_CATALOG),
          motion: withPrinciples(TONE_MOTION_AUDIT_RULES_CATALOG),
        },
      },
      null,
      2
    )}\n`
  );
  writeTextIfChanged(
    join(toneRegDir, "principles.json"),
    `${JSON.stringify({
      systemId: SKILL_SYSTEM_ID,
      version: TONE_UI_VERSION,
      contentHash,
      charter: TONE_PRINCIPLES_CHARTER,
      auditRulesUrl: `${origin}/r/tone/audit-rules.json`,
      principles: TONE_PRINCIPLES,
    })}\n`
  );

  // 4. Remove duplicate physical native files under `/packs/tone/native/*`
  //    (canonical native tokens live once under `/r/tone/native/{ToneTokens.swift,ToneTheme.kt,tone.wxss}`
  //    and legacy `/packs/tone/native/*` URLs 301-redirect via `_redirects`).
  const duplicateNativeDir = join(tonePackDir, "native");
  if (existsSync(duplicateNativeDir)) {
    rmSync(duplicateNativeDir, { recursive: true, force: true });
  }

  // 4b. Derive single canonical distribution SKILL.md BEFORE zipping bundle.zip so
  //     packs/tone/SKILL.md, bundle.zip:tone/SKILL.md, skill/SKILL.md,
  //     .well-known/skills/tone-ui/SKILL.md, and skills/tone-ui/SKILL.md match byte-for-byte.
  const bootstrapSkillMd = deriveDistributionSkillMd(tonePack.skillMd, origin, contentHash);
  writeTextIfChanged(join(tonePackDir, "SKILL.md"), bootstrapSkillMd);

  // 5. Static DEFLATE `bundle.zip` under `/packs/tone/bundle.zip`
  const zipEntries: Array<{ name: string; content: string }> = [];
  const bundleFiles = [
    "pack.json",
    "SKILL.md",
    "DESIGN.md",
    "tokens.css",
    "tone.css",
    "tone.min.css",
    "tailwind-v4.css",
    "shadcn-theme.css",
    "tone-vanilla.js",
    "tone-sdk.js",
    "tone-inspector.js",
    "bridges/vitepress.css",
    "bridges/starlight.css",
    "bridges/fumadocs.css",
    "tokens.json",
    "figma-variables.json",
    "primitives.tsx",
    "extensions.tsx",
    "showcase.tsx",
  ];
  const seenZipNames = new Set<string>();
  for (const rel of bundleFiles) {
    const abs = join(tonePackDir, rel);
    const zipName = `tone/${rel}`;
    if (existsSync(abs) && !seenZipNames.has(zipName)) {
      seenZipNames.add(zipName);
      zipEntries.push({ name: zipName, content: readFileSync(abs, "utf-8") });
    }
  }
  for (const scene of tonePack.manifest.scenes) {
    if (scene.id === "primitives") continue;
    const abs = join(tonePackDir, scene.file);
    const zipName = `tone/${scene.file}`;
    if (existsSync(abs) && !seenZipNames.has(zipName)) {
      seenZipNames.add(zipName);
      zipEntries.push({ name: zipName, content: readFileSync(abs, "utf-8") });
    }
  }
  const zipBytes = createZipArchive(zipEntries, {
    compress: (data) => {
      const out = deflateRawSync(data, { level: 9 });
      return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
    },
  });
  writeBinaryIfChanged(join(tonePackDir, "bundle.zip"), zipBytes);

  // 6. Compile single-file zero-dependency offline `tone.mjs` via esbuild (minified · 52 three-layer rules + tokens + OKLCH)
  const builtTokensCss = existsSync(join(tonePackDir, "tokens.css"))
    ? readFileSync(join(tonePackDir, "tokens.css"), "utf-8")
    : tonePack.tokensCss;
  const declaredToneVars = [...extractDeclaredCssVars(builtTokensCss)].sort((a, b) =>
    a.localeCompare(b)
  );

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
    treeShaking: true,
    minifySyntax: true,
    minifyWhitespace: true,
    minifyIdentifiers: true,
    legalComments: "none",
    format: "iife",
    platform: "browser",
    target: ["es2020"],
    write: false,
  });
  const inspectorCoreCode = inspectorCoreBuild.outputFiles[0]?.text ?? "";
  const encodedInspectorCore = encodeDeflateB64Payload(inspectorCoreCode);

  // 6b. Read & minify offline single-file comparator template for `tone.mjs compare`
  const compareTemplatePath = join(rootDir, "scripts/skill-cli/compare-template.html");
  const compareTemplateHtml = existsSync(compareTemplatePath)
    ? minifyCompareTemplateHtml(readFileSync(compareTemplatePath, "utf-8"))
    : "";
  const encodedCompareTemplate = encodeDeflateB64Payload(compareTemplateHtml);

  // 6c. Pre-deflate offline token slices & L0/L1/L2 embedded docs snapshots so `tone.mjs`
  //     stays zero-dependency & 100% offline while tree-shaking build-only generators cleanly.
  const tokenSlicesMap = renderToneTokenSlices();
  const encodedTokenSlices = encodeDeflateB64Payload(
    JSON.stringify({
      tokensCss: renderGeneratedTokensCss(),
      slices: Object.fromEntries(
        TONE_TOKEN_SLICE_IDS.map((id) => {
          const slice = tokenSlicesMap[id];
          return [id, { css: slice.css, jsonData: slice.jsonData }];
        })
      ),
    })
  );
  const encodedEmbeddedDocs = encodeDeflateB64Payload(
    JSON.stringify(buildEmbeddedOfflineDocsSnapshot(origin, TONE_UI_VERSION))
  );

  const skillCliEntry = join(rootDir, "scripts/skill-cli/entry.ts");
  const builtCli = esbuild.buildSync({
    entryPoints: [skillCliEntry],
    bundle: true,
    treeShaking: true,
    minifySyntax: true,
    minifyWhitespace: true,
    minifyIdentifiers: true,
    legalComments: "none",
    format: "esm",
    platform: "node",
    target: ["node18"],
    write: false,
    banner: {
      js: [
        "#!/usr/bin/env node",
        `/* Tone UI v${TONE_UI_VERSION} · Pure-Static Offline ${TONE_TOTAL_AUDIT_RULE_COUNT}-Rule Skill CLI (hash: ${contentHash}) */`,
      ].join("\n"),
    },
    define: {
      __TONE_ORIGIN__: JSON.stringify(origin),
      __TONE_BUILD_HASH__: JSON.stringify(contentHash),
      __TONE_DECLARED_VARS__: JSON.stringify(declaredToneVars),
      __TONE_INSPECTOR_CORE__: JSON.stringify(encodedInspectorCore),
      __TONE_COMPARE_TEMPLATE__: JSON.stringify(encodedCompareTemplate),
      __TONE_TOKEN_SLICES__: JSON.stringify(encodedTokenSlices),
      __TONE_EMBEDDED_DOCS__: JSON.stringify(encodedEmbeddedDocs),
    },
  });
  const toneMjsCode = minifyEmbeddedBrowserProbesInBundle(builtCli.outputFiles[0]?.text ?? "");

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
  writeTextIfChanged(join(publicDir, "skill/review.md"), renderReviewSkillMd(origin));
  // Mirror canonical skill package into repo-root `skills/tone-ui/` for optional GitHub skill installs
  writeTextIfChanged(join(rootDir, "skills/tone-ui/SKILL.md"), bootstrapSkillMd);
  writeTextIfChanged(join(rootDir, "skills/tone-ui/scripts/tone.mjs"), toneMjsCode);

  // 7. Root SEO, LLMs index, Atom changelog feed, security.txt, OG card SVG, static CLI catalog JSON, comparisons Markdown & redirects
  const comparisonsSourcePath = join(
    rootDir,
    "docs/comparisons/tone-ui-vs-shadcn-base-ui-oil-ui-impeccable.md"
  );
  if (existsSync(comparisonsSourcePath)) {
    writeTextIfChanged(
      join(publicDir, "r/tone/comparisons.md"),
      readFileSync(comparisonsSourcePath, "utf-8")
    );
  }
  const comparisonsGenUiSourcePath = join(
    rootDir,
    "docs/comparisons/tone-ui-vs-openui-json-render-a2ui-ag-ui.md"
  );
  if (existsSync(comparisonsGenUiSourcePath)) {
    writeTextIfChanged(
      join(publicDir, "r/tone/comparisons-genui.md"),
      readFileSync(comparisonsGenUiSourcePath, "utf-8")
    );
  }
  writeTextIfChanged(join(publicDir, "llms.txt"), renderLlmsTxt(origin));
  writeTextIfChanged(join(publicDir, "llms-full.txt"), renderLlmsFullTxt(manifestIndex, origin));
  writeTextIfChanged(join(publicDir, "robots.txt"), renderRobotsTxt(origin));
  writeTextIfChanged(join(publicDir, "feed.xml"), renderAtomFeedXml(manifestIndex, origin));
  writeTextIfChanged(
    join(publicDir, ".well-known/security.txt"),
    renderSecurityTxt(origin, manifestIndex.generatedAt)
  );
  const sitemapBundle = renderSitemapBundle(manifestIndex.generatedAt, origin);
  writeTextIfChanged(join(publicDir, "sitemap.xml"), sitemapBundle.indexXml);
  const sitemapsDir = join(publicDir, "sitemaps");
  mkdirSync(sitemapsDir, { recursive: true });
  const activeSitemapFiles = new Set<string>();
  for (const shard of sitemapBundle.shards) {
    writeTextIfChanged(join(publicDir, shard.relPath), shard.xml);
    activeSitemapFiles.add(basename(shard.relPath));
  }
  pruneStaleFiles(sitemapsDir, activeSitemapFiles);
  writeTextIfChanged(
    join(publicDir, "api/systems.json"),
    renderStaticSystemsCatalogJson(manifestIndex, origin)
  );
  const toneEntry = manifestIndex.systems.find((s) => s.slug === "tone");
  if (toneEntry) {
    writeTextIfChanged(join(publicDir, "og/tone.svg"), renderSystemOgSvg(toneEntry, origin));
  }
  writeTextIfChanged(join(publicDir, "_redirects"), renderFullStaticRedirects());
}
