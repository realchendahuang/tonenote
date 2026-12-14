/* ==========================================================================
 * Tone UI · Pure-Static Live-Sync Agent Skill CLI (`tone.mjs`)
 *
 * Compiled via esbuild at build time into a single zero-dependency Node ESM
 * file shipped statically at `/.well-known/skills/tone-ui/scripts/tone.mjs`.
 *
 * Embeds the exact `@tonenote/core` RFC 2119 compliance engine (TONE-001..017),
 * declared `--tone-*` token allowlist from `tokens.css`, and OKLCH theme
 * derivation (`deriveToneOklchTheme`) — 100% offline, zero remote audit API.
 * ========================================================================== */

import { mkdir, readdir, readFile, rename, stat, writeFile } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import {
  auditBrandComplianceRules,
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_AUDIT_RULES_CATALOG,
  type ToneCanvasId,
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
  const headers: Record<string, string> = { "User-Agent": "tone-ui-skill/12.0" };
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
  const skillCacheFile = path.join(cacheDir, "SKILL.md");
  const llmsCacheFile = path.join(cacheDir, "llms.txt");
  const manifestCacheFile = path.join(cacheDir, "manifest.json");

  const [skillRes, llmsRes, manifestRes] = await Promise.all([
    fetchWithEtag({
      url: `${origin}/packs/tone/SKILL.md`,
      cacheFile: skillCacheFile,
      state,
      key: "pack-skill",
    }),
    fetchWithEtag({
      url: `${origin}/r/tone/llms.txt`,
      cacheFile: llmsCacheFile,
      state,
      key: "llms-txt",
    }),
    fetchWithEtag({
      url: `${origin}/r/tone/manifest.json`,
      cacheFile: manifestCacheFile,
      state,
      key: "manifest-json",
    }),
  ]);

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
    const parsed = JSON.parse(manifestRes.text) as {
      items?: Record<string, unknown>;
      components?: unknown[];
      version?: string;
      contentHash?: string;
    };
    manifestSummary = {
      items: parsed.items ? Object.keys(parsed.items).length : 0,
      components: Array.isArray(parsed.components) ? parsed.components.length : 0,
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
    process.stdout.write(`${JSON.stringify(summary, null, 2)}\n`);
    return 0;
  }

  const badge = summary.offline
    ? "OFFLINE-CACHE"
    : summary.statuses.skill === "updated" ||
        summary.statuses.manifest === "updated" ||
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
    process.stdout.write(`\n${skillRes.text.trimEnd()}\n`);
  }
  return 0;
}

