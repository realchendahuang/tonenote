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

import { execFile } from "node:child_process";
import { createHash } from "node:crypto";
import { chmod, readdir, readFile, stat } from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import {
  analyzeProjectAlignment,
  buildAlignmentReceipt,
  type AlignmentCompletionReceipt,
  type AlignmentInputFile,
} from "../../packages/core/src/align.ts";
import {
  auditBrandComplianceRules,
  TONE_AUDIT_RULES_CATALOG,
  TONE_MOTION_AUDIT_RULES_CATALOG,
  TONE_TOTAL_AUDIT_RULE_COUNT,
  TONE_VISUAL_AUDIT_RULES_CATALOG,
} from "../../packages/core/src/audit.ts";
import { applyToneCodemod, type ToneCodemodReplacement } from "../../packages/core/src/codemod.ts";
import {
  TONE_INIT_DETECTION_SPECS,
  TONE_INIT_HOST_TARGETS,
  TONE_INIT_RULE_DESTINATION_ORDER,
  type ToneInitRuleDestination,
} from "../../packages/core/src/hosts.ts";
import { TONE_PRINCIPLES, TONE_PRINCIPLES_CHARTER } from "../../packages/core/src/principles.ts";
import {
  deriveToneOklchTheme,
  resolveToneFontPreset,
  TONE_DENSITY_IDS,
  TONE_FONT_SIZES,
  TONE_FONT_WEIGHT_IDS,
  TONE_RADIUS_IDS,
  type ToneCanvasId,
  type ToneDensityId,
  type ToneFontSizeId,
  type ToneFontWeightId,
  type ToneRadiusId,
} from "../../packages/core/src/theme-engine.ts";
import { TONE_UI_DISPLAY_VERSION, TONE_UI_VERSION } from "../../packages/core/src/types.ts";
import { TONE_DEFAULT_CANVAS_SCHEMA } from "../../packages/tokens/src/schema/palettes.ts";
import type {
  EmbeddedOfflineDocsSnapshot,
  ProgressiveGuideSlug,
  ProgressiveRecipeSlug,
} from "../build-progressive-docs.ts";
import { buildComparePage } from "./compare-builder.ts";
import {
  formatValidateVerdictText,
  type HandoffTargetRole,
  readVerdictSource,
  runHandoff,
  sanitizeUntrustedText,
  validateVerdictInput,
} from "./handoff.ts";
import { checkHtmlInlineScripts } from "./inline-js-check.ts";
import {
  compileTonePlan,
  PLAN_ARCHETYPE_IDS,
  PLAN_MAX_BYTES,
  PLAN_STACKS,
  type PlanStack,
} from "./plan.ts";
import {
  generateToneScaffold,
  listScaffoldArchetypes,
  SCAFFOLD_ARCHETYPE_IDS,
  SCAFFOLD_STACKS,
  writeToneScaffold,
} from "./scaffold.ts";
import { runSpringCommand } from "./spring-cmd.ts";
import {
  decodeInlinePayload,
  renderGeneratedTokensCss,
  renderToneTokenSlice,
  renderToneTokenSlicesIndex,
  TONE_STYLE_SLICE_IDS,
  TONE_STYLE_SLICE_SPECS,
  TONE_TOKEN_SLICE_IDS,
  TONE_TOKEN_SLICE_MAX_BYTES,
  type ToneStyleSliceId,
  type ToneTokenSliceId,
} from "./token-slices.ts";
import { runCheckUpdate } from "./update-check.ts";
import { runVerify, type VerifyEngineChoice } from "./verify.ts";
import {
  atomicWriteFile,
  ensureToneWorkdirForPath,
  findClosestChoice,
  isDirectExecution,
  pathExists,
  readTextIfExists,
  realpathOrResolve,
  resolveCacheDir,
} from "./workspace.ts";

declare const __TONE_ORIGIN__: string;
declare const __TONE_BUILD_HASH__: string;
declare const __TONE_DECLARED_VARS__: string[];
declare const __TONE_EMBEDDED_DOCS__: string;

const DEFAULT_ORIGIN =
  typeof __TONE_ORIGIN__ === "string" && __TONE_ORIGIN__
    ? __TONE_ORIGIN__
    : "https://tonenote.chendahuang.com";
const BUILD_HASH = typeof __TONE_BUILD_HASH__ === "string" ? __TONE_BUILD_HASH__ : "dev";
const DECLARED_TONE_VARS: ReadonlySet<string> = new Set(
  typeof __TONE_DECLARED_VARS__ !== "undefined" && Array.isArray(__TONE_DECLARED_VARS__)
    ? __TONE_DECLARED_VARS__
    : []
);

let cachedEmbeddedDocsSnapshot: EmbeddedOfflineDocsSnapshot | null = null;

function getInflatedEmbeddedDocsSnapshot(): EmbeddedOfflineDocsSnapshot {
  if (!cachedEmbeddedDocsSnapshot) {
    cachedEmbeddedDocsSnapshot = JSON.parse(
      decodeInlinePayload(__TONE_EMBEDDED_DOCS__)
    ) as EmbeddedOfflineDocsSnapshot;
  }
  return cachedEmbeddedDocsSnapshot;
}

function adaptEmbeddedDocOrigin(text: string, origin: string): string {
  return origin === DEFAULT_ORIGIN ? text : text.replaceAll(DEFAULT_ORIGIN, origin);
}

const FETCH_TIMEOUT_MS = 12_000;

function resolveFetchTimeoutMs(): number {
  const raw = process.env.TONE_UI_FETCH_TIMEOUT_MS?.trim();
  if (!raw || !/^\d+$/.test(raw)) return FETCH_TIMEOUT_MS;
  const parsed = Number(raw);
  if (!Number.isSafeInteger(parsed) || parsed < 50) return FETCH_TIMEOUT_MS;
  return Math.min(60_000, parsed);
}

function isOfflineRequested(flags: Pick<CliFlags, "offline">): boolean {
  return flags.offline || process.env.TONE_UI_OFFLINE === "1";
}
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

const SCRIPT_PATH = realpathOrResolve(fileURLToPath(import.meta.url));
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
  help: boolean;
  quiet: boolean;
  json: boolean;
  raw: boolean;
  offline: boolean;
  noSelfUpdate: boolean;
  selfUpdate: boolean;
  update: boolean;
  force: boolean;
  check: boolean;
  script: boolean;
  writePlan: boolean;
  write: boolean;
  fix: boolean;
  align: boolean;
  receipt: boolean;
  gate: boolean;
  gitHook: boolean;
  skill: boolean;
  full: boolean;
  reviewPack: boolean;
  sheet: boolean;
  mask: boolean;
  strict: boolean;
  dryRun: boolean;
  allowOverflow: boolean;
  internals: boolean;
  stdoutForce: boolean;
  list: boolean;
  motion: boolean;
  motionAudit?: boolean;
  motionActions: string[];
  motionTimelines: string[];
  motionScrollFilms: string[];
  motionSlow?: number;
  origin: string;
  target: string;
  targetExplicit: boolean;
  targetFlagName: string;
  layer: string;
  accent: string;
  canvas: string;
  font: string;
  density: string;
  weight: string;
  radius: string;
  pm: string;
  out: string;
  root: string;
  modes: string;
  size: string;
  compare: string;
  selector: string;
  mark: string;
  engine: string;
  baseline: string;
  themes: string;
  mode: string;
  project: string;
  brief: string;
  round: string;
  lang: string;
  role: string;
  section: string;
  slice: string;
  stack: string;
  title: string;
  format: string;
  to: string;
  reviewPackDir: string;
  receiptPath: string;
  task: string;
  anchor: string;
  constraints: string[];
  url: string;
  viewport: string;
  fixtures: string;
  bounds: string[];
  own: string[];
  forbid: string[];
  verifyCommands: string[];
  validateVerdict: string;
  packetHash: string;
  steps: string[];
  zoom?: number;
  fontWaitMs?: number;
  waitMs?: number;
  concurrency?: number;
  timeoutScale?: number;
  maxBytes?: number;
  limit: number;
}

function normalizeOrigin(raw: string): string {
  const value = (raw || process.env.TONE_UI_ORIGIN || DEFAULT_ORIGIN).trim();
  const parsed = new URL(value);
  if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
    throw new Error(`Unsupported origin protocol: ${parsed.protocol}`);
  }
  return parsed.origin;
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

async function safeSaveState(cacheDir: string, state: CacheState): Promise<void> {
  try {
    await saveState(cacheDir, state);
  } catch {
    // Sandboxed / read-only cache directories must never break progressive doc reads.
  }
}

type ProgressiveDocSource = "remote" | "offline-cache" | "embedded-offline" | "embedded-fallback";

type ProgressiveDocStatus =
  | "updated"
  | "not-modified"
  | "offline-cache"
  | "embedded-offline"
  | "embedded-fallback";

interface ResolvedProgressiveDoc {
  status: ProgressiveDocStatus;
  source: ProgressiveDocSource;
  text: string;
  offline: boolean;
  offlineFallback: boolean;
  fallbackReason?: string;
  stateMutated: boolean;
}

