import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";
import { deflateRawSync, inflateRawSync } from "node:zlib";
import { describe, expect, it } from "vitest";
import { TONE_DEFAULT_CANVAS_SCHEMA } from "../../../tokens/src/schema/palettes.ts";
import { tonenoteGalleryIndex } from "../generated/gallery-index.ts";
import { tonenoteManifestIndex } from "../generated/manifest-index.ts";
import {
  appendCjkRulesToCss,
  auditBrandComplianceRules,
  blendHexColors,
  buildDtcgTokens,
  buildDualThemeComparisonCss,
  buildFigmaVariables,
  buildGalleryEntry,
  buildShadcnCssVariables,
  buildSingleFilePrompt,
  buildSystemZipBytes,
  buildSystemZipBytesCompressed,
  buildTailwindV4ThemeCss,
  buildToneTailwindBridgeCss,
  compositeOver,
  computeWcagContrast,
  contrastRatio,
  createZipArchive,
  exportCompose,
  exportMiniProgram,
  exportSwiftUI,
  extractBrandTokens,
  isCssColorValue,
  isOpaqueColorValue,
  normalizeHexOrNull,
  parseColor,
  parseHexColor,
  parseHslColor,
  parseRgbColor,
  pickReadableForeground,
  relativeLuminance,
  renderDesignMd,
  renderSkillMd,
  renderTokensCss,
  scopeSystemCss,
  TONE_UI_VERSION,
  type SystemManifest,
  type SystemPack,
} from "../index.ts";

function loadAllSystemPacksFromDisk(): SystemPack[] {
  const brandsRoot = resolve(import.meta.dirname, "../../../../registry/systems/brands");
  const packs: SystemPack[] = [];
  const dirs = readdirSync(brandsRoot, { withFileTypes: true })
    .filter((entry) => entry.isDirectory() && !entry.name.startsWith("_"))
    .map((entry) => entry.name)
    .sort((a, b) => {
      const aId = (
        JSON.parse(readFileSync(join(brandsRoot, a, "pack.json"), "utf-8")) as SystemManifest
      ).id;
      const bId = (
        JSON.parse(readFileSync(join(brandsRoot, b, "pack.json"), "utf-8")) as SystemManifest
      ).id;
      return aId.localeCompare(bId);
    });

  for (const dir of dirs) {
    const base = join(brandsRoot, dir);
    const manifest = JSON.parse(readFileSync(join(base, "pack.json"), "utf-8")) as SystemManifest;
    const examples: Record<string, string> = {};
    for (const scene of manifest.scenes) {
      if (scene.id === "primitives") continue;
      const scenePath = join(base, scene.file);
      if (existsSync(scenePath)) {
        examples[scene.id] = readFileSync(scenePath, "utf-8");
      }
    }
    packs.push({
      manifest,
      skillMd: readFileSync(join(base, "SKILL.md"), "utf-8"),
      designMd: readFileSync(join(base, "DESIGN.md"), "utf-8"),
      tokensCss: readFileSync(join(base, "tokens.css"), "utf-8"),
      primitivesCode: readFileSync(join(base, "primitives.tsx"), "utf-8"),
      examples,
    });
  }
  return packs;
}

const tonenoteBundle = { systems: loadAllSystemPacksFromDisk() };
const tonePack = tonenoteBundle.systems.find((s) => s.manifest.slug === "tone")!;

