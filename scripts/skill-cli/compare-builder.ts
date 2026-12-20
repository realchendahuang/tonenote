/* ==========================================================================
 * Tone UI Skill CLI — Pure-TypeScript Offline Single-File Comparator Builder
 *
 * Absorbs oil-ui's build_explorer.py engineering with zero Python dependency
 * and first-class Tone UI workflows:
 *   1. Migration Before/After (baseline + Tone score delta)
 *   2. One-command multi-theme OKLCH preset comparison (--themes)
 *   3. Light vs Dark mode parity comparison (--mode both)
 *   4. Auto-visualizing `tone.mjs verify` output directories (reads report.json)
 *
 * Security & offline invariants:
 *   - Lexical CSS asset inlining (@import loop guard, preserves @layer/@supports/@media)
 *   - HTML local asset inlining (escapes </style & </script, preserves defer,
 *     widest srcset candidate, completes missing/unclosed <head>)
 *   - 20 MiB single-asset / 100 MiB total limits + PNG/JPEG/WebP magic sniff
 *   - Strict per-candidate CSP + in-memory STORAGE_SHIM for interactive prototypes
 *   - Loopback-only live `url` candidates with IPv6 ::1 -> localhost CSP normalization
 *   - Single-pass multi-error ManifestError reporting + atomic/no-clobber writes
 * ========================================================================== */

import { createHash } from "node:crypto";
import { existsSync, readdirSync, readFileSync, realpathSync, statSync } from "node:fs";
import path from "node:path";
import process from "node:process";
import { fileURLToPath } from "node:url";
import { deriveToneOklchTheme, type ToneCanvasId } from "../../packages/core/src/theme-engine.ts";
import { decodeInlinePayload } from "./token-slices.ts";
import {
  atomicWriteFile,
  ensureToneWorkdirForPath,
  safeFileStem,
  writeUniqueFile,
} from "./workspace.ts";

declare const __TONE_COMPARE_TEMPLATE__: string;

export const MAX_RESOURCE_BYTES = 20 * 1024 * 1024;
export const MAX_TOTAL_RESOURCE_BYTES = 100 * 1024 * 1024;

const DATA_MARKER = "/*__TONE_COMPARE_DATA__*/ null";
const CONNECT_CSP = "connect-src 'none'";
const PREVIEW_CSP =
  "default-src 'none'; style-src 'unsafe-inline'; img-src data:; " +
  "font-src data:; media-src data:; script-src 'none'; " +
  "form-action 'none'; base-uri 'none'; object-src 'none'";

const STORAGE_SHIM =
  "<script>(()=>{const mem=()=>{const m=new Map();return{get length(){return m.size}," +
  "key:i=>[...m.keys()][i]??null,getItem:k=>m.has(String(k))?m.get(String(k)):null," +
  "setItem:(k,v)=>{m.set(String(k),String(v))},removeItem:k=>{m.delete(String(k))},clear:()=>m.clear()}};" +
  "for(const n of['localStorage','sessionStorage']){try{window[n].length}catch{" +
  "Object.defineProperty(window,n,{value:mem(),configurable:true})}}})();</script>";

const EMBEDDABLE_MIME: Readonly<Record<string, string>> = {
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".webp": "image/webp",
  ".gif": "image/gif",
  ".avif": "image/avif",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
  ".woff": "font/woff",
  ".ttf": "font/ttf",
  ".otf": "font/otf",
  ".mp4": "video/mp4",
  ".webm": "video/webm",
};

const LOOPBACK_HOSTS = new Set(["localhost", "127.0.0.1", "::1", "[::1]"]);
const HEX_COLOR_RE =
  /#(?:[0-9a-fA-F]{8}|[0-9a-fA-F]{6}|[0-9a-fA-F]{4}|[0-9a-fA-F]{3})(?![0-9a-zA-Z_])/g;

export class CompareManifestError extends Error {
  readonly problems: string[];

  constructor(problems: string[]) {
    super(
      problems.length === 1
        ? problems[0]!
        : `Compare manifest has ${problems.length} issue(s):\n${problems.map((p, i) => `  ${i + 1}. ${p}`).join("\n")}`
    );
    this.name = "CompareManifestError";
    this.problems = problems;
  }
}

export interface ToneCompareMetrics {
  score?: number;
  grade?: "aligned" | "polish" | "off-system";
  mustCount?: number;
  shouldCount?: number;
  mode?: "light" | "dark";
  themePreset?: string;
  copyCommand?: string;
}

export interface ToneCompareCandidateInput {
  id?: string;
  name?: string;
  kind?: "html" | "image" | "url";
  source?: string;
  url?: string;
  baseline?: boolean;
  interactive?: boolean;
  concept?: string;
  typography?: string;
  palette?: string[];
  traits?: string[];
  nativeViewport?: string | { width: number; height: number };
  toneMetrics?: ToneCompareMetrics;
}

export interface ToneCompareManifest {
  schemaVersion?: 1;
  project?: string;
  brief?: string;
  round?: string;
  lang?: "zh" | "en";
  nativeViewport?: string | { width: number; height: number };
  serve?: { command: string; cwd?: string; url?: string };
  candidates: ToneCompareCandidateInput[];
}

export interface BuildCompareOptions {
  inputs: string[];
  output?: string;
  baseline?: string;
  themes?: string;
  canvas?: string;
  mode?: "light" | "dark" | "both";
  project?: string;
  brief?: string;
  round?: string;
  lang?: "zh" | "en";
  force?: boolean;
  templateOverride?: string;
}

export interface BuildCompareResult {
  output: string;
  candidates: number;
  fingerprint: string;
  bytes: number;
  warnings: string[];
}

let cachedCompareTemplate: string | null = null;

function getCompareTemplate(override?: string): string {
  if (override) return override;
  if (typeof __TONE_COMPARE_TEMPLATE__ === "string" && __TONE_COMPARE_TEMPLATE__.length > 0) {
    if (cachedCompareTemplate === null) {
      cachedCompareTemplate = decodeInlinePayload(__TONE_COMPARE_TEMPLATE__);
    }
    return cachedCompareTemplate;
  }
  const diskPath = path.join(path.dirname(fileURLToPath(import.meta.url)), "compare-template.html");
  return readFileSync(diskPath, "utf8");
}

function previewCsp(interactive: boolean): string {
  return interactive
    ? PREVIEW_CSP.replace("script-src 'none'", "script-src 'unsafe-inline' 'unsafe-eval'")
    : PREVIEW_CSP;
}

function readBoundedAsset(filePath: string, used: Map<string, number>): Buffer {
  const resolved = path.resolve(filePath);
  const size = statSync(resolved).size;
  if (size > MAX_RESOURCE_BYTES) {
    throw new Error(
      `Local asset ${resolved} is ${size} bytes, exceeding the ${MAX_RESOURCE_BYTES}-byte per-file limit.`
    );
  }
  const previousSize = used.get(resolved) ?? 0;
  let total = previousSize > 0 ? 0 : size;
  for (const prevBytes of used.values()) {
    total += prevBytes;
  }
  if (total > MAX_TOTAL_RESOURCE_BYTES) {
    throw new Error(
      `Embedded assets total ${total} bytes, exceeding the ${MAX_TOTAL_RESOURCE_BYTES}-byte limit.`
    );
  }
  used.set(resolved, size);
  return readFileSync(resolved);
}

