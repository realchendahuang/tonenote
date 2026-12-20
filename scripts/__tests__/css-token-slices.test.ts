import { existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import { extractCssRootAndDarkVars, stripCssComments } from "../_shared/css.ts";
import {
  classifyToneTokenSlice,
  emitToneModularSlices,
  renderGeneratedTokensCss,
  renderToneTokenSlice,
  renderToneTokenSlices,
  renderToneTokenSlicesIndex,
  TONE_STYLE_SLICE_IDS,
  TONE_STYLE_SLICE_SPECS,
  TONE_TOKEN_SLICE_IDS,
  TONE_TOKEN_SLICE_MAX_BYTES,
  TONE_TOKEN_SLICES_INDEX_MAX_BYTES,
  type ToneStyleSlicesIndex,
  type ToneTokenSliceJsonPayload,
  type ToneTokenSlicesIndex,
} from "../build-tokens.ts";

const ROOT = resolve(import.meta.dirname, "../..");
const STYLES_DIR = join(ROOT, "registry/systems/brands/tone/styles");
const HEADERS_PATH = join(ROOT, "apps/web/public/_headers");

/**
 * Verifies quote- and comment-aware balanced `{ ... }` braces in a CSS stylesheet.
 */
function assertBalancedCssBraces(css: string, label: string): void {
  const clean = stripCssComments(css);
  let depth = 0;
  let quote: '"' | "'" | null = null;
  let openCount = 0;
  let closeCount = 0;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]!;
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
    if (ch === "{") {
      depth++;
      openCount++;
    } else if (ch === "}") {
      depth--;
      closeCount++;
      expect(depth, `${label}: unexpected closing brace at index ${i}`).toBeGreaterThanOrEqual(0);
    }
  }

  expect(quote, `${label}: unterminated string literal`).toBeNull();
  expect(depth, `${label}: unclosed CSS braces`).toBe(0);
  expect(openCount, `${label}: expected at least one CSS block`).toBeGreaterThan(0);
  expect(openCount, `${label}: mismatched CSS brace count`).toBe(closeCount);
}

/**
 * Verifies no duplicate custom property declarations exist within any single CSS rule block.
 */
function assertNoDuplicateVarsInBlocks(css: string, label: string): void {
  const clean = stripCssComments(css);
  const stack: Array<{ selector: string; vars: Set<string>; isAtRule: boolean }> = [];
  let tokenStart = 0;
  let quote: '"' | "'" | null = null;

  for (let i = 0; i < clean.length; i++) {
    const ch = clean[i]!;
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
    if (ch === "{") {
      const header = clean.slice(tokenStart, i).replace(/\s+/g, " ").trim();
      stack.push({ selector: header, vars: new Set<string>(), isAtRule: header.startsWith("@") });
      tokenStart = i + 1;
    } else if (ch === ";") {
      const current = stack[stack.length - 1];
      if (current && !current.isAtRule) {
        const decl = clean.slice(tokenStart, i).trim();
        const match = /^(--[a-zA-Z0-9_-]+)\s*:/.exec(decl);
        if (match) {
          const prop = match[1]!;
          expect(
            current.vars.has(prop),
            `${label}: duplicate declaration "${prop}" inside "${current.selector}"`
          ).toBe(false);
          current.vars.add(prop);
        }
      }
      tokenStart = i + 1;
    } else if (ch === "}") {
      stack.pop();
      tokenStart = i + 1;
    }
  }
}

