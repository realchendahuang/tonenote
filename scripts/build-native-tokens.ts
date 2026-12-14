import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import StyleDictionary from "style-dictionary";

const ROOT = resolve(import.meta.dirname, "..");
const TOKENS_CSS_PATH = resolve(ROOT, "registry/systems/brands/tone/tokens.css");
const OUT_DIR = resolve(ROOT, "apps/web/public/_r/tone/tokens-sd/");

interface TokenLeaf {
  $value: string;
  $type: string;
}

type TokenGroupTree = Record<string, Record<string, TokenLeaf>>;

function inferTokenType(name: string, value: string): string {
  const trimmed = value.trim();
  if (/^(?:#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\))$/i.test(trimmed)) {
    return "color";
  }
  if (/^-?\d+(?:\.\d+)?(?:px|rem|em)$/i.test(trimmed)) {
    return "dimension";
  }
  if (name.includes("shadow")) return "shadow";
  if (name.includes("font")) return "fontFamily";
  return "other";
}

function stripCssComments(css: string): string {
  return css.replace(/\/\*[\s\S]*?\*\//g, "");
}

/**
 * Extracts all top-level CSS rule blocks (ignoring nested @media/@supports blocks)
 * matching a selector predicate.
 */
function extractTopLevelBlockVars(
  css: string,
  selectorMatches: (selector: string) => boolean
): Record<string, string> {
  const clean = stripCssComments(css);
  const vars: Record<string, string> = {};
  let i = 0;
  const len = clean.length;

  while (i < len) {
    const braceIdx = clean.indexOf("{", i);
    if (braceIdx === -1) break;

    const rawHeader = clean.slice(i, braceIdx).trim();
    // Walk to matching closing brace
    let depth = 1;
    let cursor = braceIdx + 1;
    while (cursor < len && depth > 0) {
      const ch = clean[cursor];
      if (ch === "{") depth++;
      else if (ch === "}") depth--;
      cursor++;
    }

    const body = clean.slice(braceIdx + 1, cursor - 1);
    i = cursor;

    // Recurse into @layer blocks; skip @media/@supports/@keyframes/@font-face
    if (/^@layer\b/i.test(rawHeader)) {
      Object.assign(vars, extractTopLevelBlockVars(body, selectorMatches));
      continue;
    }
    if (rawHeader.startsWith("@")) continue;

    if (selectorMatches(rawHeader)) {
      const declRe = /--tone-([a-z0-9-]+)\s*:\s*([^;]+);/gi;
      for (const match of body.matchAll(declRe)) {
        const rawName = match[1]?.trim();
        const rawValue = match[2]?.trim();
        if (rawName && rawValue) {
          vars[rawName] = rawValue;
        }
      }
    }
  }

  return vars;
}

/**
 * Recursively resolves `var(--tone-*)` references against the provided variable table.
 * Returns null if an expression still contains unresolved dynamic CSS functions (e.g. `calc(var(...))`).
 */
function resolveVarReferences(
  rawValue: string,
  lookup: Record<string, string>,
  depth = 0
): string | null {
  if (depth > 8) return null;
  if (!rawValue.includes("var(")) return rawValue;

  let unresolved = false;
  const replaced = rawValue.replace(
    /var\(\s*--tone-([a-z0-9-]+)(?:\s*,\s*([^)]+))?\s*\)/gi,
    (_m, refName: string, fallback?: string) => {
      const target = lookup[refName];
      if (target !== undefined) {
        return target;
      }
      if (fallback !== undefined) {
        return fallback.trim();
      }
      unresolved = true;
      return _m;
    }
  );

  if (unresolved) return null;
  if (replaced.includes("var(")) {
    return resolveVarReferences(replaced, lookup, depth + 1);
  }
  return replaced;
}

function buildTokenTree(vars: Record<string, string>): TokenGroupTree {
  const tree: TokenGroupTree = {};
  for (const [rawName, rawValue] of Object.entries(vars)) {
    const resolved = resolveVarReferences(rawValue, vars);
    if (!resolved || resolved.includes("var(")) continue;

    const parts = rawName.split("-");
    const group = parts[0] ?? "misc";
    const key = parts.length > 1 ? parts.slice(1).join("-") : "base";
    tree[group] ??= {};
    tree[group][key] = {
      $value: resolved,
      $type: inferTokenType(rawName, resolved),
    };
  }
  return tree;
}

function countLeaves(t: TokenGroupTree): number {
  return Object.values(t).reduce((acc, g) => acc + Object.keys(g).length, 0);
}

async function main() {
  const css = readFileSync(TOKENS_CSS_PATH, "utf8");

  const lightVars = extractTopLevelBlockVars(
    css,
    (sel) => /(?:^|,)\s*:root(?:\s|,|$)/.test(sel) && !sel.includes("dark")
  );
  const darkOverrides = extractTopLevelBlockVars(css, (sel) =>
    /(?:^|,)\s*(?:\.dark|\[data-tone-mode="dark"\])(?:\s|,|$)/.test(sel)
  );
  const darkVars: Record<string, string> = { ...lightVars, ...darkOverrides };

  const lightTree = buildTokenTree(lightVars);
  const darkDeltaVars: Record<string, string> = {};
  for (const key of Object.keys(darkOverrides)) {
    const resolvedDark = resolveVarReferences(darkVars[key]!, darkVars);
    const resolvedLight = lightVars[key] ? resolveVarReferences(lightVars[key], lightVars) : null;
    if (resolvedDark && resolvedDark !== resolvedLight) {
      darkDeltaVars[key] = resolvedDark;
    }
  }
  const darkTree = buildTokenTree(darkDeltaVars);

  mkdirSync(OUT_DIR, { recursive: true });

  const sd = new StyleDictionary({
    tokens: {
      tone: {
        light: lightTree,
        dark: darkTree,
      },
    },
    platforms: {
      json: {
        transformGroup: "js",
        buildPath: `${OUT_DIR}/`,
        files: [
          {
            destination: "tokens.flat.json",
            format: "json/flat",
          },
        ],
      },
      iosSwift: {
        transformGroup: "ios-swift",
        buildPath: `${OUT_DIR}/`,
        files: [
          {
            destination: "ToneStyleDictionary.swift",
            format: "ios-swift/enum.swift",
            options: { className: "ToneDesignTokens" },
          },
        ],
      },
      compose: {
        transformGroup: "compose",
        buildPath: `${OUT_DIR}/`,
        files: [
          {
            destination: "ToneStyleDictionary.kt",
            format: "compose/object",
            options: {
              className: "ToneDesignTokens",
              packageName: "com.tonenote.ui.tokens",
            },
          },
        ],
      },
    },
  });

  await sd.buildAllPlatforms();

  const lightCount = countLeaves(lightTree);
  const darkCount = countLeaves(darkTree);

  console.log(
    `[style-dictionary] Built ${lightCount} light + ${darkCount} dark Tone UI tokens into ${OUT_DIR}`
  );
}

await main();
