/* ==========================================================================
 * Shared Filesystem & CLI Entrypoint Helpers for `scripts/`
 *
 * Centralizes deterministic write-if-changed, symlink-safe direct-execution
 * detection, containment guards, and stale generated-artifact pruning so
 * build/validation scripts never duplicate subtle FS logic.
 * ========================================================================== */

import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

/**
 * Writes UTF-8 text only when the target file does not exist or its contents differ.
 * Returns `true` when the file was created or updated.
 */
export function writeTextIfChanged(filePath: string, content: string): boolean {
  if (existsSync(filePath) && readFileSync(filePath, "utf-8") === content) {
    return false;
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, content, "utf-8");
  return true;
}

/**
 * Writes raw bytes only when the target file does not exist or its bytes differ.
 * Returns `true` when the file was created or updated.
 */
export function writeBufferIfChanged(filePath: string, content: Buffer): boolean {
  if (existsSync(filePath)) {
    const existing = readFileSync(filePath);
    if (existing.equals(content)) {
      return false;
    }
  }
  mkdirSync(dirname(filePath), { recursive: true });
  writeFileSync(filePath, content);
  return true;
}

function safeRealpath(filePath: string): string {
  const abs = resolve(filePath);
  try {
    return realpathSync(abs);
  } catch {
    return abs;
  }
}

/**
 * Returns true when `metaUrl` is the directly invoked CLI script.
 * Safe against spaces, percent-encoding, and symlinks (unlike naive `file://${process.argv[1]}`).
 */
export function isDirectExecution(metaUrl: string, argv1 = process.argv[1]): boolean {
  if (!argv1) return false;
  try {
    return safeRealpath(fileURLToPath(metaUrl)) === safeRealpath(argv1);
  } catch {
    return false;
  }
}

function resolveRealpathWithMissingTail(filePath: string): string {
  const abs = resolve(filePath);
  const tail: string[] = [];
  let current = abs;
  while (!existsSync(current)) {
    const parent = dirname(current);
    if (parent === current) return abs;
    tail.unshift(basename(current));
    current = parent;
  }
  try {
    return tail.length > 0 ? join(realpathSync(current), ...tail) : realpathSync(current);
  } catch {
    return abs;
  }
}

/**
 * Resolves `candidatePath` against `rootDir` and throws if it escapes `rootDir`
 * (including via symlink traversal).
 */
export function assertPathInsideDir(
  rootDir: string,
  candidatePath: string,
  label = "path"
): string {
  const absRoot = resolve(rootDir);
  const absCandidate = resolve(absRoot, candidatePath);
  const lexicalRel = relative(absRoot, absCandidate);
  if (lexicalRel === ".." || lexicalRel.startsWith(`..${sep}`) || isAbsolute(lexicalRel)) {
    throw new Error(`Unsafe ${label} "${candidatePath}": escapes "${absRoot}"`);
  }
  const realRoot = resolveRealpathWithMissingTail(absRoot);
  const realCandidate = resolveRealpathWithMissingTail(absCandidate);
  const realRel = relative(realRoot, realCandidate);
  if (realRel === ".." || realRel.startsWith(`..${sep}`) || isAbsolute(realRel)) {
    throw new Error(`Unsafe ${label} "${candidatePath}": escapes "${absRoot}"`);
  }
  return absCandidate;
}

/**
 * Removes stale regular files in `dir` that match `predicate` and are not in `keepNames`.
 * Returns the sorted list of removed filenames.
 */
export function pruneStaleFiles(
  dir: string,
  keepNames: ReadonlySet<string>,
  predicate: (name: string) => boolean = () => true
): string[] {
  if (!existsSync(dir)) return [];
  const removed: string[] = [];
  for (const entry of readdirSync(dir, { withFileTypes: true })) {
    if (!entry.isFile()) continue;
    if (!predicate(entry.name)) continue;
    if (keepNames.has(entry.name)) continue;
    rmSync(join(dir, entry.name), { force: true });
    removed.push(entry.name);
  }
  return removed.sort((a, b) => a.localeCompare(b));
}
