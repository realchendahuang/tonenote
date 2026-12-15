/* ==========================================================================
 * Tone UI · Pure-Static Live-Sync Agent Skill CLI (`tone.mjs`)
 *
 * Compiled via esbuild at build time into a single zero-dependency Node ESM
 * file shipped statically at `/.well-known/skills/tone-ui/scripts/tone.mjs`.
 *
 * Embeds the exact `@tonenote/core` RFC 2119 compliance engine (TONE-001..024),
 * alignment scorer + completion receipt, deterministic Tailwind-to-Tone codemod,
 * declared `--tone-*` token allowlist from `tokens.css`, and OKLCH theme
 * derivation (`deriveToneOklchTheme`) — 100% offline, zero IDE lock-in.
 * ========================================================================== */

import { createHash } from "node:crypto";
import { chmod, mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import { createRequire } from "node:module";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath, pathToFileURL } from "node:url";
import {
  analyzeProjectAlignment,
  applyToneCodemod,
  auditBrandComplianceRules,
  buildAlignmentReceipt,
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_AUDIT_RULES_CATALOG,
  TONE_UI_DISPLAY_VERSION,
  TONE_UI_VERSION,
  type AlignmentCompletionReceipt,
  type AlignmentInputFile,
  type ToneCanvasId,
  type ToneCodemodReplacement,
} from "../../packages/core/src/index.ts";

declare const __TONE_ORIGIN__: string;
declare const __TONE_BUILD_HASH__: string;
declare const __TONE_DECLARED_VARS__: string[];

const DEFAULT_ORIGIN =
  typeof __TONE_ORIGIN__ === "string" && __TONE_ORIGIN__
    ? __TONE_ORIGIN__
    : "https://tonenote.chendahuang.com";
const BUILD_HASH = typeof __TONE_BUILD_HASH__ === "string" ? __TONE_BUILD_HASH__ : "dev";
const DECLARED_TONE_VARS: ReadonlySet<string> = new Set(
  Array.isArray(__TONE_DECLARED_VARS__) ? __TONE_DECLARED_VARS__ : []
);

const FETCH_TIMEOUT_MS = 12_000;
const AUDIT_EXTENSIONS = new Set([".tsx", ".jsx", ".ts", ".vue", ".svelte", ".html", ".css"]);
const IGNORED_DIRS = new Set([
  "node_modules",
  ".git",
  ".tone",
  "dist",
  "build",
  ".next",
  ".nuxt",
  ".svelte-kit",
  ".turbo",
  ".cache",
  "coverage",
]);

const STATIC_THEME_PRESETS = new Set([
  "obsidian",
  "terracotta",
  "cobalt",
  "forest",
  "indigo",
  "crimson",
]);

const SCRIPT_PATH = fileURLToPath(import.meta.url);
const SKILL_DIR = path.resolve(path.dirname(SCRIPT_PATH), "..");

interface CacheEntry {
  url?: string;
  etag?: string | null;
  bytes?: number;
  updatedAt?: string;
  checkedAt?: string;
}

interface CacheState {
  schemaVersion: number;
  origin: string;
  lastSyncAt: string | null;
  contentHash: string | null;
  entries: Record<string, CacheEntry>;
}

interface CliFlags {
  cjk: boolean;
  quiet: boolean;
  json: boolean;
  raw: boolean;
  offline: boolean;
  noSelfUpdate: boolean;
  check: boolean;
  script: boolean;
  writePlan: boolean;
  write: boolean;
  align: boolean;
  receipt: boolean;
  gate: boolean;
  gitHook: boolean;
  origin: string;
  target: string;
  layer: string;
  accent: string;
  canvas: string;
  font: string;
  pm: string;
  out: string;
  limit: number;
}

function resolveCacheDir(): string {
  if (process.env.TONE_UI_CACHE_DIR && process.env.TONE_UI_CACHE_DIR.trim()) {
    return path.resolve(process.env.TONE_UI_CACHE_DIR.trim());
  }
  const base =
    process.env.XDG_CACHE_HOME && process.env.XDG_CACHE_HOME.trim()
      ? process.env.XDG_CACHE_HOME.trim()
      : path.join(os.homedir(), ".cache");
  return path.join(base, "tone-ui");
}

function normalizeOrigin(raw: string): string {
  const value = (raw || process.env.TONE_UI_ORIGIN || DEFAULT_ORIGIN).trim();
  const parsed = new URL(value);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported origin protocol: ${parsed.protocol}`);
  }
  return parsed.origin;
}

async function atomicWriteFile(filePath: string, content: string): Promise<void> {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp-${process.pid}-${Date.now()}`;
  await writeFile(tmpPath, content, "utf8");
  await rename(tmpPath, filePath);
}

