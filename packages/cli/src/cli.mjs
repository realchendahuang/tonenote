import { access, mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const DEFAULT_ORIGIN = "https://tonenote.chendahuang.com";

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
  "tailwind",
  "shadcn",
  "dtcg",
  "figma",
  "swiftui",
  "compose",
  "wxss",
  "native",
]);
export const VALID_AGENTS = new Set(["cursor", "claude", "antigravity", "windsurf", "all"]);

export const ALL_AGENT_TARGETS = ["cursor", "claude", "antigravity", "windsurf"];
export const DEFAULT_AGENT_FALLBACK = ["cursor", "claude"];

export const LOCKFILE_NAME = ".tonenote-lock.json";
export const LOCKFILE_SCHEMA_VERSION = 1;
export const MARKER_BEGIN = "<!-- tonenote:begin -->";
export const MARKER_END = "<!-- tonenote:end -->";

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
let cachedVersion = null;

async function resolvePackageVersion(overrideVersion) {
  if (overrideVersion) return overrideVersion;
  if (cachedVersion) return cachedVersion;
  try {
    const raw = await readFile(PACKAGE_JSON_PATH, "utf8");
    const parsed = JSON.parse(raw);
    if (parsed && typeof parsed.version === "string" && parsed.version.trim()) {
      cachedVersion = parsed.version.trim();
      return cachedVersion;
    }
  } catch {
    // Fallback if package.json cannot be read
  }
  cachedVersion = "0.1.0";
  return cachedVersion;
}

export function isCjkAwarePackFile(filename) {
  return filename.endsWith(".md") || filename.endsWith(".css");
}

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

function validateSlug(slug) {
  if (!slug || typeof slug !== "string") {
    throw new CliUsageError("Missing required <slug> argument.");
  }
  const trimmed = slug.trim();
  if (!/^[a-z0-9][a-z0-9-]*$/i.test(trimmed)) {
    throw new CliUsageError(
      `Invalid slug "${slug}". Expected a lowercase system slug such as "claude", "linear", or "bauhaus".`
    );
  }
  return trimmed.toLowerCase();
}

function validateCluster(cluster) {
  if (cluster && !VALID_CLUSTERS.has(cluster)) {
    throw new CliUsageError(
      `Invalid --cluster "${cluster}". Expected one of: retro-computing, gaming-scifi, print-editorial, tactile-optical, art-pop, calm-organic, all.`
    );
  }
}

function validateFormat(format) {
  if (!VALID_FORMATS.has(format)) {
    throw new CliUsageError(
      `Invalid --format "${format}". Expected one of: all, core, tailwind, shadcn, dtcg, figma, swiftui, compose, wxss, native.`
    );
  }
}

function formatBytes(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  const kb = bytes / 1024;
  if (kb < 100) return `${kb.toFixed(1)} KB`;
  return `${Math.round(kb)} KB`;
}

function truncateText(text, maxLen) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return `${text.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

function toPosixDisplayPath(filePath) {
  return filePath.replace(/\\/g, "/");
}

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

  const trimmed = String(effective ?? "none")
    .trim()
    .toLowerCase();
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

async function pathExists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

class CliUsageError extends Error {
  constructor(message) {
    super(message);
    this.name = "CliUsageError";
  }
}

class CliRequestError extends Error {
  constructor(message, status = 0) {
    super(message);
    this.name = "CliRequestError";
    this.status = status;
  }
}

export function formatRootHelp(version) {
  return `ToneNote CLI (@tonenote/cli v${version})
Zero-dependency CLI to browse, search, inspect, initialize, pull, and update ToneNote Brand Reference & Style Theme packs.

Usage:
  tonenote <command> [arguments] [options]

Commands:
  list [options]                 List curated Brand References and Style Themes
  search <query> [options]       Search design systems by name, traits, or style keywords
  info <slug> [options]          Inspect manifest metadata, swatches, scenes, and endpoints
  pull <slug> [options]          Pull a context pack, scenes, or native/web token preset
  init <slug> [options]          Pull a pack and idempotently wire AI coding agent rules
  status [slug] [options]        Check tracked .tonenote packs against live content hashes
  update [slug] [options]        Re-pull one or all tracked packs using their lockfile settings

Global Options:
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw machine-readable JSON
  -h, --help                     Show help for the CLI or a specific command
  -v, --version                  Print CLI version

