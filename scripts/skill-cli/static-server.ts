/* ==========================================================================
 * Tone UI Skill CLI — Hardened Loopback-Only Static File Server
 *
 * Shared helper for `tone.mjs verify` and Wave 2's `motion-audit-core` when
 * auditing local `.html` files or static build directories:
 *   - Listens strictly on 127.0.0.1:0 with Host header & GET/HEAD validation
 *   - Blocks dot-paths (except explicit allowlist like `.tone`), secret names,
 *     directory traversal, and symlinks escaping the resolved root
 *   - Rejects overly broad `--root` (filesystem root or os.tmpdir())
 *   - Correctly splits literal filenames containing `#` or `?` from URL query/hash
 * ========================================================================== */

import { existsSync, readFileSync, realpathSync, statSync } from "node:fs";
import { createServer, type Server } from "node:http";
import os from "node:os";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";

export const STATIC_SERVER_MIME: Readonly<Record<string, string>> = {
  ".html": "text/html; charset=utf-8",
  ".htm": "text/html; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".mjs": "text/javascript; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
  ".txt": "text/plain; charset=utf-8",
  ".wasm": "application/wasm",
  ".glb": "model/gltf-binary",
  ".gltf": "model/gltf+json",
  ".bin": "application/octet-stream",
  ".geojson": "application/geo+json",
  ".mp3": "audio/mpeg",
  ".wav": "audio/wav",
  ".ogg": "audio/ogg",
  ".pdf": "application/pdf",
  ".csv": "text/csv; charset=utf-8",
  ".ico": "image/x-icon",
  ".mov": "video/quicktime",
  ".m4a": "audio/mp4",
};

const SECRET_PART_RE = /^(?:credentials?|secrets?|id_(?:rsa|dsa|ecdsa|ed25519))(?:[._-]|$)/i;

export interface LocalAddress {
  filePath: string;
  search: string;
  hash: string;
}

export interface StartStaticServerOptions {
  targets: readonly string[];
  explicitRoot?: string;
  allowDotDirs?: ReadonlySet<string>;
}

export interface StaticServerHandle {
  readonly origin: string;
  readonly root: string;
  urlFor(target: string): string;
  close(): Promise<void>;
}

/**
 * Resolves a local file path that may contain `#` or `?` in filenames while still
 * preserving trailing URL query/hash suffixes.
 */
