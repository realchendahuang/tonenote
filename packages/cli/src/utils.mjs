import { createHash, randomBytes } from "node:crypto";
import { access, mkdir, readFile, rename, rm, writeFile } from "node:fs/promises";
import path from "node:path";
import process from "node:process";
import {
  DEFAULT_FETCH_TIMEOUT_MS,
  DEFAULT_ORIGIN,
  MAX_HTTP_RESPONSE_BYTES,
  VALID_CLUSTERS,
  VALID_FORMATS,
} from "./constants.mjs";

/**
 * @typedef {import("./cli.d.mts").PullFormat} PullFormat
 * @typedef {import("./cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("./constants.mjs").ScenesSpec} ScenesSpec
 * @typedef {import("./constants.mjs").ManifestScene} ManifestScene
 */

/**
 * @param {string} hostname
 * @returns {boolean}
 */
export function isLoopbackHostname(hostname) {
  const lower = hostname.toLowerCase();
  return lower === "localhost" || lower === "127.0.0.1" || lower === "::1" || lower === "[::1]";
}

/**
 * @param {string} rawOrigin
 * @param {{ allowInsecureHttp?: boolean }} [opts]
 * @returns {string}
 */
export function normalizeOrigin(rawOrigin, opts = {}) {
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
 * Estimates terminal display column width (CJK / fullwidth codepoints count as 2).
 * @param {string} value
 * @returns {number}
 */
export function displayWidth(value) {
  let width = 0;
  for (const ch of value) {
    const code = ch.codePointAt(0) ?? 0;
    if (
      (code >= 0x1100 && code <= 0x115f) ||
      (code >= 0x2e80 && code <= 0x303e) ||
      (code >= 0x3041 && code <= 0x33ff) ||
      (code >= 0x3400 && code <= 0x4dbf) ||
      (code >= 0x4e00 && code <= 0xa4cf) ||
      (code >= 0xac00 && code <= 0xd7a3) ||
      (code >= 0xf900 && code <= 0xfaff) ||
      (code >= 0xfe10 && code <= 0xfe6f) ||
      (code >= 0xff00 && code <= 0xff60) ||
      (code >= 0xffe0 && code <= 0xffe6) ||
      (code >= 0x20000 && code <= 0x2fffd) ||
      (code >= 0x30000 && code <= 0x3fffd)
    ) {
      width += 2;
    } else {
      width += 1;
    }
  }
  return width;
}

/**
 * Right-pads a string with spaces using CJK-aware display column width.
 * @param {string} value
 * @param {number} targetWidth
 * @returns {string}
 */
export function padEndDisplay(value, targetWidth) {
  const pad = targetWidth - displayWidth(value);
  return pad > 0 ? `${value}${" ".repeat(pad)}` : value;
}

/**
 * Resolves a lockfile-recorded origin safely, refusing untrusted third-party
 * origins from cloned repositories unless explicitly authorized via `--origin`
 * or `--trust-lock-origin`.
 * @param {string | undefined} lockOrigin
 * @param {ParsedCliOptions} options
 * @returns {string}
 */
export function resolveTrustedLockOrigin(lockOrigin, options) {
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
export function validateSlug(slug) {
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
export function validateCluster(cluster) {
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
export function validateFormat(format) {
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
export function formatBytes(bytes) {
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
export function truncateText(text, maxLen) {
  if (!text) return "";
  if (text.length <= maxLen) return text;
  return `${text.slice(0, Math.max(0, maxLen - 1)).trimEnd()}…`;
}

/**
 * @param {string} filePath
 * @returns {string}
 */
export function toPosixDisplayPath(filePath) {
  return filePath.replace(/\\/g, "/");
}

/**
 * @param {unknown} relPath
 * @returns {string}
 */
export function sanitizeRelativePath(relPath) {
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
export function resolveSafeScenePath(scene, slug) {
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
export function parseScenesSpec(rawScenes, format, explicit) {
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
export function extractContentHashFromEtag(etagHeader) {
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
export async function pathExists(targetPath) {
  try {
    await access(targetPath);
    return true;
  } catch {
    return false;
  }
}

export class CliUsageError extends Error {
  /** @param {string} message */
  constructor(message) {
    super(message);
    this.name = "CliUsageError";
  }
}

export class CliRequestError extends Error {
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
 * @param {unknown} error
 * @returns {boolean}
 */
export function isTimeoutError(error) {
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
export async function fetchWithTimeout(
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
export async function fetchOrThrow(fetchFn, url, label, timeoutMs = DEFAULT_FETCH_TIMEOUT_MS) {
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
export async function readResponseTextBounded(
  response,
  label,
  url,
  maxBytes = MAX_HTTP_RESPONSE_BYTES
) {
  const declaredLen = response.headers?.get?.("content-length");
  if (declaredLen) {
    const parsedLen = Number(declaredLen);
    if (Number.isFinite(parsedLen) && parsedLen > maxBytes) {
      await response.body?.cancel?.().catch(() => {});
      throw new CliRequestError(
        `Response for ${label} (${url}) exceeds maximum allowed size (${maxBytes} bytes).`,
        response.status
      );
    }
  }
  if (response.body && typeof response.body.getReader === "function") {
    const reader = response.body.getReader();
    /** @type {Uint8Array[]} */
    const chunks = [];
    let totalBytes = 0;
    try {
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        if (!value || value.byteLength === 0) continue;
        totalBytes += value.byteLength;
        if (totalBytes > maxBytes) {
          await reader.cancel().catch(() => {});
          throw new CliRequestError(
            `Response for ${label} (${url}) exceeds maximum allowed size (${maxBytes} bytes).`,
            response.status
          );
        }
        chunks.push(value);
      }
    } finally {
      reader.releaseLock();
    }
    return Buffer.concat(chunks, totalBytes).toString("utf8");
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
 * @param {Response} response
 * @param {string} label
 * @param {string} url
 * @param {number} [maxBytes]
 * @returns {Promise<any>}
 */
export async function readResponseJsonBounded(
  response,
  label,
  url,
  maxBytes = MAX_HTTP_RESPONSE_BYTES
) {
  const text = await readResponseTextBounded(response, label, url, maxBytes);
  try {
    return JSON.parse(text);
  } catch (error) {
    const detail = error instanceof Error ? error.message : String(error);
    throw new CliRequestError(`Invalid JSON received from ${url}: ${detail}`, response.status);
  }
}

/**
 * @param {string} text
 * @returns {string}
 */
export function sha256Hex(text) {
  return createHash("sha256").update(text, "utf8").digest("hex");
}

/**
 * @param {typeof globalThis.fetch} fetchFn
 * @param {string} url
 * @param {string} label
 * @param {number} [timeoutMs]
 * @returns {Promise<any>}
 */
export async function fetchJson(fetchFn, url, label, timeoutMs = DEFAULT_FETCH_TIMEOUT_MS) {
  const response = await fetchOrThrow(fetchFn, url, label, timeoutMs);
  return readResponseJsonBounded(response, label, url);
}

/**
 * @param {string} targetDir
 * @param {string} relPath
 * @param {string} content
 * @returns {Promise<string>}
 */
export async function writeFileAtomically(targetDir, relPath, content) {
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
 * @param {string} filePath
 * @param {string} content
 * @returns {Promise<void>}
 */
export async function atomicWriteUtf8(filePath, content) {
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
export async function readUtf8IfExists(filePath) {
  try {
    return await readFile(filePath, "utf8");
  } catch {
    return null;
  }
}