async function resolveProgressiveDoc(opts: {
  url: string;
  urlPath: string;
  cacheFile: string | null;
  state: CacheState | null;
  key: string;
  offline: boolean;
  embeddedContent?: () => string | null;
}): Promise<ResolvedProgressiveDoc> {
  const { url, urlPath, cacheFile, state, key, offline, embeddedContent } = opts;

  if (offline) {
    const embedded = embeddedContent ? embeddedContent() : null;
    if (embedded !== null) {
      return {
        status: "embedded-offline",
        source: "embedded-offline",
        text: embedded,
        offline: true,
        offlineFallback: true,
        stateMutated: false,
      };
    }
    const cachedText = cacheFile ? await readTextIfExists(cacheFile) : null;
    if (cachedText !== null) {
      return {
        status: "offline-cache",
        source: "offline-cache",
        text: cachedText,
        offline: true,
        offlineFallback: true,
        stateMutated: false,
      };
    }
    throw new Error(
      `Offline mode (--offline) requested, but "${urlPath}" is not embedded and has no local cache. Embedded offline commands: start, lite, principles, guide.`
    );
  }

  try {
    const res = await fetchWithEtag({
      url,
      cacheFile,
      state: state ?? {
        schemaVersion: 1,
        origin: DEFAULT_ORIGIN,
        lastSyncAt: null,
        contentHash: null,
        entries: {},
      },
      key,
      timeoutMs: resolveFetchTimeoutMs(),
    });
    if (res.status === "offline-cache") {
      return {
        status: "offline-cache",
        source: "offline-cache",
        text: res.text,
        offline: true,
        offlineFallback: true,
        ...(res.error ? { fallbackReason: res.error } : {}),
        stateMutated: false,
      };
    }
    return {
      status: res.status,
      source: "remote",
      text: res.text,
      offline: false,
      offlineFallback: false,
      stateMutated: true,
    };
  } catch (error) {
    const embedded = embeddedContent ? embeddedContent() : null;
    if (embedded !== null) {
      return {
        status: "embedded-fallback",
        source: "embedded-fallback",
        text: embedded,
        offline: true,
        offlineFallback: true,
        fallbackReason: error instanceof Error ? error.message : String(error),
        stateMutated: false,
      };
    }
    throw error;
  }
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
  const { url, cacheFile, state, key, timeoutMs = resolveFetchTimeoutMs() } = opts;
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
      try {
        await atomicWriteFile(cacheFile, text);
      } catch {
        // Ignore read-only cache directory failures after successful fetch.
      }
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

function parseOptionalNumber(raw: string, flagName: string): number {
  const value = Number(raw);
  if (!Number.isFinite(value)) {
    throw new Error(`Invalid numeric value "${raw}" for ${flagName}`);
  }
  return value;
}

function parsePositiveInt(raw: string, flagName: string): number {
  const trimmed = raw.trim();
  if (!/^\d+$/.test(trimmed)) {
    throw new Error(`Invalid positive integer "${raw}" for ${flagName}`);
  }
  const value = Number(trimmed);
  if (!Number.isSafeInteger(value) || value <= 0) {
    throw new Error(`Invalid positive integer "${raw}" for ${flagName}`);
  }
  return value;
}

const VALID_PACKAGE_MANAGERS = ["pnpm", "npm", "bun", "yarn"] as const;
type TonePackageManager = (typeof VALID_PACKAGE_MANAGERS)[number];

function resolvePackageManager(rawPm: string, fallback: TonePackageManager): TonePackageManager {
  const normalized = (rawPm || fallback).trim().toLowerCase();
  if ((VALID_PACKAGE_MANAGERS as readonly string[]).includes(normalized)) {
    return normalized as TonePackageManager;
  }
  const suggestion = findClosestChoice(normalized, VALID_PACKAGE_MANAGERS);
  throw new Error(
    `Unsupported --pm "${rawPm}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${VALID_PACKAGE_MANAGERS.join(", ")}`
  );
}

const execFileAsync = promisify(execFile);

function parseFlags(argv: string[], command = ""): { positional: string[]; flags: CliFlags } {
  const positional: string[] = [];
  const flags: CliFlags = {
    help: false,
    quiet: false,
    json: false,
    raw: false,
    offline: false,
    noSelfUpdate: false,
    selfUpdate: false,
    update: false,
    force: false,
    check: false,
    script: false,
    writePlan: false,
    write: false,
    fix: false,
    align: false,
    receipt: false,
    gate: false,
    gitHook: false,
    skill: false,
    full: false,
    reviewPack: false,
    sheet: false,
    mask: false,
    strict: false,
    dryRun: false,
    allowOverflow: false,
    internals: false,
    stdoutForce: false,
    list: false,
    motion: false,
    motionActions: [],
    motionTimelines: [],
    motionScrollFilms: [],
    origin: "",
    target: "agents",
    targetExplicit: false,
    targetFlagName: "--target",
    layer: "",
    accent: "",
    canvas: "",
    font: "",
    density: "",
    weight: "",
    radius: "",
    pm: "",
    out: "",
    root: "",
    modes: "",
    size: "",
    compare: "",
    selector: "",
    mark: "",
    engine: "",
    baseline: "",
    themes: "",
    mode: "",
    project: "",
    brief: "",
    round: "",
    lang: "",
    role: "",
    section: "",
    slice: "",
    stack: "",
    title: "",
    format: "",
    to: "",
    reviewPackDir: "",
    receiptPath: "",
    task: "",
    anchor: "",
    constraints: [],
    url: "",
    viewport: "",
    fixtures: "",
    bounds: [],
    own: [],
    forbid: [],
    verifyCommands: [],
    validateVerdict: "",
    packetHash: "",
    steps: [],
    limit: 10,
  };

  let endOfOptions = false;
  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i]!;
    if (endOfOptions) {
      positional.push(arg);
      continue;
    }
    if (arg === "--") {
      endOfOptions = true;
      continue;
    }
    const takeValue = (name: string): string => {
      if (i + 1 >= argv.length) {
        throw new Error(`Missing value for ${name}`);
      }
      return argv[++i]!;
    };

    if (arg === "--help" || arg === "-h") flags.help = true;
    else if (arg === "--quiet" || arg === "-q") flags.quiet = true;
    else if (arg === "--json") flags.json = true;
    else if (arg === "--raw") flags.raw = true;
    else if (arg === "--offline") flags.offline = true;
    else if (arg === "--no-self-update") flags.noSelfUpdate = true;
    else if (arg === "--self-update") flags.selfUpdate = true;
    else if (arg === "--update") flags.update = true;
    else if (arg === "--force" || arg === "-f") flags.force = true;
    else if (arg === "--check") flags.check = true;
    else if (arg === "--script") flags.script = true;
    else if (arg === "--write-plan") flags.writePlan = true;
    else if (arg === "--write") flags.write = true;
    else if (arg === "--fix") flags.fix = true;
    else if (arg === "--align") flags.align = true;
    else if (arg === "--receipt") {
      flags.receipt = true;
      if (command === "handoff") {
        flags.receiptPath = takeValue("--receipt");
      }
    } else if (arg.startsWith("--receipt=")) {
      flags.receipt = true;
      flags.receiptPath = arg.slice("--receipt=".length);
    } else if (arg === "--gate") flags.gate = true;
    else if (arg === "--git-hook") flags.gitHook = true;
    else if (arg === "--skill") flags.skill = true;
    else if (arg === "--full") flags.full = true;
    else if (arg === "--review-pack") {
      flags.reviewPack = true;
      if (command === "handoff") {
        flags.reviewPackDir = takeValue("--review-pack");
      }
    } else if (arg.startsWith("--review-pack=")) {
      flags.reviewPack = true;
      flags.reviewPackDir = arg.slice("--review-pack=".length);
    } else if (arg === "--sheet") flags.sheet = true;
    else if (arg === "--mask") flags.mask = true;
    else if (arg === "--strict") flags.strict = true;
    else if (arg === "--dry-run") flags.dryRun = true;
    else if (arg === "--allow-overflow") flags.allowOverflow = true;
    else if (arg === "--internals") flags.internals = true;
    else if (arg === "--stdout-force") flags.stdoutForce = true;
    else if (arg === "--list") flags.list = true;
    else if (arg === "--motion") flags.motion = true;
    else if (arg === "--motion-audit") {
      flags.motion = true;
      flags.motionAudit = true;
    } else if (arg === "--no-motion-audit") {
      flags.motionAudit = false;
    } else if (arg === "--motion-action") {
      flags.motion = true;
      flags.motionActions.push(takeValue("--motion-action"));
    } else if (arg.startsWith("--motion-action=")) {
      flags.motion = true;
      flags.motionActions.push(arg.slice("--motion-action=".length));
    } else if (arg === "--motion-timeline") {
      flags.motion = true;
      flags.motionTimelines.push(takeValue("--motion-timeline"));
    } else if (arg.startsWith("--motion-timeline=")) {
      flags.motion = true;
      flags.motionTimelines.push(arg.slice("--motion-timeline=".length));
    } else if (arg === "--motion-scroll-film") {
      flags.motion = true;
      flags.motionScrollFilms.push(takeValue("--motion-scroll-film"));
    } else if (arg.startsWith("--motion-scroll-film=")) {
      flags.motion = true;
      flags.motionScrollFilms.push(arg.slice("--motion-scroll-film=".length));
    } else if (arg === "--motion-slow") {
      flags.motion = true;
      flags.motionSlow = parseOptionalNumber(takeValue("--motion-slow"), "--motion-slow");
    } else if (arg.startsWith("--motion-slow=")) {
      flags.motion = true;
      flags.motionSlow = parseOptionalNumber(arg.slice("--motion-slow=".length), "--motion-slow");
    } else if (arg === "--origin") flags.origin = takeValue("--origin");
    else if (arg.startsWith("--origin=")) flags.origin = arg.slice("--origin=".length);
    else if (arg === "--target" || arg === "--agent" || arg === "--hosts") {
      const nextTarget = takeValue(arg);
      if (flags.targetExplicit && flags.target !== nextTarget) {
        throw new Error(
          `Conflicting host flags: ${flags.targetFlagName} "${flags.target}" vs ${arg} "${nextTarget}". Pass only one (--target, --agent, and --hosts are aliases).`
        );
      }
      flags.target = nextTarget;
      flags.targetExplicit = true;
      flags.targetFlagName = arg;
    } else if (
      arg.startsWith("--target=") ||
      arg.startsWith("--agent=") ||
      arg.startsWith("--hosts=")
    ) {
      const eqIdx = arg.indexOf("=");
      const flagName = arg.slice(0, eqIdx);
      const nextTarget = arg.slice(eqIdx + 1);
      if (flags.targetExplicit && flags.target !== nextTarget) {
        throw new Error(
          `Conflicting host flags: ${flags.targetFlagName} "${flags.target}" vs ${flagName} "${nextTarget}". Pass only one (--target, --agent, and --hosts are aliases).`
        );
      }
      flags.target = nextTarget;
      flags.targetExplicit = true;
      flags.targetFlagName = flagName;
    } else if (arg === "--layer") flags.layer = takeValue("--layer");
    else if (arg.startsWith("--layer=")) flags.layer = arg.slice("--layer=".length);
    else if (arg === "--accent") flags.accent = takeValue("--accent");
    else if (arg.startsWith("--accent=")) flags.accent = arg.slice("--accent=".length);
    else if (arg === "--canvas") flags.canvas = takeValue("--canvas");
    else if (arg.startsWith("--canvas=")) flags.canvas = arg.slice("--canvas=".length);
    else if (arg === "--font") flags.font = takeValue("--font");
    else if (arg.startsWith("--font=")) flags.font = arg.slice("--font=".length);
    else if (arg === "--density") flags.density = takeValue("--density");
    else if (arg.startsWith("--density=")) flags.density = arg.slice("--density=".length);
    else if (arg === "--weight") flags.weight = takeValue("--weight");
    else if (arg.startsWith("--weight=")) flags.weight = arg.slice("--weight=".length);
    else if (arg === "--radius") flags.radius = takeValue("--radius");
    else if (arg.startsWith("--radius=")) flags.radius = arg.slice("--radius=".length);
    else if (arg === "--pm") flags.pm = takeValue("--pm");
    else if (arg.startsWith("--pm=")) flags.pm = arg.slice("--pm=".length);
    else if (arg === "--out" || arg === "-o") flags.out = takeValue(arg);
    else if (arg.startsWith("--out=")) flags.out = arg.slice("--out=".length);
    else if (arg === "--root") flags.root = takeValue("--root");
    else if (arg.startsWith("--root=")) flags.root = arg.slice("--root=".length);
    else if (arg === "--modes") flags.modes = takeValue("--modes");
    else if (arg.startsWith("--modes=")) flags.modes = arg.slice("--modes=".length);
    else if (arg === "--size") flags.size = takeValue("--size");
    else if (arg.startsWith("--size=")) flags.size = arg.slice("--size=".length);
    else if (arg === "--compare") flags.compare = takeValue("--compare");
    else if (arg.startsWith("--compare=")) flags.compare = arg.slice("--compare=".length);
    else if (arg === "--selector") flags.selector = takeValue("--selector");
    else if (arg.startsWith("--selector=")) flags.selector = arg.slice("--selector=".length);
    else if (arg === "--mark") flags.mark = takeValue("--mark");
    else if (arg.startsWith("--mark=")) flags.mark = arg.slice("--mark=".length);
    else if (arg === "--engine") flags.engine = takeValue("--engine");
    else if (arg.startsWith("--engine=")) flags.engine = arg.slice("--engine=".length);
    else if (arg === "--steps") flags.steps.push(takeValue("--steps"));
    else if (arg.startsWith("--steps=")) flags.steps.push(arg.slice("--steps=".length));
    else if (arg === "--zoom") flags.zoom = parseOptionalNumber(takeValue("--zoom"), "--zoom");
    else if (arg.startsWith("--zoom=")) {
      flags.zoom = parseOptionalNumber(arg.slice("--zoom=".length), "--zoom");
    } else if (arg === "--font-wait") {
      flags.fontWaitMs = parseOptionalNumber(takeValue("--font-wait"), "--font-wait");
    } else if (arg.startsWith("--font-wait=")) {
      flags.fontWaitMs = parseOptionalNumber(arg.slice("--font-wait=".length), "--font-wait");
    } else if (arg === "--wait") {
      flags.waitMs = parseOptionalNumber(takeValue("--wait"), "--wait");
    } else if (arg.startsWith("--wait=")) {
      flags.waitMs = parseOptionalNumber(arg.slice("--wait=".length), "--wait");
    } else if (arg === "--concurrency") {
      flags.concurrency = parseOptionalNumber(takeValue("--concurrency"), "--concurrency");
    } else if (arg.startsWith("--concurrency=")) {
      flags.concurrency = parseOptionalNumber(arg.slice("--concurrency=".length), "--concurrency");
    } else if (arg === "--timeout-scale") {
      flags.timeoutScale = parseOptionalNumber(takeValue("--timeout-scale"), "--timeout-scale");
    } else if (arg.startsWith("--timeout-scale=")) {
      flags.timeoutScale = parseOptionalNumber(
        arg.slice("--timeout-scale=".length),
        "--timeout-scale"
      );
    } else if (arg === "--baseline") flags.baseline = takeValue("--baseline");
    else if (arg.startsWith("--baseline=")) flags.baseline = arg.slice("--baseline=".length);
    else if (arg === "--themes") flags.themes = takeValue("--themes");
    else if (arg.startsWith("--themes=")) flags.themes = arg.slice("--themes=".length);
    else if (arg === "--mode") flags.mode = takeValue("--mode");
    else if (arg.startsWith("--mode=")) flags.mode = arg.slice("--mode=".length);
    else if (arg === "--project") flags.project = takeValue("--project");
    else if (arg.startsWith("--project=")) flags.project = arg.slice("--project=".length);
    else if (arg === "--brief") flags.brief = takeValue("--brief");
    else if (arg.startsWith("--brief=")) flags.brief = arg.slice("--brief=".length);
    else if (arg === "--round") flags.round = takeValue("--round");
    else if (arg.startsWith("--round=")) flags.round = arg.slice("--round=".length);
    else if (arg === "--lang") flags.lang = takeValue("--lang");
    else if (arg.startsWith("--lang=")) flags.lang = arg.slice("--lang=".length);
    else if (arg === "--role") flags.role = takeValue("--role");
    else if (arg.startsWith("--role=")) flags.role = arg.slice("--role=".length);
    else if (arg === "--section") flags.section = takeValue("--section");
    else if (arg.startsWith("--section=")) flags.section = arg.slice("--section=".length);
    else if (arg === "--slice") flags.slice = takeValue("--slice");
    else if (arg.startsWith("--slice=")) flags.slice = arg.slice("--slice=".length);
    else if (arg === "--stack") flags.stack = takeValue("--stack");
    else if (arg.startsWith("--stack=")) flags.stack = arg.slice("--stack=".length);
    else if (arg === "--title") flags.title = takeValue("--title");
    else if (arg.startsWith("--title=")) flags.title = arg.slice("--title=".length);
    else if (arg === "--format") flags.format = takeValue("--format");
    else if (arg.startsWith("--format=")) flags.format = arg.slice("--format=".length);
    else if (arg === "--to") flags.to = takeValue("--to");
    else if (arg.startsWith("--to=")) flags.to = arg.slice("--to=".length);
    else if (arg === "--task") flags.task = takeValue("--task");
    else if (arg.startsWith("--task=")) flags.task = arg.slice("--task=".length);
    else if (arg === "--anchor") flags.anchor = takeValue("--anchor");
    else if (arg.startsWith("--anchor=")) flags.anchor = arg.slice("--anchor=".length);
    else if (arg === "--constraints") flags.constraints.push(takeValue("--constraints"));
    else if (arg.startsWith("--constraints=")) {
      flags.constraints.push(arg.slice("--constraints=".length));
    } else if (arg === "--url") flags.url = takeValue("--url");
    else if (arg.startsWith("--url=")) flags.url = arg.slice("--url=".length);
    else if (arg === "--viewport") flags.viewport = takeValue("--viewport");
    else if (arg.startsWith("--viewport=")) flags.viewport = arg.slice("--viewport=".length);
    else if (arg === "--fixtures") flags.fixtures = takeValue("--fixtures");
    else if (arg.startsWith("--fixtures=")) flags.fixtures = arg.slice("--fixtures=".length);
    else if (arg === "--bounds") flags.bounds.push(takeValue("--bounds"));
    else if (arg.startsWith("--bounds=")) flags.bounds.push(arg.slice("--bounds=".length));
    else if (arg === "--own") flags.own.push(takeValue("--own"));
    else if (arg.startsWith("--own=")) flags.own.push(arg.slice("--own=".length));
    else if (arg === "--forbid") flags.forbid.push(takeValue("--forbid"));
    else if (arg.startsWith("--forbid=")) flags.forbid.push(arg.slice("--forbid=".length));
    else if (arg === "--verify") flags.verifyCommands.push(takeValue("--verify"));
    else if (arg.startsWith("--verify=")) flags.verifyCommands.push(arg.slice("--verify=".length));
    else if (arg === "--validate-verdict") flags.validateVerdict = takeValue("--validate-verdict");
    else if (arg.startsWith("--validate-verdict=")) {
      flags.validateVerdict = arg.slice("--validate-verdict=".length);
    } else if (arg === "--packet-hash") flags.packetHash = takeValue("--packet-hash");
    else if (arg.startsWith("--packet-hash=")) {
      flags.packetHash = arg.slice("--packet-hash=".length);
    } else if (arg === "--max-bytes") {
      flags.maxBytes = parseOptionalNumber(takeValue("--max-bytes"), "--max-bytes");
    } else if (arg.startsWith("--max-bytes=")) {
      flags.maxBytes = parseOptionalNumber(arg.slice("--max-bytes=".length), "--max-bytes");
    } else if (arg === "--limit") {
      flags.limit = parsePositiveInt(takeValue("--limit"), "--limit");
    } else if (arg.startsWith("--limit=")) {
      flags.limit = parsePositiveInt(arg.slice("--limit=".length), "--limit");
    } else if (arg.startsWith("-") && arg !== "-") {
      throw new Error(`Unknown option "${arg}". Run with --help for usage.`);
    } else positional.push(arg);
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

  // Read-only by default: never silently overwrite local SKILL.md or tone.mjs.
  // Self-updating requires explicit `--self-update` (which enforces SHA-256 + `node --check`).
  const selfUpdated: string[] = [];
  if (flags.selfUpdate && !flags.noSelfUpdate) {
    const updateRes = await runCheckUpdate({
      origin,
      explicitOrigin: Boolean(flags.origin),
      currentVersion: TONE_UI_VERSION,
      currentHash: BUILD_HASH,
      skillDir: SKILL_DIR,
      scriptPath: SCRIPT_PATH,
      cacheDir,
      update: true,
      force: flags.force,
      json: flags.json,
    });
    if (updateRes.exitCode !== 0) {
      throw new Error(updateRes.message || "Self-update verification failed.");
    }
    if (updateRes.updatedFiles && updateRes.updatedFiles.length > 0) {
      selfUpdated.push(...updateRes.updatedFiles);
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

  const updateAvailable = Boolean(
    manifestSummary.hash && BUILD_HASH !== "dev" && manifestSummary.hash !== BUILD_HASH
  );

  const summary = {
    origin,
    cacheDir,
    previousHash,
    contentHash: state.contentHash,
    changed: Boolean(previousHash && state.contentHash && previousHash !== state.contentHash),
    offline: startRes.offline || indexRes.offline,
    updateAvailable,
    statuses: {
      start: startRes.status,
      slugIndex: indexRes.status,
    },
    selfUpdated,
    manifest: manifestSummary,
    nextCommand:
      updateAvailable && selfUpdated.length === 0
        ? `node ${SCRIPT_PATH} check-update --update`
        : null,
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
  if (updateAvailable && selfUpdated.length === 0) {
    process.stdout.write(
      `[tone-ui] Skill update available (${BUILD_HASH} -> ${manifestSummary.hash}). Review & verify with: node ${SCRIPT_PATH} check-update --update\n`
    );
  }

  if (!flags.quiet) {
    process.stdout.write(`\n${sanitizeUntrustedText(startRes.text).trimEnd()}\n`);
  }
  return 0;
}

async function cmdCheckUpdate(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const res = await runCheckUpdate({
    origin,
    explicitOrigin: Boolean(flags.origin),
    currentVersion: TONE_UI_VERSION,
    currentHash: BUILD_HASH,
    skillDir: SKILL_DIR,
    scriptPath: SCRIPT_PATH,
    update: flags.update,
    force: flags.force,
    json: flags.json,
  });

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(res, null, 2)}\n`);
    return res.exitCode;
  }

  if (res.message) {
    const stream = res.exitCode !== 0 ? process.stderr : process.stdout;
    stream.write(`${res.message}\n`);
  }
  return res.exitCode;
}

interface ManifestItemMeta {
  title?: string;
  description?: string;
  layer?: string;
  category?: string;
  docUrl?: string;
}

interface ManifestDoc {
  items?: Record<string, ManifestItemMeta | string[]>;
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

interface NormalizedManifestDoc {
  items: Record<string, ManifestItemMeta>;
  components: Array<{
    name: string;
    registryItem: string;
    layer: string;
    category: string;
    description: string;
    props?: Array<{ name?: string }>;
  }>;
}

function normalizeSlugIndexToManifestDoc(parsed: ManifestDoc): NormalizedManifestDoc {
  const rawItems = parsed.items || {};
  const items: Record<string, ManifestItemMeta> = {};
  const components: NormalizedManifestDoc["components"] = [];

  for (const [slug, val] of Object.entries(rawItems)) {
    if (Array.isArray(val)) {
      const [layer = "L1", category = "ui", description = "", ...exportNames] = val;
      items[slug] = { title: slug, layer, category, description };
      if (exportNames.length === 0) {
        components.push({ name: slug, registryItem: slug, layer, category, description });
      } else {
        for (const expName of exportNames) {
          components.push({ name: expName, registryItem: slug, layer, category, description });
        }
      }
    } else if (val && typeof val === "object") {
      items[slug] = val;
    }
  }

  if (Array.isArray(parsed.components) && parsed.components.length > 0) {
    for (const c of parsed.components) {
      if (!c.name || !c.registryItem) continue;
      components.push({
        name: c.name,
        registryItem: c.registryItem,
        layer: c.layer || items[c.registryItem]?.layer || "L1",
        category: c.category || items[c.registryItem]?.category || "ui",
        description: c.description || items[c.registryItem]?.description || "",
        ...(c.props ? { props: c.props } : {}),
      });
    }
  } else if (parsed.exports && typeof parsed.exports === "object") {
    for (const [exportName, itemSlug] of Object.entries(parsed.exports)) {
      const itemMeta = items[itemSlug];
      components.push({
        name: exportName,
        registryItem: itemSlug,
        layer: itemMeta?.layer || "L1",
        category: itemMeta?.category || "ui",
        description: itemMeta?.description || itemMeta?.title || "",
      });
    }
  }

  return { items, components };
}

function resolveSlugOrExport(
  rawName: string,
  items: Record<string, ManifestItemMeta>,
  components: NormalizedManifestDoc["components"]
): string | null {
  const clean = rawName.trim().replace(/\.(?:md|json)$/i, "");
  const lower = clean.toLowerCase();
  if (items[lower]) return lower;
  const byExport = components.find((c) => {
    const cname = c.name.toLowerCase();
    return (
      cname === lower || cname === `tone${lower}` || (lower.startsWith("tone") && cname === lower)
    );
  });
  if (byExport?.registryItem && items[byExport.registryItem]) {
    return byExport.registryItem;
  }
  const stripped = lower.startsWith("tone-") ? lower.slice(5) : lower;
  if (items[stripped]) return stripped;
  return null;
}

async function loadManifest(
  origin: string,
  cacheDir: string,
  state: CacheState
): Promise<NormalizedManifestDoc> {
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

function estimateTokens(text: string): number {
  let cjk = 0;
  let other = 0;
  for (const ch of text) {
    if (ch.charCodeAt(0) > 0x2e80) cjk++;
    else other++;
  }
  return Math.ceil(cjk / 1.5 + other / 3.8);
}

const PROGRESSIVE_BUDGETS = {
  apiMaxItems: 4,
  apiMaxBytes: 10_240,
  recipeMaxItems: 1,
  recipeMaxBytes: 8_192,
  l1MaxItems: 2,
  l1MaxBytes: 8_192,
  l3MaxBytes: 16_384,
  tokensStdoutMaxBytes: 16_384,
  cssSliceMaxBytes: 24_576,
  planMaxBytes: PLAN_MAX_BYTES,
  searchDefaultLimit: 10,
  searchMaxLimit: 30,
} as const;

interface BudgetSummary {
  level: "L0" | "L1" | "L2" | "L3";
  delivered: number;
  requested: number;
  bytes: number;
  maxBytes: number;
  estTokens: number;
  truncated: number;
  truncatedSlugs: string[];
  nextCommand: string | null;
}

function formatBudgetComment(b: BudgetSummary): string {
  return `<!-- tone-budget: level=${b.level} items=${b.delivered}/${b.requested} bytes=${b.bytes}/${b.maxBytes} est_tokens=${b.estTokens} truncated=${b.truncated} -->`;
}

async function cmdSearch(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const query = positional.join(" ").trim().toLowerCase();
  const layer = flags.layer.trim().toUpperCase();
  const limit = Math.max(
    1,
    Math.min(
      PROGRESSIVE_BUDGETS.searchMaxLimit,
      flags.limit || PROGRESSIVE_BUDGETS.searchDefaultLimit
    )
  );

  const tokens = query ? query.split(/\s+/).filter(Boolean) : [];
  // Aggregate by registryItem slug so sub-exports (ToneCardHeader/Title/Content) never flood slots.
  const grouped = new Map<
    string,
    { slug: string; layer: string; category: string; description: string; exports: string[] }
  >();
  for (const [slug, meta] of Object.entries(manifest.items)) {
    const itemLayer = (meta.layer || "L1").toUpperCase();
    if (layer && itemLayer !== layer) continue;
    grouped.set(slug, {
      slug,
      layer: meta.layer || "L1",
      category: meta.category || "ui",
      description: meta.description || meta.title || "",
      exports: [],
    });
  }
  for (const comp of manifest.components) {
    const entry = grouped.get(comp.registryItem);
    if (entry && comp.name && !entry.exports.includes(comp.name)) {
      entry.exports.push(comp.name);
    }
  }

  const matches = [...grouped.values()].filter((entry) => {
    if (tokens.length === 0) return true;
    const hay = [entry.slug, entry.category, entry.description, ...entry.exports]
      .filter(Boolean)
      .join(" ")
      .toLowerCase();
    return tokens.every((t) => hay.includes(t));
  });

  const sliced = matches.slice(0, limit);
  const nextSlugs = sliced.slice(0, PROGRESSIVE_BUDGETS.apiMaxItems).map((m) => m.slug);
  const nextCommand =
    nextSlugs.length > 0 ? `node ${SCRIPT_PATH} api ${nextSlugs.join(" ")}` : null;

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          total: matches.length,
          returned: sliced.length,
          maxLimit: PROGRESSIVE_BUDGETS.searchMaxLimit,
          items: sliced,
          nextCommand,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  process.stdout.write(
    `Found ${matches.length} component slug(s)${query ? ` for "${query}"` : ""}${layer ? ` in ${layer}` : ""} (showing ${sliced.length}, deduped by slug):\n`
  );
  for (const c of sliced) {
    const expPreview = c.exports.slice(0, 3).join(", ");
    const expMore = c.exports.length > 3 ? ` +${c.exports.length - 3}` : "";
    process.stdout.write(
      `  - ${c.slug} [${c.layer}/${c.category}]${expPreview ? ` (${expPreview}${expMore})` : ""} — ${c.description}\n`
    );
  }
  if (nextCommand) {
    process.stdout.write(
      `\nNext (<= ${PROGRESSIVE_BUDGETS.apiMaxItems} APIs/turn): ${nextCommand}\n`
    );
  }
  return 0;
}

function sliceL3DocSection(markdown: string, section: string): string {
  const clean = section.trim().toLowerCase();
  if (!clean) return markdown;
  const sourceIdx = markdown.search(/^##\s+Source Code\b/m);
  if (clean === "source") {
    return sourceIdx >= 0 ? markdown.slice(sourceIdx) : markdown;
  }
  if (clean === "meta") {
    const firstH2 = markdown.search(/^##\s+/m);
    return firstH2 > 0 ? markdown.slice(0, firstH2).trimEnd() : markdown.slice(0, 2048);
  }
  if (clean === "props") {
    const withoutSource = sourceIdx >= 0 ? markdown.slice(0, sourceIdx).trimEnd() : markdown;
    return withoutSource;
  }
  throw new Error(`Unsupported --section "${section}". Valid: meta, props, source`);
}

async function cmdDoc(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(
      "Usage: tone.mjs doc <slug> --internals [--section meta|props|source] [--max-bytes 16384] [--raw]"
    );
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  let items: Record<string, ManifestItemMeta> = {};
  let components: NormalizedManifestDoc["components"] = [];
  try {
    const manifest = await loadManifest(origin, cacheDir, state);
    items = manifest.items;
    components = manifest.components;
  } catch {
    // Allow direct slug fetch even if index is unavailable.
  }

  const resolvedSlugs: string[] = [];
  for (const raw of positional) {
    const mapped = resolveSlugOrExport(raw, items, components) ?? raw.trim().replace(/\.md$/i, "");
    const safe = sanitizeSlug(mapped, "doc slug");
    if (!resolvedSlugs.includes(safe)) resolvedSlugs.push(safe);
  }

  if (!flags.internals) {
    const first = resolvedSlugs[0]!;
    const apiCmd = `node ${SCRIPT_PATH} api ${resolvedSlugs.slice(0, PROGRESSIVE_BUDGETS.apiMaxItems).join(" ")}`;
    const internalsCmd = `node ${SCRIPT_PATH} doc ${first} --internals`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: false,
            blocked: true,
            code: "L3_INTERNALS_LOCK",
            slugs: resolvedSlugs,
            error: "Full-source L3 docs (20-203 KB) are locked to Path E internals.",
            nextCommand: apiCmd,
            internalsCommand: `${internalsCmd} --section meta`,
          },
          null,
          2
        )}\n`
      );
      return 2;
    }
    process.stderr.write(
      `[tone-ui L3 lock] Full-source L3 docs (20–203 KB) are locked to Path E internals.\n` +
        `  Use slim L2 API (~2 KB) instead: ${apiCmd}\n` +
        `  Editing component internals? Re-run with: ${internalsCmd} [--section meta|props|source]\n`
    );
    return 2;
  }

  const maxItems = flags.allowOverflow ? resolvedSlugs.length : 1;
  const maxBytes =
    flags.maxBytes && flags.maxBytes > 0
      ? flags.maxBytes
      : flags.allowOverflow
        ? Number.MAX_SAFE_INTEGER
        : PROGRESSIVE_BUDGETS.l3MaxBytes;

  const targetSlugs = resolvedSlugs.slice(0, maxItems);
  const truncatedSlugs = resolvedSlugs.slice(maxItems);
  const slug = targetSlugs[0]!;
  const url = `${origin}/r/tone/docs/${slug}.md`;
  const cacheFile = path.join(cacheDir, "docs", `${slug}.md`);
  const res = await fetchWithEtag({ url, cacheFile, state, key: `doc:${slug}` });
  await saveState(cacheDir, state);

  let body = sliceL3DocSection(sanitizeUntrustedText(res.text).trimEnd(), flags.section);
  const fullBytes = Buffer.byteLength(body, "utf8");
  let clipped = false;
  if (fullBytes > maxBytes) {
    // Clip cleanly on UTF-8 boundary
    const buf = Buffer.from(body, "utf8");
    body = `${buf
      .subarray(0, maxBytes)
      .toString("utf8")
      .replace(/\uFFFD+$/, "")
      .trimEnd()}\n\n<!-- truncated ${fullBytes - maxBytes} B of L3 source -->`;
    clipped = true;
  }

  const deliveredBytes = Buffer.byteLength(body, "utf8");
  const budget: BudgetSummary = {
    level: "L3",
    delivered: targetSlugs.length,
    requested: resolvedSlugs.length,
    bytes: deliveredBytes,
    maxBytes: Number.isFinite(maxBytes) ? maxBytes : deliveredBytes,
    estTokens: estimateTokens(body),
    truncated: truncatedSlugs.length + (clipped ? 1 : 0),
    truncatedSlugs,
    nextCommand:
      truncatedSlugs.length > 0
        ? `node ${SCRIPT_PATH} doc ${truncatedSlugs[0]} --internals`
        : clipped && !flags.section
          ? `node ${SCRIPT_PATH} doc ${slug} --internals --section source`
          : null,
  };

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify({ slug, url, status: res.status, section: flags.section || "all", clipped, fullBytes, budget, nextCommand: budget.nextCommand, content: body }, null, 2)}\n`
    );
    return 0;
  }

  if (!flags.raw) {
    process.stdout.write(`${formatBudgetComment(budget)}\n`);
    process.stdout.write(`<!-- tone-ui doc: ${slug} (${res.status}) ${url} -->\n`);
  }
  process.stdout.write(`${body}\n`);
  if (clipped || truncatedSlugs.length > 0) {
    process.stdout.write(
      `\n[tone-ui budget] L3 cap ${Math.round(PROGRESSIVE_BUDGETS.l3MaxBytes / 1024)} KB applied (delivered ${deliveredBytes} B of ${fullBytes} B${truncatedSlugs.length ? `; ${truncatedSlugs.length} extra slug(s) deferred` : ""}).\n`
    );
    if (budget.nextCommand) {
      process.stdout.write(`Next: ${budget.nextCommand}\n`);
    }
  }
  return 0;
}

async function cmdAdd(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(
      "Usage: tone.mjs add <name...> [--accent terracotta] [--canvas neutral] [--pm pnpm|npm|bun|yarn]"
    );
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const manifest = await loadManifest(origin, cacheDir, state);
  const items = manifest.items || {};
  const components = Array.isArray(manifest.components) ? manifest.components : [];

  const resolved: string[] = [];
  for (const rawName of positional) {
    const mapped = resolveSlugOrExport(rawName, items, components);
    if (mapped) {
      resolved.push(mapped);
      continue;
    }
    throw new Error(`Unknown Tone UI component "${rawName}". Run "tone.mjs search ${rawName}".`);
  }

  const unique = [...new Set(resolved)];
  const pm = resolvePackageManager(flags.pm, "pnpm");
  const runner =
    pm === "npm" ? "npx" : pm === "bun" ? "bunx" : pm === "yarn" ? "yarn dlx" : "pnpm dlx";
  const urls = unique.map((name) => `${origin}/r/tone/${name}.json`);
  let customThemeNote = "";
  if (flags.accent) {
    const lowerAccent = flags.accent.trim().toLowerCase();
    const defaultCanvas = TONE_DEFAULT_CANVAS_SCHEMA.id;
    if (
      STATIC_THEME_PRESETS.has(lowerAccent) &&
      (!flags.canvas || flags.canvas === defaultCanvas)
    ) {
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

const L1_TOKEN_CARDS = ["core", "typography", "elevation", "motion"] as const;
const L1_INDEX_CARDS = [
  "intents",
  "layout",
  "forms",
  "data",
  "feedback",
  "navigation",
  "ai",
  "blocks",
] as const;
const L1_STACK_CARDS = ["react", "vue", "svelte", "html", "docs", "desktop", "native"] as const;
const L1_RULE_CARDS = ["color", "typography", "layout", "copy", "motion", "a11y"] as const;
const L1_GUIDE_CARDS = [
  "align",
  "genui",
  "review-dispatch",
  "multi-agent",
  "critic",
  "ux-walkthrough",
  "workdir",
] as const;

async function cmdPlan(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);

  if (flags.list) {
    const archetypes = PLAN_ARCHETYPE_IDS.map((id) => {
      const sample = compileTonePlan({ goal: id, stack: "react", origin, scriptPath: SCRIPT_PATH });
      return {
        id,
        title: sample.title,
        components: sample.components.map((c) => c.name),
        slices: sample.tokenSlices.map((s) => s.id),
      };
    });
    const nextCommand = `node ${SCRIPT_PATH} plan "做一个 SaaS 设置页" --offline`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            source: "embedded-offline",
            offline: true,
            stacks: PLAN_STACKS,
            maxBytes: PLAN_MAX_BYTES,
            archetypes,
            nextCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    const lines = [
      `Tone UI ${TONE_UI_DISPLAY_VERSION} — Plan Archetypes (8 offline blueprints, <= ${Math.round(PLAN_MAX_BYTES / 1024)} KB each):`,
      ...archetypes.map(
        (a) => `  - ${a.id.padEnd(12)} ${a.title} (${a.components.slice(0, 4).join(", ")})`
      ),
      "",
      `Usage: node ${SCRIPT_PATH} plan "<goal>" [--stack ${PLAN_STACKS.join("|")}] [--offline] [--json]`,
      `Next:  ${nextCommand}`,
      "",
    ];
    process.stdout.write(lines.join("\n"));
    return 0;
  }

  const rawStack = (flags.stack || "react").trim().toLowerCase();
  if (!(PLAN_STACKS as readonly string[]).includes(rawStack)) {
    const hint = findClosestChoice(rawStack, PLAN_STACKS);
    throw new Error(
      `Unsupported --stack "${flags.stack}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${PLAN_STACKS.join(", ")}`
    );
  }
  const stack = rawStack as PlanStack;
  const goal = positional.join(" ").trim();
  const compiled = compileTonePlan({
    goal,
    stack,
    origin,
    scriptPath: SCRIPT_PATH,
  });

  const budget: BudgetSummary = {
    level: "L1",
    delivered: 1,
    requested: 1,
    bytes: compiled.bytes,
    maxBytes: compiled.maxBytes,
    estTokens: compiled.estTokens,
    truncated: 0,
    truncatedSlugs: [],
    nextCommand: compiled.nextCommand,
  };

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          ok: true,
          ...compiled,
          budget,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (!flags.raw) {
    process.stdout.write(`${formatBudgetComment(budget)}\n`);
    process.stdout.write(
      `<!-- tone-ui plan: ${compiled.archetype} (${compiled.confidence}, stack=${compiled.stack}, ${compiled.source}) -->\n`
    );
  }
  process.stdout.write(compiled.markdown);
  return 0;
}

