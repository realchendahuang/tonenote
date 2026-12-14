import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import { Hono } from "hono";
import {
  baseHeaders,
  buildEtag,
  checkNotModified,
  META_CACHE_CONTROL,
  PACK_CACHE_CONTROL,
  resolveAllowedOrigin,
  securityHeaders,
  type AppContext,
  type Bindings,
} from "../lib/shared.ts";

export const SKILL_SLUG = "tone-ui";
export const SKILL_VERSION = "12.0.0";
export const SKILL_SYSTEM_ID = "TN-BRAND-111";

export const SKILL_DESCRIPTION =
  'Tone UI (TN-BRAND-111 v12.0) live-synced AI-Native Brand House Design System for React 19 + Tailwind CSS v4 + @base-ui/react + motion/react (zero Radix UI, zero WebGL2): Radix Sand warm-neutral surfaces, Flexoki 90/9/1 accents, Apple G² continuous squircle geometry, pure CSS overlay-only glass, atomic shadcn v3 registry, and native SwiftUI/Compose/MiniProgram token bridges. Always syncs with https://tonenote.chendahuang.com as the single source of truth via ETag. Use whenever the user asks to build, style, refactor, or audit UI with Tone UI ("用 Tone UI", "按 Tone 风格写界面", "接入 tone registry", "导出 Tone 原生 Token", "build with Tone UI").';

export function renderWellKnownSkillsIndex(origin: string): {
  schemaVersion: number;
  version: string;
  contentHash: string;
  updatedAt: string;
  origin: string;
  installUrl: string;
  skills: Array<{
    name: string;
    description: string;
    version: string;
    contentHash: string;
    files: string[];
  }>;
} {
  return {
    schemaVersion: 1,
    version: SKILL_VERSION,
    contentHash: tonenoteManifestIndex.contentHash,
    updatedAt: tonenoteManifestIndex.generatedAt,
    origin,
    installUrl: `${origin}/skill/install.sh`,
    skills: [
      {
        name: SKILL_SLUG,
        description: SKILL_DESCRIPTION,
        version: SKILL_VERSION,
        contentHash: tonenoteManifestIndex.contentHash,
        files: ["SKILL.md", "scripts/tone.mjs"],
      },
    ],
  };
}

export function renderBootstrapSkillMd(origin: string): string {
  const hash = tonenoteManifestIndex.contentHash;
  return `---
name: ${SKILL_SLUG}
description: >-
  ${SKILL_DESCRIPTION}
metadata:
  version: "${SKILL_VERSION}"
  systemId: "${SKILL_SYSTEM_ID}"
  ssot: "${origin}"
  contentHash: "${hash}"
  syncScript: "scripts/tone.mjs"
---

# Tone UI — Live-Synced Design System Skill (SSOT: \`${origin}\`)

> **Single Source of Truth Rule**: \`${origin}\` is the ONLY authoritative source for Tone UI rules, tokens, component inventories, Props APIs, and source code. **Never** rely on memorized component names, legacy WebGL2 patterns, or hardcoded hex palettes.

## Mandatory 4-Step Workflow (Zero Half-Migrations · Zero AI-Slop Copy)

Resolve \`<skill-dir>\` as the directory containing this \`SKILL.md\`.

### 1. Live Sync First (~30ms on HTTP 304)

Before writing or editing UI code, run:

\`\`\`bash
node <skill-dir>/scripts/tone.mjs sync
# Add --cjk when building Chinese / bilingual CJK interfaces:
node <skill-dir>/scripts/tone.mjs sync --cjk

# Optional: lock permanent guardrails into a downstream repo (AGENTS.md / Cursor / Claude + lint:tone):
node <skill-dir>/scripts/tone.mjs init --target all --script
\`\`\`

What \`sync\` guarantees automatically:
- Sends \`If-None-Match\` (\`ETag\`) to \`${origin}\` — returns in ~30ms when unchanged, or pulls the latest \`SKILL.md\`, \`llms.txt\`, and \`manifest.json\` immediately after a website deploy.
- Self-updates \`<skill-dir>/SKILL.md\` and \`<skill-dir>/scripts/tone.mjs\` atomically whenever the official bootstrap changes.
- Falls back gracefully to the last verified local cache (\`~/.cache/tone-ui/\`) when offline.
- Prints the live Design Constitution and RFC 2119 \`MUST / MUST NOT\` redlines directly to stdout.

### 2. Inventory All Target Files & Migrate Completely (Never Stop Halfway)

Before editing, list **every** UI/style file in scope. Replace every legacy Tailwind default color (\`bg-white\`, \`text-gray-*\`, \`border-slate-*\`, \`bg-zinc-*\`, \`text-blue-*\`), hardcoded \`#hex\`/\`rgb()\`, and \`@radix-ui/*\` / \`asChild\` usage across **all** listed files — never restyle only 1–2 top-level files and leave inner components half-migrated.

\`\`\`bash
# Search components across L0–L4 by keyword or layer
node <skill-dir>/scripts/tone.mjs search dialog --layer L1

# Fetch AST-verified Props, dependencies & full TSX source (ETag-cached)
node <skill-dir>/scripts/tone.mjs doc button dialog shells

# Print exact atomic shadcn v3 install command (+ optional theme accent/canvas)
node <skill-dir>/scripts/tone.mjs add button dialog --accent terracotta --canvas sand

# Fetch latest Web or Native tokens (css | tailwind-v4 | shadcn | dtcg | figma | swiftui | compose | miniprogram)
node <skill-dir>/scripts/tone.mjs tokens css --out src/styles/tone-tokens.css
node <skill-dir>/scripts/tone.mjs tokens swiftui --out ToneTokens.swift
\`\`\`

### 3. Dedicated Copy Diet Pass (Mandatory Subtraction Pass)

Before running the final audit, make a dedicated subtraction pass over every edited file and **delete** all redundant microcopy:
- Delete ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`) and decorative numbered prefixes (\`01 · OVERVIEW\`).
- Delete \`<p className="text-xs">\` captions and explanatory filler subtitles under headings, cards, and settings rows (*"Manage your settings here"*, *"在这里管理您的…"* , *"点击下方…"*).
- Delete decorative status badges or helper sentences unless removing them makes a control ambiguous.

### 4. Hard Compliance Gate Before Finishing (Mandatory)

After creating or modifying UI files, run the live RFC 2119 compliance checker across the **entire** UI directory:

\`\`\`bash
node <skill-dir>/scripts/tone.mjs audit src/
\`\`\`

Fix **every** \`MUST\` violation (\`TONE-001\`–\`TONE-017\`) — including the 12px floor & zero micro eyebrows (\`TONE-009\`), leftover Tailwind default palettes (\`TONE-011\`), double-dimming (\`TONE-012\`), AI-slop copy (\`TONE-013\`), legacy Radix/\`asChild\` (\`TONE-014\`), hardcoded colors (\`TONE-015\`), polarity mismatches (\`TONE-016\`), and hallucinated \`--tone-*\` variables (\`TONE-017\`) — until \`audit\` prints \`PASS\` with \`MUST: 0\`.

## Invariant Charter (Never Violate)

- **Simple, not simplistic; restrained, not loud** (简约不简单，克制不放肆): 90% warm-neutral ground (\`--tone-bg*\`), 9% monochrome hierarchy (\`--tone-primary\`), max 1% accent (\`--tone-accent\`).
- **Plain neutral panels for layouts; pure CSS glass strictly for overlays**: never put glass blur on standard cards/sidebars/tables, never stack border-in-border, never use \`transition-all\` or removed WebGL2 APIs.
- **Hard 12px typography floor & zero AI-slop eyebrows/subtitles**: never use sub-12px micro-text (\`< 12px\` / deprecated \`--tone-text-2xs\`), never stack \`uppercase\` + \`tracking-*\` onto \`text-xs\` / \`12px\` eyebrows, and never pad explanatory subtitles, "how-it-looks" captions, or helper microcopy beneath headings, cards, menu items, or settings rows.

## Zero-Shell / Cloud Fallback

If shell execution is unavailable in your environment:
1. Fetch \`${origin}/packs/tone/SKILL.md\` (append \`?cjk=1\` for CJK).
2. Fetch \`${origin}/r/tone/llms.txt\` and \`${origin}/r/tone/docs/<name>.md\` directly.
3. Or connect to the Streamable HTTP Remote MCP endpoint at \`${origin}/mcp\`.
`;
}