export function resolveLocalAddress(value: string, base: string = process.cwd()): LocalAddress {
  if (/^file:\/\//i.test(value)) {
    const parsed = new URL(value);
    return {
      filePath: fileURLToPath(parsed),
      search: parsed.search,
      hash: parsed.hash,
    };
  }
  const literal = path.resolve(base, value);
  if (existsSync(literal)) {
    return { filePath: literal, search: "", hash: "" };
  }
  for (let i = value.length - 1; i >= 0; i--) {
    const ch = value[i];
    if (ch !== "?" && ch !== "#") continue;
    const candidate = path.resolve(base, value.slice(0, i));
    if (!existsSync(candidate)) continue;
    const suffix = /^(\?[^#]*)?(#.*)?$/s.exec(value.slice(i));
    if (suffix) {
      return {
        filePath: candidate,
        search: suffix[1] ?? "",
        hash: suffix[2] ?? "",
      };
    }
  }
  const match = /^([^?#]*)(\?[^#]*)?(#.*)?$/s.exec(value);
  return {
    filePath: path.resolve(base, match?.[1] ?? value),
    search: match?.[2] ?? "",
    hash: match?.[3] ?? "",
  };
}

function isOutsideRoot(root: string, target: string): boolean {
  const rel = path.relative(root, target);
  return rel === ".." || rel.startsWith(`..${path.sep}`) || path.isAbsolute(rel);
}

export function isPrivateServerPath(
  relOrUrlPath: string,
  allowDotDirs: ReadonlySet<string> = new Set([".tone"])
): boolean {
  return relOrUrlPath
    .split(/[\\/]/)
    .filter(Boolean)
    .some((part) => {
      if (allowDotDirs.has(part)) return false;
      return part.startsWith(".") || SECRET_PART_RE.test(part);
    });
}

function resolveRealTargetFile(rawTarget: string): {
  realFile: string;
  search: string;
  hash: string;
} {
  const { filePath, search, hash } = resolveLocalAddress(rawTarget);
  if (!existsSync(filePath)) {
    throw new Error(`Local target not found: ${rawTarget}`);
  }
  const info = statSync(filePath);
  const candidate = info.isDirectory() ? path.join(filePath, "index.html") : filePath;
  if (!existsSync(candidate) || !statSync(candidate).isFile()) {
    throw new Error(`Local HTML file not found: ${candidate}`);
  }
  return { realFile: realpathSync(candidate), search, hash };
}

export async function startStaticServer(
  options: StartStaticServerOptions
): Promise<StaticServerHandle> {
  const allowDotDirs = options.allowDotDirs ?? new Set([".tone"]);
  const localTargets = options.targets
    .filter((t) => !/^https?:\/\//i.test(t))
    .map((t) => resolveRealTargetFile(t));

  if (localTargets.length === 0) {
    throw new Error("startStaticServer requires at least one local file or directory target.");
  }

  let sharedRoot = path.dirname(localTargets[0]!.realFile);
  for (const item of localTargets) {
    while (isOutsideRoot(sharedRoot, item.realFile)) {
      const parent = path.dirname(sharedRoot);
      if (parent === sharedRoot) {
        throw new Error(
          "Local targets must reside on the same filesystem drive to share one static server."
        );
      }
      sharedRoot = parent;
    }
  }

  const MAX_STATIC_FILE_BYTES = 25 * 1024 * 1024;
  const tmpReal = realpathSync(os.tmpdir());
  let root: string;
  if (options.explicitRoot) {
    const candidate = path.resolve(options.explicitRoot);
    if (!existsSync(candidate) || !statSync(candidate).isDirectory()) {
      throw new Error(`--root must point to an existing directory: ${options.explicitRoot}`);
    }
    const realCandidate = realpathSync(candidate);
    if (realCandidate === path.parse(realCandidate).root || realCandidate === tmpReal) {
      throw new Error(
        `--root is too broad; specify a project directory instead: ${options.explicitRoot}`
      );
    }
    for (const item of localTargets) {
      if (isOutsideRoot(realCandidate, item.realFile)) {
        throw new Error(`Local target is outside --root (${realCandidate}): ${item.realFile}`);
      }
    }
    root = realCandidate;
  } else {
    // Keep inferred root strictly scoped to the shared directory of audited targets
    // instead of auto-widening up to process.cwd(), os.tmpdir(), or filesystem root.
    const realShared = realpathSync(sharedRoot);
    if (realShared === path.parse(realShared).root || realShared === tmpReal) {
      throw new Error(
        `Inferred static server root is too broad (${realShared}); place targets inside a dedicated directory or pass --root.`
      );
    }
    root = realShared;
  }

  const server: Server = createServer((req, res) => {
    try {
      const addr = server.address();
      if (!addr || typeof addr === "string") {
        res.writeHead(500).end();
        return;
      }
      const origin = `http://127.0.0.1:${addr.port}`;
      const expectedHost = `127.0.0.1:${addr.port}`;
      const url = new URL(req.url ?? "/", origin);
      if (
        req.headers.host !== expectedHost ||
        url.origin !== origin ||
        (req.method !== "GET" && req.method !== "HEAD")
      ) {
        res.writeHead(404).end();
        return;
      }

      const decodedPath = decodeURIComponent(url.pathname);
      if (isPrivateServerPath(decodedPath, allowDotDirs)) {
        res.writeHead(404).end();
        return;
      }

      const joined = path.resolve(root, `.${decodedPath}`);
      if (isOutsideRoot(root, joined)) {
        res.writeHead(404).end();
        return;
      }

      let realLocal = realpathSync(joined);
      let fileStat = statSync(realLocal);
      if (fileStat.isDirectory()) {
        const indexCandidate = path.join(realLocal, "index.html");
        realLocal = realpathSync(indexCandidate);
        fileStat = statSync(realLocal);
      }
      const fromRoot = path.relative(root, realLocal);
      if (
        isOutsideRoot(root, realLocal) ||
        isPrivateServerPath(fromRoot, allowDotDirs) ||
        !fileStat.isFile() ||
        fileStat.size > MAX_STATIC_FILE_BYTES
      ) {
        res.writeHead(404).end();
        return;
      }

      const mime = STATIC_SERVER_MIME[path.extname(realLocal).toLowerCase()];
      if (!mime) {
        res.writeHead(404).end();
        return;
      }

      res.writeHead(200, {
        "Content-Type": mime,
        "X-Content-Type-Options": "nosniff",
        "Cache-Control": "no-store",
      });
      res.end(req.method === "HEAD" ? undefined : readFileSync(realLocal));
    } catch {
      res.writeHead(404).end();
    }
  });

  await new Promise<void>((resolve, reject) => {
    server.once("error", reject);
    server.listen(0, "127.0.0.1", () => {
      server.off("error", reject);
      resolve();
    });
  });

  const addr = server.address();
  if (!addr || typeof addr === "string") {
    throw new Error("Local static server failed to bind a TCP port.");
  }
  const origin = `http://127.0.0.1:${addr.port}`;

  return {
    origin,
    root,
    urlFor(target: string): string {
      if (/^https?:\/\//i.test(target)) return target;
      const { realFile, search, hash } = resolveRealTargetFile(target);
      if (isOutsideRoot(root, realFile)) {
        throw new Error(`Target is outside static server root (${root}): ${realFile}`);
      }
      const rel = path.relative(root, realFile).split(path.sep).map(encodeURIComponent).join("/");
      return `${origin}/${rel}${search}${hash}`;
    },
    close(): Promise<void> {
      return new Promise((resolve) => {
        server.close(() => resolve());
      });
    },
  };
}