async function readTextIfExists(filePath: string): Promise<string | null> {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

async function loadState(cacheDir: string): Promise<CacheState> {
  const raw = await readTextIfExists(path.join(cacheDir, "state.json"));
  if (!raw) {
    return {
      schemaVersion: 1,
      origin: DEFAULT_ORIGIN,
      lastSyncAt: null,
      contentHash: null,
      entries: {},
    };
  }
  try {
    const parsed = JSON.parse(raw) as Partial<CacheState>;
    return {
      schemaVersion: 1,
      origin: parsed.origin || DEFAULT_ORIGIN,
      lastSyncAt: parsed.lastSyncAt || null,
      contentHash: parsed.contentHash || null,
      entries: parsed.entries && typeof parsed.entries === "object" ? parsed.entries : {},
    };
  } catch {
    return {
      schemaVersion: 1,
      origin: DEFAULT_ORIGIN,
      lastSyncAt: null,
      contentHash: null,
      entries: {},
    };
  }
}

async function saveState(cacheDir: string, state: CacheState): Promise<void> {
  await atomicWriteFile(path.join(cacheDir, "state.json"), `${JSON.stringify(state, null, 2)}\n`);
}

async function fetchWithEtag(opts: {
  url: string;
  cacheFile: string | null;
  state: CacheState;
  key: string;
  timeoutMs?: number;
}): Promise<{
  status: "not-modified" | "updated" | "offline-cache";
  text: string;
  etag: string | null;
  offline: boolean;
  error?: string;
}> {
  const { url, cacheFile, state, key, timeoutMs = FETCH_TIMEOUT_MS } = opts;
  const entry = state.entries[key] || {};
  const cachedText = cacheFile ? await readTextIfExists(cacheFile) : null;
  const headers: Record<string, string> = { "User-Agent": `tone-ui-skill/${TONE_UI_VERSION}` };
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
      throw new Error(`HTTP ${res.status} ${res.statusText} for ${url}`);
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

function parseFlags(argv: string[]): { positional: string[]; flags: CliFlags } {
  const positional: string[] = [];
  const flags: CliFlags = {
    cjk: false,
    quiet: false,
    json: false,
    raw: false,
    offline: false,
    noSelfUpdate: false,
    check: false,
    script: false,
    writePlan: false,
    write: false,
    align: false,
    receipt: false,
    gate: false,
    gitHook: false,
    origin: "",
    target: "agents",
    layer: "",
    accent: "",
    canvas: "",
    font: "",
    pm: "pnpm",
    out: "",
    limit: 20,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (arg === "--cjk") flags.cjk = true;
    else if (arg === "--quiet" || arg === "-q") flags.quiet = true;
    else if (arg === "--json") flags.json = true;
    else if (arg === "--raw") flags.raw = true;
    else if (arg === "--offline") flags.offline = true;
    else if (arg === "--no-self-update") flags.noSelfUpdate = true;
    else if (arg === "--check") flags.check = true;
    else if (arg === "--script") flags.script = true;
    else if (arg === "--write-plan") flags.writePlan = true;
    else if (arg === "--write") flags.write = true;
    else if (arg === "--align") flags.align = true;
    else if (arg === "--receipt") flags.receipt = true;
    else if (arg === "--gate") flags.gate = true;
    else if (arg === "--git-hook") flags.gitHook = true;
    else if (arg === "--origin" && argv[i + 1]) flags.origin = argv[++i]!;
    else if (arg.startsWith("--origin=")) flags.origin = arg.slice("--origin=".length);
    else if (arg === "--target" && argv[i + 1]) flags.target = argv[++i]!;
    else if (arg.startsWith("--target=")) flags.target = arg.slice("--target=".length);
    else if (arg === "--layer" && argv[i + 1]) flags.layer = argv[++i]!;
    else if (arg.startsWith("--layer=")) flags.layer = arg.slice("--layer=".length);
    else if (arg === "--accent" && argv[i + 1]) flags.accent = argv[++i]!;
    else if (arg.startsWith("--accent=")) flags.accent = arg.slice("--accent=".length);
    else if (arg === "--canvas" && argv[i + 1]) flags.canvas = argv[++i]!;
    else if (arg.startsWith("--canvas=")) flags.canvas = arg.slice("--canvas=".length);
    else if (arg === "--font" && argv[i + 1]) flags.font = argv[++i]!;
    else if (arg.startsWith("--font=")) flags.font = arg.slice("--font=".length);
    else if (arg === "--pm" && argv[i + 1]) flags.pm = argv[++i]!;
    else if (arg.startsWith("--pm=")) flags.pm = arg.slice("--pm=".length);
    else if (arg === "--out" && argv[i + 1]) flags.out = argv[++i]!;
    else if (arg.startsWith("--out=")) flags.out = arg.slice("--out=".length);
    else if (arg === "--limit" && argv[i + 1]) flags.limit = Number(argv[++i]) || 20;
    else if (arg.startsWith("--limit=")) flags.limit = Number(arg.slice("--limit=".length)) || 20;
    else positional.push(arg);
  }

  return { positional, flags };
}

async function cmdSync(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const previousHash = state.contentHash;
  const startCacheFile = path.join(cacheDir, "start.md");
  const slugIndexCacheFile = path.join(cacheDir, "slug-index.json");

  const startRes = await fetchWithEtag({
    url: `${origin}/r/tone/start.md`,
    cacheFile: startCacheFile,
    state,
    key: "progressive:start",
  });

  let indexRes: {
    status: "not-modified" | "updated" | "offline-cache";
    text: string;
    etag: string | null;
    offline: boolean;
    error?: string;
  };
  try {
    indexRes = await fetchWithEtag({
      url: `${origin}/r/tone/slug-index.json`,
      cacheFile: slugIndexCacheFile,
      state,
      key: "slug-index-json",
    });
  } catch {
    indexRes = await fetchWithEtag({
      url: `${origin}/r/tone/manifest.json`,
      cacheFile: path.join(cacheDir, "manifest.json"),
      state,
      key: "manifest-json",
    });
  }

  const selfUpdated: string[] = [];
  if (!flags.noSelfUpdate) {
    const bootstrapTargets = [
      {
        key: "bootstrap-skill",
        url: `${origin}/.well-known/skills/tone-ui/SKILL.md`,
        target: path.join(SKILL_DIR, "SKILL.md"),
      },
      {
        key: "bootstrap-script",
        url: `${origin}/.well-known/skills/tone-ui/scripts/tone.mjs`,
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

  let manifestSummary = {
    items: 0,
    components: 0,
    version: null as string | null,
    hash: null as string | null,
  };
  try {
    const parsed = JSON.parse(indexRes.text) as {
      items?: Record<string, unknown>;
      exports?: Record<string, string>;
      components?: unknown[];
      componentCount?: number;
      version?: string;
      contentHash?: string;
    };
    const exportCount =
      typeof parsed.componentCount === "number"
        ? parsed.componentCount
        : parsed.exports
          ? Object.keys(parsed.exports).length
          : Array.isArray(parsed.components)
            ? parsed.components.length
            : 0;
    manifestSummary = {
      items: parsed.items ? Object.keys(parsed.items).length : 0,
      components: exportCount,
      version: parsed.version || null,
      hash: parsed.contentHash || null,
    };
  } catch {
    // Ignore parse error on corrupted offline cache.
  }

  state.origin = origin;
  state.lastSyncAt = new Date().toISOString();
  if (manifestSummary.hash) {
    state.contentHash = manifestSummary.hash;
  }
  await saveState(cacheDir, state);

  const summary = {
    origin,
    cacheDir,
    previousHash,
    contentHash: state.contentHash,
    changed: Boolean(previousHash && state.contentHash && previousHash !== state.contentHash),
    offline: startRes.offline || indexRes.offline,
    statuses: {
      start: startRes.status,
      slugIndex: indexRes.status,
    },
    selfUpdated,
    manifest: manifestSummary,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
    return 0;
  }

  const badge = summary.offline
    ? "OFFLINE-CACHE"
    : summary.statuses.start === "updated" ||
        summary.statuses.slugIndex === "updated" ||
        selfUpdated.length > 0
      ? "UPDATED"
      : "UP-TO-DATE (304)";
  const hashLine = summary.changed
    ? `${previousHash} -> ${state.contentHash}`
    : state.contentHash || BUILD_HASH;

  process.stdout.write(`[tone-ui] ${badge} (${hashLine}) · SSOT: ${origin}\n`);
  process.stdout.write(
    `[tone-ui] Items: ${manifestSummary.items} · Exports: ${manifestSummary.components} · Offline Audit Rules: ${TONE_AUDIT_RULES_CATALOG.length} · Cache: ${cacheDir}${selfUpdated.length ? ` · Self-updated: ${selfUpdated.join(", ")}` : ""}\n`
  );

  if (!flags.quiet) {
    process.stdout.write(`\n${startRes.text.trimEnd()}\n`);
  }
  return 0;
}

interface ManifestDoc {
  items?: Record<
    string,
    { title?: string; description?: string; layer?: string; category?: string; docUrl?: string }
  >;
  exports?: Record<string, string>;
  components?: Array<{
    name?: string;
    registryItem?: string;
    layer?: string;
    category?: string;
    description?: string;
    docUrl?: string;
    props?: Array<{ name?: string }>;
  }>;
}

function normalizeSlugIndexToManifestDoc(parsed: ManifestDoc): ManifestDoc {
  if (Array.isArray(parsed.components) && parsed.components.length > 0) {
    return parsed;
  }
  const items = parsed.items || {};
  const exportsMap = parsed.exports || {};
  const components: NonNullable<ManifestDoc["components"]> = [];
  for (const [exportName, itemSlug] of Object.entries(exportsMap)) {
    const itemMeta = items[itemSlug];
    components.push({
      name: exportName,
      registryItem: itemSlug,
      layer: itemMeta?.layer || "L1",
      category: itemMeta?.category || "ui",
      description: itemMeta?.description || itemMeta?.title || "",
    });
  }
  return { ...parsed, items, components };
}

async function loadManifest(
  origin: string,
  cacheDir: string,
  state: CacheState
): Promise<ManifestDoc> {
  try {
    const res = await fetchWithEtag({
      url: `${origin}/r/tone/slug-index.json`,
      cacheFile: path.join(cacheDir, "slug-index.json"),
      state,
      key: "slug-index-json",
    });
    await saveState(cacheDir, state);
    return normalizeSlugIndexToManifestDoc(JSON.parse(res.text) as ManifestDoc);
  } catch {
    const res = await fetchWithEtag({
      url: `${origin}/r/tone/manifest.json`,
      cacheFile: path.join(cacheDir, "manifest.json"),
      state,
      key: "manifest-json",
    });
    await saveState(cacheDir, state);
    return normalizeSlugIndexToManifestDoc(JSON.parse(res.text) as ManifestDoc);
  }
}

async function cmdSearch(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const query = positional.join(" ").trim().toLowerCase();
  const layer = flags.layer.trim().toUpperCase();
  const limit = Math.max(1, Math.min(100, flags.limit || 20));

  const components = Array.isArray(manifest.components) ? manifest.components : [];
  const tokens = query ? query.split(/\s+/).filter(Boolean) : [];
  const matches = components.filter((comp) => {
    if (layer && (comp.layer || "").toUpperCase() !== layer) return false;
    if (tokens.length === 0) return true;
    const hay = [
      comp.name,
      comp.registryItem,
      comp.category,
      comp.description,
      ...(Array.isArray(comp.props) ? comp.props.map((p) => p.name) : []),
    ]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });

  const sliced = matches.slice(0, limit);
  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify({ total: matches.length, returned: sliced.length, components: sliced }, null, 2)}\n`
    );
    return 0;
  }

  process.stdout.write(
    `Found ${matches.length} component(s)${query ? ` for "${query}"` : ""}${layer ? ` in ${layer}` : ""} (showing ${sliced.length}):\n`
  );
  for (const c of sliced) {
    process.stdout.write(
      `  - ${c.name} [${c.layer || "L1"}] -> item: ${c.registryItem} (${c.category || "ui"})\n    ${c.description || ""}\n`
    );
  }
  return 0;
}

async function cmdDoc(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs doc <slug-or-export...> [--raw]");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const items = manifest.items || {};
  const components = Array.isArray(manifest.components) ? manifest.components : [];

  for (let i = 0; i < positional.length; i++) {
    const rawName = positional[i]!.trim().replace(/\.md$/i, "");
    let slug = rawName;
    if (!items[slug]) {
      const byExport = components.find(
        (c) => (c.name || "").toLowerCase() === rawName.toLowerCase()
      );
      if (byExport?.registryItem && items[byExport.registryItem]) {
        slug = byExport.registryItem;
      }
    }
    const url = `${origin}/r/tone/docs/${slug}.md`;
    const cacheFile = path.join(cacheDir, "docs", `${slug}.md`);
    const res = await fetchWithEtag({ url, cacheFile, state, key: `doc:${slug}` });
    if (i > 0) process.stdout.write("\n---\n\n");
    if (!flags.raw) {
      process.stdout.write(`<!-- tone-ui doc: ${slug} (${res.status}) ${url} -->\n`);
    }
    process.stdout.write(`${res.text.trimEnd()}\n`);
  }
  await saveState(cacheDir, state);
  return 0;
}

async function cmdAdd(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs add <name...> [--accent terracotta] [--pm pnpm|npm|bun]");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const items = manifest.items || {};
  const components = Array.isArray(manifest.components) ? manifest.components : [];

  const resolved: string[] = [];
  for (const rawName of positional) {
    const clean = rawName.trim().replace(/\.json$/i, "");
    if (items[clean]) {
      resolved.push(clean);
      continue;
    }
    const byExport = components.find((c) => (c.name || "").toLowerCase() === clean.toLowerCase());
    if (byExport?.registryItem && items[byExport.registryItem]) {
      resolved.push(byExport.registryItem);
      continue;
    }
    throw new Error(`Unknown Tone UI component "${rawName}". Run "tone.mjs search ${rawName}".`);
  }

  const unique = [...new Set(resolved)];
  const runner = flags.pm === "npm" ? "npx" : flags.pm === "bun" ? "bunx" : "pnpm dlx";
  const urls = unique.map((name) => `${origin}/r/tone/${name}.json`);
  let customThemeNote = "";
  if (flags.accent) {
    const lowerAccent = flags.accent.trim().toLowerCase();
    if (STATIC_THEME_PRESETS.has(lowerAccent) && (!flags.canvas || flags.canvas === "sand")) {
      urls.unshift(`${origin}/r/tone/themes/${lowerAccent}.json`);
    } else {
      customThemeNote = `node ${SCRIPT_PATH} theme --accent "${flags.accent}"${flags.canvas ? ` --canvas ${flags.canvas}` : ""} --out src/styles/tone-theme-override.css`;
    }
  }

  const command = `${runner} shadcn@latest add ${urls.join(" ")}`;
  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify({ items: unique, command, urls, ...(customThemeNote ? { customThemeCommand: customThemeNote } : {}) }, null, 2)}\n`
    );
    return 0;
  }
  process.stdout.write(`${command}\n`);
  if (customThemeNote) {
    process.stdout.write(`# Custom OKLCH theme override (local offline):\n${customThemeNote}\n`);
  }
  return 0;
}

async function cmdTokens(positional: string[], flags: CliFlags): Promise<number> {
  const format = (positional[0] || "css").trim().toLowerCase();
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);

  const endpointMap: Record<string, string> = {
    css: `${origin}/packs/tone/tokens.css`,
    "tone-css": `${origin}/packs/tone/tone.css`,
    "tailwind-v4": `${origin}/packs/tone/tailwind-v4.css`,
    shadcn: `${origin}/packs/tone/shadcn-theme.css`,
    dtcg: `${origin}/packs/tone/tokens.json`,
    figma: `${origin}/packs/tone/figma-variables.json`,
    swiftui: `${origin}/r/tone/native/ToneTokens.swift`,
    compose: `${origin}/r/tone/native/ToneTheme.kt`,
    miniprogram: `${origin}/r/tone/native/tone.wxss`,
  };

  const url = endpointMap[format];
  if (!url) {
    throw new Error(
      `Unsupported tokens format "${format}". Valid: ${Object.keys(endpointMap).join(", ")}`
    );
  }

  const cacheFile = path.join(cacheDir, "tokens", `${format}.txt`);
  const res = await fetchWithEtag({ url, cacheFile, state, key: `tokens:${format}` });
  await saveState(cacheDir, state);

  if (flags.out) {
    const outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, res.text);
    process.stdout.write(
      `Wrote ${format} tokens (${Buffer.byteLength(res.text, "utf8")} B, ${res.status}) -> ${outPath}\n`
    );
    return 0;
  }

  process.stdout.write(res.text);
  return 0;
}

