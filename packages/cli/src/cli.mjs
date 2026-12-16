import { createHash, randomBytes } from "node:crypto";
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
export const MAX_HTTP_RESPONSE_BYTES = 10 * 1024 * 1024;
export const MAX_ARRAY_INDEX = 10_000;

/**
 * @typedef {import("./cli.d.mts").PullFormat} PullFormat
 * @typedef {import("./cli.d.mts").AgentTarget} AgentTarget
 * @typedef {import("./cli.d.mts").InitAgentTarget} InitAgentTarget
 * @typedef {import("./cli.d.mts").InitAgentDestination} InitAgentDestination
 * @typedef {import("./cli.d.mts").ToneNoteLockfile} ToneNoteLockfile
 * @typedef {import("./cli.d.mts").CliRuntime} CliRuntime
 * @typedef {import("./cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("./cli.d.mts").UpsertMarkerBlockOptions} UpsertMarkerBlockOptions
 * @typedef {import("./cli.d.mts").DetectedCodingAgentName} DetectedCodingAgentName
 * @typedef {import("./cli.d.mts").DetectCodingAgentOptions} DetectCodingAgentOptions
 * @typedef {import("./cli.d.mts").CodingAgentDetection} CodingAgentDetection
 * @typedef {import("./cli.d.mts").InitAgentLang} InitAgentLang
 * @typedef {import("./cli.d.mts").GenUiPromptFormat} GenUiPromptFormat
 * @typedef {import("./cli.d.mts").GenUiPromptMode} GenUiPromptMode
 * @typedef {import("./cli.d.mts").GenUiCatalogComponentSchema} GenUiCatalogComponentSchema
 * @typedef {import("./cli.d.mts").GenUiCatalogActionSchema} GenUiCatalogActionSchema
 * @typedef {import("./cli.d.mts").GenUiCatalogSchema} GenUiCatalogSchema
 * @typedef {import("./cli.d.mts").GenUiCatalogInput} GenUiCatalogInput
 * @typedef {import("./cli.d.mts").CompileGenUiPromptOptions} CompileGenUiPromptOptions
 * @typedef {import("./cli.d.mts").CompiledGenUiPrompt} CompiledGenUiPrompt
 * @typedef {import("./cli.d.mts").GenUiValidationCode} GenUiValidationCode
 * @typedef {import("./cli.d.mts").GenUiValidationIssue} GenUiValidationIssue
 * @typedef {import("./cli.d.mts").GenUiValidationReport} GenUiValidationReport
 * @typedef {import("./cli.d.mts").ValidateGenUiOptions} ValidateGenUiOptions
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

/** @type {readonly InitAgentTarget[]} */
export const INIT_HOST_TARGETS = [
  "agents",
  "claude",
  "cursor",
  "codex",
  "antigravity",
  "windsurf",
  "cline",
  "roo",
  "opencode",
  "auto",
  "all",
];

/** @type {Set<string>} */
export const VALID_AGENTS = new Set(INIT_HOST_TARGETS);

/** @type {readonly string[]} */
export const GLOBAL_SKILL_HOST_ROOTS = [
  ".claude",
  ".cursor",
  ".codex",
  ".gemini/antigravity",
  ".gemini/config",
  ".codeium/windsurf",
  ".windsurf",
  ".cline",
  ".roo",
  ".config/opencode",
  ".opencode",
];

/**
 * Single-source host detection table mirrored 1:1 with `packages/core/src/hosts.ts`
 * so `init` and `init-agent` share identical project & global host probing rules.
 * @type {ReadonlyArray<{ dest: InitAgentDestination; projectRelPaths: readonly string[]; homeRelPaths: readonly string[] }>}
 */
const HOST_DETECTION_SPECS = [
  {
    dest: "cursor",
    projectRelPaths: [".cursor"],
    homeRelPaths: [".cursor"],
  },
  {
    dest: "claude",
    projectRelPaths: [".claude", "CLAUDE.md"],
    homeRelPaths: [".claude"],
  },
  {
    dest: "windsurf",
    projectRelPaths: [".windsurf", ".windsurfrules"],
    homeRelPaths: [".codeium/windsurf", ".windsurf"],
  },
  {
    dest: "agents",
    projectRelPaths: ["AGENTS.md", ".agents", ".agent", ".codex", ".cline", ".roo", ".opencode"],
    homeRelPaths: [
      ".agents",
      ".codex",
      ".gemini/antigravity",
      ".gemini/config",
      ".cline",
      ".roo",
      ".config/opencode",
      ".opencode",
    ],
  },
];

/** @type {readonly AgentTarget[]} */
export const ALL_AGENT_TARGETS = ["cursor", "claude", "antigravity", "windsurf", "agents"];
/** @type {readonly AgentTarget[]} */
export const DEFAULT_AGENT_FALLBACK = ["cursor", "claude"];

export const LOCKFILE_NAME = ".tonenote-lock.json";
export const LOCKFILE_SCHEMA_VERSION = 1;
export const MARKER_BEGIN = "<!-- tonenote:begin -->";
export const MARKER_END = "<!-- tonenote:end -->";
export const TONE_UI_MARKER_START = "<!-- tone-ui:start -->";
export const TONE_UI_MARKER_END = "<!-- tone-ui:end -->";
export const MAX_SPEC_DEPTH = 32;
export const MAX_RENDER_NODES = 500;

/** @type {ReadonlyArray<{ envKey: string; agent: Exclude<DetectedCodingAgentName, "ci" | "non-tty" | null> }>} */
const CODING_AGENT_ENV_SIGNALS = [
  { envKey: "CLAUDE_CODE", agent: "claude-code" },
  { envKey: "CLAUDECODE", agent: "claude-code" },
  { envKey: "CODEX", agent: "codex" },
  { envKey: "OPENAI_CODEX", agent: "codex" },
  { envKey: "CURSOR_AGENT", agent: "cursor" },
  { envKey: "WINDSURF", agent: "windsurf" },
  { envKey: "CLINE", agent: "cline" },
  { envKey: "ROO_CODE", agent: "roo" },
  { envKey: "ROO", agent: "roo" },
  { envKey: "OPENCODE", agent: "opencode" },
  { envKey: "ANTIGRAVITY", agent: "antigravity" },
  { envKey: "AGY_AGENT", agent: "antigravity" },
  { envKey: "DEEPSEEK_HARNESS", agent: "deepseek-harness" },
  { envKey: "DSH_AGENT", agent: "deepseek-harness" },
  { envKey: "PI_AGENT", agent: "pi-agent" },
];

/**
 * @param {string | undefined} value
 * @returns {boolean}
 */
function isTruthyEnvValue(value) {
  if (typeof value !== "string") return false;
  const normalized = value.trim().toLowerCase();
  return (
    normalized !== "" &&
    normalized !== "0" &&
    normalized !== "false" &&
    normalized !== "no" &&
    normalized !== "off"
  );
}

/**
 * Zero-dependency detection for AI coding agents, CI, and non-TTY environments.
 * Automatically enables non-interactive defaults when a coding agent or non-TTY stdout is detected.
 * @param {DetectCodingAgentOptions} [options]
 * @returns {CodingAgentDetection}
 */
export function detectCodingAgent(options = {}) {
  const env = options.env ?? process.env;
  const isTTY =
    typeof options.isTTY === "boolean" ? options.isTTY : (process.stdout?.isTTY ?? false);

  /** @type {string[]} */
  const matchedSignals = [];
  /** @type {Exclude<DetectedCodingAgentName, "ci" | "non-tty" | null> | null} */
  let codingAgent = null;

  for (const signal of CODING_AGENT_ENV_SIGNALS) {
    if (isTruthyEnvValue(env[signal.envKey])) {
      matchedSignals.push(signal.envKey);
      if (codingAgent === null) {
        codingAgent = signal.agent;
      }
    }
  }

  const isCI = isTruthyEnvValue(env.CI);
  if (isCI) {
    matchedSignals.push("CI");
  }

  if (!isTTY) {
    matchedSignals.push("non-tty");
  }

  const isCodingAgent = codingAgent !== null;
  const nonInteractive = isCodingAgent || isCI || !isTTY;
  /** @type {DetectedCodingAgentName} */
  const agent = codingAgent ?? (isCI ? "ci" : !isTTY ? "non-tty" : null);

  return {
    detected: nonInteractive,
    isCodingAgent,
    isCI,
    isTTY,
    nonInteractive,
    agent,
    matchedSignals,
  };
}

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
 * @param {string} hostname
 * @returns {boolean}
 */
function isLoopbackHostname(hostname) {
  const lower = hostname.toLowerCase();
  return lower === "localhost" || lower === "127.0.0.1" || lower === "::1" || lower === "[::1]";
}

/**
 * @param {string} rawOrigin
 * @param {{ allowInsecureHttp?: boolean }} [opts]
 * @returns {string}
 */
function normalizeOrigin(rawOrigin, opts = {}) {
  let parsed;
  try {
    parsed = new URL(rawOrigin);
  } catch {
    throw new CliUsageError(`Invalid --origin URL: "${rawOrigin}". Expected an https:// URL.`);
  }
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new CliUsageError(
      `Unsupported --origin protocol "${parsed.protocol}". Expected https: (or http: for localhost).`
    );
  }
  if (
    parsed.protocol === "http:" &&
    !isLoopbackHostname(parsed.hostname) &&
    !opts.allowInsecureHttp
  ) {
    throw new CliUsageError(
      `Refusing insecure plain HTTP origin "${parsed.origin}". Use https:// or pass --allow-insecure-http explicitly.`
    );
  }
  return parsed.origin;
}

/**
 * Resolves a lockfile-recorded origin safely, refusing untrusted third-party
 * origins from cloned repositories unless explicitly authorized via `--origin`
 * or `--trust-lock-origin`.
 * @param {string | undefined} lockOrigin
 * @param {ParsedCliOptions} options
 * @returns {string}
 */
