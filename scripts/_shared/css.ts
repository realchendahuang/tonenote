/* ==========================================================================
 * Shared Lexical CSS Utilities for `scripts/`
 *
 * Replaces fragile raw-regex CSS scanning with quote/comment-aware helpers:
 *   - `stripCssComments`: removes block comments without touching strings
 *   - `extractDeclaredCssVars`: extracts custom property declarations safely
 *   - `extractCssRootAndDarkVars`: extracts `:root` and `.dark` values even
 *     when nested/indented inside `@layer tone.tokens { ... }`
 *   - `hoistTopLevelCssRules`: extracts `@import` and `@property` declarations
 *   - `extractCssBlocksBySelectorPrefix`: brace-balanced block extraction
 * ========================================================================== */

/**
 * Strips CSS block comments while preserving line count and string literals.
 */
export function stripCssComments(css: string): string {
  let out = "";
  let i = 0;
  const n = css.length;
  let quote: '"' | "'" | null = null;

  while (i < n) {
    const ch = css[i]!;
    const next = css[i + 1];

    if (quote) {
      out += ch;
      if (ch === "\\" && i + 1 < n) {
        out += css[i + 1]!;
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }

    if (ch === '"' || ch === "'") {
      quote = ch;
      out += ch;
      i++;
      continue;
    }

    if (ch === "/" && next === "*") {
      i += 2;
      while (i < n && !(css[i] === "*" && css[i + 1] === "/")) {
        if (css[i] === "\n") out += "\n";
        i++;
      }
      i += 2;
      continue;
    }

    out += ch;
    i++;
  }

  return out;
}

/**
 * Extracts all declared CSS custom property names (`--foo: ...`) from a stylesheet
 * after stripping comments so commented-out variables are never treated as declared.
 */
export function extractDeclaredCssVars(css: string, prefix = "--"): Set<string> {
  const clean = stripCssComments(css);
  const vars = new Set<string>();
  const re = /(--[a-zA-Z0-9_-]+)\s*:/g;
  for (const match of clean.matchAll(re)) {
    const name = match[1]!;
    if (name.startsWith(prefix)) {
      vars.add(name);
    }
  }
  return vars;
}

function findMatchingBrace(source: string, openIdx: number): number {
  let depth = 0;
  let quote: '"' | "'" | null = null;
  for (let i = openIdx; i < source.length; i++) {
    const ch = source[i]!;
    if (quote) {
      if (ch === "\\") {
        i++;
        continue;
      }
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      continue;
    }
    if (ch === "{") depth++;
    else if (ch === "}") {
      depth--;
      if (depth === 0) return i;
    }
  }
  return -1;
}

function parseVarDeclarationsInto(blockBody: string, target: Map<string, string>): void {
  const declRe = /(--[a-zA-Z0-9_-]+)\s*:\s*([^;{}]+);/g;
  for (const m of blockBody.matchAll(declRe)) {
    const name = m[1]!;
    const value = m[2]!.replace(/\s+/g, " ").trim();
    if (value) target.set(name, value);
  }
}

/**
 * Extracts custom properties declared inside `:root` (default light mode) and
 * `.dark` / `[data-theme="dark"]` / `[data-tone-mode="dark"]` blocks.
 * Works regardless of whether rules are top-level or nested inside `@layer { ... }`.
 */
export function extractCssRootAndDarkVars(css: string): {
  light: Map<string, string>;
  dark: Map<string, string>;
} {
  const clean = stripCssComments(css);
  const light = new Map<string, string>();
  const dark = new Map<string, string>();

  const walk = (chunk: string): void => {
    let i = 0;
    const n = chunk.length;
    while (i < n) {
      while (i < n && /[\s;}]/.test(chunk[i]!)) i++;
      if (i >= n) break;

      const headerStart = i;
      let quote: '"' | "'" | null = null;
      let foundOpen = -1;
      let foundSemi = -1;
      while (i < n) {
        const ch = chunk[i]!;
        if (quote) {
          if (ch === "\\") {
            i += 2;
            continue;
          }
          if (ch === quote) quote = null;
          i++;
          continue;
        }
        if (ch === '"' || ch === "'") {
          quote = ch;
          i++;
          continue;
        }
        if (ch === "{") {
          foundOpen = i;
          break;
        }
        if (ch === ";") {
          foundSemi = i;
          break;
        }
        i++;
      }

      if (foundSemi >= 0) {
        i = foundSemi + 1;
        continue;
      }
      if (foundOpen < 0) break;

      const closeIdx = findMatchingBrace(chunk, foundOpen);
      if (closeIdx < 0) break;

      const header = chunk.slice(headerStart, foundOpen).replace(/\s+/g, " ").trim();
      const body = chunk.slice(foundOpen + 1, closeIdx);

      if (/^@layer\b/i.test(header)) {
        walk(body);
      } else if (!header.startsWith("@")) {
        const selectors = header
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean);
        const isBaseRoot = selectors.some((sel) => sel === ":root");
        const isBaseDark = selectors.some(
          (sel) =>
            sel === ".dark" ||
            sel === '[data-theme="dark"]' ||
            sel === '[data-tone-mode="dark"]' ||
            sel === '[data-tn-mode="dark"]' ||
            sel === ":root.dark"
        );
        if (isBaseRoot) {
          parseVarDeclarationsInto(body, light);
        } else if (isBaseDark) {
          parseVarDeclarationsInto(body, dark);
        }
      }

      i = closeIdx + 1;
    }
  };

  walk(clean);
  return { light, dark };
}

/**
 * Extracts `@import ...;` and `@property --... { ... }` rules so they remain
 * valid at top-level outside `@layer` wrappers. Comment-aware and brace-balanced.
 */