async function cmdTheme(flags: CliFlags): Promise<number> {
  const accent = (flags.accent || "obsidian").trim();
  const rawCanvas = (flags.canvas || "sand").trim().toLowerCase();
  const canvas: ToneCanvasId =
    rawCanvas === "sand" ||
    rawCanvas === "neutral" ||
    rawCanvas === "slate" ||
    rawCanvas === "paper"
      ? rawCanvas
      : "sand";
  const fontPreset = resolveToneFontPreset(flags.font || "misans");
  const derived = deriveToneOklchTheme({ accent, canvas, font: fontPreset.id });

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(derived, null, 2)}\n`);
    return 0;
  }

  const cssOut = `${derived.css.trimEnd()}\n`;
  if (flags.out) {
    const outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, cssOut);
    process.stdout.write(
      `[tone-ui theme] Generated OKLCH theme (${derived.presetId ?? derived.accentHex} · ${derived.canvasId} · ${fontPreset.id}) -> ${outPath}\n`
    );
    return 0;
  }

  process.stdout.write(cssOut);
  return 0;
}

function sanitizeSlug(raw: string, label = "slug"): string {
  const clean = raw
    .trim()
    .replace(/\.(?:md|json)$/i, "")
    .toLowerCase();
  if (!clean || !/^[a-z0-9][a-z0-9_-]*$/.test(clean)) {
    throw new Error(`Invalid ${label} "${raw}". Use lowercase letters, numbers, and hyphens only.`);
  }
  return clean;
}

async function cmdFetchProgressiveDoc(opts: {
  label: string;
  urlPath: string;
  cacheRelPath: string;
  cacheKey: string;
  flags: CliFlags;
}): Promise<number> {
  const origin = normalizeOrigin(opts.flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const url = `${origin}${opts.urlPath}`;
  const cacheFile = path.join(cacheDir, opts.cacheRelPath);
  const res = await fetchWithEtag({
    url,
    cacheFile,
    state,
    key: opts.cacheKey,
  });
  await saveState(cacheDir, state);

  if (opts.flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          label: opts.label,
          url,
          status: res.status,
          offline: res.offline,
          bytes: Buffer.byteLength(res.text, "utf8"),
          content: res.text,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (!opts.flags.raw) {
    process.stdout.write(`<!-- tone-ui ${opts.label} (${res.status}) ${url} -->\n`);
  }
  process.stdout.write(`${res.text.trimEnd()}\n`);
  return 0;
}

async function cmdStart(flags: CliFlags): Promise<number> {
  return await cmdFetchProgressiveDoc({
    label: "start",
    urlPath: "/r/tone/start.md",
    cacheRelPath: "start.md",
    cacheKey: "progressive:start",
    flags,
  });
}

async function cmdLite(flags: CliFlags): Promise<number> {
  return await cmdFetchProgressiveDoc({
    label: "lite",
    urlPath: "/r/tone/lite.md",
    cacheRelPath: "lite.md",
    cacheKey: "progressive:lite",
    flags,
  });
}

async function cmdApi(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs api <slug-or-export...> [--raw] [--json]");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);

  let items: NonNullable<ManifestDoc["items"]> = {};
  let components: NonNullable<ManifestDoc["components"]> = [];
  try {
    const manifest = await loadManifest(origin, cacheDir, state);
    items = manifest.items || {};
    components = Array.isArray(manifest.components) ? manifest.components : [];
  } catch {
    // Allow direct slug fetch from cache/origin even if manifest.json is unavailable.
  }

  const collected: Array<{ slug: string; url: string; status: string; content: string }> = [];
  for (let i = 0; i < positional.length; i++) {
    const rawName = positional[i]!.trim().replace(/\.md$/i, "");
    let slug = rawName;
    if (!items[slug]) {
      const byExport = components.find(
        (c) => (c.name || "").toLowerCase() === rawName.toLowerCase()
      );
      if (byExport?.registryItem && items[byExport.registryItem]) {
        slug = byExport.registryItem;
      }
    }
    const safeSlug = sanitizeSlug(slug, "component slug");
    const url = `${origin}/r/tone/api/${safeSlug}.md`;
    const cacheFile = path.join(cacheDir, "api", `${safeSlug}.md`);
    const res = await fetchWithEtag({ url, cacheFile, state, key: `api:${safeSlug}` });
    collected.push({ slug: safeSlug, url, status: res.status, content: res.text });

    if (!flags.json) {
      if (i > 0) process.stdout.write("\n---\n\n");
      if (!flags.raw) {
        process.stdout.write(`<!-- tone-ui api: ${safeSlug} (${res.status}) ${url} -->\n`);
      }
      process.stdout.write(`${res.text.trimEnd()}\n`);
    }
  }
  await saveState(cacheDir, state);

  if (flags.json) {
    process.stdout.write(`${JSON.stringify({ cards: collected }, null, 2)}\n`);
  }
  return 0;
}

async function cmdRecipe(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    return await cmdFetchProgressiveDoc({
      label: "recipe:index",
      urlPath: "/r/tone/recipes/index.md",
      cacheRelPath: path.join("recipes", "index.md"),
      cacheKey: "recipe:index",
      flags,
    });
  }

  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const collected: Array<{ name: string; url: string; status: string; content: string }> = [];

  for (let i = 0; i < positional.length; i++) {
    const name = sanitizeSlug(positional[i]!, "recipe name");
    const url = `${origin}/r/tone/recipes/${name}.md`;
    const cacheFile = path.join(cacheDir, "recipes", `${name}.md`);
    const res = await fetchWithEtag({ url, cacheFile, state, key: `recipe:${name}` });
    collected.push({ name, url, status: res.status, content: res.text });

    if (!flags.json) {
      if (i > 0) process.stdout.write("\n---\n\n");
      if (!flags.raw) {
        process.stdout.write(`<!-- tone-ui recipe: ${name} (${res.status}) ${url} -->\n`);
      }
      process.stdout.write(`${res.text.trimEnd()}\n`);
    }
  }
  await saveState(cacheDir, state);

  if (flags.json) {
    process.stdout.write(`${JSON.stringify({ recipes: collected }, null, 2)}\n`);
  }
  return 0;
}

async function cmdGuide(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs guide <align|critic> [--raw] [--json]");
  }
  const name = sanitizeSlug(positional[0]!, "guide name");
  return await cmdFetchProgressiveDoc({
    label: `guide:${name}`,
    urlPath: `/r/tone/guides/${name}.md`,
    cacheRelPath: path.join("guides", `${name}.md`),
    cacheKey: `guide:${name}`,
    flags,
  });
}

function isAuditableFile(filePath: string): boolean {
  const lower = filePath.toLowerCase();
  if (lower.endsWith(".d.ts")) return false;
  return AUDIT_EXTENSIONS.has(path.extname(lower));
}

async function collectAuditFiles(targets: string[]): Promise<string[]> {
  const files: string[] = [];
  async function walk(targetPath: string): Promise<void> {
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

function computeFilesSha256(files: readonly AlignmentInputFile[]): string {
  const sorted = [...files].sort((a, b) =>
    a.path.replace(/\\/g, "/").localeCompare(b.path.replace(/\\/g, "/"))
  );
  const hash = createHash("sha256");
  for (let i = 0; i < sorted.length; i++) {
    if (i > 0) hash.update("\0\n");
    hash.update(`${sorted[i]!.path.replace(/\\/g, "/")}\0${sorted[i]!.content}`);
  }
  return hash.digest("hex");
}

async function loadAlignmentInputs(
  absFiles: readonly string[],
  baseDir: string
): Promise<AlignmentInputFile[]> {
  const inputs: AlignmentInputFile[] = [];
  for (const absFile of absFiles) {
    const content = await readFile(absFile, "utf8");
    const rel = path.relative(baseDir, absFile) || path.basename(absFile);
    inputs.push({ path: rel.replace(/\\/g, "/"), content });
  }
  return inputs;
}

async function collectFoundationContextFiles(
  targets: readonly string[],
  scannedAbs: ReadonlySet<string>
): Promise<AlignmentInputFile[]> {
  const candidateRoots = new Set<string>();
  const tmpRoot = path.resolve(os.tmpdir());

  for (const t of targets) {
    const resolved = path.resolve(process.cwd(), t);
    try {
      const info = await stat(resolved);
      const dir = info.isDirectory() ? resolved : path.dirname(resolved);
      candidateRoots.add(dir);
      const parent = path.dirname(dir);
      // Include parent directory only when it is a real project root (has package.json) and not tmp/fs root
      if (parent !== dir && parent !== tmpRoot && parent !== path.parse(parent).root) {
        const parentPkg = await readTextIfExists(path.join(parent, "package.json"));
        if (parentPkg !== null) {
          candidateRoots.add(parent);
        }
      }
    } catch {
      // Ignore inaccessible target
    }
  }

  const contextFiles: AlignmentInputFile[] = [];
  const seen = new Set<string>(scannedAbs);
  const probeRelPaths = ["package.json", "index.html", "public/index.html"];

  for (const root of candidateRoots) {
    for (const rel of probeRelPaths) {
      const abs = path.join(root, rel);
      if (seen.has(abs)) continue;
      const content = await readTextIfExists(abs);
      if (content !== null) {
        seen.add(abs);
        contextFiles.push({
          path: (path.relative(process.cwd(), abs) || rel).replace(/\\/g, "/"),
          content,
        });
      }
    }
  }

  return contextFiles;
}

async function resolveProjectBaseDir(targets: readonly string[]): Promise<string> {
  if (targets.length === 1) {
    const resolved = path.resolve(process.cwd(), targets[0]!);
    try {
      const info = await stat(resolved);
      if (info.isDirectory()) {
        // If target is inside process.cwd(), keep relative paths from cwd; otherwise use target root
        const rel = path.relative(process.cwd(), resolved);
        if (rel.startsWith("..") || path.isAbsolute(rel)) {
          return resolved;
        }
      }
    } catch {
      // Fall through to cwd
    }
  }
  return process.cwd();
}

function formatReceiptText(receipt: AlignmentCompletionReceipt): string {
  return [
    "=== TONE UI ALIGNMENT COMPLETION RECEIPT ===",
    `Verdict:            ${receipt.verdict}`,
    `Scanned Files:      ${receipt.scannedFiles} (${receipt.uiFiles} UI/CSS)`,
    `Alignment Score:    ${receipt.alignmentScore} / 100`,
    `Component Adoption: ${receipt.componentAdoption.adoptionPct}% (Tone: ${receipt.componentAdoption.toneComponentUsages} comp + ${receipt.componentAdoption.toneContractUsages} contract · Raw controls: ${receipt.componentAdoption.rawStyledControls})`,
    `Foundation:         tokens=${receipt.foundation.tokensLoaded ? "PASS" : "MISSING"} · fonts=${receipt.foundation.fontsConfigured ? "PASS" : "MISSING"} · dark=${receipt.foundation.darkModeReady ? "PASS" : "MISSING"}`,
    `Violations:         MUST=${receipt.totals.mustViolations} · SHOULD=${receipt.totals.shouldViolations} · Zero-Migration=${receipt.totals.zeroMigrationFiles}`,
    `SHA-256 Fingerprint:${receipt.fingerprintSha256}`,
    `Receipt Hash:       ${receipt.receiptHash}`,
    "============================================",
  ].join("\n");
}

function formatCheckMark(ok: boolean): string {
  return ok ? "[x]" : "[ ]";
}

async function cmdScan(positional: string[], flags: CliFlags): Promise<number> {
  const targets = positional.length > 0 ? positional : ["."];
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify({ scannedFiles: 0, alignmentScore: 100, passed: true, files: [] }, null, 2)}\n`
      );
      return 0;
    }
    process.stdout.write(
      "No .tsx/.jsx/.ts/.vue/.svelte/.html/.css files matched for Tone UI alignment scan.\n"
    );
    return 0;
  }

  const baseDir = await resolveProjectBaseDir(targets);
  const inputs = await loadAlignmentInputs(files, baseDir);
  const foundationContextFiles = await collectFoundationContextFiles(targets, new Set(files));
  const report = analyzeProjectAlignment(inputs, {
    declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
    foundationContextFiles,
  });
  const fingerprintSha256 = computeFilesSha256(inputs);

  let planFile: string | undefined;
  if (flags.writePlan) {
    const defaultPlanPath = path.join(baseDir, ".tone", "alignment.json");
    const targetPlanPath = flags.out ? path.resolve(process.cwd(), flags.out) : defaultPlanPath;
    const planPayload = {
      schemaVersion: 1,
      generatedAt: new Date().toISOString(),
      buildHash: BUILD_HASH,
      fingerprintSha256,
      ...report,
    };
    await atomicWriteFile(targetPlanPath, `${JSON.stringify(planPayload, null, 2)}\n`);
    planFile = path.relative(process.cwd(), targetPlanPath) || targetPlanPath;
  }

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          mode: "local-offline-scan",
          buildHash: BUILD_HASH,
          fingerprintSha256,
          ...(planFile ? { planFile } : {}),
          ...report,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  process.stdout.write(
    `[tone-ui scan] Alignment Score: ${report.alignmentScore}/100 · Component Adoption: ${report.toneComponentAdoptionPct}% · Verdict: ${report.passed ? "PASS" : "NEEDS WORK"}\n`
  );
  process.stdout.write(
    `  Files: ${report.scannedFiles} total (${report.uiFiles} UI/CSS) · MUST: ${report.totalMust} · SHOULD: ${report.totalShould} · Zero-Migration: ${report.zeroMigrationFiles.length}\n`
  );
  process.stdout.write("\nFoundation:\n");
  process.stdout.write(
    `  ${formatCheckMark(report.foundation.tokensLoaded)} Tokens loaded (tokens.css / tone.css / tailwind-v4.css / @tone-ui/tokens)\n`
  );
  process.stdout.write(
    `  ${formatCheckMark(report.foundation.fontsConfigured)} Fonts configured (@tone/fonts, MiSans/HarmonyOS/OPPO/Inter/Instrument Sans, or data-tone-font="system")\n`
  );
  process.stdout.write(
    `  ${formatCheckMark(report.foundation.darkModeReady)} Dark mode parity (.dark / data-tone-mode / tokens.css dark support)\n`
  );

  if (report.zeroMigrationFiles.length > 0) {
    process.stdout.write(`\nZero-Migration UI Files (${report.zeroMigrationFiles.length}):\n`);
    for (const f of report.zeroMigrationFiles.slice(0, 15)) {
      process.stdout.write(`  - ${f}\n`);
    }
    if (report.zeroMigrationFiles.length > 15) {
      process.stdout.write(`  ... and ${report.zeroMigrationFiles.length - 15} more\n`);
    }
  }

  const scoredUi = report.files
    .filter((f) => f.isUiFile)
    .sort((a, b) => a.score - b.score || a.path.localeCompare(b.path));
  if (scoredUi.length > 0) {
    process.stdout.write("\nFile Scorecard (lowest first):\n");
    for (const f of scoredUi.slice(0, 15)) {
      const tags: string[] = [];
      if (f.zeroMigration) tags.push("zero-migration");
      if (f.mustCount > 0) tags.push(`MUST:${f.mustCount}`);
      if (f.rawStyledControlsCount > 0) tags.push(`raw-controls:${f.rawStyledControlsCount}`);
      if (f.rawTailwindGeometryCount > 0) tags.push(`raw-geom:${f.rawTailwindGeometryCount}`);
      const detail = tags.length > 0 ? ` (${tags.join(", ")})` : " (clean)";
      process.stdout.write(`  ${String(f.score).padStart(3, " ")}/100  ${f.path}${detail}\n`);
    }
  }

  if (report.workPlan.length > 0) {
    process.stdout.write("\nBatched Work Plan:\n");
    for (const batch of report.workPlan) {
      process.stdout.write(
        `  ${batch.title}${batch.files.length > 0 ? ` (${batch.files.length} file(s))` : ""}\n`
      );
      for (const action of batch.actions) {
        process.stdout.write(`    - ${action}\n`);
      }
    }
  }

  if (report.recommendedAddCommand) {
    process.stdout.write(`\nRecommended Components:\n  ${report.recommendedAddCommand}\n`);
  }

  if (planFile) {
    process.stdout.write(`\nWrote alignment plan -> ${planFile}\n`);
  }
  return 0;
}