interface ManifestDoc {
  items?: Record<string, { title?: string; description?: string; layer?: string; docUrl?: string }>;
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

async function loadManifest(
  origin: string,
  cacheDir: string,
  state: CacheState
): Promise<ManifestDoc> {
  const res = await fetchWithEtag({
    url: `${origin}/r/tone/manifest.json`,
    cacheFile: path.join(cacheDir, "manifest.json"),
    state,
    key: "manifest-json",
  });
  await saveState(cacheDir, state);
  return JSON.parse(res.text) as ManifestDoc;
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

async function cmdAudit(positional: string[], flags: CliFlags): Promise<number> {
  const targets = positional.length > 0 ? positional : ["."];
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    process.stdout.write(
      "No .tsx/.jsx/.ts/.vue/.svelte/.html/.css files matched for Tone UI compliance audit.\n"
    );
    return 0;
  }

  const results = [];
  for (const absFile of files) {
    const content = await readFile(absFile, "utf8");
    const rel = path.relative(process.cwd(), absFile) || absFile;
    const isCss = rel.toLowerCase().endsWith(".css");
    const res = auditBrandComplianceRules({
      slug: "tone",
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
  return [
    "<!-- tone-ui:start -->",
    `## Tone UI Design System Guardrails (SSOT: ${origin})`,
    "",
    "When creating, styling, or refactoring ANY UI in this repository, you MUST obey Tone UI v12.0 completely:",
    `1. **Sync & Inspect First**: Fetch live rules via \`node ${scriptRef} sync\` (or \`${origin}/packs/tone/SKILL.md\`) and inspect real component docs at \`${origin}/r/tone/docs/<slug>.md\` before writing code.`,
    "2. **Zero Half-Migrations**: Enumerate every UI/style file in scope before editing. Eliminate ALL Tailwind default colors (`bg-white`, `bg-gray-*`, `text-slate-*`, `border-zinc-*`, `text-blue-*`), hardcoded `#hex`/`rgb()`, hallucinated `--tone-*` names, and `@radix-ui/*` / `asChild`.",
    '3. **Mandatory Copy Diet Pass (Zero AI-Slop Microcopy)**: Run a dedicated subtraction pass before finishing. Delete ALL redundant explanatory subtitles, card/settings helper sentences (*"Manage your ... here"*, *"在这里管理您的…"*), `01 ·` numbered prefixes, ALL-CAPS wide-tracked eyebrows (`uppercase tracking-wider/widest`), and `<p className="text-xs">`. Keep `12px` strictly for compact badges, `<kbd>`, and chart ticks.',
    "4. **4-Tier Ink, 3-Tier Weights & Overlay-Only Glass**: Use `400 / 500 / 600` weights only (never `font-bold/extrabold/black`), never stack `opacity-*` on `--tone-ink-muted/faint`, never use `transition-all`, and keep `ToneGlass` / `backdrop-blur` strictly on floating overlays.",
    `5. **Hard Gate Before Reporting Done**: Run \`node ${scriptRef} audit src/\` (or \`pnpm run lint:tone\`) and fix EVERY \`MUST\` violation (\`TONE-001\`–\`TONE-017\`) until it exits \`0\` (\`PASS\`).`,
    "<!-- tone-ui:end -->",
  ].join("\n");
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
      'description: "Enforce Tone UI v12.0 semantic tokens, zero AI-slop microcopy, and RFC 2119 compliance audit"',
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

  if (flags.script) {
    const pkgPath = path.join(projectRoot, "package.json");
    const pkgRaw = await readTextIfExists(pkgPath);
    if (pkgRaw) {
      const pkg = JSON.parse(pkgRaw) as { scripts?: Record<string, string> };
      pkg.scripts = pkg.scripts && typeof pkg.scripts === "object" ? pkg.scripts : {};
      const desired = `node ${scriptRef} audit src`;
      if (!pkg.scripts["lint:tone"]) {
        pkg.scripts["lint:tone"] = desired;
        await atomicWriteFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
        actions.push({
          file: path.relative(process.cwd(), pkgPath) || "package.json",
          status: "added scripts.lint:tone",
        });
      } else {
        actions.push({
          file: path.relative(process.cwd(), pkgPath) || "package.json",
          status: "kept existing scripts.lint:tone",
        });
      }
    }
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
      "Usage:",
      "  node tone.mjs sync [--quiet] [--no-self-update] [--json]",
      "  node tone.mjs search [query] [--layer L0|L1|L2|L3|L4] [--limit 20] [--json]",
      "  node tone.mjs doc <name...> [--raw]",
      "  node tone.mjs add <name...> [--accent terracotta] [--canvas sand] [--pm pnpm|npm|bun]",
      "  node tone.mjs tokens [css|tone-css|tailwind-v4|shadcn|dtcg|figma|swiftui|compose|miniprogram] [--out <file>]",
      "  node tone.mjs theme [--accent obsidian|#d95d39] [--canvas sand|neutral|slate|paper] [--font misans|harmony|oppo|system] [--out <file>] [--json]",
      "  node tone.mjs audit <file-or-dir...> [--json]",
      "  node tone.mjs init [dir] [--target agents|cursor|claude|all] [--script] [--json]",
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
