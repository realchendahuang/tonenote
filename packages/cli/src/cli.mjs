import {
  access,
  chmod,
  lstat,
  mkdir,
  readdir,
  readFile,
  rename,
  rm,
  stat,
  symlink,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const DEFAULT_ORIGIN = "https://tonenote.chendahuang.com";
export const DEFAULT_FETCH_TIMEOUT_MS = 15_000;

/**
 * @typedef {import("./cli.d.mts").PullFormat} PullFormat
 * @typedef {import("./cli.d.mts").AgentTarget} AgentTarget
 * @typedef {import("./cli.d.mts").ToneNoteLockfile} ToneNoteLockfile
 * @typedef {import("./cli.d.mts").CliRuntime & { timeoutMs?: number }} CliRuntime
 * @typedef {import("./cli.d.mts").ParsedCliOptions & { timeoutMs?: number }} ParsedCliOptions
 * @typedef {import("./cli.d.mts").UpsertMarkerBlockOptions} UpsertMarkerBlockOptions
 */

/**
 * @typedef {{ mode: "all" | "none" | "csv"; requested: string[]; normalized: string }} ScenesSpec
 * @typedef {{ name: string; url: string; content: string; bytes: number; etag: string | null }} FetchedPackFile
 * @typedef {{ name: string; path: string; url: string; bytes: number }} WrittenPackFile
 * @typedef {{ id?: string; file?: string; title?: { en?: string; zh?: string } }} ManifestScene
 * @typedef {{
 *   slug?: string;
 *   name?: { en?: string; zh?: string };
 *   tagline?: { en?: string; zh?: string };
 *   kind?: string;
 *   category?: string;
 *   cluster?: string;
 *   defaultMode?: string;
 *   supportsModes?: string[];
 *   swatches?: Array<{ label: string; hex: string }>;
 *   signatureTraits?: { en?: string[]; zh?: string[] };
 *   scenes?: ManifestScene[];
 * }} PackManifest
 * @typedef {{
 *   name: string;
 *   type?: string;
 *   title?: string;
 *   description?: string;
 *   dependencies?: string[];
 *   registryDependencies?: string[];
 *   meta?: { layer?: string };
 * }} RegistryIndexItem
 */

export const VALID_KINDS = new Set(["brand", "theme", "all"]);
export const VALID_MODES = new Set(["light", "dark", "all"]);
export const VALID_CLUSTERS = new Set([
  "retro-computing",
  "gaming-scifi",
  "print-editorial",
  "tactile-optical",
  "art-pop",
  "calm-organic",
  "all",
]);
export const VALID_FORMATS = new Set([
  "all",
  "core",
  "css",
  "vanilla",
  "tailwind",
  "shadcn",
  "dtcg",
  "figma",
  "swiftui",
  "compose",
  "wxss",
  "native",
]);
export const VALID_FRAMEWORKS = new Set(["auto", "react", "vue", "svelte", "vanilla", "html"]);
export const VALID_AGENTS = new Set(["cursor", "claude", "antigravity", "windsurf", "all"]);

export const ALL_AGENT_TARGETS = ["cursor", "claude", "antigravity", "windsurf"];
export const DEFAULT_AGENT_FALLBACK = ["cursor", "claude"];

export const LOCKFILE_NAME = ".tonenote-lock.json";
export const LOCKFILE_SCHEMA_VERSION = 1;
export const MARKER_BEGIN = "<!-- tonenote:begin -->";
export const MARKER_END = "<!-- tonenote:end -->";

/** @type {Record<PullFormat, readonly string[]>} */
export const FORMAT_FILES = {
  all: [
    "SKILL.md",
    "DESIGN.md",
    "tokens.css",
    "tailwind-v4.css",
    "shadcn-theme.css",
    "tokens.json",
    "figma-variables.json",
    "pack.json",
    "primitives.tsx",
  ],
  core: ["SKILL.md", "DESIGN.md", "tokens.css", "pack.json"],
  css: ["tone.css"],
  vanilla: ["tone.css", "tone-vanilla.js"],
  tailwind: ["tailwind-v4.css"],
  shadcn: ["shadcn-theme.css"],
  dtcg: ["tokens.json"],
  figma: ["figma-variables.json"],
  swiftui: ["native/Tokens.swift"],
  compose: ["native/Theme.kt"],
  wxss: ["native/tokens.wxss"],
  native: ["native/Tokens.swift", "native/Theme.kt", "native/tokens.wxss"],
};

export const OPTIONAL_ALL_FILES = ["extensions.tsx"];

/** @type {Record<string, { packPath: string; toneFallbackPath: string }>} */
const NATIVE_FILE_SPECS = {
  "native/Tokens.swift": {
    packPath: "native/Tokens.swift",
    toneFallbackPath: "/r/tone/native/ToneTokens.swift",
  },
  "native/Theme.kt": {
    packPath: "native/Theme.kt",
    toneFallbackPath: "/r/tone/native/ToneTheme.kt",
  },
  "native/tokens.wxss": {
    packPath: "native/tokens.wxss",
    toneFallbackPath: "/r/tone/native/tone.wxss",
  },
};

const PACKAGE_JSON_PATH = fileURLToPath(new URL("../package.json", import.meta.url));
/** @type {string | null} */
let cachedVersion = null;

/**
 * @param {string | undefined} overrideVersion
 * @returns {Promise<string>}
 */
async function resolvePackageVersion(overrideVersion) {
  if (overrideVersion) return overrideVersion;
  if (cachedVersion) return cachedVersion;
  try {
    const raw = await readFile(PACKAGE_JSON_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.version === "string" && parsed.version.trim()) {
      cachedVersion = parsed.version.trim();
      return /** @type {string} */ (cachedVersion);
    }
  } catch {
    // Fallback if package.json cannot be read
  }
  cachedVersion = "0.1.0";
  return cachedVersion;
}

/**
 * Returns true for markdown/CSS pack files that carry bilingual CJK typography rules.
 * Note: Static ToneNote packs now bundle CJK guardrails inline; HTTP fetches never append `?cjk=1`.
 * @param {string} filename
 * @returns {boolean}
 */
export function isCjkAwarePackFile(filename) {
  return filename.endsWith(".md") || filename.endsWith(".css");
}

/**
 * Automatically detects the host project's frontend framework from `package.json`.
 * Returns `"vue" | "svelte" | "react" | "vanilla" | null` (`null` when no `package.json` exists).
 * @param {string} cwd
 * @returns {Promise<"react" | "vue" | "svelte" | "vanilla" | null>}
 */
export async function detectHostFramework(cwd) {
  try {
    const raw = await readFile(path.join(cwd, "package.json"), "utf8");
    /** @type {{ dependencies?: Record<string, string>; devDependencies?: Record<string, string> }} */
    const pkg = JSON.parse(raw);
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    if ("vue" in deps || "nuxt" in deps || "@nuxt/kit" in deps) return "vue";
    if ("svelte" in deps || "@sveltejs/kit" in deps) return "svelte";
    if ("react" in deps || "next" in deps) return "react";
    return "vanilla";
  } catch {
    return null;
  }
}

/**
 * @param {string} rawOrigin
 * @returns {string}
 */
function normalizeOrigin(rawOrigin) {
  let parsed;
  try {
    parsed = new URL(rawOrigin);
  } catch {
    throw new CliUsageError(`Invalid --origin URL: "${rawOrigin}". Expected an http(s) URL.`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new CliUsageError(
      `Unsupported --origin protocol "${parsed.protocol}". Expected http: or https:.`
    );
  }
  return parsed.origin;
}

/**
 * @param {unknown} slug
 * @returns {string}
 */
function validateSlug(slug) {
  if (!slug || typeof slug !== "string") {
    throw new CliUsageError("Missing required <slug> argument.");
  }
  const trimmed = slug.trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(trimmed)) {
    throw new CliUsageError(
      `Invalid slug "${slug}". Expected a lowercase system slug such as "tone".`
    );
  }
  return trimmed.toLowerCase();
}

/**
 * @param {string | undefined} cluster
 * @returns {void}
 */
function validateCluster(cluster) {
  if (cluster && !VALID_CLUSTERS.has(cluster)) {
    throw new CliUsageError(
      `Invalid --cluster "${cluster}". Expected one of: retro-computing, gaming-scifi, print-editorial, tactile-optical, art-pop, calm-organic, all.`
    );
  }
}

/**
 * @param {string} format
 * @returns {asserts format is PullFormat}
 */
function validateFormat(format) {
  if (!VALID_FORMATS.has(format)) {
    throw new CliUsageError(
      `Invalid --format "${format}". Expected one of: all, core, tailwind, shadcn, dtcg, figma, swiftui, compose, wxss, native.`
    );
  }
}

/**
 * @param {number} bytes
 * @returns {string}
 */
function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 100) return `${kb.toFixed(1)} KB`;
  return `${Math.round(kb)} KB`;
}

/**
 * @param {string} text
 * @param {number} maxLen
 * @returns {string}
 */
function truncateText(text, maxLen) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return `${text.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

/**
 * @param {string} filePath
 * @returns {string}
 */
function toPosixDisplayPath(filePath) {
  return filePath.replace(/\\/g, "/");
}

/**
 * @param {unknown} relPath
 * @returns {string}
 */
function sanitizeRelativePath(relPath) {
  if (!relPath || typeof relPath !== "string") {
    throw new CliUsageError("File path must be a non-empty string.");
  }
  if (relPath.includes("\0")) {
    throw new CliUsageError(`Unsafe file path "${relPath}".`);
  }
  const posix = relPath.replace(/\\/g, "/");
  if (posix.startsWith("/") || /^[a-zA-Z]:/.test(posix)) {
    throw new CliUsageError(`Refusing absolute file path "${relPath}".`);
  }
  const segments = posix.split("/");
  for (const seg of segments) {
    if (!seg || seg === "." || seg === "..") {
      throw new CliUsageError(`Unsafe relative file path "${relPath}".`);
    }
  }
  return segments.join("/");
}

/**
 * @param {ManifestScene | null | undefined} scene
 * @param {string} slug
 * @returns {string}
 */
function resolveSafeScenePath(scene, slug) {
  if (!scene || typeof scene !== "object") {
    throw new CliRequestError(`Invalid scene entry in manifest for "${slug}".`);
  }
  const rawFile = typeof scene.file === "string" ? scene.file.trim() : "";
  if (!rawFile || rawFile.includes("\0")) {
    throw new CliRequestError(`Invalid scene file path in manifest for "${slug}".`);
  }
  const posix = rawFile.replace(/\\/g, "/");
  if (posix.startsWith("/") || /^[a-zA-Z]:/.test(posix)) {
    throw new CliRequestError(`Unsafe scene file path "${rawFile}" in manifest for "${slug}".`);
  }
  const segments = posix.split("/");
  for (const seg of segments) {
    if (!seg || seg === "." || seg === "..") {
      throw new CliRequestError(`Unsafe scene file path "${rawFile}" in manifest for "${slug}".`);
    }
  }
  const normalized = segments.join("/");
  if (normalized.startsWith("examples/")) {
    if (segments.length < 2) {
      throw new CliRequestError(`Unsafe scene file path "${rawFile}" in manifest for "${slug}".`);
    }
    return normalized;
  }
  return `examples/${normalized}`;
}

/**
 * @param {unknown} rawScenes
 * @param {string} format
 * @param {boolean} explicit
 * @returns {ScenesSpec}
 */
function parseScenesSpec(rawScenes, format, explicit) {
  const effective = explicit ? rawScenes : format === "all" ? "all" : "none";
  if (Array.isArray(effective)) {
    const cleaned = effective.map((item) => String(item).trim().toLowerCase()).filter(Boolean);
    if (cleaned.length === 0) {
      return { mode: "none", requested: [], normalized: "none" };
    }
    for (const token of cleaned) {
      if (token.includes("..") || token.includes("\\") || token.startsWith("/")) {
        throw new CliUsageError(`Invalid scene selector "${token}".`);
      }
    }
    return { mode: "csv", requested: cleaned, normalized: cleaned.join(",") };
  }

  const trimmed = (typeof effective === "string" ? effective : "none").trim().toLowerCase();
  if (!trimmed) {
    throw new CliUsageError(
      'Flag --scenes requires a value: "all", "none", or a comma-separated list of scene IDs.'
    );
  }
  if (trimmed === "all") {
    return { mode: "all", requested: [], normalized: "all" };
  }
  if (trimmed === "none") {
    return { mode: "none", requested: [], normalized: "none" };
  }

  const tokens = trimmed
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);
  if (tokens.length === 0) {
    throw new CliUsageError(
      'Invalid --scenes value. Expected "all", "none", or a comma-separated list of scene IDs.'
    );
  }
  for (const token of tokens) {
    if (token.includes("..") || token.includes("\\") || token.startsWith("/")) {
      throw new CliUsageError(`Invalid scene selector "${token}".`);
    }
  }
  return { mode: "csv", requested: tokens, normalized: tokens.join(",") };
}

/**
 * @param {string | null | undefined} etagHeader
 * @returns {{ hash: string; kind: "tonenote" | "generic" } | null}
 */
function extractContentHashFromEtag(etagHeader) {
  if (!etagHeader || typeof etagHeader !== "string") return null;
  let cleaned = etagHeader.trim();
  if (cleaned.startsWith("W/") || cleaned.startsWith("w/")) {
    cleaned = cleaned.slice(2).trim();
  }
  if (cleaned.startsWith('"') && cleaned.endsWith('"') && cleaned.length >= 2) {
    cleaned = cleaned.slice(1, -1);
  }
  if (!cleaned) return null;
  const tnMatch = cleaned.match(/^tn-([a-z0-9]+)-/i);
  if (tnMatch) {
    return { hash: tnMatch[1], kind: "tonenote" };
  }
  return { hash: cleaned, kind: "generic" };
}

/**
 * @param {string} targetPath
 * @returns {Promise<boolean>}
 */
async function pathExists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

class CliUsageError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = "CliUsageError";
  }
}

class CliRequestError extends Error {
  /**
   * @param {string} message
   * @param {number} [status]
   */
  constructor(message, status = 0) {
    super(message);
    this.name = "CliRequestError";
    this.status = status;
  }
}

/**
 * @param {string} version
 * @returns {string}
 */
export function formatRootHelp(version) {
  return `ToneNote CLI (@tonenote/cli v${version})
