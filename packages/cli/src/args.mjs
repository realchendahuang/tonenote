import {
  DEFAULT_FETCH_TIMEOUT_MS,
  DEFAULT_ORIGIN,
  MAX_RENDER_NODES,
  MAX_SPEC_DEPTH,
  VALID_FRAMEWORKS,
} from "./constants.mjs";
import { CliUsageError } from "./utils.mjs";

/**
 * @typedef {import("./cli.d.mts").ParsedCliOptions} ParsedCliOptions
 */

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
  init <slug> [options]          Initialize a pack (<slug>), project guardrail/gate (--gate), or global skill (--skill)
  init-agent [options]           Idempotently inject Tone UI & GenUI guide into host rule files (alias: init --gate)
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

Live-Sync Skill CLI (Offline Audit, Zero-Playwright CDP Verify, AI-to-AI Handoff & Comparator):
  Offline compliance audit (audit, scan, fix, verify [--review-pack] [--motion], compare, check-update, theme),
  AI-to-AI sanitized handoff (handoff --to reviewer|ux|worker, --validate-verdict), and progressive disclosure
  (start, lite, principles, api, recipe, guide [multi-agent]) live in the Live-Sync Skill CLI tone.mjs
  installed by "tonenote skill install --global":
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
(audit, scan, fix, verify [--review-pack] [--motion], compare, check-update, theme),
AI-to-AI sanitized handoff (handoff --to reviewer|ux|worker, --validate-verdict),
and progressive disclosure (start, lite, principles, api, recipe, guide [multi-agent]).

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
  --format <fmt>                 Preset: all | core | css | vanilla | tailwind | shadcn | dtcg |
                                 figma | swiftui | compose | wxss | native (default: all)
  --scenes <all|none|csv>        Download example scenes under examples/*.tsx
                                 (default: all when --format all, none for other formats)
  --force                        Overwrite files if destination directory is non-empty
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output pull summary as JSON
  -h, --help                     Show this help message
`;
  }
  if (command === "init") {
    return `Usage: tonenote init <slug> [options]                 # Pack + Agent Mode (pull .tonenote/<slug>/ & wire host rules)
       tonenote init --gate [options]                 # Guardrail & Gate Mode (offline rule blocks + package.json/git gate; mirrors "tone.mjs init")
       tonenote init --skill [--global|--dir <path>]  # Global Skill Mode (alias for "tonenote skill install")

Unified Dual-CLI Init Mental Model:
  - Pack Mode (<slug>): downloads .tonenote/<slug>/ pack files and idempotently wires agent marker blocks.
    Add --gate / --script / --git-hook to also wire package.json lint:tone/prebuild & pre-commit checks.
  - Guardrail & Gate Mode (no <slug>, e.g. --gate / --target auto / --file / --lang): runs 100% offline,
    syncs <!-- tone-ui:start --> ... <!-- tone-ui:end --> host rule blocks (aligned 1:1 with "tone.mjs init"
    and "tonenote init-agent"), and optionally installs lint:tone/prebuild & .git/hooks/pre-commit gates.
  - Host Target Aliases: --agent, --target, and --hosts accept the exact same host list:
    agents | claude | cursor | codex | antigravity | windsurf | cline | roo | opencode | auto | all

Options:
  --agent / --target / --hosts <targets>
                                 Host targets (comma-separated; default: auto-detect; aliases are interchangeable)
  --gate                         Wire strict "lint:tone --align" + "prebuild" gate in package.json (offline when <slug> omitted)
  --script                       Wire "lint:tone" audit script in package.json
  --git-hook                     Install idempotent Tone UI pre-commit check in .git/hooks/pre-commit
  --pm <pnpm|npm|bun|yarn>       Package manager used for scripts.prebuild with --gate (default: npm)
  --skill                        Install or update the global Live-Sync Skill (delegates to "tonenote skill install")
  -g, --global                   With --skill: explicitly target global user skill roots
  --dir <path>                   Pack destination directory (default: .tonenote/<slug>) or custom skill dir with --skill
  --file <path>                  Guardrail mode: single target file path (mutually exclusive with --target/--agent/--hosts)
  --lang <zh|en>                 Guardrail mode: guide language zh | en (default: en)
  --dry-run                      Guardrail/Gate mode: preview changes without writing files
  --cjk                          Enable CJK mixed typography guardrails in pack mode
  --format <fmt>                 Pack format preset (default: all)
  --scenes <all|none|csv>        Example scenes to pull (default: all when --format all, else none)
  --force                        Overwrite non-empty non-ToneNote destination directory
  --origin <url>                 ToneNote origin URL (default: ${DEFAULT_ORIGIN})
  --json                         Output unified machine-readable init summary as JSON
  -h, --help                     Show this help message

Examples:
  tonenote init tone --agent auto --cjk
  tonenote init tone --hosts cursor,claude --gate
  tonenote init --gate --target auto --git-hook
  tonenote init --skill --global
  node ~/.agents/skills/tone-ui/scripts/tone.mjs init . --target auto --gate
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
Aligned 1:1 with "tonenote init --gate" and "node tone.mjs init".

Options:
  --file <path>                  Single target file path (default: AGENTS.md; mutually exclusive with --target/--agent/--hosts)
  --target / --agent / --hosts <targets>
                                 Host targets (writes Tone UI rule blocks; aliases are interchangeable):
                                 agents | claude | cursor | codex | antigravity | windsurf |
                                 cline | roo | opencode | auto | all (comma-separated allowed;
                                 claude -> .claude/rules/tone-ui.md, windsurf -> .windsurf/rules/tone-ui.md,
                                 cursor -> .cursor/rules/tone-ui.mdc, others incl. antigravity -> AGENTS.md)
  --lang <zh|en>                 Guide language: zh | en (default: en)
  --gate                         Also wire strict "lint:tone --align" + "prebuild" gate in package.json
  --script                       Also wire "lint:tone" audit script in package.json
  --git-hook                     Also install Tone UI pre-commit check in .git/hooks/pre-commit
  --pm <pnpm|npm|bun|yarn>       Package manager for scripts.prebuild with --gate (default: npm)
  --dry-run                      Print resulting file content without writing to disk
  --json                         Output machine-readable JSON summary
  -h, --help                     Show this help message

Examples:
  tonenote init-agent
  tonenote init-agent --file AGENTS.md --lang zh
  tonenote init-agent --target auto --lang zh
  tonenote init-agent --hosts all --dry-run
  tonenote init --gate --target auto --git-hook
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
  --catalog <path>               Path to catalog JSON file (auto-detects local or built-in 59-component catalog)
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
  "--hosts",
  "--pm",
  "--framework",
]);
const BOOLEAN_FLAGS = new Set([
  "--global",
  "-g",
  "--skill",
  "--gate",
  "--script",
  "--git-hook",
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

const COMMAND_ALLOWED_FLAGS = {
  list: new Set([
    "--kind",
    "--category",
    "--cluster",
    "--mode",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  search: new Set([
    "--kind",
    "--category",
    "--cluster",
    "--mode",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  info: new Set(["--origin", "--timeout", "--allow-insecure-http", "--json", "--help", "-h"]),
  add: new Set([
    "--framework",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  skill: new Set([
    "--global",
    "-g",
    "--dir",
    "--cjk",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  pull: new Set([
    "--dir",
    "--cjk",
    "--format",
    "--scenes",
    "--force",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  init: new Set([
    "--agent",
    "--target",
    "--hosts",
    "--dir",
    "--file",
    "--lang",
    "--cjk",
    "--format",
    "--scenes",
    "--force",
    "--gate",
    "--script",
    "--git-hook",
    "--pm",
    "--skill",
    "--global",
    "-g",
    "--dry-run",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  status: new Set([
    "--dir",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--trust-lock-origin",
    "--json",
    "--help",
    "-h",
  ]),
  "init-agent": new Set([
    "--file",
    "--target",
    "--agent",
    "--hosts",
    "--lang",
    "--gate",
    "--script",
    "--git-hook",
    "--pm",
    "--dry-run",
    "--json",
    "--help",
    "-h",
  ]),
  genui: new Set([
    "--catalog",
    "--groups",
    "--components",
    "--format",
    "--mode",
    "--lang",
    "--stream",
    "--repair-prompt",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--json",
    "--help",
    "-h",
  ]),
  update: new Set([
    "--dir",
    "--origin",
    "--timeout",
    "--allow-insecure-http",
    "--trust-lock-origin",
    "--format",
    "--scenes",
    "--cjk",
    "--force",
    "--json",
    "--help",
    "-h",
  ]),
};

/**
 * @param {readonly string[]} argv
 * @returns {{ command: string | undefined; args: string[]; options: ParsedCliOptions }}
 */