describe("@tonenote/core system pack engine", () => {
  it("focuses cleanly on the single Tone UI house design system across disk, gallery-index, and manifest-index", () => {
    const diskSlugs = tonenoteBundle.systems.map((s) => s.manifest.slug);
    expect(diskSlugs).toEqual(["tone"]);
    expect(tonenoteGalleryIndex.systems.map((s) => s.slug)).toEqual(["tone"]);
    expect(tonenoteManifestIndex.systems.map((s) => s.slug)).toEqual(["tone"]);
    expect(tonenoteManifestIndex.contentHash).toMatch(/^[a-f0-9]{16}$/);
    expect(tonenoteGalleryIndex.contentHash).toBe(tonenoteManifestIndex.contentHash);
    expect(TONE_UI_VERSION).toMatch(/^\d+\.\d+\.\d+$/);

    expect(tonePack).toBeDefined();
    expect(tonePack.manifest.kind).toBe("brand");
    expect(tonePack.skillMd.length).toBeGreaterThan(400);
    expect(tonePack.designMd.length).toBeGreaterThan(1500);
    expect(tonePack.tokensCss).toContain(":root");
    expect(tonePack.tokensCss).toContain(".dark");
    expect(tonePack.primitivesCode.length).toBeGreaterThan(200);
    expect(Object.keys(tonePack.examples).sort()).toEqual([
      "auth-and-settings",
      "content-or-chat",
      "landing",
      "workspace",
    ]);
    expect(tonePack.manifest.iconStrategy?.strokeWidth).toBeGreaterThan(0);
    expect(tonePack.manifest.motionSignature?.primaryCurve.length).toBeGreaterThan(3);
  });

  it("isolates system CSS safely with scopeSystemCss (XSS hardening, body.dark, :not(.dark), keyframes)", () => {
    const scoped = scopeSystemCss(tonePack.tokensCss, "tone");
    expect(scoped).not.toContain("@import url");
    expect(scoped).toContain('[data-tn-brand="tone"]');
    expect(scoped).toContain('[data-tn-brand="tone"][data-tn-mode="dark"]');
    expect(scoped).not.toContain('[data-tn-brand="tone"] 0%');
    expect(scoped).not.toContain('[data-tn-brand="tone"] from');
    expect(scoped).toContain("@keyframes ");

    // Verify .tn-prose-cjk matches the root element directly
    const scopedCjk = scopeSystemCss(appendCjkRulesToCss(tonePack.tokensCss, true), "tone");
    expect(scopedCjk).toContain('[data-tn-brand="tone"].tn-prose-cjk');
    expect(scopedCjk).toContain('[data-tn-brand="tone"].tn-prose-cjk :is(p, li, blockquote)');

    // Security & selector edge-case hardening
    const hostileCss = `
      :root { --demo-bg: #fff; }
      body.dark { --demo-bg: #000; }
      :root:not(.dark) .demo-light { color: #111; }
      /* </style><script>alert(1)</script> */
      .evil { background: url(javascript:alert(1)); width: expression(alert(1)); animation: fadeIn 200ms ease; }
      @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
    `;
    const hardened = scopeSystemCss(hostileCss, "demo");
    expect(hardened).not.toContain("</style>");
    expect(hardened).toContain("<\\/style>");
    expect(hardened).not.toMatch(/javascript\s*:/i);
    expect(hardened).not.toMatch(/expression\s*\(/i);
    expect(hardened).toContain('[data-tn-brand="demo"][data-tn-mode="dark"]');
    expect(hardened).toContain('[data-tn-brand="demo"]:not([data-tn-mode="dark"]) .demo-light');
    expect(hardened).toContain("@keyframes demo-fadeIn");
    expect(hardened).toContain("animation: demo-fadeIn 200ms ease");
  });

  it("auto-injects fontImportUrls, neutral CJK rules, and pack.json endpoints", () => {
    const toneCssCjk = renderTokensCss(tonePack, { includeCjk: true });
    for (const url of tonePack.manifest.fontImportUrls) {
      expect(toneCssCjk).toContain(`@import url("${url}");`);
    }
    expect(toneCssCjk).toContain(".tn-prose-cjk");
    expect(toneCssCjk).toContain("PingFang SC");
    expect(toneCssCjk).toContain("Hiragino Sans GB");

    const toneCssBase = renderTokensCss(tonePack, { includeCjk: false });
    const importMatches = toneCssBase.match(/@import url\(/g) ?? [];
    expect(importMatches.length).toBe(tonePack.manifest.fontImportUrls.length);

    const toneDesignCjk = renderDesignMd(tonePack, { includeCjk: true });
    expect(toneDesignCjk).toContain("CJK + Latin Mixed Typography Rules");
    expect(toneDesignCjk).not.toContain("--font-anthropic-serif");

    const skill = renderSkillMd(tonePack, {
      origin: "https://tonenote.chendahuang.com",
      includeCjk: true,
    });
    expect(skill).toContain("Tone UI");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/tone/pack.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/tone/tokens.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/tone/figma-variables.json");
    expect(skill).toContain("https://tonenote.chendahuang.com/packs/tone/DESIGN.md?cjk=1");

    // Empty sceneIds yields slim Spec + Token prompt
    const slimPrompt = buildSingleFilePrompt(tonePack, {
      sceneIds: [],
      includeCjk: false,
    });
    expect(slimPrompt).toContain("Part 1: Workflow");
    expect(slimPrompt).toContain("Part 2: Design System Specification");
    expect(slimPrompt).toContain("Part 3: CSS Tokens");
    expect(slimPrompt).not.toContain("Part 4: Signature Primitives");
    expect(slimPrompt).not.toContain("Part 5: Bespoke Full-Page Reference Examples");

    const partialPrompt = buildSingleFilePrompt(tonePack, {
      sceneIds: ["primitives", "landing"],
      includeCjk: true,
    });
    expect(partialPrompt).toContain("Part 4: Signature Primitives");
    expect(partialPrompt).toContain("### Reference Example: `examples/landing.tsx`");
    expect(partialPrompt).not.toContain("### Reference Example: `examples/workspace.tsx`");
  });

  it("exports valid W3C DTCG 2025.10 and Figma Variables native JSON", () => {
    const dtcg = buildDtcgTokens(tonePack);
    expect(dtcg.$schema).toBe("https://www.designtokens.org/tr/2025.10/format/");
    expect(dtcg.$extensions["com.tonenote"].format).toBe("w3c-dtcg-2025.10");
    expect(dtcg.$extensions["com.tonenote"].slug).toBe("tone");
    expect(Object.keys(dtcg.color).length).toBeGreaterThanOrEqual(3);
    const firstDtcgColor = Object.values(dtcg.color)[0];
    expect(firstDtcgColor.$type).toBe("color");
    expect(firstDtcgColor.$value).toMatchObject({ colorSpace: "srgb" });
    expect(Object.keys(dtcg.fontFamily).length).toBeGreaterThan(0);

    const figma = buildFigmaVariables(tonePack);
    expect(figma.$extensions["com.figma"].collectionName).toContain(tonePack.manifest.name.en);
    expect(Object.keys(figma.color).length).toBeGreaterThanOrEqual(3);
    const firstColor = Object.values(figma.color)[0];
    expect(firstColor.$type).toBe("color");
    expect(firstColor.$extensions["com.figma"].codeSyntax.WEB).toMatch(/^var\(--/);
    expect(firstColor.$extensions["com.figma"].scopes.length).toBeGreaterThan(0);
  });

  it("creates valid PKZIP archives containing pack.json with STORE and DEFLATE compression", async () => {
    const sampleText = "Tone UI Design System Context Pack ".repeat(40);
    const storeZip = createZipArchive([{ name: "hello.txt", content: sampleText }]);
    const deflateZip = createZipArchive([{ name: "hello.txt", content: sampleText }], {
      compress: (data) => {
        const out = deflateRawSync(data, { level: 9 });
        return new Uint8Array(out.buffer, out.byteOffset, out.byteLength);
      },
    });

    expect(storeZip[0]).toBe(0x50);
    expect(storeZip[1]).toBe(0x4b);
    expect(storeZip[2]).toBe(0x03);
    expect(storeZip[3]).toBe(0x04);
    expect(storeZip[8]).toBe(0); // STORE
    expect(deflateZip[8]).toBe(8); // DEFLATE
    expect(deflateZip.byteLength).toBeLessThan(storeZip.byteLength);

    // Roundtrip verify DEFLATE payload
    const view = new DataView(deflateZip.buffer, deflateZip.byteOffset, deflateZip.byteLength);
    const compSize = view.getUint32(18, true);
    const nameLen = view.getUint16(26, true);
    const extraLen = view.getUint16(28, true);
    const dataOffset = 30 + nameLen + extraLen;
    const inflated = inflateRawSync(deflateZip.subarray(dataOffset, dataOffset + compSize));
    expect(new TextDecoder().decode(inflated)).toBe(sampleText);

    const rawBundle = buildSystemZipBytes(tonePack, { origin: "https://tonenote.chendahuang.com" });
    const compBundle = await buildSystemZipBytesCompressed(tonePack, {
      origin: "https://tonenote.chendahuang.com",
    });
    expect(rawBundle[0]).toBe(0x50);
    expect(compBundle[0]).toBe(0x50);
    expect(compBundle.byteLength).toBeLessThan(rawBundle.byteLength);
  });

  it("generates deterministic Tailwind CSS v4 @theme, shadcn/ui CSS, and @theme inline bridge", () => {
    const extracted = extractBrandTokens(tonePack);
    expect(extracted.light.background).toBeTruthy();
    expect(extracted.dark.background).toBeTruthy();

    const tw = buildTailwindV4ThemeCss(tonePack, { includeCjk: false });
    expect(tw).toContain("@custom-variant dark");
    expect(tw).toContain("@theme {");
    expect(tw).toContain(".dark {");

    const twCjk = buildTailwindV4ThemeCss(tonePack, { includeCjk: true });
    expect(twCjk).toContain("PingFang SC");

    const sh = buildShadcnCssVariables(tonePack, { includeCjk: false });
    expect(sh).toContain(":root {");
    expect(sh).toContain("--background:");
    expect(sh).toContain("--primary:");
    expect(sh).toContain(".dark {");
    expect(sh).toContain("@theme inline {");

    const bridge = buildToneTailwindBridgeCss(tonePack.tokensCss);
    expect(bridge).toContain("@theme inline");
    expect(bridge).toContain("--color-tone-ink");
    expect(bridge).toContain("--text-base: calc(1rem * var(--tone-font-scale, 1));");
    expect(bridge).toContain("--text-5xl: calc(3rem * var(--tone-font-scale, 1));");
  });

  it("generates dual-theme comparison CSS and accurate WCAG 2.1 contrast audits", () => {
    const dualCss = buildDualThemeComparisonCss(tonePack, tonePack);
    expect(dualCss).toContain('[data-theme="tone"]');
    expect(dualCss).toContain('[data-theme="tone-alt"]');

    const audit = computeWcagContrast("#09090b", "#fbfbfc");
    expect(audit.ratio).toBeGreaterThan(15);
    expect(audit.passesAA).toBe(true);
    expect(audit.passesAAA).toBe(true);
  });

  it("keeps gallery-index ultra-slim with zero drift against manifest-index", () => {
    const galleryPath = resolve(import.meta.dirname, "../generated/gallery-index.ts");
    const size = readFileSync(galleryPath, "utf-8").length;
    expect(size).toBeLessThan(50_000);

    const rebuilt = buildGalleryEntry(tonePack.manifest);
    expect(rebuilt.slug).toBe(tonenoteGalleryIndex.systems[0].slug);
    expect(rebuilt.id).toBe(tonenoteGalleryIndex.systems[0].id);
  });

  it("exports cross-platform native tokens for SwiftUI, Jetpack Compose, and WeChat MiniProgram", () => {
    const meta = { slug: tonePack.manifest.slug, name: tonePack.manifest.name.en };
    const swift = exportSwiftUI(tonePack.tokensCss, meta);
    expect(swift).toContain("import SwiftUI");
    expect(swift).toContain("Tone");

    const compose = exportCompose(tonePack.tokensCss, meta);
    expect(compose).toContain("package");
    expect(compose).toContain("Color(");

    const wxss = exportMiniProgram(tonePack.tokensCss, meta);
    expect(wxss).toContain("page");
    expect(wxss).toContain("--");
  });

  it("generates lightweight modular tone shadcn v3 registry sub-packages without WebGL2 bloat", () => {
    const registryDir = resolve(import.meta.dirname, "../../../../apps/web/public/r/tone");
    expect(existsSync(join(registryDir, "registry.json"))).toBe(true);
    expect(existsSync(join(registryDir, "glass.json"))).toBe(true);
    expect(existsSync(join(registryDir, "button.json"))).toBe(true);
    expect(existsSync(join(registryDir, "switch.json"))).toBe(true);
    expect(existsSync(join(registryDir, "slider.json"))).toBe(true);
    expect(existsSync(join(registryDir, "glass-liquid.json"))).toBe(false);

    const glassRaw = readFileSync(join(registryDir, "glass.json"), "utf-8");
    expect(glassRaw.length).toBeLessThan(60_000);
    expect(glassRaw).not.toContain("webgl2");
  });

  it("provides unified hex/rgb/hsl color parsing, alpha compositing, and WCAG utilities", () => {
    expect(normalizeHexOrNull("#abc")).toBe("#aabbcc");
    expect(normalizeHexOrNull("not-a-color")).toBeNull();
    expect(parseHexColor("#ff8800")).toEqual({ r: 255, g: 136, b: 0, a: 1 });
    expect(parseRgbColor("rgba(16, 32, 64, 0.5)")).toEqual({ r: 16, g: 32, b: 64, a: 0.5 });
    expect(parseHslColor("hsl(0, 100%, 50%)")?.r).toBe(255);
    expect(parseColor("#1d6fff")?.b).toBe(255);
    expect(isCssColorValue("#1d6fff")).toBe(true);
    expect(isOpaqueColorValue("rgba(0,0,0,0.5)")).toBe(false);

    const composited = compositeOver(
      { r: 0, g: 0, b: 0, a: 0.5 },
      { r: 255, g: 255, b: 255, a: 1 }
    );
    expect(Math.round(composited.r)).toBe(128);
    expect(blendHexColors("#000000", "#ffffff", 0.5)).toMatch(/^#[0-9a-f]{6}$/);
    expect(relativeLuminance({ r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(1, 3);
    expect(contrastRatio({ r: 0, g: 0, b: 0, a: 1 }, { r: 255, g: 255, b: 255, a: 1 })).toBeCloseTo(
      21,
      1
    );
    expect(pickReadableForeground("#09090b")).toBe("#ffffff");
    expect(pickReadableForeground("#ffffff")).toBe("#0a0a0a");
    // Perceptual APCA-W3 preference keeps crisp white foregrounds on vivid brand accents
    expect(pickReadableForeground("#007aff", "#ffffff", "#111110")).toBe("#ffffff");
    expect(pickReadableForeground("#e54666", "#ffffff", "#111110")).toBe("#ffffff");
    expect(pickReadableForeground("#0284c7", "#ffffff", "#111110")).toBe("#ffffff");
    expect(pickReadableForeground("#059669", "#ffffff", "#111110")).toBe("#ffffff");
    // High-luminance yellows & near-white monochrome tracks still receive dark ink
    expect(pickReadableForeground("#ffcc00", "#ffffff", "#111110")).toBe("#111110");
    expect(pickReadableForeground("#eeeeec", "#ffffff", "#111110")).toBe("#111110");
  });

  it("exports three-tier density, responsive breakpoints, and Brand Kit assets consistently", () => {
    // 1. tokens.css declarations
    expect(tonePack.tokensCss).toContain("--tone-bp-sm: 640px");
    expect(tonePack.tokensCss).toContain("--tone-bp-2xl: 1536px");
    expect(tonePack.tokensCss).toContain('[data-tone-density="compact"]');
    expect(tonePack.tokensCss).toContain('[data-tone-density="default"]');
    expect(tonePack.tokensCss).toContain('[data-tone-density="spacious"]');
    expect(tonePack.tokensCss).toContain("--tone-font-scale: 1;");
    expect(tonePack.tokensCss).toContain('[data-tone-font-size="12"]');
    expect(tonePack.tokensCss).toContain('[data-tone-font-size="15"]');
    expect(tonePack.tokensCss).toContain('[data-tone-font-size="20"]');
    expect(tonePack.tokensCss).toContain('[data-tone-font-weight="light"]');
    expect(tonePack.tokensCss).toContain('[data-tone-font-weight="bold"]');
    expect(tonePack.tokensCss).toContain('[data-tone-radius="none"]');
    expect(tonePack.tokensCss).toContain('[data-tone-radius="full"]');
    expect(tonePack.tokensCss).toContain('[data-tone-studio-isolated="true"]');
    expect(tonePack.tokensCss).toContain('[dir="rtl"] .tone-rtl-flip');

    // 2. DTCG 2025.10 + Figma Variables densityModes & breakpoints
    const dtcg = buildDtcgTokens(tonePack);
    expect(dtcg.dimension["tone-bp-lg"]?.$value).toEqual({ value: 1024, unit: "px" });
    expect(dtcg.$extensions["com.tonenote"].densityModes?.compact.controlHeight).toEqual({
      value: 30,
      unit: "px",
    });
    expect(dtcg.$extensions["com.tonenote"].densityModes?.spacious.controlHeight).toEqual({
      value: 44,
      unit: "px",
    });

    const figma = buildFigmaVariables(tonePack);
    expect(figma.$extensions["com.figma"].densityModes?.compact.controlHeight).toBe(30);
    expect(figma.$extensions["com.figma"].densityModes?.default.controlHeight).toBe(36);
    expect(figma.$extensions["com.figma"].densityModes?.spacious.controlHeight).toBe(44);

    // 3. Native bridges (SwiftUI, Compose, MiniProgram)
    const meta = { name: tonePack.manifest.name.en };
    const swift = exportSwiftUI(tonePack.tokensCss, meta);
    expect(swift).toContain("public enum Breakpoints");
    expect(swift).toContain("public enum Density");
    expect(swift).toContain("case compact");

    const compose = exportCompose(tonePack.tokensCss, meta);
    expect(compose).toContain("object Breakpoints");
    expect(compose).toContain("enum class Density");

    const wxss = exportMiniProgram(tonePack.tokensCss, meta);
    expect(wxss).toContain("--tone-bp-lg: 1024px;");
    expect(wxss).toContain(".tone-density-compact");
    expect(wxss).toContain(".tone-density-spacious");

    // 4. Unified Brand Kit public assets
    const publicDir = resolve(import.meta.dirname, "../../../../apps/web/public");
    for (const file of [
      "logo.svg",
      "logo-dark.svg",
      "logo-mono.svg",
      "favicon.svg",
      "favicon.ico",
      "og-image.png",
      "site.webmanifest",
    ]) {
      expect(existsSync(join(publicDir, file))).toBe(true);
    }
    const manifestJson = JSON.parse(readFileSync(join(publicDir, "site.webmanifest"), "utf-8")) as {
      background_color: string;
      theme_color: string;
    };
    expect(manifestJson.background_color).toBe(TONE_DEFAULT_CANVAS_SCHEMA.light.bg);
    expect(manifestJson.theme_color).toBe(TONE_DEFAULT_CANVAS_SCHEMA.light.bg);
  });

  it("enforces RFC 2119 Brand House compliance rules (MUST failures vs SHOULD advisories)", () => {
    const clean = auditBrandComplianceRules({
      slug: "tone",
      code: `<button className="tone-focus transition-colors bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] font-medium z-[var(--tone-z-header)]">Save changes</button>`,
    });
    expect(clean.passed).toBe(true);
    expect(clean.mustCount).toBe(0);
    expect(clean.shouldCount).toBe(0);

    const violations = auditBrandComplianceRules({
      slug: "tone",
      code: `<div className="transition-all font-serif font-extrabold outline-none z-[9999] bg-[var(--tone-neutral-200)] backdrop-blur-md">Bad Card</div>`,
    });
    expect(violations.passed).toBe(false);
    const ruleIds = violations.violations.map((v) => v.ruleId);
    expect(ruleIds).toContain("TONE-001");
    expect(ruleIds).toContain("TONE-002");
    expect(ruleIds).toContain("TONE-003");
    expect(ruleIds).toContain("TONE-004");
    expect(ruleIds).toContain("TONE-005");
    expect(ruleIds).toContain("TONE-006");
    expect(ruleIds).toContain("TONE-007");
    expect(violations.mustCount).toBe(7);
    expect(violations.shouldCount).toBe(0);

    const fontBoldRes = auditBrandComplianceRules({
      slug: "tone",
      code: `<span className="font-bold">Bold</span>`,
    });
    expect(fontBoldRes.passed).toBe(false);
    expect(fontBoldRes.violations.map((v) => v.ruleId)).toContain("TONE-003");

    // Layout backdrop-blur now fails MUST gate; legitimate ToneGlass overlay should not warn
    const overlayGlass = auditBrandComplianceRules({
      slug: "tone",
      code: `<ToneGlass className="backdrop-blur-md">Overlay</ToneGlass>`,
    });
    expect(overlayGlass.passed).toBe(true);
    expect(overlayGlass.mustCount).toBe(0);
    expect(overlayGlass.shouldCount).toBe(0);

    // outline-none WITH focus-visible recovery is valid
    const focusSafe = auditBrandComplianceRules({
      slug: "tone",
      code: `<button className="outline-none focus-visible:ring-2">OK</button>`,
    });
    expect(focusSafe.passed).toBe(true);
  });

  it("enforces TONE-009 hard 12px typography floor and bans AI-slop micro uppercase eyebrows", () => {
    // Positive violations: sub-12px Tailwind arbitrary font sizes (1px–11.9px, including 8px/8.5px/9.5px/10.5px/11.5px, .5rem, 0.0xrem, 0.5px)
    for (const badSize of [
      "text-[0.5px]",
      "text-[.5px]",
      "text-[8px]",
      "text-[8.5px]",
      "text-[9px]",
      "text-[9.5px]",
      "text-[10px]",
      "text-[10.5px]",
      "text-[11px]",
      "text-[11.5px]",
      "text-[11.9px]",
      "sm:text-[10px]",
      "text-[length:10.5px]",
      "text-[0.6875rem]",
      "text-[.5rem]",
      "text-[0.05rem]",
    ]) {
      const res = auditBrandComplianceRules({
        slug: "tone",
        code: `<span className="${badSize}">Tiny</span>`,
      });
      expect(res.passed).toBe(false);
      expect(res.violations.map((v) => v.ruleId)).toContain("TONE-009");
    }

    // Positive violations: sub-12px CSS font-size & inline/numeric JS/JSX/SVG fontSize
    for (const badCss of [
      `.chip { font-size: 0.5px; }`,
      `.chip { font-size: 8.5px; }`,
      `.chip { font-size: 9px; }`,
      `.chip { font-size: 10.5px; }`,
      `.chip { font-size: 11px; }`,
      `.chip { font-size: 11.9px; }`,
      `.chip { font-size: 0.625rem; }`,
      `.chip { font-size: .5rem; }`,
      `.chip { font-size: 0.05rem; }`,
      `.chip { font-size: var(--tone-text-2xs); }`,
    ]) {
      const res = auditBrandComplianceRules({ slug: "tone", css: badCss });
      expect(res.passed).toBe(false);
      expect(res.violations.map((v) => v.ruleId)).toContain("TONE-009");
    }

    for (const badInlineSize of [
      `<span style={{ fontSize: "10.5px" }}>Tiny</span>`,
      `<span style={{ fontSize: 10 }}>Tiny</span>`,
      `<XAxis tick={{ fontSize: 11 }} />`,
      `<text fontSize={11}>Tiny</text>`,
      `<text fontSize="10">Tiny</text>`,
      `<text font-size="10">Tiny</text>`,
      `<span style={{ fontSize: ".5rem" }}>Tiny</span>`,
      `<span style={{ fontSize: "0.05rem" }}>Tiny</span>`,
    ]) {
      const res = auditBrandComplianceRules({ slug: "tone", code: badInlineSize });
      expect(res.passed).toBe(false);
      expect(res.violations.map((v) => v.ruleId)).toContain("TONE-009");
    }

    // Positive violation: deprecated --tone-text-2xs usage in TSX
    const deprecated2xs = auditBrandComplianceRules({
      slug: "tone",
      code: `<span className="text-[length:var(--tone-text-2xs)]">Micro</span>`,
    });
    expect(deprecated2xs.passed).toBe(false);
    expect(deprecated2xs.violations.map((v) => v.ruleId)).toContain("TONE-009");

    // Positive violations: micro ALL-CAPS tracked eyebrows (single-line & multi-line, Tailwind & inline var(--tone-text-xs))
    for (const badEyebrow of [
      `<span className="text-xs uppercase tracking-wider">01 · OVERVIEW</span>`,
      `<span className="uppercase tracking-[0.08em] text-[12px] font-medium">SECTION</span>`,
      `<span className="text-[length:var(--tone-text-xs)] font-semibold tracking-widest uppercase">LABEL</span>`,
      `<span className="text-[0.75rem] uppercase tracking-wider">SECTION</span>`,
      `<span style={{ fontSize: "var(--tone-text-xs)" }} className="uppercase tracking-wider">SECTION</span>`,
      `<span\n  style={{ fontSize: "var(--tone-text-xs)" }}\n  className="uppercase tracking-wider"\n>SECTION</span>`,
      `<span\n  className={[\n    "text-[0.75rem]",\n    "uppercase",\n    "tracking-wider",\n  ].join(" ")}\n>SECTION</span>`,
      `<span\n  className={\`\n    text-xs\n    uppercase\n    tracking-[0.08em]\n  \`}\n>SECTION</span>`,
    ]) {
      const res = auditBrandComplianceRules({ slug: "tone", code: badEyebrow });
      expect(res.passed).toBe(false);
      expect(res.violations.map((v) => v.ruleId)).toContain("TONE-009");
    }

    // Negative cases: >= 12px sizes, normal-case text-sm/text-caption, compact kbd/badge without uppercase+tracking, nested JSX props, comments, and CSS custom property declarations
    const validSnippets = [
      `<p className="text-[15px] text-[var(--tone-ink)]">Primary body copy</p>`,
      `<span className="text-[14px] text-[var(--tone-ink-secondary)]">Secondary copy</span>`,
      `<span className="text-[13px] text-[var(--tone-ink-muted)]">Compact metadata</span>`,
      `<span className="text-[1.15rem]">Wordmark</span>`,
      `<span style={{ fontSize: 12 }}>Floor</span>`,
      `<XAxis tick={{ fontSize: 12 }} />`,
      `<text fontSize="12">Floor</text>`,
      `<text font-size="12">Floor</text>`,
      `<kbd className="text-xs font-mono">⌘K</kbd>`,
      `<span className="text-[12px] font-medium">v1.0</span>`,
      `<span className="text-[12.5px] tracking-tight">Tag</span>`,
      `<span className="text-[100px] font-semibold">Hero</span>`,
      `<span className="text-[length:var(--tone-text-sm)] font-medium">Section</span>`,
      `<ToneCard\n  header={<span className="text-xs">v1.0</span>}\n  badge={<span className="uppercase">HEX</span>}\n  className="tracking-tight"\n/>`,
      `/* text-[10px] font-size: 9px var(--tone-text-2xs) text-xs uppercase tracking-wider */`,
      `// text-[11px] --tone-text-2xs`,
    ];
    for (const okCode of validSnippets) {
      const res = auditBrandComplianceRules({ slug: "tone", code: okCode });
      expect(res.violations.filter((v) => v.ruleId === "TONE-009")).toHaveLength(0);
    }

    // Verify URLs (quoted or unquoted CSS url(https://...)) on the same line never mask violations
    const urlSameLine = auditBrandComplianceRules({
      slug: "tone",
      code: `<a href="https://tonenote.chendahuang.com" className="transition-all font-extrabold z-[9999] text-[10px]">Link</a>`,
    });
    expect(urlSameLine.passed).toBe(false);
    expect(urlSameLine.violations.map((v) => v.ruleId)).toEqual(
      expect.arrayContaining(["TONE-001", "TONE-003", "TONE-005", "TONE-009"])
    );

    const cssUnquotedUrl = auditBrandComplianceRules({
      slug: "tone",
      css: `.hero { background: url(https://tonenote.chendahuang.com/og-image.png); transition: all 200ms; font-size: 10px; }`,
    });
    expect(cssUnquotedUrl.passed).toBe(false);
    expect(cssUnquotedUrl.violations.map((v) => v.ruleId)).toEqual(
      expect.arrayContaining(["TONE-001", "TONE-009"])
    );

    // Negative case: CSS custom property declaration (`--tone-text-2xs: ...`) and full `tokens.css` must not false-positive
    const tokenDecl = auditBrandComplianceRules({
      slug: "tone",
      css: `:root { --tone-ui-font-size: 15px; /* @deprecated */ --tone-text-2xs: max(calc(var(--tone-ui-font-size) - 3px), 12px); --tone-text-xs: max(calc(var(--tone-ui-font-size) - 3px), 12px); font-size: 12px; }`,
    });
    expect(tokenDecl.violations.filter((v) => v.ruleId === "TONE-009")).toHaveLength(0);

    const fullTokensAudit = auditBrandComplianceRules({
      slug: "tone",
      css: tonePack.tokensCss,
    });
    expect(fullTokensAudit.violations.filter((v) => v.ruleId === "TONE-009")).toHaveLength(0);

    // Verify tokens.css locks the 12px / 13px / 14px typography floor and removes uppercase from .tone-eyebrow
    expect(tonePack.tokensCss).toContain(
      "--tone-text-2xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);"
    );
    expect(tonePack.tokensCss).toContain(
      "--tone-text-xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);"
    );
    expect(tonePack.tokensCss).toContain(
      "--tone-text-sm: max(calc(var(--tone-ui-font-size) - 2px), 13px);"
    );
    expect(tonePack.tokensCss).toContain(
      "--tone-text-caption: max(calc(var(--tone-ui-font-size) - 1px), 14px);"
    );
  });

  it("enforces TONE-016 polarity token isolation (bans pairing colored surfaces with --tone-ink-on-primary or --tone-bevel-primary)", () => {
    const violatingSnippets: Array<{ code?: string; css?: string }> = [
      {
        code: `<button className="bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-primary)]">Publish</button>`,
      },
      {
        code: `<button className="bg-[var(--tone-danger-solid)] text-[var(--tone-ink-on-danger)] shadow-[var(--tone-bevel-primary)]">Delete</button>`,
      },
      {
        code: `<span style={{ backgroundColor: "var(--tone-accent)", color: "var(--tone-ink-on-primary)" }} />`,
      },
      {
        css: `.bad-cta { background-color: var(--tone-accent-solid); box-shadow: var(--tone-bevel-primary); }`,
      },
    ];
    for (const input of violatingSnippets) {
      const res = auditBrandComplianceRules({ slug: "tone", ...input });
      expect(res.passed).toBe(false);
      expect(res.violations.map((v) => v.ruleId)).toContain("TONE-016");
    }

    const validSnippets: Array<{ code?: string; css?: string }> = [
      {
        code: `<button className="bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] shadow-[var(--tone-bevel-primary)]">Primary</button>`,
      },
      {
        code: `<button className="bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)] shadow-[var(--tone-bevel-solid)]">Accent</button>`,
      },
      {
        code: `<button className={isPrimary ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]" : "bg-[var(--tone-accent-solid)] text-[var(--tone-ink-on-accent)]"}>Switch</button>`,
      },
      {
        code: '<Link className={`btn ${isAi ? "bg-[var(--tone-accent)] text-[var(--tone-ink-on-accent)]" : "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"}`}>AI</Link>',
      },
      {
        css: `.good-cta { background-color: var(--tone-accent-solid); color: var(--tone-ink-on-accent); box-shadow: var(--tone-bevel-solid); }`,
      },
    ];
    for (const input of validSnippets) {
      const res = auditBrandComplianceRules({ slug: "tone", ...input });
      expect(res.violations.filter((v) => v.ruleId === "TONE-016")).toHaveLength(0);
    }
  });

  it("enforces TONE-011..015 & TONE-017 anti-half-migration, anti-slop copy, and exact line reporting", () => {
    const declaredVars = new Set([
      "--tone-bg",
      "--tone-bg-surface",
      "--tone-ink",
      "--tone-ink-secondary",
      "--tone-ink-muted",
      "--tone-border",
    ]);

    const halfMigratedCode = [
      `import * as Dialog from "@radix-ui/react-dialog";`,
      `export function HalfMigratedPanel() {`,
      `  return (`,
      `    <section className="bg-white border border-gray-200 text-[var(--tone-text-primary)]">`,
      `      <span className="text-sm uppercase tracking-wider">01 · OVERVIEW</span>`,
      `      <h2>Workspace</h2>`,
      `      <p className="text-xs text-[var(--tone-ink-muted)] opacity-70">在这里管理您的团队偏好设置与权限。</p>`,
      `      <Dialog.Trigger asChild>`,
      `        <button className="bg-[#121212] text-slate-500">Save</button>`,
      `      </Dialog.Trigger>`,
      `    </section>`,
      `  );`,
      `}`,
    ].join("\n");

    const res = auditBrandComplianceRules({
      slug: "tone",
      code: halfMigratedCode,
      declaredVars,
    });
    expect(res.passed).toBe(false);
    const byId = new Map(res.violations.map((v) => [v.ruleId, v]));

    expect(byId.get("TONE-011")?.line).toBe(4);
    expect(byId.get("TONE-011")?.matches).toEqual(
      expect.arrayContaining(["bg-white", "border-gray-200", "text-slate-500"])
    );
    expect(byId.get("TONE-012")?.line).toBe(7);
    expect(byId.get("TONE-013")?.line).toBe(7);
    expect(byId.get("TONE-014")?.line).toBe(1);
    expect(byId.get("TONE-015")?.line).toBe(9);
    expect(byId.get("TONE-015")?.matches).toContain("bg-[#121212]");
    expect(byId.get("TONE-017")?.line).toBe(4);
    expect(byId.get("TONE-017")?.message).toContain("--tone-ink");

    // Verify each TONE-013 sub-pattern independently (numbered eyebrow, filler subtitle, wide-tracked uppercase)
    for (const badCopy of [
      `<span>01 · SETTINGS</span>`,
      `<p className="text-[12px] text-[var(--tone-ink-muted)]">Secondary caption</p>`,
      `<span className="text-sm uppercase tracking-widest">Section</span>`,
      `<div className="text-[14px]">Manage your workspace settings here</div>`,
      `<ToneSettingsSection description="点击下方按钮以保存您的偏好设置" />`,
    ]) {
      const copyRes = auditBrandComplianceRules({ slug: "tone", code: badCopy });
      expect(copyRes.passed, `expected TONE-013 failure for: ${badCopy}`).toBe(false);
      expect(copyRes.violations.map((v) => v.ruleId)).toContain("TONE-013");
    }

    // Verify tone-compliance-ignore directives & clean Tone UI snippet pass with 0 violations
    const cleanCode = [
      `export function CleanPanel() {`,
      `  return (`,
      `    <section className="bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]">`,
      `      <h2 className="text-[18px] font-semibold">Workspace</h2>`,
      `      <span className="text-xs font-mono">v1.0</span>`,
      `      {/* tone-compliance-ignore:start */}`,
      `      <div className="bg-[#ffffff] text-[#000000]">Print preview specimen</div>`,
      `      {/* tone-compliance-ignore:end */}`,
      `      // tone-compliance-ignore-next-line`,
      `      <div className="bg-white">Intentional specimen</div>`,
      `    </section>`,
      `  );`,
      `}`,
    ].join("\n");
    const cleanRes = auditBrandComplianceRules({
      slug: "tone",
      code: cleanCode,
      declaredVars,
    });
    expect(cleanRes.passed).toBe(true);
    expect(cleanRes.violations).toEqual([]);
  });
});