async function cmdScaffold(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);

  if (flags.list) {
    const archetypes = listScaffoldArchetypes(origin, SCRIPT_PATH);
    const nextCommand = `node ${SCRIPT_PATH} scaffold settings --stack react`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            source: "embedded-offline",
            offline: true,
            stacks: SCAFFOLD_STACKS,
            archetypes,
            nextCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    const lines = [
      `Tone UI ${TONE_UI_DISPLAY_VERSION} — Zero-Hallucination Screen Scaffolds (8 archetypes x 3 stacks, 100% offline):`,
      ...archetypes.map(
        (a) => `  - ${a.id.padEnd(12)} ${a.title} (default: ${a.suggestedPaths.react})`
      ),
      "",
      `Usage: node ${SCRIPT_PATH} scaffold <archetype> [--stack ${SCAFFOLD_STACKS.join("|")}] [--title "..."] [--out <file>] [--write] [--force] [--json]`,
      `Next:  ${nextCommand}`,
      "",
    ];
    process.stdout.write(lines.join("\n"));
    return 0;
  }

  const rawArchetype = positional[0]?.trim() ?? "";
  if (!rawArchetype) {
    throw new Error(
      `Missing <archetype> for "scaffold". Valid archetypes: ${SCAFFOLD_ARCHETYPE_IDS.join(", ")}. Run "tone.mjs scaffold --list" to inspect options.`
    );
  }

  const generated = generateToneScaffold({
    archetype: rawArchetype,
    stack: flags.stack || "react",
    title: flags.title || undefined,
    origin,
    scriptPath: SCRIPT_PATH,
    declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
  });

  let result = generated;
  if (flags.write) {
    if (!flags.out.trim()) {
      throw new Error(
        `Option "--write" on "scaffold" requires "--out <file>". Example: node ${SCRIPT_PATH} scaffold ${generated.archetype} --stack ${generated.stack} --out ${generated.suggestedPath} --write`
      );
    }
    result = await writeToneScaffold({
      scaffold: generated,
      out: flags.out,
      force: flags.force,
      workspaceDir: process.cwd(),
      scriptPath: SCRIPT_PATH,
    });
  }

  if (flags.json) {
    process.stdout.write(`${JSON.stringify({ ok: result.audit.passed, ...result }, null, 2)}\n`);
    return result.audit.passed ? 0 : 1;
  }

  if (flags.raw && !result.written) {
    process.stdout.write(result.code);
    return result.audit.passed ? 0 : 1;
  }

  const auditStatus = result.audit.passed
    ? `PASS (0 MUST / 0 SHOULD · ${result.audit.rulesChecked} rules)`
    : `FAIL (MUST: ${result.audit.mustCount} · SHOULD: ${result.audit.shouldCount})`;
  const langFence = result.stack === "vue" ? "vue" : result.stack === "html" ? "html" : "tsx";

  if (result.written) {
    process.stdout.write(
      [
        `[tone-ui scaffold] WROTE ${result.path} · ${result.archetype} (${result.stack}) · ${result.bytes} B · ${result.lines} lines · Audit: ${auditStatus}`,
        `Install: ${result.installCommand}`,
        `Next:    ${result.nextCommand}`,
        "",
      ].join("\n")
    );
  } else {
    process.stdout.write(
      [
        `[tone-ui scaffold] PREVIEW (read-only) · ${result.archetype} (${result.stack}) · ${result.bytes} B · ${result.lines} lines · Audit: ${auditStatus}`,
        `Suggested path: ${result.suggestedPath}`,
        `Install:        ${result.installCommand}`,
        "",
        `\`\`\`${langFence}`,
        result.code.trimEnd(),
        "```",
        "",
        `Next: ${result.nextCommand}`,
        "",
      ].join("\n")
    );
  }

  if (!result.audit.passed) {
    for (const v of result.audit.violations) {
      process.stdout.write(`  [${v.level}] ${v.ruleId}: ${v.message}\n`);
    }
  }
  return result.audit.passed ? 0 : 1;
}

function resolveStyleSliceLocalPath(sourceFile: string): string[] {
  return [
    path.resolve(process.cwd(), "registry/systems/brands/tone/styles", sourceFile),
    path.resolve(SKILL_DIR, "../../registry/systems/brands/tone/styles", sourceFile),
  ];
}

async function cmdCss(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const rawSliceArg = (flags.slice || positional[0] || "").trim().toLowerCase();

  if (flags.list || !rawSliceArg || rawSliceArg === "list") {
    const offlineMode = isOfflineRequested(flags);
    let remoteSizeMap = new Map<string, number>();

    if (!offlineMode) {
      try {
        const cacheDir = resolveCacheDir();
        const state = await loadState(cacheDir);
        const res = await fetchWithEtag({
          url: `${origin}/packs/tone/styles/index.json`,
          cacheFile: path.join(cacheDir, "styles", "index.json"),
          state,
          key: "styles:index",
        });
        await safeSaveState(cacheDir, state);
        const parsed = JSON.parse(res.text) as { slices?: Array<{ id?: string; bytes?: number }> };
        for (const entry of parsed.slices ?? []) {
          if (entry.id && typeof entry.bytes === "number") {
            remoteSizeMap.set(entry.id, entry.bytes);
          }
        }
      } catch {
        // Offline or unreachable — fall back cleanly to local/spec metadata.
      }
    }

    const slices = await Promise.all(
      TONE_STYLE_SLICE_SPECS.map(async (spec) => {
        let bytes: number | null = remoteSizeMap.get(spec.id) ?? null;
        if (bytes === null && spec.id === "01-tokens") {
          bytes = Buffer.byteLength(renderGeneratedTokensCss(), "utf8");
        }
        if (bytes === null) {
          for (const candidate of resolveStyleSliceLocalPath(spec.sourceFile)) {
            const text = await readTextIfExists(candidate);
            if (text !== null) {
              bytes = Buffer.byteLength(text, "utf8");
              break;
            }
          }
        }
        return {
          id: spec.id,
          file: spec.file,
          url: `${origin}${spec.url}`,
          bytes,
          purpose: spec.purpose,
          whenToLoad: spec.whenToLoad,
        };
      })
    );

    const nextCommand = `node ${SCRIPT_PATH} css --slice 03-surfaces-glass`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            count: slices.length,
            defaultMaxBytes: PROGRESSIVE_BUDGETS.cssSliceMaxBytes,
            slices,
            nextCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    const lines = [
      `Tone UI ${TONE_UI_DISPLAY_VERSION} — Modular CSS Architecture Slices (10 files, cap ${Math.round(PROGRESSIVE_BUDGETS.cssSliceMaxBytes / 1024)} KB/turn):`,
      ...slices.map((s) => {
        const sizeLabel =
          s.bytes !== null ? `${(s.bytes / 1024).toFixed(1)} KB`.padStart(8) : "   (web)";
        return `  - ${s.id.padEnd(22)} ${sizeLabel}  ${s.purpose}`;
      }),
      "",
      `Next: ${nextCommand}`,
      `Tip:  For lightweight 1-8 KB semantic tokens (instead of 01-tokens), run: node ${SCRIPT_PATH} tokens --list`,
      "",
    ];
    process.stdout.write(lines.join("\n"));
    return 0;
  }

  const normalizedId = rawSliceArg.replace(/\.css$/i, "");
  if (!(TONE_STYLE_SLICE_IDS as readonly string[]).includes(normalizedId)) {
    const hint = findClosestChoice(normalizedId, TONE_STYLE_SLICE_IDS);
    throw new Error(
      `Unknown CSS slice "${rawSliceArg}".${hint ? ` Did you mean "${hint}"?` : ""} Valid slices: ${TONE_STYLE_SLICE_IDS.join(", ")}`
    );
  }
  const sliceId = normalizedId as ToneStyleSliceId;
  const spec = TONE_STYLE_SLICE_SPECS.find((s) => s.id === sliceId)!;
  const offlineMode = isOfflineRequested(flags);
  const url = `${origin}${spec.url}`;
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  const cacheFile = path.join(cacheDir, "styles", spec.file);

  let localRepoText: string | null = null;
  const loadLocalFallback = async (): Promise<string | null> => {
    if (sliceId === "01-tokens") return renderGeneratedTokensCss();
    if (localRepoText !== null) return localRepoText;
    for (const candidate of resolveStyleSliceLocalPath(spec.sourceFile)) {
      const text = await readTextIfExists(candidate);
      if (text !== null) {
        localRepoText = text;
        return text;
      }
    }
    return null;
  };

  let res: ResolvedProgressiveDoc;
  if (offlineMode) {
    const cachedText = await readTextIfExists(cacheFile);
    if (cachedText !== null) {
      res = {
        status: "offline-cache",
        source: "offline-cache",
        text: cachedText,
        offline: true,
        offlineFallback: true,
        stateMutated: false,
      };
    } else {
      const localText = await loadLocalFallback();
      if (localText !== null) {
        res = {
          status: "embedded-offline",
          source: "embedded-offline",
          text: localText,
          offline: true,
          offlineFallback: true,
          stateMutated: false,
        };
      } else {
        throw new Error(
          `Offline mode (--offline) requested, but CSS slice "${sliceId}" is not cached locally. Omit --offline to fetch ${url} or use "tone.mjs tokens --slice <id> --offline" for 100% offline semantic token slices.`
        );
      }
    }
  } else {
    try {
      const fetched = await fetchWithEtag({
        url,
        cacheFile,
        state,
        key: `styles:${sliceId}`,
        timeoutMs: resolveFetchTimeoutMs(),
      });
      await safeSaveState(cacheDir, state);
      res = {
        status: fetched.status,
        source: fetched.status === "offline-cache" ? "offline-cache" : "remote",
        text: fetched.text,
        offline: fetched.offline,
        offlineFallback: fetched.offline,
        ...(fetched.error ? { fallbackReason: fetched.error } : {}),
        stateMutated: !fetched.offline,
      };
    } catch (error) {
      const localText = await loadLocalFallback();
      if (localText !== null) {
        res = {
          status: "embedded-fallback",
          source: "embedded-fallback",
          text: localText,
          offline: true,
          offlineFallback: true,
          fallbackReason: error instanceof Error ? error.message : String(error),
          stateMutated: false,
        };
      } else {
        throw error;
      }
    }
  }

  const rawText = sanitizeUntrustedText(res.text);
  const fullBytes = Buffer.byteLength(rawText, "utf8");

  if (flags.out) {
    const outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, rawText);
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            id: sliceId,
            file: spec.file,
            url,
            status: res.status,
            source: res.source,
            offline: res.offline,
            bytes: fullBytes,
            outPath,
            nextCommand: null,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    process.stdout.write(
      `Wrote CSS slice ${sliceId} (${fullBytes} B, ${res.status}) -> ${outPath}\n`
    );
    return 0;
  }

  const maxBytes =
    flags.maxBytes && flags.maxBytes > 0
      ? flags.maxBytes
      : flags.stdoutForce || flags.allowOverflow
        ? Number.MAX_SAFE_INTEGER
        : PROGRESSIVE_BUDGETS.cssSliceMaxBytes;

  let body = rawText.trimEnd();
  let clipped = false;
  if (fullBytes > maxBytes) {
    const buf = Buffer.from(body, "utf8");
    body = `${buf
      .subarray(0, maxBytes)
      .toString("utf8")
      .replace(/\uFFFD+$/, "")
      .trimEnd()}\n\n/* truncated ${fullBytes - maxBytes} B of CSS slice (${sliceId}) */`;
    clipped = true;
  }

  const deliveredBytes = Buffer.byteLength(body, "utf8");
  const nextCommand =
    sliceId === "01-tokens"
      ? `node ${SCRIPT_PATH} tokens --slice colors --offline`
      : clipped
        ? `node ${SCRIPT_PATH} css --slice ${sliceId} --out ${spec.file}`
        : null;

  const budget: BudgetSummary = {
    level: "L2",
    delivered: 1,
    requested: 1,
    bytes: deliveredBytes,
    maxBytes: Number.isFinite(maxBytes) ? maxBytes : deliveredBytes,
    estTokens: estimateTokens(body),
    truncated: clipped ? 1 : 0,
    truncatedSlugs: clipped ? [sliceId] : [],
    nextCommand,
  };

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          ok: true,
          id: sliceId,
          file: spec.file,
          purpose: spec.purpose,
          whenToLoad: spec.whenToLoad,
          url,
          status: res.status,
          source: res.source,
          offline: res.offline,
          offlineFallback: res.offlineFallback,
          ...(res.fallbackReason ? { fallbackReason: res.fallbackReason } : {}),
          clipped,
          fullBytes,
          bytes: deliveredBytes,
          budget,
          nextCommand,
          content: body,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (!flags.raw) {
    process.stdout.write(`${formatBudgetComment(budget)}\n`);
    process.stdout.write(`/* tone-ui css slice: ${sliceId} (${res.status}) ${url} */\n`);
  }
  process.stdout.write(`${body}\n`);
  if (clipped && !flags.raw) {
    process.stdout.write(
      `\n[tone-ui budget] CSS slice cap applied (delivered ${deliveredBytes} B of ${fullBytes} B).\n`
    );
    if (nextCommand) {
      process.stdout.write(`Next: ${nextCommand}\n`);
    }
  }
  return 0;
}