async function cmdFix(positional: string[], flags: CliFlags): Promise<number> {
  const targets = positional.length > 0 ? positional : ["."];
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            mode: flags.write ? "write" : "dry-run",
            filesScanned: 0,
            filesChanged: 0,
            totalReplacements: 0,
            replacements: [],
            files: [],
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    process.stdout.write(
      "No .tsx/.jsx/.ts/.vue/.svelte/.html/.css files matched for Tone UI codemod fix.\n"
    );
    return 0;
  }

  const baseDir = await resolveProjectBaseDir(targets);
  const totalMap = new Map<string, ToneCodemodReplacement>();
  const changedFiles: Array<{
    path: string;
    replacementCount: number;
    replacements: ToneCodemodReplacement[];
  }> = [];

  for (const absFile of files) {
    const content = await readFile(absFile, "utf8");
    const ext = path.extname(absFile).toLowerCase();
    // Never mutate Tone token definition sheets (`tokens.css` / `tone.css`)
    if (ext === ".css" && /--tone-bg\s*:/.test(content) && /--tone-ink\s*:/.test(content)) {
      continue;
    }

    const res = applyToneCodemod(content, ext);
    if (!res.changed) continue;

    if (flags.write) {
      await atomicWriteFile(absFile, res.code);
    }

    const rel = (path.relative(baseDir, absFile) || path.basename(absFile)).replace(/\\/g, "/");
    let fileCount = 0;
    for (const rep of res.replacements) {
      fileCount += rep.count;
      const key = `${rep.from}\0${rep.to}`;
      const existing = totalMap.get(key);
      if (existing) existing.count += rep.count;
      else totalMap.set(key, { ...rep });
    }
    changedFiles.push({
      path: rel,
      replacementCount: fileCount,
      replacements: res.replacements,
    });
  }

  const allReplacements = [...totalMap.values()].sort(
    (a, b) => b.count - a.count || a.from.localeCompare(b.from)
  );
  const totalReplacements = allReplacements.reduce((sum, r) => sum + r.count, 0);

  const payload = {
    mode: flags.write ? "write" : "dry-run",
    filesScanned: files.length,
    filesChanged: changedFiles.length,
    totalReplacements,
    replacements: allReplacements,
    files: changedFiles,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const modeLabel = flags.write ? "WROTE" : "DRY-RUN";
  process.stdout.write(
    `[tone-ui fix] ${modeLabel} · ${files.length} file(s) scanned · ${changedFiles.length} file(s) ${flags.write ? "updated" : "would change"} · ${totalReplacements} replacement(s)\n`
  );
  for (const f of changedFiles) {
    process.stdout.write(`  - ${f.path} (${f.replacementCount} replacement(s))\n`);
  }
  if (allReplacements.length > 0) {
    process.stdout.write("\nReplacements:\n");
    for (const r of allReplacements) {
      process.stdout.write(`  ${r.from} -> ${r.to} (x${r.count})\n`);
    }
  }
  if (!flags.write && changedFiles.length > 0) {
    process.stdout.write("\nDry-run only. Re-run with `--write` to apply changes atomically.\n");
  }
  return 0;
}