export function renderToneSyncScript(origin: string): string {
  const hash = tonenoteManifestIndex.contentHash;
  return `#!/usr/bin/env node
/* ==========================================================================
 * Tone UI · Live-Synced Agent Skill CLI (SSOT: ${origin})
 * Zero external dependencies · Node.js >= 18 · ETag / 304 incremental sync
 * Build Hash: ${hash}
 * ========================================================================== */

import { mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

const DEFAULT_ORIGIN = ${JSON.stringify(origin)};
const FETCH_TIMEOUT_MS = 12_000;
const AUDIT_MAX_BATCH_BYTES = 200 * 1024;
const AUDIT_MAX_FILES_PER_BATCH = 30;
const AUDIT_EXTENSIONS = new Set([".tsx", ".jsx", ".ts", ".vue", ".svelte", ".html", ".css"]);
const IGNORED_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next", ".nuxt", ".svelte-kit", ".turbo", ".cache", "coverage"]);

const SCRIPT_PATH = fileURLToPath(import.meta.url);
const SKILL_DIR = path.resolve(path.dirname(SCRIPT_PATH), "..");

function resolveCacheDir() {
  if (process.env.TONE_UI_CACHE_DIR && process.env.TONE_UI_CACHE_DIR.trim()) {
    return path.resolve(process.env.TONE_UI_CACHE_DIR.trim());
  }
  const base = process.env.XDG_CACHE_HOME && process.env.XDG_CACHE_HOME.trim()
    ? process.env.XDG_CACHE_HOME.trim()
    : path.join(os.homedir(), ".cache");
  return path.join(base, "tone-ui");
}

function normalizeOrigin(raw) {
  const value = (raw || process.env.TONE_UI_ORIGIN || DEFAULT_ORIGIN).trim();
  const parsed = new URL(value);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(\`Unsupported origin protocol: \${parsed.protocol}\`);
  }
  return parsed.origin;
}

async function atomicWriteFile(filePath, content) {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = \`\${filePath}.tmp-\${process.pid}-\${Date.now()}\`;
  await writeFile(tmpPath, content, "utf8");
  await rename(tmpPath, filePath);
}

async function readTextIfExists(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

async function loadState(cacheDir) {
  const raw = await readTextIfExists(path.join(cacheDir, "state.json"));
  if (!raw) {
    return { schemaVersion: 1, origin: DEFAULT_ORIGIN, lastSyncAt: null, contentHash: null, entries: {} };
  }
  try {
    const parsed = JSON.parse(raw);
    return {
      schemaVersion: 1,
      origin: parsed.origin || DEFAULT_ORIGIN,
      lastSyncAt: parsed.lastSyncAt || null,
      contentHash: parsed.contentHash || null,
      entries: parsed.entries && typeof parsed.entries === "object" ? parsed.entries : {},
    };
  } catch {
    return { schemaVersion: 1, origin: DEFAULT_ORIGIN, lastSyncAt: null, contentHash: null, entries: {} };
  }
}

async function saveState(cacheDir, state) {
  await atomicWriteFile(path.join(cacheDir, "state.json"), \`\${JSON.stringify(state, null, 2)}\\n\`);
}

async function fetchWithEtag({ url, cacheFile, state, key, timeoutMs = FETCH_TIMEOUT_MS }) {
  const entry = state.entries[key] || {};
  const cachedText = cacheFile ? await readTextIfExists(cacheFile) : null;
  const headers = { "User-Agent": "tone-ui-skill/12.0" };
  if (entry.etag && cachedText !== null) {
    headers["If-None-Match"] = entry.etag;
  }

  try {
    const res = await fetch(url, {
      headers,
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (res.status === 304 && cachedText !== null) {
      state.entries[key] = {
        ...entry,
        url,
        checkedAt: new Date().toISOString(),
      };
      return { status: "not-modified", text: cachedText, etag: entry.etag || null, offline: false };
    }

    if (!res.ok) {
      throw new Error(\`HTTP \${res.status} \${res.statusText} for \${url}\`);
    }

    const text = await res.text();
    const etag = res.headers.get("etag");
    if (cacheFile) {
      await atomicWriteFile(cacheFile, text);
    }
    state.entries[key] = {
      url,
      etag,
      bytes: Buffer.byteLength(text, "utf8"),
      updatedAt: new Date().toISOString(),
      checkedAt: new Date().toISOString(),
    };
    return { status: "updated", text, etag, offline: false };
  } catch (error) {
    if (cachedText !== null) {
      return {
        status: "offline-cache",
        text: cachedText,
        etag: entry.etag || null,
        offline: true,
        error: error instanceof Error ? error.message : String(error),
      };
    }
    throw error;
  }
}

function parseFlags(argv) {
  const positional = [];
  const flags = {
    cjk: false,
    quiet: false,
    json: false,
    raw: false,
    offline: false,
    noSelfUpdate: false,
    check: false,
    script: false,
    origin: "",
    target: "agents",
    layer: "",
    accent: "",
    canvas: "",
    pm: "pnpm",
    out: "",
    limit: 20,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === "--cjk") flags.cjk = true;
    else if (arg === "--quiet" || arg === "-q") flags.quiet = true;
    else if (arg === "--json") flags.json = true;
    else if (arg === "--raw") flags.raw = true;
    else if (arg === "--offline") flags.offline = true;
    else if (arg === "--no-self-update") flags.noSelfUpdate = true;
    else if (arg === "--check") flags.check = true;
    else if (arg === "--script") flags.script = true;
    else if (arg === "--origin" && argv[i + 1]) flags.origin = argv[++i];
    else if (arg.startsWith("--origin=")) flags.origin = arg.slice("--origin=".length);
    else if (arg === "--target" && argv[i + 1]) flags.target = argv[++i];
    else if (arg.startsWith("--target=")) flags.target = arg.slice("--target=".length);
    else if (arg === "--layer" && argv[i + 1]) flags.layer = argv[++i];
    else if (arg.startsWith("--layer=")) flags.layer = arg.slice("--layer=".length);
    else if (arg === "--accent" && argv[i + 1]) flags.accent = argv[++i];
    else if (arg.startsWith("--accent=")) flags.accent = arg.slice("--accent=".length);
    else if (arg === "--canvas" && argv[i + 1]) flags.canvas = argv[++i];
    else if (arg.startsWith("--canvas=")) flags.canvas = arg.slice("--canvas=".length);
    else if (arg === "--pm" && argv[i + 1]) flags.pm = argv[++i];
    else if (arg.startsWith("--pm=")) flags.pm = arg.slice("--pm=".length);
    else if (arg === "--out" && argv[i + 1]) flags.out = argv[++i];
    else if (arg.startsWith("--out=")) flags.out = arg.slice("--out=".length);
    else if (arg === "--limit" && argv[i + 1]) flags.limit = Number(argv[++i]) || 20;
    else if (arg.startsWith("--limit=")) flags.limit = Number(arg.slice("--limit=".length)) || 20;
    else positional.push(arg);
  }

  return { positional, flags };
}

async function cmdSync(flags) {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const previousHash = state.contentHash;
  const cjkSuffix = flags.cjk ? "?cjk=1" : "";
  const skillKey = flags.cjk ? "pack-skill-cjk" : "pack-skill";
  const skillCacheFile = path.join(cacheDir, flags.cjk ? "SKILL.cjk.md" : "SKILL.md");
  const llmsCacheFile = path.join(cacheDir, "llms.txt");
  const manifestCacheFile = path.join(cacheDir, "manifest.json");

  const [skillRes, llmsRes, manifestRes] = await Promise.all([
    fetchWithEtag({
      url: \`\${origin}/packs/tone/SKILL.md\${cjkSuffix}\`,
      cacheFile: skillCacheFile,
      state,
      key: skillKey,
    }),
    fetchWithEtag({
      url: \`\${origin}/r/tone/llms.txt\`,
      cacheFile: llmsCacheFile,
      state,
      key: "llms-txt",
    }),
    fetchWithEtag({
      url: \`\${origin}/r/tone/manifest.json\`,
      cacheFile: manifestCacheFile,
      state,
      key: "manifest-json",
    }),
  ]);

  let selfUpdated = [];
  if (!flags.noSelfUpdate) {
    const bootstrapTargets = [
      {
        key: "bootstrap-skill",
        url: \`\${origin}/.well-known/skills/tone-ui/SKILL.md\`,
        target: path.join(SKILL_DIR, "SKILL.md"),
      },
      {
        key: "bootstrap-script",
        url: \`\${origin}/.well-known/skills/tone-ui/scripts/tone.mjs\`,
        target: SCRIPT_PATH,
      },
    ];
    for (const item of bootstrapTargets) {
      try {
        const res = await fetchWithEtag({
          url: item.url,
          cacheFile: item.target,
          state,
          key: item.key,
        });
        if (res.status === "updated") {
          selfUpdated.push(path.basename(item.target));
        }
      } catch {
        // Non-fatal: keep existing local bootstrap files if offline or read-only.
      }
    }
  }

  let manifestSummary = { items: 0, components: 0, version: null, hash: null };
  try {
    const parsed = JSON.parse(manifestRes.text);
    manifestSummary = {
      items: parsed.items ? Object.keys(parsed.items).length : 0,
      components: Array.isArray(parsed.components) ? parsed.components.length : 0,
      version: parsed.version || null,
      hash: parsed.contentHash || null,
    };
  } catch {
    // Ignore malformed manifest JSON.
  }

  const nextHash = manifestSummary.hash || skillRes.etag || previousHash;
  state.origin = origin;
  state.contentHash = nextHash;
  state.lastSyncAt = new Date().toISOString();
  await saveState(cacheDir, state);

  const summary = {
    origin,
    cacheDir,
    skillDir: SKILL_DIR,
    cjk: flags.cjk,
    previousHash,
    contentHash: nextHash,
    offline: skillRes.offline || llmsRes.offline || manifestRes.offline,
    statuses: {
      skill: skillRes.status,
      llms: llmsRes.status,
      manifest: manifestRes.status,
    },
    selfUpdated,
    manifest: manifestSummary,
  };

  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify(summary, null, 2)}\\n\`);
    return 0;
  }

  const modeBadge = summary.offline
    ? "OFFLINE CACHE"
    : skillRes.status === "not-modified" && manifestRes.status === "not-modified"
      ? "UP TO DATE (304)"
      : previousHash && nextHash && previousHash !== nextHash
        ? \`UPDATED (\${previousHash} -> \${nextHash})\`
        : "SYNCED (200)";

  process.stdout.write(
    [
      \`[tone-ui] \${modeBadge} · SSOT: \${origin}\`,
      \`[tone-ui] Items: \${manifestSummary.items} · Exports: \${manifestSummary.components} · Cache: \${cacheDir}\${selfUpdated.length ? \` · Self-updated: \${selfUpdated.join(", ")}\` : ""}\`,
      "",
    ].join("\\n")
  );

  if (!flags.quiet) {
    process.stdout.write(\`\${skillRes.text.trimEnd()}\\n\`);
  }
  return 0;
}

async function loadManifest(origin, cacheDir, state) {
  const manifestCacheFile = path.join(cacheDir, "manifest.json");
  const res = await fetchWithEtag({
    url: \`\${origin}/r/tone/manifest.json\`,
    cacheFile: manifestCacheFile,
    state,
    key: "manifest-json",
  });
  await saveState(cacheDir, state);
  return JSON.parse(res.text);
}

async function loadLlmsDescriptions(cacheDir) {
  const raw = await readTextIfExists(path.join(cacheDir, "llms.txt"));
  const map = new Map();
  if (!raw) return map;
  for (const line of raw.split("\\n")) {
    const match = line.match(/^- \\[([a-z0-9-]+)\\]\\([^)]+\\)(?:\\s*\\([^)]+\\))?:\\s*(.+)$/i);
    if (match) {
      map.set(match[1].toLowerCase(), match[2].trim());
    }
  }
  return map;
}

async function cmdSearch(positional, flags) {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const llmsDescriptions = await loadLlmsDescriptions(cacheDir);
  const query = positional.join(" ").trim().toLowerCase();
  const layerFilter = flags.layer ? flags.layer.trim().toUpperCase() : "";
  const tokens = query ? query.split(/\\s+/).filter(Boolean) : [];

  const exportsByItem = new Map();
  const categoriesByItem = new Map();
  const descByItem = new Map();
  const components = Array.isArray(manifest.components) ? manifest.components : [];
  for (const comp of components) {
    const itemKey = comp.registryItem;
    if (!itemKey) continue;
    if (!exportsByItem.has(itemKey)) exportsByItem.set(itemKey, []);
    if (comp.name) exportsByItem.get(itemKey).push(String(comp.name));
    if (comp.category) {
      if (!categoriesByItem.has(itemKey)) categoriesByItem.set(itemKey, new Set());
      categoriesByItem.get(itemKey).add(String(comp.category));
    }
    if (!descByItem.has(itemKey) && typeof comp.description === "string" && comp.description.trim()) {
      descByItem.set(itemKey, comp.description.trim());
    }
  }

  const items = manifest.items || {};
  const matches = [];
  for (const [name, meta] of Object.entries(items)) {
    const layer = String(meta.layer || "").toUpperCase();
    if (layerFilter && layer !== layerFilter) continue;
    const exportsList = exportsByItem.get(name) || (Array.isArray(meta.exports) ? meta.exports : []);
    const categories = categoriesByItem.has(name) ? [...categoriesByItem.get(name)] : [];
    const description =
      llmsDescriptions.get(name.toLowerCase()) ||
      meta.description ||
      descByItem.get(name) ||
      meta.repoPath ||
      "";
    const haystack = [name, meta.title || "", description, layer, ...categories, ...exportsList]
      .join(" ")
      .toLowerCase();
    if (tokens.length === 0 || tokens.every((t) => haystack.includes(t))) {
      matches.push({
        name,
        layer: meta.layer || "L1",
        title: meta.title || name,
        description,
        exports: exportsList.slice(0, 8),
        docUrl: meta.docUrl || \`\${origin}/r/tone/docs/\${name}.md\`,
        installUrl: \`\${origin}/r/tone/\${name}.json\`,
      });
    }
  }

  const limited = matches.slice(0, Math.max(1, flags.limit));
  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify({ total: matches.length, returned: limited.length, results: limited }, null, 2)}\\n\`);
    return 0;
  }

  process.stdout.write(\`Found \${matches.length} Tone UI item(s)\${query ? \` for "\${query}"\` : ""} (showing \${limited.length}):\\n\\n\`);
  for (const m of limited) {
    process.stdout.write(\`- [\${m.layer}] \${m.name}\${m.description ? \` — \${m.description}\` : ""}\\n\`);
    if (m.exports.length) process.stdout.write(\`  exports: \${m.exports.join(", ")}\\n\`);
    process.stdout.write(\`  doc:     node \${SCRIPT_PATH} doc \${m.name}\\n\`);
  }
  return 0;
}

async function cmdDoc(positional, flags) {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs doc <name...> (e.g. button dialog shells)");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const items = manifest.items || {};
  const components = Array.isArray(manifest.components) ? manifest.components : [];

  const resolvedNames = [];
  for (const rawName of positional) {
    const clean = rawName.trim().replace(/\\.md$/i, "").replace(/\\.json$/i, "");
    if (items[clean]) {
      resolvedNames.push(clean);
      continue;
    }
    const byExport = components.find(
      (c) => String(c.name || "").toLowerCase() === clean.toLowerCase()
    );
    if (byExport && byExport.registryItem && items[byExport.registryItem]) {
      resolvedNames.push(byExport.registryItem);
      continue;
    }
    throw new Error(\`Unknown Tone UI item or export "\${rawName}". Run "tone.mjs search \${rawName}" to find valid names.\`);
  }

  const uniqueNames = [...new Set(resolvedNames)];
  for (let i = 0; i < uniqueNames.length; i++) {
    const name = uniqueNames[i];
    const docUrl = items[name]?.docUrl || \`\${origin}/r/tone/docs/\${name}.md\`;
    const cacheFile = path.join(cacheDir, "docs", \`\${name}.md\`);
    const res = await fetchWithEtag({ url: docUrl, cacheFile, state, key: \`doc:\${name}\` });
    if (i > 0) process.stdout.write("\\n---\\n\\n");
    if (!flags.raw) {
      process.stdout.write(\`<!-- tone-ui doc: \${name} | status: \${res.status} | url: \${docUrl} -->\\n\`);
    }
    process.stdout.write(\`\${res.text.trimEnd()}\\n\`);
  }
  await saveState(cacheDir, state);
  return 0;
}

async function cmdAdd(positional, flags) {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs add <name...> [--accent terracotta] [--canvas sand] [--pm pnpm|npm|bun]");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const items = manifest.items || {};
  const components = Array.isArray(manifest.components) ? manifest.components : [];

  const resolved = [];
  for (const rawName of positional) {
    const clean = rawName.trim().replace(/\\.json$/i, "");
    if (items[clean]) {
      resolved.push(clean);
      continue;
    }
    const byExport = components.find(
      (c) => String(c.name || "").toLowerCase() === clean.toLowerCase()
    );
    if (byExport && byExport.registryItem && items[byExport.registryItem]) {
      resolved.push(byExport.registryItem);
      continue;
    }
    throw new Error(\`Unknown Tone UI component "\${rawName}". Run "tone.mjs search \${rawName}".\`);
  }

  const unique = [...new Set(resolved)];
  const runner = flags.pm === "npm" ? "npx" : flags.pm === "bun" ? "bunx" : "pnpm dlx";
  const urls = unique.map((name) => \`\${origin}/r/tone/\${name}.json\`);
  if (flags.accent || flags.canvas) {
    const params = new URLSearchParams();
    if (flags.accent) params.set("accent", flags.accent);
    if (flags.canvas) params.set("canvas", flags.canvas);
    urls.unshift(\`"\${origin}/r/tone/theme.json?\${params.toString()}"\`);
  }

  const command = \`\${runner} shadcn@latest add \${urls.join(" ")}\`;
  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify({ items: unique, command, urls }, null, 2)}\\n\`);
    return 0;
  }
  process.stdout.write(\`\${command}\\n\`);
  return 0;
}

async function cmdTokens(positional, flags) {
  const format = (positional[0] || "css").trim().toLowerCase();
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const cjk = flags.cjk ? "?cjk=1" : "";

  const endpointMap = {
    css: \`\${origin}/packs/tone/tokens.css\${cjk}\`,
    "tailwind-v4": \`\${origin}/packs/tone/tailwind-v4.css\${cjk}\`,
    shadcn: \`\${origin}/packs/tone/shadcn-theme.css\${cjk}\`,
    dtcg: \`\${origin}/packs/tone/tokens.json\`,
    figma: \`\${origin}/packs/tone/figma-variables.json\`,
    swiftui: \`\${origin}/r/tone/native/ToneTokens.swift\`,
    compose: \`\${origin}/r/tone/native/ToneTheme.kt\`,
    miniprogram: \`\${origin}/r/tone/native/tone.wxss\`,
  };

  const url = endpointMap[format];
  if (!url) {
    throw new Error(\`Unsupported tokens format "\${format}". Valid: \${Object.keys(endpointMap).join(", ")}\`);
  }

  const cacheFile = path.join(cacheDir, "tokens", \`\${format}\${flags.cjk ? ".cjk" : ""}.txt\`);
  const res = await fetchWithEtag({ url, cacheFile, state, key: \`tokens:\${format}:\${flags.cjk ? "cjk" : "std"}\` });
  await saveState(cacheDir, state);

  if (flags.out) {
    const outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, res.text);
    process.stdout.write(\`Wrote \${format} tokens (\${Buffer.byteLength(res.text, "utf8")} B, \${res.status}) -> \${outPath}\\n\`);
    return 0;
  }

  process.stdout.write(res.text);
  return 0;
}

async function collectAuditFiles(targets) {
  const files = [];
  const isAuditableFile = (filePath) => {
    const lower = filePath.toLowerCase();
    if (lower.endsWith(".d.ts")) return false;
    return AUDIT_EXTENSIONS.has(path.extname(lower));
  };
  async function walk(targetPath) {
    const resolved = path.resolve(process.cwd(), targetPath);
    const info = await stat(resolved);
    if (info.isFile()) {
      if (isAuditableFile(resolved)) {
        files.push(resolved);
      }
      return;
    }
    if (!info.isDirectory()) return;
    const entries = await readdir(resolved, { withFileTypes: true });
    for (const entry of entries) {
      if (IGNORED_DIRS.has(entry.name)) continue;
      const child = path.join(resolved, entry.name);
      if (entry.isDirectory()) await walk(child);
      else if (entry.isFile() && isAuditableFile(child)) {
        files.push(child);
      }
    }
  }
  for (const t of targets) {
    await walk(t);
  }
  return [...new Set(files)].sort();
}

function stripFallbackIgnoredBlocks(input) {
  let out = input.replace(
    /\\/\\*\\s*tone-compliance-ignore:start\\s*\\*\\/[\\s\\S]*?\\/\\*\\s*tone-compliance-ignore:end\\s*\\*\\//g,
    (block) => block.replace(/[^\\n]/g, " ")
  );
  const lines = out.split("\\n");
  for (let i = 0; i < lines.length - 1; i++) {
    if (/(?:\\/\\/|\\/\\*)\\s*tone-compliance-ignore-next-line\\b/.test(lines[i])) {
      lines[i + 1] = " ";
    }
  }
  return lines.join("\\n");
}

function fallbackLineAt(source, index) {
  let line = 1;
  const limit = Math.min(Math.max(0, index), source.length);
  for (let i = 0; i < limit; i++) {
    if (source[i] === "\\n") line++;
  }
  return line;
}

function fallbackSnippetAt(source, lineNumber) {
  const raw = (source.split(/\\r?\\n/)[lineNumber - 1] || "").trim();
  return raw.length > 140 ? raw.slice(0, 137) + "..." : raw;
}

function fallbackLocate(source, re) {
  const m = re.exec(source);
  if (!m) return {};
  const line = fallbackLineAt(source, m.index);
  return { line, snippet: fallbackSnippetAt(source, line), matches: [String(m[1] || m[0]).trim()] };
}

function stripFallbackComments(input) {
  let out = "";
  let i = 0;
  const len = input.length;
  while (i < len) {
    const ch = input[i];
    const next = i + 1 < len ? input[i + 1] : "";
    if (ch === '"' || ch === "'" || ch === "\`") {
      const quote = ch;
      out += ch;
      i++;
      while (i < len) {
        const c = input[i];
        out += c;
        if (c === "\\\\" && i + 1 < len) {
          i++;
          out += input[i];
          i++;
          continue;
        }
        i++;
        if (c === quote) break;
      }
      continue;
    }
    if (ch === "/" && next === "*") {
      i += 2;
      out += " ";
      while (i < len) {
        if (input[i] === "*" && input[i + 1] === "/") {
          i += 2;
          break;
        }
        if (input[i] === "\\n") out += "\\n";
        i++;
      }
      continue;
    }
    if (ch === "/" && next === "/" && (i === 0 || input[i - 1] !== ":")) {
      out += " ";
      i += 2;
      while (i < len && input[i] !== "\\n") i++;
      continue;
    }
    out += ch;
    i++;
  }
  return out;
}

function findFallbackClassNameExpressions(source) {
  const results = [];
  const attrRe = /\\bclassName\\s*=\\s*/g;
  let m;
  while ((m = attrRe.exec(source)) !== null) {
    const valStart = m.index + m[0].length;
    const first = source[valStart];
    if (first === '"' || first === "'") {
      let i = valStart + 1;
      while (i < source.length) {
        if (source[i] === "\\\\") {
          i += 2;
          continue;
        }
        if (source[i] === first) {
          results.push(source.slice(valStart, i + 1));
          break;
        }
        i++;
      }
    } else if (first === "{") {
      let i = valStart + 1;
      let depth = 1;
      let quote = null;
      while (i < source.length && depth > 0) {
        const ch = source[i];
        if (quote) {
          if (ch === "\\\\") {
            i += 2;
            continue;
          }
          if (ch === quote) quote = null;
        } else if (ch === '"' || ch === "'" || ch === "\`") {
          quote = ch;
        } else if (ch === "{") {
          depth++;
        } else if (ch === "}") {
          depth--;
          if (depth === 0) {
            results.push(source.slice(valStart, i + 1));
            break;
          }
        }
        i++;
      }
    }
  }
  return results;
}

function extractFallbackJsxTagStylingBlocks(source) {
  const results = [];
  const startRe = /<([A-Za-z][A-Za-z0-9.]*)(?=[\\s\\/>])/g;
  let m;
  while ((m = startRe.exec(source)) !== null) {
    let i = m.index + m[0].length;
    let braceDepth = 0;
    let quote = null;
    const parts = [];
    while (i < source.length) {
      const ch = source[i];
      if (quote) {
        if (ch === "\\\\") {
          i += 2;
          continue;
        }
        if (ch === quote) quote = null;
        i++;
        continue;
      }
      if (ch === '"' || ch === "'" || ch === "\`") {
        quote = ch;
        i++;
        continue;
      }
      if (ch === "{") {
        braceDepth++;
        i++;
        continue;
      }
      if (ch === "}") {
        if (braceDepth > 0) braceDepth--;
        i++;
        continue;
      }
      if (ch === ">" && braceDepth === 0) {
        if (parts.length > 0) results.push(parts.join(" "));
        break;
      }
      if (braceDepth === 0) {
        const prev = i > 0 ? source[i - 1] : "";
        if (/[\\s\\/]/.test(prev)) {
          const rest = source.slice(i);
          const attrMatch = /^(?:className|class|style|fontSize|font-size)\\s*=\\s*/.exec(rest);
          if (attrMatch) {
            const attrStart = i;
            let j = i + attrMatch[0].length;
            const first = source[j];
            if (first === '"' || first === "'") {
              j++;
              while (j < source.length) {
                if (source[j] === "\\\\") {
                  j += 2;
                  continue;
                }
                if (source[j] === first) {
                  j++;
                  break;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
            if (first === "{") {
              j++;
              let depth = 1;
              let q = null;
              while (j < source.length && depth > 0) {
                const c = source[j];
                if (q) {
                  if (c === "\\\\") {
                    j += 2;
                    continue;
                  }
                  if (c === q) q = null;
                } else if (c === '"' || c === "'" || c === "\`") {
                  q = c;
                } else if (c === "{") {
                  depth++;
                } else if (c === "}") {
                  depth--;
                }
                j++;
              }
              parts.push(source.slice(attrStart, j));
              i = j;
              continue;
            }
          }
        }
      }
      i++;
    }
  }
  return results;
}

function localFallbackAudit(filePath, content) {
  const isCss = filePath.toLowerCase().endsWith(".css");
  const clean = stripFallbackComments(stripFallbackIgnoredBlocks(content));
  const violations = [];
  const push = (ruleId, level, pattern, message, loc) => {
    violations.push({
      ruleId,
      level,
      pattern,
      message,
      ...(loc && loc.line ? { line: loc.line } : {}),
      ...(loc && loc.snippet ? { snippet: loc.snippet } : {}),
      ...(loc && loc.matches && loc.matches.length ? { matches: loc.matches } : {}),
    });
  };
  const r001 = /\\btransition-all\\b|\\btransition\\s*:\\s*all\\b/i;
  if (r001.test(clean)) push("TONE-001", "MUST", "transition-all", "MUST NOT use transition-all.", fallbackLocate(clean, r001));
  const r002 = /\\bfont-serif\\b|\\bCal\\s+Sans\\b|\\bSongti\\b|\\bSTSong\\b|\\bSimSun\\b|\\bNoto\\s+Serif\\b/i;
  if (r002.test(clean)) push("TONE-002", "MUST", "banned-font-family", "MUST NOT use serif/Songti or Cal Sans.", fallbackLocate(clean, r002));
  const r003 = /\\bfont-(?:bold|extrabold|black)\\b|\\bfont-weight\\s*:\\s*(?:800|900)\\b/i;
  if (r003.test(clean)) push("TONE-003", "MUST", "heavy-font-weight", "MUST keep weights at 400/500/600.", fallbackLocate(clean, r003));
  const r004 = /\\boutline-none\\b|\\boutline\\s*:\\s*(?:none|0)\\b/i;
  if (
    r004.test(clean) &&
    !(/focus-visible:|focus-visible\\b|\\btone-focus\\b|\\btone-input-focus\\b|--tone-shadow-focus/i.test(clean))
  ) {
    push("TONE-004", "MUST", "unguarded-outline-none", "MUST provide :focus-visible recovery when using outline-none.", fallbackLocate(clean, r004));
  }
  const r005 = /\\bz-\\[\\s*(?:99|999|9999|[1-9]\\d{2,})\\s*\\]|\\bz-index\\s*:\\s*(?:[1-9]\\d{2,})\\b/i;
  if (r005.test(clean)) push("TONE-005", "MUST", "arbitrary-z-index", "MUST use --tone-z-* tokens instead of arbitrary large z-index.", fallbackLocate(clean, r005));
  const r006 = /var\\(\\s*--tone-neutral-[0-9]+\\b/;
  if (!isCss && r006.test(clean)) push("TONE-006", "MUST", "primitive-neutral-leak", "MUST consume Tier-2 semantic tokens instead of raw --tone-neutral-*.", fallbackLocate(clean, r006));
  const r007 = /\\bbackdrop-blur(?:-[a-z0-9[\\]]+)?\\b/i;
  if (
    !isCss &&
    r007.test(clean) &&
    !/\\bToneGlass\\b|\\btone-glass\\b|dialog|popover|sheet|drawer|command|header|dock|tooltip|toast/i.test(clean)
  ) {
    push("TONE-007", "SHOULD", "layout-glass-spam", "SHOULD reserve glass blur strictly for overlays.", fallbackLocate(clean, r007));
  }
  const r008 = /\\b(?:ToneLiquidLayer|ToneLiquidPopup|ToneLiquidSurface|ToneLiquidLens|ToneLiquidCheckbox|ToneLiquidSlider|ToneLiquidSwitch|toneSweepPage|toneGatherPage|toneLeanPage|tonePullPage|getToneLiquidEngine)\\b|\\bdata-tone-glass-(?:skip|pick|item|preset|shadow)\\b/;
  if (r008.test(clean)) push("TONE-008", "MUST", "deprecated-webgl2-glass", "MUST NOT use removed WebGL2 liquid-glass APIs.", fallbackLocate(clean, r008));
  const sub12TwRe = /(?:^|[^a-zA-Z0-9_-])text-\\[\\s*(?:length\\s*:\\s*)?(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)px|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\s*\\]/i;
  const sub12CssRe = /(?:^|[^a-zA-Z0-9_-])font-size\\s*:\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)px|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\b/i;
  const sub12SvgAttrRe = /(?:^|[^a-zA-Z0-9_-])font-size\\s*=\\s*(?:\\{\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?![0-9.%a-zA-Z])|["']\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?:px)?|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\s*["'])\\s*\\}|["']\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?:px)?|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\s*["'])/i;
  const sub12JsRe = /(?:^|[^a-zA-Z0-9_-])fontSize\\s*(?::|=)\\s*(?:\\{\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?![0-9.%a-zA-Z])|["']\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?:px)?|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\s*["'])\\s*\\}|["']\\s*(?:(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?:px)?|0?\\.(?:[0-6]\\d*|7[0-4]\\d*)rem)\\s*["']|(?:(?:1[01]|[0-9])(?:\\.\\d+)?|\\.\\d+)(?![0-9.%a-zA-Z]))/;
  const hasSub12PxFontSize =
    sub12TwRe.test(clean) ||
    sub12CssRe.test(clean) ||
    sub12SvgAttrRe.test(clean) ||
    (!isCss && sub12JsRe.test(clean));
  const hasDeprecated2xsUsage = /--tone-text-2xs(?![a-zA-Z0-9_-])(?!\\s*:)/.test(clean);
  const tinyEyebrowSizeRe = /(?:^|[^a-zA-Z0-9_-])(?:text-xs(?![a-zA-Z0-9_-])|text-\\[\\s*(?:length\\s*:\\s*)?(?:12(?:\\.0+)?px|0?\\.750*rem|var\\(\\s*--tone-text-xs\\s*\\))\\s*\\]|fontSize\\s*(?::|=)\\s*(?:\\{\\s*(?:12(?:\\.0+)?(?![0-9.%a-zA-Z])|["']\\s*(?:12(?:\\.0+)?(?:px)?|0?\\.750*rem|var\\(\\s*--tone-text-xs\\s*\\))\\s*["'])\\s*\\}|["']\\s*(?:12(?:\\.0+)?(?:px)?|0?\\.750*rem|var\\(\\s*--tone-text-xs\\s*\\))\\s*["']|12(?:\\.0+)?(?![0-9.%a-zA-Z]))|font-size\\s*:\\s*(?:12(?:\\.0+)?px|0?\\.750*rem|var\\(\\s*--tone-text-xs\\s*\\))\\b)/;
  const uppercaseRe = /(?:^|[^a-zA-Z0-9_-])uppercase(?![a-zA-Z0-9_-])/;
  const trackingRe = /(?:^|[^a-zA-Z0-9_-])tracking-/;
  const isMicroEyebrow = (chunk) => tinyEyebrowSizeRe.test(chunk) && uppercaseRe.test(chunk) && trackingRe.test(chunk);
  const hasMicroUppercaseEyebrow =
    clean.split(/\\r?\\n/).some(isMicroEyebrow) ||
    (!isCss && findFallbackClassNameExpressions(clean).some(isMicroEyebrow)) ||
    (!isCss && extractFallbackJsxTagStylingBlocks(clean).some(isMicroEyebrow));
  if (hasSub12PxFontSize || hasDeprecated2xsUsage || hasMicroUppercaseEyebrow) {
    push("TONE-009", "MUST", "micro-typography-floor", "MUST enforce 12px typography floor (no <12px / --tone-text-2xs) and ban text-xs/12px uppercase tracking-* eyebrows.", fallbackLocate(clean, sub12TwRe.test(clean) ? sub12TwRe : /--tone-text-2xs|text-xs|font-size\\s*:/i));
  }
  const r010 = /tonenote\\.chendahuang\\.com\\/fonts\\//i;
  if (r010.test(clean)) push("TONE-010", "MUST", "font-hotlink", "MUST NOT hotlink tonenote.chendahuang.com/fonts/*.", fallbackLocate(clean, r010));
  const r011 = /(?:^|[\\s"'\`:!(])((?:(?:sm|md|lg|xl|2xl|dark|hover|focus|active|disabled):)*(?:(?:bg|text|border|ring|outline|divide|fill|stroke)-(?:slate|gray|zinc|neutral|stone|red|orange|amber|yellow|lime|green|emerald|teal|cyan|sky|blue|indigo|violet|purple|fuchsia|pink|rose)-(?:50|100|200|300|400|500|600|700|800|900|950)(?:\\/\\d{1,3})?|(?:bg-white|bg-black|text-black|border-white|border-black)(?!\\/)))/;
  if (!isCss && r011.test(clean)) push("TONE-011", "MUST", "tailwind-default-palette", "MUST replace unmigrated Tailwind default palette classes with --tone-* semantic tokens.", fallbackLocate(clean, r011));
  const r012 = /(?:--tone-ink-(?:muted|faint)[^"'\\n]{0,80}\\bopacity-(?:10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90)\\b|text-\\[var\\(\\s*--tone-ink-(?:muted|faint)\\s*\\)\\]\\/(?:10|15|20|25|30|35|40|45|50|55|60|65|70|75|80|85|90)\\b)/;
  if (!isCss && r012.test(clean)) push("TONE-012", "MUST", "double-dimming", "MUST NOT stack opacity-* dimming onto --tone-ink-muted / --tone-ink-faint.", fallbackLocate(clean, r012));
  const r013 = /<p\\b[^>]*\\b(?:text-xs|text-\\[\\s*(?:length\\s*:\\s*)?(?:12(?:\\.0+)?px|0?\\.750*rem|var\\(\\s*--tone-text-xs\\s*\\))\\s*\\])|<(?:span|p|div|h[1-6]|label)\\b[^>]*>\\s*(?:0[1-9]|1[0-9])\\s*[·•|]\\s*[A-Za-z\\u4e00-\\u9fff]|(?:在这里(?:管理|配置|查看|设置)|点击下方(?:按钮)?以|Manage your [^<"'\\n]{0,40}\\b(?:here|settings|preferences)\\b|Try clicking below)/i;
  if (!isCss && r013.test(clean)) push("TONE-013", "MUST", "ai-slop-redundant-copy", "MUST NOT include AI-slop filler subtitles, 12px <p> captions, or 01 · numbered eyebrows.", fallbackLocate(clean, r013));
  const r014 = /from\\s+["']@radix-ui\\/[^"']+["']|\\basChild(?=\\s*(?:=|>|\\/>|\\s))/;
  if (!isCss && r014.test(clean)) push("TONE-014", "MUST", "legacy-radix-or-aschild", "MUST NOT import @radix-ui/* or use Radix asChild; use @base-ui/react render prop.", fallbackLocate(clean, r014));
  const r015 = /(?:bg|text|border|ring|outline|fill|stroke)-\\[\\s*(?:#[0-9a-fA-F]{3,8}|(?:rgba?|hsla?)\\([^)\\]]+\\))\\s*\\]/i;
  if (!isCss && r015.test(clean)) push("TONE-015", "MUST", "hardcoded-color-literal", "MUST NOT hardcode #hex/rgb()/hsl() colors in UI styles; use --tone-* tokens.", fallbackLocate(clean, r015));
  const mustCount = violations.filter((v) => v.level === "MUST").length;
  const shouldCount = violations.filter((v) => v.level === "SHOULD").length;
  return { path: filePath, passed: mustCount === 0, mustCount, shouldCount, violations };
}

async function cmdAudit(positional, flags) {
  const targets = positional.length > 0 ? positional : ["."];
  const origin = normalizeOrigin(flags.origin);
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    process.stdout.write("No .tsx/.jsx/.ts/.css files matched for Tone UI compliance audit.\\n");
    return 0;
  }

  const payloads = [];
  for (const absFile of files) {
    const content = await readFile(absFile, "utf8");
    const rel = path.relative(process.cwd(), absFile) || absFile;
    const isCss = rel.toLowerCase().endsWith(".css");
    payloads.push(isCss ? { path: rel, css: content } : { path: rel, code: content });
  }

  const batches = [];
  let currentBatch = [];
  let currentBytes = 0;
  for (const item of payloads) {
    const itemBytes = Buffer.byteLength(JSON.stringify(item), "utf8");
    if (itemBytes > AUDIT_MAX_BATCH_BYTES) {
      batches.push([item]);
      continue;
    }
    if (
      currentBatch.length >= AUDIT_MAX_FILES_PER_BATCH ||
      currentBytes + itemBytes > AUDIT_MAX_BATCH_BYTES
    ) {
      batches.push(currentBatch);
      currentBatch = [];
      currentBytes = 0;
    }
    currentBatch.push(item);
    currentBytes += itemBytes;
  }
  if (currentBatch.length > 0) batches.push(currentBatch);

  let mode = flags.offline ? "offline" : "live";
  const results = [];
  for (const batch of batches) {
    if (mode === "live" && batch.length === 1 && Buffer.byteLength(JSON.stringify(batch[0]), "utf8") > AUDIT_MAX_BATCH_BYTES) {
      const f = batch[0];
      results.push(localFallbackAudit(f.path, f.code ?? f.css ?? ""));
      continue;
    }
    if (mode === "live") {
      try {
        const res = await fetch(\`\${origin}/api/audit\`, {
          method: "POST",
          headers: { "Content-Type": "application/json", "User-Agent": "tone-ui-skill/12.0" },
          body: JSON.stringify({ slug: "tone", files: batch }),
          signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
        });
        if (!res.ok) throw new Error(\`HTTP \${res.status}\`);
        const data = await res.json();
        if (Array.isArray(data.files)) {
          results.push(...data.files);
          continue;
        }
        throw new Error("Invalid audit response shape");
      } catch {
        mode = "offline-fallback";
      }
    }
    for (const f of batch) {
      results.push(localFallbackAudit(f.path, f.code ?? f.css ?? ""));
    }
  }

  const totalMust = results.reduce((sum, r) => sum + (r.mustCount || 0), 0);
  const totalShould = results.reduce((sum, r) => sum + (r.shouldCount || 0), 0);
  const cleanFiles = results.filter((r) => r.passed).length;
  const dirtyFiles = results.length - cleanFiles;
  const passed = totalMust === 0;
  const report = {
    mode,
    origin,
    filesChecked: results.length,
    cleanFiles,
    dirtyFiles,
    passed,
    mustCount: totalMust,
    shouldCount: totalShould,
    findings: results.filter((r) => (r.violations || []).length > 0),
  };

  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify(report, null, 2)}\\n\`);
    return passed ? 0 : 1;
  }

  process.stdout.write(
    \`[tone-ui audit] \${passed ? "PASS" : "FAIL"} · \${results.length} file(s) · Clean: \${cleanFiles} · Remaining: \${dirtyFiles} · MUST: \${totalMust} · SHOULD: \${totalShould} (mode: \${mode})\\n\`
  );
  for (const fileResult of report.findings) {
    process.stdout.write(\`\\n  \${fileResult.path}\\n\`);
    for (const v of fileResult.violations) {
      const loc = v.line ? \`:\${v.line}\` : "";
      const hitList = Array.isArray(v.matches) && v.matches.length > 0 ? \` [hits: \${v.matches.join(", ")}]\` : "";
      process.stdout.write(\`    [\${v.level}] \${v.ruleId}\${loc} (\${v.pattern})\${hitList}: \${v.message}\\n\`);
      if (v.snippet) {
        process.stdout.write(\`      > \${v.snippet}\\n\`);
      }
    }
  }
  if (!passed) {
    process.stdout.write(\`\\n  Fix every MUST violation across all \${dirtyFiles} remaining file(s) and re-run audit until PASS.\\n\`);
  }
  return passed ? 0 : 1;
}

function buildProjectGuardrailBlock(origin, scriptRef) {
  return [
    "<!-- tone-ui:start -->",
    "## Tone UI Design System Guardrails (SSOT: " + origin + ")",
    "",
    "When creating, styling, or refactoring ANY UI in this repository, you MUST obey Tone UI v12.0 completely:",
    "1. **Sync & Inspect First**: Fetch live rules via \`node " + scriptRef + " sync --cjk\` (or \`" + origin + "/packs/tone/SKILL.md?cjk=1\`) and inspect real component docs at \`" + origin + "/r/tone/docs/<slug>.md\` before writing code.",
    "2. **Zero Half-Migrations**: Enumerate every UI/style file in scope before editing. Eliminate ALL Tailwind default colors (\`bg-white\`, \`bg-gray-*\`, \`text-slate-*\`, \`border-zinc-*\`, \`text-blue-*\`), hardcoded \`#hex\`/\`rgb()\`, hallucinated \`--tone-*\` names, and \`@radix-ui/*\` / \`asChild\`.",
    "3. **Mandatory Copy Diet Pass (Zero AI-Slop Microcopy)**: Run a dedicated subtraction pass before finishing. Delete ALL redundant explanatory subtitles, card/settings helper sentences (*\\"Manage your ... here\\"*, *\\"在这里管理您的…\\"*), \`01 ·\` numbered prefixes, ALL-CAPS wide-tracked eyebrows (\`uppercase tracking-wider/widest\`), and \`<p className=\\"text-xs\\">\`. Keep \`12px\` strictly for compact badges, \`<kbd>\`, and chart ticks.",
    "4. **4-Tier Ink, 3-Tier Weights & Overlay-Only Glass**: Use \`400 / 500 / 600\` weights only (never \`font-bold/extrabold/black\`), never stack \`opacity-*\` on \`--tone-ink-muted/faint\`, never use \`transition-all\`, and keep \`ToneGlass\` / \`backdrop-blur\` strictly on floating overlays.",
    "5. **Hard Gate Before Reporting Done**: Run \`node " + scriptRef + " audit src/\` (or \`pnpm run lint:tone\`) and fix EVERY \`MUST\` violation (\`TONE-001\`–\`TONE-017\`) until it exits \`0\` (\`PASS\`).",
    "<!-- tone-ui:end -->",
  ].join("\\n");
}

async function upsertManagedBlock(filePath, block, preamble = "") {
  const existing = await readTextIfExists(filePath);
  const blockRe = /<!-- tone-ui:start -->[\\s\\S]*?<!-- tone-ui:end -->/;
  if (existing === null) {
    const content = preamble ? \`\${preamble}\\n\\n\${block}\\n\` : \`\${block}\\n\`;
    await atomicWriteFile(filePath, content);
    return "created";
  }
  if (blockRe.test(existing)) {
    const next = existing.replace(blockRe, block);
    if (next === existing) return "unchanged";
    await atomicWriteFile(filePath, next);
    return "updated";
  }
  const sep = existing.endsWith("\\n\\n") ? "" : existing.endsWith("\\n") ? "\\n" : "\\n\\n";
  await atomicWriteFile(filePath, \`\${existing}\${sep}\${block}\\n\`);
  return "appended";
}

async function cmdInit(positional, flags) {
  const origin = normalizeOrigin(flags.origin);
  const projectRoot = path.resolve(process.cwd(), positional[0] || ".");
  const target = (flags.target || "agents").trim().toLowerCase();
  const allowedTargets = new Set(["agents", "cursor", "claude", "all"]);
  if (!allowedTargets.has(target)) {
    throw new Error(\`Unsupported --target "\${target}". Valid: agents, cursor, claude, all\`);
  }

  const scriptRef = "~/.agents/skills/tone-ui/scripts/tone.mjs";
  const block = buildProjectGuardrailBlock(origin, scriptRef);
  const actions = [];

  if (target === "agents" || target === "all") {
    const dest = path.join(projectRoot, "AGENTS.md");
    const status = await upsertManagedBlock(dest, block);
    actions.push({ file: path.relative(process.cwd(), dest) || "AGENTS.md", status });
  }

  if (target === "cursor" || target === "all") {
    const dest = path.join(projectRoot, ".cursor", "rules", "tone-ui.mdc");
    const frontmatter = [
      "---",
      'description: "Enforce Tone UI v12.0 semantic tokens, zero AI-slop microcopy, and RFC 2119 compliance audit"',
      'globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html", "**/*.css"]',
      "alwaysApply: true",
      "---",
    ].join("\\n");
    const status = await upsertManagedBlock(dest, block, frontmatter);
    actions.push({ file: path.relative(process.cwd(), dest) || ".cursor/rules/tone-ui.mdc", status });
  }

  if (target === "claude" || target === "all") {
    const dest = path.join(projectRoot, ".claude", "rules", "tone-ui.md");
    const status = await upsertManagedBlock(dest, block);
    actions.push({ file: path.relative(process.cwd(), dest) || ".claude/rules/tone-ui.md", status });
  }

  if (flags.script) {
    const pkgPath = path.join(projectRoot, "package.json");
    const pkgRaw = await readTextIfExists(pkgPath);
    if (pkgRaw) {
      const pkg = JSON.parse(pkgRaw);
      pkg.scripts = pkg.scripts && typeof pkg.scripts === "object" ? pkg.scripts : {};
      const desired = \`node \${scriptRef} audit src\`;
      if (!pkg.scripts["lint:tone"]) {
        pkg.scripts["lint:tone"] = desired;
        await atomicWriteFile(pkgPath, \`\${JSON.stringify(pkg, null, 2)}\\n\`);
        actions.push({ file: path.relative(process.cwd(), pkgPath) || "package.json", status: "added scripts.lint:tone" });
      } else {
        actions.push({ file: path.relative(process.cwd(), pkgPath) || "package.json", status: "kept existing scripts.lint:tone" });
      }
    }
  }

  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify({ projectRoot, target, actions }, null, 2)}\\n\`);
    return 0;
  }

  process.stdout.write(\`[tone-ui init] Locked Tone UI guardrails into \${projectRoot}\\n\`);
  for (const act of actions) {
    process.stdout.write(\`  - \${act.file} (\${act.status})\\n\`);
  }
  return 0;
}

async function cmdStatus(flags) {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  let remoteHash = null;
  let updateAvailable = null;

  if (flags.check) {
    try {
      const res = await fetch(\`\${origin}/.well-known/skills/index.json\`, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (res.ok) {
        const index = await res.json();
        remoteHash = index.contentHash || null;
        updateAvailable = Boolean(remoteHash && state.contentHash && remoteHash !== state.contentHash);
      }
    } catch {
      remoteHash = null;
    }
  }

  const info = {
    skillDir: SKILL_DIR,
    cacheDir,
    origin: state.origin || origin,
    contentHash: state.contentHash,
    remoteHash,
    updateAvailable,
    lastSyncAt: state.lastSyncAt,
    cachedKeys: Object.keys(state.entries || {}).length,
  };

  if (flags.json) {
    process.stdout.write(\`\${JSON.stringify(info, null, 2)}\\n\`);
    return 0;
  }

  process.stdout.write(
    [
      \`Skill dir:    \${info.skillDir}\`,
      \`Cache dir:    \${info.cacheDir}\`,
      \`SSOT origin:  \${info.origin}\`,
      \`Synced hash:  \${info.contentHash || "(not synced yet)"}\`,
      ...(remoteHash ? [\`Remote hash:  \${remoteHash} (\${updateAvailable ? "update available" : "up to date"})\`] : []),
      \`Last sync:    \${info.lastSyncAt || "(never)"}\`,
      \`Cached items: \${info.cachedKeys}\`,
    ].join("\\n") + "\\n"
  );
  return 0;
}

function printHelp() {
  process.stdout.write(
    [
      "Tone UI Live-Synced Skill CLI (SSOT: " + DEFAULT_ORIGIN + ")",
      "",
      "Usage:",
      "  node tone.mjs sync [--cjk] [--quiet] [--no-self-update] [--json]",
      "  node tone.mjs search [query] [--layer L0|L1|L2|L3|L4] [--limit 20] [--json]",
      "  node tone.mjs doc <name...> [--raw]",
      "  node tone.mjs add <name...> [--accent terracotta] [--canvas sand] [--pm pnpm|npm|bun]",
      "  node tone.mjs tokens [css|tailwind-v4|shadcn|dtcg|figma|swiftui|compose|miniprogram] [--cjk] [--out <file>]",
      "  node tone.mjs audit <file-or-dir...> [--offline] [--json]",
      "  node tone.mjs init [dir] [--target agents|cursor|claude|all] [--script] [--json]",
      "  node tone.mjs status [--check] [--json]",
      "",
    ].join("\\n")
  );
}

async function main() {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === "-h" || command === "--help" || command === "help") {
    printHelp();
    return 0;
  }
  const { positional, flags } = parseFlags(rest);
  if (command === "sync") return await cmdSync(flags);
  if (command === "search") return await cmdSearch(positional, flags);
  if (command === "doc") return await cmdDoc(positional, flags);
  if (command === "add") return await cmdAdd(positional, flags);
  if (command === "tokens") return await cmdTokens(positional, flags);
  if (command === "audit") return await cmdAudit(positional, flags);
  if (command === "init") return await cmdInit(positional, flags);
  if (command === "status") return await cmdStatus(flags);
  throw new Error(\`Unknown command "\${command}". Run with --help for usage.\`);
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    process.stderr.write(\`[tone-ui] Error: \${error instanceof Error ? error.message : String(error)}\\n\`);
    process.exitCode = 1;
  });
`;
}