function resolveTrustedLockOrigin(lockOrigin, options) {
  if (options.originExplicit) {
    return normalizeOrigin(options.origin, { allowInsecureHttp: options.allowInsecureHttp });
  }
  const candidate = normalizeOrigin(lockOrigin || DEFAULT_ORIGIN, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
  const parsed = new URL(candidate);
  if (
    candidate !== DEFAULT_ORIGIN &&
    !isLoopbackHostname(parsed.hostname) &&
    !options.trustLockOrigin
  ) {
    throw new CliUsageError(
      `Refusing untrusted lockfile origin "${candidate}". Pass --trust-lock-origin or override with --origin <url>.`
    );
  }
  return candidate;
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
      `Invalid --format "${format}". Expected one of: ${[...VALID_FORMATS].join(", ")}.`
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
  init-agent [options]           Idempotently inject Tone UI & GenUI guide into host rule files
  genui <prompt|validate> [...]  Offline GenUI prompt compiler & Spec/JSONL/Markdown validator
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
  tonenote init tone --agent cursor,claude,codex --cjk
  tonenote init-agent --target auto --lang zh
  tonenote genui prompt --groups layout,input --format compact
  tonenote genui validate ./spec.json --repair-prompt
  tonenote pull tone --format core --cjk
  tonenote pull tone --format native --dir ./tokens/tone
  tonenote status
  tonenote update

Live-Sync Skill CLI (Offline Audit, Zero-Playwright CDP Verify & Comparator):
  Offline compliance audit (audit, scan, fix, verify [--motion], compare, check-update, theme)
  and progressive disclosure (start, lite, api, recipe, guide) live in the Live-Sync Skill CLI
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
After install, run the synced scripts/tone.mjs CLI for offline compliance audit
(audit, scan, fix, verify [--motion], compare, check-update, theme) and progressive
disclosure (start, lite, api, recipe, guide).

Subcommands:
  install                        Install ~/.agents/skills/tone-ui and link detected host roots
                                 (Claude Code / Cursor / Codex / Antigravity / Windsurf / Cline / Roo / OpenCode)
  sync                           Incrementally sync cached rules/docs & update skill files via ETag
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
  --agent <targets>              Agent targets: agents | claude | cursor | codex | antigravity |
                                 windsurf | cline | roo | opencode | auto | all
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
  if (command === "init-agent") {
    return `Usage: tonenote init-agent [options]

Idempotently inject or update a concise Tone UI & GenUI guide inside AGENTS.md
or detected AI coding host rule files using <!-- tone-ui:start --> ... <!-- tone-ui:end --> markers.
All content outside the marker block is preserved untouched. Zero network calls required.

Options:
  --file <path>                  Single target file path (default: AGENTS.md; mutually exclusive with --target)
  --target <targets>             Host targets aligned with tone.mjs init:
                                 agents | claude | cursor | codex | antigravity | windsurf |
                                 cline | roo | opencode | auto | all (comma-separated allowed)
  --lang <zh|en>                 Guide language: zh | en (default: en)
  --dry-run                      Print resulting file content without writing to disk
  --json                         Output machine-readable JSON summary
  -h, --help                     Show this help message

Examples:
  tonenote init-agent
  tonenote init-agent --file AGENTS.md --lang zh
  tonenote init-agent --target auto --lang zh
  tonenote init-agent --target all --dry-run
  tonenote init-agent --file CLAUDE.md --dry-run
`;
  }
  if (command === "genui") {
    return `Usage: tonenote genui <prompt|validate> [arguments] [options]

Pure offline Tone GenUI tooling for constrained Generative UI workflows (zero telemetry).

Subcommands:
  prompt [options]               Compile compact TS-signature & feature-gated System Prompt
  validate <file|-> [options]    Validate JSON Spec, RFC 6902 JSONL stream, or \`\`\`tone-ui Markdown

Options:
  --catalog <path>               Explicit catalog JSON path (auto-detects local catalog.json)
  --json                         Output structured machine-readable JSON
  -h, --help                     Show help for genui or a specific subcommand

Examples:
  tonenote genui prompt --groups layout,input,charts --format compact
  tonenote genui prompt --components Card,Stack,Button --mode chat --json
  tonenote genui validate spec.json --repair-prompt
  cat stream.jsonl | tonenote genui validate - --stream --json
`;
  }
  if (command === "genui prompt") {
    return `Usage: tonenote genui prompt [options]

Load a Tone GenUI catalog (from --catalog, auto-detected apps/web/public/r/tone/catalog.json,
or remote fallback), filter by groups/components, and emit a compact TS-signature,
feature-gated System Prompt with character and estimated token counts on stderr (or --json).

Options:
  --catalog <path>               Path to catalog JSON file
  --groups <g1,g2>               Comma-separated component category groups to include
  --components <c1,c2>           Comma-separated component names to include
  --format <compact|verbose>     Prompt format: compact | verbose (default: compact)
  --mode <standalone|chat>       Output mode: standalone | chat (default: standalone)
  --origin <url>                 Origin URL for remote fallback when no local catalog exists
  --timeout <ms>                 Network request timeout in ms (default: ${DEFAULT_FETCH_TIMEOUT_MS})
  --json                         Output prompt and token metrics as JSON
  -h, --help                     Show this help message
`;
  }
  if (command === "genui validate") {
    return `Usage: tonenote genui validate <file|-> [options]

Pure offline validator for Tone GenUI standard JSON Specs, RFC 6902 JSONL patch streams,
and Markdown files containing \`\`\`tone-ui fenced code blocks. Reads from a file path or
stdin ("-"). Enforces component allowlist, forbidden prop keys, safe URL schemes,
MAX_SPEC_DEPTH=${MAX_SPEC_DEPTH}, MAX_RENDER_NODES=${MAX_RENDER_NODES}, cycle detection, and missing element checks.

Options:
  --catalog <path>               Path to catalog JSON file (auto-detects local or built-in 58-component catalog)
  --stream                       Streaming validation mode (defers pending forward child refs to warnings)
  --repair-prompt                Output an LLM-ready repair prompt when validation fails
  --json                         Output structured validation report as JSON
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
  "--file",
  "--lang",
  "--catalog",
  "--groups",
  "--components",
  "--format",
  "--scenes",
  "--agent",
  "--target",
  "--framework",
]);
const BOOLEAN_FLAGS = new Set([
  "--global",
  "-g",
  "--dry-run",
  "--stream",
  "--repair-prompt",
  "--json",
  "--cjk",
  "--force",
  "--allow-insecure-http",
  "--trust-lock-origin",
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
    file: undefined,
    lang: undefined,
    catalog: undefined,
    groups: undefined,
    components: undefined,
    format: "all",
    formatExplicit: false,
    scenes: undefined,
    scenesExplicit: false,
    agent: undefined,
    agentExplicit: false,
    target: undefined,
    targetExplicit: false,
    framework: undefined,
    frameworkExplicit: false,
    global: false,
    dryRun: false,
    stream: false,
    repairPrompt: false,
    json: false,
    cjk: false,
    force: false,
    allowInsecureHttp: false,
    trustLockOrigin: false,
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
      else if (flag === "--dry-run") options.dryRun = true;
      else if (flag === "--stream") options.stream = true;
      else if (flag === "--repair-prompt") options.repairPrompt = true;
      else if (flag === "--json") options.json = true;
      else if (flag === "--cjk") options.cjk = true;
      else if (flag === "--force") options.force = true;
      else if (flag === "--allow-insecure-http") options.allowInsecureHttp = true;
      else if (flag === "--trust-lock-origin") options.trustLockOrigin = true;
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
      } else if (flag === "--file") {
        options.file = value.trim();
      } else if (flag === "--lang") {
        options.lang = value.trim().toLowerCase();
      } else if (flag === "--catalog") {
        options.catalog = value.trim();
      } else if (flag === "--groups") {
        options.groups = options.groups ? `${options.groups},${value.trim()}` : value.trim();
      } else if (flag === "--components") {
        options.components = options.components
          ? `${options.components},${value.trim()}`
          : value.trim();
      } else if (flag === "--format") {
        options.format = value.trim().toLowerCase();
        options.formatExplicit = true;
      } else if (flag === "--scenes") {
        options.scenes = value.trim().toLowerCase();
        options.scenesExplicit = true;
      } else if (flag === "--agent") {
        options.agent = value.trim().toLowerCase();
        options.agentExplicit = true;
      } else if (flag === "--target") {
        options.target = value.trim().toLowerCase();
        options.targetExplicit = true;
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
 * @param {Response} response
 * @param {string} label
 * @param {string} url
 * @param {number} [maxBytes]
 * @returns {Promise<string>}
 */
async function readResponseTextBounded(response, label, url, maxBytes = MAX_HTTP_RESPONSE_BYTES) {
  const declaredLen = response.headers?.get?.("content-length");
  if (declaredLen) {
    const parsedLen = Number(declaredLen);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      throw new CliRequestError(
        `Response for ${label} (${url}) exceeds maximum allowed size (${maxBytes} bytes).`,
        response.status
      );
    }
  }
  const text = await response.text();
  if (Buffer.byteLength(text, "utf8") > maxBytes) {
    throw new CliRequestError(
      `Response for ${label} (${url}) exceeds maximum allowed size (${maxBytes} bytes).`,
      response.status
    );
  }
  return text;
}

/**
 * @param {string} text
 * @returns {string}
 */
function sha256Hex(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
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
  const text = await readResponseTextBounded(response, label, url);
  try {
    return JSON.parse(text);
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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
  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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

  const rand = randomBytes(8).toString("hex");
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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
  const markerStart = options.markerStart ?? MARKER_BEGIN;
  const markerEnd = options.markerEnd ?? MARKER_END;
  const wrapped = `${markerStart}\n${innerBlock.trimEnd()}\n${markerEnd}`;

  if (existingContent === null || existingContent === undefined) {
    return defaultHeader ? `${defaultHeader.trimEnd()}\n\n${wrapped}\n` : `${wrapped}\n`;
  }

  const beginIdx = existingContent.indexOf(markerStart);
  const endIdx = existingContent.indexOf(markerEnd);

  if (beginIdx !== -1 || endIdx !== -1) {
    if (
      beginIdx === -1 ||
      endIdx === -1 ||
      endIdx < beginIdx ||
      existingContent.indexOf(markerStart, beginIdx + markerStart.length) !== -1 ||
      existingContent.indexOf(markerEnd, endIdx + markerEnd.length) !== -1
    ) {
      throw new CliUsageError(
        `Malformed ToneNote marker block in "${fileLabel}". Ensure both "${markerStart}" and "${markerEnd}" appear in order.`
      );
    }
    const before = existingContent.slice(0, beginIdx);
    const after = existingContent.slice(endIdx + markerEnd.length);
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
 * @returns {Promise<AgentTarget[]>}
 */
async function detectProjectAgentTargets(cwd) {
  /** @type {AgentTarget[]} */
  const detected = [];
  for (const spec of HOST_DETECTION_SPECS) {
    if (spec.dest === "agents") {
      if (
        (await pathExists(path.join(cwd, ".agents"))) ||
        (await pathExists(path.join(cwd, ".agent")))
      ) {
        detected.push("antigravity");
      }
      const genericAgentPaths = spec.projectRelPaths.filter(
        (rel) => rel !== ".agents" && rel !== ".agent"
      );
      for (const rel of genericAgentPaths) {
        if (await pathExists(path.join(cwd, rel))) {
          detected.push("agents");
          break;
        }
      }
      continue;
    }
    for (const rel of spec.projectRelPaths) {
      if (await pathExists(path.join(cwd, rel))) {
        detected.push(spec.dest);
        break;
      }
    }
  }

  const ordered = ALL_AGENT_TARGETS.filter((t) => detected.includes(t));
  return ordered.length > 0 ? ordered : /** @type {AgentTarget[]} */ ([...DEFAULT_AGENT_FALLBACK]);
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
        `Flag --agent requires one or more targets: ${INIT_HOST_TARGETS.join(", ")}.`
      );
    }
    for (const token of tokens) {
      if (!VALID_AGENTS.has(token)) {
        throw new CliUsageError(
          `Invalid --agent "${token}". Expected one of: ${INIT_HOST_TARGETS.join(", ")}.`
        );
      }
    }
    if (tokens.includes("all")) {
      return /** @type {AgentTarget[]} */ ([...ALL_AGENT_TARGETS]);
    }

    /** @type {AgentTarget[]} */
    const resolved = [];
    const seenPaths = new Set();
    const pushTarget = (/** @type {AgentTarget} */ target) => {
      const targetFile =
        target === "cursor"
          ? "cursor"
          : target === "claude"
            ? "claude"
            : target === "antigravity"
              ? "antigravity"
              : target === "windsurf"
                ? "windsurf"
                : "AGENTS.md";
      if (!seenPaths.has(targetFile)) {
        seenPaths.add(targetFile);
        resolved.push(target);
      }
    };

    for (const token of tokens) {
      if (token === "auto") {
        for (const detected of await detectProjectAgentTargets(cwd)) {
          pushTarget(detected);
        }
      } else {
        pushTarget(/** @type {AgentTarget} */ (token));
      }
    }
    return resolved;
  }

  return await detectProjectAgentTargets(cwd);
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
  if (
    agent === "agents" ||
    agent === "codex" ||
    agent === "cline" ||
    agent === "roo" ||
    agent === "opencode"
  ) {
    return {
      relPath: "AGENTS.md",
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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

  const originOverride = options.originExplicit
    ? normalizeOrigin(options.origin, { allowInsecureHttp: options.allowInsecureHttp })
    : null;
  const uniqueOrigins = [
    ...new Set(
      targets.map((t) => originOverride ?? resolveTrustedLockOrigin(t.lock.origin, options))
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
    const origin = originOverride ?? resolveTrustedLockOrigin(entry.lock.origin, options);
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
    const origin = resolveTrustedLockOrigin(entry.lock.origin, options);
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
  const parentDir = path.dirname(filePath);
  const baseName = path.basename(filePath);
  await mkdir(parentDir, { recursive: true });
  const rand = randomBytes(8).toString("hex");
  const tmpPath = path.join(parentDir, `.${baseName}.tmp-${process.pid}-${rand}`);
  try {
    await writeFile(tmpPath, content, "utf8");
    await rename(tmpPath, filePath);
  } catch (error) {
    await rm(tmpPath, { force: true }).catch(() => {});
    throw error;
  }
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
  if (homeDir === os.homedir()) {
    if (process.platform === "win32") {
      const localAppData = process.env.LOCALAPPDATA?.trim();
      if (localAppData) {
        return path.join(localAppData, LIVE_SKILL_NAME);
      }
    }
    const xdg = process.env.XDG_CACHE_HOME?.trim();
    if (xdg) {
      return path.join(xdg, LIVE_SKILL_NAME);
    }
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
 *   expectedSha256?: string;
 *   requireSha256?: boolean;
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
  expectedSha256,
  requireSha256 = false,
}) {
  if (requireSha256 && (!expectedSha256 || !/^[a-f0-9]{64}$/i.test(expectedSha256))) {
    throw new CliRequestError(
      `Refusing to install executable ${label} (${url}): missing valid 64-char SHA-256 checksum in /.well-known/skills/index.json.`
    );
  }
  const normalizedExpected = expectedSha256 ? expectedSha256.toLowerCase() : null;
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
    if (normalizedExpected) {
      const existingSha = sha256Hex(existing);
      if (existingSha !== normalizedExpected) {
        throw new CliRequestError(
          `Integrity check failed for cached ${label} (${url}): expected SHA-256 ${normalizedExpected.slice(0, 12)}…, got ${existingSha.slice(0, 12)}….`
        );
      }
    }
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
  const text = await readResponseTextBounded(response, label, url);
  if (normalizedExpected) {
    const actualSha = sha256Hex(text);
    if (actualSha !== normalizedExpected) {
      throw new CliRequestError(
        `SHA-256 integrity mismatch for ${label} (${url}): expected ${normalizedExpected.slice(0, 12)}…, got ${actualSha.slice(0, 12)}…. Refusing to write artifact.`,
        response.status
      );
    }
  }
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
  const agentRoots = GLOBAL_SKILL_HOST_ROOTS.map((rel) => path.join(homeDir, ...rel.split("/")));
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

  const origin = normalizeOrigin(options.origin, {
    allowInsecureHttp: options.allowInsecureHttp,
  });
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
  // Fetch /.well-known/skills/index.json first to enforce SHA-256 verification on executable scripts/tone.mjs
  const skillIndexJson = await fetchJson(
    fetchFn,
    `${origin}/.well-known/skills/index.json`,
    "skill discovery index",
    timeoutMs
  );
  const toneSkillEntry = Array.isArray(skillIndexJson?.skills)
    ? skillIndexJson.skills.find(
        (/** @type {any} */ s) => s && typeof s === "object" && s.name === LIVE_SKILL_NAME
      )
    : null;
  const skillChecksums =
    toneSkillEntry && typeof toneSkillEntry.checksums === "object" && toneSkillEntry.checksums
      ? /** @type {Record<string, unknown>} */ (toneSkillEntry.checksums)
      : {};
  const expectedScriptSha256 =
    typeof skillChecksums["scripts/tone.mjs"] === "string"
      ? skillChecksums["scripts/tone.mjs"]
      : undefined;
  const expectedSkillMdSha256 =
    typeof skillChecksums["SKILL.md"] === "string" ? skillChecksums["SKILL.md"] : undefined;

  const [bootstrapSkill, bootstrapScript, packSkill, llmsRes, manifestRes] = await Promise.all([
    syncSkillArtifact({
      fetchFn,
      url: `${origin}/.well-known/skills/${LIVE_SKILL_NAME}/SKILL.md`,
      label: "bootstrap SKILL.md",
      destPath: skillMdPath,
      state,
      key: "bootstrap-skill",
      timeoutMs,
      expectedSha256: expectedSkillMdSha256,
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
      expectedSha256: expectedScriptSha256,
      requireSha256: true,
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
 * Generates the concise Tone UI & GenUI guidance block injected by `tonenote init-agent`.
 * @param {InitAgentLang} [lang]
 * @returns {string}
 */
export function buildToneUiAgentGuide(lang = "en") {
  if (lang === "zh") {
    return [
      "## Tone UI & Tone GenUI 编码约束（TN-BRAND-111）",
      "",
      "### 1. Tone UI 视觉与 Token 红线",
      "- **仅使用语义 Token**：样式必须消费 `--tone-*` CSS 变量，严禁硬编码 `#hex` / `rgb()` / Tailwind 原始色板，严禁 `transition-all`。",
      "- **极性隔离**：`--tone-ink-on-primary` 与 `--tone-bevel-primary` 仅用于 `--tone-primary` 反相主表面；彩色语义表面（`accent`/`danger`/`success`/`warning`/`info`/`ai`）统一使用 `--tone-ink-on-accent` / `--tone-bevel-solid`。",
      "- **架构边界**：零 `@radix-ui/*`（React 19 统一基于 `@base-ui/react`），禁止在普通布局卡片上施加液态玻璃模糊（仅浮层 Overlay 可用）。",
      "- **离线合规与真机验收**：可通过 `npx skills add https://tonenote.chendahuang.com` 或 `tonenote skill install --global` 安装全局技能，运行 `tone.mjs audit` 离线校验 `TONE-001`–`TONE-024`，并用零 Playwright 原生 CDP `tone.mjs verify [--motion]` 与离线 `tone.mjs compare` 完成视觉与动效复核（`tone.mjs check-update` 安全只读检查更新）。",
      "",
      "### 2. Tone GenUI（受限生成式 UI）契约",
      "- **标准协议**：使用扁平元素表 `{ root, elements, state }` 或 RFC 6902 JSONL 补丁流（对话混排时包裹在 ```` ```tone-ui ```` 围栏中）；省略空 `children`，数据与图表一律采用内联数组 props（`columns`/`rows`/`data`/`series`/`items`）。",
      "- **安全护栏**：仅允许 Catalog 白名单组件与声明式动作；严禁输出 `dangerouslySetInnerHTML`、`__proto__`、`constructor`、`prototype`、`render`、`asChild`、内联 `on*` 事件属性，或 `javascript:`/`data:`/`vbscript:` URL；禁止模型可控 `new RegExp`；`destructive` 动作必须经 fail-closed 人工审批门禁。",
      "- **离线 CLI 工作流**：",
      "  - 按分组导出紧凑 Prompt：`tonenote genui prompt --groups layout,input,charts --format compact`",
      "  - 离线校验并生成修复诊断：`tonenote genui validate <spec.json|-> --repair-prompt`",
    ].join("\n");
  }

  return [
    "## Tone UI & Tone GenUI Agent Guide (TN-BRAND-111)",
    "",
    "### 1. Tone UI Visual & Token Guardrails",
    "- **Semantic tokens only**: Consume `--tone-*` tokens exclusively. Never hardcode `#hex` / `rgb()` / raw Tailwind palette scales, and never use `transition-all`.",
    "- **Polarity discipline**: Pair `--tone-ink-on-primary` / `--tone-bevel-primary` only with inverting `--tone-primary`; use `--tone-ink-on-accent` / `--tone-bevel-solid` on non-inverting colored surfaces (`accent`, `danger`, `success`, `warning`, `info`, `ai`).",
    "- **Architecture boundaries**: Zero `@radix-ui/*` (React 19 uses `@base-ui/react`), zero runtime CSS-in-JS, and never apply liquid glass blur to ordinary layout cards (overlay-only).",
    "- **Offline compliance & real-browser verify**: Install the global skill via `npx skills add https://tonenote.chendahuang.com` or `tonenote skill install --global`, audit `TONE-001`–`TONE-024` offline via `tone.mjs audit`, run zero-Playwright native CDP `tone.mjs verify [--motion]` + offline `tone.mjs compare`, and check updates read-only via `tone.mjs check-update`.",
    "",
    "### 2. Tone GenUI (Constrained Generative UI) Contract",
    "- **Standard protocol**: Emit a flat element map `{ root, elements, state }` or RFC 6902 JSONL patch stream (wrapped in a ```` ```tone-ui ```` fence in chat mode); omit empty `children` and pass data/chart arrays inline via props (`columns`, `rows`, `data`, `series`, `items`).",
    "- **Security guardrails**: Use allowlisted catalog components and declared actions only. Never emit `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` handlers, or `javascript:`/`data:`/`vbscript:` URLs. Never use model-controlled `new RegExp`; `destructive` actions require fail-closed human approval.",
    "- **Offline CLI workflow**:",
    "  - Compile compact prompt: `tonenote genui prompt --groups layout,input,charts --format compact`",
    "  - Offline validate + repair diagnostics: `tonenote genui validate <spec.json|-> --repair-prompt`",
  ].join("\n");
}