Zero-dependency CLI to browse, search, inspect, resolve atomic components, initialize, pull, and update Tone UI context packs.

Usage:
  tonenote <command> [arguments] [options]

Commands:
  list [options]                 List available Tone UI design system packs
  search <query> [options]       Search design systems by name, traits, or style keywords
  info <slug> [options]          Inspect manifest metadata, swatches, scenes, and endpoints
  add <components...> [options]  Resolve atomic Tone UI components & shadcn install commands
  skill <install|sync|status>    Install or live-sync the global Tone UI Agent Skill (SSOT: website)
  pull <slug> [options]          Pull a context pack, scenes, or native/web token preset
  init <slug> [options]          Pull a pack and idempotently wire AI coding agent rules
  status [slug] [options]        Check tracked .tonenote packs against live content hashes
  update [slug] [options]        Re-pull one or all tracked packs using their lockfile settings

Global Options:
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --timeout <ms>                 Network request timeout in ms (default: ${DEFAULT_FETCH_TIMEOUT_MS})
  --json                         Output raw machine-readable JSON
  -h, --help                     Show help for the CLI or a specific command
  -v, --version                  Print CLI version

Examples:
  tonenote list
  tonenote search "liquid glass"
  tonenote info tone
  tonenote add button dialog tabs
  tonenote skill install --global
  tonenote skill sync --cjk
  tonenote skill status
  tonenote init tone --agent cursor,claude --cjk
  tonenote pull tone --format core --cjk
  tonenote pull tone --format native --dir ./tokens/tone
  tonenote status
  tonenote update

Live-Sync Skill CLI (v12 Offline Audit & Progressive Disclosure):
  Offline compliance audit (audit, scan, fix, verify, theme) and progressive
  disclosure (start, lite, api, recipe, docs) live in the Live-Sync Skill CLI
  tone.mjs installed by "tonenote skill install --global":
    node ~/.agents/skills/tone-ui/scripts/tone.mjs --help
`;
}

/**
 * @param {string} command
 * @returns {string | null}
 */
export function formatCommandHelp(command) {
  if (command === "add") {
    return `Usage: tonenote add <component...> [options]

Resolve one or more Tone UI components for the detected or specified host framework:
  - react:   Resolves /r/tone/registry.json and prints shadcn install commands
  - vue:     Resolves /r/tone-vue/registry.json and prints shadcn-vue install commands
  - svelte:  Outputs Pure Web Core CSS (tone.css), Tone DOM Contract v1, and /r/tone/stacks/svelte.md
  - vanilla: Outputs Pure HTML/CSS/Vanilla JS runtime links and Tone DOM Contract v1

Options:
  --framework <target>           Target framework: auto | react | vue | svelte | vanilla (default: auto)
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --timeout <ms>                 Network request timeout in ms (default: ${DEFAULT_FETCH_TIMEOUT_MS})
  --json                         Output resolved component metadata as JSON
  -h, --help                     Show this help message

Examples:
  tonenote add button
  tonenote add button dialog tabs --json
  tonenote add button dialog --framework svelte
`;
  }
  if (command === "skill") {
    return `Usage: tonenote skill <install|sync|status> [options]

Install, live-sync (via HTTP ETag), or inspect the global Tone UI Agent Skill whose
single source of truth lives on ${DEFAULT_ORIGIN}.
After install, run the synced scripts/tone.mjs CLI for v12 offline compliance audit
(audit, scan, fix, verify, theme) and progressive disclosure (start, lite, api, recipe).

Subcommands:
  install                        Install ~/.agents/skills/tone-ui (and link detected Claude/Cursor/Codex/Antigravity roots)
  sync                           Incrementally sync cached rules/docs & self-update skill files via ETag
  status                         Compare local synced contentHash against live /.well-known/skills/index.json

Options:
  -g, --global                   Explicitly target global user skill roots (default when --dir is omitted)
  --dir <path>                   Install or inspect skill in a custom directory (e.g. ./.agents/skills/tone-ui)
  --cjk                          Record CJK typography preference in sync metadata (bilingual rules are built into static SKILL.md)
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --timeout <ms>                 Network request timeout in ms (default: ${DEFAULT_FETCH_TIMEOUT_MS})
  --json                         Output machine-readable JSON
  -h, --help                     Show this help message

Examples:
  tonenote skill install --global
  tonenote skill sync --cjk
  tonenote skill status --json
  node ~/.agents/skills/tone-ui/scripts/tone.mjs audit src/
`;
  }
  if (command === "list") {
    return `Usage: tonenote list [options]

List ToneNote curated Brand References and Style Themes.

Options:
  --kind <brand|theme>           Filter by pack kind (brand = Brand References, theme = Style Themes)
  --category <cat>               Filter by category slug (e.g. developer-tool, ai-editorial, style-theme)
  --cluster <id>                 Filter themes by cluster (retro-computing, gaming-scifi, print-editorial,
                                 tactile-optical, art-pop, calm-organic)
  --mode <light|dark>            Filter by supported color mode
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw JSON from /api/systems
  -h, --help                     Show this help message
`;
  }
  if (command === "search") {
    return `Usage: tonenote search <query> [options]

Search ToneNote Brand References and Style Themes by English or Chinese keywords, traits, or style cues.

Options:
  --kind <brand|theme>           Filter by pack kind
  --category <cat>               Filter by category slug
  --cluster <id>                 Filter themes by cluster (retro-computing, gaming-scifi, print-editorial,
                                 tactile-optical, art-pop, calm-organic)
  --mode <light|dark>            Filter by supported color mode
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw JSON from /api/systems
  -h, --help                     Show this help message
`;
  }
  if (command === "info") {
    return `Usage: tonenote info <slug> [options]

Inspect manifest metadata, cluster, color swatches, scenes, shadcn Registry, and native/pack endpoints.

Options:
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw pack.json manifest
  -h, --help                     Show this help message
`;
  }
  if (command === "pull") {
    return `Usage: tonenote pull <slug> [options]

Download ToneNote context pack files atomically into a local directory and record .tonenote-lock.json.

Options:
  --dir <path>                   Destination directory (default: .tonenote/<slug>)
  --cjk                          Record CJK mixed typography preference in lockfile and agent guidance
  --format <fmt>                 Preset: all | core | tailwind | shadcn | dtcg | figma |
                                 swiftui | compose | wxss | native (default: all)
  --scenes <all|none|csv>        Download example scenes under examples/*.tsx
                                 (default: all when --format all, none for other formats)
  --force                        Overwrite files if destination directory is non-empty
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output pull summary as JSON
  -h, --help                     Show this help message
`;
  }
  if (command === "init") {
    return `Usage: tonenote init <slug> [options]

Pull a ToneNote pack into .tonenote/<slug>/ and idempotently wire AI coding agent rules
using marker blocks (never clobbering existing user rules).

Options:
  --agent <targets>              Agent targets: cursor | claude | antigravity | windsurf | all
                                 (comma-separated allowed; default: auto-detect or cursor,claude)
  --dir <path>                   Pack destination directory (default: .tonenote/<slug>)
  --cjk                          Enable CJK mixed typography guardrails in generated agent rules
  --format <fmt>                 Pack format preset (default: all)
  --scenes <all|none|csv>        Example scenes to pull (default: all when --format all, else none)
  --force                        Overwrite non-empty non-ToneNote destination directory
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output init summary as JSON
  -h, --help                     Show this help message
`;
  }
  if (command === "status") {
    return `Usage: tonenote status [slug] [options]

Inspect tracked ToneNote packs (.tonenote/*/.tonenote-lock.json) and compare their
recorded contentHash against live /api/systems metadata.

Options:
  --dir <path>                   Scan a specific pack dir or packs root instead of .tonenote
  --origin <url>                 Override origin URL when checking live contentHash
  --json                         Output status report as JSON
  -h, --help                     Show this help message
`;
  }
  if (command === "update") {
    return `Usage: tonenote update [slug] [options]

Re-pull one or all tracked ToneNote packs from .tonenote/*/.tonenote-lock.json,
preserving each pack's recorded format, cjk, scenes, and origin.

Options:
  --dir <path>                   Scan a specific pack dir or packs root instead of .tonenote
  --origin <url>                 Override recorded origin URL
  --format <fmt>                 Override recorded format preset
  --scenes <all|none|csv>        Override recorded scenes selection
  --cjk                          Enable CJK mode when updating
  --json                         Output update summary as JSON
  -h, --help                     Show this help message
`;
  }
  return null;
}

const VALUE_FLAGS = new Set([
  "--origin",
  "--timeout",
  "--kind",
  "--category",
  "--cluster",
  "--mode",
  "--dir",
  "--format",
  "--scenes",
  "--agent",
  "--framework",
]);
const BOOLEAN_FLAGS = new Set([
  "--global",
  "-g",
  "--json",
  "--cjk",
  "--force",
  "--help",
  "-h",
  "--version",
  "-v",
]);

/**
 * @param {readonly string[]} argv
 * @returns {{ command: string | undefined; args: string[]; options: ParsedCliOptions }}
 */
export function parseArgs(argv) {
  /** @type {string[]} */
  const positionals = [];
  /** @type {ParsedCliOptions} */
  const options = {
    origin: DEFAULT_ORIGIN,
    originExplicit: false,
    timeoutMs: undefined,
    kind: undefined,
    category: undefined,
    cluster: undefined,
    mode: undefined,
    dir: undefined,
    format: "all",
    formatExplicit: false,
    scenes: undefined,
    scenesExplicit: false,
    agent: undefined,
    agentExplicit: false,
    framework: undefined,
    frameworkExplicit: false,
    global: false,
    json: false,
    cjk: false,
    force: false,
    help: false,
    version: false,
  };

  let stopFlags = false;
  for (let i = 0; i < argv.length; i++) {
    const raw = argv[i];
    if (stopFlags) {
      positionals.push(raw);
      continue;
    }
    if (raw === "--") {
      stopFlags = true;
      continue;
    }
    if (!raw.startsWith("-") || raw === "-") {
      positionals.push(raw);
      continue;
    }

    let flag = raw;
    let inlineValue = undefined;
    const eqIndex = raw.indexOf("=");
    if (eqIndex !== -1 && raw.startsWith("--")) {
      flag = raw.slice(0, eqIndex);
      inlineValue = raw.slice(eqIndex + 1);
    }

    if (BOOLEAN_FLAGS.has(flag)) {
      if (inlineValue !== undefined) {
        throw new CliUsageError(`Flag ${flag} does not accept a value.`);
      }
      if (flag === "--global" || flag === "-g") options.global = true;
      else if (flag === "--json") options.json = true;
      else if (flag === "--cjk") options.cjk = true;
      else if (flag === "--force") options.force = true;
      else if (flag === "--help" || flag === "-h") options.help = true;
      else if (flag === "--version" || flag === "-v") options.version = true;
      continue;
    }

    if (VALUE_FLAGS.has(flag)) {
      let value = inlineValue;
      if (value === undefined) {
        const next = argv[i + 1];
        if (next === undefined || (next.startsWith("-") && next !== "-")) {
          throw new CliUsageError(`Flag ${flag} requires a value.`);
        }
        value = next;
        i++;
      }
      if (!value.trim()) {
        throw new CliUsageError(`Flag ${flag} requires a non-empty value.`);
      }
      if (flag === "--origin") {
        options.origin = value.trim();
        options.originExplicit = true;
      } else if (flag === "--timeout") {
        const parsedMs = Number(value.trim());
        if (!Number.isFinite(parsedMs) || parsedMs < 100 || !Number.isInteger(parsedMs)) {
          throw new CliUsageError(
            `Invalid --timeout "${value}". Expected an integer >= 100 (milliseconds).`
          );
        }
        options.timeoutMs = parsedMs;
      } else if (flag === "--kind") {
        options.kind = value.trim().toLowerCase();
      } else if (flag === "--category") {
        options.category = value.trim().toLowerCase();
      } else if (flag === "--cluster") {
        options.cluster = value.trim().toLowerCase();
      } else if (flag === "--mode") {
        options.mode = value.trim().toLowerCase();
      } else if (flag === "--dir") {
        options.dir = value.trim();
      } else if (flag === "--format") {
        options.format = value.trim().toLowerCase();
        options.formatExplicit = true;
      } else if (flag === "--scenes") {
        options.scenes = value.trim().toLowerCase();
        options.scenesExplicit = true;
      } else if (flag === "--agent") {
        options.agent = value.trim().toLowerCase();
        options.agentExplicit = true;
      } else if (flag === "--framework") {
        const fw = value.trim().toLowerCase();
        if (!VALID_FRAMEWORKS.has(fw)) {
          throw new CliUsageError(
            `Invalid --framework "${value}". Valid values: ${[...VALID_FRAMEWORKS].join(", ")}.`
          );
        }
        options.framework = fw === "html" ? "vanilla" : fw;
        options.frameworkExplicit = true;
      }
      continue;
    }

    throw new CliUsageError(`Unknown option "${raw}". Run "tonenote --help" for usage.`);
  }

  const command = positionals[0];
  const args = positionals.slice(1);
  return { command, args, options };
}

