/* ==========================================================================
 * Tone UI Skill CLI — Non-Blocking Secure Update Check (`check-update`)
 *
 * Security & ergonomics design:
 *   - 2s fast timeout, 10m check throttle, 1h failure backoff, 24h per-install dedupe
 *   - Silent no-op inside `.git` development checkouts or `TONE_NO_UPDATE_CHECK=1`
 *   - Never caches or prints untrusted remote free text (anti prompt-injection)
 *   - Default mode is read-only; `--update` verifies SHA-256 + `node --check` under
 *     an allowlisted child env before atomically replacing SKILL.md & tone.mjs
 * ========================================================================== */

import { execFileSync } from "node:child_process";
import { createHash, randomUUID } from "node:crypto";
import { chmod, mkdir, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  atomicWriteFile,
  pathExists,
  readTextIfExists,
  realpathOrResolve,
  resolveCacheDir,
  shellQuote,
} from "./workspace.ts";

export const UPDATE_CHECK_TIMEOUT_MS = 2_000;
export const UPDATE_DOWNLOAD_TIMEOUT_MS = 15_000;
export const UPDATE_CHECK_INTERVAL_MS = 10 * 60_000;
export const UPDATE_FAILURE_BACKOFF_MS = 60 * 60_000;
export const UPDATE_NOTIFY_COOLDOWN_MS = 24 * 60 * 60_000;

export const UPDATE_ENV_ALLOWLIST: ReadonlySet<string> = new Set([
  "PATH",
  "HOME",
  "USERPROFILE",
  "APPDATA",
  "LOCALAPPDATA",
  "XDG_CACHE_HOME",
  "XDG_STATE_HOME",
  "SYSTEMROOT",
  "WINDIR",
  "TMPDIR",
  "TMP",
  "TEMP",
  "LANG",
  "LC_ALL",
  "LC_MESSAGES",
  "TONE_UI_ORIGIN",
  "TONE_UI_CACHE_DIR",
]);

const VERSION_RE = /^\d+\.\d+\.\d+(?:-[a-zA-Z0-9.-]+)?$/;
const CONTENT_HASH_RE = /^[a-f0-9]{8,64}$/i;
const SHA256_HEX_RE = /^[a-f0-9]{64}$/i;
const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);

export interface UpdateMetaCache {
  schemaVersion: 1;
  checkedAt?: number;
  fetchFailedAt?: number;
  remoteVersion?: string;
  remoteHash?: string;
  checksums?: Record<string, string>;
}

export interface InstallationUpdateState {
  schemaVersion: 1;
  notifiedHash?: string;
  notifiedAt?: number;
  notifiedLang?: "zh" | "en";
  contextFingerprint?: string;
  failedAt?: number;
  failedReason?: string;
}

export interface CheckUpdateOptions {
  origin: string;
  explicitOrigin?: boolean;
  currentVersion: string;
  currentHash: string;
  skillDir: string;
  scriptPath: string;
  cacheDir?: string;
  update?: boolean;
  force?: boolean;
  json?: boolean;
  env?: NodeJS.ProcessEnv;
  platform?: NodeJS.Platform;
  now?: () => number;
  fetchImpl?: typeof fetch;
}

export interface CheckUpdateResult {
  status:
    | "skipped-disabled"
    | "skipped-dev"
    | "skipped-backoff"
    | "up-to-date"
    | "update-available"
    | "notified-cooldown"
    | "updated"
    | "network-error"
    | "error";
  exitCode: number;
  message?: string;
  currentVersion: string;
  currentHash: string;
  remoteVersion?: string;
  remoteHash?: string;
  command?: string;
  errorCode?: string;
  updatedFiles?: string[];
}

export function sha256Hex(content: string | Uint8Array): string {
  return createHash("sha256").update(content).digest("hex");
}

export function buildSafeEnv(env: NodeJS.ProcessEnv = process.env): NodeJS.ProcessEnv {
  const safe: NodeJS.ProcessEnv = {};
  for (const [key, value] of Object.entries(env)) {
    if (value !== undefined && UPDATE_ENV_ALLOWLIST.has(key.toUpperCase())) {
      safe[key] = value;
    }
  }
  return safe;
}