async function cmdAudit(positional: string[], flags: CliFlags): Promise<number> {
  const targets = positional.length > 0 ? positional : ["."];
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    process.stdout.write(
      "No .tsx/.jsx/.ts/.vue/.svelte/.html/.css files matched for Tone UI compliance audit.\n"
    );
    return 0;
  }

  // Strict alignment / completion receipt mode (`--align` or `--receipt`)
  if (flags.align || flags.receipt) {
    const baseDir = await resolveProjectBaseDir(targets);
    const inputs = await loadAlignmentInputs(files, baseDir);
    const foundationContextFiles = await collectFoundationContextFiles(targets, new Set(files));
    const alignment = analyzeProjectAlignment(inputs, {
      declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
      foundationContextFiles,
    });
    const fingerprintSha256 = computeFilesSha256(inputs);
    const receipt = flags.receipt ? buildAlignmentReceipt(alignment, fingerprintSha256) : undefined;
    const findings = alignment.files.filter((f) => f.violations.length > 0 || f.zeroMigration);
    const passed = alignment.passed;

    const payload = {
      mode: "local-offline-align",
      buildHash: BUILD_HASH,
      rulesActive: TONE_AUDIT_RULES_CATALOG.length,
      filesChecked: alignment.scannedFiles,
      uiFiles: alignment.uiFiles,
      passed,
      alignmentScore: alignment.alignmentScore,
      toneComponentAdoptionPct: alignment.toneComponentAdoptionPct,
      foundation: alignment.foundation,
      zeroMigrationFiles: alignment.zeroMigrationFiles,
      mustCount: alignment.totalMust,
      shouldCount: alignment.totalShould,
      recommendedComponents: alignment.recommendedComponents,
      fingerprintSha256,
      findings,
      ...(receipt ? { receipt } : {}),
    };

    if (flags.json) {
      process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
      return passed ? 0 : 1;
    }

    process.stdout.write(
      `[tone-ui audit --align] ${passed ? "PASS" : "FAIL"} · Score: ${alignment.alignmentScore}/100 · Adoption: ${alignment.toneComponentAdoptionPct}% · ${alignment.scannedFiles} file(s) · MUST: ${alignment.totalMust} · SHOULD: ${alignment.totalShould} · Zero-Migration: ${alignment.zeroMigrationFiles.length} (offline · ${TONE_AUDIT_RULES_CATALOG.length} rules)\n`
    );

    if (alignment.foundation.missing.length > 0) {
      process.stdout.write(
        `\n  [FAIL] Project Foundation missing: ${alignment.foundation.missing.join(", ")}\n`
      );
    }

    if (alignment.zeroMigrationFiles.length > 0) {
      process.stdout.write(
        `\n  [FAIL] Zero-Migration UI files (${alignment.zeroMigrationFiles.length}):\n`
      );
      for (const zm of alignment.zeroMigrationFiles) {
        process.stdout.write(`    - ${zm}\n`);
      }
    }

    for (const fileResult of alignment.files.filter((f) => f.violations.length > 0)) {
      process.stdout.write(`\n  ${fileResult.path} (score: ${fileResult.score}/100)\n`);
      for (const v of fileResult.violations) {
        const loc = v.line !== undefined ? `:${v.line}` : "";
        const hitList =
          Array.isArray(v.matches) && v.matches.length > 0
            ? ` [hits: ${v.matches.join(", ")}]`
            : "";
        process.stdout.write(
          `    [${v.level}] ${v.ruleId}${loc} (${v.pattern})${hitList}: ${v.message}\n`
        );
        if (v.snippet) {
          process.stdout.write(`      > ${v.snippet}\n`);
        }
      }
    }

    if (receipt) {
      process.stdout.write(`\n${formatReceiptText(receipt)}\n`);
    }

    return passed ? 0 : 1;
  }

  const results = [];
  for (const absFile of files) {
    const content = await readFile(absFile, "utf8");
    const rel = path.relative(process.cwd(), absFile) || absFile;
    const isCss = rel.toLowerCase().endsWith(".css");
    const res = auditBrandComplianceRules({
      slug: "tone",
      filePath: rel.replace(/\\/g, "/"),
      css: isCss ? content : undefined,
      code: isCss ? undefined : content,
      declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
    });
    results.push({ path: rel, ...res });
  }

  const totalMust = results.reduce((sum, r) => sum + r.mustCount, 0);
  const totalShould = results.reduce((sum, r) => sum + r.shouldCount, 0);
  const cleanFiles = results.filter((r) => r.passed).length;
  const dirtyFiles = results.length - cleanFiles;
  const passed = totalMust === 0;
  const report = {
    mode: "local-offline",
    buildHash: BUILD_HASH,
    rulesActive: TONE_AUDIT_RULES_CATALOG.length,
    filesChecked: results.length,
    cleanFiles,
    dirtyFiles,
    passed,
    mustCount: totalMust,
    shouldCount: totalShould,
    findings: results.filter((r) => r.violations.length > 0),
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return passed ? 0 : 1;
  }

  process.stdout.write(
    `[tone-ui audit] ${passed ? "PASS" : "FAIL"} · ${results.length} file(s) · Clean: ${cleanFiles} · Remaining: ${dirtyFiles} · MUST: ${totalMust} · SHOULD: ${totalShould} (offline · ${TONE_AUDIT_RULES_CATALOG.length} rules)\n`
  );
  for (const fileResult of report.findings) {
    process.stdout.write(`\n  ${fileResult.path}\n`);
    for (const v of fileResult.violations) {
      const loc = v.line !== undefined ? `:${v.line}` : "";
      const hitList =
        Array.isArray(v.matches) && v.matches.length > 0 ? ` [hits: ${v.matches.join(", ")}]` : "";
      process.stdout.write(
        `    [${v.level}] ${v.ruleId}${loc} (${v.pattern})${hitList}: ${v.message}\n`
      );
      if (v.snippet) {
        process.stdout.write(`      > ${v.snippet}\n`);
      }
    }
  }
  if (!passed) {
    process.stdout.write(
      `\n  Fix every MUST violation across all ${dirtyFiles} remaining file(s) and re-run audit until PASS.\n`
    );
  }
  return passed ? 0 : 1;
}