async function cmdTokens(positional: string[], flags: CliFlags): Promise<number> {
  const first = (positional[0] || "").trim().toLowerCase();

  // 1. `tone.mjs tokens --list` (or `tone.mjs tokens list`): instant offline slice inventory
  if (flags.list || first === "list") {
    const origin = normalizeOrigin(flags.origin);
    const index = renderToneTokenSlicesIndex();
    const nextCommand = `node ${SCRIPT_PATH} tokens --slice colors --offline`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            source: "embedded-offline",
            offline: true,
            offlineFallback: true,
            origin,
            ...index,
            l1Cards: L1_TOKEN_CARDS,
            nextCommand,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }
    const lines = [
      `Tone UI ${TONE_UI_DISPLAY_VERSION} — Semantic Token Slices (6 slices · ${index.totalTokens} tokens · ${(index.totalCssBytes / 1024).toFixed(1)} KB total vs 178 KB monolith · offline <5ms):`,
      ...index.slices.map(
        (s) =>
          `  - ${s.id.padEnd(11)} ${String(s.tokenCount).padStart(3)} vars · ${(s.cssBytes / 1024).toFixed(1).padStart(5)} KB CSS / ${(s.jsonBytes / 1024).toFixed(1).padStart(5)} KB JSON  ${s.whenToLoad}`
      ),
      "",
      `L1 Markdown cards (legacy): ${L1_TOKEN_CARDS.join(", ")}`,
      `Next: ${nextCommand}`,
      "",
    ];
    process.stdout.write(lines.join("\n"));
    return 0;
  }

  // 2. `tone.mjs tokens --slice <id>` (also supports `tokens slice <id>` and unambiguous `tokens colors|geometry|glass`)
  const isSliceSubcmd = first === "slice";
  const unambiguousSliceOnly =
    !flags.slice &&
    !isSliceSubcmd &&
    first !== "" &&
    first !== "export" &&
    !(L1_TOKEN_CARDS as readonly string[]).includes(first) &&
    (TONE_TOKEN_SLICE_IDS as readonly string[]).includes(first.replace(/\.(?:css|json)$/i, ""));
  const rawSliceTarget = flags.slice
    ? flags.slice.trim().toLowerCase()
    : isSliceSubcmd
      ? (positional[1] || "").trim().toLowerCase()
      : unambiguousSliceOnly
        ? first
        : "";

  if (flags.slice || isSliceSubcmd || unambiguousSliceOnly) {
    if (!rawSliceTarget || rawSliceTarget === "list") {
      return await cmdTokens([], { ...flags, list: true, slice: "" });
    }
    const impliedJson = rawSliceTarget.endsWith(".json");
    const cleanSliceId = rawSliceTarget.replace(/\.(?:css|json)$/i, "");
    if (!(TONE_TOKEN_SLICE_IDS as readonly string[]).includes(cleanSliceId)) {
      const hint = findClosestChoice(cleanSliceId, TONE_TOKEN_SLICE_IDS);
      throw new Error(
        `Unknown token slice "${rawSliceTarget}".${hint ? ` Did you mean "${hint}"?` : ""} Valid slices: ${TONE_TOKEN_SLICE_IDS.join(", ")}`
      );
    }
    const sliceId = cleanSliceId as ToneTokenSliceId;
    const rawFmt = (flags.format || (impliedJson ? "json" : "css")).trim().toLowerCase();
    if (rawFmt !== "css" && rawFmt !== "json") {
      throw new Error(`Unsupported --format "${flags.format}". Valid: css, json`);
    }
    const fmt: "css" | "json" = rawFmt;
    const origin = normalizeOrigin(flags.origin);
    const offlineMode = isOfflineRequested(flags);
    const urlPath = `/packs/tone/tokens/${sliceId}.${fmt}`;
    const url = `${origin}${urlPath}`;
    const cacheDir = offlineMode ? null : resolveCacheDir();
    const state = cacheDir ? await loadState(cacheDir) : null;
    const cacheFile = cacheDir ? path.join(cacheDir, "tokens-slices", `${sliceId}.${fmt}`) : null;
    const embeddedArtifact = renderToneTokenSlice(sliceId);

    const res = await resolveProgressiveDoc({
      url,
      urlPath,
      cacheFile,
      state,
      key: `tokens-slice:${sliceId}:${fmt}`,
      offline: offlineMode,
      embeddedContent: () => (fmt === "json" ? embeddedArtifact.json : embeddedArtifact.css),
    });
    if (res.stateMutated && cacheDir && state) {
      await safeSaveState(cacheDir, state);
    }

    const content = sanitizeUntrustedText(res.text);
    const bytes = Buffer.byteLength(content, "utf8");

    if (flags.out) {
      const outPath = path.resolve(process.cwd(), flags.out);
      await atomicWriteFile(outPath, content);
      if (flags.json) {
        process.stdout.write(
          `${JSON.stringify(
            {
              ok: true,
              id: sliceId,
              format: fmt,
              status: res.status,
              source: res.source,
              offline: res.offline,
              bytes,
              outPath,
              nextCommand: null,
            },
            null,
            2
          )}\n`
        );
        return 0;
      }
      process.stdout.write(
        `Wrote token slice ${sliceId}.${fmt} (${bytes} B, ${res.status}) -> ${outPath}\n`
      );
      return 0;
    }

    const budget: BudgetSummary = {
      level: "L1",
      delivered: 1,
      requested: 1,
      bytes,
      maxBytes: TONE_TOKEN_SLICE_MAX_BYTES,
      estTokens: estimateTokens(content),
      truncated: 0,
      truncatedSlugs: [],
      nextCommand: null,
    };

    const nextIdx = (TONE_TOKEN_SLICE_IDS.indexOf(sliceId) + 1) % TONE_TOKEN_SLICE_IDS.length;
    const nextSliceId = TONE_TOKEN_SLICE_IDS[nextIdx]!;
    const nextCommand = `node ${SCRIPT_PATH} tokens --slice ${nextSliceId}${offlineMode ? " --offline" : ""}`;

    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: true,
            id: sliceId,
            title: embeddedArtifact.title,
            format: fmt,
            tokenCount: embeddedArtifact.tokenCount,
            whenToLoad: embeddedArtifact.whenToLoad,
            url,
            status: res.status,
            source: res.source,
            offline: res.offline,
            offlineFallback: res.offlineFallback,
            ...(res.fallbackReason ? { fallbackReason: res.fallbackReason } : {}),
            bytes,
            budget,
            nextCommand,
            content,
          },
          null,
          2
        )}\n`
      );
      return 0;
    }

    if (!flags.raw) {
      process.stdout.write(`${formatBudgetComment(budget)}\n`);
      if (fmt === "css") {
        process.stdout.write(
          `/* tone-ui token slice: ${sliceId} (${embeddedArtifact.tokenCount} vars · ${res.status}) ${url} */\n`
        );
      }
    }
    process.stdout.write(`${content.trimEnd()}\n`);
    return 0;
  }

  const effectiveFirst = first || "core";
  const isExportMode = effectiveFirst === "export";
  const rawFormat = isExportMode ? (positional[1] || "css").trim().toLowerCase() : effectiveFirst;

  // Default & L1 compact token cards (`core`, `typography`, `elevation`, `motion`)
  if (!isExportMode && (L1_TOKEN_CARDS as readonly string[]).includes(rawFormat)) {
    const requested = positional.length > 0 ? positional : ["core"];
    const validated: string[] = [];
    for (const raw of requested) {
      const slug = sanitizeSlug(raw, "token card");
      if (!(L1_TOKEN_CARDS as readonly string[]).includes(slug)) {
        const hint = findClosestChoice(slug, L1_TOKEN_CARDS);
        throw new Error(
          `Unknown L1 token card "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid cards: ${L1_TOKEN_CARDS.join(", ")} (or use "tokens --slice <${TONE_TOKEN_SLICE_IDS.join("|")}>" / "tokens export <format> --out <file>").`
        );
      }
      if (!validated.includes(slug)) validated.push(slug);
    }
    return await cmdFetchBudgetedCards({
      command: "tokens",
      level: "L1",
      slugs: validated,
      urlPathFor: (slug) => `/r/tone/tokens/${slug}.md`,
      cacheRelFor: (slug) => path.join("tokens-l1", `${slug}.md`),
      cacheKeyFor: (slug) => `l1:tokens:${slug}`,
      labelPrefix: "tokens",
      maxItems: PROGRESSIVE_BUDGETS.l1MaxItems,
      maxBytes: PROGRESSIVE_BUDGETS.l1MaxBytes,
      jsonKey: "cards",
      flags,
    });
  }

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
    flutter: `${origin}/r/tone/native/ToneTokens.dart`,
    "react-native": `${origin}/r/tone/native/ToneTokens.rn.ts`,
    arkui: `${origin}/r/tone/native/ToneTokens.ets`,
    vitepress: `${origin}/packs/tone/bridges/vitepress.css`,
    starlight: `${origin}/packs/tone/bridges/starlight.css`,
    fumadocs: `${origin}/packs/tone/bridges/fumadocs.css`,
  };

  const url = endpointMap[rawFormat];
  if (!url) {
    throw new Error(
      `Unsupported tokens target "${rawFormat}". L1 cards: ${L1_TOKEN_CARDS.join(", ")} | Raw export (--out <file>): ${Object.keys(endpointMap).join(", ")}`
    );
  }

  const cacheFile = path.join(cacheDir, "tokens", `${rawFormat}.txt`);
  const res = await fetchWithEtag({ url, cacheFile, state, key: `tokens:${rawFormat}` });
  await saveState(cacheDir, state);
  const bytes = Buffer.byteLength(res.text, "utf8");

  if (flags.out) {
    const outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, res.text);
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify({ ok: true, format: rawFormat, status: res.status, bytes, outPath, nextCommand: null }, null, 2)}\n`
      );
      return 0;
    }
    process.stdout.write(`Wrote ${rawFormat} tokens (${bytes} B, ${res.status}) -> ${outPath}\n`);
    return 0;
  }

  if (bytes > PROGRESSIVE_BUDGETS.tokensStdoutMaxBytes && !flags.stdoutForce) {
    const exportCmd = `node ${SCRIPT_PATH} tokens export ${rawFormat} --out <file>`;
    const coreCmd = `node ${SCRIPT_PATH} tokens core`;
    const sliceCmd = `node ${SCRIPT_PATH} tokens --slice colors --offline`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: false,
            blocked: true,
            code: "STDOUT_BUDGET_EXCEEDED",
            format: rawFormat,
            bytes,
            maxBytes: PROGRESSIVE_BUDGETS.tokensStdoutMaxBytes,
            estTokens: estimateTokens(res.text),
            error: `Refusing to dump ${bytes} B (${rawFormat}) to stdout (cap: ${PROGRESSIVE_BUDGETS.tokensStdoutMaxBytes} B).`,
            nextCommand: coreCmd,
            sliceCommand: sliceCmd,
            exportCommand: exportCmd,
          },
          null,
          2
        )}\n`
      );
      return 2;
    }
    process.stderr.write(
      `[tone-ui budget] Refusing to dump ${bytes} B (${rawFormat}, ~${estimateTokens(res.text)} tok) to stdout (cap: ${PROGRESSIVE_BUDGETS.tokensStdoutMaxBytes} B).\n` +
        `  Write to disk instead: ${exportCmd}\n` +
        `  Need semantic tokens in context? Run: ${sliceCmd} (1-8 KB offline slice) or ${coreCmd} (1.4 KB L1 card)\n` +
        `  Bypass stdout cap intentionally (pipes/redirects): add --stdout-force\n`
    );
    return 2;
  }

  process.stdout.write(res.text);
  return 0;
}

const VALID_CANVAS_IDS = ["sand", "neutral", "slate", "paper"] as const;