/**
 * @param {string} cwd
 * @param {string} homeDir
 * @returns {Promise<InitAgentDestination[]>}
 */
async function detectAutoInitAgentDestinations(cwd, homeDir) {
  /** @type {Set<InitAgentDestination>} */
  const detected = new Set();

  for (const spec of HOST_DETECTION_SPECS) {
    const candidates = [
      ...spec.projectRelPaths.map((rel) => path.join(cwd, rel)),
      ...spec.homeRelPaths.map((rel) => path.join(homeDir, rel)),
    ];
    for (const candidate of candidates) {
      if (await pathExists(candidate)) {
        detected.add(spec.dest);
        break;
      }
    }
  }

  if (detected.size === 0) {
    detected.add("agents");
  }
  /** @type {InitAgentDestination[]} */
  const order = ["agents", "cursor", "claude", "windsurf"];
  return order.filter((d) => detected.has(d));
}

/**
 * @param {string} rawTarget
 * @param {string} cwd
 * @param {string} homeDir
 * @returns {Promise<InitAgentDestination[]>}
 */
async function resolveInitAgentDestinations(rawTarget, cwd, homeDir) {
  const tokens = rawTarget
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) {
    throw new CliUsageError(
      `Flag --target requires one or more targets: ${INIT_HOST_TARGETS.join(", ")}.`
    );
  }

  /** @type {Set<InitAgentDestination>} */
  const destinations = new Set();
  for (const token of tokens) {
    if (!VALID_AGENTS.has(token)) {
      throw new CliUsageError(
        `Invalid --target "${token}". Expected one of: ${INIT_HOST_TARGETS.join(", ")}.`
      );
    }
    if (token === "all") {
      destinations.add("agents");
      destinations.add("cursor");
      destinations.add("claude");
      destinations.add("windsurf");
    } else if (token === "auto") {
      for (const d of await detectAutoInitAgentDestinations(cwd, homeDir)) {
        destinations.add(d);
      }
    } else if (token === "cursor" || token === "claude" || token === "windsurf") {
      destinations.add(token);
    } else {
      // agents, codex, antigravity, cline, roo, opencode -> standardized AGENTS.md
      destinations.add("agents");
    }
  }

  /** @type {InitAgentDestination[]} */
  const order = ["agents", "cursor", "claude", "windsurf"];
  return order.filter((d) => destinations.has(d));
}

/**
 * @param {InitAgentDestination} dest
 * @returns {{ relPath: string; defaultHeader: string }}
 */
function getInitAgentDestinationSpec(dest) {
  if (dest === "cursor") {
    return {
      relPath: ".cursor/rules/tone-ui.mdc",
      defaultHeader: [
        "---",
        'description: "Enforce Tone UI semantic tokens, zero AI-slop microcopy, and Tone GenUI guardrails"',
        'globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html", "**/*.css"]',
        "alwaysApply: true",
        "---",
      ].join("\n"),
    };
  }
  if (dest === "claude") {
    return { relPath: ".claude/rules/tone-ui.md", defaultHeader: "" };
  }
  if (dest === "windsurf") {
    return { relPath: ".windsurf/rules/tone-ui.md", defaultHeader: "" };
  }
  return { relPath: "AGENTS.md", defaultHeader: "" };
}

/**
 * @param {{
 *   options: ParsedCliOptions;
 *   cwd: string;
 *   homeDir: string;
 *   stdout: (text: string) => void;
 *   stderr: (text: string) => void;
 *   agentEnv: CodingAgentDetection;
 * }} ctx
 * @returns {Promise<number>}
 */
async function handleInitAgent({ options, cwd, homeDir, stdout, stderr, agentEnv }) {
  const rawLang = options.lang ?? "en";
  if (rawLang !== "zh" && rawLang !== "en") {
    throw new CliUsageError(`Invalid --lang "${rawLang}". Expected "zh" or "en".`);
  }
  /** @type {InitAgentLang} */
  const lang = rawLang;

  if (options.targetExplicit && options.file) {
    throw new CliUsageError("Flags --file and --target cannot be combined in init-agent.");
  }

  const innerBlock = buildToneUiAgentGuide(lang);

  if (options.targetExplicit) {
    const rawTarget = options.target ?? "agents";
    const resolvedHome = path.resolve(homeDir);
    const destinations = await resolveInitAgentDestinations(rawTarget, cwd, resolvedHome);
    /** @type {Array<{ destination: InitAgentDestination; file: string; path: string; action: "created" | "updated" | "unchanged"; written: boolean; content?: string }>} */
    const results = [];

    for (const dest of destinations) {
      const spec = getInitAgentDestinationSpec(dest);
      const fullPath = path.resolve(cwd, spec.relPath);
      /** @type {string | null} */
      let existing = null;
      try {
        const info = await stat(fullPath);
        if (info.isDirectory()) {
          throw new CliUsageError(`Target path "${spec.relPath}" is a directory, not a file.`);
        }
        existing = await readFile(fullPath, "utf8");
      } catch (error) {
        if (error instanceof CliUsageError) throw error;
        if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
          throw error;
        }
      }

      const nextContent = upsertMarkerBlock(existing, innerBlock, {
        defaultHeader: spec.defaultHeader,
        fileLabel: spec.relPath,
        markerStart: TONE_UI_MARKER_START,
        markerEnd: TONE_UI_MARKER_END,
      });
      /** @type {"created" | "updated" | "unchanged"} */
      const action =
        existing === null ? "created" : existing === nextContent ? "unchanged" : "updated";
      const written = !options.dryRun && action !== "unchanged";

      if (written) {
        await atomicWriteUtf8(fullPath, nextContent);
      }

      results.push({
        destination: dest,
        file: spec.relPath,
        path: fullPath,
        action,
        written,
        ...(options.dryRun ? { content: nextContent } : {}),
      });
    }

    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            target: rawTarget,
            destinations,
            lang,
            dryRun: options.dryRun,
            files: results,
            markers: {
              start: TONE_UI_MARKER_START,
              end: TONE_UI_MARKER_END,
            },
            detectedAgent: agentEnv.agent,
            nonInteractive: agentEnv.nonInteractive,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    if (options.dryRun) {
      for (const item of results) {
        stdout(`=== ${item.file} (${item.action}) ===\n${item.content ?? ""}\n`);
      }
      stderr(
        `[dry-run] Would sync ${results.length} host rule file(s) (target=${rawTarget}, lang=${lang}, no files written).\n`
      );
      return 0;
    }

    for (const item of results) {
      stdout(
        `✓ ${item.file} (${item.action}, lang=${lang}) — Tone UI & GenUI guide synced [${TONE_UI_MARKER_START} ... ${TONE_UI_MARKER_END}]\n`
      );
    }
    return 0;
  }

  const rawFile = options.file ?? "AGENTS.md";
  if (!rawFile.trim() || rawFile.includes("\0")) {
    throw new CliUsageError(`Invalid --file path "${rawFile}".`);
  }
  const fullPath = path.resolve(cwd, rawFile);
  const displayFile = toPosixDisplayPath(
    path.isAbsolute(rawFile) ? rawFile : path.relative(cwd, fullPath) || rawFile
  );

  /** @type {string | null} */
  let existing = null;
  try {
    const info = await stat(fullPath);
    if (info.isDirectory()) {
      throw new CliUsageError(`Target path "${displayFile}" is a directory, not a file.`);
    }
    existing = await readFile(fullPath, "utf8");
  } catch (error) {
    if (error instanceof CliUsageError) throw error;
    if (!(error && typeof error === "object" && "code" in error && error.code === "ENOENT")) {
      throw error;
    }
  }

  const nextContent = upsertMarkerBlock(existing, innerBlock, {
    fileLabel: displayFile,
    markerStart: TONE_UI_MARKER_START,
    markerEnd: TONE_UI_MARKER_END,
  });

  /** @type {"created" | "updated" | "unchanged"} */
  const action = existing === null ? "created" : existing === nextContent ? "unchanged" : "updated";
  const written = !options.dryRun && action !== "unchanged";

  if (written) {
    await atomicWriteUtf8(fullPath, nextContent);
  }

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          file: displayFile,
          path: fullPath,
          lang,
          action,
          dryRun: options.dryRun,
          written,
          markers: {
            start: TONE_UI_MARKER_START,
            end: TONE_UI_MARKER_END,
          },
          detectedAgent: agentEnv.agent,
          nonInteractive: agentEnv.nonInteractive,
          ...(options.dryRun ? { content: nextContent } : {}),
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (options.dryRun) {
    stdout(nextContent);
    const verb =
      action === "created" ? "create" : action === "updated" ? "update" : "leave unchanged";
    stderr(`[dry-run] Would ${verb} ${displayFile} (lang=${lang}, no files written).\n`);
    return 0;
  }

  stdout(
    `✓ ${displayFile} (${action}, lang=${lang}) — Tone UI & GenUI guide synced [${TONE_UI_MARKER_START} ... ${TONE_UI_MARKER_END}]\n`
  );
  return 0;
}

// ---------------------------------------------------------------------------
// Offline Tone GenUI Prompt Compiler & Spec / JSONL / Markdown Validator
// ---------------------------------------------------------------------------

/** @type {Readonly<Record<string, readonly string[]>>} */
const BUILTIN_GENUI_GROUPS = {
  layout: ["Card", "Stack", "Text", "Label", "Separator", "Collapsible"],
  feedback: [
    "Alert",
    "Callout",
    "Banner",
    "Badge",
    "Progress",
    "Meter",
    "Skeleton",
    "Kbd",
    "Avatar",
    "StatusView",
  ],
  input: [
    "Form",
    "Button",
    "Input",
    "Textarea",
    "Switch",
    "Checkbox",
    "Slider",
    "Select",
    "SegmentedControl",
  ],
  navigation: ["Tabs", "Accordion", "Breadcrumb"],
  data: ["KpiCard", "DataTable", "VirtualDataGrid", "CodeBlock", "Markdown", "Timeline"],
  charts: [
    "ChartCard",
    "BarChart",
    "LineAreaChart",
    "DonutChart",
    "Sparkline",
    "BreakdownBar",
    "ComboChart",
    "HeatmapGrid",
    "MatrixHeatmap",
    "FunnelChart",
    "RadialGauge",
  ],
  overlay: ["Dialog", "Sheet", "Drawer", "ConfirmDialog"],
  ai: [
    "ReasoningPanel",
    "SourcesBar",
    "DiffViewer",
    "ToolTrace",
    "ToolCallCard",
    "AgentPlanCard",
    "TokenMeter",
    "ApprovalCard",
    "ContextTray",
  ],
};

/** @type {Readonly<Record<string, GenUiCatalogActionSchema>>} */
const BUILTIN_GENUI_ACTIONS = {
  setState: {
    description: "Updates a shared state value at the given RFC 6901 JSON Pointer path.",
    risk: "write",
  },
  toggleState: {
    description: "Inverts a boolean state value at the given JSON Pointer path.",
    risk: "write",
  },
  resetState: {
    description: "Resets a specific state path or restores the initial state snapshot.",
    risk: "write",
  },
  submitForm: {
    description: "Dispatches a structured form submission to the host application handler.",
    risk: "write",
  },
  notify: {
    description: "Emits a host application notification event.",
    risk: "read",
  },
  trackChange: {
    description: "Reports reactive state transitions from watch listeners to the host app.",
    risk: "read",
  },
  navigate: {
    description: "Requests non-destructive navigation to another view or ancestor scope.",
    risk: "read",
  },
  deleteResource: {
    description: "Permanently deletes a host resource (requires fail-closed human approval).",
    risk: "destructive",
  },
};

/** @returns {GenUiCatalogSchema} */
function createBuiltinGenUiCatalog() {
  /** @type {Record<string, GenUiCatalogComponentSchema>} */
  const components = {};
  for (const [category, names] of Object.entries(BUILTIN_GENUI_GROUPS)) {
    for (const name of names) {
      components[name] = {
        category,
        description: `Standard Tone UI ${name} (${category}) component.`,
        slots:
          name === "Card" ||
          name === "Stack" ||
          name === "Collapsible" ||
          name === "Form" ||
          name === "Tabs" ||
          name === "Alert" ||
          name === "Callout" ||
          name === "Banner" ||
          name === "ChartCard" ||
          name === "Dialog" ||
          name === "Sheet" ||
          name === "Drawer"
            ? ["default"]
            : [],
        events:
          name === "Button"
            ? ["press"]
            : name === "Form"
              ? ["submit"]
              : category === "input" || category === "navigation" || name === "Collapsible"
                ? ["change"]
                : [],
        bindableProps:
          name === "Input" ||
          name === "Textarea" ||
          name === "Slider" ||
          name === "Select" ||
          name === "SegmentedControl" ||
          name === "Tabs" ||
          name === "Accordion"
            ? ["value"]
            : name === "Switch" || name === "Checkbox"
              ? ["checked"]
              : name === "Collapsible" ||
                  name === "Dialog" ||
                  name === "Sheet" ||
                  name === "Drawer" ||
                  name === "ConfirmDialog"
                ? ["open"]
                : [],
      };
    }
  }
  return {
    name: "Tone UI Built-in Offline Catalog",
    version: "1.2.0",
    description: "Standard 58-component Tone GenUI built-in offline catalog.",
    components,
    actions: BUILTIN_GENUI_ACTIONS,
  };
}

const BUILTIN_GENUI_CATALOG = createBuiltinGenUiCatalog();

