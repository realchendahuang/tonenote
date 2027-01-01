import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  symlinkSync,
  utimesSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import path from "node:path";
import { afterEach, describe, expect, it } from "vitest";
import {
  extractCssBlocksBySelectorPrefix,
  extractCssRootAndDarkVars,
  extractDeclaredCssVars,
  hoistTopLevelCssRules,
  stripCssComments,
} from "../_shared/css.ts";
import { assertPathInsideDir } from "../_shared/fs.ts";
import {
  collectModuleSpecifiersAst,
  extractExportedStringArrayAst,
  extractTsInterfacePropNamesAst,
  extractTsOptionalPropLiteralsAst,
  extractTsStringUnionMembersAst,
  insertAfterImportAst,
  rewriteModuleSpecifiersAst,
  stripTsCommentsAst,
} from "../_shared/ts-ast.ts";
import {
  rewriteJsonRenderSourceForRegistry,
  rewriteSdkIndexForToneRegistry,
  rewriteVueComposablesForRegistry,
  rewriteVueGenuiSourceForRegistry,
  rewriteVueSfcForRegistry,
  stripRelativeTsExtensions,
} from "../build-framework-core.ts";
import { buildDarkDeltaMap, normalizeStyleDictionaryColor } from "../build-native-tokens.ts";
import {
  buildSlimApiCardMd,
  parseTokensByMode,
  PROGRESSIVE_DOC_BUDGETS,
} from "../build-progressive-docs.ts";
import {
  minifyCompareTemplateHtml,
  minifyEmbeddedBrowserProbesInBundle,
} from "../build-static-site-assets.ts";
import { renderNativeFallbacksGeneratedTs } from "../build-tokens.ts";
import { judgeMotionReport, type MotionAuditRawData } from "../motion-audit-core/rules.ts";
import { packTarGz } from "../pack-font-release.ts";
import { injectPageMetaAndHtml, replaceTagAttr } from "../prerender-static.ts";
import { renderLlmsTxt, renderStaticRedirects, resolvePageMeta } from "../site-meta.ts";
import { mergeEmulatedMediaFeature } from "../skill-cli/cdp-client.ts";
import { buildComparePage } from "../skill-cli/compare-builder.ts";
import { sanitizeSlug } from "../skill-cli/entry.ts";
import { isAllowedUpdateOrigin, isDevCheckout, runCheckUpdate } from "../skill-cli/update-check.ts";
import { validatePlaywrightFallbackOptions } from "../skill-cli/verify.ts";

const ROOT = path.resolve(import.meta.dirname, "../..");
const tempDirs: string[] = [];

function makeTempDir(prefix: string): string {
  const dir = mkdtempSync(path.join(tmpdir(), prefix));
  tempDirs.push(dir);
  return dir;
}

afterEach(() => {
  while (tempDirs.length > 0) {
    rmSync(tempDirs.pop()!, { recursive: true, force: true });
  }
});