async function cmdTheme(flags: CliFlags): Promise<number> {
  const accent = (flags.accent || "obsidian").trim();
  const rawCanvas = (flags.canvas || TONE_DEFAULT_CANVAS_SCHEMA.id).trim().toLowerCase();
  if (!(VALID_CANVAS_IDS as readonly string[]).includes(rawCanvas)) {
    const suggestion = findClosestChoice(rawCanvas, VALID_CANVAS_IDS);
    throw new Error(
      `Unsupported --canvas "${flags.canvas}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${VALID_CANVAS_IDS.join(", ")}`
    );
  }
  const canvas = rawCanvas as ToneCanvasId;
  const fontPreset = resolveToneFontPreset(flags.font || "misans");
  const rawSize = (flags.size || "15").trim().replace(/px$/i, "");
  if (!(TONE_FONT_SIZES as readonly string[]).includes(rawSize)) {
    throw new Error(`Unsupported --size "${flags.size}". Valid: ${TONE_FONT_SIZES.join(", ")}`);
  }
  const fontSize = rawSize as ToneFontSizeId;
  const rawDensity = (flags.density || "default").trim().toLowerCase();
  if (!(TONE_DENSITY_IDS as readonly string[]).includes(rawDensity)) {
    const suggestion = findClosestChoice(rawDensity, TONE_DENSITY_IDS);
    throw new Error(
      `Unsupported --density "${flags.density}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${TONE_DENSITY_IDS.join(", ")}`
    );
  }
  const density = rawDensity as ToneDensityId;
  const rawWeight = (flags.weight || "normal").trim().toLowerCase();
  if (!(TONE_FONT_WEIGHT_IDS as readonly string[]).includes(rawWeight)) {
    const suggestion = findClosestChoice(rawWeight, TONE_FONT_WEIGHT_IDS);
    throw new Error(
      `Unsupported --weight "${flags.weight}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${TONE_FONT_WEIGHT_IDS.join(", ")}`
    );
  }
  const fontWeight = rawWeight as ToneFontWeightId;
  const rawRadius = (flags.radius || "md").trim().toLowerCase();
  if (!(TONE_RADIUS_IDS as readonly string[]).includes(rawRadius)) {
    const suggestion = findClosestChoice(rawRadius, TONE_RADIUS_IDS);
    throw new Error(
      `Unsupported --radius "${flags.radius}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${TONE_RADIUS_IDS.join(", ")}`
    );
  }
  const radius = rawRadius as ToneRadiusId;
  const derived = deriveToneOklchTheme({
    accent,
    canvas,
    font: fontPreset.id,
    fontSize,
    density,
    fontWeight,
    radius,
  });

  const cssOut = `${derived.css.trimEnd()}\n`;
  let outPath: string | null = null;
  if (flags.out) {
    outPath = path.resolve(process.cwd(), flags.out);
    await atomicWriteFile(outPath, cssOut);
  }

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(outPath ? { ...derived, outPath } : derived, null, 2)}\n`
    );
    return 0;
  }

  if (outPath) {
    const extraMeta = [
      fontSize !== "15" ? `${fontSize}px` : "",
      density !== "default" ? density : "",
      fontWeight !== "normal" ? fontWeight : "",
      radius !== "md" ? `radius:${radius}` : "",
    ]
      .filter(Boolean)
      .join(" · ");
    process.stdout.write(
      `[tone-ui theme] Generated OKLCH theme (${derived.presetId ?? derived.accentHex} · ${derived.canvasId} · ${fontPreset.id}${extraMeta ? ` · ${extraMeta}` : ""}) -> ${outPath}\n`
    );
    return 0;
  }

  process.stdout.write(cssOut);
  return 0;
}

export function sanitizeSlug(raw: string, label = "slug"): string {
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
  level: "L0" | "L1" | "L2";
  urlPath: string;
  cacheRelPath: string;
  cacheKey: string;
  maxBytes: number;
  nextCommand?: string | null;
  embeddedContent?: () => string;
  flags: CliFlags;
}): Promise<number> {
  const origin = normalizeOrigin(opts.flags.origin);
  const offlineMode = isOfflineRequested(opts.flags);
  const url = `${origin}${opts.urlPath}`;
  const skipDiskState = offlineMode && Boolean(opts.embeddedContent);
  const cacheDir = skipDiskState ? null : resolveCacheDir();
  const state = cacheDir ? await loadState(cacheDir) : null;
  const cacheFile = cacheDir ? path.join(cacheDir, opts.cacheRelPath) : null;
  const res = await resolveProgressiveDoc({
    url,
    urlPath: opts.urlPath,
    cacheFile,
    state,
    key: opts.cacheKey,
    offline: offlineMode,
    embeddedContent: opts.embeddedContent,
  });
  if (res.stateMutated && cacheDir && state) {
    await safeSaveState(cacheDir, state);
  }
  const cleanText = sanitizeUntrustedText(res.text);
  const bytes = Buffer.byteLength(cleanText, "utf8");
  const budget: BudgetSummary = {
    level: opts.level,
    delivered: 1,
    requested: 1,
    bytes,
    maxBytes: opts.maxBytes,
    estTokens: estimateTokens(cleanText),
    truncated: 0,
    truncatedSlugs: [],
    nextCommand: null,
  };
  const nextCommand = opts.nextCommand ?? null;

  if (opts.flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          label: opts.label,
          url,
          status: res.status,
          source: res.source,
          offline: res.offline,
          offlineFallback: res.offlineFallback,
          ...(res.fallbackReason ? { fallbackReason: res.fallbackReason } : {}),
          bytes,
          budget,
          nextCommand,
          content: cleanText,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (!opts.flags.raw) {
    process.stdout.write(`${formatBudgetComment(budget)}\n`);
    process.stdout.write(`<!-- tone-ui ${opts.label} (${res.status}) ${url} -->\n`);
  }
  process.stdout.write(`${cleanText.trimEnd()}\n`);
  return 0;
}

/**
 * BudgetedOutputGuard: enforces strict per-turn item and byte hard ceilings on
 * L1/L2 progressive doc commands and emits deterministic Next-Hop commands when
 * a request overflows the turn budget.
 */
async function cmdFetchBudgetedCards(opts: {
  command: string;
  level: "L1" | "L2";
  slugs: string[];
  urlPathFor: (slug: string) => string;
  cacheRelFor: (slug: string) => string;
  cacheKeyFor: (slug: string) => string;
  labelPrefix: string;
  maxItems: number;
  maxBytes: number;
  jsonKey: "cards" | "recipes";
  extraArgsForNext?: string;
  embeddedContentFor?: (slug: string) => string | null;
  flags: CliFlags;
}): Promise<number> {
  const origin = normalizeOrigin(opts.flags.origin);
  const offlineMode = isOfflineRequested(opts.flags);
  const canSkipDiskState = offlineMode && Boolean(opts.embeddedContentFor);
  const cacheDir = canSkipDiskState ? null : resolveCacheDir();
  const state = cacheDir ? await loadState(cacheDir) : null;
  const allowOverflow = opts.flags.allowOverflow;
  const maxItems = allowOverflow ? opts.slugs.length : opts.maxItems;
  const maxBytes =
    opts.flags.maxBytes && opts.flags.maxBytes > 0
      ? opts.flags.maxBytes
      : allowOverflow
        ? Number.MAX_SAFE_INTEGER
        : opts.maxBytes;

  const collected: Array<{
    slug: string;
    name: string;
    url: string;
    status: ProgressiveDocStatus;
    source: ProgressiveDocSource;
    offline: boolean;
    offlineFallback: boolean;
    fallbackReason?: string;
    bytes: number;
    content: string;
  }> = [];
  const deferred: string[] = [];
  let usedBytes = 0;
  let anyStateMutated = false;

  for (let i = 0; i < opts.slugs.length; i++) {
    const slug = opts.slugs[i]!;
    if (collected.length >= maxItems) {
      deferred.push(slug);
      continue;
    }
    const urlPath = opts.urlPathFor(slug);
    const url = `${origin}${urlPath}`;
    const cacheFile = cacheDir ? path.join(cacheDir, opts.cacheRelFor(slug)) : null;
    const res = await resolveProgressiveDoc({
      url,
      urlPath,
      cacheFile,
      state,
      key: opts.cacheKeyFor(slug),
      offline: offlineMode,
      embeddedContent: opts.embeddedContentFor ? () => opts.embeddedContentFor!(slug) : undefined,
    });
    if (res.stateMutated) anyStateMutated = true;
    const text = sanitizeUntrustedText(res.text).trimEnd();
    const itemBytes = Buffer.byteLength(text, "utf8");
    // Always deliver at least 1 card so the turn makes forward progress; defer once adding the next card overflows maxBytes.
    if (collected.length > 0 && usedBytes + itemBytes > maxBytes) {
      deferred.push(...opts.slugs.slice(i));
      break;
    }
    usedBytes += itemBytes;
    collected.push({
      slug,
      name: slug,
      url,
      status: res.status,
      source: res.source,
      offline: res.offline,
      offlineFallback: res.offlineFallback,
      ...(res.fallbackReason ? { fallbackReason: res.fallbackReason } : {}),
      bytes: itemBytes,
      content: text,
    });
  }
  if (anyStateMutated && cacheDir && state) {
    await safeSaveState(cacheDir, state);
  }

  const nextBatch = deferred.slice(0, opts.maxItems);
  const remainingAfterNext = deferred.slice(opts.maxItems);
  const extraTokens = [opts.extraArgsForNext, offlineMode ? "--offline" : ""]
    .filter(Boolean)
    .join(" ");
  const extra = extraTokens ? ` ${extraTokens}` : "";
  const nextCommand =
    nextBatch.length > 0
      ? `node ${SCRIPT_PATH} ${opts.command} ${nextBatch.join(" ")}${extra}`
      : null;

  const combinedText = collected.map((c) => c.content).join("\n");
  const budget: BudgetSummary = {
    level: opts.level,
    delivered: collected.length,
    requested: opts.slugs.length,
    bytes: usedBytes,
    maxBytes: Number.isFinite(maxBytes) ? maxBytes : usedBytes,
    estTokens: estimateTokens(combinedText),
    truncated: deferred.length,
    truncatedSlugs: deferred,
    nextCommand,
  };

  const batchSource: ProgressiveDocSource =
    collected.length > 0 && collected.every((c) => c.source === "embedded-offline")
      ? "embedded-offline"
      : collected.some((c) => c.source === "embedded-fallback")
        ? "embedded-fallback"
        : collected.some((c) => c.source === "offline-cache")
          ? "offline-cache"
          : "remote";
  const batchOffline = collected.some((c) => c.offline);
  const batchOfflineFallback = collected.some((c) => c.offlineFallback);

  if (opts.flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          source: batchSource,
          offline: batchOffline,
          offlineFallback: batchOfflineFallback,
          budget,
          nextCommand: budget.nextCommand,
          [opts.jsonKey]: collected,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  if (!opts.flags.raw) {
    process.stdout.write(`${formatBudgetComment(budget)}\n`);
  }
  for (let i = 0; i < collected.length; i++) {
    const item = collected[i]!;
    if (i > 0) process.stdout.write("\n---\n\n");
    if (!opts.flags.raw) {
      process.stdout.write(
        `<!-- tone-ui ${opts.labelPrefix}: ${item.slug} (${item.status}) ${item.url} -->\n`
      );
    }
    process.stdout.write(`${item.content}\n`);
  }
  if (deferred.length > 0 && !opts.flags.raw) {
    const capKb = (budget.maxBytes / 1024).toFixed(1).replace(/\.0$/, "");
    const usedKb = (budget.bytes / 1024).toFixed(1);
    process.stdout.write(
      `\n[tone-ui budget] Delivered ${budget.delivered}/${budget.requested} ${opts.labelPrefix} card(s) (${usedKb} KB / ~${budget.estTokens} tok; cap ${opts.maxItems} items / ${capKb} KB per turn).\n`
    );
    if (nextCommand) {
      process.stdout.write(`Next batch (run in next turn):\n  ${nextCommand}\n`);
    }
    if (remainingAfterNext.length > 0) {
      process.stdout.write(`Remaining after next batch: ${remainingAfterNext.join(", ")}\n`);
    }
  }
  return 0;
}

async function cmdStart(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  return await cmdFetchProgressiveDoc({
    label: "start",
    level: "L0",
    urlPath: "/r/tone/start.md",
    cacheRelPath: "start.md",
    cacheKey: "progressive:start",
    maxBytes: 2048,
    nextCommand: `node ${SCRIPT_PATH} index intents`,
    embeddedContent:
      typeof __TONE_EMBEDDED_DOCS__ === "string" && __TONE_EMBEDDED_DOCS__.length > 0
        ? () => adaptEmbeddedDocOrigin(getInflatedEmbeddedDocsSnapshot().start, origin)
        : undefined,
    flags,
  });
}

async function cmdLite(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  return await cmdFetchProgressiveDoc({
    label: "lite",
    level: "L0",
    urlPath: "/r/tone/lite.md",
    cacheRelPath: "lite.md",
    cacheKey: "progressive:lite",
    maxBytes: 4096,
    nextCommand: `node ${SCRIPT_PATH} recipe`,
    embeddedContent:
      typeof __TONE_EMBEDDED_DOCS__ === "string" && __TONE_EMBEDDED_DOCS__.length > 0
        ? () => adaptEmbeddedDocOrigin(getInflatedEmbeddedDocsSnapshot().lite, origin)
        : undefined,
    flags,
  });
}

async function cmdPrinciples(positional: string[], flags: CliFlags): Promise<number> {
  const filterRaw = positional[0]?.trim().toLowerCase() ?? "";
  let selected = [...TONE_PRINCIPLES];
  if (filterRaw === "p0" || filterRaw === "p1") {
    selected = selected.filter((p) => p.tier === filterRaw);
  } else if (filterRaw) {
    selected = selected.filter(
      (p) =>
        p.code.toLowerCase() === filterRaw ||
        p.id.toLowerCase() === filterRaw ||
        String(p.index + 1) === filterRaw ||
        p.enName.toLowerCase().includes(filterRaw) ||
        p.zhName.includes(positional[0]!.trim())
    );
    if (selected.length === 0) {
      throw new Error(
        `Unknown principle "${positional[0]}". Try: p0, p1, P0-01..P1-11, or an id like occams-razor.`
      );
    }
  }

  if (flags.json) {
    const nextCommand =
      filterRaw === "p0" ? `node ${SCRIPT_PATH} principles p1` : `node ${SCRIPT_PATH} start`;
    process.stdout.write(
      `${JSON.stringify(
        {
          version: TONE_UI_VERSION,
          source: "embedded-offline",
          offline: true,
          offlineFallback: true,
          count: selected.length,
          total: TONE_PRINCIPLES.length,
          charter: TONE_PRINCIPLES_CHARTER,
          principles: selected,
          nextCommand,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  const lines: string[] = [
    `# Tone UI ${TONE_UI_DISPLAY_VERSION} — 11 Core Design Principles (Offline SSOT)`,
    "",
    `> ${TONE_PRINCIPLES_CHARTER.en}`,
    `> ${TONE_PRINCIPLES_CHARTER.zh}`,
    "",
  ];
  for (const p of selected) {
    lines.push(`## ${p.index + 1}. ${p.code} · ${p.enName} (${p.zhName})`);
    lines.push(`- **Rule**: ${p.enRule}`);
    lines.push(`- **原则**: ${p.zhRule}`);
    lines.push(`- **Avoid**: ${p.enBad}`);
    lines.push(`- **Rules**: \`${p.rules.join("`, `")}\``);
    lines.push("");
  }
  const output = `${lines.join("\n").trimEnd()}\n`;
  process.stdout.write(
    flags.raw
      ? output
      : `${output}\n[tone-ui principles] ${selected.length}/${TONE_PRINCIPLES.length} principle(s) · offline SSOT · ${Buffer.byteLength(output, "utf8")} B\n`
  );
  return 0;
}

async function cmdIndex(positional: string[], flags: CliFlags): Promise<number> {
  const requested = positional.length > 0 ? positional : ["intents"];
  const validated: string[] = [];
  for (const raw of requested) {
    const slug = sanitizeSlug(raw, "index name");
    if (!(L1_INDEX_CARDS as readonly string[]).includes(slug)) {
      const hint = findClosestChoice(slug, L1_INDEX_CARDS);
      throw new Error(
        `Unsupported index "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${L1_INDEX_CARDS.join(", ")}`
      );
    }
    if (!validated.includes(slug)) validated.push(slug);
  }
  return await cmdFetchBudgetedCards({
    command: "index",
    level: "L1",
    slugs: validated,
    urlPathFor: (slug) => `/r/tone/index/${slug}.md`,
    cacheRelFor: (slug) => path.join("index", `${slug}.md`),
    cacheKeyFor: (slug) => `l1:index:${slug}`,
    labelPrefix: "index",
    maxItems: PROGRESSIVE_BUDGETS.l1MaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.l1MaxBytes,
    jsonKey: "cards",
    flags,
  });
}

async function cmdStack(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(`Usage: tone.mjs stack <${L1_STACK_CARDS.join("|")}> [--raw] [--json]`);
  }
  const validated: string[] = [];
  for (const raw of positional) {
    const slug = sanitizeSlug(raw, "stack name");
    if (!(L1_STACK_CARDS as readonly string[]).includes(slug)) {
      const hint = findClosestChoice(slug, L1_STACK_CARDS);
      throw new Error(
        `Unsupported stack "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${L1_STACK_CARDS.join(", ")}`
      );
    }
    if (!validated.includes(slug)) validated.push(slug);
  }
  return await cmdFetchBudgetedCards({
    command: "stack",
    level: "L1",
    slugs: validated,
    urlPathFor: (slug) => `/r/tone/stacks/${slug}.md`,
    cacheRelFor: (slug) => path.join("stacks", `${slug}.md`),
    cacheKeyFor: (slug) => `l1:stack:${slug}`,
    labelPrefix: "stack",
    maxItems: PROGRESSIVE_BUDGETS.l1MaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.l1MaxBytes,
    jsonKey: "cards",
    flags,
  });
}

async function cmdRule(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(`Usage: tone.mjs rule <${L1_RULE_CARDS.join("|")}...> [--raw] [--json]`);
  }
  const validated: string[] = [];
  for (const raw of positional) {
    const slug = sanitizeSlug(raw, "rule topic");
    if (!(L1_RULE_CARDS as readonly string[]).includes(slug)) {
      const hint = findClosestChoice(slug, L1_RULE_CARDS);
      throw new Error(
        `Unsupported rule topic "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${L1_RULE_CARDS.join(", ")}`
      );
    }
    if (!validated.includes(slug)) validated.push(slug);
  }
  return await cmdFetchBudgetedCards({
    command: "rule",
    level: "L1",
    slugs: validated,
    urlPathFor: (slug) => `/r/tone/rules/${slug}.md`,
    cacheRelFor: (slug) => path.join("rules", `${slug}.md`),
    cacheKeyFor: (slug) => `l1:rule:${slug}`,
    labelPrefix: "rule",
    maxItems: PROGRESSIVE_BUDGETS.l1MaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.l1MaxBytes,
    jsonKey: "cards",
    flags,
  });
}

async function cmdApi(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error("Usage: tone.mjs api <slug-or-export...> [--max-bytes 10240] [--raw] [--json]");
  }
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);

  let items: Record<string, ManifestItemMeta> = {};
  let components: NormalizedManifestDoc["components"] = [];
  try {
    const manifest = await loadManifest(origin, cacheDir, state);
    items = manifest.items;
    components = manifest.components;
  } catch {
    // Allow direct slug fetch from cache/origin even if slug-index.json is unavailable.
  }

  const dedupedSlugs: string[] = [];
  for (const rawName of positional) {
    const mapped =
      resolveSlugOrExport(rawName, items, components) ?? rawName.trim().replace(/\.md$/i, "");
    const safeSlug = sanitizeSlug(mapped, "component slug");
    if (!dedupedSlugs.includes(safeSlug)) {
      dedupedSlugs.push(safeSlug);
    }
  }

  return await cmdFetchBudgetedCards({
    command: "api",
    level: "L2",
    slugs: dedupedSlugs,
    urlPathFor: (slug) => `/r/tone/api/${slug}.md`,
    cacheRelFor: (slug) => path.join("api", `${slug}.md`),
    cacheKeyFor: (slug) => `api:${slug}`,
    labelPrefix: "api",
    maxItems: PROGRESSIVE_BUDGETS.apiMaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.apiMaxBytes,
    jsonKey: "cards",
    flags,
  });
}

async function cmdRecipe(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    return await cmdFetchProgressiveDoc({
      label: "recipe:index",
      level: "L1",
      urlPath: "/r/tone/recipes/index.md",
      cacheRelPath: path.join("recipes", "index.md"),
      cacheKey: "recipe:index",
      maxBytes: 4096,
      nextCommand: `node ${SCRIPT_PATH} recipe settings`,
      flags,
    });
  }

  const deduped: string[] = [];
  for (const raw of positional) {
    const name = sanitizeSlug(raw, "recipe name");
    if (!deduped.includes(name)) deduped.push(name);
  }

  const origin = normalizeOrigin(flags.origin);
  return await cmdFetchBudgetedCards({
    command: "recipe",
    level: "L2",
    slugs: deduped,
    urlPathFor: (slug) => `/r/tone/recipes/${slug}.md`,
    cacheRelFor: (slug) => path.join("recipes", `${slug}.md`),
    cacheKeyFor: (slug) => `recipe:${slug}`,
    labelPrefix: "recipe",
    maxItems: PROGRESSIVE_BUDGETS.recipeMaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.recipeMaxBytes,
    jsonKey: "recipes",
    embeddedContentFor: (slug) => {
      if (!(PLAN_ARCHETYPE_IDS as readonly string[]).includes(slug)) return null;
      if (typeof __TONE_EMBEDDED_DOCS__ !== "string" || __TONE_EMBEDDED_DOCS__.length === 0) {
        return null;
      }
      const key = slug as ProgressiveRecipeSlug;
      return adaptEmbeddedDocOrigin(getInflatedEmbeddedDocsSnapshot().recipes[key], origin);
    },
    flags,
  });
}

