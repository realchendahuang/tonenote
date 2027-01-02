import { readFileSync } from "node:fs";
import { resolve } from "node:path";
import { describe, expect, it } from "vitest";
import {
  assembleLayeredTokensCss,
  renderGeneratedTokensCss,
  renderNativeFallbacksGeneratedTs,
} from "../../../../scripts/build-tokens.ts";
import {
  TONE_GLASS_SCHEMA,
  TONE_STATUS_SCHEMA,
  validateToneTokenSchema,
} from "../../../tokens/src/index.ts";
import { compositeOver, contrastRatio, parseColor } from "../color.ts";
import {
  buildDtcgTokens,
  buildFigmaVariables,
  extractCssVariablesByMode,
  parseColorMixSrgb,
  resolveColorMixExpressions,
} from "../dtcg.ts";
import { exportCompose } from "../export-native/compose.ts";
import { exportMiniProgram } from "../export-native/miniprogram.ts";
import { extractNativeTokenModel } from "../export-native/shared.ts";
import { exportSwiftUI } from "../export-native/swiftui.ts";
import { buildTailwindV4ThemeCss, buildToneTailwindBridgeCss } from "../export-tailwind.ts";
import {
  deriveToneOklchTheme,
  TONE_ACCENT_PRESETS,
  TONE_PALETTE_FAMILIES,
} from "../theme-engine.ts";
import type { SystemManifest } from "../types.ts";

const ROOT = resolve(import.meta.dirname, "../../../..");
const STYLES_DIR = resolve(ROOT, "registry/systems/brands/tone/styles");
const PACK_JSON_PATH = resolve(ROOT, "registry/systems/brands/tone/pack.json");

function buildFreshTokensCssInMemory(): string {
  const generated01 = renderGeneratedTokensCss();
  return assembleLayeredTokensCss(STYLES_DIR, generated01);
}

function measureOnBackground(fgRaw: string, bgRaw: string): number {
  const bg = parseColor(bgRaw);
  const fg = parseColor(fgRaw);
  if (!bg || !fg) {
    throw new Error(`Unable to parse color pair: fg=${fgRaw}, bg=${bgRaw}`);
  }
  const effectiveFg = fg.a < 1 ? compositeOver(fg, bg) : fg;
  return contrastRatio(effectiveFg, bg);
}