describe("scripts/_shared CSS & TypeScript AST utilities", () => {
  it("strips CSS comments without touching string literals and extracts indented @layer :root/.dark tokens", () => {
    const css = [
      "@layer tone.tokens {",
      "  /* --tone-ghost: #ff0000; */",
      "  :root {",
      "    --tone-bg: #f7f7f5;",
      '    --tone-note: "/* keep */";',
      "  }",
      '  .dark, [data-tone-mode="dark"] {',
      "    --tone-bg: #111110;",
      "  }",
      "}",
    ].join("\n");

    const stripped = stripCssComments(css);
    expect(stripped).not.toContain("--tone-ghost");
    expect(stripped).toContain('"/* keep */"');

    const declared = extractDeclaredCssVars(css);
    expect(declared.has("--tone-bg")).toBe(true);
    expect(declared.has("--tone-ghost")).toBe(false);

    const byMode = extractCssRootAndDarkVars(css);
    expect(byMode.light.get("--tone-bg")).toBe("#f7f7f5");
    expect(byMode.dark.get("--tone-bg")).toBe("#111110");
  });

  it("hoists @import and @property rules cleanly across comments", () => {
    const css = [
      "/* leading comment */",
      "@layer tone.base { body { color: var(--tone-ink); } }",
      '@import "./extra.css";',
      '@property --tone-angle { syntax: "<angle>"; inherits: false; initial-value: 0deg; }',
    ].join("\n");
    const hoisted = hoistTopLevelCssRules(css);
    expect(hoisted.imports).toContain('@import "./extra.css";');
    expect(hoisted.properties).toContain("@property --tone-angle");
    expect(hoisted.rest).toContain("@layer tone.base");
    expect(hoisted.rest).not.toContain("@import");
    expect(hoisted.rest).not.toContain("@property");
  });

  it("strips TS comments via AST without breaking JSX apostrophes or URLs, and rewrites all module specifier forms", () => {
    const tsx = [
      'import { a } from "./local.ts";',
      'export { b } from "./reexport.tsx";',
      'const mod = import("./dyn.ts");',
      "// import { ignored } from './fake.ts';",
      'const url = "https://tonenote.chendahuang.com";',
      "export function Demo() { return <p>Don't break It's JSX text</p>; }",
    ].join("\n");

    const commentFree = stripTsCommentsAst(tsx, "demo.tsx");
    expect(commentFree).not.toContain("./fake.ts");
    expect(commentFree).toContain("https://tonenote.chendahuang.com");
    expect(commentFree).toContain("Don't break It's JSX text");

    const rewritten = rewriteModuleSpecifiersAst(tsx, "demo.tsx", (spec) => {
      if (spec === "./local.ts") return "@/lib/local";
      if (spec === "./reexport.tsx") return "@/components/reexport";
      if (spec === "./dyn.ts") return "@/lib/dyn";
      return undefined;
    });
    expect(rewritten).toContain('from "@/lib/local"');
    expect(rewritten).toContain('from "@/components/reexport"');
    expect(rewritten).toContain('import("@/lib/dyn")');
    expect(rewritten).toContain("// import { ignored } from './fake.ts';");

    const collected = collectModuleSpecifiersAst(tsx, "demo.tsx");
    expect(collected.map((m) => m.specifier)).toEqual(["./local.ts", "./reexport.tsx", "./dyn.ts"]);
  });

  it("extracts TS string unions, interface props, and inserts strictly after an import anchor", () => {
    const src = [
      'import { ref, computed } from "vue";',
      'export type ToneCardVariant = "default" | "subtle" | "outline";',
      "export interface DemoProps { variant?: ToneCardVariant; readonly dense?: boolean; }",
    ].join("\n");

    expect(extractTsStringUnionMembersAst(src, "ToneCardVariant", "card.tsx")).toEqual([
      "default",
      "subtle",
      "outline",
    ]);
    expect([...(extractTsInterfacePropNamesAst(src, "DemoProps", "card.tsx") ?? [])]).toEqual([
      "variant",
      "dense",
    ]);

    const injected = insertAfterImportAst(
      src,
      "comp.ts",
      (spec) => spec === "vue",
      ["export const MARK = 1;"],
      'import from "vue"'
    );
    expect(injected).toContain('from "vue";\nexport const MARK = 1;');
    expect(() =>
      insertAfterImportAst(
        src,
        "comp.ts",
        (spec) => spec === "missing-pkg",
        ["export const X = 1;"],
        'import from "missing-pkg"'
      )
    ).toThrow(/anchor/i);
  });
});