const FORBIDDEN_OBJECT_KEYS = new Set(["__proto__", "constructor", "prototype"]);
const FORBIDDEN_PROP_KEYS = new Set([
  "dangerouslySetInnerHTML",
  "innerHTML",
  "outerHTML",
  "srcDoc",
  "srcdoc",
  "__proto__",
  "constructor",
  "prototype",
  "render",
  "asChild",
]);
const EVENT_HANDLER_PROP_RE = /^on[a-z]/i;
const URL_PROP_KEYS = new Set(["href", "src", "action", "formAction", "to", "url"]);
const ALLOWED_URL_SCHEME_RE = /^(?:https?|mailto|tel):/i;
const SAFE_RELATIVE_URL_RE = /^(?:\/(?![/\\])|#|\.\.?\/)/;
const DANGEROUS_INLINE_SCHEME_RE =
  /^(?:javascript|vbscript):|^data:(?:text\/html|image\/svg\+xml|application\/)/i;
const FORBIDDEN_REGEX_VALIDATION_KEYS = new Set(["pattern", "regex", "regexp"]);

/**
 * @param {unknown} value
 * @returns {value is Record<string, unknown>}
 */
function isPlainJsonObject(value) {
  if (typeof value !== "object" || value === null || Array.isArray(value)) {
    return false;
  }
  const proto = Object.getPrototypeOf(value);
  return proto === Object.prototype || proto === null;
}

/**
 * @param {object} obj
 * @param {string} key
 * @returns {boolean}
 */
function hasOwn(obj, key) {
  return Object.prototype.hasOwnProperty.call(obj, key);
}

/**
 * @param {string} raw
 * @returns {string}
 */
function stripAsciiControlChars(raw) {
  let out = "";
  for (let i = 0; i < raw.length; i += 1) {
    const code = raw.charCodeAt(i);
    if (code > 0x1f && code !== 0x7f) {
      out += raw[i];
    }
  }
  return out;
}

/**
 * Strict allowlist URL validator matching `@tone-ui/json-render` security policy.
 * Allows only `https:`, `http:`, `mailto:`, `tel:`, and relative paths (`/`, `#`, `./`, `../`).
 * Blocks `javascript:`, `data:`, `vbscript:`, protocol-relative `//`, and control-character bypasses.
 * @param {string} raw
 * @returns {boolean}
 */
export function isSafeGenUiUrl(raw) {
  const normalized = stripAsciiControlChars(raw).trim();
  if (normalized.length === 0) return true;
  if (SAFE_RELATIVE_URL_RE.test(normalized)) return true;
  return ALLOWED_URL_SCHEME_RE.test(normalized);
}

/**
 * Estimates LLM token count offline with zero external dependencies (~4 ASCII chars/token, CJK-aware).
 * @param {string} text
 * @returns {number}
 */
export function estimateTokenCount(text) {
  if (!text) return 0;
  let asciiCount = 0;
  let cjkCount = 0;
  for (let i = 0; i < text.length; i += 1) {
    const code = text.charCodeAt(i);
    if (
      (code >= 0x4e00 && code <= 0x9fff) ||
      (code >= 0x3400 && code <= 0x4dbf) ||
      (code >= 0x3000 && code <= 0x303f) ||
      (code >= 0xff00 && code <= 0xffef)
    ) {
      cjkCount += 1;
    } else {
      asciiCount += 1;
    }
  }
  return Math.ceil(asciiCount / 4 + cjkCount * 0.75);
}

/**
 * @param {unknown} raw
 * @returns {GenUiCatalogSchema}
 */
function normalizeGenUiCatalog(raw) {
  if (!isPlainJsonObject(raw)) {
    throw new CliUsageError("Invalid catalog JSON: expected a JSON object.");
  }
  const inner = isPlainJsonObject(raw.schema) ? raw.schema : raw;
  if (!isPlainJsonObject(inner.components)) {
    throw new CliUsageError(
      'Invalid catalog JSON: expected a "components" (or "schema.components") object.'
    );
  }
  return {
    name:
      typeof inner.name === "string" && inner.name.trim()
        ? inner.name.trim()
        : "Tone UI Generative Catalog",
    version:
      typeof inner.version === "string" && inner.version.trim()
        ? inner.version.trim()
        : typeof raw.version === "string" && raw.version.trim()
          ? raw.version.trim()
          : "1.0.0",
    description:
      typeof inner.description === "string"
        ? inner.description
        : typeof raw.description === "string"
          ? raw.description
          : undefined,
    rules: Array.isArray(inner.rules)
      ? inner.rules.filter(/** @returns {r is string} */ (r) => typeof r === "string")
      : Array.isArray(raw.rules)
        ? raw.rules.filter(/** @returns {r is string} */ (r) => typeof r === "string")
        : undefined,
    components: /** @type {Readonly<Record<string, GenUiCatalogComponentSchema>>} */ (
      inner.components
    ),
    actions: isPlainJsonObject(inner.actions)
      ? /** @type {Readonly<Record<string, GenUiCatalogActionSchema>>} */ (inner.actions)
      : {},
    functions: isPlainJsonObject(inner.functions)
      ? /** @type {Readonly<Record<string, import("./cli.d.mts").GenUiCatalogFunctionSchema | string>>} */ (
          inner.functions
        )
      : undefined,
  };
}

/**
 * @param {string} cwd
 * @returns {Promise<string | null>}
 */
async function discoverLocalCatalogPath(cwd) {
  let current = path.resolve(cwd);
  const startDir = current;
  for (let depth = 0; depth < 12; depth += 1) {
    const candidates = [
      path.join(current, "apps", "web", "public", "r", "tone", "catalog.json"),
      path.join(current, "public", "r", "tone", "catalog.json"),
      path.join(current, ".tonenote", "tone", "catalog.json"),
      ...(current === startDir ? [path.join(current, "catalog.json")] : []),
    ];
    for (const candidate of candidates) {
      if (await pathExists(candidate)) {
        try {
          const info = await stat(candidate);
          if (info.isFile()) return candidate;
        } catch {
          // ignore unreadable candidates
        }
      }
    }
    const parent = path.dirname(current);
    if (parent === current) break;
    current = parent;
  }
  return null;
}

/**
 * @param {{
 *   catalogPath?: string;
 *   cwd: string;
 *   origin: string;
 *   fetchFn: typeof globalThis.fetch;
 *   timeoutMs: number;
 *   allowRemote: boolean;
 * }} params
 * @returns {Promise<{ catalog: GenUiCatalogSchema; source: "file" | "local" | "remote" | "builtin"; path: string | null }>}
 */
async function loadGenUiCatalog({ catalogPath, cwd, origin, fetchFn, timeoutMs, allowRemote }) {
  if (catalogPath) {
    const resolved = path.resolve(cwd, catalogPath);
    let rawText;
    try {
      rawText = await readFile(resolved, "utf8");
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Failed to read catalog file "${catalogPath}": ${detail}`);
    }
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Invalid JSON in catalog file "${catalogPath}": ${detail}`);
    }
    return { catalog: normalizeGenUiCatalog(parsed), source: "file", path: resolved };
  }

  const discovered = await discoverLocalCatalogPath(cwd);
  if (discovered) {
    const rawText = await readFile(discovered, "utf8");
    let parsed;
    try {
      parsed = JSON.parse(rawText);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliUsageError(`Invalid JSON in local catalog "${discovered}": ${detail}`);
    }
    return { catalog: normalizeGenUiCatalog(parsed), source: "local", path: discovered };
  }

  if (allowRemote) {
    const remoteUrl = `${origin}/r/tone/catalog.json`;
    const parsed = await fetchJson(fetchFn, remoteUrl, "Tone GenUI catalog", timeoutMs);
    return { catalog: normalizeGenUiCatalog(parsed), source: "remote", path: remoteUrl };
  }

  return { catalog: BUILTIN_GENUI_CATALOG, source: "builtin", path: null };
}

/**
 * @param {Record<string, unknown>} schema
 * @returns {string}
 */