function buildProjectGuardrailBlock(origin: string, scriptRef: string): string {
  const lastRuleId =
    TONE_AUDIT_RULES_CATALOG[TONE_AUDIT_RULES_CATALOG.length - 1]?.id ??
    `TONE-${String(TONE_AUDIT_RULES_CATALOG.length).padStart(3, "0")}`;
  return [
    "<!-- tone-ui:start -->",
    `## Tone UI Design System Guardrails (SSOT: ${origin})`,
    "",
    `When creating, styling, or refactoring ANY UI in this repository, you MUST obey Tone UI ${TONE_UI_DISPLAY_VERSION} completely:`,
    `1. **Progressive Disclosure First**: Start with \`node ${scriptRef} start\` (L0) or \`lite\` (Golden-15), then pull only the exact slim L2 cards you need via \`node ${scriptRef} api <slug...>\` / \`recipe [name]\` / \`guide align\`. Never dump full source docs into context.`,
    `2. **Zero Half-Migrations**: Enumerate every UI/style file via \`node ${scriptRef} scan src/ --write-plan\` and run \`node ${scriptRef} fix src/ --write\` before hand-tuning. Eliminate ALL Tailwind default colors/radii/shadows, hardcoded \`#hex\`/\`rgb()\`, hand-styled raw controls (\`TONE-019\`), nested bordered cards (\`TONE-020\`), hallucinated \`--tone-*\` names, and \`@radix-ui/*\` / \`asChild\`.`,
    '3. **Mandatory Copy Diet Pass (Zero AI-Slop Microcopy)**: Run a dedicated subtraction pass before finishing. Delete ALL redundant explanatory subtitles, card/settings helper sentences (*"Manage your ... here"*, *"在这里管理您的…"*), `01 ·` numbered prefixes, ALL-CAPS wide-tracked eyebrows (`uppercase tracking-wider/widest`), and `<p className="text-xs">`. Keep `12px` strictly for compact badges, `<kbd>`, and chart ticks.',
    "4. **4-Tier Ink, 3-Tier Weights & Overlay-Only Glass**: Use `400 / 500 / 600` weights only (never `font-bold/extrabold/black`), never stack `opacity-*` on `--tone-ink-muted/faint`, never use `transition-all`, and keep `ToneGlass` / `backdrop-blur` strictly on floating overlays (zero retired variants/skin hacks/pastel status boxes/status dots per `TONE-021`–`TONE-024`).",
    `5. **Hard Gate & Receipt Before Reporting Done**: Run \`node ${scriptRef} audit src/ --align --receipt\` (or \`pnpm run lint:tone\`) and fix EVERY \`MUST\` violation (\`TONE-001\`–\`${lastRuleId}\`) and zero-migration file until the receipt verdict is \`PASS\`.`,
    "<!-- tone-ui:end -->",
  ].join("\n");
}

function buildPreCommitHookBlock(scriptRef: string): string {
  return [
    "# tone-ui:pre-commit:start",
    'TONE_CLI="${TONE_UI_CLI:-}"',
    'if [ -z "$TONE_CLI" ]; then',
    `  if [ -f "${scriptRef.replace(/^~/, "$HOME")}" ]; then`,
    `    TONE_CLI="${scriptRef.replace(/^~/, "$HOME")}"`,
    '  elif [ -f "./scripts/tone.mjs" ]; then',
    '    TONE_CLI="./scripts/tone.mjs"',
    "  fi",
    "fi",
    'if [ -n "$TONE_CLI" ] && command -v node >/dev/null 2>&1; then',
    "  STAGED_UI=$(git diff --cached --name-only --diff-filter=ACM | grep -E '\\.(tsx|jsx|ts|vue|svelte|html|css)$' || true)",
    '  if [ -n "$STAGED_UI" ]; then',
    '    if [ -d "src" ]; then',
    '      node "$TONE_CLI" audit src --align',
    "    else",
    '      node "$TONE_CLI" audit . --align',
    "    fi",
    "  fi",
    "fi",
    "# tone-ui:pre-commit:end",
  ].join("\n");
}

async function installGitPreCommitHook(
  projectRoot: string,
  scriptRef: string
): Promise<{ file: string; status: string }> {
  const gitDir = path.join(projectRoot, ".git");
  const hookPath = path.join(gitDir, "hooks", "pre-commit");
  const displayPath = path.relative(process.cwd(), hookPath) || ".git/hooks/pre-commit";

  try {
    const gitStat = await stat(gitDir);
    if (!gitStat.isDirectory()) {
      return { file: displayPath, status: "skipped (.git is not a directory)" };
    }
  } catch {
    return { file: displayPath, status: "skipped (.git directory not found)" };
  }

  const block = buildPreCommitHookBlock(scriptRef);
  const existing = await readTextIfExists(hookPath);

  if (existing === null) {
    await atomicWriteFile(hookPath, `#!/bin/sh\nset -e\n\n${block}\n`);
    await chmod(hookPath, 0o755);
    return { file: displayPath, status: "created" };
  }

  if (existing.includes("# tone-ui:pre-commit:start")) {
    return { file: displayPath, status: "kept existing tone-ui pre-commit hook" };
  }

  const sep = existing.endsWith("\n\n") ? "" : existing.endsWith("\n") ? "\n" : "\n\n";
  await atomicWriteFile(hookPath, `${existing}${sep}${block}\n`);
  await chmod(hookPath, 0o755);
  return { file: displayPath, status: "appended" };
}

async function upsertManagedBlock(
  filePath: string,
  block: string,
  preamble = ""
): Promise<"created" | "updated" | "unchanged" | "appended"> {
  const existing = await readTextIfExists(filePath);
  const blockRe = /<!-- tone-ui:start -->[\s\S]*?<!-- tone-ui:end -->/;
  if (existing === null) {
    const content = preamble ? `${preamble}\n\n${block}\n` : `${block}\n`;
    await atomicWriteFile(filePath, content);
    return "created";
  }
  if (blockRe.test(existing)) {
    const next = existing.replace(blockRe, block);
    if (next === existing) return "unchanged";
    await atomicWriteFile(filePath, next);
    return "updated";
  }
  const sep = existing.endsWith("\n\n") ? "" : existing.endsWith("\n") ? "\n" : "\n\n";
  await atomicWriteFile(filePath, `${existing}${sep}${block}\n`);
  return "appended";
}

async function cmdInit(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const projectRoot = path.resolve(process.cwd(), positional[0] || ".");
  const target = (flags.target || "agents").trim().toLowerCase();
  const allowedTargets = new Set(["agents", "cursor", "claude", "all"]);
  if (!allowedTargets.has(target)) {
    throw new Error(`Unsupported --target "${target}". Valid: agents, cursor, claude, all`);
  }

  const scriptRef = "~/.agents/skills/tone-ui/scripts/tone.mjs";
  const block = buildProjectGuardrailBlock(origin, scriptRef);
  const actions: Array<{ file: string; status: string }> = [];

  if (target === "agents" || target === "all") {
    const dest = path.join(projectRoot, "AGENTS.md");
    const status = await upsertManagedBlock(dest, block);
    actions.push({ file: path.relative(process.cwd(), dest) || "AGENTS.md", status });
  }

  if (target === "cursor" || target === "all") {
    const dest = path.join(projectRoot, ".cursor", "rules", "tone-ui.mdc");
    const frontmatter = [
      "---",
      `description: "Enforce Tone UI ${TONE_UI_DISPLAY_VERSION} semantic tokens, zero AI-slop microcopy, and RFC 2119 compliance audit"`,
      'globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html", "**/*.css"]',
      "alwaysApply: true",
      "---",
    ].join("\n");
    const status = await upsertManagedBlock(dest, block, frontmatter);
    actions.push({
      file: path.relative(process.cwd(), dest) || ".cursor/rules/tone-ui.mdc",
      status,
    });
  }

  if (target === "claude" || target === "all") {
    const dest = path.join(projectRoot, ".claude", "rules", "tone-ui.md");
    const status = await upsertManagedBlock(dest, block);
    actions.push({
      file: path.relative(process.cwd(), dest) || ".claude/rules/tone-ui.md",
      status,
    });
  }

  if (flags.script || flags.gate) {
    const pkgPath = path.join(projectRoot, "package.json");
    const pkgRaw = await readTextIfExists(pkgPath);
    if (pkgRaw) {
      const pkg = JSON.parse(pkgRaw) as { scripts?: Record<string, string> };
      pkg.scripts = pkg.scripts && typeof pkg.scripts === "object" ? pkg.scripts : {};
      const desiredLint = flags.gate
        ? `node ${scriptRef} audit src --align`
        : `node ${scriptRef} audit src`;
      let pkgChanged = false;
      const pkgChanges: string[] = [];

      if (!pkg.scripts["lint:tone"]) {
        pkg.scripts["lint:tone"] = desiredLint;
        pkgChanged = true;
        pkgChanges.push("added scripts.lint:tone");
      } else if (flags.gate && !pkg.scripts["lint:tone"].includes("--align")) {
        pkg.scripts["lint:tone"] = `${pkg.scripts["lint:tone"]} --align`;
        pkgChanged = true;
        pkgChanges.push("upgraded scripts.lint:tone to --align");
      } else {
        pkgChanges.push("kept existing scripts.lint:tone");
      }

      if (flags.gate) {
        const prebuild = pkg.scripts["prebuild"];
        if (!prebuild) {
          pkg.scripts["prebuild"] = "npm run lint:tone";
          pkgChanged = true;
          pkgChanges.push("added scripts.prebuild");
        } else if (prebuild.includes("lint:tone")) {
          pkgChanges.push("kept existing scripts.prebuild");
        } else {
          pkg.scripts["prebuild"] = `${prebuild} && npm run lint:tone`;
          pkgChanged = true;
          pkgChanges.push("chained lint:tone into scripts.prebuild");
        }
      }

      if (pkgChanged) {
        await atomicWriteFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
      }
      actions.push({
        file: path.relative(process.cwd(), pkgPath) || "package.json",
        status: pkgChanges.join("; "),
      });
    }
  }

  if (flags.gitHook) {
    const hookResult = await installGitPreCommitHook(projectRoot, scriptRef);
    actions.push(hookResult);
  }

  if (flags.json) {
    process.stdout.write(`${JSON.stringify({ projectRoot, target, actions }, null, 2)}\n`);
    return 0;
  }

  process.stdout.write(`[tone-ui init] Locked Tone UI guardrails into ${projectRoot}\n`);
  for (const act of actions) {
    process.stdout.write(`  - ${act.file} (${act.status})\n`);
  }
  return 0;
}

