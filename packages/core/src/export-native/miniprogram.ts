import { resolveCssVarValue } from "../token-extractor.ts";
import {
  extractNativeTokenModel,
  parsePxOrCalc,
  pickNativeVar,
  type NativeTokenExportMeta,
} from "./shared.ts";

/**
 * Exports a WeChat Mini Program `tone.wxss` stylesheet defining `page` CSS custom properties,
 * `@media (prefers-color-scheme: dark)` dark-mode overrides, and core Mini Program utility classes.
 */
export function exportMiniProgram(css: string, meta?: NativeTokenExportMeta): string {
  const model = extractNativeTokenModel(css, meta);

  const lightVarLines: string[] = [];
  const emittedLight = new Set<string>();

  for (const [k, raw] of model.lightVars.entries()) {
    let val = resolveCssVarValue(raw, model.lightVars);
    // Evaluate simple calc(14px ± Npx) or max(calc(14px ± Npx), Mpx) font sizes into static px for broad Mini Program compatibility
    const maxCalcMatch = val.match(/^max\(\s*(calc\([^)]+\))\s*,\s*([\d.]+)px\s*\)$/i);
    if (maxCalcMatch) {
      const calcPx = parsePxOrCalc(maxCalcMatch[1], model.lightVars, Number.NaN);
      const floorPx = parseFloat(maxCalcMatch[2]);
      if (!Number.isNaN(calcPx) && !Number.isNaN(floorPx)) {
        val = `${Math.max(calcPx, floorPx)}px`;
      }
    } else if (/^calc\(/i.test(val)) {
      const px = parsePxOrCalc(val, model.lightVars, Number.NaN);
      if (!Number.isNaN(px)) {
        val = `${px}px`;
      }
    }
    lightVarLines.push(`  ${k}: ${val};`);
    emittedLight.add(k);
  }

  const sizeXlPlus = parsePxOrCalc(
    pickNativeVar(model.lightVars, "--tone-text-xl-plus"),
    model.lightVars,
    20
  );

  // Ensure canonical core vars & mobile safe-area vars always exist even on minimal CSS inputs
  const requiredLightFallbacks: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", model.colors.bg.lightRaw],
    ["--tone-canvas-base", model.colors.canvasBase.lightRaw],
    ["--tone-bg-stage", model.colors.stage.lightRaw],
    ["--tone-bg-surface", model.colors.surface.lightRaw],
    ["--tone-bg-card", model.colors.card.lightRaw],
    ["--tone-bg-muted", model.colors.muted.lightRaw],
    ["--tone-bg-popover", model.colors.popover.lightRaw],
    ["--tone-switch-track", model.colors.switchTrack.lightRaw],
    ["--tone-control-accent", model.colors.controlAccent.lightRaw],
    ["--tone-rail", model.colors.rail.lightRaw],
    ["--tone-rivet", model.colors.rivet.lightRaw],
    ["--tone-optical-grid-line", model.colors.opticalGridLine.lightRaw],
    ["--tone-ink", model.colors.ink.lightRaw],
    ["--tone-ink-muted", model.colors.inkMuted.lightRaw],
    ["--tone-primary", model.colors.primary.lightRaw],
    ["--tone-ink-on-primary", model.colors.onPrimary.lightRaw],
    ["--tone-secondary", model.colors.secondary.lightRaw],
    ["--tone-ink-on-secondary", model.colors.onSecondary.lightRaw],
    ["--tone-accent", model.colors.accent.lightRaw],
    ["--tone-border", model.colors.border.lightRaw],
    ["--tone-border-strong", model.colors.borderStrong.lightRaw],
    ["--tone-danger-solid", model.colors.dangerSolid.lightRaw],
    ["--tone-ink-on-danger", model.colors.onDanger.lightRaw],
    ["--tone-shadow-sm", "0 1px 3px rgba(0, 0, 0, 0.06), 0 1px 2px -1px rgba(0, 0, 0, 0.04)"],
    ["--tone-ease-out", "cubic-bezier(0.23, 1, 0.32, 1)"],
    ["--tone-glass-bg", model.colors.glassBg.lightRaw],
    ["--tone-glass-bg-clear", model.colors.glassBgClear.lightRaw],
    ["--tone-glass-bg-elevated", model.colors.glassBgElevated.lightRaw],
    ["--tone-glass-bar-bg", "rgba(255, 255, 255, 0.72)"],
    ["--tone-glass-bar-border", "rgba(9, 9, 11, 0.07)"],
    ["--tone-glass-bar-shadow", "inset 0 -0.5px 0 rgba(255, 255, 255, 0.75)"],
    [
      "--tone-glass-fill",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.76) 0%, rgba(255, 255, 255, 0.18) 42%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-clear",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.48) 0%, rgba(255, 255, 255, 0.08) 45%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-elevated",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.92) 0%, rgba(255, 255, 255, 0.45) 48%, rgba(255, 255, 255, 0.28) 100%)",
    ],
    ["--tone-glass-border", model.colors.glassBorder.lightRaw],
    ["--tone-glass-specular", model.colors.glassSpecular.lightRaw],
    ["--tone-glass-specular-mid", "rgba(255, 255, 255, 0.22)"],
    ["--tone-glass-specular-bottom", "rgba(255, 255, 255, 0.62)"],
    ["--tone-glass-caustic", model.colors.glassCaustic.lightRaw],
    [
      "--tone-glass-card-shadow",
      "0 16.5px 36px rgba(0, 0, 0, 0.08), 0 26.4px 55.9px rgba(0, 0, 0, 0.08)",
    ],
    [
      "--tone-glass-dialog-shadow",
      "0 20px 48px rgba(0, 0, 0, 0.105), 0 3px 10px rgba(0, 0, 0, 0.045)",
    ],
    ["--tone-glass-substrate-bg", model.colors.glassSubstrateBg.lightRaw],
    ["--tone-glass-substrate-fill", "none"],
    ["--tone-glass-substrate-blur", `${model.glassTiers.substrate.blur}px`],
    [
      "--tone-glass-substrate-saturate",
      `${Math.round(model.glassTiers.substrate.saturate * 100)}%`,
    ],
    ["--tone-glass-substrate-border", model.colors.glassSubstrateBorder.lightRaw],
    ["--tone-glass-substrate-shadow", "0 2px 10px -4px rgba(0, 0, 0, 0.05)"],
    ["--tone-glass-vessel-bg", model.colors.glassVesselBg.lightRaw],
    ["--tone-glass-vessel-fill", "none"],
    ["--tone-glass-vessel-blur", `${model.glassTiers.vessel.blur}px`],
    ["--tone-glass-vessel-saturate", `${Math.round(model.glassTiers.vessel.saturate * 100)}%`],
    ["--tone-glass-vessel-border", model.colors.glassVesselBorder.lightRaw],
    ["--tone-glass-vessel-shadow", "var(--tone-glass-card-shadow)"],
    ["--tone-glass-lens-bg", model.colors.glassLensBg.lightRaw],
    ["--tone-glass-lens-fill", "var(--tone-glass-fill-clear)"],
    ["--tone-glass-lens-blur", `${model.glassTiers.lens.blur}px`],
    ["--tone-glass-lens-saturate", `${Math.round(model.glassTiers.lens.saturate * 100)}%`],
    ["--tone-glass-lens-border", model.colors.glassLensBorder.lightRaw],
    [
      "--tone-glass-lens-shadow",
      "0 6px 18px -5px rgba(0, 0, 0, 0.095), 0 1.5px 3.5px rgba(0, 0, 0, 0.05), inset 0 1px 1px rgba(255, 255, 255, 0.94), inset 0 -1px 1.5px rgba(0, 0, 0, 0.045)",
    ],
    ["--tone-glass-floating-bg", model.colors.glassFloatingBg.lightRaw],
    ["--tone-glass-floating-fill", "var(--tone-glass-fill)"],
    ["--tone-glass-floating-blur", `${model.glassTiers.floating.blur}px`],
    ["--tone-glass-floating-saturate", `${Math.round(model.glassTiers.floating.saturate * 100)}%`],
    ["--tone-glass-floating-border", model.colors.glassFloatingBorder.lightRaw],
    ["--tone-glass-floating-shadow", "var(--tone-glass-dialog-shadow)"],
    ["--tone-glass-nested-bg", model.colors.glassNestedBg.lightRaw],
    ["--tone-glass-nested-recessed-bg", model.colors.glassNestedRecessedBg.lightRaw],
    ["--tone-glass-nested-border", model.colors.glassNestedBorder.lightRaw],
    [
      "--tone-glass-blur",
      `${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur"), model.lightVars, 14)}px`,
    ],
    [
      "--tone-glass-blur-clear",
      `${parsePxOrCalc(pickNativeVar(model.lightVars, "--tone-glass-blur-clear"), model.lightVars, 4)}px`,
    ],
    ["--tone-glass-saturate", pickNativeVar(model.lightVars, "--tone-glass-saturate") ?? "150%"],
    [
      "--tone-glass-brightness",
      pickNativeVar(model.lightVars, "--tone-glass-brightness") ?? "1.02",
    ],
    ["--tone-glass-contrast", pickNativeVar(model.lightVars, "--tone-glass-contrast") ?? "1.01"],
    [
      "--tone-glass-shadow",
      pickNativeVar(model.lightVars, "--tone-glass-shadow") ??
        "0 10px 30px -10px rgba(9, 9, 11, 0.09), 0 2px 8px -2px rgba(9, 9, 11, 0.04), inset 0 0.5px 0 rgba(255, 255, 255, 0.55), inset 0 -0.5px 0 rgba(255, 255, 255, 0.28)",
    ],
    [
      "--tone-glass-shadow-sm",
      pickNativeVar(model.lightVars, "--tone-glass-shadow-sm") ??
        "0 2px 10px -3px rgba(9, 9, 11, 0.06), 0 1px 2px rgba(9, 9, 11, 0.03), inset 0 0.5px 0 rgba(255, 255, 255, 0.52), inset 0 -0.5px 0 rgba(255, 255, 255, 0.24)",
    ],
    ["--tone-radius-sm", `${model.radii.sm}px`],
    ["--tone-radius-md", `${model.radii.md}px`],
    ["--tone-radius-lg", `${model.radii.lg}px`],
    ["--tone-radius-xl", `${model.radii.xl}px`],
    ["--tone-radius-pill", `${model.radii.pill}px`],
    ["--tone-weight-light", `${model.weight.light}`],
    ["--tone-text-xs", `${model.fontSizes.sizeXs}px`],
    ["--tone-text-sm", `${model.fontSizes.sizeSm}px`],
    ["--tone-text-base", `${model.fontSizes.sizeBase}px`],
    ["--tone-text-lg", `${model.fontSizes.sizeLg}px`],
    ["--tone-text-xl", `${model.fontSizes.sizeXl}px`],
    ["--tone-text-xl-plus", `${sizeXlPlus}px`],
    ["--tone-text-2xl", `${model.fontSizes.size2xl}px`],
    ["--tone-text-3xl", `${model.fontSizes.size3xl}px`],
    ["--tone-text-display-sm", `${model.fontSizes.sizeDisplaySm}px`],
    ["--tone-text-display-md", `${model.fontSizes.sizeDisplayMd}px`],
    ["--tone-text-display-lg", `${model.fontSizes.sizeDisplayLg}px`],
    ["--tone-safe-top", "env(safe-area-inset-top, 0px)"],
    ["--tone-safe-bottom", "env(safe-area-inset-bottom, 0px)"],
    ["--tone-mobile-header-h", `${model.spacing.mobileHeaderHeight}px`],
    ["--tone-mobile-tabbar-h", `${model.spacing.mobileTabbarHeight}px`],
    ["--tone-opacity-disabled", `${model.opacityDisabled}`],
    ["--tone-ink-disabled", model.colors.inkDisabled.lightRaw],
    ["--tone-bg-disabled", model.colors.bgDisabled.lightRaw],
    ["--tone-chart-1", model.colors.chart1.lightRaw],
    ["--tone-chart-2", model.colors.chart2.lightRaw],
    ["--tone-chart-3", model.colors.chart3.lightRaw],
    ["--tone-chart-4", model.colors.chart4.lightRaw],
    ["--tone-chart-5", model.colors.chart5.lightRaw],
    ["--tone-chart-6", model.colors.chart6.lightRaw],
    ["--tone-chart-7", model.colors.chart7.lightRaw],
    ["--tone-chart-8", model.colors.chart8.lightRaw],
    ["--tone-space-0-5", `${model.spacing.space0_5}px`],
    ["--tone-space-1", `${model.spacing.space1}px`],
    ["--tone-space-1-5", `${model.spacing.space1_5}px`],
    ["--tone-space-2", `${model.spacing.space2}px`],
    ["--tone-space-3", `${model.spacing.space3}px`],
    ["--tone-space-4", `${model.spacing.space4}px`],
    ["--tone-space-5", `${model.spacing.space5}px`],
    ["--tone-space-6", `${model.spacing.space6}px`],
    ["--tone-space-8", `${model.spacing.space8}px`],
    ["--tone-space-10", `${model.spacing.space10}px`],
    ["--tone-space-12", `${model.spacing.space12}px`],
    ["--tone-space-16", `${model.spacing.space16}px`],
    ["--tone-gap-inline", `${model.spacing.gapInline}px`],
    ["--tone-gap-field", `${model.spacing.gapField}px`],
    ["--tone-gap-section", `${model.spacing.gapSection}px`],
    ["--tone-page-px", `${model.spacing.pagePx}px`],
    ["--tone-grid-gutter", `${model.spacing.gridGutter}px`],
    ["--tone-bp-sm", `${model.breakpoints.sm}px`],
    ["--tone-bp-md", `${model.breakpoints.md}px`],
    ["--tone-bp-lg", `${model.breakpoints.lg}px`],
    ["--tone-bp-xl", `${model.breakpoints.xl}px`],
    ["--tone-bp-2xl", `${model.breakpoints.xl2}px`],
    ["--tone-container-editorial", `${model.spacing.containerEditorial}px`],
    ["--tone-section-py", `${model.spacing.sectionPy}px`],
    ["--tone-section-py-lg", `${model.spacing.sectionPyLg}px`],
    ["--tone-z-base", `${model.zIndex.base}`],
    ["--tone-z-sticky", `${model.zIndex.sticky}`],
    ["--tone-z-header", `${model.zIndex.header}`],
    ["--tone-z-dock", `${model.zIndex.dock}`],
    ["--tone-z-modal", `${model.zIndex.modal}`],
    ["--tone-z-popover", `${model.zIndex.popover}`],
    ["--tone-z-toast", `${model.zIndex.toast}`],
    ["--tone-z-tooltip", `${model.zIndex.tooltip}`],
    ["--tone-icon-xs", `${model.icons.xs}px`],
    ["--tone-icon-sm", `${model.icons.sm}px`],
    ["--tone-icon-md", `${model.icons.md}px`],
    ["--tone-icon-lg", `${model.icons.lg}px`],
    ["--tone-icon-xl", `${model.icons.xl}px`],
    ["--tone-icon-stroke", `${model.icons.stroke}`],
    ["--tone-measure-prose", "65ch"],
    ["--tone-parent-radius", `${model.radii.parentDefault}px`],
    ["--tone-parent-pad", `${model.radii.parentPad}px`],
    [
      "--tone-radius-concentric",
      "max(calc(var(--tone-parent-radius, var(--tone-radius-lg)) - var(--tone-parent-pad, 6px)), 2px)",
    ],
    ["--tone-blur-edge-sm", `${model.blurEdge.sm}px`],
    ["--tone-blur-edge-md", `${model.blurEdge.md}px`],
    ["--tone-blur-edge-lg", `${model.blurEdge.lg}px`],
    [
      "--tone-bevel-primary",
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 0 rgba(0, 0, 0, 0.24), 0 1px 2px rgba(9, 9, 11, 0.14)",
    ],
    [
      "--tone-bevel-pressed",
      "inset 0 1px 2px rgba(0, 0, 0, 0.28), inset 0 -0.5px 0 rgba(255, 255, 255, 0.12)",
    ],
    ["--tone-grid-line", model.colors.gridLine.lightRaw],
    ["--tone-keyboard-inset", `${model.keyboardInset}px`],
  ];
  for (const [k, v] of requiredLightFallbacks) {
    if (!emittedLight.has(k)) {
      lightVarLines.push(`  ${k}: ${v};`);
    }
  }

  const darkVarLines: string[] = [];
  const emittedDark = new Set<string>();
  const darkLookup = new Map<string, string>(model.lightVars);
  for (const [k, v] of model.darkOnlyVars.entries()) {
    darkLookup.set(k, v);
  }
  for (const [k, raw] of model.darkOnlyVars.entries()) {
    const val = resolveCssVarValue(raw, darkLookup);
    darkVarLines.push(`    ${k}: ${val};`);
    emittedDark.add(k);
  }

  const requiredDarkFallbacks: ReadonlyArray<readonly [string, string]> = [
    ["--tone-bg", model.colors.bg.darkRaw],
    ["--tone-canvas-base", model.colors.canvasBase.darkRaw],
    ["--tone-bg-stage", model.colors.stage.darkRaw],
    ["--tone-bg-surface", model.colors.surface.darkRaw],
    ["--tone-bg-card", model.colors.card.darkRaw],
    ["--tone-bg-muted", model.colors.muted.darkRaw],
    ["--tone-bg-popover", model.colors.popover.darkRaw],
    ["--tone-switch-track", model.colors.switchTrack.darkRaw],
    ["--tone-control-accent", model.colors.controlAccent.darkRaw],
    ["--tone-rail", model.colors.rail.darkRaw],
    ["--tone-rivet", model.colors.rivet.darkRaw],
    ["--tone-optical-grid-line", model.colors.opticalGridLine.darkRaw],
    ["--tone-ink", model.colors.ink.darkRaw],
    ["--tone-ink-muted", model.colors.inkMuted.darkRaw],
    ["--tone-primary", model.colors.primary.darkRaw],
    ["--tone-ink-on-primary", model.colors.onPrimary.darkRaw],
    ["--tone-secondary", model.colors.secondary.darkRaw],
    ["--tone-ink-on-secondary", model.colors.onSecondary.darkRaw],
    ["--tone-accent", model.colors.accent.darkRaw],
    ["--tone-border", model.colors.border.darkRaw],
    ["--tone-border-strong", model.colors.borderStrong.darkRaw],
    ["--tone-danger-solid", model.colors.dangerSolid.darkRaw],
    ["--tone-ink-on-danger", model.colors.onDanger.darkRaw],
    ["--tone-glass-bg", model.colors.glassBg.darkRaw],
    ["--tone-glass-bg-clear", model.colors.glassBgClear.darkRaw],
    ["--tone-glass-bg-elevated", model.colors.glassBgElevated.darkRaw],
    ["--tone-glass-bar-bg", "rgba(17, 17, 19, 0.72)"],
    ["--tone-glass-bar-border", "rgba(255, 255, 255, 0.09)"],
    ["--tone-glass-bar-shadow", "inset 0 -0.5px 0 rgba(255, 255, 255, 0.06)"],
    [
      "--tone-glass-fill",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.035) 0%, rgba(255, 255, 255, 0.008) 38%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-clear",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.045) 0%, rgba(255, 255, 255, 0.01) 38%, rgba(255, 255, 255, 0) 100%)",
    ],
    [
      "--tone-glass-fill-elevated",
      "linear-gradient(180deg, rgba(255, 255, 255, 0.05) 0%, rgba(255, 255, 255, 0.012) 38%, rgba(255, 255, 255, 0) 100%)",
    ],
    ["--tone-glass-border", model.colors.glassBorder.darkRaw],
    ["--tone-glass-specular", model.colors.glassSpecular.darkRaw],
    ["--tone-glass-specular-mid", "rgba(255, 255, 255, 0.08)"],
    ["--tone-glass-specular-bottom", "rgba(255, 255, 255, 0.2)"],
    ["--tone-glass-caustic", model.colors.glassCaustic.darkRaw],
    [
      "--tone-glass-card-shadow",
      "0 16.5px 36px rgba(0, 0, 0, 0.24), 0 26.4px 55.9px rgba(0, 0, 0, 0.16)",
    ],
    [
      "--tone-glass-dialog-shadow",
      "0 20px 48px rgba(0, 0, 0, 0.34), 0 4px 12px rgba(0, 0, 0, 0.18)",
    ],
    ["--tone-glass-substrate-bg", model.colors.glassSubstrateBg.darkRaw],
    ["--tone-glass-substrate-fill", "none"],
    ["--tone-glass-substrate-border", model.colors.glassSubstrateBorder.darkRaw],
    ["--tone-glass-vessel-bg", model.colors.glassVesselBg.darkRaw],
    ["--tone-glass-vessel-fill", "none"],
    ["--tone-glass-vessel-border", model.colors.glassVesselBorder.darkRaw],
    ["--tone-glass-lens-bg", model.colors.glassLensBg.darkRaw],
    ["--tone-glass-lens-fill", "var(--tone-glass-fill-clear)"],
    ["--tone-glass-lens-border", model.colors.glassLensBorder.darkRaw],
    ["--tone-glass-floating-bg", model.colors.glassFloatingBg.darkRaw],
    ["--tone-glass-floating-fill", "var(--tone-glass-fill)"],
    ["--tone-glass-floating-border", model.colors.glassFloatingBorder.darkRaw],
    ["--tone-glass-nested-bg", model.colors.glassNestedBg.darkRaw],
    ["--tone-glass-nested-recessed-bg", model.colors.glassNestedRecessedBg.darkRaw],
    ["--tone-glass-nested-border", model.colors.glassNestedBorder.darkRaw],
    ["--tone-glass-brightness", "1"],
    ["--tone-glass-contrast", "1.02"],
    ["--tone-ink-disabled", model.colors.inkDisabled.darkRaw],
    ["--tone-bg-disabled", model.colors.bgDisabled.darkRaw],
    ["--tone-chart-1", model.colors.chart1.darkRaw],
    ["--tone-chart-2", model.colors.chart2.darkRaw],
    ["--tone-chart-3", model.colors.chart3.darkRaw],
    ["--tone-chart-4", model.colors.chart4.darkRaw],
    ["--tone-chart-5", model.colors.chart5.darkRaw],
    ["--tone-chart-6", model.colors.chart6.darkRaw],
    ["--tone-chart-7", model.colors.chart7.darkRaw],
    ["--tone-chart-8", model.colors.chart8.darkRaw],
    [
      "--tone-bevel-primary",
      "inset 0 1px 0 0 rgba(255, 255, 255, 0.22), inset 0 -1px 0 0 rgba(17, 17, 16, 0.24), 0 1px 2px rgba(0, 0, 0, 0.42)",
    ],
    [
      "--tone-bevel-pressed",
      "inset 0 1px 2px rgba(9, 9, 11, 0.34), inset 0 -0.5px 0 rgba(255, 255, 255, 0.35)",
    ],
    ["--tone-grid-line", model.colors.gridLine.darkRaw],
  ];
  for (const [k, v] of requiredDarkFallbacks) {
    if (!emittedDark.has(k)) {
      darkVarLines.push(`    ${k}: ${v};`);
    }
  }

  const darkClassLines = darkVarLines.map((line) => line.replace(/^ {4}/, "  "));

  return `/* ==========================================================================
 * ${model.displayName} (v12.0) — WeChat Mini Program Native Design Tokens (tone.wxss)
 * Generated by Tone UI · Light page variables + Dark prefers-color-scheme + Glass Bridge
 * Usage: Import in app.wxss via @import "./styles/tone.wxss";
 * ========================================================================== */

page {
${lightVarLines.join("\n")}
  background-color: var(--tone-bg);
  color: var(--tone-ink);
  font-size: var(--tone-text-base);
  -webkit-font-smoothing: antialiased;
}

@media (prefers-color-scheme: dark) {
  page {
${darkVarLines.join("\n")}
  }
}

/* Optional manual dark class override for custom theme toggles */
.tone-dark {
${darkClassLines.join("\n")}
  background-color: var(--tone-bg);
  color: var(--tone-ink);
}

/* Monochrome Architectural Studio Canvas, Stage & Core Mini Program Surface Utilities */
.tone-liquid-canvas,
.tone-liquid-canvas-local {
  background-color: var(--tone-bg);
  background-image: none;
  color: var(--tone-ink);
}

.tone-stage {
  position: relative;
  background-color: var(--tone-bg-stage);
  color: var(--tone-ink);
  border-radius: var(--tone-radius-xl);
}

.tone-optical-grid {
  --tone-optical-grid-size: 40px;
  pointer-events: none;
  background-image:
    linear-gradient(
      to right,
      var(--tone-optical-grid-line) 0px,
      var(--tone-optical-grid-line) 1px,
      transparent 1px,
      transparent var(--tone-optical-grid-size)
    ),
    linear-gradient(
      to bottom,
      var(--tone-optical-grid-line) 0px,
      var(--tone-optical-grid-line) 1px,
      transparent 1px,
      transparent var(--tone-optical-grid-size)
    );
  background-size: var(--tone-optical-grid-size) var(--tone-optical-grid-size);
  background-position: center center;
}

.tone-card {
  position: relative;
  isolation: isolate;
  background-color: var(--tone-bg-card);
  color: var(--tone-ink);
  border: 1px solid var(--tone-border);
  border-radius: var(--tone-radius-xl);
}

.tone-btn-primary {
  background-color: var(--tone-primary);
  color: var(--tone-ink-on-primary);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-btn-secondary {
  background-color: var(--tone-secondary);
  color: var(--tone-ink-on-secondary);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-btn-danger {
  background-color: var(--tone-danger-solid);
  color: var(--tone-ink-on-danger);
  border-radius: var(--tone-radius-md);
  font-weight: 500;
}

.tone-tabular {
  font-variant-numeric: tabular-nums;
}

.tone-pt-safe {
  padding-top: var(--tone-safe-top);
}

.tone-pb-safe {
  padding-bottom: var(--tone-safe-bottom);
}

/* Concentric Nested Corner Radius Geometry */
.tone-concentric-host {
  --tone-radius-concentric: max(
    calc(var(--tone-parent-radius, var(--tone-radius-lg)) - var(--tone-parent-pad, 6px)),
    2px
  );
  border-radius: var(--tone-parent-radius);
  padding: var(--tone-parent-pad);
}

.tone-radius-concentric {
  border-radius: max(
    calc(var(--tone-parent-radius, var(--tone-radius-lg)) - var(--tone-parent-pad, 6px)),
    2px
  );
}

/* Swiss Precision Hairline Grid */
.tone-precision-grid {
  --tone-grid-size: 24px;
  background-image:
    linear-gradient(to right, var(--tone-grid-line) 1px, transparent 1px),
    linear-gradient(to bottom, var(--tone-grid-line) 1px, transparent 1px);
  background-size: var(--tone-grid-size) var(--tone-grid-size);
  background-position: -0.5px -0.5px;
}

/* Progressive Edge Blur (Clean Canvas-Fade Fallback + Backdrop Mask Upgrade) */
.tone-progressive-blur-top,
.tone-progressive-blur-bottom,
.tone-edge-blur-top,
.tone-edge-blur-bottom {
  --tone-blur-edge: var(--tone-blur-edge-md);
  pointer-events: none;
  user-select: none;
  isolation: isolate;
}

.tone-progressive-blur-top,
.tone-edge-blur-top {
  background-image: linear-gradient(to bottom, var(--tone-bg) 0%, transparent 100%);
}

.tone-progressive-blur-bottom,
.tone-edge-blur-bottom {
  background-image: linear-gradient(to top, var(--tone-bg) 0%, transparent 100%);
}

/* Thin Neutral Scrollbar */
.tone-scrollbar {
  scrollbar-width: thin;
  scrollbar-color: var(--tone-border-strong) transparent;
}

.tone-scrollbar::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

.tone-scrollbar::-webkit-scrollbar-track {
  background: transparent;
}

.tone-scrollbar::-webkit-scrollbar-thumb {
  background-color: var(--tone-border-strong);
  border-radius: 9999px;
}

.tone-scrollbar::-webkit-scrollbar-thumb:hover {
  background-color: var(--tone-border-hover);
}

/* Long-Form Markdown / AI Response Prose */
.tone-prose {
  color: var(--tone-ink);
  font-size: var(--tone-text-base);
  line-height: 1.65;
  max-width: var(--tone-measure-prose, 65ch);
  word-break: normal;
  overflow-wrap: break-word;
}

.tone-prose h1,
.tone-prose h2,
.tone-prose h3,
.tone-prose h4 {
  color: var(--tone-ink);
  font-weight: 600;
  line-height: 1.25;
  margin-top: 1.4em;
  margin-bottom: 0.55em;
}

.tone-prose p {
  margin-top: 0;
  margin-bottom: 0.85em;
}

.tone-prose ul,
.tone-prose ol {
  margin: 0.6em 0 0.9em;
  padding-left: 1.35em;
}

.tone-prose blockquote {
  margin: 0.9em 0;
  padding: 0.15em 0 0.15em 0.9em;
  border-left: 2px solid var(--tone-border-strong);
  color: var(--tone-ink-muted);
}

.tone-prose code {
  padding: 0.12em 0.35em;
  border-radius: var(--tone-radius-sm);
  background-color: var(--tone-bg-muted);
  font-size: 0.9em;
}

.tone-prose pre {
  padding: 12px 14px;
  border-radius: var(--tone-radius-md);
  border: 1px solid var(--tone-border);
  background-color: var(--tone-bg-muted);
  overflow-x: auto;
}

.tone-prose hr {
  border: 0;
  border-top: 1px solid var(--tone-border);
  margin: 1.25em 0;
}

.tone-prose a {
  color: var(--tone-accent);
  text-decoration: underline;
  text-underline-offset: 2px;
}

/* Invisible Pseudo-Element Hit-Area Expansion (>= 44px Minimum Touch Target) */
.tone-touch-target {
  position: relative;
}

.tone-touch-target::after {
  content: "";
  position: absolute;
  top: 50%;
  left: 50%;
  width: max(100%, 44px);
  height: max(100%, 44px);
  transform: translate(-50%, -50%);
}

/* Scroll-Aware Header: Flush at Rest, Floats into Refined Overlay Glass on Scroll */
.tone-scroll-header {
  background-color: transparent;
  background-image: none;
  border-bottom: 1px solid transparent;
  box-shadow: none;
  transition:
    background-color 220ms var(--tone-ease-out),
    border-color 220ms var(--tone-ease-out),
    box-shadow 240ms var(--tone-ease-out);
  -webkit-font-smoothing: antialiased;
}

.tone-scroll-header[data-scrolled="true"] {
  background-color: var(--tone-bg-popover);
  background-image: none;
  border-bottom-color: var(--tone-border);
  box-shadow: none;
}

/* Full-System 4-Tier Overlay Glass Utilities (Substrate / Vessel / Lens / Floating + Graceful Opaque Fallback) */
.tone-glass,
.tone-glass-clear,
.tone-glass-elevated,
.tone-glass-substrate,
.tone-glass-vessel,
.tone-glass-lens,
.tone-glass-floating {
  position: relative;
  isolation: isolate;
  background-color: var(--tone-bg-popover);
  background-image: none;
  color: var(--tone-ink);
  border: 1px solid var(--tone-border-strong);
}

@supports (backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px)) {
  .tone-glass-substrate {
    background-color: var(--tone-glass-substrate-bg);
    background-image: var(--tone-glass-substrate-fill);
    border-color: var(--tone-glass-substrate-border);
    box-shadow: var(--tone-glass-substrate-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-substrate-blur))
      saturate(var(--tone-glass-substrate-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-substrate-blur))
      saturate(var(--tone-glass-substrate-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
  }

  .tone-glass-vessel {
    background-color: var(--tone-glass-vessel-bg);
    background-image: var(--tone-glass-vessel-fill);
    border-color: var(--tone-glass-vessel-border);
    box-shadow: var(--tone-glass-vessel-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-vessel-blur))
      saturate(var(--tone-glass-vessel-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-vessel-blur))
      saturate(var(--tone-glass-vessel-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
  }

  .tone-glass-lens {
    background-color: var(--tone-glass-lens-bg);
    background-image: var(--tone-glass-lens-fill);
    border-color: var(--tone-glass-lens-border);
    box-shadow: var(--tone-glass-lens-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-lens-blur))
      saturate(var(--tone-glass-lens-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-lens-blur))
      saturate(var(--tone-glass-lens-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
  }

  .tone-glass-floating {
    background-color: var(--tone-glass-floating-bg);
    background-image: var(--tone-glass-floating-fill);
    border-color: var(--tone-glass-floating-border);
    box-shadow: var(--tone-glass-floating-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-floating-blur))
      saturate(var(--tone-glass-floating-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-floating-blur))
      saturate(var(--tone-glass-floating-saturate)) brightness(var(--tone-glass-brightness))
      contrast(var(--tone-glass-contrast));
  }

  .tone-glass {
    background-color: var(--tone-glass-bg);
    background-image: var(--tone-glass-fill);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-glass-clear {
    background-color: var(--tone-glass-bg-clear);
    background-image: var(--tone-glass-fill-clear);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur-clear)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur-clear)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-glass-elevated {
    background-color: var(--tone-glass-bg-elevated);
    background-image: var(--tone-glass-fill-elevated);
    border-color: var(--tone-glass-border);
    box-shadow: var(--tone-glass-shadow);
    -webkit-backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
    backdrop-filter: blur(var(--tone-glass-blur)) saturate(var(--tone-glass-saturate))
      brightness(var(--tone-glass-brightness)) contrast(var(--tone-glass-contrast));
  }

  .tone-scroll-header[data-scrolled="true"] {
    background-color: var(--tone-glass-bar-bg);
    background-image: none;
    border-bottom-color: var(--tone-glass-bar-border);
    box-shadow: var(--tone-glass-bar-shadow);
    -webkit-backdrop-filter: blur(24px) saturate(210%);
    backdrop-filter: blur(24px) saturate(210%);
  }

  .tone-glass::before,
  .tone-glass-clear::before,
  .tone-glass-elevated::before,
  .tone-glass-substrate::before,
  .tone-glass-vessel::before,
  .tone-glass-lens::before,
  .tone-glass-floating::before {
    content: "";
    position: absolute;
    inset: 0;
    border-radius: inherit;
    padding: 1px;
    pointer-events: none;
    z-index: 2;
    background: linear-gradient(
      135deg,
      var(--tone-glass-specular) 0%,
      var(--tone-glass-specular-mid) 36%,
      transparent 58%,
      var(--tone-glass-specular-bottom) 100%
    );
    -webkit-mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    -webkit-mask-composite: xor;
    mask:
      linear-gradient(#000 0 0) content-box,
      linear-gradient(#000 0 0);
    mask-composite: exclude;
  }

  .tone-progressive-blur-top {
    background-image: linear-gradient(to bottom, var(--tone-glass-bar-bg) 0%, transparent 100%);
    -webkit-backdrop-filter: blur(var(--tone-blur-edge, var(--tone-blur-edge-md)))
      saturate(var(--tone-glass-saturate));
    backdrop-filter: blur(var(--tone-blur-edge, var(--tone-blur-edge-md)))
      saturate(var(--tone-glass-saturate));
    -webkit-mask-image: linear-gradient(to bottom, #000000 0%, #000000 42%, transparent 100%);
    mask-image: linear-gradient(to bottom, #000000 0%, #000000 42%, transparent 100%);
  }

  .tone-progressive-blur-bottom {
    background-image: linear-gradient(to top, var(--tone-glass-bar-bg) 0%, transparent 100%);
    -webkit-backdrop-filter: blur(var(--tone-blur-edge, var(--tone-blur-edge-md)))
      saturate(var(--tone-glass-saturate));
    backdrop-filter: blur(var(--tone-blur-edge, var(--tone-blur-edge-md)))
      saturate(var(--tone-glass-saturate));
    -webkit-mask-image: linear-gradient(to top, #000000 0%, #000000 42%, transparent 100%);
    mask-image: linear-gradient(to top, #000000 0%, #000000 42%, transparent 100%);
  }
}

/* Explicit Solid Surface Opt-Out (Matches Web data-tone-surface="solid") */
.tone-surface-solid.tone-glass,
.tone-surface-solid.tone-glass-clear,
.tone-surface-solid.tone-glass-elevated,
.tone-surface-solid.tone-glass-substrate,
.tone-surface-solid.tone-glass-vessel,
.tone-surface-solid.tone-glass-lens,
.tone-surface-solid.tone-glass-floating,
.tone-surface-solid .tone-glass,
.tone-surface-solid .tone-glass-clear,
.tone-surface-solid .tone-glass-elevated,
.tone-surface-solid .tone-glass-substrate,
.tone-surface-solid .tone-glass-vessel,
.tone-surface-solid .tone-glass-lens,
.tone-surface-solid .tone-glass-floating,
.tone-surface-solid .tone-card {
  background-color: var(--tone-bg-popover);
  background-image: none;
  border-color: var(--tone-border-strong);
  -webkit-backdrop-filter: none;
  backdrop-filter: none;
}

.tone-surface-solid.tone-glass::before,
.tone-surface-solid.tone-glass-clear::before,
.tone-surface-solid.tone-glass-elevated::before,
.tone-surface-solid.tone-glass-substrate::before,
.tone-surface-solid.tone-glass-vessel::before,
.tone-surface-solid.tone-glass-lens::before,
.tone-surface-solid.tone-glass-floating::before,
.tone-surface-solid .tone-glass::before,
.tone-surface-solid .tone-glass-clear::before,
.tone-surface-solid .tone-glass-elevated::before,
.tone-surface-solid .tone-glass-substrate::before,
.tone-surface-solid .tone-glass-vessel::before,
.tone-surface-solid .tone-glass-lens::before,
.tone-surface-solid .tone-glass-floating::before {
  display: none;
}

/* High-Contrast Accessibility Mode */
@media (prefers-contrast: more) {
  .tone-card,
  .tone-glass,
  .tone-glass-clear,
  .tone-glass-elevated,
  .tone-glass-substrate,
  .tone-glass-vessel,
  .tone-glass-lens,
  .tone-glass-floating,
  .tone-scroll-header[data-scrolled="true"] {
    background-color: var(--tone-bg-popover);
    background-image: none;
    border-color: var(--tone-ink);
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .tone-progressive-blur-top,
  .tone-progressive-blur-bottom {
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
    -webkit-mask-image: none;
    mask-image: none;
  }

  .tone-glass::before,
  .tone-glass-clear::before,
  .tone-glass-elevated::before,
  .tone-glass-substrate::before,
  .tone-glass-vessel::before,
  .tone-glass-lens::before,
  .tone-glass-floating::before {
    display: none;
  }
}

/* Clean White-Paper Print Styling */
@media print {
  page {
    background-color: #ffffff;
    color: #000000;
  }

  .tone-liquid-canvas,
  .tone-liquid-canvas-local {
    background-color: #ffffff;
    background-image: none;
  }

  .tone-glass,
  .tone-glass-clear,
  .tone-glass-elevated,
  .tone-glass-substrate,
  .tone-glass-vessel,
  .tone-glass-lens,
  .tone-glass-floating,
  .tone-card {
    background-color: #ffffff;
    background-image: none;
    box-shadow: none;
    -webkit-backdrop-filter: none;
    backdrop-filter: none;
  }

  .tone-scroll-header,
  .tone-progressive-blur-top,
  .tone-progressive-blur-bottom,
  .tone-no-print {
    display: none;
  }
}

/* Three-Tier Information Density Modifiers */
.tone-density-compact {
  --tone-control-h: ${model.density.compact.controlHeight}px;
  --tone-row-py: ${model.density.compact.rowPy}px;
  --tone-card-p: ${model.density.compact.cardPadding}px;
  --tone-gap-field: ${model.density.compact.gapField}px;
  --tone-gap-section: ${model.density.compact.gapSection}px;
}

.tone-density-default {
  --tone-control-h: ${model.density.default.controlHeight}px;
  --tone-row-py: ${model.density.default.rowPy}px;
  --tone-card-p: ${model.density.default.cardPadding}px;
  --tone-gap-field: ${model.density.default.gapField}px;
  --tone-gap-section: ${model.density.default.gapSection}px;
}

.tone-density-spacious {
  --tone-control-h: ${model.density.spacious.controlHeight}px;
  --tone-row-py: ${model.density.spacious.rowPy}px;
  --tone-card-p: ${model.density.spacious.cardPadding}px;
  --tone-gap-field: ${model.density.spacious.gapField}px;
  --tone-gap-section: ${model.density.spacious.gapSection}px;
}
`;
}