export function renderInstallScript(origin: string): string {
  const hash = tonenoteManifestIndex.contentHash;
  return `#!/usr/bin/env sh
# Tone UI Live-Sync Agent Skill Installer (SSOT: ${origin}, hash: ${hash})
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

# Link into detected agent skill roots automatically (skip with TONE_NO_LINK=1)
if [ "\${TONE_NO_LINK:-0}" != "1" ]; then
  [ -d "\${HOME}/.claude" ] && link_skill_dir "\${HOME}/.claude/skills"
  [ -d "\${HOME}/.cursor" ] && link_skill_dir "\${HOME}/.cursor/skills"
  [ -d "\${HOME}/.codex" ] && link_skill_dir "\${HOME}/.codex/skills"
  [ -d "\${HOME}/.gemini/antigravity" ] && link_skill_dir "\${HOME}/.gemini/antigravity/skills"
fi

# Warm ETag cache immediately if Node.js >= 18 is available
if command -v node >/dev/null 2>&1; then
  TONE_UI_ORIGIN="$ORIGIN" node "\${CANONICAL_DIR}/scripts/tone.mjs" sync --quiet --no-self-update || true
fi

echo ""
echo "[tone-ui] Ready! Your AI agents will auto-sync with \${ORIGIN} via ETag."
echo "          Manual sync:  node \${CANONICAL_DIR}/scripts/tone.mjs sync"
echo "          Audit a repo: node \${CANONICAL_DIR}/scripts/tone.mjs audit src/"
`;
}