function formatJsonSchemaTypeCompact(schema) {
  if (Array.isArray(schema.enum)) {
    return schema.enum.map((v) => JSON.stringify(v)).join(" | ");
  }
  if (hasOwn(schema, "const")) {
    return JSON.stringify(schema.const);
  }
  if (Array.isArray(schema.anyOf)) {
    return schema.anyOf
      .map((sub) => (isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"))
      .join(" | ");
  }
  if (Array.isArray(schema.oneOf)) {
    return schema.oneOf
      .map((sub) => (isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"))
      .join(" | ");
  }
  if (schema.type === "array") {
    if (Array.isArray(schema.prefixItems)) {
      const tupleItems = schema.prefixItems.map((sub) =>
        isPlainJsonObject(sub) ? formatJsonSchemaTypeCompact(sub) : "unknown"
      );
      return `[${tupleItems.join(", ")}]`;
    }
    const items = isPlainJsonObject(schema.items)
      ? formatJsonSchemaTypeCompact(schema.items)
      : "unknown";
    return items.includes(" | ") ? `(${items})[]` : `${items}[]`;
  }
  if (schema.type === "object") {
    if (isPlainJsonObject(schema.properties)) {
      const req = new Set(
        Array.isArray(schema.required)
          ? schema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
          : []
      );
      const fields = Object.entries(schema.properties).map(([k, v]) => {
        const t = isPlainJsonObject(v) ? formatJsonSchemaTypeCompact(v) : "unknown";
        return `${k}${req.has(k) ? "" : "?"}: ${t}`;
      });
      return `{ ${fields.join("; ")} }`;
    }
    if (isPlainJsonObject(schema.additionalProperties)) {
      return `Record<string, ${formatJsonSchemaTypeCompact(schema.additionalProperties)}>`;
    }
    return "Record<string, unknown>";
  }
  if (schema.type === "integer") {
    return "number";
  }
  if (typeof schema.type === "string") {
    return schema.type;
  }
  return "unknown";
}

/**
 * @param {string | undefined} text
 * @param {number} [maxLen]
 * @returns {string}
 */
function compactOneLineDesc(text, maxLen = 96) {
  if (!text) return "";
  const cleaned = text.replace(/\s+/g, " ").trim();
  const sentenceEnd = cleaned.indexOf(". ");
  const firstSentence = sentenceEnd > 0 ? cleaned.slice(0, sentenceEnd + 1) : cleaned;
  return truncateText(firstSentence, maxLen);
}

/**
 * @param {Readonly<Record<string, unknown>> | undefined} jsonSchema
 * @returns {string}
 */
function formatCompactSignatureArgs(jsonSchema) {
  if (!isPlainJsonObject(jsonSchema) || !isPlainJsonObject(jsonSchema.properties)) {
    return "";
  }
  const req = new Set(
    Array.isArray(jsonSchema.required)
      ? jsonSchema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
      : []
  );
  return Object.entries(jsonSchema.properties)
    .map(([propName, rawPropSchema]) => {
      const propSchema = isPlainJsonObject(rawPropSchema) ? rawPropSchema : {};
      const typeStr = formatJsonSchemaTypeCompact(propSchema);
      return `${propName}${req.has(propName) ? "" : "?"}: ${typeStr}`;
    })
    .join(", ");
}

/**
 * @param {Readonly<Record<string, unknown>> | undefined} jsonSchema
 * @returns {string[]}
 */
function formatVerbosePropsLines(jsonSchema) {
  if (!isPlainJsonObject(jsonSchema) || !isPlainJsonObject(jsonSchema.properties)) {
    return ["  - (no props)"];
  }
  const req = new Set(
    Array.isArray(jsonSchema.required)
      ? jsonSchema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
      : []
  );
  const lines = Object.entries(jsonSchema.properties).map(([propName, rawPropSchema]) => {
    const propSchema = isPlainJsonObject(rawPropSchema) ? rawPropSchema : {};
    const typeStr = formatJsonSchemaTypeCompact(propSchema);
    const reqTag = req.has(propName) ? "required" : "optional";
    const desc = typeof propSchema.description === "string" ? ` — ${propSchema.description}` : "";
    return `  - \`${propName}\` (${typeStr}, ${reqTag})${desc}`;
  });
  return lines.length > 0 ? lines : ["  - (no props)"];
}

/**
 * Compiles a filtered, compact TS-signature (or verbose) feature-gated Tone GenUI system prompt.
 * @param {GenUiCatalogInput} catalogInput
 * @param {CompileGenUiPromptOptions} [options]
 * @returns {CompiledGenUiPrompt}
 */
export function compileGenUiPrompt(catalogInput, options = {}) {
  const catalog = normalizeGenUiCatalog(catalogInput);
  const format = options.format ?? "compact";
  const mode = options.mode ?? "standalone";

  if (format !== "compact" && format !== "verbose") {
    throw new CliUsageError(
      `Invalid --format "${String(format)}". Expected "compact" or "verbose".`
    );
  }
  if (mode !== "standalone" && mode !== "chat") {
    throw new CliUsageError(`Invalid --mode "${String(mode)}". Expected "standalone" or "chat".`);
  }

  const allEntries = Object.entries(catalog.components);
  const availableGroups = [
    ...new Set(allEntries.map(([, def]) => (def.category ?? "other").toLowerCase())),
  ];
  /** @type {Map<string, string>} */
  const canonicalComponentByLower = new Map(allEntries.map(([name]) => [name.toLowerCase(), name]));

  const requestedGroups = (options.groups ?? []).map((g) => g.trim().toLowerCase()).filter(Boolean);
  const requestedComponents = (options.components ?? []).map((c) => c.trim()).filter(Boolean);

  for (const grp of requestedGroups) {
    if (!availableGroups.includes(grp)) {
      throw new CliUsageError(
        `Unknown component group "${grp}". Available groups: ${availableGroups.join(", ")}.`
      );
    }
  }

  /** @type {Set<string>} */
  const explicitComponentSet = new Set();
  for (const rawComp of requestedComponents) {
    const match = canonicalComponentByLower.get(rawComp.toLowerCase());
    if (!match) {
      const suggestions = allEntries
        .map(([n]) => n)
        .filter((n) => n.toLowerCase().includes(rawComp.toLowerCase()))
        .slice(0, 6);
      const hint =
        suggestions.length > 0
          ? ` Did you mean: ${suggestions.join(", ")}?`
          : ` Available count: ${allEntries.length}.`;
      throw new CliUsageError(`Unknown catalog component "${rawComp}".${hint}`);
    }
    explicitComponentSet.add(match);
  }

  const groupSet = new Set(requestedGroups);
  const hasFilters = groupSet.size > 0 || explicitComponentSet.size > 0;

  const selectedEntries = hasFilters
    ? allEntries.filter(([name, def]) => {
        const cat = (def.category ?? "other").toLowerCase();
        return groupSet.has(cat) || explicitComponentSet.has(name);
      })
    : allEntries;

  if (selectedEntries.length === 0) {
    throw new CliUsageError("Filter matched 0 catalog components.");
  }

  const selectedComponents = selectedEntries.map(([name]) => name);
  const selectedGroups = [
    ...new Set(selectedEntries.map(([, def]) => (def.category ?? "other").toLowerCase())),
  ];
  const actionEntries = Object.entries(catalog.actions ?? {});
  const functionEntries = Object.entries(catalog.functions ?? {});

  const features = {
    slots: selectedEntries.some(([, def]) => Array.isArray(def.slots) && def.slots.length > 0),
    bindState: selectedEntries.some(
      ([, def]) => Array.isArray(def.bindableProps) && def.bindableProps.length > 0
    ),
    events: selectedEntries.some(([, def]) => Array.isArray(def.events) && def.events.length > 0),
    actions:
      selectedEntries.some(([, def]) => Array.isArray(def.events) && def.events.length > 0) &&
      actionEntries.length > 0,
    formValidation: selectedEntries.some(
      ([name, def]) => name === "Form" || (def.category ?? "").toLowerCase() === "input"
    ),
    functions: functionEntries.length > 0,
    dataOrCharts: selectedEntries.some(([, def]) => {
      const cat = (def.category ?? "").toLowerCase();
      return cat === "data" || cat === "charts";
    }),
    tabsSlotRouting: selectedComponents.includes("Tabs"),
  };

  const catalogName = catalog.name ?? "Tone UI Generative Catalog";
  const catalogVersion = catalog.version ?? "1.0.0";
  const includedActionNames = features.actions ? actionEntries.map(([name]) => name) : [];

  /** @type {string[]} */
  const lines = [];

  if (format === "compact") {
    lines.push(`# ${catalogName} (v${catalogVersion}) — Tone GenUI Prompt`);
    lines.push("");
    lines.push("## Contract");
    lines.push(
      mode === "chat"
        ? "Respond concisely in Markdown. Wrap UI output in a ```tone-ui fenced block containing a flat JSON Spec (`{ root, elements, state }`) or RFC 6902 JSONL patches (`add` | `replace` | `remove`)."
        : 'Output ONLY a valid flat JSON Spec (`{ root, elements, state }`) or newline-delimited RFC 6902 JSONL patches (`op: "add" | "replace" | "remove"`, `path`, `value`).'
    );

    const elemFields = ["type: string", "props: Record<string, unknown>"];
    if (features.slots) elemFields.push("children?: string[]");
    elemFields.push("visible?: VisibilityCondition");
    elemFields.push("repeat?: { statePath: string; key?: string }");
    if (features.tabsSlotRouting) elemFields.push("slot?: string");
    if (features.formValidation) elemFields.push("validate?: FieldValidationRule");
    if (features.actions) {
      elemFields.push(
        "on?: Record<string, ActionTrigger>",
        "watch?: Record<string, ActionTrigger>"
      );
    }
    lines.push(
      `Element: { ${elemFields.join("; ")} }${features.slots ? " (omit empty children)" : ""}.`
    );

    lines.push("");
    lines.push("## Expressions");
    lines.push(
      '- Read state: `{ $state: "/ptr" }` | Template: `{ $template: "${/ptr}" }` | Conditional: `{ $cond, $then, $else? }` | Loop: `repeat` with `{ $item: "" | "/field" }` & `{ $index: true }`.'
    );
    if (features.bindState) {
      lines.push(
        '- Two-way bind: `{ $bindState: "/ptr" }` on props marked `[bind: ...]` so controls stay reactive.'
      );
    }
    if (features.tabsSlotRouting) {
      lines.push(
        '- Tabs panel routing: set child `slot: "<tabValue>"` to route children into matching Tabs panels.'
      );
    }
    if (features.formValidation) {
      lines.push(
        "- Form validation (`validate`): declarative `required`, `minLength`, `maxLength`, `min`, `max`, `email`, `safeUrl` only (no RegExp)."
      );
    }
    if (features.actions) {
      lines.push(
        '- Events/Watch: `on.<event>` / `watch["/ptr"]` -> `{ action, params? }` (only declared actions below).'
      );
    }
    if (features.functions) {
      const fnNames = functionEntries.map(([name]) => name).join(", ");
      lines.push(`- Pure functions (\`$fn\`): \`{ $fn: "${fnNames}", args: [...] }\`.`);
    }
    if (features.dataOrCharts) {
      lines.push(
        "- Data & Charts: pass datasets inline via array props (`columns`, `rows`, `data`, `series`, `items`, `steps`); never split rows/points into child elements."
      );
    }

    lines.push("");
    lines.push(`## Components (${selectedEntries.length})`);

    /** @type {Map<string, Array<[string, GenUiCatalogComponentSchema]>>} */
    const grouped = new Map();
    for (const entry of selectedEntries) {
      const cat = (entry[1].category ?? "other").toLowerCase();
      const bucket = grouped.get(cat) ?? [];
      bucket.push(entry);
      grouped.set(cat, bucket);
    }

    for (const [cat, entries] of grouped.entries()) {
      lines.push(`### ${cat}`);
      for (const [name, def] of entries) {
        const sig = formatCompactSignatureArgs(def.propsSchema);
        /** @type {string[]} */
        const tags = [];
        if (Array.isArray(def.slots) && def.slots.length > 0) {
          tags.push(`slots:${def.slots.join(",")}`);
        }
        if (Array.isArray(def.bindableProps) && def.bindableProps.length > 0) {
          tags.push(`bind:${def.bindableProps.join(",")}`);
        }
        if (Array.isArray(def.events) && def.events.length > 0) {
          tags.push(`on:${def.events.join(",")}`);
        }
        const tagStr = tags.length > 0 ? ` [${tags.join("; ")}]` : "";
        const desc = compactOneLineDesc(def.description, 68);
        lines.push(`- \`${name}(${sig})\`${tagStr}${desc ? ` — ${desc}` : ""}`);
      }
    }

    if (features.actions) {
      lines.push("");
      lines.push(`## Actions (${actionEntries.length})`);
      for (const [name, def] of actionEntries) {
        const sig = formatCompactSignatureArgs(def.paramsSchema);
        const risk = def.risk ?? "write";
        const riskLabel = risk === "destructive" ? "destructive; approval required" : risk;
        const desc = compactOneLineDesc(def.description, 84);
        lines.push(`- \`${name}(${sig})\` [risk:${riskLabel}]${desc ? ` — ${desc}` : ""}`);
      }
    }

    lines.push("");
    lines.push("## Guardrails");
    lines.push(
      "- Allowlisted components & actions only; never emit raw HTML tags, arbitrary CSS, `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` props, or `javascript:`/`data:`/`vbscript:` URLs."
    );
    lines.push(
      `- Keep nesting <= ${MAX_SPEC_DEPTH} levels and rendered nodes <= ${MAX_RENDER_NODES}; never create element cycles.`
    );
    if (features.actions) {
      lines.push(
        "- Reserve `destructive` variants/actions for irreversible operations; they execute fail-closed behind approval."
      );
    }
  } else {
    lines.push(`# ${catalogName} (v${catalogVersion}) — Constrained Generative UI Prompt`);
    if (catalog.description) {
      lines.push(catalog.description);
    }
    lines.push("");
    lines.push("## Output Contract");
    lines.push(
      mode === "chat"
        ? "Respond concisely in Markdown, and wrap generated UI specs (`{ root, elements, state }`) or RFC 6902 JSONL patches inside a ```tone-ui fenced code block strictly constrained to the catalog below."
        : "Output ONLY a valid flat JSON UI spec (`{ root, elements, state }`) or newline-delimited RFC 6902 JSON Patch operations (`add`, `replace`, `remove`) strictly constrained to the catalog below."
    );
    lines.push(
      "Do NOT invent components, HTML tags, arbitrary CSS, inline JS handlers (`onClick`, `dangerouslySetInnerHTML`), or undeclared actions."
    );
    lines.push("");
    lines.push("## Reactivity, Visibility & Streaming Primitives");
    lines.push('- Read-only state binding: `{ "$state": "/json/pointer" }`');
    if (features.bindState) {
      lines.push('- Two-way form control binding: `{ "$bindState": "/json/pointer" }`');
    }
    lines.push('- String interpolation: `{ "$template": "Status: ${/status}" }`');
    lines.push(
      '- Conditional prop value: `{ "$cond": { "$state": "/ok" }, "$then": "success", "$else": "warning" }`'
    );
    lines.push(
      '- Loop iteration: `repeat: { "statePath": "/items", "key": "id" }` with `{ "$item": "/name" }` and `{ "$index": true }`.'
    );
    lines.push(
      '- Visibility (`visible`): supports `{ "$state": "/path" }`, `not`, `eq`, `neq`, `gt`, `gte`, `lt`, `lte`, plus `$and`, `$or`, `$not`.'
    );
    if (features.tabsSlotRouting) {
      lines.push(
        '- Tabs panel routing: attach `slot: "<tabValue>"` on child elements inside `Tabs`.'
      );
    }
    if (features.formValidation) {
      lines.push(
        "- Declarative field validation (`validate`): `required`, `minLength`, `maxLength`, `min`, `max`, `email`, `safeUrl` (never model-controlled RegExp)."
      );
    }
    if (features.actions) {
      lines.push(
        '- Events (`on`) & Watchers (`watch`): bind to `{ "action": "<declaredAction>", "params": { ... } }`.'
      );
    }
    if (features.functions) {
      lines.push(
        `- Pure compute functions (\`$fn\`): ${functionEntries.map(([n]) => `\`${n}\``).join(", ")}.`
      );
    }
    if (features.dataOrCharts) {
      lines.push(
        "- Inline array props: Data & chart components accept datasets inline (`columns`, `rows`, `data`, `series`, `items`, `steps`)."
      );
    }

    lines.push("");
    lines.push("## Allowed Components");
    for (const [name, def] of selectedEntries) {
      lines.push(`### ${name}`);
      if (def.category) lines.push(`- Category: ${def.category}`);
      if (def.description) lines.push(`- Description: ${def.description}`);
      if (def.whenToUse) lines.push(`- When to use: ${def.whenToUse}`);
      if (def.avoidWhen) lines.push(`- Avoid when: ${def.avoidWhen}`);
      if (Array.isArray(def.slots) && def.slots.length > 0) {
        lines.push(`- Slots / Children: ${def.slots.join(", ")}`);
      }
      if (Array.isArray(def.bindableProps) && def.bindableProps.length > 0) {
        lines.push(`- Bindable props ($bindState): ${def.bindableProps.join(", ")}`);
      }
      if (Array.isArray(def.events) && def.events.length > 0) {
        lines.push(`- Emitted events (on): ${def.events.join(", ")}`);
      }
      lines.push("- Props:");
      lines.push(...formatVerbosePropsLines(def.propsSchema));
      lines.push("");
    }

    if (features.actions) {
      lines.push("## Allowed Actions");
      for (const [name, def] of actionEntries) {
        const risk = def.risk ?? "write";
        lines.push(`### ${name}`);
        if (def.description) lines.push(`- Description: ${def.description}`);
        lines.push(
          `- Risk: ${risk}${risk === "destructive" ? " (requires fail-closed human approval)" : ""}`
        );
        if (def.whenToUse) lines.push(`- When to use: ${def.whenToUse}`);
        lines.push("- Params:");
        lines.push(...formatVerbosePropsLines(def.paramsSchema));
        lines.push("");
      }
    }

    lines.push("## Design & Security Guardrails");
    lines.push(
      "- Never emit unknown components, raw HTML tags, `dangerouslySetInnerHTML`, `__proto__`, `constructor`, `prototype`, `render`, `asChild`, inline `on*` props, or `javascript:`/`data:`/`vbscript:` URLs."
    );
    lines.push(
      `- Keep nesting depth <= ${MAX_SPEC_DEPTH} and expanded rendered nodes <= ${MAX_RENDER_NODES} with zero cycles.`
    );
  }

  const prompt = `${lines.join("\n").trimEnd()}\n`;
  return {
    format,
    mode,
    catalogName,
    catalogVersion,
    totalComponents: allEntries.length,
    selectedComponents,
    selectedGroups,
    actions: includedActionNames,
    features,
    chars: prompt.length,
    estimatedTokens: estimateTokenCount(prompt),
    prompt,
  };
}

const STRICT_CLI_ARRAY_INDEX_RE = /^(?:0|[1-9]\d*)$/;

/**
 * @param {string} segment
 * @returns {number}
 */
function parseStrictCliArrayIndex(segment) {
  if (!STRICT_CLI_ARRAY_INDEX_RE.test(segment)) return -1;
  const idx = Number(segment);
  if (!Number.isSafeInteger(idx) || idx < 0 || idx > MAX_ARRAY_INDEX) return -1;
  return idx;
}

/**
 * @param {string} pointer
 * @returns {string[]}
 */
function parseSafeJsonPointer(pointer) {
  if (pointer === "") return [];
  if (!pointer.startsWith("/")) {
    throw new Error(`Invalid JSON Pointer "${pointer}": must start with "/".`);
  }
  const segments = pointer
    .slice(1)
    .split("/")
    .map((seg) => seg.replace(/~1/g, "/").replace(/~0/g, "~"));
  if (segments.length > MAX_SPEC_DEPTH) {
    throw new Error(`JSON Pointer "${pointer}" exceeds maximum depth limit (${MAX_SPEC_DEPTH}).`);
  }
  for (const segment of segments) {
    if (FORBIDDEN_OBJECT_KEYS.has(segment)) {
      throw new Error(`Forbidden JSON Pointer segment "${segment}" in "${pointer}".`);
    }
  }
  return segments;
}

/**
 * @param {unknown} value
 * @returns {boolean}
 */
function isGenUiDynamicExpr(value) {
  if (!isPlainJsonObject(value)) return false;
  const keys = Object.keys(value);
  if (keys.length === 1) {
    if (typeof value.$state === "string") return true;
    if (typeof value.$bindState === "string") return true;
    if (typeof value.$event === "string") return true;
    if (typeof value.$template === "string") return true;
    if (typeof value.$item === "string") return true;
    if (value.$index === true) return true;
  }
  if (
    hasOwn(value, "$cond") &&
    hasOwn(value, "$then") &&
    keys.every((k) => k === "$cond" || k === "$then" || k === "$else")
  ) {
    return true;
  }
  if (
    typeof value.$fn === "string" &&
    Array.isArray(value.args) &&
    keys.every((k) => k === "$fn" || k === "args")
  ) {
    return true;
  }
  return false;
}

/**
 * @param {unknown} value
 * @param {string} basePath
 * @param {GenUiValidationIssue[]} issues
 * @param {string | undefined} elementId
 * @param {number | undefined} line
 * @param {number} [depth]
 */
function scanRawValueForPrototypePollution(value, basePath, issues, elementId, line, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    issues.push({
      code: "MAX_DEPTH_EXCEEDED",
      severity: "error",
      message: `Maximum JSON nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${basePath}".`,
      elementId,
      path: basePath,
      line,
      suggestion: `Flatten nested structures so depth does not exceed ${MAX_SPEC_DEPTH}.`,
    });
    return;
  }
  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanRawValueForPrototypePollution(
        value[i],
        `${basePath}[${i}]`,
        issues,
        elementId,
        line,
        depth + 1
      );
    }
    return;
  }
  if (!isPlainJsonObject(value)) return;
  for (const key of Object.keys(value)) {
    const keyPath = basePath ? `${basePath}.${key}` : key;
    if (FORBIDDEN_OBJECT_KEYS.has(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Forbidden prototype-pollution key "${key}" at "${keyPath}".`,
        elementId,
        path: keyPath,
        line,
        suggestion: `Remove forbidden key "${key}".`,
      });
      continue;
    }
    scanRawValueForPrototypePollution(value[key], keyPath, issues, elementId, line, depth + 1);
  }
}

/**
 * @param {unknown} value
 * @param {string} basePath
 * @param {GenUiValidationIssue[]} issues
 * @param {string | undefined} elementId
 * @param {number} [depth]
 */
function scanPropsSecurity(value, basePath, issues, elementId, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    issues.push({
      code: "MAX_DEPTH_EXCEEDED",
      severity: "error",
      message: `Maximum prop nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}) at "${basePath}".`,
      elementId,
      path: basePath,
      suggestion: `Reduce nested prop depth to <= ${MAX_SPEC_DEPTH}.`,
    });
    return;
  }

  if (typeof value === "string") {
    const normalized = stripAsciiControlChars(value).trim();
    if (DANGEROUS_INLINE_SCHEME_RE.test(normalized)) {
      issues.push({
        code: "UNSAFE_URL",
        severity: "error",
        message: `Unsafe URL/payload scheme blocked at "${basePath}".`,
        elementId,
        path: basePath,
        suggestion: "Use only https:, http:, mailto:, tel:, or relative paths (/, #, ./, ../).",
      });
    }
    return;
  }

  if (Array.isArray(value)) {
    for (let i = 0; i < value.length; i += 1) {
      scanPropsSecurity(value[i], `${basePath}[${i}]`, issues, elementId, depth + 1);
    }
    return;
  }

  if (!isPlainJsonObject(value)) return;

  for (const key of Object.keys(value)) {
    const keyPath = basePath ? `${basePath}.${key}` : key;
    if (FORBIDDEN_PROP_KEYS.has(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Forbidden prop key "${key}" at "${keyPath}" is blocked by security policy.`,
        elementId,
        path: keyPath,
        suggestion: `Remove forbidden key "${key}".`,
      });
      continue;
    }
    if (EVENT_HANDLER_PROP_RE.test(key)) {
      issues.push({
        code: "FORBIDDEN_PROP",
        severity: "error",
        message: `Inline event handler prop "${key}" at "${keyPath}" is blocked; declare events under element.on instead.`,
        elementId,
        path: keyPath,
        suggestion: `Remove "${key}" from props and declare a catalog action under element.on.`,
      });
      continue;
    }

    const entry = value[key];

    if (
      (key === "$state" || key === "$bindState" || key === "$event") &&
      typeof entry === "string"
    ) {
      try {
        parseSafeJsonPointer(entry);
      } catch (err) {
        const msg = err instanceof Error ? err.message : String(err);
        issues.push({
          code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_SPEC",
          severity: "error",
          message: `Invalid pointer in "${keyPath}": ${msg}`,
          elementId,
          path: keyPath,
          suggestion:
            'Use a safe RFC 6901 JSON Pointer starting with "/" (no __proto__/constructor/prototype).',
        });
      }
      continue;
    }

    if (URL_PROP_KEYS.has(key) && typeof entry === "string") {
      if (!isSafeGenUiUrl(entry)) {
        issues.push({
          code: "UNSAFE_URL",
          severity: "error",
          message: `Unsafe URL scheme in prop "${keyPath}" ("${truncateText(entry, 48)}") is blocked.`,
          elementId,
          path: keyPath,
          suggestion:
            "Replace with an https:, http:, mailto:, tel:, or relative URL (/, #, ./, ../).",
        });
      }
      continue;
    }

    scanPropsSecurity(entry, keyPath, issues, elementId, depth + 1);
  }
}