export function isChineseLocale(env: NodeJS.ProcessEnv = process.env): boolean {
  const raw = `${env.LC_ALL || ""} ${env.LC_MESSAGES || ""} ${env.LANG || ""}`.toLowerCase();
  return /\bzh\b|zh[_-]/.test(raw);
}

export async function isDevCheckout(skillDir: string): Promise<boolean> {
  if (await pathExists(path.join(skillDir, ".git"))) {
    return true;
  }
  // Direct execution from repo-root `skills/tone-ui` or `apps/web/public/.well-known/skills/tone-ui`
  for (const relUp of ["../..", "../../../../.."]) {
    const repoRootGuess = path.resolve(skillDir, relUp);
    if (
      (await pathExists(path.join(repoRootGuess, ".git"))) &&
      (await pathExists(path.join(repoRootGuess, "scripts/skill-cli/entry.ts")))
    ) {
      return true;
    }
  }
  return false;
}

function parseSemverParts(v: string): number[] {
  return v
    .split("-")[0]!
    .split(".")
    .map((n) => Number.parseInt(n, 10) || 0);
}

function compareSemver(a: string, b: string): number {
  const pa = parseSemverParts(a);
  const pb = parseSemverParts(b);
  for (let i = 0; i < 3; i++) {
    const diff = (pa[i] ?? 0) - (pb[i] ?? 0);
    if (diff !== 0) return diff;
  }
  return 0;
}

function installationStatePath(cacheDir: string, skillDir: string): string {
  const normalized = realpathOrResolve(skillDir);
  const id = sha256Hex(normalized).slice(0, 16);
  return path.join(cacheDir, "installations", `tone-ui-${id}.json`);
}

async function readJsonSafe<T>(filePath: string): Promise<T | null> {
  const raw = await readTextIfExists(filePath);
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as unknown;
    if (parsed && typeof parsed === "object" && !Array.isArray(parsed)) {
      return parsed as T;
    }
  } catch {
    // Ignore corrupt cache files
  }
  return null;
}

function parseValidatedRemoteIndex(raw: unknown): {
  version: string;
  contentHash: string;
  checksums?: Record<string, string>;
} | null {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) return null;
  const obj = raw as {
    version?: unknown;
    contentHash?: unknown;
    skills?: unknown;
  };
  let version = typeof obj.version === "string" ? obj.version.trim() : "";
  let contentHash = typeof obj.contentHash === "string" ? obj.contentHash.trim() : "";
  let checksumsRaw: unknown;

  if (Array.isArray(obj.skills)) {
    const toneSkill = obj.skills.find((s): s is Record<string, unknown> =>
      Boolean(s && typeof s === "object" && (s as { name?: unknown }).name === "tone-ui")
    );
    if (toneSkill) {
      if (typeof toneSkill.version === "string" && toneSkill.version.trim()) {
        version = toneSkill.version.trim();
      }
      if (typeof toneSkill.contentHash === "string" && toneSkill.contentHash.trim()) {
        contentHash = toneSkill.contentHash.trim();
      }
      checksumsRaw = toneSkill.checksums;
    }
  }

  if (!VERSION_RE.test(version) || !CONTENT_HASH_RE.test(contentHash)) {
    return null;
  }

  let checksums: Record<string, string> | undefined;
  if (checksumsRaw && typeof checksumsRaw === "object" && !Array.isArray(checksumsRaw)) {
    const validated: Record<string, string> = {};
    for (const [k, v] of Object.entries(checksumsRaw as Record<string, unknown>)) {
      if (
        (k === "SKILL.md" || k === "scripts/tone.mjs") &&
        typeof v === "string" &&
        SHA256_HEX_RE.test(v.trim())
      ) {
        validated[k] = v.trim().toLowerCase();
      }
    }
    if (Object.keys(validated).length > 0) {
      checksums = validated;
    }
  }

  return { version, contentHash, ...(checksums ? { checksums } : {}) };
}

