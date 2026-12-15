/* ==========================================================================
 * Tone UI Skill CLI — Safe Workspace, Atomic File IO & Path Utilities
 *
 * Cross-platform file primitives absorbed from battle-tested CLI engineering:
 *   - Windows-safe atomicWriteFile (random temp + EPERM/EACCES/EBUSY retry + cleanup)
 *   - Exclusive no-clobber writeUniqueFile (wx open + numeric suffix fallback)
 *   - .tone/.gitignore zero-leak guard (never touches root .gitignore, rejects symlinks)
 *   - Symlink-safe direct-execution check & safe filename/shell quoting helpers
 * ========================================================================== */

import { randomUUID } from "node:crypto";
import { existsSync, realpathSync } from "node:fs";
import {
  access,
  chmod,
  lstat,
  mkdir,
  open,
  readFile,
  rename,
  rm,
  writeFile,
} from "node:fs/promises";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const TONE_WORKDIR_GITIGNORE_CONTENT = "*\n!.gitignore\n";

const WINDOWS_RETRYABLE_CODES = new Set(["EPERM", "EACCES", "EBUSY"]);
const WINDOWS_RESERVED_STEM_RE = /^(?:con|prn|aux|nul|com[1-9]|lpt[1-9])(?:\..*)?$/i;

function getErrCode(error: unknown): string | undefined {
  if (error && typeof error === "object" && "code" in error) {
    const code = (error as { code?: unknown }).code;
    return typeof code === "string" ? code : undefined;
  }
  return undefined;
}

export function resolveCacheDir(
  env: NodeJS.ProcessEnv = process.env,
  platform: NodeJS.Platform = process.platform,
  homeDir: string = os.homedir()
): string {
  const explicit = env.TONE_UI_CACHE_DIR?.trim();
  if (explicit) {
    return path.resolve(explicit);
  }
  if (platform === "win32") {
    const localAppData = env.LOCALAPPDATA?.trim() || path.win32.join(homeDir, "AppData", "Local");
    return path.win32.join(localAppData, "tone-ui");
  }
  const xdgCache = env.XDG_CACHE_HOME?.trim() || path.join(homeDir, ".cache");
  return path.join(xdgCache, "tone-ui");
}