describe("prerender-static & build-static-site-assets injection and minification safety", () => {
  it("preserves $&, $$, $', and $` replacement tokens literally in prerendered HTML", () => {
    const template = [
      '<!doctype html><html lang="en"><head>',
      "<title>Old</title>",
      '<meta name="description" content="old" />',
      '<meta name="robots" content="index,follow" />',
      '<link rel="canonical" href="https://tonenote.chendahuang.com/" />',
      '<meta property="og:title" content="old" />',
      '<meta property="og:description" content="old" />',
      '<meta property="og:url" content="https://tonenote.chendahuang.com/" />',
      '<meta property="og:locale" content="en_US" />',
      '<meta property="og:image" content="https://tonenote.chendahuang.com/og.svg" />',
      '<meta name="twitter:title" content="old" />',
      '<meta name="twitter:description" content="old" />',
      '<meta name="twitter:image" content="https://tonenote.chendahuang.com/og.svg" />',
      '<link rel="alternate" type="text/markdown" href="/llms.txt" title="Tone UI" />',
      "<!--hreflang-tags-->",
      "<!--tone-cjk-font-->",
      '<script type="application/ld+json">{}</script>',
      '</head><body><div id="root"></div></body></html>',
    ].join("\n");

    const baseMeta = resolvePageMeta(new URL("https://tonenote.chendahuang.com/en/guidelines"));
    const trickHtml = "<main>Price: $& $$ $' $` $1</main>";
    const trickTitle = "Tone $& $$ Guide";
    const result = injectPageMetaAndHtml(
      template,
      {
        ...baseMeta,
        title: trickTitle,
        description: "Desc $& $' $$",
      },
      trickHtml
    );

    expect(result).toContain(trickHtml);
    expect(result).toContain("<title>Tone $&amp; $$ Guide</title>");
    expect(result).toContain('content="Desc $&amp; $&apos; $$"');
    expect(replaceTagAttr('<meta content="x" />', /content="[^"]*"/, 'content="a$&b$$c"')).toBe(
      '<meta content="a$&b$$c" />'
    );
  });

  it("minifies compare template without corrupting JS string literals or data placeholder, and throws on broken JS", () => {
    const html = [
      "<!doctype html><html><head><style>",
      "  /* c */ .a { color: #111110; }",
      "</style></head><body>",
      "  <div>  Hello  </div>",
      "  <script>",
      "    const DATA = /*__TONE_COMPARE_DATA__*/ null;",
      '    const hint = "<kbd>A</kbd> <kbd>B</kbd> <!-- keep -->";',
      "    console.log(DATA, hint);",
      "  </script>",
      "</body></html>",
    ].join("\n");

    const min = minifyCompareTemplateHtml(html);
    expect(min).toContain("/*__TONE_COMPARE_DATA__*/ null");
    // Space between </kbd> and <kbd> AND inline comment text inside JS string must remain untouched
    expect(min).toContain("<kbd>A</kbd> <kbd>B</kbd> <!-- keep -->");
    expect(min).not.toContain("/* c */");

    const broken = "<!doctype html><script>function ( {</script>";
    expect(() => minifyCompareTemplateHtml(broken)).toThrow();
  });

  it("minifies String.raw browser probes via TS AST and throws on syntax errors inside probes", () => {
    const probeBody = [
      "(() => {",
      "  const items = [];",
      "  // Long enough browser probe body to pass the 180-character minification threshold",
      "  for (let i = 0; i < 10; i++) {",
      '    items.push("value-" + i + "-padding-for-ast-probe-minifier-coverage");',
      "  }",
      "  return items.join(',');",
      "})()",
    ].join("\n");
    const bundle = `const PROBE = String.raw\`${probeBody}\`;\nconst INTERP = String.raw\`(() => \${x})\`;\n`;
    const minified = minifyEmbeddedBrowserProbesInBundle(bundle);
    expect(minified).toContain('const PROBE = "');
    expect(minified).not.toContain("const PROBE = String.raw");
    expect(minified).toContain("const INTERP = String.raw`(() => ${x})`;");

    const invalidProbe = `const BAD = String.raw\`(() => { const x = ; ${" ".repeat(200)} })()\`;`;
    expect(() => minifyEmbeddedBrowserProbesInBundle(invalidProbe)).toThrow();
  });
});

