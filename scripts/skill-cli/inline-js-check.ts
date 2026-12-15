/* ==========================================================================
 * Tone UI Skill CLI — Zero-Execution HTML Inline <script> Syntax Checker
 *
 * Absorbed from oil-ui's check_inline_js.py, ported to zero-dependency Node:
 *   - Skips HTML comments, <template> subtrees, raw-text elements (textarea,
 *     title, style, noscript, iframe, xmp, noembed, noframes), external scripts
 *     with `src`, and non-JS data blocks (application/json, importmap, etc.)
 *   - Classic scripts are compiled (never executed) with `new vm.Script()` so
 *     browser classic grammar is enforced (rejects top-level `return`, unlike
 *     Node's CommonJS `--check`)
 *   - Module scripts are syntax-checked via `node --input-type=module --check`
 *     under an allowlisted env, with error line numbers mapped back to exact
 *     1-based HTML line coordinates.
 * ========================================================================== */

import { spawnSync } from "node:child_process";
import process from "node:process";
import vm from "node:vm";
import { buildSafeEnv } from "./update-check.ts";

export interface InlineScriptBlock {
  startLine: number;
  kind: "classic" | "module";
  source: string;
}

export interface InlineScriptSyntaxError {
  line: number;
  kind: "classic" | "module";
  message: string;
}

const RAW_TEXT_TAGS = new Set([
  "textarea",
  "title",
  "style",
  "noscript",
  "iframe",
  "xmp",
  "noembed",
  "noframes",
]);

const EXECUTABLE_JS_MIME_RE = /^(?:text|application)\/(?:x-)?(?:java|ecma)script$/i;

function countNewlines(text: string, from: number, to: number): number {
  let count = 0;
  for (let i = from; i < to; i++) {
    if (text.charCodeAt(i) === 10) count++;
  }
  return count;
}

function parseAttributes(attrText: string): Record<string, string> {
  const attrs: Record<string, string> = {};
  const attrRe = /([^\s=/>]+)(?:\s*=\s*(?:"([^"]*)"|'([^']*)'|([^\s"'=<>`]+)))?/g;
  let match: RegExpExecArray | null;
  while ((match = attrRe.exec(attrText)) !== null) {
    const key = match[1]!.toLowerCase();
    const val = match[2] ?? match[3] ?? match[4] ?? "";
    attrs[key] = val;
  }
  return attrs;
}

function findTagEnd(html: string, start: number): number {
  let quote: string | null = null;
  for (let i = start; i < html.length; i++) {
    const ch = html[i]!;
    if (quote) {
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
    } else if (ch === ">") {
      return i;
    }
  }
  return -1;
}

/**
 * Extracts executable inline `<script>` blocks from an HTML string with accurate
 * 1-based line numbers for each block body start.
 */