export async function pathExists(targetPath: string): Promise<boolean> {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

export async function readTextIfExists(filePath: string): Promise<string | null> {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}

async function renameWithRetry(src: string, dest: string, timeoutMs = 5_000): Promise<void> {
  const deadline = Date.now() + timeoutMs;
  while (true) {
    try {
      await rename(src, dest);
      return;
    } catch (error) {
      const code = getErrCode(error);
      if (!code || !WINDOWS_RETRYABLE_CODES.has(code) || Date.now() >= deadline) {
        throw error;
      }
      await new Promise((resolve) => setTimeout(resolve, 60));
    }
  }
}

export async function atomicWriteFile(
  filePath: string,
  content: string | Uint8Array,
  options?: { mode?: number }
): Promise<void> {
  const dir = path.dirname(filePath);
  await mkdir(dir, { recursive: true });
  const tmpPath = path.join(
    dir,
    `.${path.basename(filePath)}.tmp-${process.pid}-${randomUUID().slice(0, 8)}`
  );
  try {
    const handle = await open(tmpPath, "wx", options?.mode ?? 0o644);
    try {
      if (typeof content === "string") {
        await handle.writeFile(content, "utf8");
      } else {
        await handle.writeFile(content);
      }
      await handle.sync().catch(() => {});
    } finally {
      await handle.close().catch(() => {});
    }
    if (options?.mode !== undefined) {
      await chmod(tmpPath, options.mode).catch(() => {});
    }
    await renameWithRetry(tmpPath, filePath);
  } catch (error) {
    await rm(tmpPath, { force: true }).catch(() => {});
    throw error;
  }
}

export async function writeUniqueFile(
  targetPath: string,
  content: string | Uint8Array,
  options?: { force?: boolean; explicit?: boolean; mode?: number }
): Promise<string> {
  const resolved = path.resolve(targetPath);
  await mkdir(path.dirname(resolved), { recursive: true });
  if (options?.force) {
    await atomicWriteFile(resolved, content, { mode: options.mode });
    return resolved;
  }
  const ext = path.extname(resolved);
  const stem = ext ? resolved.slice(0, -ext.length) : resolved;
  for (let suffix = 0; suffix < 10_000; suffix++) {
    const candidate = suffix === 0 ? resolved : `${stem}-${suffix + 1}${ext}`;
    let handle: Awaited<ReturnType<typeof open>>;
    try {
      handle = await open(candidate, "wx", options?.mode ?? 0o644);
    } catch (error) {
      if (getErrCode(error) === "EEXIST") {
        if (options?.explicit) {
          throw new Error(
            `Output file already exists: ${candidate}. Pass --force to overwrite or choose another --out path.`,
            { cause: error }
          );
        }
        continue;
      }
      throw error;
    }
    try {
      if (typeof content === "string") {
        await handle.writeFile(content, "utf8");
      } else {
        await handle.writeFile(content);
      }
      await handle.sync().catch(() => {});
      await handle.close();
      return candidate;
    } catch (error) {
      await handle.close().catch(() => {});
      await rm(candidate, { force: true }).catch(() => {});
      throw error;
    }
  }
  throw new Error(
    `Too many filename collisions near ${resolved}; specify an empty --out directory.`
  );
}

export interface EnsureToneWorkdirResult {
  workdir: string;
  gitignorePath: string;
  gitignoreStatus: "created" | "kept" | "custom";
  warning?: string;
}

/**
 * Ensures `<baseDir>/.tone` is a real directory (never a symlink or regular file)
 * and maintains `<baseDir>/.tone/.gitignore` with `*\n!.gitignore\n` without ever
 * touching the host project's root `.gitignore`.
 */
export async function ensureToneWorkdir(baseDir: string): Promise<EnsureToneWorkdirResult> {
  const resolvedBase = path.resolve(baseDir);
  const workdir = path.join(resolvedBase, ".tone");
  try {
    const info = await lstat(workdir);
    if (info.isSymbolicLink()) {
      throw new Error(
        `Refusing to write into symlinked .tone path: ${workdir}. Resolve the conflict manually or specify another --out path.`
      );
    }
    if (!info.isDirectory()) {
      throw new Error(
        `Refusing to overwrite non-directory .tone path: ${workdir}. Remove or rename it, or specify another --out path.`
      );
    }
  } catch (error) {
    if (getErrCode(error) !== "ENOENT") {
      throw error;
    }
    await mkdir(workdir, { recursive: true });
  }

  const gitignorePath = path.join(workdir, ".gitignore");
  try {
    const info = await lstat(gitignorePath);
    if (info.isSymbolicLink() || info.isDirectory()) {
      throw new Error(
        `Refusing to use invalid .tone/.gitignore (symlink or directory): ${gitignorePath}`
      );
    }
    const existing = await readFile(gitignorePath, "utf8");
    const normalized = existing.replace(/\r\n/g, "\n").trim();
    if (normalized === TONE_WORKDIR_GITIGNORE_CONTENT.trim()) {
      return { workdir, gitignorePath, gitignoreStatus: "kept" };
    }
    return {
      workdir,
      gitignorePath,
      gitignoreStatus: "custom",
      warning: `Kept custom ${gitignorePath}; process artifacts inside .tone/ may appear in git status.`,
    };
  } catch (error) {
    if (getErrCode(error) !== "ENOENT") {
      throw error;
    }
    try {
      await writeFile(gitignorePath, TONE_WORKDIR_GITIGNORE_CONTENT, {
        encoding: "utf8",
        flag: "wx",
      });
      return { workdir, gitignorePath, gitignoreStatus: "created" };
    } catch (writeErr) {
      if (getErrCode(writeErr) === "EEXIST") {
        return { workdir, gitignorePath, gitignoreStatus: "kept" };
      }
      throw writeErr;
    }
  }
}

/**
 * Only initializes `.tone/.gitignore` when `targetPath` actually sits inside a `.tone`
 * directory. Never pre-creates `.tone/` when the user points `--out` elsewhere.
 */
export async function ensureToneWorkdirForPath(
  targetPath: string
): Promise<EnsureToneWorkdirResult | null> {
  const resolved = path.resolve(targetPath);
  const parsed = path.parse(resolved);
  const segments = resolved.slice(parsed.root.length).split(path.sep).filter(Boolean);
  const toneIndex = segments.lastIndexOf(".tone");
  if (toneIndex < 0) {
    return null;
  }
  const baseDir = path.join(parsed.root, ...segments.slice(0, toneIndex));
  return await ensureToneWorkdir(baseDir);
}

function replaceFilenameControlChars(input: string): string {
  let out = "";
  for (let i = 0; i < input.length; i++) {
    const code = input.charCodeAt(i);
    if (code <= 0x1f || code === 0x7f) {
      out += "-";
    } else {
      out += input[i]!;
    }
  }
  return out;
}

export function safeFileStem(value: string, fallback = "item", maxBytes = 120): string {
  let stem = replaceFilenameControlChars(value)
    .trim()
    .replace(/[<>:"/\\|?*]/g, "-")
    .replace(/\s+/g, "-")
    .replace(/^[. ]+|[. ]+$/g, "")
    .replace(/-{2,}/g, "-");

  let bytes = 0;
  const kept: string[] = [];
  for (const ch of Array.from(stem)) {
    const size = Buffer.byteLength(ch, "utf8");
    if (bytes + size > maxBytes) break;
    bytes += size;
    kept.push(ch);
  }
  stem = kept.join("").replace(/[. ]+$/g, "");
  if (!stem) stem = fallback;
  if (WINDOWS_RESERVED_STEM_RE.test(stem)) {
    stem = `_${stem}`;
  }
  return stem;
}

export function realpathOrResolve(filePath: string): string {
  try {
    return realpathSync(filePath);
  } catch {
    return path.resolve(filePath);
  }
}

export function isDirectExecution(
  metaUrl: string,
  argv1: string | undefined = process.argv[1]
): boolean {
  if (!argv1) return false;
  return realpathOrResolve(argv1) === realpathOrResolve(fileURLToPath(metaUrl));
}

export function shellQuote(value: string, platform: NodeJS.Platform = process.platform): string {
  if (platform === "win32") {
    return `'${value.replaceAll("'", "''")}'`;
  }
  return `'${value.replaceAll("'", "'\\''")}'`;
}

export function levenshteinDistance(a: string, b: string): number {
  let row = Array.from({ length: b.length + 1 }, (_, i) => i);
  for (let i = 0; i < a.length; i++) {
    const next = [i + 1];
    for (let j = 0; j < b.length; j++) {
      next.push(Math.min(next[j]! + 1, row[j + 1]! + 1, row[j]! + (a[i] === b[j] ? 0 : 1)));
    }
    row = next;
  }
  return row[b.length]!;
}

export function findClosestChoice(word: string, choices: readonly string[]): string | undefined {
  if (choices.length === 0) return undefined;
  return [...choices].sort(
    (a, b) => levenshteinDistance(word, a) - levenshteinDistance(word, b)
  )[0];
}

export function fileExistsSyncSafe(targetPath: string): boolean {
  try {
    return existsSync(targetPath);
  } catch {
    return false;
  }
}