/**
 * @param {unknown} error
 * @returns {boolean}
 */
function isTimeoutError(error) {
  if (!error || typeof error !== "object") return false;
  const name = "name" in error ? String(error.name) : "";
  return name === "TimeoutError" || name === "AbortError";
}

/**
 * @param {typeof globalThis.fetch} fetchFn
 * @param {string} url
 * @param {string} label
 * @param {Record<string, string>} headers
 * @param {number} [timeoutMs]
 * @returns {Promise<Response>}
 */
async function fetchWithTimeout(
  fetchFn,
  url,
  label,
  headers,
  timeoutMs = DEFAULT_FETCH_TIMEOUT_MS
) {
  const signal =
    typeof AbortSignal !== "undefined" && typeof AbortSignal.timeout === "function"
      ? AbortSignal.timeout(timeoutMs)
      : undefined;
  try {
    return await fetchFn(url, {
      headers,
      ...(signal ? { signal } : {}),
    });
  } catch (error) {
    if (isTimeoutError(error)) {
      throw new CliRequestError(
        `Request timed out after ${timeoutMs}ms fetching ${label} (${url}). Check your network or pass --timeout <ms>.`
      );
    }
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliRequestError(`Network error fetching ${label} (${url}): ${detail}`);
  }
}

/**
 * @param {typeof globalThis.fetch} fetchFn
 * @param {string} url
 * @param {string} label
 * @param {number} [timeoutMs]
 * @returns {Promise<Response>}
 */