describe("Tone UI Modular CSS & Semantic Token Slices (Zero-Drift SSOT)", () => {
  const tempDirs: string[] = [];

  afterEach(() => {
    for (const dir of tempDirs.splice(0)) {
      rmSync(dir, { recursive: true, force: true });
    }
  });

  it("emits all 6 semantic token slices (CSS + JSON) within strict byte caps and valid syntax", () => {
    expect([...TONE_TOKEN_SLICE_IDS]).toEqual([
      "colors",
      "geometry",
      "typography",
      "elevation",
      "glass",
      "motion",
    ]);

    const slices = renderToneTokenSlices();
    const index = renderToneTokenSlicesIndex();
    const indexJson = `${JSON.stringify(index)}\n`;
    const indexBytes = Buffer.byteLength(indexJson, "utf-8");

    expect(indexBytes).toBeLessThanOrEqual(TONE_TOKEN_SLICES_INDEX_MAX_BYTES);
    expect(index.slices).toHaveLength(6);
    expect(index.baseUrl).toBe("/packs/tone/tokens");
    expect(index.monolithCssUrl).toBe("/packs/tone/tokens.css");
    expect(index.monolithJsonUrl).toBe("/packs/tone/tokens.json");

    let sumCssBytes = 0;
    let sumJsonBytes = 0;
    let sumTokens = 0;

    for (const id of TONE_TOKEN_SLICE_IDS) {
      const slice = slices[id];
      expect(renderToneTokenSlice(id)).toBe(slice);
      expect(slice.id).toBe(id);
      expect(slice.cssUrl).toBe(`/packs/tone/tokens/${id}.css`);
      expect(slice.jsonUrl).toBe(`/packs/tone/tokens/${id}.json`);
      expect(slice.cssBytes).toBe(Buffer.byteLength(slice.css, "utf-8"));
      expect(slice.jsonBytes).toBe(Buffer.byteLength(slice.json, "utf-8"));
      expect(slice.cssBytes).toBeGreaterThan(500);
      expect(slice.jsonBytes).toBeGreaterThan(500);
      expect(slice.cssBytes, `${id}.css exceeds 12 KB cap`).toBeLessThanOrEqual(
        TONE_TOKEN_SLICE_MAX_BYTES
      );
      expect(slice.jsonBytes, `${id}.json exceeds 12 KB cap`).toBeLessThanOrEqual(
        TONE_TOKEN_SLICE_MAX_BYTES
      );
      expect(slice.tokenCount).toBeGreaterThan(10);
      expect(slice.prefixes.length).toBeGreaterThan(0);
      expect(slice.whenToLoad.length).toBeGreaterThan(10);

      assertBalancedCssBraces(slice.css, `${id}.css`);
      assertNoDuplicateVarsInBlocks(slice.css, `${id}.css`);

      const parsedJson = JSON.parse(slice.json) as ToneTokenSliceJsonPayload;
      expect(parsedJson.id).toBe(id);
      expect(Object.keys(parsedJson.tokens).length).toBe(slice.tokenCount);

      const entry = index.slices.find((e) => e.id === id);
      expect(entry).toEqual({
        id: slice.id,
        title: slice.title,
        cssUrl: slice.cssUrl,
        jsonUrl: slice.jsonUrl,
        cssBytes: slice.cssBytes,
        jsonBytes: slice.jsonBytes,
        tokenCount: slice.tokenCount,
        prefixes: slice.prefixes,
        whenToLoad: slice.whenToLoad,
      });

      sumCssBytes += slice.cssBytes;
      sumJsonBytes += slice.jsonBytes;
      sumTokens += slice.tokenCount;
    }

    expect(index.totalCssBytes).toBe(sumCssBytes);
    expect(index.totalJsonBytes).toBe(sumJsonBytes);
    expect(index.totalTokens).toBe(sumTokens);
  });

  it("enforces exact 100% zero-drift Light + Dark token parity against 01-tokens.generated.css with zero overlap", () => {
    const generatedCss = renderGeneratedTokensCss();
    const diskCss = readFileSync(join(STYLES_DIR, "01-tokens.generated.css"), "utf-8");
    expect(generatedCss).toBe(diskCss);

    const source = extractCssRootAndDarkVars(diskCss);
    const sourceLight = new Map(
      [...source.light.entries()].filter(([k]) => k.startsWith("--tone-"))
    );
    const sourceDark = new Map([...source.dark.entries()].filter(([k]) => k.startsWith("--tone-")));

    const unionLight = new Map<string, string>();
    const unionDark = new Map<string, string>();
    const seenOwner = new Map<string, string>();

    const slices = renderToneTokenSlices();
    for (const id of TONE_TOKEN_SLICE_IDS) {
      const slice = slices[id];
      const extracted = extractCssRootAndDarkVars(slice.css);

      for (const [name, value] of extracted.light) {
        expect(name.startsWith("--tone-"), `Non-tone var in ${id}.css: ${name}`).toBe(true);
        expect(classifyToneTokenSlice(name)).toBe(id);
        expect(
          seenOwner.has(name),
          `Token "${name}" duplicated across "${seenOwner.get(name)}" and "${id}"`
        ).toBe(false);
        seenOwner.set(name, id);
        unionLight.set(name, value);
      }

      for (const [name, value] of extracted.dark) {
        expect(name.startsWith("--tone-"), `Non-tone dark var in ${id}.css: ${name}`).toBe(true);
        expect(classifyToneTokenSlice(name)).toBe(id);
        expect(
          unionDark.has(name),
          `Dark token "${name}" duplicated across slices (found again in "${id}")`
        ).toBe(false);
        unionDark.set(name, value);
      }

      // Verify JSON payload mirrors CSS :root & dark values exactly
      const parsedJson = JSON.parse(slice.json) as ToneTokenSliceJsonPayload;
      for (const [name, lightVal] of extracted.light) {
        const darkVal = extracted.dark.get(name);
        const expectedEntry =
          darkVal !== undefined && darkVal !== lightVal
            ? { light: lightVal, dark: darkVal }
            : lightVal;
        expect(parsedJson.tokens[name], `${id}.json mismatch for ${name}`).toEqual(expectedEntry);
      }
    }

    expect([...unionLight.keys()].sort()).toEqual([...sourceLight.keys()].sort());
    for (const [name, expectedVal] of sourceLight) {
      expect(unionLight.get(name), `Light value drift for ${name}`).toBe(expectedVal);
    }

    expect([...unionDark.keys()].sort()).toEqual([...sourceDark.keys()].sort());
    for (const [name, expectedVal] of sourceDark) {
      expect(unionDark.get(name), `Dark value drift for ${name}`).toBe(expectedVal);
    }
  });

  it("includes required domain contracts, Light+Dark polarity, clarity fallbacks & linear() springs", () => {
    const slices = renderToneTokenSlices();

    // 1. colors: neutral ladder, 6 semantic status/accent groups, Light + Dark polarity
    expect(slices.colors.css).toContain("color-scheme: light;");
    expect(slices.colors.css).toContain("color-scheme: dark;");
    expect(slices.colors.css).toContain("--tone-neutral-0:");
    expect(slices.colors.css).toContain("--tone-neutral-950:");
    expect(slices.colors.css).toContain("--tone-ink-on-primary:");
    expect(slices.colors.css).toContain("--tone-ink-on-accent:");
    for (const status of ["success", "warning", "danger", "info", "ai"]) {
      expect(slices.colors.css).toContain(`--tone-${status}:`);
      expect(slices.colors.css).toContain(`--tone-ink-on-${status}:`);
    }

    // 2. geometry: G² radii & superellipse corner-shape
    expect(slices.geometry.css).toContain("--tone-radius-sm: 6px;");
    expect(slices.geometry.css).toContain("--tone-radius-pill: 9999px;");
    expect(slices.geometry.css).toContain("--tone-radius-concentric:");
    expect(slices.geometry.css).toContain("--tone-corner-shape: superellipse(1.75);");
    expect(slices.geometry.css).toContain("superellipse(1.06)");
    expect(slices.geometry.css).toContain("--tone-control-h: 36px;");

    // 3. typography: font stacks, 400/500/600 weights & 12px floor
    expect(slices.typography.css).toContain("--tone-font-sans:");
    expect(slices.typography.css).toContain("--tone-weight-regular: 400;");
    expect(slices.typography.css).toContain("--tone-weight-medium: 500;");
    expect(slices.typography.css).toContain("--tone-weight-semibold: 600;");
    expect(slices.typography.css).toContain("12px");

    // 4. elevation: neutral contour shadows, dark top specular highlight & z-index
    expect(slices.elevation.css).toContain("--tone-shadow-card:");
    expect(slices.elevation.css).toContain("--tone-specular-top: none;");
    expect(slices.elevation.css).toContain(
      "--tone-specular-top: inset 0 1px 0 rgba(255, 255, 255, 0.06);"
    );
    expect(slices.elevation.css).toContain("--tone-z-tooltip: 80;");

    // 5. glass: 3 primitives + clarity presets + solid fallback
    expect(slices.glass.css).toContain("--tone-glass-bar-bg:");
    expect(slices.glass.css).toContain("--tone-glass-floating-bg:");
    expect(slices.glass.css).toContain("--tone-glass-pill-active-bg:");
    expect(slices.glass.css).toContain('[data-tone-glass-clarity="clear"]');
    expect(slices.glass.css).toContain('[data-tone-glass-clarity="frosted"]');
    expect(slices.glass.css).toContain('[data-tone-glass-clarity="tinted"]');
    expect(slices.glass.css).toContain("@supports not ((backdrop-filter: blur(1px))");

    // 6. motion: <=250ms control/surface durations, 14px page-travel & linear() springs
    expect(slices.motion.css).toContain("--tone-dur-control: 160ms;");
    expect(slices.motion.css).toContain("--tone-dur-page-enter: 180ms;");
    expect(slices.motion.css).toContain("--tone-dur-page-exit: 120ms;");
    expect(slices.motion.css).toContain("--tone-page-travel: 14px;");
    expect(slices.motion.css).toContain("@supports (animation-timing-function: linear(0, 1))");
    expect(slices.motion.jsonData.extras).toHaveProperty("springs");
    expect(slices.motion.jsonData.extras).toHaveProperty("cssLinear");
  });

  it("publishes all 6 token slices and all 10 modular CSS architecture slices with index manifests and stale-file pruning", () => {
    expect([...TONE_STYLE_SLICE_IDS]).toEqual([
      "00-layers",
      "01-tokens",
      "02-base-typography",
      "02b-prose",
      "02c-layout-utilities",
      "03-surfaces-glass",
      "04-controls-tactile",
      "05-motion-transitions",
      "06-prose-code",
      "07-a11y-print",
    ]);

    const packDir = mkdtempSync(join(tmpdir(), "tone-slices-test-"));
    tempDirs.push(packDir);

    // Seed stale files to verify pruning
    const { tokensIndex, stylesIndex } = emitToneModularSlices(packDir, STYLES_DIR);
    writeFileSync(join(packDir, "tokens/stale-old.css"), "/* stale */\n", "utf-8");
    writeFileSync(join(packDir, "styles/stale-old.css"), "/* stale */\n", "utf-8");
    emitToneModularSlices(packDir, STYLES_DIR);

    expect(existsSync(join(packDir, "tokens/stale-old.css"))).toBe(false);
    expect(existsSync(join(packDir, "styles/stale-old.css"))).toBe(false);

    // Verify emitted tokens/index.json & slice files
    const diskTokensIndexRaw = readFileSync(join(packDir, "tokens/index.json"), "utf-8");
    expect(Buffer.byteLength(diskTokensIndexRaw, "utf-8")).toBeLessThanOrEqual(
      TONE_TOKEN_SLICES_INDEX_MAX_BYTES
    );
    const diskTokensIndex = JSON.parse(diskTokensIndexRaw) as ToneTokenSlicesIndex;
    expect(diskTokensIndex).toEqual(tokensIndex);

    for (const id of TONE_TOKEN_SLICE_IDS) {
      const cssOnDisk = readFileSync(join(packDir, `tokens/${id}.css`), "utf-8");
      const jsonOnDisk = readFileSync(join(packDir, `tokens/${id}.json`), "utf-8");
      const expected = renderToneTokenSlice(id);
      expect(cssOnDisk).toBe(expected.css);
      expect(jsonOnDisk).toBe(expected.json);
    }

    // Verify emitted styles/index.json & all 10 modular style files
    const diskStylesIndex = JSON.parse(
      readFileSync(join(packDir, "styles/index.json"), "utf-8")
    ) as ToneStyleSlicesIndex;
    expect(diskStylesIndex).toEqual(stylesIndex);
    expect(diskStylesIndex.slices).toHaveLength(10);
    expect(diskStylesIndex.baseUrl).toBe("/packs/tone/styles");
    expect(diskStylesIndex.monolithCssUrl).toBe("/packs/tone/tokens.css");

    let expectedTotalStyleBytes = 0;
    for (const spec of TONE_STYLE_SLICE_SPECS) {
      const publishedPath = join(packDir, "styles", spec.file);
      const sourcePath = join(STYLES_DIR, spec.sourceFile);
      expect(existsSync(publishedPath), `Missing style slice: ${spec.file}`).toBe(true);
      const publishedCss = readFileSync(publishedPath, "utf-8");
      const sourceCss = readFileSync(sourcePath, "utf-8");
      expect(publishedCss).toBe(sourceCss);
      assertBalancedCssBraces(publishedCss, `styles/${spec.file}`);

      const bytes = Buffer.byteLength(publishedCss, "utf-8");
      expectedTotalStyleBytes += bytes;

      const entry = diskStylesIndex.slices.find((s) => s.id === spec.id);
      expect(entry).toEqual({
        id: spec.id,
        file: spec.file,
        url: `/packs/tone/styles/${spec.file}`,
        bytes,
        purpose: spec.purpose,
        whenToLoad: spec.whenToLoad,
      });
    }
    expect(diskStylesIndex.totalBytes).toBe(expectedTotalStyleBytes);
  });

  it("ensures _headers grants CORS * + SWR caching to /packs/tone/tokens/* and /packs/tone/styles/* cleanly under Cloudflare 100-rule limit", () => {
    const headers = readFileSync(HEADERS_PATH, "utf-8");
    const ruleLines = headers.split("\n").filter((l) => l.startsWith("/") && !l.startsWith("#"));

    expect(ruleLines.length).toBeLessThanOrEqual(60);
    expect(headers).toContain(
      "/packs/*\n  Access-Control-Allow-Origin: *\n  Cache-Control: public, max-age=300, s-maxage=86400, stale-while-revalidate=604800"
    );
    // Avoid duplicate Access-Control-Allow-Origin headers on nested /packs/tone/{tokens,styles}/* paths
    expect(headers).not.toMatch(/^\/packs\/tone\/tokens\/\*/m);
    expect(headers).not.toMatch(/^\/packs\/tone\/styles\/\*/m);
  });
});