describe("Token Schema, DTCG color-mix, Dark Selector Isolation, Theme Engine, Tailwind Bridge & Native Exports", () => {
  const manifest = JSON.parse(readFileSync(PACK_JSON_PATH, "utf-8")) as SystemManifest;
  const freshTokensCss = buildFreshTokensCssInMemory();

  it("validates single-source token schema including 5 semantic status groups and dark glass caps", () => {
    const res = validateToneTokenSchema();
    expect(res.checkedCanvases).toBeGreaterThanOrEqual(4);
    expect(TONE_STATUS_SCHEMA.light.warning.base).toBe("#b87700");
    expect(TONE_GLASS_SCHEMA.light.barSaturate).toBe("170%");
    expect(TONE_GLASS_SCHEMA.dark.barSaturate).toBe("140%");
    expect(TONE_GLASS_SCHEMA.dark.pillFill).toContain("0.055");
    expect("clarity" in TONE_GLASS_SCHEMA.light).toBe(false);
    expect("clarity" in TONE_GLASS_SCHEMA.dark).toBe(false);
  });

  it("emits single golden unified Liquid Glass tokens with zero data-tone-glass-clarity modifiers", () => {
    expect(freshTokensCss).not.toContain("data-tone-glass-clarity");
    const { light, dark } = extractCssVariablesByMode(freshTokensCss);

    // Pure unified Dark Liquid Glass tokens (brightness: 1, saturate <= 150%)
    expect(dark.get("--tone-glass-bg")).toBe("rgba(20, 20, 24, 0.58)");
    expect(dark.get("--tone-glass-floating-bg")).toBe("rgba(20, 20, 24, 0.58)");
    expect(dark.get("--tone-glass-floating-blur")).toBe("16px");
    expect(dark.get("--tone-glass-bar-bg")).toBe("rgba(14, 14, 16, 0.70)");
    expect(dark.get("--tone-glass-saturate")).toBe("145%");

    // Pure unified Light Liquid Glass tokens
    expect(light.get("--tone-glass-bg")).toBe("rgba(255, 255, 255, 0.54)");
    expect(light.get("--tone-glass-floating-bg")).toBe("rgba(255, 255, 255, 0.54)");
    expect(light.get("--tone-glass-floating-blur")).toBe("16px");
    expect(light.get("--tone-glass-floating-saturate")).toBe("185%");
    expect(light.get("--tone-glass-bar-saturate")).toBe("170%");
    expect(light.get("--tone-warning")).toBe("#b87700");
    expect(dark.get("--tone-primary-hover")).toBe("#e4e4e7");
    expect(light.get("--tone-page-max-w")).toBe("var(--tone-container-lg)");
    expect(light.get("--tone-stack-gap")).toBe("var(--tone-gap-field)");
  });

  it("evaluates CSS Color 5 color-mix(in srgb, ...) accurately and preserves border-control-soft & focus shadows in DTCG/Figma", () => {
    const mixedControl = parseColorMixSrgb("color-mix(in srgb, #8f8d86 55%, #e6e6e1)");
    expect(mixedControl).not.toBeNull();
    expect(mixedControl?.a).toBeCloseTo(1, 3);
    // DTCG sRGB channels are normalized in [0, 1] (~0.714 ≈ 182/255)
    expect(mixedControl?.r).toBeGreaterThanOrEqual(0.66);
    expect(mixedControl?.r).toBeLessThanOrEqual(0.75);

    const mixedAlpha = parseColorMixSrgb("color-mix(in srgb, #1a1a17 18%, transparent)");
    expect(mixedAlpha).not.toBeNull();
    expect(mixedAlpha?.a).toBeCloseTo(0.18, 2);

    const resolvedShadow = resolveColorMixExpressions(
      "0 0 0 3px color-mix(in srgb, #ce2d32 20%, transparent)"
    );
    expect(resolvedShadow).not.toContain("color-mix(");
    expect(resolvedShadow).toContain("rgba(206, 45, 50, 0.2)");

    const pack = { manifest, tokensCss: freshTokensCss };
    const dtcg = buildDtcgTokens(pack);
    expect(dtcg.color["tone-border-control-soft"]).toBeDefined();
    expect(dtcg.shadow["tone-shadow-input-focus"]).toBeDefined();
    expect(dtcg.shadow["tone-shadow-danger-focus"]).toBeDefined();
    expect(dtcg.shadow["tone-shadow-focus"]).toBeDefined();

    // Pure golden Dark Liquid Glass tokens in DTCG & Figma
    const glassBgModes = dtcg.color["tone-glass-bg"]?.$extensions?.["com.tonenote.modes"] as
      | { dark?: { alpha?: number } }
      | undefined;
    const glassFloatingModes = dtcg.color["tone-glass-floating-bg"]?.$extensions?.[
      "com.tonenote.modes"
    ] as { dark?: { alpha?: number } } | undefined;
    expect(glassBgModes?.dark?.alpha).toBeCloseTo(0.58, 2);
    expect(glassFloatingModes?.dark?.alpha).toBeCloseTo(0.58, 2);

    const figma = buildFigmaVariables(pack);
    expect(figma.color["tone-border-control-soft"]).toBeDefined();
    expect(figma.modes.dark?.color["tone-border-control-soft"]).toBeDefined();
    expect(figma.modes.dark?.color["tone-glass-bg"]?.$value).toBe("#14141894");
  });

  it("calibrates all 6 core accent presets and all 6 palette families × 5 semantic statuses to WCAG AA", () => {
    // 1. All 6 top-level core accent presets meet >= 4.5:1 on their solid foreground
    for (const preset of TONE_ACCENT_PRESETS) {
      const derived = deriveToneOklchTheme({ accent: preset.id });
      const lightRatio = measureOnBackground(
        derived.lightVars["--tone-ink-on-accent"]!,
        derived.lightVars["--tone-accent-solid"]!
      );
      const darkRatio = measureOnBackground(
        derived.darkVars["--tone-ink-on-accent"]!,
        derived.darkVars["--tone-accent-solid"]!
      );
      expect(lightRatio, `preset=${preset.id} light solid contrast`).toBeGreaterThanOrEqual(4.5);
      expect(darkRatio, `preset=${preset.id} dark solid contrast`).toBeGreaterThanOrEqual(4.5);
    }

    // 2. All 6 palette families derive full 7-token status groups meeting WCAG AA
    const statuses = ["success", "warning", "danger", "info", "ai"] as const;
    for (const family of TONE_PALETTE_FAMILIES) {
      const derived = deriveToneOklchTheme({ accent: family.presets[0]!.id });
      for (const status of statuses) {
        for (const [mode, vars] of [
          ["light", derived.lightVars],
          ["dark", derived.darkVars],
        ] as const) {
          const base = vars[`--tone-${status}`];
          const solid = vars[`--tone-${status}-solid`];
          const solidHover = vars[`--tone-${status}-solid-hover`];
          const ink = vars[`--tone-${status}-ink`];
          const soft = vars[`--tone-${status}-soft`];
          const border = vars[`--tone-${status}-border`];
          const onSolid = vars[`--tone-ink-on-${status}`];

          expect(base).toBeTruthy();
          expect(solid).toBeTruthy();
          expect(solidHover).toBeTruthy();
          expect(ink).toBeTruthy();
          expect(soft).toBeTruthy();
          expect(border).toBeTruthy();
          expect(onSolid).toBeTruthy();

          const bg = vars["--tone-bg"]!;
          const surface = vars["--tone-bg-surface"]!;

          expect(
            measureOnBackground(onSolid!, solid!),
            `${family.id}/${mode}/${status} onSolid/solid`
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            measureOnBackground(ink!, bg),
            `${family.id}/${mode}/${status} ink/bg`
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            measureOnBackground(ink!, surface),
            `${family.id}/${mode}/${status} ink/surface`
          ).toBeGreaterThanOrEqual(4.5);
          expect(
            measureOnBackground(base!, bg),
            `${family.id}/${mode}/${status} base/bg`
          ).toBeGreaterThanOrEqual(3.0);
        }
      }
    }
  });

  it("wraps scoped theme-engine CSS in @layer tone.tokens and yields to high-contrast modes without glass-clarity selectors", () => {
    const derived = deriveToneOklchTheme({ accent: "cobalt", canvas: "sand" });
    expect(derived.css).toContain("@layer tone.tokens {\n@media screen {");
    expect(derived.css.trimEnd().endsWith("}\n}")).toBe(true);
    expect(derived.css).not.toContain("data-tone-glass-clarity");
    expect(derived.css).toContain("--tone-glass-bar-bg:");

    // Contrast-yielding tokens must live inside the prefers-contrast yield media query
    const yieldIdx = derived.css.indexOf("prefers-contrast: no-preference");
    expect(yieldIdx).toBeGreaterThan(-1);
    const afterYield = derived.css.slice(yieldIdx);
    for (const key of [
      "--tone-border-control:",
      "--tone-border-hover:",
      "--tone-success-ink:",
      "--tone-warning-ink:",
      "--tone-danger-ink:",
      "--tone-info-ink:",
      "--tone-ai-ink:",
    ]) {
      expect(afterYield).toContain(key);
    }
  });

  it("deduplicates Tailwind v4 @theme bridge, adds [data-tone-mode='dark'], unifies opaque --accent, and removes retired glass vars", () => {
    const twCss = buildTailwindV4ThemeCss({ manifest, tokensCss: freshTokensCss });
    expect(twCss).toContain('[data-tone-mode="dark"]');
    expect(twCss).toContain("layer(components)");
    expect(twCss.match(/--color-background:/g)?.length).toBe(1);
    expect(twCss.match(/--color-foreground:/g)?.length).toBe(1);
    expect(twCss).toContain("--color-accent: var(--tone-secondary, var(--color-brand-accent));");
    expect(twCss).not.toContain("glass-vessel");
    expect(twCss).not.toContain("glass-lens");
    expect(twCss).not.toContain("glass-substrate");
    expect(twCss).toContain("--color-tone-border-control: var(--tone-border-control);");
    expect(twCss).toContain("--color-tone-border-control-soft: var(--tone-border-control-soft);");
    expect(twCss).toContain("--color-tone-glass-bar-bg: var(--tone-glass-bar-bg);");
    expect(twCss).toContain("--color-tone-glass-pill-bg: var(--tone-glass-pill-bg);");
    expect(twCss).toContain("--color-tone-success-solid: var(--tone-success-solid);");
    expect(twCss).toContain("--color-tone-warning-ink: var(--tone-warning-ink);");

    const bridgeCss = buildToneTailwindBridgeCss(freshTokensCss);
    expect(bridgeCss).toContain('[data-tone-mode="dark"]');
    expect(bridgeCss).toContain("--accent: var(--tone-secondary);");
    expect(bridgeCss).toContain("--sidebar-accent: var(--tone-secondary);");
    expect(bridgeCss).not.toContain("--accent: var(--tone-accent-soft)");
  });

  it("removes retired glass dead tokens, fixes .tone-card concentric radius, and places corner-shape default in @layer tone.base", () => {
    expect(freshTokensCss).not.toContain("--tone-glass-vessel-");
    expect(freshTokensCss).not.toContain("--tone-glass-lens-");
    expect(freshTokensCss).not.toContain("--tone-glass-substrate-");
    expect(freshTokensCss).not.toContain("--tone-glass-caustic");
    expect(freshTokensCss).not.toContain("--tone-glass-tint-base");
    expect(freshTokensCss).not.toContain("--tone-glass-card-shadow");
    expect(freshTokensCss).not.toContain("--tone-glass-nested-recessed-bg");
    expect(freshTokensCss).not.toContain("--tone-glass-bg-local");
    expect(freshTokensCss).not.toContain(".tone-scroll-linked-chrome");
    expect(freshTokensCss).not.toContain("@keyframes tone-scroll-chrome-reveal");

    // .tone-card concentric radius must subtract 4px inner inset, not 20px content padding
    expect(freshTokensCss).toContain(
      "--tone-radius-concentric: max(2px, calc(var(--tone-card-radius) - var(--tone-parent-pad, 4px)));"
    );

    // Default corner-shape fallback must live in @layer tone.base (before @layer tone.utilities)
    const baseLayerIdx = freshTokensCss.indexOf("@layer tone.base {");
    const utilLayerIdx = freshTokensCss.indexOf("@layer tone.utilities {");
    const defaultCornerIdx = freshTokensCss.indexOf(
      ':where([class*="tone-"], [class*="rounded-"], button, input, select, textarea, dialog)'
    );
    expect(baseLayerIdx).toBeGreaterThan(-1);
    expect(utilLayerIdx).toBeGreaterThan(baseLayerIdx);
    expect(defaultCornerIdx).toBeGreaterThan(baseLayerIdx);
    expect(defaultCornerIdx).toBeLessThan(utilLayerIdx);

    // Native fallback generator emits status & 3-primitive glass sections
    const nativeFallbacksTs = renderNativeFallbacksGeneratedTs();
    expect(nativeFallbacksTs).toContain('"status"');
    expect(nativeFallbacksTs).toContain('"barSaturate"');
    expect(nativeFallbacksTs).toContain('"pillBg"');
  });

  it("aligns SwiftUI, Jetpack Compose, and WeChat Mini Program bridges with 3-primitive glass, complete semantic colors, and zero color-mix leakage", () => {
    const model = extractNativeTokenModel(freshTokensCss, { name: "Tone UI" });
    const requiredKeys = [
      "input",
      "recessed",
      "bgSelected",
      "borderControlSoft",
      "successSolid",
      "successInk",
      "onSuccess",
      "warningSolid",
      "warningInk",
      "onWarning",
      "dangerInk",
      "infoSolid",
      "infoInk",
      "onInfo",
      "aiSolid",
      "aiInk",
      "onAi",
      "glassBarBg",
      "glassBarBorder",
      "glassPillBg",
      "glassPillBorder",
    ];
    for (const key of requiredKeys) {
      expect(model.colors[key], `missing native color ${key}`).toBeDefined();
    }
    // Retired 4-tier glass colors must not be present
    expect(model.colors.glassVesselBg).toBeUndefined();
    expect(model.colors.glassLensBg).toBeUndefined();
    expect(model.colors.glassSubstrateBg).toBeUndefined();
    expect(model.colors.glassCaustic).toBeUndefined();

    // borderControlSoft must resolve cleanly (no color-mix fallback) and satisfy WCAG 1.4.11 (>= 3.0:1)
    expect(model.colors.borderControlSoft.lightRaw).not.toContain("color-mix(");
    expect(model.colors.borderControlSoft.light.r).toBeGreaterThanOrEqual(120);
    expect(model.colors.borderControlSoft.light.r).toBeLessThanOrEqual(150);

    const swift = exportSwiftUI(freshTokensCss, { name: "Tone UI" });
    expect(swift).toContain("public static let dialogCornerRadius: CGFloat = 22");
    expect(swift).toContain("public static let blurFrosted: CGFloat = 20");
    expect(swift).toContain("public static let blurTinted: CGFloat = 26");
    expect(swift).toContain("public static let easeExit: Animation");
    expect(swift).toContain("public static let easeExitSpatial: Animation");
    expect(swift).toContain(
      "public static let springDefault: Animation = .spring(response: 0.283, dampingFraction: 0.9)"
    );
    expect(swift).toContain(
      "public static let springSnappy: Animation = .spring(response: 0.261, dampingFraction: 0.878)"
    );
    expect(swift).toContain(
      "public static let springTactile: Animation = .spring(response: 0.251, dampingFraction: 0.75)"
    );
    expect(swift).toContain(
      "public static let springGentle: Animation = .spring(response: 0.351, dampingFraction: 0.95)"
    );
    expect(swift).not.toContain("response: 0.34, dampingFraction: 0.88");
    expect(swift).not.toContain("response: 0.26, dampingFraction: 0.78");
    expect(swift).toContain("case bar");
    expect(swift).toContain("case floating");
    expect(swift).toContain("public var darkSaturation: Double");
    expect(swift).not.toContain("case card");
    expect(swift).not.toContain("case vessel");
    expect(swift).not.toContain("blurCard");

    const compose = exportCompose(freshTokensCss, { name: "Tone UI" });
    expect(compose).toContain("val dialogCornerRadius = 22.dp");
    expect(compose).toContain("val blurFrosted = 20.dp");
    expect(compose).toContain("val blurTinted = 26.dp");
    expect(compose).toContain("val easeExit = CubicBezierEasing(0.4f, 0f, 1f, 1f)");
    expect(compose).toContain("val easeExitSpatial = CubicBezierEasing(0.55f, 0f, 1f, 0.45f)");
    expect(compose).toContain(
      "val springSnappy: SpringSpec<Float> = spring(dampingRatio = 0.878f, stiffness = 577.8f)"
    );
    expect(compose).toContain(
      "val springDefault: SpringSpec<Float> = spring(dampingRatio = 0.9f, stiffness = 494.1f)"
    );
    expect(compose).toContain("Bar(ToneTokens.Glass.blurBar");

    // Verify zero 1ms reduced-motion leftovers & complete reduced-motion selector coverage in assembled CSS
    const reducedBlockStart = freshTokensCss.indexOf("@media (prefers-reduced-motion: reduce)");
    const instantBlockStart = freshTokensCss.indexOf(
      "/* Explicit Zero-Latency Instant Motion Mode",
      reducedBlockStart
    );
    const reducedBlock = freshTokensCss.slice(reducedBlockStart, instantBlockStart);
    expect(reducedBlock).not.toContain(": 1ms;");
    expect(reducedBlock).toContain("--tone-dur-control: 0ms;");
    expect(reducedBlock).toContain(".tone-btn:active:not(:disabled)");
    expect(reducedBlock).toContain(".tone-overlay-close:active:not(:disabled)");
    expect(reducedBlock).toContain(".tone-accordion-chevron");
    expect(reducedBlock).toContain(".tone-select-chevron");
    expect(reducedBlock).toContain(".tone-switch-thumb");
    expect(reducedBlock).toContain(".tone-dialog-content");
    expect(reducedBlock).toContain(".tone-toast-item");
    expect(freshTokensCss).toContain("--tone-ease-exit: cubic-bezier(0.4, 0, 1, 1);");
    expect(freshTokensCss).toContain("--tone-ease-exit-spatial: cubic-bezier(0.55, 0, 1, 0.45);");
    expect(freshTokensCss).toContain(".tone-indicator");
    expect(compose).toContain("val darkSaturation: Float");
    expect(compose).not.toContain("Card(ToneTokens.Glass.blurCard");
    expect(compose).not.toContain("Vessel(");
    expect(compose).not.toContain("blurCard");

    const wxss = exportMiniProgram(freshTokensCss, { name: "Tone UI" });
    expect(wxss).not.toContain("color-mix(");
    expect(wxss).not.toContain("superellipse(");
    expect(wxss).not.toContain("saturate(210%)");
    expect(wxss).not.toContain(".tone-glass-vessel");
    expect(wxss).not.toContain(".tone-glass-lens");
    expect(wxss).not.toContain(".tone-glass-substrate");
    expect(wxss).toContain(".tone-glass-bar");
    expect(wxss).toContain(".tone-glass-floating");
    expect(wxss).toContain(".tone-glass-pill-active");
    expect(wxss).toContain("--tone-border-control-soft:");
    expect(wxss).toContain("--tone-warning-ink:");
    expect(wxss).toMatch(/\.tone-card\s*\{[\s\S]*?border-radius:\s*var\(--tone-radius-lg\);/);
  });
});