async function fetchOrThrow(fetchFn, url, label, timeoutMs = DEFAULT_FETCH_TIMEOUT_MS) {
  const response = await fetchWithTimeout(
    fetchFn,
    url,
    label,
    {
      Accept: "*/*",
      "User-Agent": "tonenote-cli",
    },
    timeoutMs
  );

  if (!response.ok) {
    throw new CliRequestError(
      `Failed to fetch ${label} (${url}): HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
      response.status
    );
  }
  return response;
}

/**
 * @param {typeof globalThis.fetch} fetchFn
 * @param {string} url
 * @param {string} label
 * @param {number} [timeoutMs]
 * @returns {Promise<any>}
 */
async function fetchJson(fetchFn, url, label, timeoutMs = DEFAULT_FETCH_TIMEOUT_MS) {
  const response = await fetchOrThrow(fetchFn, url, label, timeoutMs);
  try {
    return await response.json();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliRequestError(`Invalid JSON received from ${url}: ${detail}`, response.status);
  }
}

/**
 * @param {PackManifest[]} systems
 * @returns {string}
 */
function formatSystemTable(systems) {
  const showCluster = systems.some((s) => Boolean(s.cluster));
  const headers = {
    slug: "SLUG",
    name: "NAME",
    kind: "KIND",
    mode: "MODE",
    category: "CATEGORY",
    cluster: "CLUSTER",
  };

  const rows = systems.map((s) => ({
    slug: s.slug ?? "",
    name: truncateText(s.name?.en ?? s.slug ?? "", 24),
    kind: s.kind ?? "brand",
    mode: s.defaultMode ?? "light",
    category: s.category ?? "",
    cluster: s.cluster ?? "-",
  }));

  const widths = {
    slug: Math.max(headers.slug.length, ...rows.map((r) => r.slug.length)),
    name: Math.max(headers.name.length, ...rows.map((r) => r.name.length)),
    kind: Math.max(headers.kind.length, ...rows.map((r) => r.kind.length)),
    mode: Math.max(headers.mode.length, ...rows.map((r) => r.mode.length)),
    category: Math.max(headers.category.length, ...rows.map((r) => r.category.length)),
    cluster: Math.max(headers.cluster.length, ...rows.map((r) => r.cluster.length)),
  };

  /** @param {{ slug: string; name: string; kind: string; mode: string; category: string; cluster: string }} r */
  const formatRow = (r) => {
    const cols = [
      r.slug.padEnd(widths.slug),
      r.name.padEnd(widths.name),
      r.kind.padEnd(widths.kind),
      r.mode.padEnd(widths.mode),
      r.category.padEnd(widths.category),
    ];
    if (showCluster) {
      cols.push(r.cluster.padEnd(widths.cluster));
    }
    return cols.join("  ");
  };

  const sepCols = [
    "-".repeat(widths.slug),
    "-".repeat(widths.name),
    "-".repeat(widths.kind),
    "-".repeat(widths.mode),
    "-".repeat(widths.category),
  ];
  if (showCluster) {
    sepCols.push("-".repeat(widths.cluster));
  }
  const separator = sepCols.join("  ");

  return [formatRow(headers), separator, ...rows.map(formatRow)].join("\n");
}

/**
 * @param {string} origin
 * @param {{ q?: string; kind?: string; category?: string; cluster?: string; mode?: string }} [filters]
 * @returns {string}
 */
function buildSystemsQueryUrl(origin, { q, kind, category, cluster, mode } = {}) {
  const url = new URL("/api/systems", origin);
  if (q) url.searchParams.set("q", q);
  if (kind && kind !== "all") url.searchParams.set("kind", kind);
  if (category && category !== "all") url.searchParams.set("category", category);
  if (cluster && cluster !== "all") url.searchParams.set("cluster", cluster);
  if (mode && mode !== "all") url.searchParams.set("mode", mode);
  return url.toString();
}

/**
 * @param {{ options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleList({ options, fetchFn, stdout, timeoutMs }) {
  if (options.kind && !VALID_KINDS.has(options.kind)) {
    throw new CliUsageError(
      `Invalid --kind "${options.kind}". Expected one of: brand, theme, all.`
    );
  }
  if (options.mode && !VALID_MODES.has(options.mode)) {
    throw new CliUsageError(`Invalid --mode "${options.mode}". Expected one of: light, dark, all.`);
  }
  validateCluster(options.cluster);

  const origin = normalizeOrigin(options.origin);
  const url = buildSystemsQueryUrl(origin, {
    kind: options.kind,
    category: options.category,
    cluster: options.cluster,
    mode: options.mode,
  });

  const payload = await fetchJson(fetchFn, url, "design systems catalog", timeoutMs);
  if (options.json) {
    stdout(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const systems = Array.isArray(payload.systems) ? payload.systems : [];
  const activeFilters = [
    options.kind ? `kind=${options.kind}` : null,
    options.category ? `category=${options.category}` : null,
    options.cluster ? `cluster=${options.cluster}` : null,
    options.mode ? `mode=${options.mode}` : null,
  ].filter(Boolean);

  if (systems.length === 0) {
    const suffix = activeFilters.length > 0 ? ` (${activeFilters.join(", ")})` : "";
    stdout(`No design systems matched${suffix}.\n`);
    return 0;
  }

  const filterNote = activeFilters.length > 0 ? ` · ${activeFilters.join(", ")}` : "";
  stdout(`ToneNote Design Systems (${systems.length} systems${filterNote})\n\n`);
  stdout(`${formatSystemTable(systems)}\n\n`);
  stdout(`Tip: run "tonenote info <slug>" or "tonenote init <slug>" to inspect or set up.\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleSearch({ args, options, fetchFn, stdout, timeoutMs }) {
  const query = args.join(" ").trim();
  if (!query) {
    throw new CliUsageError('Missing search query. Usage: tonenote search "<query>"');
  }
  if (options.kind && !VALID_KINDS.has(options.kind)) {
    throw new CliUsageError(
      `Invalid --kind "${options.kind}". Expected one of: brand, theme, all.`
    );
  }
  if (options.mode && !VALID_MODES.has(options.mode)) {
    throw new CliUsageError(`Invalid --mode "${options.mode}". Expected one of: light, dark, all.`);
  }
  validateCluster(options.cluster);

  const origin = normalizeOrigin(options.origin);
  const url = buildSystemsQueryUrl(origin, {
    q: query,
    kind: options.kind,
    category: options.category,
    cluster: options.cluster,
    mode: options.mode,
  });

  const payload = await fetchJson(fetchFn, url, `search "${query}"`, timeoutMs);
  if (options.json) {
    stdout(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const systems = Array.isArray(payload.systems) ? payload.systems : [];
  if (systems.length === 0) {
    stdout(`No design systems found for "${query}".\n`);
    return 0;
  }

  stdout(`Search results for "${query}" (${systems.length} matched)\n\n`);
  stdout(`${formatSystemTable(systems)}\n\n`);
  stdout(`Tip: run "tonenote pull ${systems[0].slug}" to download the top match.\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleInfo({ args, options, fetchFn, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote info <slug>");
  }
  const slug = validateSlug(args[0]);
  const origin = normalizeOrigin(options.origin);
  const url = `${origin}/packs/${slug}/pack.json`;

  /** @type {PackManifest} */
  let manifest;
  try {
    manifest = await fetchJson(fetchFn, url, `manifest for "${slug}"`, timeoutMs);
  } catch (error) {
    if (error instanceof CliRequestError && error.status === 404) {
      throw new CliRequestError(
        `Design system "${slug}" not found at ${origin} (HTTP 404). Run "tonenote search ${slug}" to browse available slugs.`,
        404
      );
    }
    throw error;
  }

  if (options.json) {
    stdout(`${JSON.stringify(manifest, null, 2)}\n`);
    return 0;
  }

  const nameEn = manifest.name?.en ?? slug;
  const nameZh = manifest.name?.zh && manifest.name.zh !== nameEn ? ` / ${manifest.name.zh}` : "";
  const modes = Array.isArray(manifest.supportsModes) ? manifest.supportsModes.join(", ") : "";
  const swatches = Array.isArray(manifest.swatches)
    ? manifest.swatches.map((s) => `${s.label} (${s.hex})`).join(" · ")
    : "";
  const traits = Array.isArray(manifest.signatureTraits?.en) ? manifest.signatureTraits.en : [];
  const scenes = Array.isArray(manifest.scenes) ? manifest.scenes : [];
  const base = `${origin}/packs/${slug}`;

  const lines = [
    `${nameEn}${nameZh} (${slug})`,
    manifest.tagline?.en ?? "",
    manifest.tagline?.zh ?? "",
    "",
    `Kind:       ${manifest.kind ?? "brand"}`,
    `Category:   ${manifest.category ?? "unknown"}`,
    manifest.cluster ? `Cluster:    ${manifest.cluster}` : "",
    `Polarity:   ${manifest.defaultMode ?? "light"}-first${modes ? ` (supports: ${modes})` : ""}`,
    swatches ? `Swatches:   ${swatches}` : "",
  ].filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""));

  if (traits.length > 0) {
    lines.push("", "Signature Traits:");
    for (const trait of traits) {
      lines.push(`  - ${trait}`);
    }
  }

  if (scenes.length > 0) {
    lines.push("", `Scenes (${scenes.length}):`);
    for (const scene of scenes) {
      lines.push(`  - ${scene.id} (${scene.file}) — ${scene.title?.en ?? scene.id}`);
    }
  }

  const toneRegistryLines =
    slug === "tone"
      ? [
          `  npx shadcn@latest add ${origin}/r/tone/base.json ${origin}/r/tone/button.json`,
          `  Registry Index:       ${origin}/r/tone/registry.json`,
          `  Component Docs:       ${origin}/r/tone/docs/<name>.md`,
          `  Resolve Components:   tonenote add button dialog`,
        ]
      : [];

  lines.push(
    "",
    "Pack Endpoints:",
    `  pack.json:            ${base}/pack.json`,
    `  SKILL.md:             ${base}/SKILL.md`,
    `  DESIGN.md:            ${base}/DESIGN.md`,
    `  tokens.css:           ${base}/tokens.css`,
    `  tailwind-v4.css:      ${base}/tailwind-v4.css`,
    `  shadcn-theme.css:     ${base}/shadcn-theme.css`,
    `  tokens.json:          ${base}/tokens.json`,
    `  figma-variables.json: ${base}/figma-variables.json`,
    `  primitives.tsx:       ${base}/primitives.tsx`,
    `  bundle.zip:           ${base}/bundle.zip`,
    "",
    "Native Exports:",
    `  SwiftUI (iOS):        ${base}/native/Tokens.swift`,
    `  Compose (Android):    ${base}/native/Theme.kt`,
    `  Mini Program (WXSS):  ${base}/native/tokens.wxss`,
    "",
    "shadcn/ui Registry:",
    `  npx shadcn@latest add ${origin}/r/${slug}/theme.json`,
    ...toneRegistryLines,
    "",
    "Quick Pull & Init:",
    `  tonenote init ${slug}`,
    `  tonenote pull ${slug}`,
    `  tonenote pull ${slug} --cjk`,
    `  tonenote pull ${slug} --format native`
  );

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleAdd({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError(
      "Missing component name(s). Usage: tonenote add <component...> [--framework auto|react|vue|svelte|vanilla]"
    );
  }

  const origin = normalizeOrigin(options.origin);
  const detectedFramework =
    options.frameworkExplicit && options.framework && options.framework !== "auto"
      ? options.framework
      : ((await detectHostFramework(cwd)) ?? "react");
  const framework = detectedFramework === "html" ? "vanilla" : detectedFramework;

  if (framework === "vanilla") {
    const cssUrl = `${origin}/packs/tone/tone.css`;
    const jsUrl = `${origin}/packs/tone/tone-vanilla.js`;
    const contractsUrl = `${origin}/r/tone/contracts.json`;
    const requested = args.map((raw) => validateSlug(raw).replace(/^tone-/, ""));
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone",
            framework: "vanilla",
            origin,
            cssUrl,
            vanillaRuntimeUrl: jsUrl,
            contractsUrl,
            components: requested,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    stdout(
      [
        `Tone UI Pure HTML / Vanilla JS setup (${requested.join(", ")}):`,
        "",
        `  <link rel="stylesheet" href="${cssUrl}">`,
        `  <script type="module" src="${jsUrl}"></script>`,
        "",
        `DOM Contracts: ${contractsUrl}`,
      ].join("\n") + "\n"
    );
    return 0;
  }

  if (framework === "svelte") {
    const cssUrl = `${origin}/packs/tone/tone.css`;
    const tailwindUrl = `${origin}/packs/tone/tailwind-v4.css`;
    const contractsUrl = `${origin}/r/tone/contracts.json`;
    const svelteGuideUrl = `${origin}/r/tone/stacks/svelte.md`;
    const requested = args.map((raw) => validateSlug(raw).replace(/^tone-/, ""));
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone",
            framework: "svelte",
            origin,
            cssUrl,
            tailwindUrl,
            contractsUrl,
            svelteGuideUrl,
            recommendedHeadless: "bits-ui",
            components: requested,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    stdout(
      [
        `Tone UI Svelte 5 setup (${requested.join(", ")}):`,
        "Svelte 5 uses the Pure Web Core CSS + Tone DOM Contract v1 (no React shadcn registry).",
        "",
        `  curl -fsSL ${cssUrl} -o src/styles/tone.css`,
        `  curl -fsSL ${tailwindUrl} -o src/styles/tone-tailwind.css`,
        "",
        `Svelte 5 Guide:   ${svelteGuideUrl}`,
        `DOM Contracts:    ${contractsUrl}`,
        "Headless Pairing: bits-ui (or @tone-ui/sdk/svelte) + lucide-svelte",
      ].join("\n") + "\n"
    );
    return 0;
  }

  if (framework === "vue") {
    const vueRegistryUrl = `${origin}/r/tone-vue/registry.json`;
    /** @type {{ items?: RegistryIndexItem[] }} */
    const registry = await fetchJson(
      fetchFn,
      vueRegistryUrl,
      "Tone UI Vue 3 registry index",
      timeoutMs
    );
    const allItems = Array.isArray(registry?.items) ? registry.items : [];
    /** @type {Map<string, RegistryIndexItem>} */
    const itemByName = new Map(allItems.map((item) => [item.name.toLowerCase(), item]));
    /** @type {RegistryIndexItem[]} */
    const resolvedItems = [];
    /** @type {Set<string>} */
    const seenNames = new Set();

    for (const rawArg of args) {
      const cleaned = validateSlug(rawArg);
      const strippedTone = cleaned.startsWith("tone-") ? cleaned.slice(5) : cleaned;
      const match = itemByName.get(cleaned) ?? itemByName.get(strippedTone);
      if (!match) {
        throw new CliUsageError(
          `Unknown Tone UI Vue 3 registry component "${rawArg}". Inspect ${vueRegistryUrl} or load ${origin}/packs/tone/tone.css with reka-ui.`
        );
      }
      if (!seenNames.has(match.name)) {
        seenNames.add(match.name);
        resolvedItems.push(match);
      }
    }

    const registryUrls = resolvedItems.map((item) => `${origin}/r/tone-vue/${item.name}.json`);
    const shadcnVueCommand = `npx shadcn-vue@latest add ${registryUrls.join(" ")}`;
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            slug: "tone-vue",
            framework: "vue",
            origin,
            registryUrl: vueRegistryUrl,
            cssUrl: `${origin}/packs/tone/tone.css`,
            components: resolvedItems.map((item) => ({
              name: item.name,
              type: item.type ?? "registry:ui",
              registryUrl: `${origin}/r/tone-vue/${item.name}.json`,
            })),
            shadcnVueCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    stdout(
      [
        `Resolved ${resolvedItems.length} Tone UI Vue 3 registry item${resolvedItems.length === 1 ? "" : "s"}:`,
        "",
        ...resolvedItems.map(
          (item) => `  ✓ ${item.name.padEnd(20)}  ${origin}/r/tone-vue/${item.name}.json`
        ),
        "",
        "Install with shadcn-vue CLI:",
        `  ${shadcnVueCommand}`,
        "",
        `Pure CSS Core: ${origin}/packs/tone/tone.css`,
      ].join("\n") + "\n"
    );
    return 0;
  }

  const registryUrl = `${origin}/r/tone/registry.json`;
  /** @type {{ items?: RegistryIndexItem[] }} */
  const registry = await fetchJson(fetchFn, registryUrl, "Tone UI registry index", timeoutMs);
  const allItems = Array.isArray(registry?.items) ? registry.items : [];
  /** @type {Map<string, RegistryIndexItem>} */
  const itemByName = new Map(allItems.map((item) => [item.name.toLowerCase(), item]));

  /** @type {RegistryIndexItem[]} */
  const resolvedItems = [];
  /** @type {Set<string>} */
  const seenNames = new Set();

  for (const rawArg of args) {
    const cleaned = validateSlug(rawArg);
    const strippedTone = cleaned.startsWith("tone-") ? cleaned.slice(5) : cleaned;
    const match = itemByName.get(cleaned) ?? itemByName.get(strippedTone);
    if (!match) {
      const suggestions = allItems
        .map((item) => item.name)
        .filter((name) => name.includes(strippedTone) || strippedTone.includes(name))
        .slice(0, 6);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Inspect available items at ${registryUrl}.`;
      throw new CliUsageError(`Unknown Tone UI registry component "${rawArg}".${hint}`);
    }
    if (!seenNames.has(match.name)) {
      seenNames.add(match.name);
      resolvedItems.push(match);
    }
  }

  const registryUrls = resolvedItems.map((item) => `${origin}/r/tone/${item.name}.json`);
  const docUrls = resolvedItems.map((item) => `${origin}/r/tone/docs/${item.name}.md`);
  const npmDependencies = [
    ...new Set(
      resolvedItems.flatMap((item) => (Array.isArray(item.dependencies) ? item.dependencies : []))
    ),
  ].sort();
  const shadcnCommand = `npx shadcn@latest add ${registryUrls.join(" ")}`;

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          slug: "tone",
          origin,
          registryUrl,
          components: resolvedItems.map((item) => ({
            name: item.name,
            type: item.type ?? "registry:ui",
            layer: item.meta?.layer ?? null,
            registryUrl: `${origin}/r/tone/${item.name}.json`,
            docUrl: `${origin}/r/tone/docs/${item.name}.md`,
            dependencies: item.dependencies ?? [],
          })),
          npmDependencies,
          shadcnCommand,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines = [
    `Resolved ${resolvedItems.length} Tone UI registry item${resolvedItems.length === 1 ? "" : "s"}:`,
    "",
    ...resolvedItems.map((item) => {
      const layer = item.meta?.layer ? ` (${item.meta.layer})` : "";
      return `  ✓ ${item.name.padEnd(20)}${layer}  ${origin}/r/tone/docs/${item.name}.md`;
    }),
    ...(npmDependencies.length > 0 ? ["", `npm Dependencies: ${npmDependencies.join(", ")}`] : []),
    "",
    "Install with shadcn/ui CLI:",
    `  ${shadcnCommand}`,
    "",
    `Docs: ${docUrls[0]}`,
  ];
  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {string} packDir
 * @returns {Promise<{ lockPath: string; data: Partial<ToneNoteLockfile> } | null>}
 */
async function readLockfileOrNull(packDir) {
  const lockPath = path.join(packDir, LOCKFILE_NAME);
  let raw;
  try {
    raw = await readFile(lockPath, "utf8");
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return null;
    }
    throw error;
  }
  try {
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== "object") return null;
    return { lockPath, data: /** @type {Partial<ToneNoteLockfile>} */ (parsed) };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliUsageError(`Corrupted lockfile at "${lockPath}": ${detail}`);
  }
}

/**
 * @param {string} targetDir
 * @param {string} displayDir
 * @param {boolean} force
 * @param {string | null} [allowSameSlug]
 * @returns {Promise<void>}
 */
async function ensureDirectoryWritable(targetDir, displayDir, force, allowSameSlug = null) {
  let info;
  try {
    info = await stat(targetDir);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return;
    }
    throw error;
  }

  if (!info.isDirectory()) {
    throw new CliUsageError(
      `Destination "${displayDir}" exists and is not a directory. Choose another --dir.`
    );
  }

  const entries = await readdir(targetDir);
  if (entries.length === 0 || force) {
    return;
  }

  if (allowSameSlug) {
    const existingLock = await readLockfileOrNull(targetDir);
    if (existingLock && existingLock.data.slug === allowSameSlug) {
      return;
    }
  }

  throw new CliUsageError(
    `Refusing to overwrite non-empty directory "${displayDir}" (${entries.length} existing item${entries.length === 1 ? "" : "s"}). Pass --force to overwrite or choose another --dir.`
  );
}

/**
 * @param {string} targetDir
 * @param {string} relPath
 * @param {string} content
 * @returns {Promise<string>}
 */
async function writeFileAtomically(targetDir, relPath, content) {
  const safeRel = sanitizeRelativePath(relPath);
  const resolvedRoot = path.resolve(targetDir);
  const finalPath = path.resolve(resolvedRoot, safeRel);
  if (!finalPath.startsWith(`${resolvedRoot}${path.sep}`)) {
    throw new CliUsageError(`Refusing to write outside target directory: "${relPath}".`);
  }
  const parentDir = path.dirname(finalPath);
  const baseName = path.basename(finalPath);
  await mkdir(parentDir, { recursive: true });

  const rand = Math.random().toString(36).slice(2, 10);
  const tempPath = path.join(parentDir, `.${baseName}.tmp-${process.pid}-${rand}`);

  try {
    await writeFile(tempPath, content, "utf8");
    await rename(tempPath, finalPath);
  } catch (error) {
    await rm(tempPath, { force: true }).catch(() => {});
    throw error;
  }

  return finalPath;
}

/**
 * @param {string} slug
 * @param {string} displayDir
 * @param {PullFormat} format
 * @param {boolean} cjk
 * @returns {string}
 */
function buildAgentNextStep(slug, displayDir, format, cjk) {
  const normalizedDir = toPosixDisplayPath(displayDir);
  if (format === "tailwind") {
    return [
      "Next Steps:",
      `  1. Import "${normalizedDir}/tailwind-v4.css" after '@import "tailwindcss";' in your global CSS.`,
      `  2. Tell your coding agent: "Apply the ToneNote ${slug} Tailwind v4 tokens in ${normalizedDir}/tailwind-v4.css across our UI components."`,
    ].join("\n");
  }
  if (format === "shadcn") {
    return [
      "Next Steps:",
      `  1. Paste or import "${normalizedDir}/shadcn-theme.css" into your shadcn/ui globals.css.`,
      `  2. Tell your coding agent: "Use the ToneNote ${slug} shadcn/ui CSS variables in ${normalizedDir}/shadcn-theme.css while preserving our app structure."`,
    ].join("\n");
  }
  if (format === "dtcg") {
    return [
      "Next Steps:",
      `  1. Load "${normalizedDir}/tokens.json" in Style Dictionary v4, Tokens Studio, or your DTCG pipeline.`,
      `  2. Tell your coding agent: "Map our design tokens from ${normalizedDir}/tokens.json (W3C DTCG 2025.10)."`,
    ].join("\n");
  }
  if (format === "figma") {
    return [
      "Next Steps:",
      `  1. Import "${normalizedDir}/figma-variables.json" directly via Figma Variables import.`,
      `  2. Tell your coding agent: "Align component token bindings with ${normalizedDir}/figma-variables.json."`,
    ].join("\n");
  }
  if (format === "swiftui") {
    return [
      "Next Steps:",
      `  1. Add "${normalizedDir}/native/Tokens.swift" to your Xcode / SwiftUI app target.`,
      `  2. Reference the generated SwiftUI Color, Typography, and Radius tokens in your views.`,
    ].join("\n");
  }
  if (format === "compose") {
    return [
      "Next Steps:",
      `  1. Add "${normalizedDir}/native/Theme.kt" to your Android Jetpack Compose theme package.`,
      `  2. Wire the generated light/dark ColorScheme and Typography tokens into MaterialTheme.`,
    ].join("\n");
  }
  if (format === "wxss") {
    return [
      "Next Steps:",
      `  1. Import "${normalizedDir}/native/tokens.wxss" at the top of your Mini Program app.wxss.`,
      `  2. Use the exported CSS custom properties and utility classes across WXML pages.`,
    ].join("\n");
  }
  if (format === "native") {
    return [
      "Next Steps:",
      `  1. iOS (SwiftUI): add "${normalizedDir}/native/Tokens.swift" to your Xcode target.`,
      `  2. Android (Compose): add "${normalizedDir}/native/Theme.kt" to your theme package.`,
      `  3. Mini Program (WXSS): import "${normalizedDir}/native/tokens.wxss" in app.wxss.`,
    ].join("\n");
  }

  const cjkNote = cjk ? " (CJK mixed typography rules enabled)" : "";
  const extraFiles =
    format === "all"
      ? `, ${normalizedDir}/tailwind-v4.css, or ${normalizedDir}/shadcn-theme.css`
      : "";
  return [
    "AI Agent Next-Step Prompt:",
    `  Read ${normalizedDir}/SKILL.md first, then apply ${normalizedDir}/DESIGN.md and ${normalizedDir}/tokens.css${extraFiles}${cjkNote} while keeping our existing routes, data model, and component structure intact.`,
  ].join("\n");
}

/**
 * @param {{ fetchFn: typeof globalThis.fetch; origin: string; slug: string; filename: string; timeoutMs: number }} params
 * @returns {Promise<FetchedPackFile>}
 */
async function fetchPackFileWithFallback({ fetchFn, origin, slug, filename, timeoutMs }) {
  const nativeSpec = Object.prototype.hasOwnProperty.call(NATIVE_FILE_SPECS, filename)
    ? NATIVE_FILE_SPECS[filename]
    : null;

  if (nativeSpec) {
    const primaryUrl = `${origin}/packs/${slug}/${nativeSpec.packPath}`;
    const res = await fetchWithTimeout(
      fetchFn,
      primaryUrl,
      `${slug}/${filename}`,
      {
        Accept: "*/*",
        "User-Agent": "tonenote-cli",
      },
      timeoutMs
    );

    if (res.ok) {
      const content = await res.text();
      return {
        name: filename,
        url: primaryUrl,
        content,
        bytes: new TextEncoder().encode(content).byteLength,
        etag: res.headers?.get?.("etag") ?? null,
      };
    }

    if (res.status === 404 && slug === "tone") {
      const fallbackUrl = `${origin}${nativeSpec.toneFallbackPath}`;
      const fallbackRes = await fetchOrThrow(
        fetchFn,
        fallbackUrl,
        `${slug}/${filename}`,
        timeoutMs
      );
      const content = await fallbackRes.text();
      return {
        name: filename,
        url: fallbackUrl,
        content,
        bytes: new TextEncoder().encode(content).byteLength,
        etag: fallbackRes.headers?.get?.("etag") ?? null,
      };
    }

    if (res.status === 404) {
      throw new CliRequestError(
        `Native export "${filename}" for "${slug}" not found at ${origin} (HTTP 404). Run "tonenote search ${slug}" to verify the slug.`,
        404
      );
    }

    throw new CliRequestError(
      `Failed to fetch ${slug}/${filename} (${primaryUrl}): HTTP ${res.status}${res.statusText ? ` ${res.statusText}` : ""}`,
      res.status
    );
  }

  // Pure-static packs bundle bilingual EN+CJK typography guardrails directly;
  // do not append legacy ?cjk=1 query params that static hosts ignore.
  const url = `${origin}/packs/${slug}/${filename}`;
  try {
    const res = await fetchOrThrow(fetchFn, url, `${slug}/${filename}`, timeoutMs);
    const content = await res.text();
    return {
      name: filename,
      url,
      content,
      bytes: new TextEncoder().encode(content).byteLength,
      etag: res.headers?.get?.("etag") ?? null,
    };
  } catch (error) {
    if (error instanceof CliRequestError && error.status === 404) {
      throw new CliRequestError(
        `Design system "${slug}" not found at ${origin} (HTTP 404 on ${filename}). Run "tonenote search ${slug}" to find valid slugs.`,
        404
      );
    }
    throw error;
  }
}

/**
 * @param {{ fetchFn: typeof globalThis.fetch; origin: string; slug: string; etags: string[]; timeoutMs: number }} params
 * @returns {Promise<string | null>}
 */
async function resolveLiveContentHash({ fetchFn, origin, slug, etags, timeoutMs }) {
  /** @type {string | null} */
  let genericFallback = null;
  for (const rawEtag of etags) {
    const parsed = extractContentHashFromEtag(rawEtag);
    if (!parsed) continue;
    if (parsed.kind === "tonenote") {
      return parsed.hash;
    }
    if (!genericFallback) {
      genericFallback = parsed.hash;
    }
  }

  const apiUrl = buildSystemsQueryUrl(origin, { q: slug });
  try {
    const res = await fetchWithTimeout(
      fetchFn,
      apiUrl,
      `content hash for "${slug}"`,
      {
        Accept: "application/json",
        "User-Agent": "tonenote-cli",
      },
      timeoutMs
    );
    if (res.ok) {
      const headerParsed = extractContentHashFromEtag(res.headers?.get?.("etag") ?? null);
      /** @type {{ contentHash?: string } | null} */
      const payload = await res.json().catch(() => null);
      if (payload && typeof payload.contentHash === "string" && payload.contentHash.trim()) {
        return payload.contentHash.trim();
      }
      if (headerParsed?.hash) {
        return headerParsed.hash;
      }
    }
  } catch {
    // Non-fatal: fall back to ETag or null
  }

  return genericFallback;
}

/**
 * @param {{
 *   slug: string;
 *   origin: string;
 *   targetDir: string;
 *   displayDir: string;
 *   format: PullFormat;
 *   cjk: boolean;
 *   scenesSpec: ScenesSpec;
 *   force: boolean;
 *   allowSameSlug?: string | null;
 *   fetchFn: typeof globalThis.fetch;
 *   timeoutMs: number;
 * }} params
 */
async function pullPack({
  slug,
  origin,
  targetDir,
  displayDir,
  format,
  cjk,
  scenesSpec,
  force,
  allowSameSlug = null,
  fetchFn,
  timeoutMs,
}) {
  await ensureDirectoryWritable(targetDir, displayDir, force, allowSameSlug);

  const fileList = FORMAT_FILES[format];
  const requiredFetched = await Promise.all(
    fileList.map((filename) =>
      fetchPackFileWithFallback({
        fetchFn,
        origin,
        slug,
        filename,
        timeoutMs,
      })
    )
  );

  /** @type {FetchedPackFile[]} */
  const optionalFetched =
    format === "all"
      ? (
          await Promise.all(
            OPTIONAL_ALL_FILES.map(async (filename) => {
              const url = `${origin}/packs/${slug}/${filename}`;
              try {
                const res = await fetchWithTimeout(
                  fetchFn,
                  url,
                  `${slug}/${filename}`,
                  {
                    Accept: "*/*",
                    "User-Agent": "tonenote-cli",
                  },
                  timeoutMs
                );
                if (!res.ok) return null;
                const content = await res.text();
                return {
                  name: filename,
                  url,
                  content,
                  bytes: new TextEncoder().encode(content).byteLength,
                  etag: res.headers?.get?.("etag") ?? null,
                };
              } catch {
                return null;
              }
            })
          )
        ).filter(/** @returns {item is FetchedPackFile} */ (item) => item !== null)
      : [];

  /** @type {string[]} */
  const collectedEtags = [
    ...requiredFetched.map((f) => f.etag),
    ...optionalFetched.map((f) => f.etag),
  ].filter(/** @returns {etag is string} */ (etag) => Boolean(etag));

  /** @type {PackManifest | null} */
  let manifest = null;
  const existingPackFile = requiredFetched.find((f) => f.name === "pack.json");
  if (existingPackFile) {
    try {
      manifest = /** @type {PackManifest} */ (JSON.parse(existingPackFile.content));
    } catch {
      manifest = null;
    }
  }

  /** @type {FetchedPackFile[]} */
  let sceneFetched = [];
  if (scenesSpec.mode !== "none") {
    if (!manifest) {
      const packUrl = `${origin}/packs/${slug}/pack.json`;
      try {
        const res = await fetchOrThrow(fetchFn, packUrl, `manifest for "${slug}"`, timeoutMs);
        const etag = res.headers?.get?.("etag") ?? null;
        if (etag) collectedEtags.push(etag);
        manifest = /** @type {PackManifest} */ (await res.json());
      } catch (error) {
        if (error instanceof CliRequestError && error.status === 404) {
          throw new CliRequestError(
            `Design system "${slug}" not found at ${origin} (HTTP 404 on pack.json). Run "tonenote search ${slug}" to find valid slugs.`,
            404
          );
        }
        throw error;
      }
    }

    const rawScenes = Array.isArray(manifest?.scenes) ? manifest.scenes : [];
    /** @type {Array<{ id: string; idLower: string; relPath: string; relPathLower: string; baseLower: string }>} */
    const availableScenes = [];
    for (const scene of rawScenes) {
      if (!scene || scene.id === "primitives" || scene.file === "primitives.tsx") {
        continue;
      }
      const relPath = resolveSafeScenePath(scene, slug);
      const id = (scene.id ?? path.posix.basename(relPath, ".tsx")).trim();
      availableScenes.push({
        id,
        idLower: id.toLowerCase(),
        relPath,
        relPathLower: relPath.toLowerCase(),
        baseLower: path.posix.basename(relPath, ".tsx").toLowerCase(),
      });
    }

    /** @type {typeof availableScenes} */
    let selectedScenes = [];
    if (scenesSpec.mode === "all") {
      selectedScenes = availableScenes;
    } else {
      /** @type {Set<string>} */
      const seenPaths = new Set();
      for (const token of scenesSpec.requested) {
        const normalizedToken = token.replace(/^examples\//, "").replace(/\.tsx$/, "");
        const matched = availableScenes.find(
          (s) =>
            s.idLower === token ||
            s.idLower === normalizedToken ||
            s.relPathLower === token ||
            s.baseLower === normalizedToken
        );
        if (!matched) {
          const availableList =
            availableScenes.length > 0 ? availableScenes.map((s) => s.id).join(", ") : "none";
          throw new CliUsageError(
            `Unknown scene "${token}" for "${slug}". Available scenes: ${availableList}.`
          );
        }
        if (!seenPaths.has(matched.relPath)) {
          seenPaths.add(matched.relPath);
          selectedScenes.push(matched);
        }
      }
    }

    const examplesRoot = path.resolve(targetDir, "examples");
    sceneFetched = await Promise.all(
      selectedScenes.map(async (scene) => {
        const resolvedCandidate = path.resolve(targetDir, scene.relPath);
        if (!resolvedCandidate.startsWith(`${examplesRoot}${path.sep}`)) {
          throw new CliRequestError(
            `Refusing unsafe scene destination "${scene.relPath}" for "${slug}".`
          );
        }
        const url = `${origin}/packs/${slug}/${scene.relPath}`;
        const res = await fetchOrThrow(fetchFn, url, `${slug}/${scene.relPath}`, timeoutMs);
        const content = await res.text();
        const etag = res.headers?.get?.("etag") ?? null;
        if (etag) collectedEtags.push(etag);
        return {
          name: scene.relPath,
          url,
          content,
          bytes: new TextEncoder().encode(content).byteLength,
          etag,
        };
      })
    );
  }

  const fetchedFiles = [...requiredFetched, ...optionalFetched, ...sceneFetched];
  const contentHash = await resolveLiveContentHash({
    fetchFn,
    origin,
    slug,
    etags: collectedEtags,
    timeoutMs,
  });

  await mkdir(targetDir, { recursive: true });
  /** @type {WrittenPackFile[]} */
  const written = await Promise.all(
    fetchedFiles.map(async (file) => {
      const writtenPath = await writeFileAtomically(targetDir, file.name, file.content);
      return {
        name: file.name,
        path: writtenPath,
        url: file.url,
        bytes: file.bytes,
      };
    })
  );

  /** @type {ToneNoteLockfile} */
  const lockData = {
    schemaVersion: LOCKFILE_SCHEMA_VERSION,
    slug,
    origin,
    contentHash,
    format,
    cjk,
    scenes: scenesSpec.normalized,
    pulledAt: new Date().toISOString(),
    files: written.map((f) => f.name),
  };
  const lockfilePath = await writeFileAtomically(
    targetDir,
    LOCKFILE_NAME,
    `${JSON.stringify(lockData, null, 2)}\n`
  );

  const totalBytes = written.reduce((sum, f) => sum + f.bytes, 0);

  return {
    slug,
    origin,
    dir: targetDir,
    displayDir,
    format,
    cjk,
    scenes: scenesSpec.normalized,
    contentHash,
    lockfile: lockfilePath,
    lockData,
    manifest,
    totalFiles: written.length,
    totalBytes,
    files: written,
  };
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handlePull({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote pull <slug>");
  }
  const slug = validateSlug(args[0]);
  const format = options.format;
  validateFormat(format);
  const scenesSpec = parseScenesSpec(options.scenes, format, options.scenesExplicit);

  const origin = normalizeOrigin(options.origin);
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  const result = await pullPack({
    slug,
    origin,
    targetDir,
    displayDir,
    format,
    cjk: options.cjk,
    scenesSpec,
    force: options.force,
    fetchFn,
    timeoutMs,
  });

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          slug: result.slug,
          origin: result.origin,
          dir: result.dir,
          format: result.format,
          cjk: result.cjk,
          scenes: result.scenes,
          contentHash: result.contentHash,
          lockfile: result.lockfile,
          totalFiles: result.totalFiles,
          totalBytes: result.totalBytes,
          files: result.files,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const modeTags = [
    `format=${result.format}`,
    `scenes=${result.scenes}`,
    ...(result.cjk ? ["cjk"] : []),
  ].join(", ");
  const lines = [
    `Pulled ToneNote pack "${result.slug}" (${modeTags}) -> ${displayDir}`,
    "",
    ...result.files.map((f) => `  ✓ ${f.name.padEnd(28)} ${formatBytes(f.bytes)}`),
    `  ✓ ${LOCKFILE_NAME.padEnd(28)} lockfile`,
    "",
    `Total: ${result.totalFiles} file${result.totalFiles === 1 ? "" : "s"} (${formatBytes(result.totalBytes)})`,
    "",
    buildAgentNextStep(result.slug, displayDir, result.format, result.cjk),
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {string | null | undefined} existingContent
 * @param {string} innerBlock
 * @param {UpsertMarkerBlockOptions} [options]
 * @returns {string}
 */
export function upsertMarkerBlock(existingContent, innerBlock, options = {}) {
  const defaultHeader = options.defaultHeader ?? "";
  const fileLabel = options.fileLabel ?? "file";
  const wrapped = `${MARKER_BEGIN}\n${innerBlock.trimEnd()}\n${MARKER_END}`;

  if (existingContent === null || existingContent === undefined) {
    return defaultHeader ? `${defaultHeader.trimEnd()}\n\n${wrapped}\n` : `${wrapped}\n`;
  }

  const beginIdx = existingContent.indexOf(MARKER_BEGIN);
  const endIdx = existingContent.indexOf(MARKER_END);

  if (beginIdx !== -1 || endIdx !== -1) {
    if (beginIdx === -1 || endIdx === -1 || endIdx < beginIdx) {
      throw new CliUsageError(
        `Malformed ToneNote marker block in "${fileLabel}". Ensure both "${MARKER_BEGIN}" and "${MARKER_END}" appear in order.`
      );
    }
    const before = existingContent.slice(0, beginIdx);
    const after = existingContent.slice(endIdx + MARKER_END.length);
    return `${before}${wrapped}${after}`;
  }

  if (existingContent.trim().length === 0) {
    return defaultHeader ? `${defaultHeader.trimEnd()}\n\n${wrapped}\n` : `${wrapped}\n`;
  }

  const trimmedEnd = existingContent.replace(/\s+$/, "");
  return `${trimmedEnd}\n\n${wrapped}\n`;
}

/**
 * @param {string} cwd
 * @param {string | null | undefined} rawAgent
 * @param {boolean} explicit
 * @returns {Promise<AgentTarget[]>}
 */
async function resolveAgentTargets(cwd, rawAgent, explicit) {
  if (explicit) {
    const tokens = (rawAgent ?? "")
      .split(",")
      .map((item) => item.trim().toLowerCase())
      .filter(Boolean);
    if (tokens.length === 0) {
      throw new CliUsageError(
        "Flag --agent requires one or more targets: cursor, claude, antigravity, windsurf, all."
      );
    }
    for (const token of tokens) {
      if (!VALID_AGENTS.has(token)) {
        throw new CliUsageError(
          `Invalid --agent "${token}". Expected one of: cursor, claude, antigravity, windsurf, all.`
        );
      }
    }
    if (tokens.includes("all")) {
      return /** @type {AgentTarget[]} */ ([...ALL_AGENT_TARGETS]);
    }
    return /** @type {AgentTarget[]} */ ([...new Set(tokens)]);
  }

  /** @type {AgentTarget[]} */
  const detected = [];
  if (await pathExists(path.join(cwd, ".cursor"))) {
    detected.push("cursor");
  }
  if (
    (await pathExists(path.join(cwd, "CLAUDE.md"))) ||
    (await pathExists(path.join(cwd, ".claude")))
  ) {
    detected.push("claude");
  }
  if (
    (await pathExists(path.join(cwd, ".agents"))) ||
    (await pathExists(path.join(cwd, ".agent")))
  ) {
    detected.push("antigravity");
  }
  if (
    (await pathExists(path.join(cwd, ".windsurfrules"))) ||
    (await pathExists(path.join(cwd, ".windsurf")))
  ) {
    detected.push("windsurf");
  }

  return detected.length > 0
    ? detected
    : /** @type {AgentTarget[]} */ ([...DEFAULT_AGENT_FALLBACK]);
}

/**
 * @param {{ slug: string; displayName: string; packRelDir: string; origin: string; cjk: boolean; pulledFiles: string[] }} params
 * @returns {string}
 */
function buildAgentGuidanceBlock({ slug, displayName, packRelDir, origin, cjk, pulledFiles }) {
  const hasSkill = pulledFiles.includes("SKILL.md");
  const hasDesign = pulledFiles.includes("DESIGN.md");
  const hasTokens = pulledFiles.includes("tokens.css");
  const hasTailwind = pulledFiles.includes("tailwind-v4.css");
  const hasShadcn = pulledFiles.includes("shadcn-theme.css");
  const hasPrimitives = pulledFiles.includes("primitives.tsx");
  const hasExamples = pulledFiles.some((f) => f.startsWith("examples/"));

  const steps = [];
  if (hasSkill) {
    steps.push(
      `1. Read \`${packRelDir}/SKILL.md\` first for progressive task routing and anti-slop guardrails.`
    );
  }
  if (hasDesign) {
    steps.push(
      `${steps.length + 1}. Follow the color, typography, surface, and WCAG contrast specification in \`${packRelDir}/DESIGN.md\`.`
    );
  }
  if (hasTokens || hasTailwind || hasShadcn) {
    const cssRefs = [
      hasTokens ? `\`${packRelDir}/tokens.css\`` : null,
      hasTailwind ? `\`${packRelDir}/tailwind-v4.css\`` : null,
      hasShadcn ? `\`${packRelDir}/shadcn-theme.css\`` : null,
    ]
      .filter(Boolean)
      .join(", ");
    steps.push(`${steps.length + 1}. Reuse the official design tokens from ${cssRefs}.`);
  }
  if (hasPrimitives || hasExamples) {
    const codeRefs = [
      hasPrimitives ? `\`${packRelDir}/primitives.tsx\`` : null,
      hasExamples ? `\`${packRelDir}/examples/*.tsx\`` : null,
    ]
      .filter(Boolean)
      .join(" and ");
    steps.push(
      `${steps.length + 1}. Reference ${codeRefs} for authentic component & layout structure before inventing new UI.`
    );
  }
  if (steps.length === 0) {
    steps.push(
      `1. Reuse the pulled ToneNote token assets inside \`${packRelDir}/\` (${pulledFiles.join(", ")}).`
    );
  }
  steps.push(
    `${steps.length + 1}. Preserve existing routes, data models, and business logic while applying this visual system.`
  );

  return [
    `## ToneNote Design System: ${displayName} (\`${slug}\`)`,
    "",
    `Active ToneNote context pack located at \`${packRelDir}/\`:`,
    "",
    ...steps,
    "",
    `- Source: \`${origin}/packs/${slug}/SKILL.md\``,
    `- CJK typography guardrails: \`${cjk ? "enabled" : "disabled"}\``,
    `- Refresh pack: \`npx @tonenote/cli update ${slug}\``,
  ].join("\n");
}

/**
 * @param {string} agent
 * @param {string} slug
 * @param {string} displayName
 * @param {string} packRelDir
 * @returns {{ relPath: string; defaultHeader: string }}
 */
function getAgentFileSpec(agent, slug, displayName, packRelDir) {
  if (agent === "cursor") {
    return {
      relPath: `.cursor/rules/tonenote-${slug}.mdc`,
      defaultHeader: [
        "---",
        `description: ToneNote design system rules for ${displayName} (${slug})`,
        "globs:",
        "alwaysApply: false",
        "---",
      ].join("\n"),
    };
  }
  if (agent === "claude") {
    return {
      relPath: "CLAUDE.md",
      defaultHeader: "",
    };
  }
  if (agent === "antigravity") {
    return {
      relPath: `.agents/skills/tonenote-${slug}/SKILL.md`,
      defaultHeader: [
        "---",
        `name: tonenote-${slug}`,
        `description: Apply the ToneNote ${displayName} (${slug}) design system context pack (${packRelDir}/) when building or styling UI.`,
        "---",
      ].join("\n"),
    };
  }
  if (agent === "windsurf") {
    return {
      relPath: ".windsurfrules",
      defaultHeader: "",
    };
  }
  throw new CliUsageError(`Unsupported agent target "${agent}".`);
}

/**
 * @param {{
 *   cwd: string;
 *   agent: AgentTarget;
 *   slug: string;
 *   displayName: string;
 *   packRelDir: string;
 *   origin: string;
 *   cjk: boolean;
 *   pulledFiles: string[];
 * }} params
 * @returns {Promise<{ agent: AgentTarget; file: string; path: string; action: "created" | "updated" | "unchanged" }>}
 */
async function writeAgentIntegration({
  cwd,
  agent,
  slug,
  displayName,
  packRelDir,
  origin,
  cjk,
  pulledFiles,
}) {
  const spec = getAgentFileSpec(agent, slug, displayName, packRelDir);
  const fullPath = path.resolve(cwd, spec.relPath);
  let existing = null;
  try {
    existing = await readFile(fullPath, "utf8");
  } catch (error) {
    if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
      throw error;
    }
  }

  const innerBlock = buildAgentGuidanceBlock({
    slug,
    displayName,
    packRelDir,
    origin,
    cjk,
    pulledFiles,
  });
  const nextContent = upsertMarkerBlock(existing, innerBlock, {
    defaultHeader: spec.defaultHeader,
    fileLabel: spec.relPath,
  });

  if (existing === nextContent) {
    return {
      agent,
      file: spec.relPath,
      path: fullPath,
      action: "unchanged",
    };
  }

  await writeFileAtomically(cwd, spec.relPath, nextContent);
  return {
    agent,
    file: spec.relPath,
    path: fullPath,
    action: existing === null ? "created" : "updated",
  };
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleInit({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote init <slug>");
  }
  const slug = validateSlug(args[0]);
  const format = options.format;
  validateFormat(format);
  const scenesSpec = parseScenesSpec(options.scenes, format, options.scenesExplicit);
  const agents = await resolveAgentTargets(cwd, options.agent, options.agentExplicit);

  const origin = normalizeOrigin(options.origin);
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  const pullResult = await pullPack({
    slug,
    origin,
    targetDir,
    displayDir,
    format,
    cjk: options.cjk,
    scenesSpec,
    force: options.force,
    allowSameSlug: slug,
    fetchFn,
    timeoutMs,
  });

  const displayName = pullResult.manifest?.name?.en ?? slug;
  const packRelDir = toPosixDisplayPath(displayDir);
  const pulledFiles = pullResult.files.map((f) => f.name);

  const agentResults = [];
  for (const agent of agents) {
    const res = await writeAgentIntegration({
      cwd,
      agent,
      slug,
      displayName,
      packRelDir,
      origin,
      cjk: options.cjk,
      pulledFiles,
    });
    agentResults.push(res);
  }

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          slug: pullResult.slug,
          origin: pullResult.origin,
          dir: pullResult.dir,
          format: pullResult.format,
          cjk: pullResult.cjk,
          scenes: pullResult.scenes,
          contentHash: pullResult.contentHash,
          lockfile: pullResult.lockfile,
          totalFiles: pullResult.totalFiles,
          totalBytes: pullResult.totalBytes,
          files: pullResult.files,
          agents: agentResults,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines = [
    `Initialized ToneNote pack "${pullResult.slug}" -> ${displayDir} (${pullResult.totalFiles} files, ${formatBytes(pullResult.totalBytes)})`,
    "",
    "Agent Integrations:",
    ...agentResults.map((a) => `  ✓ ${a.agent.padEnd(13)} ${a.file} (${a.action})`),
    "",
    `Tip: run "tonenote status" to check for updates or "tonenote update ${pullResult.slug}" to refresh.`,
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {string} cwd
 * @param {string | null | undefined} dirOption
 * @returns {Promise<Array<{ dir: string; displayDir: string; lockPath: string; lock: Partial<ToneNoteLockfile> }>>}
 */
async function discoverLockfiles(cwd, dirOption) {
  const baseRel = dirOption ?? ".tonenote";
  const basePath = path.resolve(cwd, baseRel);

  let baseStat;
  try {
    baseStat = await stat(basePath);
  } catch (error) {
    if (error && typeof error === "object" && "code" in error && error.code === "ENOENT") {
      return [];
    }
    throw error;
  }

  if (!baseStat.isDirectory()) {
    throw new CliUsageError(`Path "${baseRel}" exists and is not a directory.`);
  }

  const found = [];

  // Support pointing --dir directly at a single pulled pack directory
  const directLock = await readLockfileOrNull(basePath);
  if (directLock) {
    found.push({
      dir: basePath,
      displayDir: toPosixDisplayPath(path.relative(cwd, basePath) || "."),
      lockPath: directLock.lockPath,
      lock: directLock.data,
    });
    return found;
  }

  const entries = await readdir(basePath, { withFileTypes: true });
  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const subDir = path.join(basePath, entry.name);
    const lockInfo = await readLockfileOrNull(subDir);
    if (!lockInfo) continue;
    found.push({
      dir: subDir,
      displayDir: toPosixDisplayPath(path.relative(cwd, subDir) || entry.name),
      lockPath: lockInfo.lockPath,
      lock: lockInfo.data,
    });
  }

  found.sort((a, b) => {
    const slugCmp = (a.lock.slug ?? "").localeCompare(b.lock.slug ?? "");
    if (slugCmp !== 0) return slugCmp;
    return a.displayDir.localeCompare(b.displayDir);
  });

  return found;
}

/**
 * @param {Array<{ slug: string; status: string; format: string; cjk: boolean; localHash: string | null; remoteHash: string | null; displayDir: string }>} rows
 * @returns {string}
 */
function formatStatusTable(rows) {
  const headers = {
    slug: "SLUG",
    status: "STATUS",
    format: "FORMAT",
    localHash: "LOCAL",
    remoteHash: "REMOTE",
    dir: "DIR",
  };

  const displayRows = rows.map((r) => ({
    slug: r.slug,
    status: r.status,
    format: r.cjk ? `${r.format} (cjk)` : r.format,
    localHash: r.localHash ? truncateText(r.localHash, 14) : "-",
    remoteHash: r.remoteHash ? truncateText(r.remoteHash, 14) : "-",
    dir: r.displayDir,
  }));

  const widths = {
    slug: Math.max(headers.slug.length, ...displayRows.map((r) => r.slug.length)),
    status: Math.max(headers.status.length, ...displayRows.map((r) => r.status.length)),
    format: Math.max(headers.format.length, ...displayRows.map((r) => r.format.length)),
    localHash: Math.max(headers.localHash.length, ...displayRows.map((r) => r.localHash.length)),
    remoteHash: Math.max(headers.remoteHash.length, ...displayRows.map((r) => r.remoteHash.length)),
    dir: Math.max(headers.dir.length, ...displayRows.map((r) => r.dir.length)),
  };

  /** @param {{ slug: string; status: string; format: string; localHash: string; remoteHash: string; dir: string }} r */
  const formatRow = (r) =>
    [
      r.slug.padEnd(widths.slug),
      r.status.padEnd(widths.status),
      r.format.padEnd(widths.format),
      r.localHash.padEnd(widths.localHash),
      r.remoteHash.padEnd(widths.remoteHash),
      r.dir.padEnd(widths.dir),
    ].join("  ");

  const separator = [
    "-".repeat(widths.slug),
    "-".repeat(widths.status),
    "-".repeat(widths.format),
    "-".repeat(widths.localHash),
    "-".repeat(widths.remoteHash),
    "-".repeat(widths.dir),
  ].join("  ");

  return [formatRow(headers), separator, ...displayRows.map(formatRow)].join("\n");
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleStatus({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  const slugFilter = args.length > 0 ? validateSlug(args[0]) : null;
  const discovered = await discoverLockfiles(cwd, options.dir);
  const targets = slugFilter
    ? discovered.filter((entry) => entry.lock.slug === slugFilter)
    : discovered;

  if (targets.length === 0) {
    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            total: 0,
            upToDate: 0,
            outdated: 0,
            unknown: 0,
            packs: [],
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    const scanLabel = options.dir ?? ".tonenote";
    if (slugFilter) {
      stdout(
        `No tracked ToneNote pack "${slugFilter}" found in ${scanLabel}. Run "tonenote pull ${slugFilter}" first.\n`
      );
    } else {
      stdout(
        `No tracked ToneNote packs found in ${scanLabel}. Run "tonenote pull <slug>" or "tonenote init <slug>" first.\n`
      );
    }
    return 0;
  }

  const originOverride = options.originExplicit ? normalizeOrigin(options.origin) : null;
  const uniqueOrigins = [
    ...new Set(
      targets.map((t) => originOverride ?? normalizeOrigin(t.lock.origin || DEFAULT_ORIGIN))
    ),
  ];

  /** @type {Map<string, { remoteHash: string | null; slugs: Set<string> | null }>} */
  const liveByOrigin = new Map();
  await Promise.all(
    uniqueOrigins.map(async (origin) => {
      const url = buildSystemsQueryUrl(origin, {});
      const res = await fetchOrThrow(fetchFn, url, `live catalog at ${origin}`, timeoutMs);
      /** @type {{ contentHash?: string; systems?: Array<{ slug: string }> }} */
      let payload;
      try {
        payload = await res.json();
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new CliRequestError(`Invalid JSON received from ${url}: ${detail}`, res.status);
      }
      const etagHash = extractContentHashFromEtag(res.headers?.get?.("etag") ?? null)?.hash ?? null;
      const remoteHash =
        typeof payload?.contentHash === "string" && payload.contentHash.trim()
          ? payload.contentHash.trim()
          : etagHash;
      const slugs = Array.isArray(payload?.systems)
        ? new Set(payload.systems.map((s) => s.slug))
        : null;
      liveByOrigin.set(origin, { remoteHash, slugs });
    })
  );

  const packs = targets.map((entry) => {
    const slug = entry.lock.slug ?? "";
    const origin = originOverride ?? normalizeOrigin(entry.lock.origin || DEFAULT_ORIGIN);
    const live = liveByOrigin.get(origin) ?? { remoteHash: null, slugs: null };
    const localHash =
      typeof entry.lock.contentHash === "string" && entry.lock.contentHash.trim()
        ? entry.lock.contentHash.trim()
        : null;
    const remoteHash = live.remoteHash;

    let status = "unknown";
    if (live.slugs && !live.slugs.has(slug)) {
      status = "missing-upstream";
    } else if (localHash && remoteHash) {
      status = localHash === remoteHash ? "up-to-date" : "outdated";
    }

    return {
      slug,
      dir: entry.dir,
      displayDir: entry.displayDir,
      origin,
      format: entry.lock.format ?? "all",
      cjk: Boolean(entry.lock.cjk),
      scenes: entry.lock.scenes ?? "all",
      pulledAt: entry.lock.pulledAt ?? null,
      localHash,
      remoteHash,
      status,
    };
  });

  const upToDate = packs.filter((p) => p.status === "up-to-date").length;
  const outdated = packs.filter((p) => p.status === "outdated").length;
  const unknown = packs.length - upToDate - outdated;

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          total: packs.length,
          upToDate,
          outdated,
          unknown,
          packs,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  stdout(
    `ToneNote Pack Status (${packs.length} tracked: ${upToDate} up-to-date, ${outdated} outdated${unknown > 0 ? `, ${unknown} other` : ""})\n\n`
  );
  stdout(`${formatStatusTable(packs)}\n`);
  if (outdated > 0) {
    stdout(`\nTip: run "tonenote update" to refresh outdated pack${outdated === 1 ? "" : "s"}.\n`);
  }
  return 0;
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
async function handleUpdate({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
  const slugFilter = args.length > 0 ? validateSlug(args[0]) : null;
  if (options.formatExplicit) {
    validateFormat(options.format);
  }

  const discovered = await discoverLockfiles(cwd, options.dir);
  const targets = slugFilter
    ? discovered.filter((entry) => entry.lock.slug === slugFilter)
    : discovered;

  if (targets.length === 0) {
    if (slugFilter) {
      throw new CliUsageError(
        `No tracked ToneNote pack found for "${slugFilter}". Run "tonenote pull ${slugFilter}" first.`
      );
    }
    if (options.json) {
      stdout(`${JSON.stringify({ total: 0, packs: [] }, null, 2)}\n`);
      return 0;
    }
    const scanLabel = options.dir ?? ".tonenote";
    stdout(`No tracked ToneNote packs found in ${scanLabel}. Nothing to update.\n`);
    return 0;
  }

  const updated = [];
  for (const entry of targets) {
    const slug = validateSlug(entry.lock.slug ?? "");
    const origin = options.originExplicit
      ? normalizeOrigin(options.origin)
      : normalizeOrigin(entry.lock.origin || DEFAULT_ORIGIN);
    const format = options.formatExplicit ? options.format : entry.lock.format || "all";
    validateFormat(format);
    const cjk = options.cjk ? true : Boolean(entry.lock.cjk);
    const recordedScenes = entry.lock.scenes;
    const scenesSpec = options.scenesExplicit
      ? parseScenesSpec(options.scenes, format, true)
      : parseScenesSpec(recordedScenes ?? null, format, recordedScenes !== undefined);

    const previousHash =
      typeof entry.lock.contentHash === "string" && entry.lock.contentHash.trim()
        ? entry.lock.contentHash.trim()
        : null;

    const pullResult = await pullPack({
      slug,
      origin,
      targetDir: entry.dir,
      displayDir: entry.displayDir,
      format,
      cjk,
      scenesSpec,
      force: true,
      fetchFn,
      timeoutMs,
    });

    updated.push({
      slug: pullResult.slug,
      dir: pullResult.dir,
      displayDir: pullResult.displayDir,
      origin: pullResult.origin,
      format: pullResult.format,
      cjk: pullResult.cjk,
      scenes: pullResult.scenes,
      previousHash,
      contentHash: pullResult.contentHash,
      changed: previousHash !== pullResult.contentHash,
      lockfile: pullResult.lockfile,
      totalFiles: pullResult.totalFiles,
      totalBytes: pullResult.totalBytes,
      files: pullResult.files,
    });
  }

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          total: updated.length,
          packs: updated,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines = [
    `Updated ${updated.length} ToneNote pack${updated.length === 1 ? "" : "s"}:`,
    "",
    ...updated.map((p) => {
      const hashNote =
        p.previousHash && p.contentHash
          ? p.changed
            ? `${p.previousHash} -> ${p.contentHash}`
            : `unchanged (${p.contentHash})`
          : p.contentHash
            ? p.contentHash
            : "refreshed";
      const tags = [`format=${p.format}`, `scenes=${p.scenes}`, ...(p.cjk ? ["cjk"] : [])].join(
        ", "
      );
      return `  ✓ ${p.slug.padEnd(20)} ${p.totalFiles} files (${formatBytes(p.totalBytes)}) · ${tags} · ${hashNote}`;
    }),
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

const LIVE_SKILL_NAME = "tone-ui";

/**
 * @param {string} filePath
 * @param {string} content
 * @returns {Promise<void>}
 */
async function atomicWriteUtf8(filePath, content) {
  await mkdir(path.dirname(filePath), { recursive: true });
  const tmpPath = `${filePath}.tmp-${process.pid}-${Date.now()}`;
  await writeFile(tmpPath, content, "utf8");
  await rename(tmpPath, filePath);
}

/**
 * @param {string} filePath
 * @returns {Promise<string | null>}
 */
async function readUtf8IfExists(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

/**
 * @param {string} homeDir
 * @param {string | undefined} overrideCacheDir
 * @returns {string}
 */
function resolveSkillCacheDir(homeDir, overrideCacheDir) {
  if (overrideCacheDir && overrideCacheDir.trim()) {
    return path.resolve(overrideCacheDir.trim());
  }
  const xdg = process.env.XDG_CACHE_HOME;
  if (xdg && xdg.trim() && homeDir === os.homedir()) {
    return path.join(xdg.trim(), LIVE_SKILL_NAME);
  }
  return path.join(homeDir, ".cache", LIVE_SKILL_NAME);
}

/**
 * @param {string} cacheDir
 * @returns {Promise<{
 *   schemaVersion: number;
 *   origin: string;
 *   lastSyncAt: string | null;
 *   contentHash: string | null;
 *   entries: Record<string, { url?: string; etag?: string | null; bytes?: number; updatedAt?: string; checkedAt?: string }>;
 * }>}
 */
async function loadSkillCacheState(cacheDir) {
  const raw = await readUtf8IfExists(path.join(cacheDir, "state.json"));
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
    const parsed = JSON.parse(raw);
    return {
      schemaVersion: 1,
      origin: typeof parsed.origin === "string" ? parsed.origin : DEFAULT_ORIGIN,
      lastSyncAt: typeof parsed.lastSyncAt === "string" ? parsed.lastSyncAt : null,
      contentHash: typeof parsed.contentHash === "string" ? parsed.contentHash : null,
      entries:
        parsed.entries && typeof parsed.entries === "object" && !Array.isArray(parsed.entries)
          ? parsed.entries
          : {},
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

/**
 * @param {{
 *   fetchFn: typeof globalThis.fetch;
 *   url: string;
 *   label: string;
 *   destPath: string;
 *   state: Awaited<ReturnType<typeof loadSkillCacheState>>;
 *   key: string;
 *   timeoutMs: number;
 *   executable?: boolean;
 * }} params
 * @returns {Promise<{ status: "updated" | "not-modified"; text: string; etag: string | null }>}
 */
async function syncSkillArtifact({
  fetchFn,
  url,
  label,
  destPath,
  state,
  key,
  timeoutMs,
  executable = false,
}) {
  const prev = state.entries[key] ?? {};
  const existing = await readUtf8IfExists(destPath);
  /** @type {Record<string, string>} */
  const headers = {
    Accept: "*/*",
    "User-Agent": "tonenote-cli",
  };
  if (prev.etag && existing !== null) {
    headers["If-None-Match"] = prev.etag;
  }

  const response = await fetchWithTimeout(fetchFn, url, label, headers, timeoutMs);
  if (response.status === 304 && existing !== null) {
    state.entries[key] = {
      ...prev,
      url,
      checkedAt: new Date().toISOString(),
    };
    return { status: "not-modified", text: existing, etag: prev.etag ?? null };
  }
  if (!response.ok) {
    throw new CliRequestError(
      `Failed to fetch ${label} (${url}): HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
      response.status
    );
  }
  const text = await response.text();
  const etag = response.headers.get("etag");
  await atomicWriteUtf8(destPath, text);
  if (executable) {
    try {
      await chmod(destPath, 0o755);
    } catch {
      // Ignore chmod errors on filesystems without POSIX mode bits.
    }
  }
  state.entries[key] = {
    url,
    etag,
    bytes: Buffer.byteLength(text, "utf8"),
    updatedAt: new Date().toISOString(),
    checkedAt: new Date().toISOString(),
  };
  return { status: "updated", text, etag };
}

/**
 * @param {string} homeDir
 * @param {string} canonicalDir
 * @returns {Promise<string[]>}
 */
async function linkDetectedGlobalSkillRoots(homeDir, canonicalDir) {
  const agentRoots = [
    path.join(homeDir, ".claude"),
    path.join(homeDir, ".cursor"),
    path.join(homeDir, ".codex"),
    path.join(homeDir, ".gemini", "antigravity"),
  ];
  /** @type {string[]} */
  const linked = [];
  for (const agentRoot of agentRoots) {
    if (!(await pathExists(agentRoot))) continue;
    const skillsParent = path.join(agentRoot, "skills");
    const targetLink = path.join(skillsParent, LIVE_SKILL_NAME);
    if (path.resolve(targetLink) === path.resolve(canonicalDir)) continue;
    await mkdir(skillsParent, { recursive: true });
    let existingKind = null;
    try {
      const info = await lstat(targetLink);
      existingKind = info.isSymbolicLink() ? "symlink" : info.isDirectory() ? "dir" : "file";
    } catch {
      existingKind = null;
    }
    if (existingKind === "symlink" || existingKind === "file") {
      await rm(targetLink, { force: true });
    } else if (existingKind === "dir") {
      const backup = `${targetLink}.bak.${Date.now()}`;
      await rename(targetLink, backup);
    }
    try {
      await symlink(canonicalDir, targetLink);
      linked.push(targetLink);
    } catch {
      // Fallback to copy on platforms restricting symlinks.
      const skillMd = await readFile(path.join(canonicalDir, "SKILL.md"), "utf8");
      const scriptJs = await readFile(path.join(canonicalDir, "scripts", "tone.mjs"), "utf8");
      await atomicWriteUtf8(path.join(targetLink, "SKILL.md"), skillMd);
      await atomicWriteUtf8(path.join(targetLink, "scripts", "tone.mjs"), scriptJs);
      linked.push(targetLink);
    }
  }
  return linked;
}

/**
 * @param {{
 *   args: string[];
 *   options: ParsedCliOptions;
 *   fetchFn: typeof globalThis.fetch;
 *   cwd: string;
 *   homeDir: string;
 *   cacheDir?: string;
 *   stdout: (text: string) => void;
 *   timeoutMs: number;
 * }} ctx
 * @returns {Promise<number>}
 */
async function handleSkill({ args, options, fetchFn, cwd, homeDir, cacheDir, stdout, timeoutMs }) {
  const subcommand = (args[0] ?? "status").trim().toLowerCase();
  if (subcommand !== "install" && subcommand !== "sync" && subcommand !== "status") {
    throw new CliUsageError(
      `Unknown skill subcommand "${subcommand}". Expected one of: install, sync, status.`
    );
  }

  const origin = normalizeOrigin(options.origin);
  const resolvedHome = path.resolve(homeDir);
  const isCustomDir = Boolean(options.dir && !options.global);
  const skillDir = isCustomDir
    ? path.resolve(cwd, /** @type {string} */ (options.dir))
    : path.join(resolvedHome, ".agents", "skills", LIVE_SKILL_NAME);
  const resolvedCacheDir = resolveSkillCacheDir(resolvedHome, cacheDir);
  const state = await loadSkillCacheState(resolvedCacheDir);

  if (subcommand === "status") {
    const skillMdExists = await pathExists(path.join(skillDir, "SKILL.md"));
    const scriptExists = await pathExists(path.join(skillDir, "scripts", "tone.mjs"));
    const installed = skillMdExists && scriptExists;
    const indexUrl = `${origin}/.well-known/skills/index.json`;
    let remoteHash = null;
    let remoteVersion = null;
    try {
      const index = await fetchJson(fetchFn, indexUrl, "skills index", timeoutMs);
      if (index && typeof index.contentHash === "string") {
        remoteHash = index.contentHash;
      }
      if (index && typeof index.version === "string") {
        remoteVersion = index.version;
      }
    } catch {
      remoteHash = null;
    }

    const statusLabel = !installed
      ? "not-installed"
      : remoteHash && state.contentHash && remoteHash !== state.contentHash
        ? "outdated"
        : "up-to-date";

    const report = {
      installed,
      status: statusLabel,
      skillDir,
      cacheDir: resolvedCacheDir,
      origin,
      contentHash: state.contentHash,
      remoteHash,
      remoteVersion,
      lastSyncAt: state.lastSyncAt,
    };

    if (options.json) {
      stdout(`${JSON.stringify(report, null, 2)}\n`);
      return 0;
    }

    stdout(
      [
        `Tone UI Live-Sync Skill (${statusLabel})`,
        `  Skill dir:    ${skillDir}`,
        `  Cache dir:    ${resolvedCacheDir}`,
        `  SSOT origin:  ${origin}`,
        `  Synced hash:  ${state.contentHash ?? "(not synced yet)"}`,
        `  Remote hash:  ${remoteHash ?? "(unavailable)"}`,
        `  Last sync:    ${state.lastSyncAt ?? "(never)"}`,
        "",
      ].join("\n")
    );
    return 0;
  }

  const skillMdPath = path.join(skillDir, "SKILL.md");
  const scriptPath = path.join(skillDir, "scripts", "tone.mjs");
  // Pure-static /packs/tone/SKILL.md embeds EN+CJK rules directly (no ?cjk=1 query string).
  const cachedSkillFile = path.join(resolvedCacheDir, "SKILL.md");
  const cachedLlmsFile = path.join(resolvedCacheDir, "llms.txt");
  const cachedManifestFile = path.join(resolvedCacheDir, "manifest.json");

  const previousHash = state.contentHash;
  const [bootstrapSkill, bootstrapScript, packSkill, llmsRes, manifestRes] = await Promise.all([
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/.well-known/skills/${LIVE_SKILL_NAME}/SKILL.md`,
      label: "bootstrap SKILL.md",
      destPath: skillMdPath,
      state,
      key: "bootstrap-skill",
      timeoutMs,
    }),
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/.well-known/skills/${LIVE_SKILL_NAME}/scripts/tone.mjs`,
      label: "tone.mjs sync script",
      destPath: scriptPath,
      state,
      key: "bootstrap-script",
      timeoutMs,
      executable: true,
    }),
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/packs/tone/SKILL.md`,
      label: "live SKILL.md constitution",
      destPath: cachedSkillFile,
      state,
      key: "pack-skill",
      timeoutMs,
    }),
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/r/tone/llms.txt`,
      label: "llms.txt index",
      destPath: cachedLlmsFile,
      state,
      key: "llms-txt",
      timeoutMs,
    }),
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/r/tone/manifest.json`,
      label: "manifest.json",
      destPath: cachedManifestFile,
      state,
      key: "manifest-json",
      timeoutMs,
    }),
  ]);

  let nextHash = previousHash;
  try {
    const parsedManifest = JSON.parse(manifestRes.text);
    if (parsedManifest && typeof parsedManifest.contentHash === "string") {
      nextHash = parsedManifest.contentHash;
    }
  } catch {
    // Keep previous hash if manifest JSON does not expose contentHash.
  }

  state.origin = origin;
  state.contentHash = nextHash;
  state.lastSyncAt = new Date().toISOString();
  await atomicWriteUtf8(
    path.join(resolvedCacheDir, "state.json"),
    `${JSON.stringify(state, null, 2)}\n`
  );

  /** @type {string[]} */
  let linkedPaths = [];
  if (subcommand === "install" && !isCustomDir) {
    linkedPaths = await linkDetectedGlobalSkillRoots(resolvedHome, skillDir);
  }

  const summary = {
    action: subcommand,
    skillDir,
    cacheDir: resolvedCacheDir,
    origin,
    cjk: options.cjk,
    previousHash,
    contentHash: nextHash,
    linkedPaths,
    statuses: {
      bootstrapSkill: bootstrapSkill.status,
      bootstrapScript: bootstrapScript.status,
      packSkill: packSkill.status,
      llms: llmsRes.status,
      manifest: manifestRes.status,
    },
  };

  if (options.json) {
    stdout(`${JSON.stringify(summary, null, 2)}\n`);
    return 0;
  }

  const actionTitle = subcommand === "install" ? "Installed" : "Synced";
  const allUnchanged = Object.values(summary.statuses).every((s) => s === "not-modified");
  stdout(
    [
      `${actionTitle} Tone UI Live-Sync Skill (${allUnchanged ? "304 unchanged" : (nextHash ?? "200 synced")}):`,
      `  Skill dir:    ${skillDir}`,
      `  Cache dir:    ${resolvedCacheDir}`,
      `  SSOT origin:  ${origin}`,
      ...(linkedPaths.length > 0 ? [`  Linked roots: ${linkedPaths.join(", ")}`] : []),
      "",
    ].join("\n")
  );
  return 0;
}

/**
 * @param {string[]} argv
 * @param {CliRuntime} [runtime]
 * @returns {Promise<number>}
 */
export async function runCli(argv, runtime = {}) {
  const fetchFn = runtime.fetch ?? globalThis.fetch;
  const cwd = runtime.cwd ?? process.cwd();
  const homeDir = runtime.homeDir ?? os.homedir();
  const cacheDir = runtime.cacheDir;
  const stdout = runtime.stdout ?? ((text) => process.stdout.write(text));
  const stderr = runtime.stderr ?? ((text) => process.stderr.write(text));

  if (typeof fetchFn !== "function") {
    stderr("Error: Global fetch API is unavailable. Please upgrade to Node.js >= 18.\n");
    return 1;
  }

  try {
    const parsed = parseArgs(argv);
    const { command, args, options } = parsed;
    const timeoutMs = options.timeoutMs ?? runtime.timeoutMs ?? DEFAULT_FETCH_TIMEOUT_MS;

    if (options.version && !command) {
      const version = await resolvePackageVersion(runtime.version);
      stdout(`@tonenote/cli v${version}\n`);
      return 0;
    }

    if (!command || command === "help") {
      if (command === "help" && args[0]) {
        const subHelp = formatCommandHelp(args[0]);
        if (subHelp) {
          stdout(subHelp);
          return 0;
        }
      }
      const version = await resolvePackageVersion(runtime.version);
      stdout(formatRootHelp(version));
      return 0;
    }

    if (options.help) {
      const subHelp = formatCommandHelp(command);
      if (subHelp) {
        stdout(subHelp);
        return 0;
      }
      const version = await resolvePackageVersion(runtime.version);
      stdout(formatRootHelp(version));
      return 0;
    }

    if (command === "list") {
      return await handleList({ options, fetchFn, stdout, timeoutMs });
    }
    if (command === "search") {
      return await handleSearch({ args, options, fetchFn, stdout, timeoutMs });
    }
    if (command === "info") {
      return await handleInfo({ args, options, fetchFn, stdout, timeoutMs });
    }
    if (command === "add") {
      return await handleAdd({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "skill") {
      return await handleSkill({
        args,
        options,
        fetchFn,
        cwd,
        homeDir,
        cacheDir,
        stdout,
        timeoutMs,
      });
    }
    if (command === "pull") {
      return await handlePull({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "init") {
      return await handleInit({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "status") {
      return await handleStatus({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }
    if (command === "update") {
      return await handleUpdate({ args, options, fetchFn, cwd, stdout, timeoutMs });
    }

    stderr(`Error: Unknown command "${command}". Run "tonenote --help" for usage.\n`);
    return 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr(`Error: ${message}\n`);
    return 1;
  }
}