export function extractInlineScripts(html: string): InlineScriptBlock[] {
  const clean = html.startsWith("\uFEFF") ? html.slice(1) : html;
  const blocks: InlineScriptBlock[] = [];
  let line = 1;
  let pos = 0;
  let templateDepth = 0;

  while (pos < clean.length) {
    const lt = clean.indexOf("<", pos);
    if (lt < 0) break;
    line += countNewlines(clean, pos, lt);

    // HTML comment
    if (clean.startsWith("<!--", lt)) {
      const endComment = clean.indexOf("-->", lt + 4);
      const next = endComment < 0 ? clean.length : endComment + 3;
      line += countNewlines(clean, lt, next);
      pos = next;
      continue;
    }

    // Doctype or CDATA
    if (clean.startsWith("<!", lt) || clean.startsWith("<?", lt)) {
      const gt = clean.indexOf(">", lt + 2);
      const next = gt < 0 ? clean.length : gt + 1;
      line += countNewlines(clean, lt, next);
      pos = next;
      continue;
    }

    const tagMatch = /^<(\/?)([a-zA-Z][a-zA-Z0-9:-]*)/.exec(clean.slice(lt));
    if (!tagMatch) {
      pos = lt + 1;
      continue;
    }

    const isClose = tagMatch[1] === "/";
    const tagName = tagMatch[2]!.toLowerCase();
    const tagEnd = findTagEnd(clean, lt + tagMatch[0].length);
    if (tagEnd < 0) break;

    const attrText = clean.slice(lt + tagMatch[0].length, tagEnd);
    const selfClosing = !isClose && /\/\s*$/.test(attrText);
    const bodyStart = tagEnd + 1;
    const tagLines = countNewlines(clean, lt, bodyStart);
    line += tagLines;

    if (tagName === "template") {
      if (isClose) {
        templateDepth = Math.max(0, templateDepth - 1);
      } else if (!selfClosing) {
        templateDepth++;
      }
      pos = bodyStart;
      continue;
    }

    if (!isClose && !selfClosing && (RAW_TEXT_TAGS.has(tagName) || tagName === "script")) {
      const closeRe = new RegExp(`</${tagName}\\s*>`, "gi");
      closeRe.lastIndex = bodyStart;
      const closeMatch = closeRe.exec(clean);
      const contentEnd = closeMatch ? closeMatch.index : clean.length;
      const nextPos = closeMatch ? closeMatch.index + closeMatch[0].length : clean.length;

      if (tagName === "script" && templateDepth === 0) {
        const attrs = parseAttributes(attrText);
        if (!("src" in attrs)) {
          const rawType = (attrs.type ?? "").split(";", 1)[0]!.trim().toLowerCase();
          const isModule = rawType === "module";
          const isClassic = rawType === "" || EXECUTABLE_JS_MIME_RE.test(rawType);
          const body = clean.slice(bodyStart, contentEnd);
          if ((isModule || isClassic) && body.trim().length > 0) {
            blocks.push({
              startLine: line,
              kind: isModule ? "module" : "classic",
              source: body,
            });
          }
        }
      }

      line += countNewlines(clean, bodyStart, nextPos);
      pos = nextPos;
      continue;
    }

    pos = bodyStart;
  }

  return blocks;
}

export function checkHtmlInlineScripts(
  html: string,
  filePath = "inline.html"
): { blockCount: number; errors: InlineScriptSyntaxError[] } {
  const blocks = extractInlineScripts(html);
  const errors: InlineScriptSyntaxError[] = [];

  for (const block of blocks) {
    if (block.kind === "classic") {
      try {
        // Compile only — never run. Enforces browser classic script grammar (rejects top-level return).
        const compiled = new vm.Script(block.source, {
          filename: filePath,
          lineOffset: block.startLine - 1,
        });
        void compiled;
      } catch (error) {
        const err = error instanceof Error ? error : new Error(String(error));
        const stackFirst = err.stack?.split("\n")[0] ?? "";
        const lineMatch = /:(\d+)$/.exec(stackFirst);
        const line = lineMatch ? Number.parseInt(lineMatch[1]!, 10) : block.startLine;
        const message = err.name === "SyntaxError" ? `SyntaxError: ${err.message}` : err.message;
        errors.push({ line, kind: "classic", message });
      }
    } else {
      const res = spawnSync(process.execPath, ["--input-type=module", "--check"], {
        input: block.source,
        encoding: "utf8",
        timeout: 10_000,
        env: buildSafeEnv(),
      });
      if (res.status !== 0) {
        const stderr = res.stderr || "";
        const loc = /^(?:\[stdin\]|evalmachine\.<anonymous>):(\d+)/m.exec(stderr);
        const line = loc ? block.startLine + Number.parseInt(loc[1]!, 10) - 1 : block.startLine;
        const msgLine =
          stderr.split(/\r?\n/).find((l) => l.startsWith("SyntaxError:")) ||
          stderr.trim().slice(0, 200) ||
          "Module syntax check failed";
        errors.push({ line, kind: "module", message: msgLine });
      }
    }
  }

  return { blockCount: blocks.length, errors };
}