function fnv1aHex(input: string): string {
  let hash = 0x811c9dc5;
  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 0x01000193);
  }
  return (hash >>> 0).toString(16).padStart(8, "0");
}

function handleWellKnownIndex(c: AppContext) {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const payload = renderWellKnownSkillsIndex(origin);
  const body = JSON.stringify(payload);
  const etag = buildEtag(`well-known-skills-index-${fnv1aHex(body)}`);
  const notMod = checkNotModified(c, etag, META_CACHE_CONTROL);
  if (notMod) return notMod;

  return c.body(
    body,
    200,
    baseHeaders("application/json; charset=utf-8", etag, META_CACHE_CONTROL)
  );
}

function handleBootstrapSkillMd(c: AppContext) {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const body = renderBootstrapSkillMd(origin);
  const etag = buildEtag(`well-known-skill-md-${fnv1aHex(body)}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  return c.text(body, 200, baseHeaders("text/markdown; charset=utf-8", etag, PACK_CACHE_CONTROL));
}

function handleToneSyncScript(c: AppContext) {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const body = renderToneSyncScript(origin);
  const etag = buildEtag(`well-known-skill-script-${fnv1aHex(body)}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  return c.text(body, 200, baseHeaders("text/javascript; charset=utf-8", etag, PACK_CACHE_CONTROL));
}

function handleInstallScript(c: AppContext) {
  const origin = resolveAllowedOrigin(new URL(c.req.url));
  const body = renderInstallScript(origin);
  const etag = buildEtag(`skill-install-sh-${fnv1aHex(body)}`);
  const notMod = checkNotModified(c, etag, PACK_CACHE_CONTROL);
  if (notMod) return notMod;

  return c.text(
    body,
    200,
    baseHeaders("text/x-shellscript; charset=utf-8", etag, PACK_CACHE_CONTROL)
  );
}

export const skillsRouter = new Hono<{ Bindings: Bindings }>();

skillsRouter.get("/.well-known/skills/index.json", handleWellKnownIndex);
skillsRouter.get(`/.well-known/skills/${SKILL_SLUG}/SKILL.md`, handleBootstrapSkillMd);
skillsRouter.get(`/.well-known/skills/${SKILL_SLUG}/scripts/tone.mjs`, handleToneSyncScript);

skillsRouter.get("/skill/install.sh", handleInstallScript);
skillsRouter.get("/skill/SKILL.md", handleBootstrapSkillMd);
skillsRouter.get("/skill/tone.mjs", handleToneSyncScript);

skillsRouter.all("/.well-known/skills/*", (c) =>
  c.json(
    { error: "Skill artifact not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
skillsRouter.all("/skill/*", (c) =>
  c.json(
    { error: "Skill endpoint not found", path: new URL(c.req.url).pathname },
    404,
    securityHeaders()
  )
);
