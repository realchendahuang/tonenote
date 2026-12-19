import { mkdir, readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";
import {
  FORMAT_FILES,
  LOCKFILE_NAME,
  LOCKFILE_SCHEMA_VERSION,
  NATIVE_FILE_SPECS,
  OPTIONAL_ALL_FILES,
} from "../constants.mjs";
import {
  CliRequestError,
  CliUsageError,
  displayWidth,
  extractContentHashFromEtag,
  fetchOrThrow,
  fetchWithTimeout,
  formatBytes,
  normalizeOrigin,
  padEndDisplay,
  parseScenesSpec,
  readResponseJsonBounded,
  readResponseTextBounded,
  resolveSafeScenePath,
  resolveTrustedLockOrigin,
  toPosixDisplayPath,
  truncateText,
  validateFormat,
  validateSlug,
  writeFileAtomically,
} from "../utils.mjs";
import { buildSystemsQueryUrl } from "./catalog.mjs";

/**
 * @typedef {import("../cli.d.mts").PullFormat} PullFormat
 * @typedef {import("../cli.d.mts").ParsedCliOptions} ParsedCliOptions
 * @typedef {import("../cli.d.mts").ToneNoteLockfile} ToneNoteLockfile
 * @typedef {import("../constants.mjs").ScenesSpec} ScenesSpec
 * @typedef {import("../constants.mjs").FetchedPackFile} FetchedPackFile
 * @typedef {import("../constants.mjs").WrittenPackFile} WrittenPackFile
 * @typedef {import("../constants.mjs").PackManifest} PackManifest
 */

/**
 * @param {string} packDir
 * @returns {Promise<{ lockPath: string; data: Partial<ToneNoteLockfile> } | null>}
 */
export async function readLockfileOrNull(packDir) {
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
export async function ensureDirectoryWritable(targetDir, displayDir, force, allowSameSlug = null) {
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
 * @param {string} slug
 * @param {string} displayDir
 * @param {PullFormat} format
 * @param {boolean} cjk
 * @returns {string}
 */
export function buildAgentNextStep(slug, displayDir, format, cjk) {
  const normalizedDir = toPosixDisplayPath(displayDir);
  if (format === "css") {
    return [
      "Next Steps:",
      `  1. Load "${normalizedDir}/tone.css" via <link rel="stylesheet" href="${normalizedDir}/tone.css" /> (or @import it in your global CSS).`,
      `  2. Apply Tone semantic classes and --tone-* tokens in your HTML/templates (no build step required).`,
    ].join("\n");
  }
  if (format === "vanilla") {
    return [
      "Next Steps:",
      `  1. Load "${normalizedDir}/tone.css" via <link rel="stylesheet" href="${normalizedDir}/tone.css" />.`,
      `  2. Load "${normalizedDir}/tone-vanilla.js" via <script type="module" src="${normalizedDir}/tone-vanilla.js"></script> (or call initToneVanilla() after DOMContentLoaded).`,
    ].join("\n");
  }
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
export async function fetchPackFileWithFallback({ fetchFn, origin, slug, filename, timeoutMs }) {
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
      const content = await readResponseTextBounded(res, `${slug}/${filename}`, primaryUrl);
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
      const content = await readResponseTextBounded(
        fallbackRes,
        `${slug}/${filename}`,
        fallbackUrl
      );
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
    const content = await readResponseTextBounded(res, `${slug}/${filename}`, url);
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
export async function resolveLiveContentHash({ fetchFn, origin, slug, etags, timeoutMs }) {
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
      const payload = await readResponseJsonBounded(
        res,
        `content hash for "${slug}"`,
        apiUrl
      ).catch(() => null);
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
export async function pullPack({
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

  /** @type {Array<{ name: string; reason: string }>} */
  const skippedOptional = [];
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
                if (!res.ok) {
                  skippedOptional.push({
                    name: filename,
                    reason: `HTTP ${res.status} ${res.statusText}`.trim(),
                  });
                  return null;
                }
                const content = await readResponseTextBounded(res, `${slug}/${filename}`, url);
                return {
                  name: filename,
                  url,
                  content,
                  bytes: new TextEncoder().encode(content).byteLength,
                  etag: res.headers?.get?.("etag") ?? null,
                };
              } catch (err) {
                skippedOptional.push({
                  name: filename,
                  reason: err instanceof Error ? err.message : String(err),
                });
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
        manifest = /** @type {PackManifest} */ (
          await readResponseJsonBounded(res, `manifest for "${slug}"`, packUrl)
        );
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
        const content = await readResponseTextBounded(res, `${slug}/${scene.relPath}`, url);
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
    skippedOptional,
  };
}

/**
 * @param {{ args: string[]; options: ParsedCliOptions; fetchFn: typeof globalThis.fetch; cwd: string; stdout: (text: string) => void; timeoutMs: number }} ctx
 * @returns {Promise<number>}
 */
export async function handlePull({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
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
          ...(result.skippedOptional.length > 0
            ? { skippedOptional: result.skippedOptional }
            : {}),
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
    ...result.skippedOptional.map(
      (s) => `  [skipped] ${s.name} (${s.reason})`
    ),
    "",
    `Total: ${result.totalFiles} file${result.totalFiles === 1 ? "" : "s"} (${formatBytes(result.totalBytes)})`,
    "",
    buildAgentNextStep(result.slug, displayDir, result.format, result.cjk),
  ];

  stdout(`${lines.join("\n")}\n`);
  return 0;
}

/**
 * @param {string} cwd
 * @param {string | null | undefined} dirOption
 * @returns {Promise<Array<{ dir: string; displayDir: string; lockPath: string; lock: Partial<ToneNoteLockfile> }>>}
 */
export async function discoverLockfiles(cwd, dirOption) {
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
export function formatStatusTable(rows) {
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
    slug: Math.max(displayWidth(headers.slug), ...displayRows.map((r) => displayWidth(r.slug))),
    status: Math.max(
      displayWidth(headers.status),
      ...displayRows.map((r) => displayWidth(r.status))
    ),
    format: Math.max(
      displayWidth(headers.format),
      ...displayRows.map((r) => displayWidth(r.format))
    ),
    localHash: Math.max(
      displayWidth(headers.localHash),
      ...displayRows.map((r) => displayWidth(r.localHash))
    ),
    remoteHash: Math.max(
      displayWidth(headers.remoteHash),
      ...displayRows.map((r) => displayWidth(r.remoteHash))
    ),
    dir: Math.max(displayWidth(headers.dir), ...displayRows.map((r) => displayWidth(r.dir))),
  };

  /** @param {{ slug: string; status: string; format: string; localHash: string; remoteHash: string; dir: string }} r */
  const formatRow = (r) =>
    [
      padEndDisplay(r.slug, widths.slug),
      padEndDisplay(r.status, widths.status),
      padEndDisplay(r.format, widths.format),
      padEndDisplay(r.localHash, widths.localHash),
      padEndDisplay(r.remoteHash, widths.remoteHash),
      padEndDisplay(r.dir, widths.dir),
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
export async function handleStatus({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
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
      const payload = await readResponseJsonBounded(res, `live catalog at ${origin}`, url);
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
export async function handleUpdate({ args, options, fetchFn, cwd, stdout, timeoutMs }) {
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