function readTextAsset(filePath: string, used: Map<string, number>): string {
  return readBoundedAsset(filePath, used)
    .toString("utf8")
    .replace(/\r\n/g, "\n")
    .replace(/\r/g, "\n");
}

function isPathInsideBoundary(boundaryRoot: string, targetPath: string): boolean {
  let realBoundary: string;
  let realTarget: string;
  try {
    realBoundary = realpathSync(boundaryRoot);
    realTarget = realpathSync(targetPath);
  } catch {
    return false;
  }
  const rel = path.relative(realBoundary, realTarget);
  return rel !== ".." && !rel.startsWith(`..${path.sep}`) && !path.isAbsolute(rel);
}

function resolveLocalRef(
  ref: string,
  baseDir: string,
  boundaryRoot: string = baseDir
): string | null {
  const trimmed = ref.trim();
  if (!trimmed || trimmed.startsWith("#") || trimmed.toLowerCase().startsWith("data:")) {
    return null;
  }
  if (trimmed.startsWith("//") || /^[a-z][a-z\d+.-]*:/i.test(trimmed)) {
    if (/^file:\/\//i.test(trimmed)) {
      throw new Error(
        `file:// URLs are not allowed in offline candidates ("${trimmed}"); use a relative path inside the candidate directory.`
      );
    }
    // Windows drive letter like C:\...
    if (!/^[a-zA-Z]:[\\/]/.test(trimmed)) {
      throw new Error(
        `Remote resource "${trimmed}" cannot be used offline; download it locally and update the reference.`
      );
    }
  }
  const cleanPath = trimmed.split(/[?#]/, 1)[0]!;
  let decoded = cleanPath;
  try {
    decoded = decodeURIComponent(cleanPath);
  } catch {
    // Keep literal filename if it contains raw `%`
  }
  const candidate = path.resolve(baseDir, decoded);
  let chosen: string | null = null;
  if (existsSync(candidate) && statSync(candidate).isFile()) {
    chosen = candidate;
  } else {
    const literal = path.resolve(baseDir, cleanPath);
    if (existsSync(literal) && statSync(literal).isFile()) {
      chosen = literal;
    }
  }
  if (!chosen) {
    throw new Error(`Local resource not found: "${ref}" (resolved to ${candidate})`);
  }
  if (!isPathInsideBoundary(boundaryRoot, chosen)) {
    throw new Error(
      `Local resource "${ref}" escapes candidate root "${path.resolve(boundaryRoot)}"`
    );
  }
  return chosen;
}

function toDataUrl(
  ref: string,
  baseDir: string,
  used: Map<string, number>,
  boundaryRoot: string = baseDir
): string {
  const local = resolveLocalRef(ref, baseDir, boundaryRoot);
  if (!local) return ref;
  const ext = path.extname(local).toLowerCase();
  const mime = EMBEDDABLE_MIME[ext] ?? "application/octet-stream";
  const hashIdx = ref.indexOf("#");
  const fragment = hashIdx >= 0 ? ref.slice(hashIdx) : "";
  const bytes = readBoundedAsset(local, used);
  return `data:${mime};base64,${bytes.toString("base64")}${fragment}`;
}

function sniffImageMime(bytes: Buffer, label: string): string {
  if (bytes.subarray(0, 8).equals(Buffer.from([0x89, 0x50, 0x4e, 0x47, 0x0d, 0x0a, 0x1a, 0x0a]))) {
    return "image/png";
  }
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) {
    return "image/jpeg";
  }
  if (bytes.toString("ascii", 0, 4) === "RIFF" && bytes.toString("ascii", 8, 12) === "WEBP") {
    return "image/webp";
  }
  throw new Error(`${label}: image preview only supports PNG, JPEG, and WebP.`);
}

interface CssToken {
  kind: "comment" | "string" | "ident" | "space" | "symbol";
  text: string;
  start: number;
  end: number;
}

function tokenizeCss(css: string): CssToken[] {
  const re =
    /(\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*')|((?:[-_a-zA-Z]|\\(?:[0-9a-fA-F]{1,6}\s?|[^\r\n]))(?:[-_a-zA-Z0-9]|\\(?:[0-9a-fA-F]{1,6}\s?|[^\r\n]))*)|(\s+)|(.)/gs;
  const tokens: CssToken[] = [];
  let match: RegExpExecArray | null;
  while ((match = re.exec(css)) !== null) {
    const kind: CssToken["kind"] =
      match[1] !== undefined
        ? "comment"
        : match[2] !== undefined
          ? "string"
          : match[3] !== undefined
            ? "ident"
            : match[4] !== undefined
              ? "space"
              : "symbol";
    tokens.push({
      kind,
      text: match[0]!,
      start: match.index,
      end: match.index + match[0]!.length,
    });
  }
  return tokens;
}

function cssUnescape(value: string): string {
  return value.replace(/\\([0-9a-fA-F]{1,6})\s?|\\([^\r\n])/g, (_, hex: string, ch: string) => {
    if (hex) {
      const cp = Number.parseInt(hex, 16);
      return cp > 0 && cp <= 0x10ffff ? String.fromCodePoint(cp) : "\ufffd";
    }
    return ch;
  });
}

function applyEdits(
  source: string,
  edits: Array<{ start: number; end: number; replacement: string }>
): string {
  const sorted = [...edits].sort((a, b) => b.start - a.start);
  let out = source;
  for (const edit of sorted) {
    out = out.slice(0, edit.start) + edit.replacement + out.slice(edit.end);
  }
  return out;
}

export function embedCssAssets(
  css: string,
  baseDir: string,
  used: Map<string, number>,
  stack: readonly string[] = [],
  boundaryRoot: string = baseDir
): string {
  const tokens = tokenizeCss(css).filter((tok) => tok.kind !== "comment" && tok.kind !== "space");
  const edits: Array<{ start: number; end: number; replacement: string }> = [];

  const findClosing = (openIdx: number): number => {
    let depth = 0;
    for (let j = openIdx; j < tokens.length; j++) {
      if (tokens[j]!.kind === "symbol") {
        if (tokens[j]!.text === "(") depth++;
        else if (tokens[j]!.text === ")") {
          depth--;
          if (depth === 0) return j;
        }
      }
    }
    return tokens.length - 1;
  };

  const extractRawValue = (startOffset: number, endOffset: number): string => {
    const raw = tokenizeCss(css.slice(startOffset, endOffset))
      .filter((tok) => tok.kind !== "comment")
      .map((tok) => tok.text)
      .join("")
      .trim();
    if (raw.length >= 2 && (raw[0] === '"' || raw[0] === "'") && raw.at(-1) === raw[0]) {
      return cssUnescape(raw.slice(1, -1));
    }
    return cssUnescape(raw);
  };

  let i = 0;
  while (i < tokens.length) {
    const tok = tokens[i]!;
    const identName = tok.kind === "ident" ? cssUnescape(tok.text).toLowerCase() : "";

    if (
      tok.text === "@" &&
      i + 2 < tokens.length &&
      tokens[i + 1]!.kind === "ident" &&
      cssUnescape(tokens[i + 1]!.text).toLowerCase() === "import"
    ) {
      const first = i + 2;
      let last = first;
      let ref = "";
      if (tokens[first]!.kind === "string") {
        ref = extractRawValue(tokens[first]!.start, tokens[first]!.end);
      } else if (
        tokens[first]!.kind === "ident" &&
        cssUnescape(tokens[first]!.text).toLowerCase() === "url" &&
        first + 1 < tokens.length &&
        tokens[first + 1]!.text === "("
      ) {
        last = findClosing(first + 1);
        ref = extractRawValue(tokens[first + 1]!.end, tokens[last]!.start);
      } else {
        throw new Error('CSS @import could not be parsed; use @import "./local.css";');
      }

      let end = last + 1;
      while (end < tokens.length && tokens[end]!.text !== ";") {
        if (tokens[end]!.text === "(") end = findClosing(end);
        end++;
      }

      let condition = css
        .slice(tokens[last]!.end, end < tokens.length ? tokens[end]!.start : css.length)
        .trim();
      const target = resolveLocalRef(ref, baseDir, boundaryRoot);
      let imported = "";
      if (!target) {
        if (!ref.toLowerCase().startsWith("data:text/css")) {
          throw new Error(`CSS @import must reference a local stylesheet: ${ref}`);
        }
        const commaIdx = ref.indexOf(",");
        const header = ref.slice(0, commaIdx).toLowerCase();
        const payload = ref.slice(commaIdx + 1);
        const decoded = header.includes(";base64")
          ? Buffer.from(payload, "base64").toString("utf8")
          : decodeURIComponent(payload);
        imported = embedCssAssets(decoded, baseDir, used, stack, boundaryRoot);
      } else if (stack.includes(target)) {
        imported = "";
      } else {
        imported = embedCssAssets(
          readTextAsset(target, used),
          path.dirname(target),
          used,
          [...stack, target],
          boundaryRoot
        );
      }

      const wrappers: string[] = [];
      for (const kw of ["layer", "supports"] as const) {
        const m = new RegExp(`^${kw}\\b`, "i").exec(condition);
        if (!m) continue;
        let rest = condition.slice(m[0].length).trimStart();
        let arg = "";
        if (rest.startsWith("(")) {
          let depth = 0;
          for (let p = 0; p < rest.length; p++) {
            if (rest[p] === "(") depth++;
            else if (rest[p] === ")") depth--;
            if (depth === 0) {
              arg = rest.slice(1, p);
              rest = rest.slice(p + 1).trimStart();
              break;
            }
          }
        }
        wrappers.push(kw === "layer" ? `@layer ${arg}` : `@supports (${arg})`);
        condition = rest;
      }
      if (condition) {
        wrappers.push(`@media ${condition}`);
      }
      for (const w of wrappers.reverse()) {
        imported = `${w}{${imported}}`;
      }
      edits.push({
        start: tok.start,
        end: end < tokens.length ? tokens[end]!.end : css.length,
        replacement: imported,
      });
      i = end + 1;
      continue;
    }

    if (
      (identName === "url" ||
        identName === "image-set" ||
        identName === "-webkit-image-set" ||
        identName === "image" ||
        identName === "src") &&
      i + 1 < tokens.length &&
      tokens[i + 1]!.text === "("
    ) {
      const closeIdx = findClosing(i + 1);
      if (identName === "url") {
        const ref = extractRawValue(tokens[i + 1]!.end, tokens[closeIdx]!.start);
        const embedded = toDataUrl(ref, baseDir, used, boundaryRoot);
        if (embedded !== ref) {
          edits.push({
            start: tok.start,
            end: tokens[closeIdx]!.end,
            replacement: `url("${embedded}")`,
          });
        }
        i = closeIdx + 1;
        continue;
      }
      let depth = 0;
      for (let j = i + 2; j < closeIdx; j++) {
        const inner = tokens[j]!;
        if (inner.kind === "symbol") {
          if (inner.text === "(") depth++;
          else if (inner.text === ")") depth--;
        }
        if (depth === 0 && inner.kind === "string") {
          const ref = extractRawValue(inner.start, inner.end);
          const embedded = toDataUrl(ref, baseDir, used, boundaryRoot);
          if (embedded !== ref) {
            edits.push({ start: inner.start, end: inner.end, replacement: `"${embedded}"` });
          }
        }
      }
    }
    i++;
  }

  return applyEdits(css, edits);
}

export function widestSrcsetCandidate(srcset: string): string | null {
  let best: string | null = null;
  let bestSize = -1;
  let i = 0;
  const n = srcset.length;
  while (i < n) {
    while (i < n && (/\s/.test(srcset[i]!) || srcset[i] === ",")) i++;
    const start = i;
    while (i < n && !/\s/.test(srcset[i]!)) i++;
    let url = srcset.slice(start, i);
    let descriptor = "";
    if (url.endsWith(",")) {
      url = url.replace(/,+$/, "");
    } else {
      const descStart = i;
      while (i < n && srcset[i] !== ",") i++;
      descriptor = srcset.slice(descStart, i).trim();
    }
    let size = 1;
    if (descriptor.endsWith("w") || descriptor.endsWith("x")) {
      const parsed = Number.parseFloat(descriptor.slice(0, -1));
      if (Number.isFinite(parsed)) size = parsed;
    }
    if (url && size > bestSize) {
      best = url;
      bestSize = size;
    }
  }
  return best;
}

function escapeAttrValue(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;");
}

function unescapeHtmlEntities(value: string): string {
  return value
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function findHtmlTagEnd(html: string, start: number): number {
  let quote: string | null = null;
  for (let i = start; i < html.length; i++) {
    const ch = html[i]!;
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") quote = ch;
    else if (ch === ">") return i;
  }
  return -1;
}

function parseTagAttrs(rawTag: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRe = /\s+([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  const openLen = /^<[a-zA-Z][a-zA-Z0-9:-]*/.exec(rawTag)?.[0].length ?? 0;
  const body = rawTag.slice(openLen, rawTag.endsWith("/>") ? -2 : -1);
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(body)) !== null) {
    const key = match[1]!.toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? "";
    attrs[key] = unescapeHtmlEntities(val);
  }
  return attrs;
}

export function ensureHtmlHead(content: string): string {
  let pos = 0;
  let headOpenEnd: number | null = null;
  let headClosed = false;
  let htmlOpenEnd: number | null = null;
  let bodyStart: number | null = null;
  let htmlEndStart: number | null = null;
  let declEnd: number | null = null;

  while (pos < content.length) {
    const lt = content.indexOf("<", pos);
    if (lt < 0) break;
    if (content.startsWith("<!--", lt)) {
      const end = content.indexOf("-->", lt + 4);
      pos = end < 0 ? content.length : end + 3;
      continue;
    }
    if (content.startsWith("<!", lt)) {
      const gt = content.indexOf(">", lt + 2);
      if (gt < 0) break;
      if (declEnd === null) declEnd = gt + 1;
      pos = gt + 1;
      continue;
    }
    const m = /^<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)/.exec(content.slice(lt));
    if (!m) {
      pos = lt + 1;
      continue;
    }
    const isClose = m[1] === "/";
    const tag = m[2]!.toLowerCase();
    const gt = findHtmlTagEnd(content, lt + m[0].length);
    if (gt < 0) break;
    if (!isClose) {
      if (tag === "html" && htmlOpenEnd === null) htmlOpenEnd = gt + 1;
      else if (tag === "head" && headOpenEnd === null) headOpenEnd = gt + 1;
      else if (tag === "body" && bodyStart === null) bodyStart = lt;
    } else {
      if (tag === "head") headClosed = true;
      else if (tag === "html" && htmlEndStart === null) htmlEndStart = lt;
    }
    if (!isClose && (tag === "script" || tag === "style")) {
      const closeRe = new RegExp(`</${tag}\\s*>`, "gi");
      closeRe.lastIndex = gt + 1;
      const cm = closeRe.exec(content);
      pos = cm ? cm.index + cm[0].length : content.length;
      continue;
    }
    pos = gt + 1;
  }

  if (headOpenEnd === null) {
    const at = htmlOpenEnd ?? declEnd ?? 0;
    return `${content.slice(0, at)}<head></head>${content.slice(at)}`;
  }
  if (!headClosed) {
    const at =
      [bodyStart, htmlEndStart].find((p): p is number => p !== null && p >= headOpenEnd) ??
      content.length;
    return `${content.slice(0, at)}</head>${content.slice(at)}`;
  }
  return content;
}

function findRealHeadEnd(content: string): number {
  let pos = 0;
  while (pos < content.length) {
    const lt = content.indexOf("<", pos);
    if (lt < 0) break;
    if (content.startsWith("<!--", lt)) {
      const end = content.indexOf("-->", lt + 4);
      pos = end < 0 ? content.length : end + 3;
      continue;
    }
    const m = /^<head(?:\s|>)/i.exec(content.slice(lt));
    if (m) {
      const gt = findHtmlTagEnd(content, lt + 5);
      if (gt >= 0) return gt + 1;
    }
    pos = lt + 1;
  }
  return 0;
}

export function inlineHtmlAssets(
  content: string,
  baseDir: string,
  used: Map<string, number>,
  interactive: boolean,
  boundaryRoot: string = baseDir
): string {
  const edits: Array<{ start: number; end: number; replacement: string }> = [];
  const deferredScripts: string[] = [];
  const attrRe = /(\s+([^\s=/>]+)\s*=\s*)(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g;

  let pos = 0;
  while (pos < content.length) {
    const lt = content.indexOf("<", pos);
    if (lt < 0) break;
    if (content.startsWith("<!--", lt)) {
      const end = content.indexOf("-->", lt + 4);
      pos = end < 0 ? content.length : end + 3;
      continue;
    }
    const m = /^<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)/.exec(content.slice(lt));
    if (!m) {
      pos = lt + 1;
      continue;
    }
    const isClose = m[1] === "/";
    const tag = m[2]!.toLowerCase();
    const gt = findHtmlTagEnd(content, lt + m[0].length);
    if (gt < 0) break;

    if (isClose) {
      pos = gt + 1;
      continue;
    }

    const rawTag = content.slice(lt, gt + 1);
    const attrs = parseTagAttrs(rawTag);

    if (tag === "iframe" || tag === "frame" || tag === "object" || tag === "embed") {
      throw new Error(
        "Nested documents (iframe/frame/object/embed) are not allowed in offline HTML candidates."
      );
    }
    if (tag === "base") {
      throw new Error("Candidate HTML must not contain <base>; assets are embedded inline.");
    }
    if (tag === "meta" && (attrs["http-equiv"] ?? "").toLowerCase() === "refresh") {
      throw new Error("Candidate HTML must not use meta refresh redirects.");
    }

    if (
      tag === "link" &&
      (attrs.rel ?? "").toLowerCase().split(/\s+/).includes("stylesheet") &&
      attrs.href
    ) {
      const target = resolveLocalRef(attrs.href, baseDir, boundaryRoot);
      if (target) {
        let css = embedCssAssets(
          readTextAsset(target, used),
          path.dirname(target),
          used,
          [target],
          boundaryRoot
        );
        if (attrs.media) css = `@media ${attrs.media}{${css}}`;
        const safeCss = css.replace(/<\/style/gi, "<\\/style");
        edits.push({ start: lt, end: gt + 1, replacement: `<style>${safeCss}</style>` });
        pos = gt + 1;
        continue;
      }
    }

    if (tag === "script") {
      const closeRe = /<\/script\s*>/gi;
      closeRe.lastIndex = gt + 1;
      const cm = closeRe.exec(content);
      const scriptEnd = cm ? cm.index + cm[0].length : content.length;

      if (attrs.src) {
        const target = resolveLocalRef(attrs.src, baseDir, boundaryRoot);
        if (target) {
          let code = "";
          if (interactive) {
            code = readTextAsset(target, used).replace(/<\/script/gi, "<\\/script");
          } else {
            readBoundedAsset(target, used);
          }
          const isModule = (attrs.type ?? "").toLowerCase() === "module";
          const inlined = interactive
            ? `${isModule ? '<script type="module">' : "<script>"}${code}</script>`
            : "";
          if ("defer" in attrs && !isModule && inlined) {
            deferredScripts.push(inlined);
            edits.push({ start: lt, end: scriptEnd, replacement: "" });
          } else {
            edits.push({ start: lt, end: scriptEnd, replacement: inlined });
          }
        }
      }
      pos = scriptEnd;
      continue;
    }

    if (tag === "style") {
      const closeRe = /<\/style\s*>/gi;
      closeRe.lastIndex = gt + 1;
      const cm = closeRe.exec(content);
      const bodyEnd = cm ? cm.index : content.length;
      const styleEnd = cm ? cm.index + cm[0].length : content.length;
      const styleBody = content.slice(gt + 1, bodyEnd);
      const replacedCss = embedCssAssets(styleBody, baseDir, used, [], boundaryRoot).replace(
        /<\/style/gi,
        "<\\/style"
      );
      if (replacedCss !== styleBody) {
        edits.push({ start: gt + 1, end: bodyEnd, replacement: replacedCss });
      }
      pos = styleEnd;
      continue;
    }

    const replacedTag = rawTag.replace(
      attrRe,
      (full, lead: string, rawName: string, dbl?: string, sgl?: string, bare?: string) => {
        const name = rawName.toLowerCase();
        const ref = unescapeHtmlEntities(dbl ?? sgl ?? bare ?? "");
        const hasSrc = Boolean((attrs.src ?? "").trim());
        if (
          name === "src" &&
          tag === "img" &&
          !hasSrc &&
          widestSrcsetCandidate(attrs.srcset ?? "")
        ) {
          return "";
        }
        if (name === "srcset" && tag === "img") {
          const widest = widestSrcsetCandidate(ref);
          if (hasSrc || !widest) return "";
          const dataUrl = toDataUrl(widest, baseDir, used, boundaryRoot);
          return `${lead.replace(rawName, "src")}"${escapeAttrValue(dataUrl)}"`;
        }
        if (name === "style") {
          const embedded = embedCssAssets(ref, baseDir, used, [], boundaryRoot);
          return embedded === ref ? full : `${lead}"${escapeAttrValue(embedded)}"`;
        }
        if (
          name === "src" ||
          name === "poster" ||
          name === "data" ||
          name === "href" ||
          name === "xlink:href"
        ) {
          if (tag === "a" && name === "href") return full;
          const embedded = toDataUrl(ref, baseDir, used, boundaryRoot);
          return embedded === ref ? full : `${lead}"${escapeAttrValue(embedded)}"`;
        }
        return full;
      }
    );

    if (replacedTag !== rawTag) {
      edits.push({ start: lt, end: gt + 1, replacement: replacedTag });
    }
    pos = gt + 1;
  }

  let out = applyEdits(content, edits);
  if (deferredScripts.length > 0) {
    const bodyCloseIdx = out.toLowerCase().lastIndexOf("</body>");
    const insertAt = bodyCloseIdx >= 0 ? bodyCloseIdx : out.length;
    out = out.slice(0, insertAt) + deferredScripts.join("") + out.slice(insertAt);
  }
  return out;
}

function extractHtmlTitle(html: string): string | null {
  const m = /<title[^>]*>([\s\S]*?)<\/title>/i.exec(html);
  if (!m?.[1]) return null;
  const text = unescapeHtmlEntities(m[1]).replace(/\s+/g, " ").trim();
  return text || null;
}

export function prepareHtmlCandidate(
  filePath: string,
  options: {
    interactive?: boolean;
    used?: Map<string, number>;
    injectHeadHtml?: string;
    forceMode?: "light" | "dark";
  } = {}
): string {
  const resolved = path.resolve(filePath);
  const used = options.used ?? new Map<string, number>();
  const interactive = Boolean(options.interactive);
  let content = readTextAsset(resolved, used);
  content = ensureHtmlHead(content);
  content = inlineHtmlAssets(content, path.dirname(resolved), used, interactive);

  if (options.forceMode) {
    const isDark = options.forceMode === "dark";
    content = content.replace(/<html\b([^>]*)>/i, (_full, attrs: string) => {
      let nextAttrs = attrs
        .replace(/\s+data-tone-mode\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "")
        .replace(/\s+data-theme\s*=\s*(?:"[^"]*"|'[^']*'|[^\s>]+)/gi, "");
      if (isDark) {
        if (/\bclass\s*=\s*(["'])/i.test(nextAttrs)) {
          nextAttrs = nextAttrs.replace(
            /\bclass\s*=\s*(["'])([^"']*)\1/i,
            (_c, q: string, val: string) =>
              val.split(/\s+/).includes("dark")
                ? `class=${q}${val}${q}`
                : `class=${q}${val} dark${q}`
          );
        } else {
          nextAttrs += ' class="dark"';
        }
      } else {
        nextAttrs = nextAttrs.replace(
          /\bclass\s*=\s*(["'])([^"']*)\1/i,
          (_c, q: string, val: string) => {
            const filtered = val
              .split(/\s+/)
              .filter((cls) => cls && cls !== "dark")
              .join(" ");
            return filtered ? `class=${q}${filtered}${q}` : "";
          }
        );
      }
      return `<html${nextAttrs} data-tone-mode="${options.forceMode}" data-theme="${options.forceMode}">`;
    });
  }

  const headEnd = findRealHeadEnd(content);
  const meta = `<meta http-equiv="Content-Security-Policy" content="${previewCsp(interactive)}">`;
  const extraHead = options.injectHeadHtml ?? "";
  return (
    content.slice(0, headEnd) +
    meta +
    (interactive ? STORAGE_SHIM : "") +
    extraHead +
    content.slice(headEnd)
  );
}

function validateLocalUrl(rawUrl: string, label: string): string {
  let parsed: URL;
  try {
    parsed = new URL(rawUrl);
  } catch {
    throw new Error(`${label} must be a valid local http(s) URL, received: ${rawUrl}`);
  }
  if (
    (parsed.protocol !== "http:" && parsed.protocol !== "https:") ||
    !LOOPBACK_HOSTS.has(parsed.hostname.toLowerCase()) ||
    parsed.username ||
    parsed.password
  ) {
    throw new Error(
      `${label} only accepts loopback dev servers (localhost, 127.0.0.1, ::1), received: ${rawUrl}`
    );
  }
  return rawUrl;
}

function parseNativeViewport(value: unknown, where: string): { width: number; height: number } {
  let dims: [unknown, unknown] | null = null;
  if (typeof value === "string") {
    const m = /^\s*(\d+)\s*[xX×]\s*(\d+)\s*$/.exec(value);
    if (m) dims = [Number(m[1]), Number(m[2])];
  } else if (value && typeof value === "object" && !Array.isArray(value)) {
    const obj = value as { width?: unknown; height?: unknown };
    dims = [obj.width, obj.height];
  }
  if (
    dims &&
    dims.every(
      (n) => typeof n === "number" && Number.isInteger(n) && n > 0 && n <= Number.MAX_SAFE_INTEGER
    )
  ) {
    return { width: dims[0] as number, height: dims[1] as number };
  }
  throw new Error(
    `${where}nativeViewport must be positive integer dimensions (e.g. "1440x900" or {"width":1440,"height":900}).`
  );
}

function extractPalette(value: unknown, where: string): string[] {
  const matches = JSON.stringify(value ?? "").match(HEX_COLOR_RE) ?? [];
  if (matches.length === 0) {
    throw new Error(
      `${where}palette must contain at least one valid hex color (e.g. ["#1a1a17","#f7f7f5"]).`
    );
  }
  return matches;
}

interface EmbeddedCandidate {
  id: string;
  name: string;
  kind: "html" | "image" | "url";
  content: string;
  sourceLabel: string;
  baseline: boolean;
  interactive: boolean;
  concept?: string;
  typography?: string;
  palette?: string[];
  traits?: string[];
  nativeViewport?: { width: number; height: number };
  toneMetrics?: ToneCompareMetrics;
}

function buildFromVerifyDir(
  dirPath: string
): { manifest: ToneCompareManifest; baseDir: string } | null {
  const reportPath = path.join(dirPath, "report.json");
  if (!existsSync(reportPath)) return null;
  let parsed: {
    status?: string;
    url?: string;
    checks?: Array<{
      name?: string;
      mode?: "light" | "dark";
      viewport?: { width: number; height: number };
      screenshot?: string;
      reviewPack?: { file?: string };
      passed?: boolean;
      inspector?: {
        score?: number;
        grade?: "aligned" | "polish" | "off-system";
        errorCount?: number;
        warningCount?: number;
      };
      issues?: string[];
    }>;
  };
  try {
    parsed = JSON.parse(readFileSync(reportPath, "utf8")) as typeof parsed;
  } catch {
    return null;
  }
  if (parsed.status !== "verified" || !Array.isArray(parsed.checks) || parsed.checks.length === 0) {
    return null;
  }

  const candidates: ToneCompareCandidateInput[] = [];
  for (const check of parsed.checks) {
    const relCandidate = check.reviewPack?.file ?? check.screenshot;
    if (!relCandidate) continue;
    const candidatePaths = [
      path.resolve(dirPath, relCandidate),
      path.resolve(process.cwd(), relCandidate),
      path.join(dirPath, path.basename(relCandidate)),
    ];
    let source: string | null = null;
    for (const candidatePath of candidatePaths) {
      if (
        existsSync(candidatePath) &&
        statSync(candidatePath).isFile() &&
        isPathInsideBoundary(dirPath, candidatePath)
      ) {
        source = candidatePath;
        break;
      }
    }
    if (!source) continue;
    const score = check.inspector?.score;
    const mustCount = check.inspector?.errorCount ?? check.issues?.length ?? 0;
    candidates.push({
      id: safeFileStem(check.name ?? `shot-${candidates.length + 1}`, "shot").toLowerCase(),
      name: `${check.name ?? "Shot"} (${check.viewport?.width ?? "?"}×${check.viewport?.height ?? "?"})`,
      kind: "image",
      source,
      concept:
        check.issues && check.issues.length > 0
          ? check.issues.slice(0, 2).join(" · ")
          : "All visual & runtime checks passed.",
      traits: [
        check.mode === "dark" ? "Dark" : "Light",
        check.passed ? "PASS" : "FAIL",
        ...(check.inspector ? [`${check.inspector.grade}`] : []),
      ],
      toneMetrics: {
        ...(typeof score === "number" ? { score } : {}),
        ...(check.inspector?.grade ? { grade: check.inspector.grade } : {}),
        mustCount,
        ...(check.mode ? { mode: check.mode } : {}),
      },
    });
  }

  if (candidates.length === 0) return null;
  return {
    baseDir: dirPath,
    manifest: {
      schemaVersion: 1,
      project: `Verify Report · ${parsed.url ?? path.basename(dirPath)}`,
      brief: `Generated from ${path.relative(process.cwd(), reportPath) || reportPath}`,
      candidates,
    },
  };
}

function buildThemesOrModeCandidates(
  htmlFile: string,
  options: BuildCompareOptions,
  used: Map<string, number>
): { data: Record<string, unknown>; inputs: Map<string, number> } {
  const resolved = path.resolve(htmlFile);
  const title =
    extractHtmlTitle(readFileSync(resolved, "utf8")) ??
    path.basename(resolved, path.extname(resolved));
  const rawCanvas = (options.canvas || "sand").trim().toLowerCase();
  const canvas: ToneCanvasId =
    rawCanvas === "sand" ||
    rawCanvas === "neutral" ||
    rawCanvas === "slate" ||
    rawCanvas === "paper"
      ? rawCanvas
      : "sand";

  const themeList = options.themes
    ? options.themes
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean)
    : [];
  const modeList: Array<"light" | "dark"> =
    options.mode === "both" ? ["light", "dark"] : options.mode ? [options.mode] : ["light"];

  const candidates: EmbeddedCandidate[] = [];
  const effectiveThemes = themeList.length > 0 ? themeList : [""];

  for (const accent of effectiveThemes) {
    for (const mode of modeList) {
      let injectHeadHtml = "";
      let palette: string[] | undefined;
      let copyCommand: string | undefined;
      let label = title;

      if (accent) {
        const derived = deriveToneOklchTheme({ accent, canvas, font: "misans" });
        const vars = mode === "dark" ? derived.darkVars : derived.lightVars;
        injectHeadHtml = `<style data-tone-compare-theme="${escapeAttrValue(accent)}">${derived.css.replace(/<\/style/gi, "<\\/style")}</style>`;
        palette = [
          vars["--tone-bg"],
          vars["--tone-bg-surface"],
          vars["--tone-ink"],
          vars["--tone-primary"],
          vars["--tone-accent"],
        ].filter((v): v is string => typeof v === "string" && v.startsWith("#"));
        copyCommand = `node ~/.agents/skills/tone-ui/scripts/tone.mjs theme --accent ${JSON.stringify(accent)} --canvas ${canvas} --out src/styles/tone-theme-override.css`;
        label = modeList.length > 1 ? `${accent} (${mode})` : accent;
      } else {
        label = `${title} (${mode === "dark" ? "Dark" : "Light"})`;
      }

      const content = prepareHtmlCandidate(resolved, {
        interactive: false,
        used,
        injectHeadHtml,
        forceMode: options.mode ? mode : undefined,
      });

      const id = safeFileStem(
        [accent || "default", modeList.length > 1 ? mode : ""].filter(Boolean).join("-"),
        `cand-${candidates.length + 1}`
      ).toLowerCase();

      candidates.push({
        id,
        name: label,
        kind: "html",
        content,
        sourceLabel: path.basename(resolved),
        baseline: candidates.length === 0 && !accent && mode === "light",
        interactive: false,
        ...(palette && palette.length > 0 ? { palette } : {}),
        traits: [
          ...(accent ? [`accent:${accent}`, `canvas:${canvas}`] : []),
          mode === "dark" ? "Dark" : "Light",
        ],
        toneMetrics: {
          mode,
          ...(accent ? { themePreset: accent } : {}),
          ...(copyCommand ? { copyCommand } : {}),
        },
      });
    }
  }

  const data: Record<string, unknown> = {
    schemaVersion: 1,
    project:
      options.project ||
      (themeList.length > 0 ? `${title} · Theme Compare` : `${title} · Light / Dark`),
    ...(options.brief ? { brief: options.brief } : {}),
    ...(options.round ? { round: options.round } : {}),
    ...(options.lang ? { lang: options.lang } : {}),
    candidates,
  };
  data.fingerprint = createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 24);
  return { data, inputs: used };
}

function loadAndValidateManifest(
  raw: ToneCompareManifest,
  baseDir: string,
  extraInputs: string[],
  options: { allowOutsideBaseDir?: boolean } = {}
): { data: Record<string, unknown>; inputs: Map<string, number>; warnings: string[] } {
  const problems: string[] = [];
  const warnings: string[] = [];
  const inputs = new Map<string, number>(extraInputs.map((p) => [path.resolve(p), 0]));

  const attempt = <T>(fn: () => T): T | undefined => {
    try {
      return fn();
    } catch (err) {
      problems.push(err instanceof Error ? err.message : String(err));
      return undefined;
    }
  };

  if (raw.schemaVersion !== undefined && raw.schemaVersion !== 1) {
    problems.push("manifest.schemaVersion must be 1.");
  }

  const data: Record<string, unknown> = { schemaVersion: 1 };
  if (raw.project) data.project = raw.project.trim();
  if (raw.brief) data.brief = raw.brief.trim();
  if (raw.round) data.round = raw.round.trim();
  if (raw.lang !== undefined) {
    if (raw.lang !== "zh" && raw.lang !== "en") {
      problems.push('manifest.lang must be "zh" or "en".');
    } else {
      data.lang = raw.lang;
    }
  }

  if (raw.serve !== undefined) {
    if (!raw.serve || typeof raw.serve !== "object") {
      problems.push("manifest.serve must be an object with a non-empty command.");
    } else {
      if (typeof raw.serve.command !== "string" || !raw.serve.command.trim()) {
        problems.push("serve.command must be a non-empty string.");
      }
      if (raw.serve.cwd !== undefined && !path.isAbsolute(raw.serve.cwd)) {
        problems.push("serve.cwd must be an absolute path.");
      }
      if (raw.serve.url !== undefined) {
        attempt(() => validateLocalUrl(raw.serve!.url!, "serve.url"));
      }
      data.serve = raw.serve;
    }
  }

  const rawCandidates = Array.isArray(raw.candidates) ? raw.candidates : [];
  if (rawCandidates.length === 0) {
    problems.push("manifest.candidates must contain at least one candidate.");
  }

  const defaultViewport =
    raw.nativeViewport !== undefined
      ? attempt(() => parseNativeViewport(raw.nativeViewport, "manifest."))
      : undefined;

  const seenIds = new Set<string>();
  const outputCandidates: EmbeddedCandidate[] = [];

  rawCandidates.forEach((cand, idx) => {
    if (!cand || typeof cand !== "object") {
      problems.push(`Candidate #${idx + 1} must be an object.`);
      return;
    }
    const beforeErrors = problems.length;
    let id = cand.id?.trim();
    if (!id) {
      id = `candidate-${idx + 1}`;
      let suffix = 2;
      while (seenIds.has(id)) id = `candidate-${idx + 1}-${suffix++}`;
    } else if (!/^[a-z0-9][a-z0-9_-]{0,63}$/.test(id)) {
      problems.push(
        `Candidate id "${id}" is invalid; use lowercase letters, digits, hyphens, and underscores.`
      );
    } else if (seenIds.has(id)) {
      problems.push(`Duplicate candidate id "${id}".`);
    }
    if (id) seenIds.add(id);

    const where = `Candidate ${id ?? `#${idx + 1}`}: `;
    const kind = cand.kind ?? "html";
    if (kind !== "html" && kind !== "image" && kind !== "url") {
      problems.push(`${where}kind must be "html", "image", or "url".`);
      return;
    }

    const baseline = Boolean(cand.baseline);
    const interactive = Boolean(cand.interactive);
    if (interactive && kind !== "html") {
      problems.push(`${where}interactive is only supported for "html" candidates.`);
    }

    const viewport =
      cand.nativeViewport !== undefined
        ? attempt(() => parseNativeViewport(cand.nativeViewport, where))
        : defaultViewport;
    const colors =
      cand.palette !== undefined ? attempt(() => extractPalette(cand.palette, where)) : undefined;

    let content = "";
    let sourceLabel = "";
    let inferredTitle: string | null = null;

    if (kind === "url") {
      const validUrl = attempt(() => {
        if (!cand.url?.trim()) throw new Error(`${where}url is required for kind="url".`);
        return validateLocalUrl(cand.url.trim(), `${where}url`);
      });
      if (validUrl) {
        content = validUrl;
        sourceLabel = validUrl;
      }
    } else {
      const srcPath = attempt(() => {
        if (!cand.source?.trim()) throw new Error(`${where}source is required.`);
        if (options.allowOutsideBaseDir) {
          const direct = path.resolve(baseDir, cand.source.trim());
          if (existsSync(direct) && statSync(direct).isFile()) return direct;
        }
        const resolved = resolveLocalRef(cand.source.trim(), baseDir, baseDir);
        if (!resolved) throw new Error(`${where}source must point to a local file.`);
        return resolved;
      });
      if (srcPath) {
        if (!inputs.has(srcPath)) inputs.set(srcPath, 0);
        sourceLabel = path.basename(srcPath);
        if (kind === "html") {
          const embedded = attempt(() =>
            prepareHtmlCandidate(srcPath, { interactive, used: inputs })
          );
          if (embedded !== undefined) {
            content = embedded;
            inferredTitle = extractHtmlTitle(readFileSync(srcPath, "utf8"));
          }
        } else {
          const dataUrl = attempt(() => {
            const bytes = readBoundedAsset(srcPath, inputs);
            const mime = sniffImageMime(bytes, path.basename(srcPath));
            return `data:${mime};base64,${bytes.toString("base64")}`;
          });
          if (dataUrl !== undefined) content = dataUrl;
        }
      }
    }

    if (problems.length > beforeErrors) return;

    outputCandidates.push({
      id: id!,
      name:
        cand.name?.trim() ||
        inferredTitle ||
        path.basename(sourceLabel, path.extname(sourceLabel)) ||
        `Candidate ${idx + 1}`,
      kind,
      content,
      sourceLabel,
      baseline,
      interactive,
      ...(cand.concept?.trim() ? { concept: cand.concept.trim() } : {}),
      ...(cand.typography?.trim() ? { typography: cand.typography.trim() } : {}),
      ...(colors ? { palette: colors } : {}),
      ...(cand.traits?.length ? { traits: cand.traits } : {}),
      ...(viewport ? { nativeViewport: viewport } : {}),
      ...(cand.toneMetrics ? { toneMetrics: cand.toneMetrics } : {}),
    });
  });

  if (outputCandidates.filter((c) => c.baseline).length > 1) {
    problems.push("At most one candidate may have baseline: true.");
  }
  if (problems.length > 0) {
    throw new CompareManifestError(problems);
  }

  // Keep baseline candidate first
  outputCandidates.sort((a, b) => Number(b.baseline) - Number(a.baseline));
  data.candidates = outputCandidates;
  data.fingerprint = createHash("sha256").update(JSON.stringify(data)).digest("hex").slice(0, 24);

  if (outputCandidates.some((c) => c.kind === "url") && !data.serve) {
    warnings.push(
      'Manifest contains live "url" candidates without top-level "serve" instructions.'
    );
  }
  return { data, inputs, warnings };
}

export async function buildComparePage(options: BuildCompareOptions): Promise<BuildCompareResult> {
  if (!options.inputs || options.inputs.length === 0) {
    throw new Error(
      "Usage: tone.mjs compare <dir|manifest.json|files...> [--themes obsidian,terracotta] [--mode light|dark|both] [--baseline <file>] [--out <file>] [--force]"
    );
  }

  const resolvedInputs = options.inputs.map((inp) => path.resolve(process.cwd(), inp));
  const warnings: string[] = [];
  let data: Record<string, unknown>;
  let usedInputs: Map<string, number>;
  let defaultOutputDir: string;

  if (options.themes || options.mode) {
    if (resolvedInputs.length !== 1) {
      throw new Error(
        "--themes and --mode require a single HTML file (or directory with index.html)."
      );
    }
    let target = resolvedInputs[0]!;
    if (!existsSync(target)) throw new Error(`Input not found: ${options.inputs[0]}`);
    if (statSync(target).isDirectory()) {
      target = path.join(target, "index.html");
      if (!existsSync(target)) throw new Error(`index.html not found inside ${options.inputs[0]}`);
    }
    if (!/\.html?$/i.test(target)) {
      throw new Error("--themes / --mode only support HTML input files.");
    }
    defaultOutputDir = path.resolve(process.cwd(), ".tone/compare");
    const built = buildThemesOrModeCandidates(target, options, new Map<string, number>());
    data = built.data;
    usedInputs = built.inputs;
  } else if (resolvedInputs.length === 1) {
    const single = resolvedInputs[0]!;
    if (!existsSync(single)) throw new Error(`Input not found: ${options.inputs[0]}`);
    const st = statSync(single);

    if (st.isDirectory()) {
      defaultOutputDir = single;
      const manifestPath = path.join(single, "manifest.json");
      const verifyBuilt = !existsSync(manifestPath) ? buildFromVerifyDir(single) : null;
      if (existsSync(manifestPath)) {
        let raw: ToneCompareManifest;
        try {
          raw = JSON.parse(readFileSync(manifestPath, "utf8")) as ToneCompareManifest;
        } catch (err) {
          throw new Error(
            `Invalid JSON in manifest ${manifestPath}: ${err instanceof Error ? err.message : String(err)}`,
            { cause: err }
          );
        }
        const loaded = loadAndValidateManifest(raw, single, [manifestPath]);
        data = loaded.data;
        usedInputs = loaded.inputs;
        warnings.push(...loaded.warnings);
      } else if (verifyBuilt) {
        const loaded = loadAndValidateManifest(verifyBuilt.manifest, verifyBuilt.baseDir, [
          path.join(single, "report.json"),
        ]);
        data = loaded.data;
        usedInputs = loaded.inputs;
        warnings.push(...loaded.warnings);
      } else {
        const files = readdirSync(single, { withFileTypes: true })
          .filter(
            (e) =>
              e.isFile() &&
              /\.(?:html?|png|jpe?g|webp)$/i.test(e.name) &&
              e.name.toLowerCase() !== "compare.html" &&
              e.name.toLowerCase() !== "style-explorer.html"
          )
          .map((e) => path.join(single, e.name))
          .sort();
        if (files.length === 0) {
          throw new Error(`No HTML or image candidates found in directory: ${single}`);
        }
        const baselineAbs = options.baseline ? path.resolve(process.cwd(), options.baseline) : null;
        if (baselineAbs && !existsSync(baselineAbs)) {
          throw new Error(`Baseline file not found: ${options.baseline}`);
        }
        const candidateFiles =
          baselineAbs && !files.some((f) => path.resolve(f) === baselineAbs)
            ? [baselineAbs, ...files]
            : files;
        const raw: ToneCompareManifest = {
          schemaVersion: 1,
          project: options.project || path.basename(single),
          brief: options.brief,
          round: options.round,
          lang: options.lang,
          candidates: candidateFiles.map((file) => ({
            source: file,
            kind: /\.html?$/i.test(file) ? "html" : "image",
            baseline: baselineAbs !== null && path.resolve(file) === baselineAbs,
          })),
        };
        const loaded = loadAndValidateManifest(raw, single, [], { allowOutsideBaseDir: true });
        data = loaded.data;
        usedInputs = loaded.inputs;
        warnings.push(...loaded.warnings);
      }
    } else if (/\.json$/i.test(single)) {
      defaultOutputDir = path.dirname(single);
      let raw: ToneCompareManifest;
      try {
        raw = JSON.parse(readFileSync(single, "utf8")) as ToneCompareManifest;
      } catch (err) {
        throw new Error(
          `Invalid JSON in manifest ${single}: ${err instanceof Error ? err.message : String(err)}`,
          { cause: err }
        );
      }
      const loaded = loadAndValidateManifest(raw, path.dirname(single), [single]);
      data = loaded.data;
      usedInputs = loaded.inputs;
      warnings.push(...loaded.warnings);
    } else {
      defaultOutputDir = path.dirname(single);
      const baselineAbs = options.baseline ? path.resolve(process.cwd(), options.baseline) : null;
      if (baselineAbs && !existsSync(baselineAbs)) {
        throw new Error(`Baseline file not found: ${options.baseline}`);
      }
      const singleList =
        baselineAbs && path.resolve(single) !== baselineAbs ? [baselineAbs, single] : [single];
      const raw: ToneCompareManifest = {
        schemaVersion: 1,
        project: options.project,
        brief: options.brief,
        round: options.round,
        lang: options.lang,
        candidates: singleList.map((file) => ({
          source: file,
          kind: /\.html?$/i.test(file) ? "html" : "image",
          baseline: baselineAbs !== null && path.resolve(file) === baselineAbs,
        })),
      };
      const loaded = loadAndValidateManifest(raw, path.dirname(single), [], {
        allowOutsideBaseDir: true,
      });
      data = loaded.data;
      usedInputs = loaded.inputs;
      warnings.push(...loaded.warnings);
    }
  } else {
    defaultOutputDir = path.resolve(process.cwd(), ".tone/compare");
    const baselineAbs = options.baseline ? path.resolve(process.cwd(), options.baseline) : null;
    if (baselineAbs && !existsSync(baselineAbs)) {
      throw new Error(`Baseline file not found: ${options.baseline}`);
    }
    const multiFiles =
      baselineAbs && !resolvedInputs.some((f) => path.resolve(f) === baselineAbs)
        ? [baselineAbs, ...resolvedInputs]
        : resolvedInputs;
    const raw: ToneCompareManifest = {
      schemaVersion: 1,
      project: options.project || "Tone UI Comparison",
      brief: options.brief,
      round: options.round,
      lang: options.lang,
      candidates: multiFiles.map((file) => ({
        source: file,
        kind: /\.html?$/i.test(file) ? "html" : "image",
        baseline: baselineAbs !== null && path.resolve(file) === baselineAbs,
      })),
    };
    const loaded = loadAndValidateManifest(raw, process.cwd(), [], {
      allowOutsideBaseDir: true,
    });
    data = loaded.data;
    usedInputs = loaded.inputs;
    warnings.push(...loaded.warnings);
  }

  const outputPath = options.output
    ? path.resolve(process.cwd(), options.output)
    : path.join(defaultOutputDir, "compare.html");

  if (usedInputs.has(outputPath)) {
    throw new Error(`Refusing to overwrite input asset with compare output: ${outputPath}`);
  }

  const template = getCompareTemplate(options.templateOverride);
  if (template.split(DATA_MARKER).length !== 2) {
    throw new Error("Compare template is missing unique data marker.");
  }
  if (template.split(CONNECT_CSP).length !== 2) {
    throw new Error("Compare template is missing unique CSP connect-src marker.");
  }

  const origins = new Set<string>();
  const cands = (data.candidates as EmbeddedCandidate[]) ?? [];
  for (const cand of cands) {
    if (cand.kind === "url") {
      const parsed = new URL(cand.content);
      // Normalize IPv6 loopback for browser CSP source lists
      const host =
        parsed.hostname === "[::1]" || parsed.hostname === "::1"
          ? "localhost"
          : parsed.hostname.toLowerCase();
      const port = parsed.port ? `:${parsed.port}` : "";
      origins.add(`${parsed.protocol}//${host}${port}`);
    }
  }
  const connectCsp =
    origins.size > 0
      ? `connect-src ${[...origins].sort((a, b) => a.localeCompare(b)).join(" ")}`
      : CONNECT_CSP;
  const payload = JSON.stringify(data)
    .replace(/</g, "\\u003c")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");

  const finalHtml = template
    .replace(CONNECT_CSP, () => connectCsp)
    .replace(DATA_MARKER, () => payload);

  const workdirInfo = await ensureToneWorkdirForPath(outputPath);
  if (workdirInfo?.warning) {
    warnings.push(workdirInfo.warning);
  }

  let writtenPath = outputPath;
  if (options.force) {
    await atomicWriteFile(outputPath, finalHtml);
  } else {
    writtenPath = await writeUniqueFile(outputPath, finalHtml, {
      explicit: Boolean(options.output),
      force: false,
    });
  }

  return {
    output: writtenPath,
    candidates: cands.length,
    fingerprint: typeof data.fingerprint === "string" ? data.fingerprint : "",
    bytes: Buffer.byteLength(finalHtml, "utf8"),
    warnings,
  };
}