async function cmdGuide(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(
      `Usage: tone.mjs guide <${L1_GUIDE_CARDS.join("|")}...> [--role reviewer|ux] [--raw] [--json]`
    );
  }
  const validated: string[] = [];
  for (const raw of positional) {
    const name = sanitizeSlug(raw, "guide name");
    if (!(L1_GUIDE_CARDS as readonly string[]).includes(name)) {
      const hint = findClosestChoice(name, L1_GUIDE_CARDS);
      throw new Error(
        `Unsupported guide "${raw}".${hint ? ` Did you mean "${hint}"?` : ""} Valid: ${L1_GUIDE_CARDS.join(", ")}`
      );
    }
    if (!validated.includes(name)) validated.push(name);
  }

  // Physical Role Isolation Guard (`Generator != Critic`): block authors from accidentally pre-reading reviewer/UX rubrics.
  const role = flags.role.trim().toLowerCase();
  if (validated.includes("critic") && role !== "reviewer") {
    const dispatchCmd = `node ${SCRIPT_PATH} guide review-dispatch`;
    const handoffCmd = `node ${SCRIPT_PATH} handoff --to reviewer`;
    const reviewerCmd = `node ${SCRIPT_PATH} guide critic --role reviewer`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: false,
            blocked: true,
            code: "ROLE_ISOLATION_LOCK",
            guide: "critic",
            roleRequired: "reviewer",
            error: '"guide critic" is REVIEWER-ONLY (Generator != Critic).',
            nextCommand: dispatchCmd,
            handoffCommand: handoffCmd,
            reviewerCommand: reviewerCmd,
          },
          null,
          2
        )}\n`
      );
      return 2;
    }
    process.stderr.write(
      `[tone-ui role isolation] "guide critic" is REVIEWER-ONLY (Generator != Critic).\n` +
        `  Author sessions must read: ${dispatchCmd}\n` +
        `  Prepare sanitized handoff packet: ${handoffCmd}\n` +
        `  Isolated blind reviewer subagent? Re-run with: ${reviewerCmd}\n`
    );
    return 2;
  }
  if (validated.includes("ux-walkthrough") && role !== "ux") {
    const dispatchCmd = `node ${SCRIPT_PATH} guide review-dispatch`;
    const handoffCmd = `node ${SCRIPT_PATH} handoff --to ux`;
    const uxCmd = `node ${SCRIPT_PATH} guide ux-walkthrough --role ux`;
    if (flags.json) {
      process.stdout.write(
        `${JSON.stringify(
          {
            ok: false,
            blocked: true,
            code: "ROLE_ISOLATION_LOCK",
            guide: "ux-walkthrough",
            roleRequired: "ux",
            error: '"guide ux-walkthrough" is UX-SUBAGENT-ONLY.',
            nextCommand: dispatchCmd,
            handoffCommand: handoffCmd,
            uxCommand: uxCmd,
          },
          null,
          2
        )}\n`
      );
      return 2;
    }
    process.stderr.write(
      `[tone-ui role isolation] "guide ux-walkthrough" is UX-SUBAGENT-ONLY.\n` +
        `  Author sessions must read: ${dispatchCmd}\n` +
        `  Prepare sanitized handoff packet: ${handoffCmd}\n` +
        `  Isolated UX subagent? Re-run with: ${uxCmd}\n`
    );
    return 2;
  }

  const origin = normalizeOrigin(flags.origin);
  return await cmdFetchBudgetedCards({
    command: "guide",
    level: "L1",
    slugs: validated,
    urlPathFor: (slug) => `/r/tone/guides/${slug}.md`,
    cacheRelFor: (slug) => path.join("guides", `${slug}.md`),
    cacheKeyFor: (slug) => `guide:${slug}`,
    labelPrefix: "guide",
    maxItems: PROGRESSIVE_BUDGETS.l1MaxItems,
    maxBytes: PROGRESSIVE_BUDGETS.l1MaxBytes,
    jsonKey: "cards",
    extraArgsForNext: role ? `--role ${role}` : undefined,
    embeddedContentFor: (slug) => {
      if (!(L1_GUIDE_CARDS as readonly string[]).includes(slug)) return null;
      if (typeof __TONE_EMBEDDED_DOCS__ !== "string" || __TONE_EMBEDDED_DOCS__.length === 0) {
        return null;
      }
      const key = slug as ProgressiveGuideSlug;
      return adaptEmbeddedDocOrigin(getInflatedEmbeddedDocsSnapshot().guides[key], origin);
    },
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
        `${JSON.stringify({ scannedFiles: 0, alignmentScore: 100, passed: true, files: [], nextCommand: null }, null, 2)}\n`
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
    const workdirStatus = await ensureToneWorkdirForPath(targetPlanPath);
    if (workdirStatus?.warning) {
      process.stderr.write(`[tone-ui] ${workdirStatus.warning}\n`);
    }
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

  const targetDisplay = targets.join(" ");
  const nextCommand = report.passed
    ? `node ${SCRIPT_PATH} audit ${targetDisplay} --align --receipt`
    : `node ${SCRIPT_PATH} fix ${targetDisplay} --write`;

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          mode: "local-offline-scan",
          buildHash: BUILD_HASH,
          fingerprintSha256,
          ...(planFile ? { planFile } : {}),
          nextCommand,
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
  process.stdout.write(`\nNext: ${nextCommand}\n`);
  return 0;
}

interface CodemodPassFileSummary {
  path: string;
  replacementCount: number;
  replacements: ToneCodemodReplacement[];
}

interface CodemodPassSummary {
  mode: "write" | "dry-run";
  filesScanned: number;
  filesChanged: number;
  totalReplacements: number;
  replacements: ToneCodemodReplacement[];
  files: CodemodPassFileSummary[];
  skippedFiles: Array<{ path: string; reason: string }>;
  contentByAbsPath: Map<string, string>;
}

async function runCodemodPass(
  files: readonly string[],
  baseDir: string,
  write: boolean
): Promise<CodemodPassSummary> {
  const totalMap = new Map<string, ToneCodemodReplacement>();
  const changedFiles: CodemodPassFileSummary[] = [];
  const skippedFiles: Array<{ path: string; reason: string }> = [];
  const contentByAbsPath = new Map<string, string>();

  for (const absFile of files) {
    const content = await readFile(absFile, "utf8");
    const ext = path.extname(absFile).toLowerCase();
    // Never mutate Tone token definition sheets (`tokens.css` / `tone.css`)
    if (ext === ".css" && /--tone-bg\s*:/.test(content) && /--tone-ink\s*:/.test(content)) {
      const rel = (path.relative(baseDir, absFile) || path.basename(absFile)).replace(/\\/g, "/");
      skippedFiles.push({ path: rel, reason: "Tone token definition stylesheet" });
      contentByAbsPath.set(absFile, content);
      continue;
    }

    const res = applyToneCodemod(content, ext);
    contentByAbsPath.set(absFile, res.changed ? res.code : content);
    if (!res.changed) continue;

    if (write) {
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

  const replacements = [...totalMap.values()].sort(
    (a, b) => b.count - a.count || a.from.localeCompare(b.from)
  );
  const totalReplacements = replacements.reduce((sum, r) => sum + r.count, 0);

  return {
    mode: write ? "write" : "dry-run",
    filesScanned: files.length,
    filesChanged: changedFiles.length,
    totalReplacements,
    replacements,
    files: changedFiles,
    skippedFiles,
    contentByAbsPath,
  };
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
            nextCommand: null,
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
  const pass = await runCodemodPass(files, baseDir, flags.write);
  const changedFiles = pass.files;
  const skippedFiles = pass.skippedFiles;
  const allReplacements = pass.replacements;
  const totalReplacements = pass.totalReplacements;

  const targetDisplay = targets.join(" ");
  const nextCommand =
    !flags.write && changedFiles.length > 0
      ? `node ${SCRIPT_PATH} fix ${targetDisplay} --write`
      : `node ${SCRIPT_PATH} audit ${targetDisplay} --align --receipt`;

  const payload = {
    mode: pass.mode,
    filesScanned: pass.filesScanned,
    filesChanged: pass.filesChanged,
    totalReplacements,
    replacements: allReplacements,
    files: changedFiles,
    skippedFiles,
    nextCommand,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
    return 0;
  }

  const modeLabel = flags.write ? "WROTE" : "DRY-RUN";
  process.stdout.write(
    `[tone-ui fix] ${modeLabel} · ${files.length} file(s) scanned · ${changedFiles.length} file(s) ${flags.write ? "updated" : "would change"} · ${totalReplacements} replacement(s)\n`
  );
  for (const s of skippedFiles) {
    process.stdout.write(`  [skipped] ${s.path} (${s.reason})\n`);
  }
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

function extractLineSnippet(content: string, line: number): string | undefined {
  const lines = content.split(/\r?\n/);
  const raw = lines[line - 1]?.trim();
  if (!raw) return undefined;
  return raw.length > 120 ? `${raw.slice(0, 117)}...` : raw;
}

function checkHtmlInlineScriptViolations(content: string, filePath: string) {
  if (!filePath.toLowerCase().endsWith(".html")) return [];
  const { errors } = checkHtmlInlineScripts(content, filePath);
  return errors.map((err) => ({
    ruleId: "TONE-HTML-SCRIPT-SYNTAX",
    level: "MUST" as const,
    pattern: `inline-script:${err.kind}`,
    message: `Inline <script> syntax error: ${err.message}`,
    line: err.line,
    snippet: extractLineSnippet(content, err.line),
    matches: [err.kind],
  }));
}

async function cmdAudit(positional: string[], flags: CliFlags): Promise<number> {
  if (flags.write && !flags.fix) {
    throw new Error(
      `Option "--write" on "audit" requires "--fix". Example: node ${SCRIPT_PATH} audit ${positional.join(" ") || "src/"} --fix --write`
    );
  }

  const targets = positional.length > 0 ? positional : ["."];
  const files = await collectAuditFiles(targets);
  if (files.length === 0) {
    if (flags.json) {
      const emptyFixFields = flags.fix
        ? {
            autoFixMode: flags.write ? "write" : "dry-run",
            autoFixedFiles: 0,
            autoFixedCount: 0,
            autoFixReplacements: [],
            autoFixFiles: [],
          }
        : {};
      const emptyPayload =
        flags.align || flags.receipt
          ? {
              mode: "local-offline-align",
              buildHash: BUILD_HASH,
              rulesActive: TONE_AUDIT_RULES_CATALOG.length,
              filesChecked: 0,
              uiFiles: 0,
              passed: true,
              alignmentScore: 100,
              toneComponentAdoptionPct: 100,
              zeroMigrationFiles: [],
              mustCount: 0,
              shouldCount: 0,
              ...emptyFixFields,
              findings: [],
              nextCommand: null,
            }
          : {
              mode: "local-offline",
              buildHash: BUILD_HASH,
              rulesActive: TONE_AUDIT_RULES_CATALOG.length,
              filesChecked: 0,
              cleanFiles: 0,
              dirtyFiles: 0,
              passed: true,
              mustCount: 0,
              shouldCount: 0,
              ...emptyFixFields,
              findings: [],
              nextCommand: null,
            };
      process.stdout.write(`${JSON.stringify(emptyPayload, null, 2)}\n`);
      return 0;
    }
    process.stdout.write(
      "No .tsx/.jsx/.ts/.vue/.svelte/.html/.css files matched for Tone UI compliance audit.\n"
    );
    return 0;
  }

  const baseDir = await resolveProjectBaseDir(targets);
  const codemodPass = flags.fix ? await runCodemodPass(files, baseDir, flags.write) : null;
  const autoFixFields = codemodPass
    ? {
        autoFixMode: codemodPass.mode,
        autoFixedFiles: codemodPass.filesChanged,
        autoFixedCount: codemodPass.totalReplacements,
        autoFixReplacements: codemodPass.replacements,
        autoFixFiles: codemodPass.files,
        ...(codemodPass.skippedFiles.length > 0
          ? { autoFixSkippedFiles: codemodPass.skippedFiles }
          : {}),
      }
    : {};

  // Strict alignment / completion receipt mode (`--align` or `--receipt`)
  if (flags.align || flags.receipt) {
    const inputs: AlignmentInputFile[] = codemodPass
      ? files.map((absFile) => ({
          path: (path.relative(baseDir, absFile) || path.basename(absFile)).replace(/\\/g, "/"),
          content: codemodPass.contentByAbsPath.get(absFile) ?? "",
        }))
      : await loadAlignmentInputs(files, baseDir);
    const foundationContextFiles = await collectFoundationContextFiles(targets, new Set(files));
    const alignment = analyzeProjectAlignment(inputs, {
      declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
      foundationContextFiles,
    });
    const inputByPath = new Map(inputs.map((item) => [item.path, item.content]));
    let extraMustCount = 0;
    for (const fileResult of alignment.files) {
      const htmlContent = inputByPath.get(fileResult.path);
      if (htmlContent === undefined) continue;
      const scriptViolations = checkHtmlInlineScriptViolations(htmlContent, fileResult.path);
      if (scriptViolations.length > 0) {
        fileResult.violations.push(...scriptViolations);
        fileResult.mustCount += scriptViolations.length;
        fileResult.score = Math.max(0, fileResult.score - scriptViolations.length * 10);
        extraMustCount += scriptViolations.length;
      }
    }
    if (extraMustCount > 0) {
      alignment.totalMust += extraMustCount;
      alignment.passed = false;
      const uiFileReports = alignment.files.filter((f) => f.isUiFile);
      const avgFileScore =
        uiFileReports.length > 0
          ? uiFileReports.reduce((sum, f) => sum + f.score, 0) / uiFileReports.length
          : Math.max(0, 100 - extraMustCount * 10);
      const foundationPoints =
        (alignment.foundation.tokensLoaded ? 10 : 0) +
        (alignment.foundation.fontsConfigured ? 8 : 0) +
        (alignment.foundation.darkModeReady ? 7 : 0);
      const zeroMigrationPenalty =
        uiFileReports.length > 0
          ? Math.min(
              20,
              Math.round((alignment.zeroMigrationFiles.length / uiFileReports.length) * 20)
            )
          : 0;
      alignment.alignmentScore = Math.max(
        0,
        Math.min(100, Math.round(avgFileScore * 0.75 + foundationPoints - zeroMigrationPenalty))
      );
    }

    const fingerprintSha256 = computeFilesSha256(inputs);
    const receipt = flags.receipt ? buildAlignmentReceipt(alignment, fingerprintSha256) : undefined;
    let receiptFile: string | undefined;
    if (receipt && flags.out) {
      const targetReceiptPath = path.resolve(process.cwd(), flags.out);
      const workdirStatus = await ensureToneWorkdirForPath(targetReceiptPath);
      if (workdirStatus?.warning) {
        process.stderr.write(`[tone-ui] ${workdirStatus.warning}\n`);
      }
      await atomicWriteFile(targetReceiptPath, `${JSON.stringify(receipt, null, 2)}\n`);
      receiptFile = path.relative(process.cwd(), targetReceiptPath) || targetReceiptPath;
    }
    const findings = alignment.files.filter((f) => f.violations.length > 0 || f.zeroMigration);
    const passed = alignment.passed;
    const targetDisplay = targets.join(" ");
    const nextCommand =
      codemodPass && !flags.write && codemodPass.filesChanged > 0
        ? `node ${SCRIPT_PATH} audit ${targetDisplay} --fix --write${flags.align ? " --align" : ""}${flags.receipt ? " --receipt" : ""}`
        : passed
          ? receiptFile
            ? `node ${SCRIPT_PATH} handoff --to reviewer --receipt ${receiptFile}`
            : `node ${SCRIPT_PATH} verify <url> --review-pack --motion`
          : alignment.foundation.missing.length > 0
            ? `node ${SCRIPT_PATH} guide align`
            : codemodPass
              ? `node ${SCRIPT_PATH} audit ${targetDisplay} --align --receipt`
              : `node ${SCRIPT_PATH} audit ${targetDisplay} --fix --write --align --receipt`;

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
      ...autoFixFields,
      findings,
      ...(receipt ? { receipt } : {}),
      ...(receiptFile ? { receiptFile } : {}),
      nextCommand,
    };

    if (flags.json) {
      process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
      return passed ? 0 : 1;
    }

    if (codemodPass) {
      const fixLabel = flags.write ? "WROTE" : "DRY-RUN";
      process.stdout.write(
        `[tone-ui audit --fix] ${fixLabel} · ${codemodPass.filesChanged} file(s) auto-fixed · ${codemodPass.totalReplacements} replacement(s)\n`
      );
      if (!flags.write && codemodPass.filesChanged > 0) {
        process.stdout.write(
          "  Dry-run preview only — re-run with `--fix --write` to persist auto-fixes.\n"
        );
      }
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

    const dirtyAlignmentFiles = alignment.files
      .filter((f) => f.violations.length > 0)
      .sort(
        (a, b) => a.score - b.score || b.mustCount - a.mustCount || a.path.localeCompare(b.path)
      );
    const maxDisplayFiles = flags.full ? dirtyAlignmentFiles.length : 15;
    const shownAlignFiles = dirtyAlignmentFiles.slice(0, maxDisplayFiles);
    if (dirtyAlignmentFiles.length > maxDisplayFiles) {
      const ruleCounts = new Map<string, number>();
      for (const f of dirtyAlignmentFiles) {
        for (const v of f.violations) {
          ruleCounts.set(v.ruleId, (ruleCounts.get(v.ruleId) ?? 0) + 1);
        }
      }
      const topRules = [...ruleCounts.entries()]
        .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
        .slice(0, 6)
        .map(([id, n]) => `${id}(x${n})`)
        .join(", ");
      process.stdout.write(
        `\n  [compact] Showing lowest ${shownAlignFiles.length}/${dirtyAlignmentFiles.length} dirty file(s) · Top rules: ${topRules}\n`
      );
    }

    for (const fileResult of shownAlignFiles) {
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
        if (v.fixHint) {
          process.stdout.write(`      fix: ${v.fixHint}\n`);
        }
      }
    }
    if (dirtyAlignmentFiles.length > maxDisplayFiles) {
      process.stdout.write(
        `\n  ... ${dirtyAlignmentFiles.length - maxDisplayFiles} more dirty file(s) omitted from stdout (run "tone.mjs scan --write-plan" for .tone/alignment.json or pass --full).\n`
      );
    }

    if (receipt) {
      process.stdout.write(`\n${formatReceiptText(receipt)}\n`);
    }
    if (receiptFile) {
      process.stdout.write(`\nWrote audit receipt -> ${receiptFile}\n`);
    }
    process.stdout.write(`\nNext: ${nextCommand}\n`);

    return passed ? 0 : 1;
  }

  const results = [];
  for (const absFile of files) {
    const content = codemodPass
      ? (codemodPass.contentByAbsPath.get(absFile) ?? "")
      : await readFile(absFile, "utf8");
    const rel = path.relative(process.cwd(), absFile) || absFile;
    const isCss = rel.toLowerCase().endsWith(".css");
    const res = auditBrandComplianceRules({
      slug: "tone",
      filePath: rel.replace(/\\/g, "/"),
      css: isCss ? content : undefined,
      code: isCss ? undefined : content,
      declaredVars: DECLARED_TONE_VARS.size > 0 ? DECLARED_TONE_VARS : undefined,
    });
    const scriptViolations = checkHtmlInlineScriptViolations(content, rel);
    if (scriptViolations.length > 0) {
      const violations = [...res.violations, ...scriptViolations];
      const mustCount = res.mustCount + scriptViolations.length;
      results.push({
        path: rel,
        ...res,
        violations,
        mustCount,
        passed: mustCount === 0,
      });
    } else {
      results.push({ path: rel, ...res });
    }
  }

  const totalMust = results.reduce((sum, r) => sum + r.mustCount, 0);
  const totalShould = results.reduce((sum, r) => sum + r.shouldCount, 0);
  const cleanFiles = results.filter((r) => r.passed).length;
  const dirtyFiles = results.length - cleanFiles;
  const passed = totalMust === 0;
  const targetDisplay = targets.join(" ");
  const nextCommand =
    codemodPass && !flags.write && codemodPass.filesChanged > 0
      ? `node ${SCRIPT_PATH} audit ${targetDisplay} --fix --write`
      : passed
        ? `node ${SCRIPT_PATH} verify <url> --review-pack --motion`
        : codemodPass
          ? `node ${SCRIPT_PATH} audit ${targetDisplay}`
          : `node ${SCRIPT_PATH} audit ${targetDisplay} --fix --write`;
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
    ...autoFixFields,
    findings: results.filter((r) => r.violations.length > 0),
    nextCommand,
  };

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return passed ? 0 : 1;
  }

  if (codemodPass) {
    const fixLabel = flags.write ? "WROTE" : "DRY-RUN";
    process.stdout.write(
      `[tone-ui audit --fix] ${fixLabel} · ${codemodPass.filesChanged} file(s) auto-fixed · ${codemodPass.totalReplacements} replacement(s)\n`
    );
    if (!flags.write && codemodPass.filesChanged > 0) {
      process.stdout.write(
        "  Dry-run preview only — re-run with `--fix --write` to persist auto-fixes.\n"
      );
    }
  }

  process.stdout.write(
    `[tone-ui audit] ${passed ? "PASS" : "FAIL"} · ${results.length} file(s) · Clean: ${cleanFiles} · Remaining: ${dirtyFiles} · MUST: ${totalMust} · SHOULD: ${totalShould} (offline · ${TONE_AUDIT_RULES_CATALOG.length} rules)\n`
  );
  const sortedFindings = [...report.findings].sort(
    (a, b) =>
      b.mustCount - a.mustCount ||
      b.violations.length - a.violations.length ||
      a.path.localeCompare(b.path)
  );
  const maxShownFindings = flags.full ? sortedFindings.length : 15;
  const shownFindings = sortedFindings.slice(0, maxShownFindings);
  if (sortedFindings.length > maxShownFindings) {
    const ruleCounts = new Map<string, number>();
    for (const f of sortedFindings) {
      for (const v of f.violations) {
        ruleCounts.set(v.ruleId, (ruleCounts.get(v.ruleId) ?? 0) + 1);
      }
    }
    const topRules = [...ruleCounts.entries()]
      .sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]))
      .slice(0, 6)
      .map(([id, n]) => `${id}(x${n})`)
      .join(", ");
    process.stdout.write(
      `\n  [compact] Showing top ${shownFindings.length}/${sortedFindings.length} dirty file(s) · Top rules: ${topRules}\n`
    );
  }
  for (const fileResult of shownFindings) {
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
      if ("fixHint" in v && typeof v.fixHint === "string" && v.fixHint) {
        process.stdout.write(`      fix: ${v.fixHint}\n`);
      }
    }
  }
  if (sortedFindings.length > maxShownFindings) {
    process.stdout.write(
      `\n  ... ${sortedFindings.length - maxShownFindings} more dirty file(s) omitted (run "tone.mjs scan --write-plan" for .tone/alignment.json or pass --full).\n`
    );
  }
  if (!passed) {
    process.stdout.write(
      `\n  Fix every MUST violation across all ${dirtyFiles} remaining file(s) and re-run audit until PASS.\n`
    );
  }
  process.stdout.write(`\nNext: ${nextCommand}\n`);
  return passed ? 0 : 1;
}

function buildProjectGuardrailBlock(origin: string, scriptRef: string): string {
  const lastRuleId =
    TONE_AUDIT_RULES_CATALOG[TONE_AUDIT_RULES_CATALOG.length - 1]?.id ??
    `TONE-${String(TONE_AUDIT_RULES_CATALOG.length).padStart(3, "0")}`;
  return [
    "<!-- tone-ui:start -->",
    `## Tone UI ${TONE_UI_DISPLAY_VERSION} Guardrails (SSOT: ${origin})`,
    "",
    "- **P0 (Veto)**: `P0-01` Cut non-essentials · `P0-02` 1 concern/screen · `P0-03` Work first; silent defaults · `P0-04` Space > borders; overlay glass · `P0-05` 1 CTA; 90/9/1 · `P0-06` Icons/form before prose · `P0-07` No filler/`01 ·`/`Acme`; `<Verb> <Obj>`.",
    "- **P1 (Floor)**: `P1-08` `⌘K`/isolated `Esc`/`Delete`≠`Remove` · `P1-09` `<=250ms` top-align `tabular-nums` `hover:hover` · `P1-10` No `alert`/`confirm`, Undo · `P1-11` AA `>=12px` `.tone-focus-inset` `44px` `16px` IME(`229`) RTL.",
    `- **Context**: \`node ${scriptRef} start|lite|principles\` (caps: <=2 L1/8KB, <=4 APIs/10KB, 1 recipe); never dump \`tokens.css\`/\`docs/*\`.`,
    "- **Redlines**: `--tone-*` only, G² MUST (`--tone-radius-*`/`--tone-g2-scale`/`rounded-[inherit]`/`r<=0.42*min`, `--tone-radius-pill` capsules, `rounded-full` 1:1), `400/500/600`, `>=12px`, no `transition-all`/`@radix-ui/*`/`asChild`, no raw controls (`TONE-019`) or nested cards (`TONE-020`).",
    `- **Gate**: \`node ${scriptRef} audit src/ --align --receipt\` (\`MUST: 0\`, \`TONE-001\`–\`${lastRuleId}\`) + \`verify --review-pack --motion\`.`,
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
  let hookPath: string;
  try {
    const { stdout } = await execFileAsync("git", ["rev-parse", "--git-path", "hooks/pre-commit"], {
      cwd: projectRoot,
      encoding: "utf8",
      timeout: 5_000,
    });
    const raw = stdout.trim();
    if (!raw) {
      return { file: ".git/hooks/pre-commit", status: "skipped (empty git hook path)" };
    }
    hookPath = path.isAbsolute(raw) ? raw : path.resolve(projectRoot, raw);
  } catch {
    // Fallback for environments where git binary is unavailable: only trust a real .git directory
    const gitDir = path.join(projectRoot, ".git");
    try {
      const gitStat = await stat(gitDir);
      if (!gitStat.isDirectory()) {
        return {
          file: ".git/hooks/pre-commit",
          status: "skipped (git unavailable and .git is not a directory)",
        };
      }
      hookPath = path.join(gitDir, "hooks", "pre-commit");
    } catch {
      return { file: ".git/hooks/pre-commit", status: "skipped (not a git repository)" };
    }
  }
  const displayPath = path.relative(process.cwd(), hookPath) || hookPath;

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
    const next = existing.replace(blockRe, () => block);
    if (next === existing) return "unchanged";
    await atomicWriteFile(filePath, next);
    return "updated";
  }
  const sep = existing.endsWith("\n\n") ? "" : existing.endsWith("\n") ? "\n" : "\n\n";
  await atomicWriteFile(filePath, `${existing}${sep}${block}\n`);
  return "appended";
}