export function hoistTopLevelCssRules(
  css: string,
  options: { hoistImports?: boolean; hoistProperties?: boolean } = {}
): { imports: string; properties: string; rest: string } {
  const hoistImports = options.hoistImports ?? true;
  const hoistProperties = options.hoistProperties ?? true;

  const imports: string[] = [];
  const properties: string[] = [];
  const keepParts: string[] = [];

  let i = 0;
  let lastKeep = 0;
  const n = css.length;
  let quote: '"' | "'" | null = null;
  let braceDepth = 0;

  while (i < n) {
    const ch = css[i]!;
    if (quote) {
      if (ch === "\\") {
        i += 2;
        continue;
      }
      if (ch === quote) quote = null;
      i++;
      continue;
    }
    if (ch === '"' || ch === "'") {
      quote = ch;
      i++;
      continue;
    }
    if (ch === "/" && css[i + 1] === "*") {
      const endComment = css.indexOf("*/", i + 2);
      i = endComment < 0 ? n : endComment + 2;
      continue;
    }
    if (ch === "{") {
      braceDepth++;
      i++;
      continue;
    }
    if (ch === "}") {
      braceDepth = Math.max(0, braceDepth - 1);
      i++;
      continue;
    }

    if (braceDepth === 0 && ch === "@") {
      if (hoistImports && /^@import\b/i.test(css.slice(i))) {
        let j = i;
        let q: '"' | "'" | null = null;
        while (j < n) {
          const c = css[j]!;
          if (q) {
            if (c === "\\") {
              j += 2;
              continue;
            }
            if (c === q) q = null;
            j++;
            continue;
          }
          if (c === '"' || c === "'") {
            q = c;
            j++;
            continue;
          }
          if (c === ";") {
            j++;
            break;
          }
          j++;
        }
        keepParts.push(css.slice(lastKeep, i));
        imports.push(css.slice(i, j).trim());
        while (j < n && (css[j] === " " || css[j] === "\t" || css[j] === "\r" || css[j] === "\n")) {
          j++;
        }
        lastKeep = j;
        i = j;
        continue;
      }

      if (hoistProperties && /^@property\s+--[a-zA-Z0-9_-]+\s*\{/.test(css.slice(i))) {
        const openBrace = css.indexOf("{", i);
        const closeBrace = openBrace >= 0 ? findMatchingBrace(css, openBrace) : -1;
        if (closeBrace >= 0) {
          keepParts.push(css.slice(lastKeep, i));
          properties.push(css.slice(i, closeBrace + 1).trim());
          let j = closeBrace + 1;
          while (
            j < n &&
            (css[j] === " " || css[j] === "\t" || css[j] === "\r" || css[j] === "\n")
          ) {
            j++;
          }
          lastKeep = j;
          i = j;
          continue;
        }
      }
    }

    i++;
  }

  keepParts.push(css.slice(lastKeep));

  return {
    imports: imports.join("\n"),
    properties: properties.join("\n\n"),
    rest: keepParts.join("").trim(),
  };
}

/**
 * Extracts brace-balanced CSS rule blocks whose selector or at-rule header matches
 * `selectorPrefix` (either a literal string prefix or a `RegExp` matching up to `{`).
 * Uses comment-stripped, string-aware brace matching so `"}"` inside strings cannot truncate blocks.
 *
 * When `selectorPrefix` is a `RegExp`, returns the inner block body (between `{` and `}`);
 * when a string, returns the full rule slice starting at the matched prefix through `}`.
 */
export function extractCssBlocksBySelectorPrefix(
  css: string,
  selectorPrefix: string | RegExp
): string[] {
  const clean = stripCssComments(css);
  const blocks: string[] = [];

  if (selectorPrefix instanceof RegExp) {
    const flags = selectorPrefix.flags.includes("g")
      ? selectorPrefix.flags
      : `${selectorPrefix.flags}g`;
    const re = new RegExp(selectorPrefix.source, flags);
    let m: RegExpExecArray | null;
    while ((m = re.exec(clean)) !== null) {
      const braceStart = clean.indexOf("{", m.index + Math.max(0, m[0].length - 1));
      if (braceStart < 0) continue;
      const braceEnd = findMatchingBrace(clean, braceStart);
      if (braceEnd < 0) break;
      blocks.push(clean.slice(braceStart + 1, braceEnd));
      re.lastIndex = braceEnd + 1;
    }
    return blocks;
  }

  let searchFrom = 0;
  while (searchFrom < clean.length) {
    const idx = clean.indexOf(selectorPrefix, searchFrom);
    if (idx < 0) break;

    // Ensure prefix is not in the middle of an identifier
    const prev = idx > 0 ? clean[idx - 1]! : " ";
    if (/[a-zA-Z0-9_-]/.test(prev)) {
      searchFrom = idx + selectorPrefix.length;
      continue;
    }

    // Find opening `{` before any `;` or `}`
    let braceStart = -1;
    let quote: '"' | "'" | null = null;
    for (let j = idx + selectorPrefix.length; j < clean.length; j++) {
      const ch = clean[j]!;
      if (quote) {
        if (ch === "\\") {
          j++;
          continue;
        }
        if (ch === quote) quote = null;
        continue;
      }
      if (ch === '"' || ch === "'") {
        quote = ch;
        continue;
      }
      if (ch === "{") {
        braceStart = j;
        break;
      }
      if (ch === ";" || ch === "}") {
        break;
      }
    }

    if (braceStart < 0) {
      searchFrom = idx + selectorPrefix.length;
      continue;
    }

    const braceEnd = findMatchingBrace(clean, braceStart);
    if (braceEnd < 0) break;

    blocks.push(clean.slice(idx, braceEnd + 1));
    searchFrom = braceEnd + 1;
  }

  return blocks;
}