/**
 * Validates a prop value against a subset of JSON Schema Draft 2020-12 (zero external deps).
 * @param {Record<string, unknown>} schema
 * @param {unknown} value
 * @param {string} propPath
 * @param {string} elementId
 * @param {GenUiValidationIssue[]} issues
 * @param {number} [depth]
 */
function validateValueAgainstJsonSchema(schema, value, propPath, elementId, issues, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) return;
  if (isGenUiDynamicExpr(value)) return;

  if (Array.isArray(schema.enum)) {
    const matched = schema.enum.some((candidate) => Object.is(candidate, value));
    if (!matched) {
      const allowed = schema.enum.map((v) => JSON.stringify(v)).join(", ");
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Invalid enum value ${JSON.stringify(value)} at "${propPath}".`,
        elementId,
        path: propPath,
        suggestion: `Use one of: ${allowed}.`,
      });
    }
    return;
  }

  if (hasOwn(schema, "const") && !Object.is(schema.const, value)) {
    issues.push({
      code: "INVALID_PROPS",
      severity: "error",
      message: `Expected constant ${JSON.stringify(schema.const)} at "${propPath}".`,
      elementId,
      path: propPath,
      suggestion: `Set "${propPath}" to ${JSON.stringify(schema.const)}.`,
    });
    return;
  }

  if (typeof schema.type === "string") {
    if (schema.type === "string" && typeof value !== "string") {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected string at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide a string value for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "boolean" && typeof value !== "boolean") {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected boolean at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide true or false for "${propPath}".`,
      });
      return;
    }
    if (
      (schema.type === "number" || schema.type === "integer") &&
      (typeof value !== "number" || !Number.isFinite(value))
    ) {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected ${schema.type} at "${propPath}", got ${typeof value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide a finite ${schema.type} for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "integer" && typeof value === "number" && !Number.isInteger(value)) {
      issues.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Expected integer at "${propPath}", got ${value}.`,
        elementId,
        path: propPath,
        suggestion: `Provide an integer value for "${propPath}".`,
      });
      return;
    }
    if (schema.type === "array") {
      if (!Array.isArray(value)) {
        issues.push({
          code: "INVALID_PROPS",
          severity: "error",
          message: `Expected array at "${propPath}".`,
          elementId,
          path: propPath,
          suggestion: `Provide a JSON array for "${propPath}".`,
        });
        return;
      }
      if (isPlainJsonObject(schema.items)) {
        for (let i = 0; i < value.length; i += 1) {
          validateValueAgainstJsonSchema(
            schema.items,
            value[i],
            `${propPath}[${i}]`,
            elementId,
            issues,
            depth + 1
          );
        }
      }
      return;
    }
    if (schema.type === "object") {
      if (!isPlainJsonObject(value)) {
        issues.push({
          code: "INVALID_PROPS",
          severity: "error",
          message: `Expected object at "${propPath}".`,
          elementId,
          path: propPath,
          suggestion: `Provide a plain JSON object for "${propPath}".`,
        });
        return;
      }
      if (isPlainJsonObject(schema.properties)) {
        const req = Array.isArray(schema.required)
          ? schema.required.filter(/** @returns {k is string} */ (k) => typeof k === "string")
          : [];
        for (const reqKey of req) {
          if (!hasOwn(value, reqKey) || value[reqKey] === undefined) {
            issues.push({
              code: "INVALID_PROPS",
              severity: "error",
              message: `Missing required property "${propPath}.${reqKey}".`,
              elementId,
              path: `${propPath}.${reqKey}`,
              suggestion: `Add required property "${reqKey}".`,
            });
          }
        }
        for (const [k, v] of Object.entries(value)) {
          if (hasOwn(schema.properties, k)) {
            const sub = schema.properties[k];
            if (isPlainJsonObject(sub)) {
              validateValueAgainstJsonSchema(
                sub,
                v,
                `${propPath}.${k}`,
                elementId,
                issues,
                depth + 1
              );
            }
          } else if (schema.additionalProperties === false) {
            issues.push({
              code: "INVALID_PROPS",
              severity: "error",
              message: `Unknown prop "${k}" at "${propPath}.${k}".`,
              elementId,
              path: `${propPath}.${k}`,
              suggestion: `Allowed properties: ${Object.keys(schema.properties).join(", ")}.`,
            });
          }
        }
      }
    }
  }
}

/**
 * @param {unknown} value
 * @param {number} [depth]
 * @returns {unknown}
 */
function cloneSafeJson(value, depth = 0) {
  if (depth > MAX_SPEC_DEPTH) {
    throw new Error(`Maximum JSON nesting depth exceeded (limit: ${MAX_SPEC_DEPTH}).`);
  }
  if (Array.isArray(value)) {
    return value.map((item) => cloneSafeJson(item, depth + 1));
  }
  if (isPlainJsonObject(value)) {
    /** @type {Record<string, unknown>} */
    const out = {};
    for (const key of Object.keys(value)) {
      if (FORBIDDEN_OBJECT_KEYS.has(key)) continue;
      out[key] = cloneSafeJson(value[key], depth + 1);
    }
    return out;
  }
  return value;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @param {unknown} value
 * @returns {unknown}
 */
function patchAddAtSegments(current, segments, index, value) {
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (segment === "-" && isLast) {
    const arr = Array.isArray(current) ? [...current] : current === undefined ? [] : null;
    if (!arr) {
      throw new Error(`Cannot append "-" to non-array container.`);
    }
    if (arr.length >= MAX_ARRAY_INDEX) {
      throw new Error(`Array length exceeds maximum limit (${MAX_ARRAY_INDEX}).`);
    }
    arr.push(value);
    return arr;
  }

  if (Array.isArray(current)) {
    const nextArr = [...current];
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx > nextArr.length || idx >= MAX_ARRAY_INDEX) {
      throw new Error(`Array index "${segment}" out of bounds for add.`);
    }
    if (isLast) {
      nextArr.splice(idx, 0, value);
      return nextArr;
    }
    nextArr[idx] = patchAddAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  /** @type {Record<string, unknown>} */
  const nextObj = isPlainJsonObject(current) ? { ...current } : {};
  nextObj[segment] = isLast
    ? value
    : patchAddAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @param {unknown} value
 * @returns {unknown}
 */
function patchReplaceAtSegments(current, segments, index, value) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot replace segment "${segments[index]}" on non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for replace.`);
    }
    const nextArr = [...current];
    nextArr[idx] = isLast
      ? value
      : patchReplaceAtSegments(nextArr[idx], segments, index + 1, value);
    return nextArr;
  }

  const record = /** @type {Record<string, unknown>} */ (current);
  if (!hasOwn(record, segment)) {
    throw new Error(`Target property "${segment}" does not exist for replace.`);
  }
  const nextObj = { ...record };
  nextObj[segment] = isLast
    ? value
    : patchReplaceAtSegments(nextObj[segment], segments, index + 1, value);
  return nextObj;
}

/**
 * @param {unknown} current
 * @param {readonly string[]} segments
 * @param {number} index
 * @returns {unknown}
 */
function patchRemoveAtSegments(current, segments, index) {
  if (current === null || current === undefined || typeof current !== "object") {
    throw new Error(`Cannot remove segment "${segments[index]}" from non-container value.`);
  }
  const segment = segments[index];
  const isLast = index === segments.length - 1;

  if (Array.isArray(current)) {
    const idx = parseStrictCliArrayIndex(segment);
    if (idx < 0 || idx >= current.length) {
      throw new Error(`Array index "${segment}" out of bounds for remove.`);
    }
    const nextArr = [...current];
    if (isLast) {
      nextArr.splice(idx, 1);
      return nextArr;
    }
    nextArr[idx] = patchRemoveAtSegments(nextArr[idx], segments, index + 1);
    return nextArr;
  }

  const record = /** @type {Record<string, unknown>} */ (current);
  if (!hasOwn(record, segment)) {
    throw new Error(`Property "${segment}" does not exist for remove.`);
  }
  const nextObj = { ...record };
  if (isLast) {
    delete nextObj[segment];
    return nextObj;
  }
  nextObj[segment] = patchRemoveAtSegments(nextObj[segment], segments, index + 1);
  return nextObj;
}

/**
 * @param {string} rawText
 * @param {number} lineOffset
 * @param {GenUiValidationIssue[]} errors
 * @returns {{ spec: Record<string, unknown>; patchCount: number; validPatchLines: number }}
 */
function parseAndApplyJsonlPatches(rawText, lineOffset, errors) {
  /** @type {Record<string, unknown>} */
  let doc = { root: "", elements: {}, state: {} };
  let patchCount = 0;
  let validPatchLines = 0;
  const lines = rawText.split(/\r?\n/);

  for (let i = 0; i < lines.length; i += 1) {
    const lineNum = lineOffset + i;
    const trimmed = lines[i].trim();
    if (!trimmed || trimmed.startsWith("//")) continue;

    let parsed;
    try {
      parsed = JSON.parse(trimmed);
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      errors.push({
        code: "INVALID_JSON",
        severity: "error",
        message: `Malformed JSON on line ${lineNum}: ${detail}`,
        line: lineNum,
        suggestion: "Ensure each JSONL line is a complete, valid JSON object.",
      });
      continue;
    }

    if (
      !isPlainJsonObject(parsed) ||
      typeof parsed.path !== "string" ||
      (parsed.op !== "add" && parsed.op !== "replace" && parsed.op !== "remove") ||
      ((parsed.op === "add" || parsed.op === "replace") && !hasOwn(parsed, "value"))
    ) {
      errors.push({
        code: "INVALID_PATCH",
        severity: "error",
        message: `Invalid RFC 6902 patch on line ${lineNum}: expected { op: "add"|"replace"|"remove", path: "/...", value? }.`,
        line: lineNum,
        suggestion:
          'Emit RFC 6902 JSONL patch lines with op in "add" | "replace" | "remove" and a valid JSON Pointer path.',
      });
      continue;
    }

    validPatchLines += 1;
    patchCount += 1;

    /** @type {string[]} */
    let segments;
    try {
      segments = parseSafeJsonPointer(parsed.path);
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      errors.push({
        code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_PATCH",
        severity: "error",
        message: `Line ${lineNum}: ${msg}`,
        path: parsed.path,
        line: lineNum,
        suggestion:
          "Remove prototype-pollution segments (__proto__, constructor, prototype) and start paths with '/'.",
      });
      continue;
    }

    if (parsed.op === "add" || parsed.op === "replace") {
      const beforeErrCount = errors.length;
      scanRawValueForPrototypePollution(
        parsed.value,
        parsed.path || "(root)",
        errors,
        undefined,
        lineNum
      );
      if (errors.length > beforeErrCount) {
        continue;
      }
    }

    try {
      if (segments.length === 0) {
        if (parsed.op === "remove") {
          throw new Error("Cannot remove the root spec document.");
        }
        if (!isPlainJsonObject(parsed.value)) {
          throw new Error("Root spec patch value must be a plain JSON object.");
        }
        doc = /** @type {Record<string, unknown>} */ (cloneSafeJson(parsed.value));
      } else if (parsed.op === "add") {
        doc = /** @type {Record<string, unknown>} */ (
          patchAddAtSegments(doc, segments, 0, cloneSafeJson(parsed.value))
        );
      } else if (parsed.op === "replace") {
        doc = /** @type {Record<string, unknown>} */ (
          patchReplaceAtSegments(doc, segments, 0, cloneSafeJson(parsed.value))
        );
      } else {
        doc = /** @type {Record<string, unknown>} */ (patchRemoveAtSegments(doc, segments, 0));
      }
    } catch (error) {
      const msg = error instanceof Error ? error.message : String(error);
      errors.push({
        code: "INVALID_PATCH",
        severity: "error",
        message: `Failed to apply patch on line ${lineNum} (${parsed.op} ${parsed.path}): ${msg}`,
        path: parsed.path,
        line: lineNum,
        suggestion:
          "Ensure parent paths/elements exist before replace/remove and array indices are in bounds.",
      });
    }
  }

  return { spec: doc, patchCount, validPatchLines };
}

/**
 * @param {string} rawInput
 * @returns {Array<{ content: string; startLine: number; closed: boolean }>}
 */