async function detectAutoInitDestinations(projectRoot: string): Promise<ToneInitRuleDestination[]> {
  const detected = new Set<ToneInitRuleDestination>();
  const home = os.homedir();

  for (const spec of TONE_INIT_DETECTION_SPECS) {
    const candidates = [
      ...spec.projectRelPaths.map((rel) => path.join(projectRoot, ...rel.split("/"))),
      ...spec.homeRelPaths.map((rel) => path.join(home, ...rel.split("/"))),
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
  return TONE_INIT_RULE_DESTINATION_ORDER.filter((d) => detected.has(d));
}

async function resolveInitDestinations(
  rawTarget: string,
  projectRoot: string,
  flagName = "--target"
): Promise<ToneInitRuleDestination[]> {
  const tokens = rawTarget
    .split(",")
    .map((t) => t.trim().toLowerCase())
    .filter(Boolean);
  if (tokens.length === 0) {
    return ["agents"];
  }

  const allowed = new Set<string>(TONE_INIT_HOST_TARGETS);
  const destinations = new Set<ToneInitRuleDestination>();

  for (const token of tokens) {
    if (!allowed.has(token)) {
      const suggestion = findClosestChoice(token, TONE_INIT_HOST_TARGETS);
      const hint = suggestion ? ` Did you mean "${suggestion}"?` : "";
      throw new Error(
        `Unsupported ${flagName} "${token}".${hint} Valid: ${TONE_INIT_HOST_TARGETS.join(", ")}`
      );
    }
    if (token === "all") {
      for (const d of TONE_INIT_RULE_DESTINATION_ORDER) {
        destinations.add(d);
      }
    } else if (token === "auto") {
      for (const d of await detectAutoInitDestinations(projectRoot)) {
        destinations.add(d);
      }
    } else if (token === "cursor") {
      destinations.add("cursor");
    } else if (token === "claude") {
      destinations.add("claude");
    } else if (token === "windsurf") {
      destinations.add("windsurf");
    } else {
      // agents, codex, antigravity, cline, roo, opencode -> standardized AGENTS.md
      destinations.add("agents");
    }
  }

  return TONE_INIT_RULE_DESTINATION_ORDER.filter((d) => destinations.has(d));
}

async function previewManagedBlockStatus(
  filePath: string,
  block: string,
  preamble = ""
): Promise<"would-create" | "would-update" | "unchanged" | "would-append"> {
  const existing = await readTextIfExists(filePath);
  const blockRe = /<!-- tone-ui:start -->[\s\S]*?<!-- tone-ui:end -->/;
  if (existing === null) {
    return "would-create";
  }
  if (blockRe.test(existing)) {
    const next = existing.replace(blockRe, () => block);
    return next === existing ? "unchanged" : "would-update";
  }
  void preamble;
  return "would-append";
}

async function cmdInit(positional: string[], flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const siblingPackCmd = "npx @tonenote/cli init tone --agent auto";
  const siblingSkillCmd = "npx @tonenote/cli skill install --global";

  if (flags.skill) {
    const payload = {
      cli: "tone-skill",
      mode: "skill",
      skillDir: SKILL_DIR,
      scriptPath: SCRIPT_PATH,
      origin,
      message:
        "You are already invoking the Live-Sync Skill CLI (tone.mjs). To install or relink the global skill across detected AI hosts, run the sibling @tonenote/cli command.",
      nextCommand: siblingSkillCmd,
      siblingCommand: siblingPackCmd,
    };
    if (flags.json) {
      process.stdout.write(`${JSON.stringify(payload, null, 2)}\n`);
      return 0;
    }
    process.stdout.write(
      `[tone-ui init --skill] Active Live-Sync Skill CLI: ${SCRIPT_PATH}\n` +
        `  Install / relink global skill across hosts: ${siblingSkillCmd}\n` +
        `  Lock project guardrails & audit gates:      node ${SCRIPT_PATH} init . --target auto --gate\n` +
        `  Pull a full .tonenote/<slug>/ pack:         ${siblingPackCmd}\n`
    );
    return 0;
  }

  const rawDirArg = positional[0]?.trim();
  const projectRoot = path.resolve(process.cwd(), rawDirArg || ".");

  // Guard against the common dual-CLI confusion where a user passes a pack slug like
  // `node tone.mjs init tone` instead of a project directory.
  if (
    rawDirArg &&
    rawDirArg !== "." &&
    rawDirArg !== ".." &&
    !rawDirArg.includes("/") &&
    !rawDirArg.includes("\\") &&
    /^[a-z0-9][a-z0-9-]*$/i.test(rawDirArg) &&
    !flags.force &&
    !(await pathExists(projectRoot))
  ) {
    throw new Error(
      `Directory "${rawDirArg}" does not exist. ` +
        `If you meant to pull the "${rawDirArg}" design pack into .tonenote/${rawDirArg}/, run: npx @tonenote/cli init ${rawDirArg} --agent auto. ` +
        `To lock Tone UI guardrails & gates into the current project, run: node ${SCRIPT_PATH} init . --target auto --gate (or pass --force to create "./${rawDirArg}").`
    );
  }

  const target = (flags.target || "agents").trim().toLowerCase();
  const targetTokens = target
    .split(",")
    .map((t) => t.trim())
    .filter(Boolean);
  const destinations = await resolveInitDestinations(
    target,
    projectRoot,
    flags.targetFlagName || "--target"
  );

  const scriptRef = "~/.agents/skills/tone-ui/scripts/tone.mjs";
  const block = buildProjectGuardrailBlock(origin, scriptRef);
  const actions: Array<{ file: string; status: string }> = [];

  const applyRuleFile = async (dest: string, fallbackRel: string, preamble = "") => {
    const status = flags.dryRun
      ? await previewManagedBlockStatus(dest, block, preamble)
      : await upsertManagedBlock(dest, block, preamble);
    actions.push({ file: path.relative(process.cwd(), dest) || fallbackRel, status });
  };

  if (destinations.includes("agents")) {
    await applyRuleFile(path.join(projectRoot, "AGENTS.md"), "AGENTS.md");
  }

  if (destinations.includes("cursor")) {
    const dest = path.join(projectRoot, ".cursor", "rules", "tone-ui.mdc");
    const frontmatter = [
      "---",
      `description: "Enforce Tone UI ${TONE_UI_DISPLAY_VERSION} semantic tokens, zero AI-slop microcopy, and RFC 2119 compliance audit"`,
      'globs: ["**/*.tsx", "**/*.jsx", "**/*.vue", "**/*.svelte", "**/*.html", "**/*.css"]',
      "alwaysApply: true",
      "---",
    ].join("\n");
    await applyRuleFile(dest, ".cursor/rules/tone-ui.mdc", frontmatter);
  }

  if (destinations.includes("claude")) {
    await applyRuleFile(
      path.join(projectRoot, ".claude", "rules", "tone-ui.md"),
      ".claude/rules/tone-ui.md"
    );
  }

  if (destinations.includes("windsurf")) {
    await applyRuleFile(
      path.join(projectRoot, ".windsurf", "rules", "tone-ui.md"),
      ".windsurf/rules/tone-ui.md"
    );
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
        pkgChanges.push(flags.dryRun ? "would add scripts.lint:tone" : "added scripts.lint:tone");
      } else if (flags.gate && !pkg.scripts["lint:tone"].includes("--align")) {
        pkg.scripts["lint:tone"] = `${pkg.scripts["lint:tone"]} --align`;
        pkgChanged = true;
        pkgChanges.push(
          flags.dryRun
            ? "would upgrade scripts.lint:tone to --align"
            : "upgraded scripts.lint:tone to --align"
        );
      } else {
        pkgChanges.push("kept existing scripts.lint:tone");
      }

      if (flags.gate) {
        const pm = resolvePackageManager(flags.pm, "npm");
        const lintCmd = `${pm} run lint:tone`;
        const prebuild = pkg.scripts["prebuild"];
        if (!prebuild) {
          pkg.scripts["prebuild"] = lintCmd;
          pkgChanged = true;
          pkgChanges.push(flags.dryRun ? "would add scripts.prebuild" : "added scripts.prebuild");
        } else if (prebuild.includes("lint:tone")) {
          pkgChanges.push("kept existing scripts.prebuild");
        } else {
          pkg.scripts["prebuild"] = `${prebuild} && ${lintCmd}`;
          pkgChanged = true;
          pkgChanges.push(
            flags.dryRun
              ? "would chain lint:tone into scripts.prebuild"
              : "chained lint:tone into scripts.prebuild"
          );
        }
      }

      if (pkgChanged && !flags.dryRun) {
        await atomicWriteFile(pkgPath, `${JSON.stringify(pkg, null, 2)}\n`);
      }
      actions.push({
        file: path.relative(process.cwd(), pkgPath) || "package.json",
        status: pkgChanges.join("; "),
      });
    }
  }

  if (flags.gitHook) {
    if (flags.dryRun) {
      actions.push({
        file: ".git/hooks/pre-commit",
        status: "would install tone-ui pre-commit hook",
      });
    } else {
      const hookResult = await installGitPreCommitHook(projectRoot, scriptRef);
      actions.push(hookResult);
    }
  }

  if (flags.json) {
    process.stdout.write(
      `${JSON.stringify(
        {
          cli: "tone-skill",
          mode: "gate",
          projectRoot,
          target,
          targets: targetTokens,
          destinations,
          gate: flags.gate,
          script: flags.script || flags.gate,
          gitHook: flags.gitHook,
          dryRun: flags.dryRun,
          actions,
          siblingCommand: siblingPackCmd,
        },
        null,
        2
      )}\n`
    );
    return 0;
  }

  process.stdout.write(
    flags.dryRun
      ? `[tone-ui init] DRY-RUN · Planned Tone UI guardrails for ${projectRoot}\n`
      : `[tone-ui init] Locked Tone UI guardrails into ${projectRoot}\n`
  );
  for (const act of actions) {
    process.stdout.write(`  - ${act.file} (${act.status})\n`);
  }
  process.stdout.write(`  Pack files too? Run: ${siblingPackCmd}\n`);
  return 0;
}

async function cmdVerify(positional: string[], flags: CliFlags): Promise<number> {
  const target = positional[0]?.trim();
  if (!target) {
    throw new Error(
      "Usage: tone.mjs verify <url-or-local-html-or-dir> [--out .tone/verify] [--modes light,dark] [--size desktop,desktop:full,mobile] [--review-pack] [--sheet] [--compare <ref.png>] [--steps '<name>: ...'] [--motion] [--motion-audit] [--motion-action '<op:sel>'] [--motion-timeline '<ms[@sel]>'] [--motion-scroll-film '<sel>'] [--motion-slow 10] [--engine auto|cdp|playwright] [--json]"
    );
  }

  const rawEngine = (flags.engine || "auto").trim().toLowerCase();
  if (rawEngine !== "auto" && rawEngine !== "cdp" && rawEngine !== "playwright") {
    const suggestion = findClosestChoice(rawEngine, ["auto", "cdp", "playwright"]);
    throw new Error(
      `Unsupported --engine "${rawEngine}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: auto, cdp, playwright`
    );
  }

  const origin = normalizeOrigin(flags.origin);
  const { report, exitCode } = await runVerify({
    target,
    origin,
    out: flags.out || undefined,
    root: flags.root || undefined,
    modes: flags.modes || undefined,
    size: flags.size || undefined,
    full: flags.full,
    zoom: flags.zoom,
    reviewPack: flags.reviewPack,
    sheet: flags.sheet,
    compare: flags.compare || undefined,
    steps: flags.steps.length > 0 ? flags.steps : undefined,
    selector: flags.selector || undefined,
    mark: flags.mark || undefined,
    mask: flags.mask,
    fontWaitMs: flags.fontWaitMs,
    waitMs: flags.waitMs,
    concurrency: flags.concurrency,
    timeoutScale: flags.timeoutScale,
    engine: rawEngine as VerifyEngineChoice,
    strict: flags.strict,
    dryRun: flags.dryRun,
    json: flags.json,
    motion: flags.motion,
    motionAudit: flags.motionAudit,
    motionActions: flags.motionActions.length > 0 ? flags.motionActions : undefined,
    motionTimelines: flags.motionTimelines.length > 0 ? flags.motionTimelines : undefined,
    motionScrollFilms: flags.motionScrollFilms.length > 0 ? flags.motionScrollFilms : undefined,
    motionSlow: flags.motionSlow,
    scriptPath: SCRIPT_PATH,
  });

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(report, null, 2)}\n`);
    return exitCode;
  }

  if (report.status === "browser-unavailable") {
    process.stdout.write(
      [
        `[tone-ui verify] ${report.message || "Local Chromium/Chrome and Playwright are unavailable."}`,
        `  Target: ${report.url}`,
        "  Paste this 1-line snippet in your browser DevTools Console:",
        "",
        `  ${report.consoleSnippet || ""}`,
        "",
      ].join("\n")
    );
    return exitCode;
  }

  if (report.status === "dry-run") {
    process.stdout.write(
      `[tone-ui verify] DRY-RUN · engine=${report.engine} · target=${report.url} · out=${report.outDir} · planned=${report.checks.length} shot(s)\n`
    );
    for (const c of report.checks) {
      process.stdout.write(
        `  - ${c.name} (${c.mode} · ${c.viewport.width}x${c.viewport.height}${c.full ? ":full" : ""}) -> ${c.screenshot}\n`
      );
    }
    if (report.handoffCommand) {
      process.stdout.write(`  Next (blind review handoff): ${report.handoffCommand}\n`);
    }
    return exitCode;
  }

  process.stdout.write(
    `[tone-ui verify] ${report.passed ? "PASS" : "FAIL"} · engine=${report.engine} · ${report.url} · Out -> ${report.outDir}\n`
  );
  if (report.notices && report.notices.length > 0) {
    for (const notice of report.notices) {
      process.stderr.write(`  [notice] ${notice}\n`);
    }
  }
  for (const c of report.checks) {
    const inspectorBit = c.inspector
      ? ` · inspector=${c.inspector.score}/100 (${c.inspector.errorCount}E/${c.inspector.warningCount}W)`
      : "";
    const reviewBit = c.reviewPack ? ` · review=${c.reviewPack.file}` : "";
    process.stdout.write(
      `  [${c.passed ? "PASS" : "FAIL"}] ${c.name} (${c.viewport.width}x${c.viewport.height}${c.full ? ":full" : ""}) · contrast=${c.contrastRatio ?? "?"}:1 · overflow=${c.horizontalOverflowPx}px${inspectorBit} · ${c.screenshot}${reviewBit}\n`
    );
    if (c.compare) {
      process.stdout.write(`    [compare] ${c.compare.message} -> ${c.compare.file}\n`);
    }
    for (const issue of c.issues) {
      process.stdout.write(`    - ${issue}\n`);
    }
  }
  if (report.sheet) {
    process.stdout.write(
      `  Sheet: ${report.sheet}${report.sheetReview ? ` (review: ${report.sheetReview.file})` : ""}\n`
    );
  }
  if (report.motion) {
    const m = report.motion;
    process.stdout.write(
      `  [MOTION ${m.passed ? "PASS" : "FAIL"}] errors=${m.errorCount} · warnings=${m.warningCount} · load=${m.load.count} (${m.load.totalMs}ms) · loaf=${m.loafCount} (worst ${m.worstLoafMs}ms)\n`
    );
    for (const f of m.findings) {
      const tag = f.severity === "error" ? "ERR" : "WARN";
      process.stdout.write(`    [${tag}] ${f.ruleId} (${f.code}/${f.mode}): ${f.message}\n`);
      for (const item of f.items) {
        process.stdout.write(`      · ${item}\n`);
      }
    }
    if (m.contactSheets.length > 0) {
      process.stdout.write(`    Sheets: ${m.contactSheets.join(", ")}\n`);
    }
  }
  if (report.handoffCommand) {
    process.stdout.write(`  Next (blind review handoff): ${report.handoffCommand}\n`);
  }
  return exitCode;
}

const VALID_HANDOFF_ROLES = ["reviewer", "ux", "worker"] as const;

async function cmdHandoff(_positional: string[], flags: CliFlags): Promise<number> {
  if (flags.validateVerdict) {
    const rawText = await readVerdictSource(flags.validateVerdict, process.cwd());
    const round = flags.round ? parsePositiveInt(flags.round, "--round") : undefined;
    const result = validateVerdictInput(rawText, {
      role: flags.role || undefined,
      mode: flags.mode || undefined,
      round,
      packetHash: flags.packetHash || undefined,
      strict: flags.strict,
      scriptPath: SCRIPT_PATH,
    });
    if (flags.json) {
      process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
      return result.exitCode;
    }
    const stream = result.exitCode === 0 ? process.stdout : process.stderr;
    stream.write(formatValidateVerdictText(result));
    return result.exitCode;
  }

  const rawTo = flags.to.trim().toLowerCase();
  if (!rawTo) {
    throw new Error(
      "Usage: tone.mjs handoff --to <reviewer|ux|worker> [options] OR tone.mjs handoff --validate-verdict <file|-> [--role reviewer|ux] [--mode scored|unscored] [--round 1|2] [--strict] [--json]"
    );
  }
  if (!(VALID_HANDOFF_ROLES as readonly string[]).includes(rawTo)) {
    const suggestion = findClosestChoice(rawTo, VALID_HANDOFF_ROLES);
    throw new Error(
      `Unsupported --to "${flags.to}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: ${VALID_HANDOFF_ROLES.join(", ")}`
    );
  }

  const origin = normalizeOrigin(flags.origin);
  const round = flags.round ? parsePositiveInt(flags.round, "--round") : undefined;
  const { packet, text, exitCode } = await runHandoff({
    to: rawTo as HandoffTargetRole,
    cwd: process.cwd(),
    origin,
    scriptPath: SCRIPT_PATH,
    reviewPackDir: flags.reviewPackDir || undefined,
    receiptPath: flags.receiptPath || undefined,
    task: flags.task || undefined,
    anchor: flags.anchor || undefined,
    constraints: flags.constraints.length > 0 ? flags.constraints : undefined,
    mode: flags.mode || undefined,
    round,
    url: flags.url || undefined,
    viewport: flags.viewport || undefined,
    fixtures: flags.fixtures || undefined,
    bounds: flags.bounds.length > 0 ? flags.bounds : undefined,
    own: flags.own.length > 0 ? flags.own : undefined,
    forbid: flags.forbid.length > 0 ? flags.forbid : undefined,
    verifyCommands: flags.verifyCommands.length > 0 ? flags.verifyCommands : undefined,
    out: flags.out || undefined,
    write: flags.write,
  });

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(packet, null, 2)}\n`);
    return exitCode;
  }

  if (flags.write && packet.writtenFiles) {
    process.stdout.write(
      `[tone-ui handoff] WROTE sanitized ${packet.to} packet (#${packet.packetHash}) -> ${packet.writtenFiles.join(", ")}\n`
    );
    if (packet.nextCommand) {
      process.stdout.write(`  Next: ${packet.nextCommand}\n`);
    }
    return exitCode;
  }

  process.stdout.write(text);
  return exitCode;
}