export function parseArgs(argv) {
  /** @type {string[]} */
  const positionals = [];
  /** @type {string[]} */
  const seenFlags = [];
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
    hosts: undefined,
    hostsExplicit: false,
    pm: undefined,
    framework: undefined,
    frameworkExplicit: false,
    global: false,
    skill: false,
    gate: false,
    script: false,
    gitHook: false,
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
      seenFlags.push(flag);
      if (flag === "--global" || flag === "-g") options.global = true;
      else if (flag === "--skill") options.skill = true;
      else if (flag === "--gate") options.gate = true;
      else if (flag === "--script") options.script = true;
      else if (flag === "--git-hook") options.gitHook = true;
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
      const isPathFlag = flag === "--dir" || flag === "--file" || flag === "--catalog";
      if (isPathFlag ? value.length === 0 : !value.trim()) {
        throw new CliUsageError(`Flag ${flag} requires a non-empty value.`);
      }
      seenFlags.push(flag);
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
        options.dir = value;
      } else if (flag === "--file") {
        options.file = value;
      } else if (flag === "--lang") {
        options.lang = value.trim().toLowerCase();
      } else if (flag === "--catalog") {
        options.catalog = value;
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
      } else if (flag === "--hosts") {
        options.hosts = value.trim().toLowerCase();
        options.hostsExplicit = true;
      } else if (flag === "--pm") {
        options.pm = value.trim().toLowerCase();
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
  if (command && !options.help && !options.version) {
    const allowed = Object.prototype.hasOwnProperty.call(COMMAND_ALLOWED_FLAGS, command)
      ? COMMAND_ALLOWED_FLAGS[/** @type {keyof typeof COMMAND_ALLOWED_FLAGS} */ (command)]
      : null;
    if (allowed) {
      for (const flag of seenFlags) {
        if (!allowed.has(flag)) {
          throw new CliUsageError(
            `Option "${flag}" is not supported by "tonenote ${command}". Run "tonenote ${command} --help" for valid options.`
          );
        }
      }
    }
  }
  return { command, args, options };
}
