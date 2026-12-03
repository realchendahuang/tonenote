import { mkdir, readdir, readFile, rename, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const DEFAULT_ORIGIN = "https://tonenote.cherrybook.cc";

export const VALID_KINDS = new Set(["brand", "theme", "all"]);
export const VALID_MODES = new Set(["light", "dark", "all"]);
export const VALID_FORMATS = new Set(["all", "core", "tailwind", "shadcn", "dtcg", "figma"]);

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
};

export const OPTIONAL_ALL_FILES = ["extensions.tsx"];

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
Zero-dependency CLI to browse, search, inspect, and pull ToneNote Brand Reference & Style Theme packs.

Usage:
  tonenote <command> [arguments] [options]

Commands:
  list [options]                 List curated Brand References and Style Themes
  search <query> [options]       Search design systems by name, traits, or style keywords
  info <slug> [options]          Inspect manifest metadata, swatches, scenes, and endpoints
  pull <slug> [options]          Pull a context pack or token preset into your project

Global Options:
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw machine-readable JSON
  -h, --help                     Show help for the CLI or a specific command
  -v, --version                  Print CLI version

Examples:
  tonenote list --kind brand --category developer-tool
  tonenote list --kind theme
  tonenote search "liquid glass"
  tonenote info claude
  tonenote pull claude --cjk
  tonenote pull linear --format tailwind --dir ./src/styles/linear
`;
}

export function formatCommandHelp(command) {
  if (command === "list") {
    return `Usage: tonenote list [options]

List ToneNote curated Brand References and Style Themes.

Options:
  --kind <brand|theme>           Filter by pack kind (brand = Brand References, theme = Style Themes)
  --category <cat>               Filter by category slug (e.g. developer-tool, ai-editorial, style-theme)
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
  --mode <light|dark>            Filter by supported color mode
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw JSON from /api/systems
  -h, --help                     Show this help message
`;
  }
  if (command === "info") {
    return `Usage: tonenote info <slug> [options]

Inspect manifest metadata, color swatches, scenes, and HTTP endpoints for a system pack.

Options:
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output raw pack.json manifest
  -h, --help                     Show this help message
`;
  }
  if (command === "pull") {
    return `Usage: tonenote pull <slug> [options]

Download ToneNote context pack files atomically into a local directory.

Options:
  --dir <path>                   Destination directory (default: .tonenote/<slug>)
  --cjk                          Append ?cjk=1 to .md and .css files for CJK mixed typography
  --format <fmt>                 Preset: all | core | tailwind | shadcn | dtcg | figma (default: all)
  --force                        Overwrite files if destination directory is non-empty
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output pull summary as JSON
  -h, --help                     Show this help message