interface PlaywrightPageLike {
  goto(url: string, opts?: { waitUntil?: string; timeout?: number }): Promise<unknown>;
  evaluate<T, A = void>(fn: (arg: A) => T | Promise<T>, arg?: A): Promise<T>;
  screenshot(opts: { path: string; fullPage?: boolean }): Promise<unknown>;
}

interface PlaywrightContextLike {
  newPage(): Promise<PlaywrightPageLike>;
  close(): Promise<void>;
}

interface PlaywrightBrowserLike {
  newContext(opts: {
    viewport: { width: number; height: number };
    colorScheme: "light" | "dark";
  }): Promise<PlaywrightContextLike>;
  close(): Promise<void>;
}

interface PlaywrightModuleLike {
  chromium: {
    launch(opts?: { headless?: boolean }): Promise<PlaywrightBrowserLike>;
  };
}

async function tryLoadPlaywright(): Promise<PlaywrightModuleLike | null> {
  if (process.env.TONE_CLI_DISABLE_PLAYWRIGHT === "1") {
    return null;
  }
  const candidates = ["playwright", "playwright-core", "@playwright/test"];
  const cwdPkg = path.join(process.cwd(), "package.json");

  for (const pkgName of candidates) {
    try {
      const req = createRequire(cwdPkg);
      const resolved = req.resolve(pkgName);
      const fileUrl: string = pathToFileURL(resolved).href;
      const mod = (await import(fileUrl)) as Record<string, unknown>;
      const pw = (mod.default as Record<string, unknown> | undefined) ?? mod;
      if (
        pw &&
        typeof (pw as { chromium?: { launch?: unknown } }).chromium?.launch === "function"
      ) {
        return pw as unknown as PlaywrightModuleLike;
      }
    } catch {
      // Try default ESM resolution below
    }
    try {
      const runtimeSpec: string = pkgName;
      const mod = (await import(runtimeSpec)) as Record<string, unknown>;
      const pw = (mod.default as Record<string, unknown> | undefined) ?? mod;
      if (
        pw &&
        typeof (pw as { chromium?: { launch?: unknown } }).chromium?.launch === "function"
      ) {
        return pw as unknown as PlaywrightModuleLike;
      }
    } catch {
      // Optional dependency not installed
    }
  }
  return null;
}

interface VerifyViewportCheck {
  name: string;
  mode: "light" | "dark";
  viewport: { width: number; height: number };
  screenshot: string;
  passed: boolean;
  toneBg: string;
  toneBgSurface: string;
  toneBgElevated: string;
  toneInk: string;
  fontFamily: string;
  hasSerifFallback: boolean;
  contrastRatio: number | null;
  contrastPassed: boolean;
  darkElevationPassed: boolean;
  horizontalOverflowPx: number;
  overflowPassed: boolean;
  issues: string[];
}

async function cmdVerify(positional: string[], flags: CliFlags): Promise<number> {
  const rawUrl = positional[0]?.trim();
  if (!rawUrl) {
    throw new Error("Usage: tone.mjs verify <url> [--out .tone/verify] [--json]");
  }
  const parsedUrl = new URL(rawUrl);
  if (parsedUrl.protocol !== "http:" && parsedUrl.protocol !== "https:") {
    throw new Error(`Unsupported URL protocol "${parsedUrl.protocol}". Use http:// or https://.`);
  }

  const origin = normalizeOrigin(flags.origin);
  const inspectorUrl = `${origin}/packs/tone/tone-inspector.js`;
  const consoleSnippet = `(() => { const s = document.createElement("script"); s.src = "${inspectorUrl}"; document.head.appendChild(s); })();`;

  const playwright = await tryLoadPlaywright();
  if (!playwright) {
    const fallbackPayload = {
      status: "playwright-unavailable",
      url: parsedUrl.href,
      inspectorUrl,
      consoleSnippet,
      message:
        "Local Playwright is not installed. Run the 1-line Tone UI browser inspector in DevTools Console on the target page (zero Node/Playwright required).",
    };
    if (flags.json) {
      process.stdout.write(`${JSON.stringify(fallbackPayload, null, 2)}\n`);
      return 0;
    }
    process.stdout.write(
      [
        "[tone-ui verify] Local Playwright not found — falling back to zero-dependency Browser Inspector.",
        `  Target URL: ${parsedUrl.href}`,
        "  Paste this 1-line snippet in your browser DevTools Console:",
        "",
        `  ${consoleSnippet}`,
        "",
      ].join("\n")
    );
    return 0;
  }

  const outDir = path.resolve(process.cwd(), flags.out || ".tone/verify");
  await mkdir(outDir, { recursive: true });

  const matrix: Array<{
    name: string;
    mode: "light" | "dark";
    viewport: { width: number; height: number };
  }> = [
    { name: "light-desktop", mode: "light", viewport: { width: 1440, height: 900 } },
    { name: "light-mobile", mode: "light", viewport: { width: 390, height: 844 } },
    { name: "dark-desktop", mode: "dark", viewport: { width: 1440, height: 900 } },
    { name: "dark-mobile", mode: "dark", viewport: { width: 390, height: 844 } },
  ];

  const browser = await playwright.chromium.launch({ headless: true });
  const checks: VerifyViewportCheck[] = [];

  try {
    for (const item of matrix) {
      const context = await browser.newContext({
        viewport: item.viewport,
        colorScheme: item.mode,
      });
      try {
        const page = await context.newPage();
        try {
          await page.goto(parsedUrl.href, { waitUntil: "networkidle", timeout: 25_000 });
        } catch {
          await page.goto(parsedUrl.href, { waitUntil: "load", timeout: 25_000 });
        }

        const metrics = await page.evaluate(async (modeArg: "light" | "dark") => {
          const root = document.documentElement;
          const isDark = modeArg === "dark";
          root.classList.toggle("dark", isDark);
          root.setAttribute("data-tone-mode", modeArg);

          if (document.fonts && document.fonts.ready) {
            try {
              await document.fonts.ready;
            } catch {
              // Ignore font readiness timeout
            }
          }

          // Allow style recalculation after theme switch
          await new Promise<void>((r) =>
            requestAnimationFrame(() => requestAnimationFrame(() => r()))
          );

          const rootStyle = getComputedStyle(root);
          const bodyStyle = getComputedStyle(document.body);
          const toneBg = rootStyle.getPropertyValue("--tone-bg").trim();
          const toneBgSurface = rootStyle.getPropertyValue("--tone-bg-surface").trim();
          const toneBgElevated = rootStyle.getPropertyValue("--tone-bg-elevated").trim();
          const toneInk = rootStyle.getPropertyValue("--tone-ink").trim();
          const fontFamily = bodyStyle.fontFamily || rootStyle.fontFamily || "";

          const probe = document.createElement("span");
          probe.style.display = "none";
          document.body.appendChild(probe);
          const colorInputs = [
            toneBg || bodyStyle.backgroundColor,
            toneInk || bodyStyle.color,
            toneBgSurface,
            toneBgElevated,
          ];
          const luminances: Array<number | null> = [];
          for (const cssColor of colorInputs) {
            if (!cssColor) {
              luminances.push(null);
              continue;
            }
            probe.style.color = "";
            probe.style.color = cssColor;
            const computed = getComputedStyle(probe).color;
            const m = /rgba?\(\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)\s*,\s*(\d+(?:\.\d+)?)/.exec(
              computed
            );
            if (!m) {
              luminances.push(null);
              continue;
            }
            const channels = [Number(m[1]), Number(m[2]), Number(m[3])].map((v) => {
              const s = v / 255;
              return s <= 0.03928 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
            });
            luminances.push(0.2126 * channels[0]! + 0.7152 * channels[1]! + 0.0722 * channels[2]!);
          }
          probe.remove();

          const [bgLum, inkLum, surfLum, elevLum] = luminances;

          let contrastRatio: number | null = null;
          if (bgLum !== null && bgLum !== undefined && inkLum !== null && inkLum !== undefined) {
            const lighter = Math.max(bgLum, inkLum);
            const darker = Math.min(bgLum, inkLum);
            contrastRatio = Math.round(((lighter + 0.05) / (darker + 0.05)) * 100) / 100;
          }

          let darkElevationPassed = true;
          if (
            isDark &&
            bgLum !== null &&
            bgLum !== undefined &&
            surfLum !== null &&
            surfLum !== undefined
          ) {
            const effectiveElevLum = elevLum !== null && elevLum !== undefined ? elevLum : surfLum;
            // Dark cards must never drop darker than canvas, and elevated must stay >= surface
            darkElevationPassed = surfLum + 1e-4 >= bgLum && effectiveElevLum + 1e-4 >= surfLum;
          }

          const hasSerifFallback =
            /\b(?:times new roman|times|georgia|simsun|songti|serif)\b/i.test(
              fontFamily.split(",")[0] ?? ""
            );
          const horizontalOverflowPx = Math.max(
            0,
            Math.round(document.documentElement.scrollWidth - window.innerWidth)
          );

          return {
            toneBg,
            toneBgSurface,
            toneBgElevated,
            toneInk,
            fontFamily,
            hasSerifFallback,
            contrastRatio,
            darkElevationPassed,
            horizontalOverflowPx,
          };
        }, item.mode);

        const screenshotPath = path.join(outDir, `${item.name}.png`);
        await page.screenshot({ path: screenshotPath, fullPage: true });

        const issues: string[] = [];
        if (!metrics.toneBg || !metrics.toneInk) {
          issues.push("Missing computed --tone-bg or --tone-ink CSS custom properties");
        }
        if (metrics.hasSerifFallback) {
          issues.push(`Primary font stack fell back to serif (${metrics.fontFamily})`);
        }
        const contrastPassed = metrics.contrastRatio !== null && metrics.contrastRatio >= 4.5;
        if (!contrastPassed) {
          issues.push(
            `WCAG AA contrast failure between --tone-ink and --tone-bg (ratio=${metrics.contrastRatio ?? "unknown"})`
          );
        }
        if (item.mode === "dark" && !metrics.darkElevationPassed) {
          issues.push(
            "Dark elevation ladder is not monotonic (--tone-bg <= --tone-bg-surface <= --tone-bg-elevated)"
          );
        }
        const overflowPassed = metrics.horizontalOverflowPx <= 1;
        if (!overflowPassed) {
          issues.push(`Horizontal overflow detected (+${metrics.horizontalOverflowPx}px)`);
        }

        checks.push({
          name: item.name,
          mode: item.mode,
          viewport: item.viewport,
          screenshot: path.relative(process.cwd(), screenshotPath) || screenshotPath,
          passed: issues.length === 0,
          toneBg: metrics.toneBg,
          toneBgSurface: metrics.toneBgSurface,
          toneBgElevated: metrics.toneBgElevated,
          toneInk: metrics.toneInk,
          fontFamily: metrics.fontFamily,
          hasSerifFallback: metrics.hasSerifFallback,
          contrastRatio: metrics.contrastRatio,
          contrastPassed,
          darkElevationPassed: metrics.darkElevationPassed,
          horizontalOverflowPx: metrics.horizontalOverflowPx,
          overflowPassed,
          issues,
        });
      } finally {
        await context.close();
      }
    }
  } finally {
    await browser.close();
  }

  const passed = checks.every((c) => c.passed);
  const report = {
    status: "verified",
    url: parsedUrl.href,
    outDir: path.relative(process.cwd(), outDir) || outDir,
    passed,
    checks,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return passed ? 0 : 1;
  }

  process.stdout.write(
    `[tone-ui verify] ${passed ? "PASS" : "FAIL"} · ${parsedUrl.href} · Screenshots -> ${report.outDir}\n`
  );
  for (const c of checks) {
    process.stdout.write(
      `  [${c.passed ? "PASS" : "FAIL"}] ${c.name} (${c.viewport.width}x${c.viewport.height}) · contrast=${c.contrastRatio ?? "?"}:1 · overflow=${c.horizontalOverflowPx}px · ${c.screenshot}\n`
    );
    for (const issue of c.issues) {
      process.stdout.write(`    - ${issue}\n`);
    }
  }
  return passed ? 0 : 1;
}

