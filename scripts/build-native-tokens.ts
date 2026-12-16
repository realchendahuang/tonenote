import { mkdirSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import StyleDictionary from "style-dictionary";
import { parseColor } from "../packages/core/src/color.ts";
import {
  extractCssVariablesByMode,
  resolveColorMixExpressions,
} from "../packages/core/src/dtcg.ts";
import { parsePxOrCalc } from "../packages/core/src/export-native/shared.ts";
import { oklchToHex } from "../packages/core/src/theme-engine.ts";
import { resolveCssVarValue } from "../packages/core/src/token-extractor.ts";
import { isDirectExecution } from "./_shared/fs.ts";

const ROOT = resolve(import.meta.dirname, "..");
const TOKENS_CSS_PATH = resolve(ROOT, "registry/systems/brands/tone/tokens.css");
const OUT_DIR = resolve(ROOT, "apps/web/public/r/tone/tokens-sd/");

interface TokenLeaf {
  $value: string;
  $type: string;
}

type TokenGroupTree = Record<string, Record<string, TokenLeaf>>;

function inferTokenType(name: string, value: string): string {
  const trimmed = value.trim();
  if (/^(?:#[0-9a-f]{3,8}|rgba?\([^)]+\)|hsla?\([^)]+\)|oklch\([^)]+\))$/i.test(trimmed)) {
    return "color";
  }
  if (/^-?\d+(?:\.\d+)?(?:px|rem|em)$/i.test(trimmed)) {
    return "dimension";
  }
  if (/^cubic-bezier\(/i.test(trimmed)) return "cubicBezier";
  if (/^\d+(?:\.\d+)?(?:ms|s)$/i.test(trimmed)) return "duration";
  if (name.includes("shadow")) return "shadow";
  if (name.includes("font") && !name.includes("size")) return "fontFamily";
  return "other";
}

/**
 * Converts CSS `oklch(L C H [/ A])` colors to sRGB `#rrggbb` or `rgba(r, g, b, a)`
 * so Style Dictionary's `ios-swift` and `compose` color transforms never emit invalid color calls.
 */
export function normalizeStyleDictionaryColor(value: string): string {
  const trimmed = value.trim();
  const m =
    /^oklch\(\s*([\d.]+)(%?)\s+([\d.]+)\s+([\d.]+)(?:deg)?(?:\s*\/\s*([\d.]+)(%?))?\s*\)$/i.exec(
      trimmed
    );
  if (!m) return trimmed;
  const lRaw = Number.parseFloat(m[1]!);
  const l = m[2] === "%" ? lRaw / 100 : lRaw;
  const c = Number.parseFloat(m[3]!);
  const h = Number.parseFloat(m[4]!);
  if (!Number.isFinite(l) || !Number.isFinite(c) || !Number.isFinite(h)) {
    return trimmed;
  }
  const hex = oklchToHex(l, c, h);
  if (m[5] !== undefined) {
    const aRaw = Number.parseFloat(m[5]);
    const alpha = Math.max(0, Math.min(1, m[6] === "%" ? aRaw / 100 : aRaw));
    if (Number.isFinite(alpha) && alpha < 0.999) {
      const rgb = parseColor(hex);
      if (rgb) {
        return `rgba(${rgb.r}, ${rgb.g}, ${rgb.b}, ${Number(alpha.toFixed(4))})`;
      }
    }
  }
  return hex;
}

export function resolveTokenValue(
  _rawName: string,
  rawValue: string,
  map: Map<string, string>
): string | null {
  const expanded = resolveColorMixExpressions(resolveCssVarValue(rawValue, map)).trim();
  if (!expanded || expanded.includes("var(")) return null;

  // Evaluate static calc()/max()/min()/clamp() dimensions into concrete px for Style Dictionary platforms
  if (/^(?:calc|max|min|clamp)\(/i.test(expanded)) {
    const px = parsePxOrCalc(expanded, map, Number.NaN);
    if (!Number.isNaN(px)) {
      return `${px}px`;
    }
  }
  return normalizeStyleDictionaryColor(expanded);
}

/**
 * Computes every `--tone-*` token whose resolved value differs in dark mode —
 * including alias tokens defined only in `:root` whose referenced `--tone-*` target changed in `.dark`.
 */
export function buildDarkDeltaMap(
  lightMap: Map<string, string>,
  darkMap: Map<string, string>
): Map<string, string> {
  const darkDeltaMap = new Map<string, string>();
  for (const [cssVar, rawDark] of darkMap.entries()) {
    if (!cssVar.startsWith("--tone-")) continue;
    const rawName = cssVar.slice("--tone-".length);
    const resolvedDark = resolveTokenValue(rawName, rawDark, darkMap);
    const rawLight = lightMap.get(cssVar);
    const resolvedLight = rawLight ? resolveTokenValue(rawName, rawLight, lightMap) : null;
    if (resolvedDark && resolvedDark !== resolvedLight) {
      darkDeltaMap.set(cssVar, resolvedDark);
    }
  }
  return darkDeltaMap;
}

function buildTokenTree(entries: Map<string, string>, lookup: Map<string, string>): TokenGroupTree {
  const tree: TokenGroupTree = {};
  for (const [cssVar, rawValue] of entries.entries()) {
    if (!cssVar.startsWith("--tone-")) continue;
    const rawName = cssVar.slice("--tone-".length);
    const resolved = resolveTokenValue(rawName, rawValue, lookup);
    if (!resolved) continue;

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
  const { light: lightMap, dark: darkOverrides } = extractCssVariablesByMode(css);
  const darkMap = new Map<string, string>(lightMap);
  for (const [k, v] of darkOverrides.entries()) {
    darkMap.set(k, v);
  }

  const lightTree = buildTokenTree(lightMap, lightMap);
  const darkDeltaMap = buildDarkDeltaMap(lightMap, darkMap);
  const darkTree = buildTokenTree(darkDeltaMap, darkMap);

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

if (isDirectExecution(import.meta.url)) {
  await main();
}