function extractToneUiFences(rawInput) {
  const lines = rawInput.split(/\r?\n/);
  /** @type {Array<{ content: string; startLine: number; closed: boolean }>} */
  const blocks = [];
  let inFence = false;
  let startLine = 1;
  /** @type {string[]} */
  let buffer = [];

  for (let i = 0; i < lines.length; i += 1) {
    const line = lines[i];
    if (!inFence) {
      if (/^```[ \t]*tone-ui(?:[ \t].*)?$/i.test(line)) {
        inFence = true;
        startLine = i + 2;
        buffer = [];
      }
    } else if (/^```[ \t]*$/.test(line)) {
      blocks.push({ content: buffer.join("\n"), startLine, closed: true });
      inFence = false;
      buffer = [];
    } else {
      buffer.push(line);
    }
  }

  if (inFence) {
    blocks.push({ content: buffer.join("\n"), startLine, closed: false });
  }

  return blocks;
}

/**
 * @param {string} target
 * @param {readonly string[]} candidates
 * @returns {string[]}
 */
function findClosestNames(target, candidates) {
  const lower = target.toLowerCase();
  return candidates
    .filter((c) => {
      const cl = c.toLowerCase();
      return cl === lower || cl.includes(lower) || lower.includes(cl);
    })
    .slice(0, 5);
}

/**
 * @param {unknown} trigger
 * @returns {Array<Record<string, unknown>>}
 */
function normalizeActionBindings(trigger) {
  if (Array.isArray(trigger)) {
    return trigger.filter(isPlainJsonObject);
  }
  if (isPlainJsonObject(trigger)) {
    return [trigger];
  }
  return [];
}

/**
 * @param {unknown} rawSpec
 * @param {GenUiCatalogSchema} catalog
 * @param {boolean} streaming
 * @param {GenUiValidationIssue[]} errors
 * @param {GenUiValidationIssue[]} warnings
 * @returns {{ elementCount: number; expandedNodes: number; maxDepth: number }}
 */
function validateSingleSpecObject(rawSpec, catalog, streaming, errors, warnings) {
  if (!isPlainJsonObject(rawSpec)) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "Spec must be a plain JSON object with `root` and `elements`.",
      suggestion: 'Emit `{ "root": "<id>", "elements": { ... }, "state": {} }`.',
    });
    return { elementCount: 0, expandedNodes: 0, maxDepth: 0 };
  }

  scanRawValueForPrototypePollution(rawSpec, "", errors, undefined, undefined);

  const rootId = typeof rawSpec.root === "string" ? rawSpec.root : "";
  const elementsObj = isPlainJsonObject(rawSpec.elements) ? rawSpec.elements : null;

  if (!rootId) {
    if (streaming && elementsObj && Object.keys(elementsObj).length > 0) {
      warnings.push({
        code: "PENDING_ELEMENT",
        severity: "warning",
        message: "Streaming spec does not yet have a non-empty `root` element ID.",
      });
    } else {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: "Spec must contain a non-empty string `root`.",
        path: "root",
        suggestion: 'Set `"root"` to the top-level element ID present in `"elements"`.',
      });
    }
  }

  if (!elementsObj) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "Spec must contain a plain object `elements` map.",
      path: "elements",
      suggestion: 'Add an `"elements"` object mapping element IDs to `{ type, props, children? }`.',
    });
    return { elementCount: 0, expandedNodes: 0, maxDepth: 0 };
  }

  if (rawSpec.state !== undefined && !isPlainJsonObject(rawSpec.state)) {
    errors.push({
      code: "INVALID_SPEC",
      severity: "error",
      message: "`spec.state` must be a plain JSON object when provided.",
      path: "state",
      suggestion: 'Set `"state"` to a plain JSON object (or omit it).',
    });
  }

  const elements = elementsObj;
  const elementEntries = Object.entries(elements);
  const elementCount = elementEntries.length;

  if (elementCount > MAX_RENDER_NODES) {
    errors.push({
      code: "MAX_NODES_EXCEEDED",
      severity: "error",
      message: `Spec defines ${elementCount} elements, exceeding MAX_RENDER_NODES=${MAX_RENDER_NODES}.`,
      path: "elements",
      suggestion: `Keep total and expanded rendered elements <= ${MAX_RENDER_NODES} (use inline array props for tables/charts).`,
    });
  }

  const catalogComponentNames = Object.keys(catalog.components);
  const catalogActions = catalog.actions ?? {};
  const hasCatalogActions = Object.keys(catalogActions).length > 0;

  if (rootId && !hasOwn(elements, rootId)) {
    const issue = {
      code: /** @type {GenUiValidationCode} */ (streaming ? "PENDING_ELEMENT" : "MISSING_ELEMENT"),
      severity: /** @type {"error" | "warning"} */ (streaming ? "warning" : "error"),
      message: `Root element "${rootId}" does not exist in spec.elements.`,
      elementId: rootId,
      path: "root",
      suggestion: `Define elements["${rootId}"] or update "root" to an existing element ID.`,
    };
    if (streaming) warnings.push(issue);
    else errors.push(issue);
  }

  for (const [elementId, rawEl] of elementEntries) {
    if (FORBIDDEN_OBJECT_KEYS.has(elementId)) {
      continue;
    }

    if (!isPlainJsonObject(rawEl)) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: `Element "${elementId}" must be a plain JSON object.`,
        elementId,
        path: `elements.${elementId}`,
        suggestion: `Define elements["${elementId}"] as { type, props, children? }.`,
      });
      continue;
    }

    const typeName = rawEl.type;
    if (typeof typeName !== "string" || !typeName.trim()) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: `Element "${elementId}" is missing a valid string "type".`,
        elementId,
        path: `elements.${elementId}.type`,
        suggestion: "Set `type` to an allowlisted Tone UI component name.",
      });
      continue;
    }

    const compDef = hasOwn(catalog.components, typeName) ? catalog.components[typeName] : undefined;
    if (!compDef) {
      const suggestions = findClosestNames(typeName, catalogComponentNames);
      const hint =
        suggestions.length > 0
          ? `Did you mean: ${suggestions.join(", ")}?`
          : `Use an allowlisted component from the catalog (e.g. ${catalogComponentNames.slice(0, 8).join(", ")}).`;
      errors.push({
        code: "UNKNOWN_COMPONENT",
        severity: "error",
        message: `Element "${elementId}" uses unknown component type "${typeName}".`,
        elementId,
        path: `elements.${elementId}.type`,
        suggestion: hint,
      });
    }

    if (!isPlainJsonObject(rawEl.props)) {
      errors.push({
        code: "INVALID_PROPS",
        severity: "error",
        message: `Element "${elementId}" (${typeName}) must have a plain object "props".`,
        elementId,
        path: `elements.${elementId}.props`,
        suggestion: 'Set `"props": {}` (plain JSON object).',
      });
    } else {
      const beforeSecurityErrors = errors.length;
      scanPropsSecurity(rawEl.props, `elements.${elementId}.props`, errors, elementId, 0);

      if (
        compDef &&
        isPlainJsonObject(compDef.propsSchema) &&
        errors.length === beforeSecurityErrors
      ) {
        validateValueAgainstJsonSchema(
          compDef.propsSchema,
          rawEl.props,
          `elements.${elementId}.props`,
          elementId,
          errors,
          0
        );
      }
    }

    if (rawEl.visible !== undefined) {
      scanPropsSecurity(rawEl.visible, `elements.${elementId}.visible`, errors, elementId, 0);
    }

    if (rawEl.validate !== undefined) {
      if (!isPlainJsonObject(rawEl.validate)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".validate must be a plain object.`,
          elementId,
          path: `elements.${elementId}.validate`,
          suggestion:
            "Use declarative rules: required, minLength, maxLength, min, max, email, safeUrl.",
        });
      } else {
        for (const vKey of Object.keys(rawEl.validate)) {
          if (FORBIDDEN_REGEX_VALIDATION_KEYS.has(vKey.toLowerCase())) {
            errors.push({
              code: "FORBIDDEN_PROP",
              severity: "error",
              message: `Element "${elementId}".validate.${vKey} is blocked: model-controlled RegExp validation is forbidden.`,
              elementId,
              path: `elements.${elementId}.validate.${vKey}`,
              suggestion:
                "Use declarative validation rules (required, minLength, maxLength, min, max, email, safeUrl).",
            });
          }
        }
      }
    }

    if (rawEl.repeat !== undefined) {
      if (
        !isPlainJsonObject(rawEl.repeat) ||
        typeof rawEl.repeat.statePath !== "string" ||
        !rawEl.repeat.statePath.startsWith("/")
      ) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".repeat must be { statePath: "/...", key?: string }.`,
          elementId,
          path: `elements.${elementId}.repeat`,
          suggestion: 'Set `repeat.statePath` to an RFC 6901 JSON Pointer starting with "/".',
        });
      } else {
        try {
          parseSafeJsonPointer(rawEl.repeat.statePath);
        } catch (err) {
          const msg = err instanceof Error ? err.message : String(err);
          errors.push({
            code: "FORBIDDEN_PROP",
            severity: "error",
            message: `Element "${elementId}".repeat.statePath: ${msg}`,
            elementId,
            path: `elements.${elementId}.repeat.statePath`,
            suggestion: "Use a safe JSON Pointer without __proto__/constructor/prototype.",
          });
        }
      }
    }

    if (rawEl.children !== undefined) {
      if (!Array.isArray(rawEl.children)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".children must be an array of child element IDs.`,
          elementId,
          path: `elements.${elementId}.children`,
          suggestion: "Provide an array of string element IDs or omit empty `children`.",
        });
      } else {
        for (let idx = 0; idx < rawEl.children.length; idx += 1) {
          const childId = rawEl.children[idx];
          if (typeof childId !== "string" || !childId) {
            errors.push({
              code: "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".children[${idx}] must be a non-empty string element ID.`,
              elementId,
              path: `elements.${elementId}.children[${idx}]`,
              suggestion: "Use string element IDs referencing keys in spec.elements.",
            });
            continue;
          }
          if (!hasOwn(elements, childId)) {
            const issue = {
              code: /** @type {GenUiValidationCode} */ (
                streaming ? "PENDING_ELEMENT" : "MISSING_ELEMENT"
              ),
              severity: /** @type {"error" | "warning"} */ (streaming ? "warning" : "error"),
              message: `Element "${elementId}" references missing child element "${childId}".`,
              elementId,
              path: `elements.${elementId}.children[${idx}]`,
              suggestion: `Define elements["${childId}"] or remove "${childId}" from "${elementId}".children.`,
            };
            if (streaming) warnings.push(issue);
            else errors.push(issue);
          }
        }
      }
    }

    if (rawEl.on !== undefined) {
      if (!isPlainJsonObject(rawEl.on)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".on must be a plain object mapping event names to action triggers.`,
          elementId,
          path: `elements.${elementId}.on`,
        });
      } else {
        for (const [eventName, trigger] of Object.entries(rawEl.on)) {
          const bindings = normalizeActionBindings(trigger);
          if (bindings.length === 0) {
            errors.push({
              code: "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".on.${eventName} must be an action binding or array of bindings.`,
              elementId,
              path: `elements.${elementId}.on.${eventName}`,
            });
            continue;
          }
          for (const binding of bindings) {
            if (typeof binding.action !== "string" || !binding.action.trim()) {
              errors.push({
                code: "INVALID_SPEC",
                severity: "error",
                message: `Element "${elementId}".on.${eventName} binding is missing string "action".`,
                elementId,
                path: `elements.${elementId}.on.${eventName}`,
              });
              continue;
            }
            if (hasCatalogActions && !hasOwn(catalogActions, binding.action)) {
              errors.push({
                code: "UNKNOWN_ACTION",
                severity: "error",
                message: `Element "${elementId}".on.${eventName} references undeclared action "${binding.action}".`,
                elementId,
                path: `elements.${elementId}.on.${eventName}.action`,
                suggestion: `Use a declared action: ${Object.keys(catalogActions).join(", ")}.`,
              });
            }
            if (binding.params !== undefined) {
              scanPropsSecurity(
                binding.params,
                `elements.${elementId}.on.${eventName}.params`,
                errors,
                elementId,
                0
              );
            }
          }
        }
      }
    }

    if (rawEl.watch !== undefined) {
      if (!isPlainJsonObject(rawEl.watch)) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Element "${elementId}".watch must be a plain object mapping JSON Pointers to action triggers.`,
          elementId,
          path: `elements.${elementId}.watch`,
        });
      } else {
        for (const [watchPath, trigger] of Object.entries(rawEl.watch)) {
          try {
            if (!watchPath.startsWith("/")) {
              throw new Error(`watch key "${watchPath}" must start with "/".`);
            }
            parseSafeJsonPointer(watchPath);
          } catch (err) {
            const msg = err instanceof Error ? err.message : String(err);
            errors.push({
              code: msg.includes("Forbidden") ? "FORBIDDEN_PROP" : "INVALID_SPEC",
              severity: "error",
              message: `Element "${elementId}".watch["${watchPath}"]: ${msg}`,
              elementId,
              path: `elements.${elementId}.watch`,
            });
          }
          for (const binding of normalizeActionBindings(trigger)) {
            if (
              typeof binding.action === "string" &&
              hasCatalogActions &&
              !hasOwn(catalogActions, binding.action)
            ) {
              errors.push({
                code: "UNKNOWN_ACTION",
                severity: "error",
                message: `Element "${elementId}".watch["${watchPath}"] references undeclared action "${binding.action}".`,
                elementId,
                path: `elements.${elementId}.watch`,
                suggestion: `Use a declared action: ${Object.keys(catalogActions).join(", ")}.`,
              });
            }
            if (binding.params !== undefined) {
              scanPropsSecurity(
                binding.params,
                `elements.${elementId}.watch["${watchPath}"].params`,
                errors,
                elementId,
                0
              );
            }
          }
        }
      }
    }
  }

  /** @type {Set<string>} */
  const visiting = new Set();
  /** @type {string[]} */
  const stack = [];
  /** @type {Map<string, { expandedNodes: number; maxHeight: number }>} */
  const memoStats = new Map();
  let depthViolationRecorded = false;
  let maxDepthObserved = 0;

  /**
   * @param {string} nodeId
   * @param {number} depth
   * @returns {{ expandedNodes: number; maxHeight: number }}
   */
  const inspectGraph = (nodeId, depth) => {
    if (depth > maxDepthObserved) {
      maxDepthObserved = depth;
    }
    if (visiting.has(nodeId)) {
      const cycleStart = stack.indexOf(nodeId);
      const cyclePath = [...stack.slice(Math.max(0, cycleStart)), nodeId].join(" -> ");
      errors.push({
        code: "CYCLE_DETECTED",
        severity: "error",
        message: `Cycle detected in spec.elements: ${cyclePath}.`,
        elementId: nodeId,
        path: `elements.${nodeId}.children`,
        suggestion: `Break the cycle involving "${nodeId}" so spec.elements forms a finite tree/DAG.`,
      });
      return { expandedNodes: 1, maxHeight: 0 };
    }

    const cached = memoStats.get(nodeId);
    if (cached) {
      const totalDepth = depth + cached.maxHeight;
      if (totalDepth > maxDepthObserved) {
        maxDepthObserved = totalDepth;
      }
      if (!depthViolationRecorded && totalDepth > MAX_SPEC_DEPTH) {
        depthViolationRecorded = true;
        errors.push({
          code: "MAX_DEPTH_EXCEEDED",
          severity: "error",
          message: `Maximum spec nesting depth exceeded (depth ${totalDepth} > limit ${MAX_SPEC_DEPTH}) at "${nodeId}".`,
          elementId: nodeId,
          path: `elements.${nodeId}`,
          suggestion: `Flatten element hierarchy so nesting depth stays <= ${MAX_SPEC_DEPTH}.`,
        });
      }
      return cached;
    }

    if (depth > MAX_SPEC_DEPTH) {
      if (!depthViolationRecorded) {
        depthViolationRecorded = true;
        errors.push({
          code: "MAX_DEPTH_EXCEEDED",
          severity: "error",
          message: `Maximum spec nesting depth exceeded (depth ${depth} > limit ${MAX_SPEC_DEPTH}) at "${nodeId}".`,
          elementId: nodeId,
          path: `elements.${nodeId}`,
          suggestion: `Flatten element hierarchy so nesting depth stays <= ${MAX_SPEC_DEPTH}.`,
        });
      }
      return { expandedNodes: 1, maxHeight: 0 };
    }

    visiting.add(nodeId);
    stack.push(nodeId);

    const rawEl = elements[nodeId];
    let expandedNodes = 1;
    let maxHeight = 0;

    if (isPlainJsonObject(rawEl) && Array.isArray(rawEl.children)) {
      for (const childId of rawEl.children) {
        if (typeof childId === "string" && hasOwn(elements, childId)) {
          const childStats = inspectGraph(childId, depth + 1);
          expandedNodes = Math.min(MAX_RENDER_NODES + 1, expandedNodes + childStats.expandedNodes);
          maxHeight = Math.max(maxHeight, childStats.maxHeight + 1);
        }
      }
    }

    stack.pop();
    visiting.delete(nodeId);

    const stats = { expandedNodes, maxHeight };
    memoStats.set(nodeId, stats);
    return stats;
  };

  let expandedNodes = 0;
  if (rootId && hasOwn(elements, rootId)) {
    const rootStats = inspectGraph(rootId, 0);
    expandedNodes = rootStats.expandedNodes;
    if (expandedNodes > MAX_RENDER_NODES) {
      errors.push({
        code: "MAX_NODES_EXCEEDED",
        severity: "error",
        message: `Spec expands to more than ${MAX_RENDER_NODES} rendered nodes (possible DAG explosion).`,
        elementId: rootId,
        path: "root",
        suggestion: `Reduce repeated child references or total elements to <= ${MAX_RENDER_NODES}.`,
      });
    }
  }

  for (const [elementId] of elementEntries) {
    if (!FORBIDDEN_OBJECT_KEYS.has(elementId) && !memoStats.has(elementId)) {
      inspectGraph(elementId, 0);
    }
  }

  return {
    elementCount,
    expandedNodes: Math.max(expandedNodes, elementCount),
    maxDepth: maxDepthObserved,
  };
}

/**
 * Builds a structured LLM-ready repair prompt from a failed validation report.
 * @param {Omit<GenUiValidationReport, "repairPrompt">} report
 * @param {GenUiCatalogSchema} catalog
 * @returns {string}
 */
function buildGenUiRepairPrompt(report, catalog) {
  const allowedComponents = Object.keys(catalog.components);
  const allowedActions = Object.keys(catalog.actions ?? {});
  const lines = [
    `The previous Tone GenUI output (${report.inputKind}) failed offline validation with ${report.errors.length} error(s). Fix every issue below and return ONLY the corrected output:`,
    "",
    "### Validation Errors",
    ...report.errors.map((err, idx) => {
      const locParts = [
        err.line !== undefined ? `line ${err.line}` : null,
        err.elementId ? `element="${err.elementId}"` : null,
        err.path ? `path="${err.path}"` : null,
      ].filter(Boolean);
      const loc = locParts.length > 0 ? ` (${locParts.join(", ")})` : "";
      const fix = err.suggestion ? ` -> Fix: ${err.suggestion}` : "";
      return `${idx + 1}. [${err.code}]${loc}: ${err.message}${fix}`;
    }),
    "",
    "### Constraints Reminder",
    `- Allowed components (${allowedComponents.length}): ${allowedComponents.join(", ")}`,
    ...(allowedActions.length > 0
      ? [`- Allowed actions (${allowedActions.length}): ${allowedActions.join(", ")}`]
      : []),
    "- Forbidden keys: dangerouslySetInnerHTML, innerHTML, outerHTML, srcDoc, __proto__, constructor, prototype, render, asChild, inline on* handlers, and regex validation.",
    "- Allowed URL protocols: https:, http:, mailto:, tel:, or relative paths (/, #, ./, ../). Never emit javascript:, data:, or vbscript: URLs.",
    `- Tree limits: MAX_SPEC_DEPTH=${MAX_SPEC_DEPTH}, MAX_RENDER_NODES=${MAX_RENDER_NODES}, zero cycles, and all referenced children must exist in spec.elements.`,
  ];
  return `${lines.join("\n")}\n`;
}

/**
 * Pure-offline validator for Tone GenUI standard JSON Specs, RFC 6902 JSONL patch streams,
 * and Markdown documents with ```` ```tone-ui ```` fenced blocks.
 * @param {string} rawInput
 * @param {ValidateGenUiOptions} [options]
 * @returns {GenUiValidationReport}
 */
export function validateGenUiInput(rawInput, options = {}) {
  const catalog = options.catalog ? normalizeGenUiCatalog(options.catalog) : BUILTIN_GENUI_CATALOG;
  const catalogSource = options.catalogSource ?? (options.catalog ? "file" : "builtin");
  const catalogPath = options.catalogPath ?? null;
  const streaming = Boolean(options.stream);

  /** @type {GenUiValidationIssue[]} */
  const errors = [];
  /** @type {GenUiValidationIssue[]} */
  const warnings = [];
  let elementCount = 0;
  let expandedNodes = 0;
  let maxDepth = 0;
  let patchCount = 0;
  let blockCount = 0;

  /**
   * @param {string} blockText
   * @param {number} lineOffset
   * @returns {"spec" | "jsonl"}
   */
  const validatePayloadBlock = (blockText, lineOffset) => {
    const trimmed = blockText.trim();
    if (!trimmed) {
      errors.push({
        code: "INVALID_SPEC",
        severity: "error",
        message: "Tone GenUI payload is empty.",
        line: lineOffset,
        suggestion:
          "Provide a JSON Spec object (`{ root, elements, state }`) or RFC 6902 JSONL patches.",
      });
      return "spec";
    }

    let parsedSingle = undefined;
    let singleParseOk = false;
    /** @type {string | null} */
    let singleParseErr = null;
    try {
      parsedSingle = JSON.parse(trimmed);
      singleParseOk = true;
    } catch (err) {
      singleParseErr = err instanceof Error ? err.message : String(err);
    }

    if (singleParseOk) {
      if (
        isPlainJsonObject(parsedSingle) &&
        typeof parsedSingle.op === "string" &&
        typeof parsedSingle.path === "string" &&
        !hasOwn(parsedSingle, "elements")
      ) {
        const applied = parseAndApplyJsonlPatches(trimmed, lineOffset, errors);
        patchCount += applied.patchCount;
        const stats = validateSingleSpecObject(applied.spec, catalog, streaming, errors, warnings);
        elementCount += stats.elementCount;
        expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
        maxDepth = Math.max(maxDepth, stats.maxDepth);
        return "jsonl";
      }

      const stats = validateSingleSpecObject(parsedSingle, catalog, streaming, errors, warnings);
      elementCount += stats.elementCount;
      expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
      maxDepth = Math.max(maxDepth, stats.maxDepth);
      return "spec";
    }

    const nonEmptyLines = trimmed
      .split(/\r?\n/)
      .map((l) => l.trim())
      .filter((l) => Boolean(l) && !l.startsWith("//"));

    if (nonEmptyLines.length > 1 || nonEmptyLines[0]?.includes('"op"')) {
      /** @type {GenUiValidationIssue[]} */
      const patchErrors = [];
      const applied = parseAndApplyJsonlPatches(blockText, lineOffset, patchErrors);
      if (applied.validPatchLines > 0) {
        errors.push(...patchErrors);
        patchCount += applied.patchCount;
        const stats = validateSingleSpecObject(applied.spec, catalog, streaming, errors, warnings);
        elementCount += stats.elementCount;
        expandedNodes = Math.max(expandedNodes, stats.expandedNodes);
        maxDepth = Math.max(maxDepth, stats.maxDepth);
        return "jsonl";
      }
      if (nonEmptyLines.some((l) => l.startsWith("{") && l.includes('"op"'))) {
        errors.push(...patchErrors);
        return "jsonl";
      }
    }

    errors.push({
      code: "INVALID_JSON",
      severity: "error",
      message: `Invalid JSON input: ${singleParseErr ?? "unable to parse JSON or JSONL"}.`,
      line: lineOffset,
      suggestion:
        "Output valid JSON (`{ root, elements, state }`), RFC 6902 JSONL patches, or a ```tone-ui fenced Markdown block.",
    });
    return "spec";
  };

  /** @type {"spec" | "jsonl" | "markdown-fence"} */
  let inputKind = "spec";
  const fences = extractToneUiFences(rawInput);

  if (fences.length > 0) {
    inputKind = "markdown-fence";
    blockCount = fences.length;
    for (const block of fences) {
      if (!block.closed) {
        if (streaming) {
          warnings.push({
            code: "PENDING_ELEMENT",
            severity: "warning",
            message: `Unclosed \`\`\`tone-ui fence starting at line ${block.startLine} (streaming mode).`,
            line: block.startLine,
          });
        } else {
          errors.push({
            code: "INVALID_SPEC",
            severity: "error",
            message: `Unclosed \`\`\`tone-ui fenced code block starting at line ${block.startLine}.`,
            line: block.startLine,
            suggestion: "Close the ```tone-ui fenced code block with ```.",
          });
        }
      }
      if (block.content.trim()) {
        validatePayloadBlock(block.content, block.startLine);
      } else if (!streaming) {
        errors.push({
          code: "INVALID_SPEC",
          severity: "error",
          message: `Empty \`\`\`tone-ui fenced code block at line ${block.startLine}.`,
          line: block.startLine,
          suggestion:
            "Place a valid Tone GenUI JSON Spec or RFC 6902 JSONL patches inside the fence.",
        });
      }
    }
  } else {
    blockCount = 1;
    inputKind = validatePayloadBlock(rawInput, 1);
  }

  /** @type {Omit<GenUiValidationReport, "repairPrompt">} */
  const baseReport = {
    ok: errors.length === 0,
    inputKind,
    streaming,
    catalogSource,
    catalogPath,
    stats: {
      elementCount,
      expandedNodes,
      maxDepth,
      patchCount,
      blockCount,
      errorCount: errors.length,
      warningCount: warnings.length,
    },
    errors,
    warnings,
  };

  if (!baseReport.ok || options.includeRepairPrompt) {
    return {
      ...baseReport,
      ...(baseReport.ok ? {} : { repairPrompt: buildGenUiRepairPrompt(baseReport, catalog) }),
    };
  }

  return baseReport;
}

/**
 * @param {CliRuntime["stdin"]} runtimeStdin
 * @param {CodingAgentDetection} agentEnv
 * @returns {Promise<string>}
 */
async function readStdinText(runtimeStdin, agentEnv) {
  if (typeof runtimeStdin === "function") {
    return await runtimeStdin();
  }
  if (typeof runtimeStdin === "string") {
    return runtimeStdin;
  }
  if (process.stdin.isTTY && agentEnv.isCodingAgent) {
    throw new CliUsageError(
      'No stdin piped in non-interactive coding-agent mode. Pass a file path or pipe input into "tonenote genui validate -".'
    );
  }
  /** @type {Buffer[]} */
  const chunks = [];
  for await (const chunk of process.stdin) {
    chunks.push(typeof chunk === "string" ? Buffer.from(chunk, "utf8") : Buffer.from(chunk));
  }
  return Buffer.concat(chunks).toString("utf8");
}

/**
 * @param {{
 *   args: string[];
 *   options: ParsedCliOptions;
 *   fetchFn: typeof globalThis.fetch;
 *   cwd: string;
 *   stdout: (text: string) => void;
 *   stderr: (text: string) => void;
 *   stdin?: CliRuntime["stdin"];
 *   agentEnv: CodingAgentDetection;
 *   timeoutMs: number;
 * }} ctx
 * @returns {Promise<number>}
 */
async function handleGenUi({
  args,
  options,
  fetchFn,
  cwd,
  stdout,
  stderr,
  stdin,
  agentEnv,
  timeoutMs,
}) {
  const subcommand = (args[0] ?? "").trim().toLowerCase();
  if (!subcommand) {
    throw new CliUsageError(
      'Missing genui subcommand. Expected "prompt" or "validate". Run "tonenote genui --help" for usage.'
    );
  }

  if (subcommand === "prompt") {
    const origin = normalizeOrigin(options.origin, {
      allowInsecureHttp: options.allowInsecureHttp,
    });
    const loaded = await loadGenUiCatalog({
      catalogPath: options.catalog,
      cwd,
      origin,
      fetchFn,
      timeoutMs,
      allowRemote: true,
    });

    const format = /** @type {GenUiPromptFormat} */ (
      options.formatExplicit ? options.format : "compact"
    );
    const mode = /** @type {GenUiPromptMode} */ (options.mode ?? "standalone");
    const groups = options.groups
      ? options.groups
          .split(",")
          .map((g) => g.trim())
          .filter(Boolean)
      : undefined;
    const components = options.components
      ? options.components
          .split(",")
          .map((c) => c.trim())
          .filter(Boolean)
      : undefined;

    const compiled = compileGenUiPrompt(loaded.catalog, {
      groups,
      components,
      format,
      mode,
    });

    if (options.json) {
      stdout(
        `${JSON.stringify(
          {
            ...compiled,
            source: loaded.source,
            catalogPath: loaded.path,
            detectedAgent: agentEnv.agent,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    stdout(compiled.prompt);
    stderr(
      `[tone-genui] format=${compiled.format} mode=${compiled.mode} components=${compiled.selectedComponents.length}/${compiled.totalComponents} groups=${compiled.selectedGroups.join(",")} chars=${compiled.chars} estTokens=${compiled.estimatedTokens} source=${loaded.source}\n`
    );
    return 0;
  }

  if (subcommand === "validate") {
    const targetArg = args[1];
    if (!targetArg) {
      throw new CliUsageError(
        'Missing input file or "-". Usage: tonenote genui validate <file|-> [--catalog <path>] [--stream] [--repair-prompt] [--json]'
      );
    }

    const origin = normalizeOrigin(options.origin, {
      allowInsecureHttp: options.allowInsecureHttp,
    });
    const loaded = await loadGenUiCatalog({
      catalogPath: options.catalog,
      cwd,
      origin,
      fetchFn,
      timeoutMs,
      allowRemote: false,
    });

    let rawInput;
    if (targetArg === "-") {
      rawInput = await readStdinText(stdin, agentEnv);
    } else {
      const resolvedFile = path.resolve(cwd, targetArg);
      try {
        rawInput = await readFile(resolvedFile, "utf8");
      } catch (error) {
        const detail = error instanceof Error ? error.message : String(error);
        throw new CliUsageError(`Failed to read input file "${targetArg}": ${detail}`);
      }
    }

    const report = validateGenUiInput(rawInput, {
      catalog: loaded.catalog,
      catalogSource: /** @type {"file" | "local" | "builtin"} */ (loaded.source),
      catalogPath: loaded.path,
      stream: options.stream,
      includeRepairPrompt: options.repairPrompt || options.json,
    });

    if (options.json) {
      stdout(`${JSON.stringify(report, null, 2)}\n`);
      return report.ok ? 0 : 1;
    }

    if (options.repairPrompt) {
      if (report.ok) {
        stdout(
          `✓ Tone GenUI validation passed (${report.inputKind}, elements=${report.stats.elementCount}, depth=${report.stats.maxDepth}, nodes=${report.stats.expandedNodes}${report.stats.warningCount > 0 ? `, warnings=${report.stats.warningCount}` : ""}).\n`
        );
        return 0;
      }
      stdout(report.repairPrompt ?? "");
      stderr(
        `[tone-genui] Validation failed with ${report.stats.errorCount} error(s); emitted LLM repair prompt on stdout.\n`
      );
      return 1;
    }

    if (report.ok) {
      const lines = [
        `✓ Tone GenUI validation passed (kind=${report.inputKind}, elements=${report.stats.elementCount}, depth=${report.stats.maxDepth}, nodes=${report.stats.expandedNodes}, catalog=${report.catalogSource})`,
      ];
      if (report.warnings.length > 0) {
        lines.push(`Warnings (${report.warnings.length}):`);
        for (const warn of report.warnings) {
          lines.push(`  ! [${warn.code}] ${warn.message}`);
        }
      }
      stdout(`${lines.join("\n")}\n`);
      return 0;
    }

    const lines = [
      `✗ Tone GenUI validation failed (${report.stats.errorCount} error${report.stats.errorCount === 1 ? "" : "s"}, kind=${report.inputKind}):`,
      ...report.errors.map((err) => {
        const locParts = [
          err.line !== undefined ? `line ${err.line}` : null,
          err.path ?? err.elementId ?? null,
        ].filter(Boolean);
        const loc = locParts.length > 0 ? ` (${locParts.join(" ")})` : "";
        return `  - [${err.code}]${loc}: ${err.message}${err.suggestion ? `\n    Fix: ${err.suggestion}` : ""}`;
      }),
      "",
      'Tip: re-run with "--repair-prompt" or "--json" for LLM-ready repair diagnostics.',
    ];
    stdout(`${lines.join("\n")}\n`);
    return 1;
  }

  throw new CliUsageError(
    `Unknown genui subcommand "${subcommand}". Expected "prompt" or "validate".`
  );
}

/**
 * @param {readonly string[]} argv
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
  const agentEnv = detectCodingAgent({ env: runtime.env, isTTY: runtime.isTTY });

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
        const compoundHelp = args[1] ? formatCommandHelp(`${args[0]} ${args[1]}`) : null;
        const subHelp = compoundHelp ?? formatCommandHelp(args[0]);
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
      const compoundHelp = args[0] ? formatCommandHelp(`${command} ${args[0]}`) : null;
      const subHelp = compoundHelp ?? formatCommandHelp(command);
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
    if (command === "init-agent") {
      return await handleInitAgent({ options, cwd, homeDir, stdout, stderr, agentEnv });
    }
    if (command === "genui") {
      return await handleGenUi({
        args,
        options,
        fetchFn,
        cwd,
        stdout,
        stderr,
        stdin: runtime.stdin,
        agentEnv,
        timeoutMs,
      });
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