async function cmdStatus(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  let remoteHash: string | null = null;
  let updateAvailable: boolean | null = null;

  if (flags.check) {
    try {
      const res = await fetch(`${origin}/.well-known/skills/index.json`, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (res.ok) {
        const index = (await res.json()) as { contentHash?: string };
        remoteHash = index.contentHash || null;
        updateAvailable = Boolean(
          remoteHash && state.contentHash && remoteHash !== state.contentHash
        );
      }
    } catch {
      remoteHash = null;
    }
  }

  const info = {
    skillDir: SKILL_DIR,
    cacheDir,
    origin: state.origin || origin,
    buildHash: BUILD_HASH,
    rulesActive: TONE_AUDIT_RULES_CATALOG.length,
    declaredToneVars: DECLARED_TONE_VARS.size,
    contentHash: state.contentHash,
    remoteHash,
    updateAvailable,
    lastSyncAt: state.lastSyncAt,
    cachedKeys: Object.keys(state.entries || {}).length,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(info, null, 2)}\n`);
    return 0;
  }

  process.stdout.write(
    [
      `Skill dir:      ${info.skillDir}`,
      `Cache dir:      ${info.cacheDir}`,
      `SSOT origin:    ${info.origin}`,
      `CLI build hash: ${info.buildHash} (${info.rulesActive} offline rules · ${info.declaredToneVars} tone vars)`,
      `Synced hash:    ${info.contentHash || "(not synced yet)"}`,
      ...(remoteHash
        ? [`Remote hash:    ${remoteHash} (${updateAvailable ? "update available" : "up to date"})`]
        : []),
      `Last sync:      ${info.lastSyncAt || "(never)"}`,
      `Cached items:   ${info.cachedKeys}`,
    ].join("\n") + "\n"
  );
  return 0;
}

function printHelp(): void {
  process.stdout.write(
    [
      `Tone UI Pure-Static Live-Sync Skill CLI (SSOT: ${DEFAULT_ORIGIN}, hash: ${BUILD_HASH})`,
      "",
      "Progressive Disclosure (ETag-cached):",
      "  node tone.mjs start [--raw] [--json]",
      "  node tone.mjs lite [--raw] [--json]",
      "  node tone.mjs api <slug-or-export...> [--raw] [--json]",
      "  node tone.mjs recipe [name...] [--raw] [--json]",
      "  node tone.mjs guide <align|critic> [--raw] [--json]",
      "",
      "Anti-Laziness Alignment & Verification:",
      "  node tone.mjs scan [dir] [--write-plan] [--out <file>] [--json]",
      "  node tone.mjs fix [dir] [--write] [--json]",
      "  node tone.mjs audit <file-or-dir...> [--align] [--receipt] [--json]",
      "  node tone.mjs init [dir] [--target agents|cursor|claude|all] [--script] [--gate] [--git-hook] [--json]",
      "  node tone.mjs verify <url> [--out .tone/verify] [--json]",
      "",
      "Registry, Tokens & Sync:",
      "  node tone.mjs sync [--quiet] [--no-self-update] [--json]",
      "  node tone.mjs search [query] [--layer L0|L1|L2|L3|L4] [--limit 20] [--json]",
      "  node tone.mjs doc <name...> [--raw]",
      "  node tone.mjs add <name...> [--accent terracotta] [--canvas sand] [--pm pnpm|npm|bun]",
      "  node tone.mjs tokens [css|tone-css|tailwind-v4|shadcn|dtcg|figma|swiftui|compose|miniprogram] [--out <file>]",
      "  node tone.mjs theme [--accent obsidian|#d95d39] [--canvas sand|neutral|slate|paper] [--font misans|harmony|oppo|system] [--out <file>] [--json]",
      "  node tone.mjs status [--check] [--json]",
      "",
    ].join("\n")
  );
}

async function main(): Promise<number> {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === "-h" || command === "--help" || command === "help") {
    printHelp();
    return 0;
  }
  const { positional, flags } = parseFlags(rest);
  if (command === "start") return await cmdStart(flags);
  if (command === "lite") return await cmdLite(flags);
  if (command === "api") return await cmdApi(positional, flags);
  if (command === "recipe") return await cmdRecipe(positional, flags);
  if (command === "guide") return await cmdGuide(positional, flags);
  if (command === "scan") return await cmdScan(positional, flags);
  if (command === "fix") return await cmdFix(positional, flags);
  if (command === "verify") return await cmdVerify(positional, flags);
  if (command === "sync") return await cmdSync(flags);
  if (command === "search") return await cmdSearch(positional, flags);
  if (command === "doc") return await cmdDoc(positional, flags);
  if (command === "add") return await cmdAdd(positional, flags);
  if (command === "tokens") return await cmdTokens(positional, flags);
  if (command === "theme") return await cmdTheme(flags);
  if (command === "audit") return await cmdAudit(positional, flags);
  if (command === "init") return await cmdInit(positional, flags);
  if (command === "status") return await cmdStatus(flags);
  throw new Error(`Unknown command "${command}". Run with --help for usage.`);
}

main()
  .then((code) => {
    process.exitCode = code;
  })
  .catch((error) => {
    process.stderr.write(
      `[tone-ui] Error: ${error instanceof Error ? error.message : String(error)}\n`
    );
    process.exitCode = 1;
  });