describe("build-framework-core AST registry rewriters (#21 cross-package parity)", () => {
  it("rewrites Vue SFC imports including useToneOverlayStack and @tonenote/core", () => {
    const sfc = [
      '<script setup lang="ts">',
      'import { resolveToneOverlay } from "@tonenote/core";',
      'import { useToneOverlayStack } from "../composables/useToneOverlayStack.ts";',
      "</script>",
      "<template><div>../composables/useToneOverlayStack.ts</div></template>",
    ].join("\n");
    const out = rewriteVueSfcForRegistry(sfc, "ToneDialog.vue");
    expect(out).toContain('from "../../lib/tone-core"');
    expect(out).toContain('from "../../composables/useToneOverlayStack"');
    expect(out).toContain("<div>../composables/useToneOverlayStack.ts</div>");
  });

  it("rewrites Vue composables and inserts tone-theme import after vue import regardless of specifier set", () => {
    const src = [
      'import { computed, ref, type InjectionKey } from "vue";',
      'import { applyToneTheme, type ToneThemeState } from "@tonenote/core";',
      "export const demo = () => [computed, ref, applyToneTheme];",
    ].join("\n");
    const out = rewriteVueComposablesForRegistry(src);
    expect(out).toContain(
      'import { applyToneTheme, type ToneThemeConfig } from "../lib/tone-theme";'
    );
    expect(out).toContain('from "../lib/tone-core"');
    expect(() => rewriteVueComposablesForRegistry("export const x = 1;")).toThrow(/anchor/i);
  });

  it("rewrites Vue GenUI imports for both @tone-ui/json-render/core and relative paths", () => {
    const tsSrc = [
      'import { compileToneSpec } from "@tone-ui/json-render/core";',
      'import { legacyHelper } from "../../../json-render/src/core/index.ts";',
      'import ToneButton from "../components/ToneButton.vue";',
    ].join("\n");
    const out = rewriteVueGenuiSourceForRegistry(tsSrc, "registry.ts");
    expect(out).toContain('import { compileToneSpec } from "./core/index";');
    expect(out).toContain('import { legacyHelper } from "./core/index";');
    expect(out).toContain('import ToneButton from "../../components/tone/ToneButton.vue";');
  });

  it("rewrites json-render imports for both @tone-ui/tokens and relative palettes at varying depths", () => {
    const emailSrc = [
      'import { TONE_PALETTES } from "@tone-ui/tokens";',
      'import { ToneButton } from "../../../registry/systems/brands/tone/modules/ui/button.tsx";',
    ].join("\n");
    const emailRes = rewriteJsonRenderSourceForRegistry(
      emailSrc,
      "channels/email.ts",
      "https://tonenote.chendahuang.com"
    );
    expect(emailRes.needsEmailPalettes).toBe(true);
    expect(emailRes.code).toContain('from "./email-palettes"');
    expect(emailRes.code).toContain('from "@/components/ui/button"');
    expect(emailRes.derivedDeps).toContain("https://tonenote.chendahuang.com/r/tone/button.json");

    const rootRes = rewriteJsonRenderSourceForRegistry(
      'import { TONE_PALETTES } from "../../../tokens/src/schema/palettes.ts";',
      "index.ts",
      "https://tonenote.chendahuang.com"
    );
    expect(rootRes.needsEmailPalettes).toBe(true);
    expect(rootRes.code).toContain('from "./channels/email-palettes"');
  });
});

