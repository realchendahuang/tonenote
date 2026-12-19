import { readFile } from "node:fs/promises";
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
export const NATIVE_FILE_SPECS = {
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
export async function resolvePackageVersion(overrideVersion) {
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
 * Returns `"vue" | "svelte" | "react" | null` (`null` when no `package.json` or no known frontend framework exists).
 * @param {string} cwd
 * @returns {Promise<"react" | "vue" | "svelte" | "vanilla" | null>}
 */
export async function detectHostFramework(cwd) {
  try {
    const raw = await readFile(path.join(cwd, "package.json"), "utf8");
    /** @type {{ dependencies?: Record<string, string>; devDependencies?: Record<string, string> }} */
    const pkg = JSON.parse(raw);
    const deps = { ...pkg.dependencies, ...pkg.devDependencies };
    /** @type {Array<"vue" | "svelte" | "react">} */
    const matches = [];
    if ("vue" in deps || "nuxt" in deps || "@nuxt/kit" in deps) matches.push("vue");
    if ("svelte" in deps || "@sveltejs/kit" in deps) matches.push("svelte");
    if ("react" in deps || "next" in deps) matches.push("react");
    if (matches.length === 0) return null;
    if (matches.length > 1) {
      process.stderr.write(
        `Note: Multiple frontend frameworks detected (${matches.join(", ")}); defaulting to "${matches[0]}". Pass --framework to override.\n`
      );
    }
    return matches[0];
  } catch {
    return null;
  }
}