Examples:
  tonenote list --kind brand --category developer-tool
  tonenote list --kind theme --cluster gaming-scifi
  tonenote search "liquid glass"
  tonenote info claude
  tonenote init claude --agent cursor,claude --cjk
  tonenote pull claude --cjk --scenes all
  tonenote pull linear --format native --dir ./tokens/linear
  tonenote status
  tonenote update
`;
}

export function formatCommandHelp(command) {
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
  --cjk                          Append ?cjk=1 to .md and .css files for CJK mixed typography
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
  --cjk                          Enable CJK mixed typography guardrails (?cjk=1)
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
  "--kind",
  "--category",
  "--cluster",
  "--mode",
  "--dir",
  "--format",
  "--scenes",
  "--agent",
]);
const BOOLEAN_FLAGS = new Set(["--json", "--cjk", "--force", "--help", "-h", "--version", "-v"]);

export function parseArgs(argv) {
  const positionals = [];
  const options = {
    origin: DEFAULT_ORIGIN,
    originExplicit: false,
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
      if (flag === "--json") options.json = true;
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
      }
      continue;
    }

    throw new CliUsageError(`Unknown option "${raw}". Run "tonenote --help" for usage.`);
  }

  const command = positionals[0];
  const args = positionals.slice(1);
  return { command, args, options };
}

async function fetchOrThrow(fetchFn, url, label) {
  let response;
  try {
    response = await fetchFn(url, {
      headers: {
        Accept: "*/*",
        "User-Agent": "tonenote-cli",
      },
    });
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliRequestError(`Network error fetching ${label} (${url}): ${detail}`);
  }

  if (!response.ok) {
    throw new CliRequestError(
      `Failed to fetch ${label} (${url}): HTTP ${response.status}${response.statusText ? ` ${response.statusText}` : ""}`,
      response.status
    );
  }
  return response;
}

async function fetchJson(fetchFn, url, label) {
  const response = await fetchOrThrow(fetchFn, url, label);
  try {
    return await response.json();
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliRequestError(`Invalid JSON received from ${url}: ${detail}`, response.status);
  }
}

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
    slug: String(s.slug ?? ""),
    name: truncateText(String(s.name?.en ?? s.slug ?? ""), 24),
    kind: String(s.kind ?? "brand"),
    mode: String(s.defaultMode ?? "light"),
    category: String(s.category ?? ""),
    cluster: String(s.cluster ?? "-"),
  }));

  const widths = {
    slug: Math.max(headers.slug.length, ...rows.map((r) => r.slug.length)),
    name: Math.max(headers.name.length, ...rows.map((r) => r.name.length)),
    kind: Math.max(headers.kind.length, ...rows.map((r) => r.kind.length)),
    mode: Math.max(headers.mode.length, ...rows.map((r) => r.mode.length)),
    category: Math.max(headers.category.length, ...rows.map((r) => r.category.length)),
    cluster: Math.max(headers.cluster.length, ...rows.map((r) => r.cluster.length)),
  };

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

function buildSystemsQueryUrl(origin, { q, kind, category, cluster, mode }) {
  const url = new URL("/api/systems", origin);
  if (q) url.searchParams.set("q", q);
  if (kind && kind !== "all") url.searchParams.set("kind", kind);
  if (category && category !== "all") url.searchParams.set("category", category);
  if (cluster && cluster !== "all") url.searchParams.set("cluster", cluster);
  if (mode && mode !== "all") url.searchParams.set("mode", mode);
  return url.toString();
}

async function handleList({ options, fetchFn, stdout }) {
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

  const payload = await fetchJson(fetchFn, url, "design systems catalog");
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

async function handleSearch({ args, options, fetchFn, stdout }) {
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

  const payload = await fetchJson(fetchFn, url, `search "${query}"`);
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

async function handleInfo({ args, options, fetchFn, stdout }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote info <slug>");
  }
  const slug = validateSlug(args[0]);
  const origin = normalizeOrigin(options.origin);
  const url = `${origin}/packs/${slug}/pack.json`;

  let manifest;
  try {
    manifest = await fetchJson(fetchFn, url, `manifest for "${slug}"`);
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
    manifest.tagline?.en ? `${manifest.tagline.en}` : "",
    manifest.tagline?.zh ? `${manifest.tagline.zh}` : "",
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
    return { lockPath, data: parsed };
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliUsageError(`Corrupted lockfile at "${lockPath}": ${detail}`);
  }
}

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

async function fetchPackFileWithFallback({ fetchFn, origin, slug, filename, cjk }) {
  const nativeSpec = Object.prototype.hasOwnProperty.call(NATIVE_FILE_SPECS, filename)
    ? NATIVE_FILE_SPECS[filename]
    : null;

  if (nativeSpec) {
    const primaryUrl = `${origin}/packs/${slug}/${nativeSpec.packPath}`;
    let res;
    try {
      res = await fetchFn(primaryUrl, {
        headers: {
          Accept: "*/*",
          "User-Agent": "tonenote-cli",
        },
      });
    } catch (error) {
      const detail = error instanceof Error ? error.message : String(error);
      throw new CliRequestError(
        `Network error fetching ${slug}/${filename} (${primaryUrl}): ${detail}`
      );
    }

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
      const fallbackRes = await fetchOrThrow(fetchFn, fallbackUrl, `${slug}/${filename}`);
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

  const query = cjk && isCjkAwarePackFile(filename) ? "?cjk=1" : "";
  const url = `${origin}/packs/${slug}/${filename}${query}`;
  try {
    const res = await fetchOrThrow(fetchFn, url, `${slug}/${filename}`);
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

async function resolveLiveContentHash({ fetchFn, origin, slug, etags }) {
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
    const res = await fetchFn(apiUrl, {
      headers: {
        Accept: "application/json",
        "User-Agent": "tonenote-cli",
      },
    });
    if (res.ok) {
      const headerParsed = extractContentHashFromEtag(res.headers?.get?.("etag") ?? null);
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
        cjk,
      })
    )
  );

  const optionalFetched =
    format === "all"
      ? (
          await Promise.all(
            OPTIONAL_ALL_FILES.map(async (filename) => {
              const url = `${origin}/packs/${slug}/${filename}`;
              try {
                const res = await fetchFn(url, {
                  headers: {
                    Accept: "*/*",
                    "User-Agent": "tonenote-cli",
                  },
                });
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
        ).filter((item) => item !== null)
      : [];

  const collectedEtags = [
    ...requiredFetched.map((f) => f.etag),
    ...optionalFetched.map((f) => f.etag),
  ].filter(Boolean);

  let manifest = null;
  const existingPackFile = requiredFetched.find((f) => f.name === "pack.json");
  if (existingPackFile) {
    try {
      manifest = JSON.parse(existingPackFile.content);
    } catch {
      manifest = null;
    }
  }

  let sceneFetched = [];
  if (scenesSpec.mode !== "none") {
    if (!manifest) {
      const packUrl = `${origin}/packs/${slug}/pack.json`;
      try {
        const res = await fetchOrThrow(fetchFn, packUrl, `manifest for "${slug}"`);
        const etag = res.headers?.get?.("etag") ?? null;
        if (etag) collectedEtags.push(etag);
        manifest = await res.json();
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
    const availableScenes = [];
    for (const scene of rawScenes) {
      if (!scene || scene.id === "primitives" || scene.file === "primitives.tsx") {
        continue;
      }
      const relPath = resolveSafeScenePath(scene, slug);
      const id = String(scene.id ?? path.posix.basename(relPath, ".tsx")).trim();
      availableScenes.push({
        id,
        idLower: id.toLowerCase(),
        relPath,
        relPathLower: relPath.toLowerCase(),
        baseLower: path.posix.basename(relPath, ".tsx").toLowerCase(),
      });
    }

    let selectedScenes = [];
    if (scenesSpec.mode === "all") {
      selectedScenes = availableScenes;
    } else {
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
        const res = await fetchOrThrow(fetchFn, url, `${slug}/${scene.relPath}`);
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
  });

  await mkdir(targetDir, { recursive: true });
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

async function handlePull({ args, options, fetchFn, cwd, stdout }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote pull <slug>");
  }
  const slug = validateSlug(args[0]);
  validateFormat(options.format);
  const scenesSpec = parseScenesSpec(options.scenes, options.format, options.scenesExplicit);

  const origin = normalizeOrigin(options.origin);
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  const result = await pullPack({
    slug,
    origin,
    targetDir,
    displayDir,
    format: options.format,
    cjk: options.cjk,
    scenesSpec,
    force: options.force,
    fetchFn,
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
    ...(result.cjk ? ["cjk=1"] : []),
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

async function resolveAgentTargets(cwd, rawAgent, explicit) {
  if (explicit) {
    const tokens = String(rawAgent ?? "")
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
      return [...ALL_AGENT_TARGETS];
    }
    return [...new Set(tokens)];
  }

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

  return detected.length > 0 ? detected : [...DEFAULT_AGENT_FALLBACK];
}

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
    `- CJK typography guardrails: \`${cjk ? "enabled (?cjk=1)" : "disabled"}\``,
    `- Refresh pack: \`npx @tonenote/cli update ${slug}\``,
  ].join("\n");
}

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