describe("build-progressive-docs, build-native-tokens & pack-font-release hardening", () => {
  it("parses @layer-wrapped tokens and enforces apiMaxBytes ceiling on oversized components", () => {
    const css =
      "@layer tone.tokens {\n  :root { --tone-bg: #f7f7f5; }\n  .dark { --tone-bg: #111110; }\n}\n";
    const parsed = parseTokensByMode(css);
    expect(parsed.light.get("--tone-bg")).toBe("#f7f7f5");
    expect(parsed.dark.get("--tone-bg")).toBe("#111110");

    const hugeSpecs = Array.from({ length: 30 }, (_, idx) => ({
      name: idx === 1 ? "ToneMegaWidget" : `helperUtil${idx}`,
      source: "mega.tsx",
      kind: (idx === 1 ? "component" : "utility") as "component" | "utility",
      category: "data",
      layer: "Extension",
      registryItem: "mega",
      description: "A very verbose specification entry for stress-testing byte budgets.",
      props: Array.from({ length: 40 }, (__, pIdx) => ({
        name: `longPropertyNameNumber${pIdx}`,
        type: `"option-alpha-${pIdx}" | "option-beta-${pIdx}" | "option-gamma-${pIdx}"`,
        required: pIdx === 0,
        defaultValue: `"option-alpha-${pIdx}"`,
      })),
      installCommand: "npx shadcn@latest add https://tonenote.chendahuang.com/r/tone/mega.json",
    }));

    const md = buildSlimApiCardMd(
      {
        name: "mega",
        title: "Mega Widget",
        description: "Stress-test component with many exports and props.",
        dependencies: [],
        layer: "Extension",
        repoPath: "registry/systems/brands/tone/modules/ui/mega.tsx",
      },
      hugeSpecs,
      "data",
      {
        origin: "https://tonenote.chendahuang.com",
        githubRepoBase: "https://github.com/realchendahuang/tonenote/blob/main",
        contentHash: "deadbeef",
      }
    );

    expect(Buffer.byteLength(md, "utf-8")).toBeLessThanOrEqual(PROGRESSIVE_DOC_BUDGETS.apiMaxBytes);
    expect(md).toContain("ToneMegaWidget");
  });

  it("converts OKLCH colors for Style Dictionary and captures dark-mode alias deltas", () => {
    const hex = normalizeStyleDictionaryColor("oklch(0.55 0.14 42)");
    expect(hex).toMatch(/^#[0-9a-f]{6}$/);
    const rgba = normalizeStyleDictionaryColor("oklch(0.55 0.14 42 / 0.5)");
    expect(rgba).toMatch(/^rgba\(\d+, \d+, \d+, 0\.5\)$/);

    const light = new Map<string, string>([
      ["--tone-bg", "#f7f7f5"],
      ["--tone-card-alias", "var(--tone-bg)"],
      ["--tone-radius-md", "10px"],
    ]);
    const dark = new Map<string, string>([
      ["--tone-bg", "#111110"],
      ["--tone-card-alias", "var(--tone-bg)"],
      ["--tone-radius-md", "10px"],
    ]);
    const delta = buildDarkDeltaMap(light, dark);
    expect(delta.get("--tone-bg")).toBe("#111110");
    expect(delta.get("--tone-card-alias")).toBe("#111110");
    expect(delta.has("--tone-radius-md")).toBe(false);
  });

  it("produces bit-for-bit identical deterministic .tar.gz archives across differing mtimes", () => {
    const rootA = makeTempDir("tone-tar-a-");
    const rootB = makeTempDir("tone-tar-b-");
    const outDir = makeTempDir("tone-tar-out-");

    for (const [dir, mtime] of [
      [rootA, new Date("2025-01-01T00:00:00Z")],
      [rootB, new Date("2026-06-15T12:34:56Z")],
    ] as const) {
      mkdirSync(path.join(dir, "sub"), { recursive: true });
      writeFileSync(path.join(dir, "b.txt"), "hello beta\n", "utf8");
      writeFileSync(path.join(dir, "sub", "a.txt"), "hello alpha\n", "utf8");
      utimesSync(path.join(dir, "b.txt"), mtime, mtime);
      utimesSync(path.join(dir, "sub", "a.txt"), mtime, mtime);
    }

    const resA = packTarGz(rootA, "pack-a.tar.gz", outDir);
    const resB = packTarGz(rootB, "pack-b.tar.gz", outDir);
    expect(resA.sha256).toBe(resB.sha256);
    expect(resA.size).toBe(resB.size);
  });
});

describe("skill-cli & motion-audit-core security, state & rule fixes", () => {
  it("merges CDP emulatedMedia features without wiping earlier color-scheme or reduced-motion state", () => {
    const features = new Map<string, string>();
    const afterDark = mergeEmulatedMediaFeature(features, "prefers-color-scheme", "dark");
    expect(afterDark).toEqual([{ name: "prefers-color-scheme", value: "dark" }]);

    const afterReduced = mergeEmulatedMediaFeature(features, "prefers-reduced-motion", "reduce");
    expect(afterReduced).toEqual([
      { name: "prefers-color-scheme", value: "dark" },
      { name: "prefers-reduced-motion", value: "reduce" },
    ]);
  });

  it("validates update origins before calling fetchImpl, checks repo-root skills checkout, and sanitizes doc slugs", async () => {
    expect(isAllowedUpdateOrigin("https://tonenote.chendahuang.com", false)).toBe(true);
    expect(isAllowedUpdateOrigin("http://127.0.0.1:4173", true)).toBe(true);
    expect(isAllowedUpdateOrigin("http://127.0.0.1:4173", false)).toBe(false);
    expect(isAllowedUpdateOrigin("http://evil.example", true)).toBe(false);
    expect(isAllowedUpdateOrigin("file:///etc/passwd", true)).toBe(false);
    expect(isAllowedUpdateOrigin("not a url", true)).toBe(false);

    const cacheDir = makeTempDir("tone-update-cache-");
    const fakeSkillDir = makeTempDir("tone-fake-skill-");
    let fetchCalled = false;
    const res = await runCheckUpdate({
      origin: "http://evil.example",
      explicitOrigin: true,
      currentVersion: "1.2.0",
      currentHash: "deadbeef",
      skillDir: fakeSkillDir,
      scriptPath: path.join(fakeSkillDir, "scripts/tone.mjs"),
      cacheDir,
      force: true,
      fetchImpl: async () => {
        fetchCalled = true;
        return new Response("{}");
      },
    });
    expect(res.exitCode).toBe(1);
    expect(res.errorCode).toBe("insecure_origin");
    expect(fetchCalled).toBe(false);

    expect(await isDevCheckout(path.join(ROOT, "skills/tone-ui"))).toBe(true);
    expect(sanitizeSlug("ai-stream")).toBe("ai-stream");
    expect(() => sanitizeSlug("../../etc/passwd")).toThrow(/Invalid slug/i);
  });

  it("hardens compare-builder against $& payload corruption, </style> breakout, file:// escapes, --baseline, and auto-increment", async () => {
    const dir = makeTempDir("tone-compare-hardening-");
    const secretFile = path.join(dir, "secret.css");
    writeFileSync(secretFile, "body { color: #ff00ff; }", "utf8");

    const sub = path.join(dir, "work");
    mkdirSync(sub, { recursive: true });
    const escapeCand = path.join(sub, "escape.html");
    const fileProtoCand = path.join(sub, "file-proto.html");
    const candA = path.join(sub, "candidate.html");
    const baseFile = path.join(sub, "baseline.html");

    writeFileSync(
      escapeCand,
      '<!doctype html><html><head><link rel="stylesheet" href="../secret.css" /></head><body>x</body></html>',
      "utf8"
    );
    writeFileSync(
      fileProtoCand,
      '<!doctype html><html><head><link rel="stylesheet" href="file:///etc/passwd" /></head><body>x</body></html>',
      "utf8"
    );
    await expect(buildComparePage({ inputs: [escapeCand] })).rejects.toThrow(
      /escapes candidate root/i
    );
    await expect(buildComparePage({ inputs: [fileProtoCand] })).rejects.toThrow(/file:\/\//i);

    writeFileSync(baseFile, "<!doctype html><html><body><h1>Baseline</h1></body></html>", "utf8");
    writeFileSync(
      candA,
      [
        "<!doctype html><html><head>",
        '<style>body::after { content: "</style><script>alert(1)</script>"; }</style>',
        "</head><body><p>Tokens: $& $$ $' $`</p></body></html>",
      ].join("\n"),
      "utf8"
    );

    const out1 = await buildComparePage({
      inputs: [candA],
      baseline: baseFile,
      project: "Compare $& Test",
    });
    expect(out1.candidates).toBe(2);

    const html1 = readFileSync(out1.output, "utf8");
    expect(html1).toContain("Tokens: $& $$ $' $`");
    expect(html1).not.toContain("#ff00ff");
    expect(html1).not.toContain("<script>alert(1)</script>");

    // Second run with omitted --out must auto-increment instead of silently overwriting compare.html
    const out2 = await buildComparePage({
      inputs: [candA],
      baseline: baseFile,
    });
    expect(out2.output).not.toBe(out1.output);
    expect(path.basename(out2.output)).toBe("compare-2.html");
    expect(existsSync(out1.output)).toBe(true);
    expect(existsSync(out2.output)).toBe(true);
  });

  it("consumes styles.scaleFromZero and styles.unreadableSheets as motion warnings", () => {
    const raw: MotionAuditRawData = {
      url: "http://127.0.0.1:4199/",
      viewport: { width: 1280, height: 800 },
      styles: {
        transitionAll: [],
        scaleFromZero: ["@keyframes popZero { from { scale: 0 } }"],
        layoutTransitions: [],
        reducedMotionRules: 1,
        unreadableSheets: 2,
      },
      load: {
        count: 0,
        offscreenCount: 0,
        totalMs: 0,
        coreTotalMs: 0,
        staggered: 0,
        lastTargets: [],
        coreTargets: [],
        scaleFromZero: [],
        nonUniform: [],
        layout: [],
      },
      loops: [],
      scroll: null,
      actions: [],
      audit: null,
      films: [],
      reduced: { moving: [], overlays: [], actions: [] },
      instant: { leaking: [], overlays: [], actions: [] },
      longFrames: [],
      errors: [],
      contactSheets: [],
      iframeNotes: [],
    };

    const report = judgeMotionReport(raw);
    expect(report.passed).toBe(true);
    expect(report.errorCount).toBe(0);
    expect(report.warningCount).toBe(2);
    expect(report.findings.map((f) => f.code).sort()).toEqual([
      "keyframes-scale-from-zero",
      "unreadable-stylesheets",
    ]);
  });
});

describe("validate-registry fail-fast regression", () => {
  it("fails loudly when registry output directory is missing instead of silently passing", () => {
    const missingDir = path.join(makeTempDir("tone-missing-reg-"), "does-not-exist");
    const tsxBin = path.join(ROOT, "node_modules/.bin/tsx");
    const res = spawnSync(tsxBin, [path.join(ROOT, "scripts/validate-registry.ts")], {
      cwd: ROOT,
      env: { ...process.env, TONE_VALIDATE_REG_DIR: missingDir },
      encoding: "utf8",
    });
    expect(res.status).not.toBe(0);
    expect(`${res.stdout}\n${res.stderr}`).toMatch(/Missing generated Tone UI registry directory/i);
  }, 20_000);
});

describe("build/CLI/SEO security & zero-drift regressions", () => {
  it("preserves React, Vanilla, and Solid exports while stripping only Vue when rewriting sdk.json index.ts", () => {
    const sdkIndexSrc = readFileSync(path.join(ROOT, "packages/sdk/src/index.ts"), "utf8");
    const rewritten = stripRelativeTsExtensions(
      rewriteSdkIndexForToneRegistry(sdkIndexSrc),
      "index.ts"
    );
    const exportSpecs = new Set(
      collectModuleSpecifiersAst(rewritten, "index.ts")
        .filter((r) => r.kind === "export")
        .map((r) => r.specifier)
    );
    expect(exportSpecs.has("./adapters/react")).toBe(true);
    expect(exportSpecs.has("./adapters/vanilla")).toBe(true);
    expect(exportSpecs.has("./adapters/solid")).toBe(true);
    expect(exportSpecs.has("./agent")).toBe(true);
    expect(exportSpecs.has("./store")).toBe(true);
    expect(exportSpecs.has("./adapters/vue")).toBe(false);
    expect(exportSpecs.has("./adapters/vue.ts")).toBe(false);
  });

  it("blocks symlink traversal in assertPathInsideDir while allowing '..'-prefixed filenames", () => {
    const outer = makeTempDir("tone-fs-outer-");
    const secret = path.join(outer, "secret.txt");
    writeFileSync(secret, "secret", "utf8");

    const root = makeTempDir("tone-fs-root-");
    symlinkSync(secret, path.join(root, "escape.txt"));

    expect(() => assertPathInsideDir(root, "escape.txt", "asset")).toThrow(/escapes/i);
    expect(() => assertPathInsideDir(root, "..", "asset")).toThrow(/escapes/i);
    expect(() => assertPathInsideDir(root, "../other", "asset")).toThrow(/escapes/i);
    expect(assertPathInsideDir(root, "..valid-name.txt", "asset")).toBe(
      path.resolve(root, "..valid-name.txt")
    );
  });

  it("keeps parseTokensByMode strictly scoped to :root vs .dark without leaking dark/clarity overrides into light", () => {
    const css = [
      "@layer tone.tokens {",
      "  :root { --tone-bg: #fafaf9; }",
      "  .dark { --tone-bg: #111110; --tone-dark-only: #222220; }",
      '  [data-tone-clarity="clear"] { --tone-clarity-only: 20px; }',
      "}",
    ].join("\n");
    const parsed = parseTokensByMode(css);
    expect(parsed.light.get("--tone-bg")).toBe("#fafaf9");
    expect(parsed.light.has("--tone-dark-only")).toBe(false);
    expect(parsed.light.has("--tone-clarity-only")).toBe(false);
    expect(parsed.dark.get("--tone-bg")).toBe("#111110");
    expect(parsed.dark.get("--tone-dark-only")).toBe("#222220");
  });

  it("rejects --steps/--compare/--selector in Playwright verify fallback and emits notices for skipped artifacts", () => {
    const baseFlags = {
      hasSteps: false,
      hasCompare: false,
      hasSelector: false,
      enableMotion: false,
      hasMarks: false,
      mask: false,
      sheet: false,
      reviewPack: false,
    };

    expect(() => validatePlaywrightFallbackOptions({ ...baseFlags, hasSteps: true })).toThrow(
      /--steps/
    );
    expect(() => validatePlaywrightFallbackOptions({ ...baseFlags, hasCompare: true })).toThrow(
      /--compare/
    );
    expect(() => validatePlaywrightFallbackOptions({ ...baseFlags, hasSelector: true })).toThrow(
      /--selector/
    );

    const notices = validatePlaywrightFallbackOptions({
      ...baseFlags,
      enableMotion: true,
      hasMarks: true,
      mask: true,
      sheet: true,
      reviewPack: true,
    });
    expect(notices).toHaveLength(5);
    expect(notices.join("\n")).toContain("--motion");
    expect(notices.join("\n")).toContain("--mark");
    expect(notices.join("\n")).toContain("--mask");
    expect(notices.join("\n")).toContain("--sheet");
    expect(notices.join("\n")).toContain("--review-pack");
  });

  it("renders lean static redirects, zh-tw Chinese SEO metadata, padded motion rule IDs, and pressRelease native spring", async () => {
    const redirects = renderStaticRedirects();
    expect(redirects).toContain("/guidelines /en/guidelines 301");
    expect(redirects).not.toMatch(/^\/system(?:\s|\/|$)/m);
    expect(redirects).not.toContain("/docs");

    const zhTwTopicMeta = resolvePageMeta(
      new URL("https://tonenote.chendahuang.com/zh-tw/guidelines/tokens")
    );
    expect(zhTwTopicMeta.description).toMatch(/[\u4e00-\u9fff]/);
    expect(zhTwTopicMeta.title).toContain("設計規範");

    const llms = renderLlmsTxt();
    expect(llms).toMatch(/`TONE-MOT-001`–`\d{3}`/);

    const nativeFallbacksTs = renderNativeFallbacksGeneratedTs();
    expect(nativeFallbacksTs).toContain('"pressRelease"');
    expect(nativeFallbacksTs).toContain('"stiffness": 720');

    // Unified CSS & TS-AST helpers
    const blocks = extractCssBlocksBySelectorPrefix(
      "@media (prefers-reduced-transparency: reduce) { .a { content: '}'; } }",
      /@media\s*\([^)]*prefers-reduced-transparency\s*:\s*reduce[^)]*\)[^{]*\{/i
    );
    expect(blocks).toHaveLength(1);
    expect(blocks[0]).toContain("content: '}'");

    const optLits = extractTsOptionalPropLiteralsAst(
      'type V = "primary" | "outline"; interface P { variant?: V; size?: "sm" | "md"; }',
      "variant"
    );
    expect(optLits).toEqual(["primary", "outline"]);

    const exportedArr = extractExportedStringArrayAst(
      'export const HOSTS = ["claude", "cursor"] as const;',
      "HOSTS"
    );
    expect(exportedArr).toEqual(["claude", "cursor"]);

    // generate-brand-assets.mjs is import-safe, reads object-map manifest.items, uses #ffffff, and has zero Flexoki text
    const brandAssets = await import("../generate-brand-assets.mjs");
    expect(brandAssets.resolveSandLightBg(ROOT)).toBe("#ffffff");
    expect(brandAssets.SITE_WEBMANIFEST.background_color).toBe("#ffffff");
    expect(brandAssets.SITE_WEBMANIFEST.theme_color).toBe("#ffffff");
    expect(brandAssets.SITE_WEBMANIFEST.description).not.toMatch(/flexoki/i);
    expect(brandAssets.OG_IMAGE_SVG).not.toMatch(/flexoki/i);

    const fakePub = makeTempDir("tone-brand-manifest-");
    mkdirSync(path.join(fakePub, "r/tone"), { recursive: true });
    writeFileSync(
      path.join(fakePub, "r/tone/manifest.json"),
      JSON.stringify({ items: { button: {}, dialog: {}, tabs: {} } }),
      "utf8"
    );
    expect(brandAssets.resolveRegistryCountLabel(fakePub)).toBe("3 Items · DTCG · Skill");
  });
});