async function cmdCompare(positional: string[], flags: CliFlags): Promise<number> {
  if (positional.length === 0) {
    throw new Error(
      "Usage: tone.mjs compare <html|png|verify-dir|manifest.json...> [--baseline <file>] [--themes obsidian,terracotta,...] [--mode light|dark|both] [--out .tone/compare/compare.html] [--force] [--json]"
    );
  }

  let mode: "light" | "dark" | "both" | undefined;
  if (flags.mode) {
    const lower = flags.mode.trim().toLowerCase();
    if (lower !== "light" && lower !== "dark" && lower !== "both") {
      const suggestion = findClosestChoice(lower, ["light", "dark", "both"]);
      throw new Error(
        `Unsupported --mode "${flags.mode}".${suggestion ? ` Did you mean "${suggestion}"?` : ""} Valid: light, dark, both`
      );
    }
    mode = lower;
  }

  let lang: "zh" | "en" | undefined;
  if (flags.lang) {
    const lower = flags.lang.trim().toLowerCase();
    if (lower !== "zh" && lower !== "en") {
      throw new Error(`Unsupported --lang "${flags.lang}". Valid: zh, en`);
    }
    lang = lower;
  }

  const result = await buildComparePage({
    inputs: positional,
    output: flags.out || undefined,
    baseline: flags.baseline || undefined,
    themes: flags.themes || undefined,
    canvas: flags.canvas || undefined,
    mode,
    project: flags.project || undefined,
    brief: flags.brief || undefined,
    round: flags.round || undefined,
    lang,
    force: flags.force,
  });

  if (flags.json) {
    process.stdout.write(`${JSON.stringify(result, null, 2)}\n`);
    return 0;
  }

  process.stdout.write(
    `[tone-ui compare] Built offline comparator (${result.candidates} candidate(s) · ${result.bytes} B · #${result.fingerprint}) -> ${result.output}\n`
  );
  for (const warn of result.warnings) {
    process.stderr.write(`  [warn] ${warn}\n`);
  }
  return 0;
}

async function cmdStatus(flags: CliFlags): Promise<number> {
  const origin = normalizeOrigin(flags.origin);
  const cacheDir = resolveCacheDir();
  const state = await loadState(cacheDir);
  let remoteHash: string | null = null;
  let remoteError: string | null = null;
  let updateAvailable: boolean | null = null;

  if (flags.check) {
    try {
      const res = await fetch(`${origin}/.well-known/skills/index.json`, {
        signal: AbortSignal.timeout(FETCH_TIMEOUT_MS),
      });
      if (res.ok) {
        const index = (await res.json()) as { contentHash?: string };
        remoteHash = index.contentHash || null;
        if (!remoteHash) {
          remoteError = "remote index missing contentHash";
        }
        const localHash = state.contentHash || (BUILD_HASH !== "dev" ? BUILD_HASH : null);
        updateAvailable =
          remoteHash && localHash ? remoteHash !== localHash : remoteHash ? true : null;
      } else {
        remoteError = `HTTP ${res.status} ${res.statusText}`.trim();
      }
    } catch (error) {
      remoteHash = null;
      remoteError = error instanceof Error ? error.message : String(error);
    }
  }

  const nextCommand = updateAvailable
    ? `node ${SCRIPT_PATH} check-update --update`
    : !state.contentHash
      ? `node ${SCRIPT_PATH} start`
      : null;

  const info = {
    skillDir: SKILL_DIR,
    cacheDir,
    origin: flags.origin ? origin : state.origin || origin,
    version: TONE_UI_VERSION,
    buildHash: BUILD_HASH,
    rulesActive: TONE_AUDIT_RULES_CATALOG.length,
    runtimeVisualRules: TONE_VISUAL_AUDIT_RULES_CATALOG.length,
    runtimeMotionRules: TONE_MOTION_AUDIT_RULES_CATALOG.length,
    totalRules: TONE_TOTAL_AUDIT_RULE_COUNT,
    declaredToneVars: DECLARED_TONE_VARS.size,
    embeddedOfflineDocs: 3 + L1_GUIDE_CARDS.length + PLAN_ARCHETYPE_IDS.length,
    embeddedTokenSlices: TONE_TOKEN_SLICE_IDS.length,
    planArchetypes: PLAN_ARCHETYPE_IDS.length,
    scaffoldArchetypes: SCAFFOLD_ARCHETYPE_IDS.length,
    contentHash: state.contentHash,
    remoteHash,
    ...(flags.check && remoteError ? { remoteError } : {}),
    updateAvailable,
    lastSyncAt: state.lastSyncAt,
    cachedKeys: Object.keys(state.entries || {}).length,
    nextCommand,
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
      `Version:        v${info.version}`,
      `CLI build hash: ${info.buildHash} (${info.totalRules} rules: ${info.rulesActive} static + ${info.runtimeVisualRules} visual + ${info.runtimeMotionRules} motion · ${info.declaredToneVars} tone vars)`,
      `Synced hash:    ${info.contentHash || "(not synced yet)"}`,
      ...(remoteHash
        ? [`Remote hash:    ${remoteHash} (${updateAvailable ? "update available" : "up to date"})`]
        : flags.check && remoteError
          ? [`Remote hash:    (unreachable: ${remoteError})`]
          : []),
      `Last sync:      ${info.lastSyncAt || "(never)"}`,
      `Cached items:   ${info.cachedKeys}`,
    ].join("\n") + "\n"
  );
  return 0;
}

function buildHelpLines(): string[] {
  return [
    `Tone UI ${TONE_UI_DISPLAY_VERSION} Pure-Static Live-Sync Skill CLI (SSOT: ${DEFAULT_ORIGIN}, hash: ${BUILD_HASH})`,
    "",
    "Progressive Disclosure (ETag-cached · Offline-Capable L0/L1 · Bounded-Context v2):",
    '  node tone.mjs plan "<goal>" [--stack react|vue|html] [--offline] [--json]    # Single-shot <=6 KB offline blueprint (<10ms)',
    "  node tone.mjs plan --list [--json]                                           # List all 8 screen archetypes",
    '  node tone.mjs scaffold <archetype> [--stack react|vue|html] [--title "..."] [--out <file>] [--write] [--force] [--json]',
    "  node tone.mjs scaffold --list [--json]                                       # List 8 zero-violation screen scaffolds",
    "  node tone.mjs start [--offline] [--raw] [--json]                             # L0 router (<=2 KB, <5ms offline)",
    "  node tone.mjs lite [--offline] [--raw] [--json]                              # L0 Golden-15 floor (<=4 KB, <5ms offline)",
    "  node tone.mjs principles [p0|p1|<code|id>] [--offline] [--raw] [--json]      # Offline 11-principle SSOT",
    "  node tone.mjs index [intents|layout|forms|data|feedback|navigation|ai|blocks] # L1 catalog (<=2/turn, 8 KB)",
    "  node tone.mjs stack <react|vue|svelte|html|docs|desktop|native>              # L1 stack guide (<=2/turn, 8 KB)",
    "  node tone.mjs rule <color|typography|layout|copy|motion|a11y...>             # L1 rule sheet (<=2/turn, 8 KB)",
    "  node tone.mjs tokens --slice <colors|geometry|typography|elevation|glass|motion> [--format css|json] [--offline] [--json]",
    "  node tone.mjs tokens --list [--json]                                         # List all 6 semantic token slices (<5ms)",
    "  node tone.mjs tokens [core|typography|elevation|motion]                      # L1 token cards (<=2/turn, 8 KB)",
    "  node tone.mjs css --slice <00-layers|...|07-a11y-print> [--max-bytes 24576] [--offline] [--json]",
    "  node tone.mjs css --list [--json]                                            # List all 10 modular CSS slices",
    "  node tone.mjs guide <align|genui|review-dispatch|multi-agent|workdir|critic|ux-walkthrough> [--role reviewer|ux] [--offline]",
    "  node tone.mjs api <slug-or-export...> [--max-bytes 10240] [--raw] [--json]   # L2 slim APIs (<=4/turn, 10 KB)",
    "  node tone.mjs recipe [name] [--offline] [--raw] [--json]                     # L2 golden screen (1/turn, 8 offline)",
    "",
    "AI-to-AI Collaboration & Sanitized Handoff:",
    '  node tone.mjs handoff --to reviewer [--review-pack <dir>] [--receipt <path>] [--task "..."] [--anchor "..."] [--constraints "..."] [--mode scored|unscored] [--round 1|2] [--write] [--json]',
    '  node tone.mjs handoff --to ux [--url <url>] [--viewport 1440x900|mobile] [--fixtures "..."] [--bounds "..."] [--round 1|2] [--write] [--json]',
    '  node tone.mjs handoff --to worker --task "..." --own <glob...> [--forbid <glob...>] [--anchor "..."] [--verify "<cmd>"] [--write] [--json]',
    "  node tone.mjs handoff --validate-verdict <file|-> [--role reviewer|ux] [--mode scored|unscored] [--round 1|2] [--packet-hash <hash>] [--strict] [--json]",
    "",
    "Anti-Laziness Alignment, Visual Verification & Comparator:",
    "  node tone.mjs scan [dir] [--write-plan] [--out <file>] [--json]",
    "  node tone.mjs fix [dir] [--write] [--json]",
    "  node tone.mjs audit <file-or-dir...> [--fix] [--write] [--align] [--receipt] [--out <file>] [--full] [--json]",
    `  node tone.mjs init [dir] [--target|--agent|--hosts ${TONE_INIT_HOST_TARGETS.join("|")}] [--pm pnpm|npm|bun|yarn] [--script] [--gate] [--git-hook] [--dry-run] [--json]`,
    "  node tone.mjs verify <url|html|dir> [--out .tone/verify] [--modes light,dark] [--size desktop,desktop:full,mobile] [--review-pack] [--sheet] [--compare <ref.png>] [--steps '<name>: ...'] [--motion] [--motion-audit] [--motion-action '<op:sel>'] [--motion-timeline '<ms[@sel]>'] [--motion-scroll-film '<sel>'] [--motion-slow 10] [--engine auto|cdp|playwright] [--json]",
    "  node tone.mjs compare <html|png|verify-dir|manifest.json...> [--baseline <file>] [--themes obsidian,terracotta,...] [--mode light|dark|both] [--out .tone/compare/compare.html] [--force] [--json]",
    "",
    "Registry, Token Export, Physics & Sync:",
    "  node tone.mjs sync [--quiet] [--self-update] [--json]",
    "  node tone.mjs check-update [--update] [--force] [--json]",
    "  node tone.mjs search [query] [--layer L0|L1|L2|L3|L4] [--limit 10] [--json]",
    "  node tone.mjs doc <slug> --internals [--section meta|props|source] [--raw]   # L3 Path E only (<=16 KB)",
    "  node tone.mjs add <name...> [--accent terracotta] [--canvas neutral] [--pm pnpm|npm|bun|yarn]",
    "  node tone.mjs tokens export <css|tone-css|tailwind-v4|shadcn|dtcg|figma|swiftui|compose|miniprogram|flutter|react-native|arkui|vitepress|starlight|fumadocs> [--out <file> | --stdout-force]",
    "  node tone.mjs theme [--accent obsidian|#d95d39] [--canvas sand|neutral|slate|paper] [--font misans|harmony|oppo|system] [--size 12..20] [--density compact|default|spacious] [--weight light|normal|bold] [--radius none|sm|md|lg|full] [--out <file>] [--json]",
    "  node tone.mjs spring [snappy|tactile|fluid|gentle|pressRelease|all|<k,d[,m]>|r:<sec>,b:<bounce>] [--json]",
    "  node tone.mjs status [--check] [--json]",
    "",
  ];
}

function printHelp(): void {
  process.stdout.write(buildHelpLines().join("\n"));
}

function printCommandHelp(command: string): void {
  if (command === "init") {
    process.stdout.write(
      [
        `Usage for "init" (Tone UI ${TONE_UI_DISPLAY_VERSION} · Guardrail & Gate Mode):`,
        `  node tone.mjs init [dir] [--target|--agent|--hosts ${TONE_INIT_HOST_TARGETS.join("|")}] [--pm pnpm|npm|bun|yarn] [--script] [--gate] [--git-hook] [--dry-run] [--json]`,
        "",
        "Unified Dual-CLI Init Mental Model:",
        "  1. Guardrail & Gate Mode (this command, 100% offline):",
        "     Locks Tone UI rules (<!-- tone-ui:start --> ... <!-- tone-ui:end -->) into host rule files",
        "     (AGENTS.md, .cursor/rules/tone-ui.mdc, .claude/rules/tone-ui.md, .windsurf/rules/tone-ui.md),",
        "     optionally wires package.json lint:tone/prebuild (--script / --gate) and .git/hooks/pre-commit (--git-hook).",
        "     Aliases: --target, --agent, and --hosts accept the exact same host target list.",
        "  2. Pack + Agent Mode (sibling @tonenote/cli):",
        "     npx @tonenote/cli init <slug> [--agent|--target|--hosts auto] [--gate] [--cjk]",
        "     Downloads full .tonenote/<slug>/ pack assets + wires agent rules.",
        "  3. Global Skill Mode (sibling @tonenote/cli):",
        "     npx @tonenote/cli init --skill   (alias for: npx @tonenote/cli skill install --global)",
        "",
        "Run `node tone.mjs --help` for all commands.",
        "",
      ].join("\n")
    );
    return;
  }
  const prefix = `  node tone.mjs ${command}`;
  const matches = buildHelpLines().filter(
    (line) => line.startsWith(`${prefix} `) || line === prefix
  );
  if (matches.length === 0) {
    printHelp();
    return;
  }
  process.stdout.write(
    [
      `Usage for "${command}" (Tone UI ${TONE_UI_DISPLAY_VERSION}):`,
      ...matches,
      "",
      "Run `node tone.mjs --help` for all commands.",
      "",
    ].join("\n")
  );
}

const KNOWN_COMMANDS = [
  "plan",
  "scaffold",
  "start",
  "lite",
  "principles",
  "index",
  "stack",
  "rule",
  "api",
  "recipe",
  "guide",
  "handoff",
  "scan",
  "fix",
  "verify",
  "compare",
  "sync",
  "check-update",
  "search",
  "doc",
  "add",
  "tokens",
  "css",
  "theme",
  "spring",
  "audit",
  "init",
  "status",
  "help",
] as const;

async function main(): Promise<number> {
  const [command, ...rest] = process.argv.slice(2);
  if (!command || command === "-h" || command === "--help" || command === "help") {
    printHelp();
    return 0;
  }
  const { positional, flags } = parseFlags(rest, command);
  if (flags.help) {
    printCommandHelp(command);
    return 0;
  }
  if (command === "plan") return await cmdPlan(positional, flags);
  if (command === "scaffold") return await cmdScaffold(positional, flags);
  if (command === "start") return await cmdStart(flags);
  if (command === "lite") return await cmdLite(flags);
  if (command === "principles") return await cmdPrinciples(positional, flags);
  if (command === "index") return await cmdIndex(positional, flags);
  if (command === "stack") return await cmdStack(positional, flags);
  if (command === "rule") return await cmdRule(positional, flags);
  if (command === "api") return await cmdApi(positional, flags);
  if (command === "recipe") return await cmdRecipe(positional, flags);
  if (command === "guide") return await cmdGuide(positional, flags);
  if (command === "handoff") return await cmdHandoff(positional, flags);
  if (command === "scan") return await cmdScan(positional, flags);
  if (command === "fix") return await cmdFix(positional, flags);
  if (command === "verify") return await cmdVerify(positional, flags);
  if (command === "compare") return await cmdCompare(positional, flags);
  if (command === "sync") return await cmdSync(flags);
  if (command === "check-update") return await cmdCheckUpdate(flags);
  if (command === "search") return await cmdSearch(positional, flags);
  if (command === "doc") return await cmdDoc(positional, flags);
  if (command === "add") return await cmdAdd(positional, flags);
  if (command === "tokens") return await cmdTokens(positional, flags);
  if (command === "css") return await cmdCss(positional, flags);
  if (command === "theme") return await cmdTheme(flags);
  if (command === "spring") {
    const res = runSpringCommand(positional, flags.json);
    process.stdout.write(res.output);
    return res.exitCode;
  }
  if (command === "audit") return await cmdAudit(positional, flags);
  if (command === "init") return await cmdInit(positional, flags);
  if (command === "status") return await cmdStatus(flags);
  const suggestion = findClosestChoice(command, KNOWN_COMMANDS);
  const hint = suggestion ? ` Did you mean "${suggestion}"?` : "";
  throw new Error(`Unknown command "${command}".${hint} Run with --help for usage.`);
}

if (isDirectExecution(import.meta.url)) {
  main()
    .then((code) => {
      process.exitCode = code;
    })
    .catch((error) => {
      const message = error instanceof Error ? error.message : String(error);
      if (process.argv.includes("--json")) {
        process.stdout.write(
          `${JSON.stringify(
            {
              ok: false,
              code: "CLI_ERROR",
              error: message,
              nextCommand: `node ${SCRIPT_PATH} --help`,
            },
            null,
            2
          )}\n`
        );
      } else {
        process.stderr.write(`[tone-ui] Error: ${message}\n`);
      }
      process.exitCode = 1;
    });
}