async function handleInit({ args, options, fetchFn, cwd, stdout }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote init <slug>");
  }
  const slug = validateSlug(args[0]);
  validateFormat(options.format);
  const scenesSpec = parseScenesSpec(options.scenes, options.format, options.scenesExplicit);
  const agents = await resolveAgentTargets(cwd, options.agent, options.agentExplicit);

  const origin = normalizeOrigin(options.origin);
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  const pullResult = await pullPack({
    slug,
    origin,
    targetDir,
    displayDir,
    format: options.format,
    cjk: options.cjk,
    scenesSpec,
    force: options.force,
    allowSameSlug: slug,
    fetchFn,
  });

  const displayName = String(pullResult.manifest?.name?.en ?? slug);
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
    const slugCmp = String(a.lock.slug ?? "").localeCompare(String(b.lock.slug ?? ""));
    if (slugCmp !== 0) return slugCmp;
    return a.displayDir.localeCompare(b.displayDir);
  });

  return found;
}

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

async function handleStatus({ args, options, fetchFn, cwd, stdout }) {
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

  const liveByOrigin = new Map();
  await Promise.all(
    uniqueOrigins.map(async (origin) => {
      const url = buildSystemsQueryUrl(origin, {});
      const res = await fetchOrThrow(fetchFn, url, `live catalog at ${origin}`);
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
    const slug = String(entry.lock.slug ?? "");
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
      format: String(entry.lock.format ?? "all"),
      cjk: Boolean(entry.lock.cjk),
      scenes: String(entry.lock.scenes ?? "all"),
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

async function handleUpdate({ args, options, fetchFn, cwd, stdout }) {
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
    const slug = validateSlug(String(entry.lock.slug ?? ""));
    const origin = options.originExplicit
      ? normalizeOrigin(options.origin)
      : normalizeOrigin(entry.lock.origin || DEFAULT_ORIGIN);
    const format = options.formatExplicit ? options.format : String(entry.lock.format || "all");
    validateFormat(format);
    const cjk = options.cjk ? true : Boolean(entry.lock.cjk);
    const recordedScenes = entry.lock.scenes;
    const scenesSpec = options.scenesExplicit
      ? parseScenesSpec(options.scenes, format, true)
      : parseScenesSpec(recordedScenes, format, recordedScenes !== undefined);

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
      const tags = [`format=${p.format}`, `scenes=${p.scenes}`, ...(p.cjk ? ["cjk=1"] : [])].join(
        ", "
      );
      return `  ✓ ${p.slug.padEnd(20)} ${p.totalFiles} files (${formatBytes(p.totalBytes)}) · ${tags} · ${hashNote}`;
    }),
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

export async function runCli(argv, runtime = {}) {
  const fetchFn = runtime.fetch ?? globalThis.fetch;
  const cwd = runtime.cwd ?? process.cwd();
  const stdout = runtime.stdout ?? ((text) => process.stdout.write(text));
  const stderr = runtime.stderr ?? ((text) => process.stderr.write(text));

  if (typeof fetchFn !== "function") {
    stderr("Error: Global fetch API is unavailable. Please upgrade to Node.js >= 18.\n");
    return 1;
  }

  try {
    const parsed = parseArgs(argv);
    const { command, args, options } = parsed;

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
      return await handleList({ options, fetchFn, stdout });
    }
    if (command === "search") {
      return await handleSearch({ args, options, fetchFn, stdout });
    }
    if (command === "info") {
      return await handleInfo({ args, options, fetchFn, stdout });
    }
    if (command === "pull") {
      return await handlePull({ args, options, fetchFn, cwd, stdout });
    }
    if (command === "init") {
      return await handleInit({ args, options, fetchFn, cwd, stdout });
    }
    if (command === "status") {
      return await handleStatus({ args, options, fetchFn, cwd, stdout });
    }
    if (command === "update") {
      return await handleUpdate({ args, options, fetchFn, cwd, stdout });
    }

    stderr(`Error: Unknown command "${command}". Run "tonenote --help" for usage.\n`);
    return 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr(`Error: ${message}\n`);
    return 1;
  }
}