`;
  }
  return null;
}

const VALUE_FLAGS = new Set(["--origin", "--kind", "--category", "--mode", "--dir", "--format"]);
const BOOLEAN_FLAGS = new Set(["--json", "--cjk", "--force", "--help", "-h", "--version", "-v"]);

export function parseArgs(argv) {
  const positionals = [];
  const options = {
    origin: DEFAULT_ORIGIN,
    kind: undefined,
    category: undefined,
    mode: undefined,
    dir: undefined,
    format: "all",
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
      if (flag === "--origin") options.origin = value.trim();
      else if (flag === "--kind") options.kind = value.trim().toLowerCase();
      else if (flag === "--category") options.category = value.trim().toLowerCase();
      else if (flag === "--mode") options.mode = value.trim().toLowerCase();
      else if (flag === "--dir") options.dir = value.trim();
      else if (flag === "--format") options.format = value.trim().toLowerCase();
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
  const headers = {
    slug: "SLUG",
    name: "NAME",
    kind: "KIND",
    mode: "MODE",
    category: "CATEGORY",
  };

  const rows = systems.map((s) => ({
    slug: String(s.slug ?? ""),
    name: truncateText(String(s.name?.en ?? s.slug ?? ""), 24),
    kind: String(s.kind ?? "brand"),
    mode: String(s.defaultMode ?? "light"),
    category: String(s.category ?? ""),
  }));

  const widths = {
    slug: Math.max(headers.slug.length, ...rows.map((r) => r.slug.length)),
    name: Math.max(headers.name.length, ...rows.map((r) => r.name.length)),
    kind: Math.max(headers.kind.length, ...rows.map((r) => r.kind.length)),
    mode: Math.max(headers.mode.length, ...rows.map((r) => r.mode.length)),
    category: Math.max(headers.category.length, ...rows.map((r) => r.category.length)),
  };

  const formatRow = (r) =>
    [
      r.slug.padEnd(widths.slug),
      r.name.padEnd(widths.name),
      r.kind.padEnd(widths.kind),
      r.mode.padEnd(widths.mode),
      r.category.padEnd(widths.category),
    ].join("  ");

  const separator = [
    "-".repeat(widths.slug),
    "-".repeat(widths.name),
    "-".repeat(widths.kind),
    "-".repeat(widths.mode),
    "-".repeat(widths.category),
  ].join("  ");

  return [formatRow(headers), separator, ...rows.map(formatRow)].join("\n");
}

function buildSystemsQueryUrl(origin, { q, kind, category, mode }) {
  const url = new URL("/api/systems", origin);
  if (q) url.searchParams.set("q", q);
  if (kind && kind !== "all") url.searchParams.set("kind", kind);
  if (category && category !== "all") url.searchParams.set("category", category);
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

  const origin = normalizeOrigin(options.origin);
  const url = buildSystemsQueryUrl(origin, {
    kind: options.kind,
    category: options.category,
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
  stdout(`Tip: run "tonenote info <slug>" or "tonenote pull <slug>" to inspect or install.\n`);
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

  const origin = normalizeOrigin(options.origin);
  const url = buildSystemsQueryUrl(origin, {
    q: query,
    kind: options.kind,
    category: options.category,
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
    "Quick Pull:",
    `  tonenote pull ${slug}`,
    `  tonenote pull ${slug} --cjk`
  );

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

async function ensureDirectoryWritable(targetDir, displayDir, force) {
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
  if (entries.length > 0 && !force) {
    throw new CliUsageError(
      `Refusing to overwrite non-empty directory "${displayDir}" (${entries.length} existing item${entries.length === 1 ? "" : "s"}). Pass --force to overwrite or choose another --dir.`
    );
  }
}

async function writeFileAtomically(targetDir, filename, content) {
  const finalPath = path.join(targetDir, filename);
  const rand = Math.random().toString(36).slice(2, 10);
  const tempPath = path.join(targetDir, `.${filename}.tmp-${process.pid}-${rand}`);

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
  const normalizedDir = displayDir.replace(/\\/g, "/");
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

async function handlePull({ args, options, fetchFn, cwd, stdout }) {
  if (args.length === 0) {
    throw new CliUsageError("Missing required <slug>. Usage: tonenote pull <slug>");
  }
  const slug = validateSlug(args[0]);
  if (!VALID_FORMATS.has(options.format)) {
    throw new CliUsageError(
      `Invalid --format "${options.format}". Expected one of: all, core, tailwind, shadcn, dtcg, figma.`
    );
  }

  const origin = normalizeOrigin(options.origin);
  const displayDir = options.dir ?? path.join(".tonenote", slug);
  const targetDir = path.resolve(cwd, displayDir);

  await ensureDirectoryWritable(targetDir, displayDir, options.force);

  const fileList = FORMAT_FILES[options.format];
  const requiredFetched = await Promise.all(
    fileList.map(async (filename) => {
      const query = options.cjk && isCjkAwarePackFile(filename) ? "?cjk=1" : "";
      const url = `${origin}/packs/${slug}/${filename}${query}`;
      try {
        const res = await fetchOrThrow(fetchFn, url, `${slug}/${filename}`);
        const content = await res.text();
        return {
          name: filename,
          url,
          content,
          bytes: new TextEncoder().encode(content).byteLength,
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
    })
  );

  const optionalFetched =
    options.format === "all"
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
                };
              } catch {
                return null;
              }
            })
          )
        ).filter((item) => item !== null)
      : [];

  const fetchedFiles = [...requiredFetched, ...optionalFetched];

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

  const totalBytes = written.reduce((sum, f) => sum + f.bytes, 0);

  if (options.json) {
    stdout(
      `${JSON.stringify(
        {
          slug,
          origin,
          dir: targetDir,
          format: options.format,
          cjk: options.cjk,
          totalFiles: written.length,
          totalBytes,
          files: written,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const modeTags = [`format=${options.format}`, ...(options.cjk ? ["cjk=1"] : [])].join(", ");
  const lines = [
    `Pulled ToneNote pack "${slug}" (${modeTags}) -> ${displayDir}`,
    "",
    ...written.map((f) => `  ✓ ${f.name.padEnd(22)} ${formatBytes(f.bytes)}`),
    "",
    `Total: ${written.length} file${written.length === 1 ? "" : "s"} (${formatBytes(totalBytes)})`,
    "",
    buildAgentNextStep(slug, displayDir, options.format, options.cjk),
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

    stderr(`Error: Unknown command "${command}". Run "tonenote --help" for usage.\n`);
    return 1;
  } catch (error) {
    const message = error instanceof Error ? error.message : String(error);
    stderr(`Error: ${message}\n`);
    return 1;
  }
}