export function isAllowedUpdateOrigin(origin: string, explicitOrigin: boolean): boolean {
  let parsed: URL;
  try {
    parsed = new URL(origin);
  } catch {
    return false;
  }
  if (parsed.protocol === "https:") return true;
  if (
    parsed.protocol === "http:" &&
    explicitOrigin &&
    LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase())
  ) {
    return true;
  }
  return false;
}

export function buildUpdateCommand(
  scriptPath: string,
  platform: NodeJS.Platform = process.platform
): string {
  const abs = path.resolve(scriptPath);
  return `node ${shellQuote(abs, platform)} check-update --update`;
}

export async function runCheckUpdate(opts: CheckUpdateOptions): Promise<CheckUpdateResult> {
  const env = opts.env ?? process.env;
  const platform = opts.platform ?? process.platform;
  const now = opts.now ?? (() => Date.now());
  const fetchFn = opts.fetchImpl ?? fetch;
  const cacheDir = opts.cacheDir ?? resolveCacheDir(env, platform);
  const lang: "zh" | "en" = isChineseLocale(env) ? "zh" : "en";
  const wantUpdate = Boolean(opts.update);

  if (!wantUpdate) {
    if (env.TONE_NO_UPDATE_CHECK === "1") {
      return {
        status: "skipped-disabled",
        exitCode: 0,
        currentVersion: opts.currentVersion,
        currentHash: opts.currentHash,
      };
    }
    if (!opts.force && (await isDevCheckout(opts.skillDir))) {
      return {
        status: "skipped-dev",
        exitCode: 0,
        currentVersion: opts.currentVersion,
        currentHash: opts.currentHash,
      };
    }
  } else if (env.TONE_NO_AUTO_UPDATE === "1") {
    return {
      status: "error",
      exitCode: 1,
      errorCode: "auto_update_disabled",
      message: "Self-update is disabled via TONE_NO_AUTO_UPDATE=1.",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  const metaPath = path.join(cacheDir, "update-meta.json");
  const instPath = installationStatePath(cacheDir, opts.skillDir);
  const meta: UpdateMetaCache = (await readJsonSafe<UpdateMetaCache>(metaPath)) ?? {
    schemaVersion: 1,
  };
  const inst: InstallationUpdateState = (await readJsonSafe<InstallationUpdateState>(instPath)) ?? {
    schemaVersion: 1,
  };

  const ts = now();
  let remoteVersion = meta.remoteVersion;
  let remoteHash = meta.remoteHash;
  let checksums = meta.checksums;

  const inFailureBackoff =
    !wantUpdate &&
    !opts.force &&
    typeof meta.fetchFailedAt === "number" &&
    ts - meta.fetchFailedAt < UPDATE_FAILURE_BACKOFF_MS;
  if (inFailureBackoff) {
    return {
      status: "skipped-backoff",
      exitCode: 0,
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  const withinThrottle =
    !wantUpdate &&
    !opts.force &&
    typeof meta.checkedAt === "number" &&
    ts - meta.checkedAt < UPDATE_CHECK_INTERVAL_MS &&
    typeof remoteVersion === "string" &&
    typeof remoteHash === "string";

  if (!isAllowedUpdateOrigin(opts.origin, Boolean(opts.explicitOrigin))) {
    return {
      status: "error",
      exitCode: 1,
      errorCode: "insecure_origin",
      message: "Update check requires https:// (or explicit local loopback --origin).",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  if (!withinThrottle) {
    try {
      const res = await fetchFn(`${opts.origin}/.well-known/skills/index.json`, {
        headers: { "User-Agent": `tone-ui-skill/${opts.currentVersion}` },
        signal: AbortSignal.timeout(UPDATE_CHECK_TIMEOUT_MS),
      });
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}`);
      }
      const parsed = parseValidatedRemoteIndex(await res.json());
      if (!parsed) {
        throw new Error("invalid_index_schema");
      }
      remoteVersion = parsed.version;
      remoteHash = parsed.contentHash;
      checksums = parsed.checksums;

      // Whitelist-only cache persistence (never stores remote free text/description)
      const nextMeta: UpdateMetaCache = {
        schemaVersion: 1,
        checkedAt: ts,
        remoteVersion,
        remoteHash,
        ...(checksums ? { checksums } : {}),
      };
      await atomicWriteFile(metaPath, `${JSON.stringify(nextMeta, null, 2)}\n`);
    } catch {
      const nextMeta: UpdateMetaCache = {
        ...meta,
        schemaVersion: 1,
        fetchFailedAt: ts,
      };
      await atomicWriteFile(metaPath, `${JSON.stringify(nextMeta, null, 2)}\n`).catch(() => {});
      if (wantUpdate) {
        return {
          status: "network-error",
          exitCode: 1,
          errorCode: "index_fetch_failed",
          message:
            lang === "zh"
              ? "检查更新失败：无法获取远端版本清单，请检查网络后重试。"
              : "Update failed: could not fetch remote skills index. Check network and retry.",
          currentVersion: opts.currentVersion,
          currentHash: opts.currentHash,
        };
      }
      return {
        status: "network-error",
        exitCode: 0,
        currentVersion: opts.currentVersion,
        currentHash: opts.currentHash,
      };
    }
  }

  const hasNewHash = Boolean(
    remoteHash && opts.currentHash !== "dev" && remoteHash !== opts.currentHash
  );
  const hasNewVersion = Boolean(
    remoteVersion && compareSemver(remoteVersion, opts.currentVersion) > 0
  );
  const updateAvailable = hasNewHash || hasNewVersion;

  if (!updateAvailable) {
    return {
      status: "up-to-date",
      exitCode: 0,
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
      remoteVersion,
      remoteHash,
    };
  }

  const command = buildUpdateCommand(opts.scriptPath, platform);

  if (!wantUpdate) {
    const contextFingerprint = `${opts.origin}|${opts.currentVersion}|${opts.currentHash}`;
    const alreadyNotified =
      !opts.force &&
      inst.notifiedHash === remoteHash &&
      inst.notifiedLang === lang &&
      inst.contextFingerprint === contextFingerprint &&
      typeof inst.notifiedAt === "number" &&
      ts - inst.notifiedAt < UPDATE_NOTIFY_COOLDOWN_MS;
    if (alreadyNotified) {
      return {
        status: "notified-cooldown",
        exitCode: 0,
        currentVersion: opts.currentVersion,
        currentHash: opts.currentHash,
        remoteVersion,
        remoteHash,
        command,
      };
    }
    const nextInst: InstallationUpdateState = {
      ...inst,
      schemaVersion: 1,
      notifiedHash: remoteHash,
      notifiedAt: ts,
      notifiedLang: lang,
      contextFingerprint,
    };
    await atomicWriteFile(instPath, `${JSON.stringify(nextInst, null, 2)}\n`).catch(() => {});

    const message =
      lang === "zh"
        ? `Tone UI 有新版本 ${remoteVersion}（当前 ${opts.currentVersion}，hash ${remoteHash}）。在终端运行 ${command} 即可更新。`
        : `Tone UI ${remoteVersion} is available (current: ${opts.currentVersion}, hash ${remoteHash}). To update, run: ${command}`;

    return {
      status: "update-available",
      exitCode: 0,
      message,
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
      remoteVersion,
      remoteHash,
      command,
    };
  }

  // Explicit --update flow: verify origin scheme, SHA-256 checksums, and node --check syntax
  if (!isAllowedUpdateOrigin(opts.origin, Boolean(opts.explicitOrigin))) {
    return {
      status: "error",
      exitCode: 1,
      errorCode: "insecure_origin",
      message: "Self-update requires https:// (or explicit local loopback --origin).",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  const expectedSkillSha = checksums?.["SKILL.md"];
  const expectedScriptSha = checksums?.["scripts/tone.mjs"];
  if (!expectedSkillSha || !expectedScriptSha) {
    return {
      status: "error",
      exitCode: 1,
      errorCode: "missing_checksums",
      message:
        "Remote index.json is missing required SHA-256 checksums; refusing to overwrite local skill files.",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  let skillBytes: Buffer;
  let scriptBytes: Buffer;
  try {
    const [skillRes, scriptRes] = await Promise.all([
      fetchFn(`${opts.origin}/.well-known/skills/tone-ui/SKILL.md`, {
        headers: { "User-Agent": `tone-ui-skill/${opts.currentVersion}` },
        signal: AbortSignal.timeout(UPDATE_DOWNLOAD_TIMEOUT_MS),
      }),
      fetchFn(`${opts.origin}/.well-known/skills/tone-ui/scripts/tone.mjs`, {
        headers: { "User-Agent": `tone-ui-skill/${opts.currentVersion}` },
        signal: AbortSignal.timeout(UPDATE_DOWNLOAD_TIMEOUT_MS),
      }),
    ]);
    if (!skillRes.ok || !scriptRes.ok) {
      throw new Error(`HTTP ${skillRes.status}/${scriptRes.status}`);
    }
    skillBytes = Buffer.from(await skillRes.arrayBuffer());
    scriptBytes = Buffer.from(await scriptRes.arrayBuffer());
  } catch {
    return {
      status: "network-error",
      exitCode: 1,
      errorCode: "download_failed",
      message:
        lang === "zh"
          ? "下载更新文件失败，本地文件保持原样。"
          : "Failed to download update artifacts; local skill files were left untouched.",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  if (sha256Hex(skillBytes) !== expectedSkillSha || sha256Hex(scriptBytes) !== expectedScriptSha) {
    const nextInst: InstallationUpdateState = {
      ...inst,
      schemaVersion: 1,
      failedAt: ts,
      failedReason: "checksum_mismatch",
    };
    await atomicWriteFile(instPath, `${JSON.stringify(nextInst, null, 2)}\n`).catch(() => {});
    return {
      status: "error",
      exitCode: 1,
      errorCode: "checksum_mismatch",
      message: "SHA-256 checksum_mismatch for downloaded skill files; refused to write.",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  }

  // Stage tone.mjs next to target and verify syntax via `node --check` under allowlisted env
  const scriptDir = path.dirname(opts.scriptPath);
  await mkdir(scriptDir, { recursive: true });
  const stageScriptPath = path.join(
    scriptDir,
    `.tone-check-${process.pid}-${randomUUID().slice(0, 8)}.mjs`
  );
  try {
    await writeFile(stageScriptPath, scriptBytes);
    execFileSync(process.execPath, ["--check", stageScriptPath], {
      timeout: 5_000,
      stdio: "ignore",
      env: buildSafeEnv(env),
    });
  } catch {
    await rm(stageScriptPath, { force: true }).catch(() => {});
    return {
      status: "error",
      exitCode: 1,
      errorCode: "syntax_check_failed",
      message: "Downloaded tone.mjs failed `node --check`; refused to replace local script.",
      currentVersion: opts.currentVersion,
      currentHash: opts.currentHash,
    };
  } finally {
    await rm(stageScriptPath, { force: true }).catch(() => {});
  }

  const skillMdPath = path.join(opts.skillDir, "SKILL.md");
  await atomicWriteFile(skillMdPath, skillBytes, { mode: 0o644 });
  await atomicWriteFile(opts.scriptPath, scriptBytes, { mode: 0o755 });
  await chmod(opts.scriptPath, 0o755).catch(() => {});

  const clearedInst: InstallationUpdateState = {
    schemaVersion: 1,
    notifiedHash: remoteHash,
    notifiedAt: ts,
    notifiedLang: lang,
  };
  await atomicWriteFile(instPath, `${JSON.stringify(clearedInst, null, 2)}\n`).catch(() => {});

  const message =
    lang === "zh"
      ? `Tone UI 已更新至 ${remoteVersion}（hash ${remoteHash}）。请重新读取 SKILL.md 后继续。`
      : `Tone UI updated to ${remoteVersion} (hash ${remoteHash}). Re-read SKILL.md before continuing.`;

  return {
    status: "updated",
    exitCode: 0,
    message,
    currentVersion: opts.currentVersion,
    currentHash: opts.currentHash,
    remoteVersion,
    remoteHash,
    updatedFiles: ["SKILL.md", "scripts/tone.mjs"],
  };
}
