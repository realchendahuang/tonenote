import { mkdirSync, readFileSync } from "node:fs";
import { basename, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";
import {
  formatCubicBezier,
  TONE_CANVAS_PRESETS_SCHEMA,
  TONE_DEFAULT_ACCENT_SCHEMA,
  TONE_DEFAULT_CANVAS_SCHEMA,
  TONE_ELEVATION_SCHEMA,
  TONE_GEOMETRY_SCHEMA,
  TONE_GLASS_SCHEMA,
  TONE_MOTION_RESOLVED,
  TONE_MOTION_SCHEMA,
  TONE_NEUTRAL_LADDER,
  TONE_SKELETON_SCHEMA,
  TONE_STATUS_SCHEMA,
  validateToneTokenSchema,
} from "../packages/tokens/src/index.ts";
import { TONE_CHART_SCHEMA, TONE_SWITCH_SCHEMA } from "../packages/tokens/src/schema/palettes.ts";
import { extractCssRootAndDarkVars, hoistTopLevelCssRules } from "./_shared/css.ts";
import { isDirectExecution, pruneStaleFiles, writeTextIfChanged } from "./_shared/fs.ts";

const DARK_SELECTORS =
  '.dark,\n[data-theme="dark"],\n[data-tn-mode="dark"],\n[data-tone-mode="dark"]';
const COMPACT_DARK_SELECTORS =
  '.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]';

export const TONE_TOKEN_SLICE_IDS = [
  "colors",
  "geometry",
  "typography",
  "elevation",
  "glass",
  "motion",
] as const;

export type ToneTokenSliceId = (typeof TONE_TOKEN_SLICE_IDS)[number];

export const TONE_TOKEN_SLICE_MAX_BYTES = 12_288;
export const TONE_TOKEN_SLICES_INDEX_MAX_BYTES = 2_560;

export const TONE_STYLE_SLICE_IDS = [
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
] as const;

export type ToneStyleSliceId = (typeof TONE_STYLE_SLICE_IDS)[number];

export interface ToneStyleSliceSpec {
  readonly id: ToneStyleSliceId;
  readonly file: string;
  readonly sourceFile: string;
  readonly url: string;
  readonly purpose: string;
  readonly whenToLoad: string;
}

export const TONE_STYLE_SLICE_SPECS: readonly ToneStyleSliceSpec[] = [
  {
    id: "00-layers",
    file: "00-layers.css",
    sourceFile: "00-layers.css",
    url: "/packs/tone/styles/00-layers.css",
    purpose:
      "CSS @layer order declaration (tone.tokens, tone.base, tone.components, tone.utilities) and Tailwind v4 integration contract.",
    whenToLoad:
      "Always first when assembling modular Tone CSS or verifying cascade layer precedence.",
  },
  {
    id: "01-tokens",
    file: "01-tokens.css",
    sourceFile: "01-tokens.generated.css",
    url: "/packs/tone/styles/01-tokens.css",
    purpose:
      "Complete Light + Dark :root/.dark CSS custom properties (all 6 semantic token slices, shadcn aliases & glass clarity presets).",
    whenToLoad:
      "Only when bundling the full token sheet; prefer 1-8 KB /packs/tone/tokens/<slice>.css for targeted AI tasks.",
  },
  {
    id: "02-base-typography",
    file: "02-base-typography.css",
    sourceFile: "02-base-typography.css",
    url: "/packs/tone/styles/02-base-typography.css",
    purpose:
      "Density tiers (compact/default/spacious), 12-20px optical font scaling, 3-tier weights, parametric G² radius scales & CJK rhythm.",
    whenToLoad:
      "Implementing density toggles, dynamic font-size controls, bilingual zh/en tracking, or studio theme scoping.",
  },
  {
    id: "02b-prose",
    file: "02b-prose.css",
    sourceFile: "02b-prose.css",
    url: "/packs/tone/styles/02b-prose.css",
    purpose:
      "Long-form editorial Markdown & AI response typography (.tone-prose headings, lists, blockquotes, tables & inline code).",
    whenToLoad:
      "Rendering Markdown documentation, articles, knowledge bases, or streaming AI prose responses.",
  },
  {
    id: "02c-layout-utilities",
    file: "02c-layout-utilities.css",
    sourceFile: "02c-layout-utilities.css",
    url: "/packs/tone/styles/02c-layout-utilities.css",
    purpose:
      "Adaptive thin scrollbars, mobile safe-area inset utilities, touch target helpers & layout stage utilities.",
    whenToLoad:
      "Working on mobile safe-area padding, scrollbars, sticky footers, or responsive layout shells.",
  },
  {
    id: "03-surfaces-glass",
    file: "03-surfaces-glass.css",
    sourceFile: "03-surfaces-glass.css",
    url: "/packs/tone/styles/03-surfaces-glass.css",
    purpose:
      "Pure-CSS Overlay-Only Liquid Glass (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) with G² Fresnel rims & 4-stop clarity.",
    whenToLoad:
      "Styling translucent sticky bars, floating overlays, active liquid droplet capsules, or edge-feathered chrome.",
  },
  {
    id: "04-controls-tactile",
    file: "04-controls-tactile.css",
    sourceFile: "04-controls-tactile.css",
    url: "/packs/tone/styles/04-controls-tactile.css",
    purpose:
      "Tactile pressable controls, .tone-focus rings, matte button bevels, input troughs & switch/control surfaces.",
    whenToLoad:
      "Styling buttons, inputs, form controls, focus-visible rings, or tactile hover/press feedback.",
  },
  {
    id: "05-motion-transitions",
    file: "05-motion-transitions.css",
    sourceFile: "05-motion-transitions.css",
    url: "/packs/tone/styles/05-motion-transitions.css",
    purpose:
      "Overlay enter/exit keyframes, stacked toast physics, smooth accordion/collapsible disclosures & Spatial View Transitions.",
    whenToLoad:
      "Animating modals, sheets, toasts, disclosures, or route-level View Transitions (180ms/120ms, 14px travel).",
  },
  {
    id: "06-prose-code",
    file: "06-prose-code.css",
    sourceFile: "06-prose-code.css",
    url: "/packs/tone/styles/06-prose-code.css",
    purpose:
      "ScrollArea edge fade masks (@property), 40px architectural optical grids, code block surfaces & file dropzone styling.",
    whenToLoad:
      "Building code viewers, scrollable masked regions, architectural stage backdrops, or upload dropzones.",
  },
  {
    id: "07-a11y-print",
    file: "07-a11y-print.css",
    sourceFile: "07-a11y-print.css",
    url: "/packs/tone/styles/07-a11y-print.css",
    purpose:
      "prefers-reduced-motion degradation, forced-colors / high-contrast rules, progressive G² corner-shape rules & print stylesheet.",
    whenToLoad:
      "Auditing reduced-motion compliance, corner-shape progressive enhancement, high-contrast modes, or print layouts.",
  },
] as const;

export interface ToneStyleSliceIndexEntry {
  id: ToneStyleSliceId;
  file: string;
  url: string;
  bytes: number;
  purpose: string;
  whenToLoad: string;
}

export interface ToneStyleSlicesIndex {
  schemaVersion: "1.0.0";
  baseUrl: string;
  monolithCssUrl: string;
  totalBytes: number;
  slices: ToneStyleSliceIndexEntry[];
}

export interface ToneTokenSliceJsonPayload {
  schemaVersion: "1.0.0";
  id: ToneTokenSliceId;
  title: string;
  whenToLoad: string;
  prefixes: readonly string[];
  contract: Readonly<Record<string, string>>;
  tokens: Record<string, string | { light: string; dark: string }>;
  extras?: Record<string, unknown>;
}

export interface ToneTokenSliceArtifact {
  id: ToneTokenSliceId;
  title: string;
  cssUrl: string;
  jsonUrl: string;
  css: string;
  json: string;
  jsonData: ToneTokenSliceJsonPayload;
  cssBytes: number;
  jsonBytes: number;
  tokenCount: number;
  prefixes: readonly string[];
  whenToLoad: string;
}

export interface ToneTokenSliceIndexEntry {
  id: ToneTokenSliceId;
  title: string;
  cssUrl: string;
  jsonUrl: string;
  cssBytes: number;
  jsonBytes: number;
  tokenCount: number;
  prefixes: readonly string[];
  whenToLoad: string;
}

export interface ToneTokenSlicesIndex {
  schemaVersion: "1.0.0";
  baseUrl: string;
  monolithCssUrl: string;
  monolithJsonUrl: string;
  totalTokens: number;
  totalCssBytes: number;
  totalJsonBytes: number;
  slices: ToneTokenSliceIndexEntry[];
}

const SHADCN_SEMANTIC_ALIAS_BLOCK = `  --background: var(--tone-bg);
  --foreground: var(--tone-ink);
  --card: var(--tone-bg-card);
  --card-foreground: var(--tone-ink);
  --popover: var(--tone-bg-popover);
  --popover-foreground: var(--tone-ink);
  --primary: var(--tone-primary);
  --primary-foreground: var(--tone-ink-on-primary);
  --secondary: var(--tone-secondary);
  --secondary-foreground: var(--tone-ink-on-secondary);
  --muted: var(--tone-bg-muted);
  --muted-foreground: var(--tone-ink-muted);
  --accent: var(--tone-secondary);
  --accent-foreground: var(--tone-ink);
  --destructive: var(--tone-danger-solid);
  --destructive-foreground: var(--tone-ink-on-danger);
  --border: var(--tone-border);
  --input: var(--tone-border-strong);
  --ring: var(--tone-ring);
  --radius: var(--tone-radius-md);
  --chart-1: var(--tone-chart-1);
  --chart-2: var(--tone-chart-2);
  --chart-3: var(--tone-chart-3);
  --chart-4: var(--tone-chart-4);
  --chart-5: var(--tone-chart-5);
  --sidebar: var(--tone-bg-sidebar);
  --sidebar-foreground: var(--tone-ink);
  --sidebar-primary: var(--tone-primary);
  --sidebar-primary-foreground: var(--tone-ink-on-primary);
  --sidebar-accent: var(--tone-secondary);
  --sidebar-accent-foreground: var(--tone-ink);
  --sidebar-border: var(--tone-border);
  --sidebar-ring: var(--tone-ring);`;

export function renderGeneratedTokensCss(): string {
  const baseL = TONE_DEFAULT_CANVAS_SCHEMA.light;
  const baseD = TONE_DEFAULT_CANVAS_SCHEMA.dark;
  const accL = TONE_DEFAULT_ACCENT_SCHEMA.light;
  const accD = TONE_DEFAULT_ACCENT_SCHEMA.dark;
  const stL = TONE_STATUS_SCHEMA.light;
  const stD = TONE_STATUS_SCHEMA.dark;
  const elL = TONE_ELEVATION_SCHEMA.light;
  const elD = TONE_ELEVATION_SCHEMA.dark;
  const glL = TONE_GLASS_SCHEMA.light;
  const glD = TONE_GLASS_SCHEMA.dark;
  const geo = TONE_GEOMETRY_SCHEMA;
  const mot = TONE_MOTION_SCHEMA;
  const motLin = TONE_MOTION_RESOLVED.cssLinear;

  const clarityBlocks = (["clear", "frosted", "tinted"] as const)
    .map((key) => {
      const lc = glL.clarity[key];
      const dc = glD.clarity[key];
      const darkBlurLines = [
        dc.barBlur !== lc.barBlur ? `  --tone-glass-bar-blur: ${dc.barBlur};` : null,
        dc.blur !== lc.blur ? `  --tone-glass-blur: ${dc.blur};` : null,
        dc.blurClear !== lc.blurClear ? `  --tone-glass-blur-clear: ${dc.blurClear};` : null,
        dc.floatingBlur !== lc.floatingBlur
          ? `  --tone-glass-floating-blur: ${dc.floatingBlur};`
          : null,
        dc.mediaBlur !== lc.mediaBlur ? `  --tone-glass-media-blur: ${dc.mediaBlur};` : null,
        dc.pillBlur !== lc.pillBlur ? `  --tone-glass-pill-blur: ${dc.pillBlur};` : null,
      ].filter((line): line is string => line !== null);
      return `[data-tone-glass-clarity="${key}"] {
  --tone-glass-bg: ${lc.bg};
  --tone-glass-bg-clear: ${lc.bgClear};
  --tone-glass-bg-elevated: ${lc.bgElevated};
  --tone-glass-floating-bg: ${lc.floatingBg};
  --tone-glass-bar-bg: ${lc.barBg};
  --tone-glass-media-bg: ${lc.mediaBg};
  --tone-glass-pill-bg: ${lc.pillBg};
  --tone-glass-bar-blur: ${lc.barBlur};
  --tone-glass-bar-saturate: ${lc.saturate};
  --tone-glass-blur: ${lc.blur};
  --tone-glass-blur-clear: ${lc.blurClear};
  --tone-glass-floating-blur: ${lc.floatingBlur};
  --tone-glass-media-blur: ${lc.mediaBlur};
  --tone-glass-pill-blur: ${lc.pillBlur};
  --tone-glass-saturate: ${lc.saturate};
  --tone-glass-floating-saturate: ${lc.saturate};
  --tone-glass-media-saturate: ${lc.mediaSaturate};
  --tone-glass-pill-saturate: ${lc.pillSaturate};
}

:where(.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"])
  [data-tone-glass-clarity="${key}"],
:where(
  .dark,
  [data-theme="dark"],
  [data-tn-mode="dark"],
  [data-tone-mode="dark"]
)[data-tone-glass-clarity="${key}"] {
  --tone-glass-bg: ${dc.bg};
  --tone-glass-bg-clear: ${dc.bgClear};
  --tone-glass-bg-elevated: ${dc.bgElevated};
  --tone-glass-floating-bg: ${dc.floatingBg};
  --tone-glass-bar-bg: ${dc.barBg};
  --tone-glass-media-bg: ${dc.mediaBg};
  --tone-glass-pill-bg: ${dc.pillBg};${darkBlurLines.length > 0 ? `\n${darkBlurLines.join("\n")}` : ""}
  --tone-glass-bar-saturate: ${dc.saturate};
  --tone-glass-saturate: ${dc.saturate};
  --tone-glass-floating-saturate: ${dc.saturate};
  --tone-glass-media-saturate: ${dc.mediaSaturate};
  --tone-glass-pill-saturate: ${dc.pillSaturate};
}`;
    })
    .join("\n\n");

  return `/* ==========================================================================
 * AUTO-GENERATED BY scripts/build-tokens.ts — DO NOT HAND-EDIT
 * Single Source of Truth: packages/tokens/src/schema/{palettes,elevation,glass,geometry,motion}.ts
 * ========================================================================== */

:root {
  color-scheme: light;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  font-optical-sizing: auto;
  font-kerning: normal;
  font-feature-settings:
    "cv02" 1,
    "cv03" 1,
    "cv04" 1;
  font-synthesis-weight: none;
  text-autospace: normal;
  text-spacing-trim: trim-start;
  caret-color: var(--tone-accent);

  /* 1. 14-Step Pure Architectural Neutral Ladder */
  --tone-neutral-0: ${TONE_NEUTRAL_LADDER[0]};
  --tone-neutral-50: ${TONE_NEUTRAL_LADDER[50]};
  --tone-neutral-100: ${TONE_NEUTRAL_LADDER[100]};
  --tone-neutral-150: ${TONE_NEUTRAL_LADDER[150]};
  --tone-neutral-200: ${TONE_NEUTRAL_LADDER[200]};
  --tone-neutral-300: ${TONE_NEUTRAL_LADDER[300]};
  --tone-neutral-400: ${TONE_NEUTRAL_LADDER[400]};
  --tone-neutral-500: ${TONE_NEUTRAL_LADDER[500]};
  --tone-neutral-600: ${TONE_NEUTRAL_LADDER[600]};
  --tone-neutral-700: ${TONE_NEUTRAL_LADDER[700]};
  --tone-neutral-800: ${TONE_NEUTRAL_LADDER[800]};
  --tone-neutral-850: ${TONE_NEUTRAL_LADDER[850]};
  --tone-neutral-900: ${TONE_NEUTRAL_LADDER[900]};
  --tone-neutral-950: ${TONE_NEUTRAL_LADDER[950]};

  /* 2. Light Pure Architectural Neutral Canvas & Semantic Surfaces (90% Restrained Ground) */
  --tone-bg: ${baseL.bg};
  --tone-canvas-base: ${baseL.bg};
  --tone-bg-stage: ${baseL.stage};
  --tone-bg-surface: ${baseL.surface};
  --tone-bg-card: ${baseL.surface};
  --tone-bg-sidebar: ${baseL.subtle};
  --tone-bg-recessed: ${baseL.recessed};
  --tone-bg-subtle: ${baseL.subtle};
  --tone-bg-muted: rgba(9, 9, 11, 0.045);
  --tone-bg-elevated: ${baseL.surface};
  --tone-bg-popover: ${baseL.popover};
  --tone-bg-input: ${baseL.input};
  --tone-bg-hover: rgba(9, 9, 11, 0.04);
  --tone-bg-selected: rgba(9, 9, 11, 0.06);
  --tone-bg-active: rgba(9, 9, 11, 0.08);
  --tone-bg-bubble: #f4f4f5;
  --tone-bg-disabled: rgba(9, 9, 11, 0.04);
  --tone-switch-track: ${TONE_SWITCH_SCHEMA.light.track};
  --tone-switch-thumb-checked: #ffffff;
  --tone-switch-thumb-checked-shadow:
    0 1px 2.5px rgba(9, 9, 11, 0.22), 0 0.5px 1px rgba(9, 9, 11, 0.12),
    0 0 0 0.5px rgba(9, 9, 11, 0.08), inset 0 0.5px 0 rgba(255, 255, 255, 0.92);
  --tone-control-track: rgba(9, 9, 11, 0.055);
  --tone-control-thumb: #ffffff;
  --tone-control-thumb-border: rgba(9, 9, 11, 0.08);
  --tone-control-thumb-shadow:
    0 1px 2px rgba(9, 9, 11, 0.09), 0 0.5px 1px rgba(9, 9, 11, 0.05);
  --tone-control-accent: var(--tone-accent);
  --tone-rail: rgba(9, 9, 11, 0.065);
  --tone-rivet: rgba(9, 9, 11, 0.14);
  --tone-optical-grid-line: rgba(9, 9, 11, 0.08);
  --tone-scrim: rgba(9, 9, 11, 0.24);
  --tone-skeleton-shimmer: ${TONE_SKELETON_SCHEMA.light.shimmer};

  /* 3. Light Content Inks (Single-Source from palettes.ts · WCAG 2.1 AA+ & APCA Calibrated) */
  --tone-ink: ${baseL.ink};
  --tone-ink-secondary: ${baseL.inkSecondary};
  --tone-ink-muted: ${baseL.inkMuted};
  --tone-ink-faint: ${baseL.inkFaint};
  --tone-ink-disabled: #a1a1aa;
  --tone-opacity-disabled: 0.45;

  /* 4. Restrained Monochrome Primary & Secondary Actions */
  --tone-primary: ${baseL.primary};
  --tone-primary-hover: ${baseL.primaryHover};
  --tone-primary-active: #000000;
  --tone-ink-on-primary: ${baseL.onPrimary};

  --tone-secondary: #f4f4f5;
  --tone-secondary-hover: #e8e8eb;
  --tone-ink-on-secondary: #09090b;

  /* 5. Single 1% Functional Accent Touchpoint (Pure Ink Monochrome — AAA >= 18:1 Verified) */
  --tone-accent: ${accL.accent};
  --tone-accent-solid: ${accL.solid};
  --tone-accent-solid-hover: ${accL.solidHover};
  --tone-accent-active: ${accL.active};
  --tone-ink-on-accent: ${accL.onAccent};
  --tone-accent-hover: ${accL.hover};
  --tone-accent-ink: ${accL.ink};
  --tone-accent-soft: ${accL.soft};
  --tone-accent-border: ${accL.border};
  --tone-selection-bg: ${accL.selectionBg};
  --tone-selection-ink: ${accL.selectionInk};

  /* 6. Crisp Pure-Neutral Hairlines, Focus Rings & Top Specular Edge */
  --tone-border: ${baseL.border};
  --tone-border-subtle: rgba(9, 9, 11, 0.055);
  --tone-border-control: ${baseL.borderControl};
  --tone-border-control-soft: var(--tone-border-control);
  --tone-border-strong: ${baseL.borderStrong};
  --tone-border-hover: ${baseL.borderHover};
  --tone-ring: ${accL.ring};
  --tone-ring-neutral: rgba(9, 9, 11, 0.14);
  --tone-specular-top: ${elL.specularTop};

  /* 7. Five Semantic Status Groups (Single-Source from palettes.ts · WCAG 2.1 AA >= 4.5:1 & 1.4.11 >= 3.0:1 Verified) */
  --tone-success: ${stL.success.base};
  --tone-success-solid: ${stL.success.solid};
  --tone-success-solid-hover: ${stL.success.solidHover};
  --tone-success-ink: ${stL.success.ink};
  --tone-success-soft: ${stL.success.soft};
  --tone-success-border: ${stL.success.border};
  --tone-ink-on-success: ${stL.success.onSolid};

  --tone-warning: ${stL.warning.base};
  /* Light warning.solid (#ffc53d) is 1.58:1 on white — always pair with --tone-warning-border when drawn over light grounds */
  --tone-warning-solid: ${stL.warning.solid};
  --tone-warning-solid-hover: ${stL.warning.solidHover};
  --tone-warning-ink: ${stL.warning.ink};
  --tone-warning-soft: ${stL.warning.soft};
  --tone-warning-border: ${stL.warning.border};
  --tone-ink-on-warning: ${stL.warning.onSolid};

  --tone-danger: ${stL.danger.base};
  --tone-danger-solid: ${stL.danger.solid};
  --tone-danger-solid-hover: ${stL.danger.solidHover};
  --tone-danger-ink: ${stL.danger.ink};
  --tone-danger-soft: ${stL.danger.soft};
  --tone-danger-border: ${stL.danger.border};
  --tone-ink-on-danger: ${stL.danger.onSolid};

  --tone-info: ${stL.info.base};
  --tone-info-solid: ${stL.info.solid};
  --tone-info-solid-hover: ${stL.info.solidHover};
  --tone-info-ink: ${stL.info.ink};
  --tone-info-soft: ${stL.info.soft};
  --tone-info-border: ${stL.info.border};
  --tone-ink-on-info: ${stL.info.onSolid};

  --tone-ai: ${stL.ai.base};
  --tone-ai-solid: ${stL.ai.solid};
  --tone-ai-solid-hover: ${stL.ai.solidHover};
  --tone-ai-ink: ${stL.ai.ink};
  --tone-ai-soft: ${stL.ai.soft};
  --tone-ai-border: ${stL.ai.border};
  --tone-ink-on-ai: ${stL.ai.onSolid};

  /* 8. 8-Step Neutral-Harmonious Data Visualization Scale (chart-3 >= 3.0:1; chart-6 #ffc53d MUST pair with stroke on light bg) */
  --tone-chart-1: #09090b;
  --tone-chart-2: #52525b;
  --tone-chart-3: ${TONE_CHART_SCHEMA.light.chart3};
  --tone-chart-4: #e54d2e;
  --tone-chart-5: #29a383;
  --tone-chart-6: #ffc53d;
  --tone-chart-7: #5b5bd6;
  --tone-chart-8: #0090ff;
  --tone-chart-seq-1: #feebe7;
  --tone-chart-seq-2: #f9c6bc;
  --tone-chart-seq-3: #ec8e7b;
  --tone-chart-seq-4: #e54d2e;
  --tone-chart-seq-5: #d13415;
  --tone-chart-div-neg: #e5484d;
  --tone-chart-div-mid: #e4e4e7;
  --tone-chart-div-pos: #29a383;

  /* 9. Typography Stacks */
  --tone-font-sans:
    "Tone CJK Sans", "Tone Sans", "InterVariable", "Inter Variable", "Inter", "MiSans VF", "MiSans",
    "HarmonyOS Sans", "HarmonyOS Sans SC", "OPPO Sans 4.0", "Tone CJK Local", "Tone CJK Fallback",
    -apple-system, BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI",
    sans-serif;
  --tone-font-display:
    "Tone CJK Sans", "Tone Display", "Instrument Sans Variable", "Instrument Sans", "Tone Sans",
    "InterVariable", "Inter Variable", "Inter", "MiSans VF", "MiSans", "HarmonyOS Sans",
    "HarmonyOS Sans SC", "OPPO Sans 4.0", "Tone CJK Local", "Tone CJK Fallback", -apple-system,
    BlinkMacSystemFont, "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei UI", sans-serif;
  --tone-font-mono:
    "Tone Mono", "IBM Plex Mono", ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas,
    "Tone CJK Sans", "MiSans VF", "MiSans", "HarmonyOS Sans", "PingFang SC", "Microsoft YaHei UI",
    monospace;
  --tone-font-kbd:
    "Tone Sans", "InterVariable", "Inter Variable", -apple-system, BlinkMacSystemFont,
    "SF Pro Text", "Tone Mono", "IBM Plex Mono", "Apple Symbols", "Segoe UI Symbol", ui-monospace,
    SFMono-Regular, monospace;

  --tone-leading-none: 1;
  --tone-leading-tight: 1.22;
  --tone-leading-snug: 1.38;
  --tone-leading-body: 1.62;
  --tone-leading-normal: 1.65;
  --tone-leading-relaxed: 1.75;

  --tone-tracking-tighter: -0.028em;
  --tone-tracking-tight: -0.018em;
  --tone-tracking-normal: 0em;
  --tone-tracking-wide: 0.02em;
  /* Language-Aware Semantic Tracking (tight Latin optical cadence, 0em neutral CJK rhythm) */
  --tone-tracking-display: -0.024em;
  --tone-tracking-heading: -0.015em;
  --tone-tracking-body: -0.004em;

  --tone-weight-light: 300;
  --tone-weight-regular: 400;
  --tone-weight-medium: 500;
  --tone-weight-semibold: 600;
  --tone-weight-bold: 700;

  /* Dynamic Optical Font Scale & Relative UI Font-Size Ladder (15px Default; Hard 12px Floor) */
  --tone-font-scale: 1;
  --tone-ui-font-size: 15px;
  --tone-text-2xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);
  --tone-text-xs: max(calc(var(--tone-ui-font-size) - 3px), 12px);
  --tone-text-sm: max(calc(var(--tone-ui-font-size) - 2px), 13px);
  --tone-text-caption: max(calc(var(--tone-ui-font-size) - 1px), 14px);
  --tone-text-base: var(--tone-ui-font-size);
  --tone-text-lg: calc(var(--tone-ui-font-size) + 2px);
  --tone-text-xl: calc(var(--tone-ui-font-size) + 4px);
  --tone-text-xl-plus: calc(var(--tone-ui-font-size) + 6px);
  --tone-text-2xl: calc(var(--tone-ui-font-size) + 10px);
  --tone-text-3xl: calc(var(--tone-ui-font-size) + 16px);

  --tone-text-display-sm: calc(clamp(1.75rem, 1.35rem + 1.5vw, 2.5rem) * var(--tone-font-scale, 1));
  --tone-text-display-md: calc(clamp(2.125rem, 1.5rem + 2.4vw, 3.5rem) * var(--tone-font-scale, 1));
  --tone-text-display-lg: calc(clamp(2.5rem, 1.65rem + 3.4vw, 4.5rem) * var(--tone-font-scale, 1));

  /* 10. Locked Apple Continuous (G² Squircle) & 5-Step Concentric Radius Ladder */
  --tone-g2-scale: 1;
  --tone-radius-sm: ${geo.radius.sm}px;
  --tone-radius-md: ${geo.radius.md}px;
  --tone-radius-lg: ${geo.radius.lg}px;
  --tone-radius-xl: ${geo.radius.xl}px;
  --tone-radius-pill: ${geo.radius.pill}px;
  --tone-corner-shape: superellipse(1.75);
  --tone-corner-smoothing: 0.65;
  --tone-parent-radius: var(--tone-radius-lg);
  --tone-parent-pad: 6px;
  --tone-radius-concentric: max(
    calc(var(--tone-parent-radius, var(--tone-radius-lg)) - var(--tone-parent-pad, 6px) * var(--tone-g2-scale, 1)),
    2px
  );

  /* 11. Crisp Pure-Neutral Architectural Shadows, Polarity-Separated Bevels & Focus Halo */
  --tone-shadow-border: ${elL.shadowBorder};
  --tone-shadow-xs: ${elL.shadowXs};
  --tone-shadow-sm: ${elL.shadowSm};
  --tone-shadow-md: ${elL.shadowMd};
  --tone-shadow-lg: ${elL.shadowLg};
  --tone-shadow-soft: ${elL.shadowSoft};
  --tone-input-trough: ${elL.inputTrough};
  --tone-shadow-input-focus: ${elL.shadowInputFocus};
  --tone-shadow-danger-focus: ${elL.shadowDangerFocus};
  --tone-shadow-focus: ${elL.shadowFocus};
  --tone-bevel-sheen: ${elL.bevelSheen};
  --tone-bevel-primary: ${elL.bevelPrimary};
  --tone-bevel-solid: ${elL.bevelSolid};
  --tone-bevel-pressed: ${elL.bevelPressed};
  --tone-grid-line: rgba(9, 9, 11, 0.045);
  --tone-stage-frame-mark: rgba(9, 9, 11, 0.16);
  --tone-spectrum-cool: #4385be;
  --tone-spectrum-mid: #e4e4e7;
  --tone-spectrum-warm: #da702c;
  --tone-shadow-card: ${elL.shadowCard};
  --tone-shadow-popover: ${elL.shadowPopover};

  /* 12. Motion Duration Ladder & Physics Curves (Single-Source from schema/motion.ts) */
  --tone-dur-instant: ${mot.durationsMs.instant}ms;
  --tone-dur-press-in: ${mot.durationsMs.pressIn}ms;
  --tone-dur-micro: ${mot.durationsMs.micro}ms;
  --tone-dur-control: ${mot.durationsMs.control}ms;
  --tone-dur-press-out: ${mot.durationsMs.pressOut}ms;
  --tone-dur-surface: ${mot.durationsMs.surface}ms;
  --tone-dur-panel: ${mot.durationsMs.panel}ms;
  --tone-dur-sheet: ${mot.durationsMs.sheet}ms;
  --tone-dur-spring: ${mot.durationsMs.spring}ms;
  --tone-dur-spring-snappy: ${mot.durationsMs.springSnappy}ms;
  --tone-dur-spring-tactile: ${mot.durationsMs.springTactile}ms;
  --tone-dur-spring-fluid: ${mot.durationsMs.springFluid}ms;
  --tone-dur-spring-gentle: ${mot.durationsMs.springGentle}ms;
  --tone-dur-roll: ${mot.durationsMs.roll}ms;
  --tone-marquee-duration: ${mot.marqueeDurationSec}s;
  --tone-dur-page-exit: ${mot.durationsMs.pageExit}ms;
  --tone-dur-page-enter: ${mot.durationsMs.pageEnter}ms;
  --tone-dur-skeleton: ${mot.durationsMs.skeleton}ms;
  --tone-page-travel: ${mot.pageTravelPx}px;

  --tone-press-scale: ${mot.pressScale.control};
  --tone-press-scale-icon: ${mot.pressScale.icon};
  --tone-press-scale-card: ${mot.pressScale.card};

  --transform-origin: initial;

  --tone-ease-out: ${formatCubicBezier(mot.easings.out)};
  --tone-ease-exit: ${formatCubicBezier(mot.easings.exit)};
  --tone-ease-exit-spatial: ${formatCubicBezier(mot.easings.exitSpatial)};
  --tone-ease-in-out: ${formatCubicBezier(mot.easings.inOut)};
  --tone-ease-drawer: ${formatCubicBezier(mot.easings.drawer)};
  --tone-ease-press-release: ${formatCubicBezier(mot.easings.pressReleaseFallback)};
  --tone-ease-dialog-spring: ${formatCubicBezier(mot.easings.dialogSpring)};
  --tone-ease-spring: ${formatCubicBezier(mot.easings.springFallback)};
  --tone-ease-spring-snappy: ${formatCubicBezier(mot.easings.springSnappyFallback)};
  --tone-ease-spring-tactile: ${formatCubicBezier(mot.easings.springTactileFallback)};
  --tone-ease-spring-soft: ${formatCubicBezier(mot.easings.springSoftFallback)};
  --tone-ease-skeleton: ${formatCubicBezier(mot.easings.skeleton)};

  /* 13. Multi-Density Rhythm, Shared Component Geometry, Spacing, Z-Index & Icon Scale */
  --tone-row-py: 10px;
  --tone-card-p: 20px;
  --tone-control-h-base: ${geo.controlHeight.default}px;
  --tone-control-h-sm-base: ${geo.controlHeight.sm}px;
  --tone-control-h-md-base: ${geo.controlHeight.md}px;
  --tone-control-h-lg-base: ${geo.controlHeight.lg}px;
  --tone-control-h: ${geo.controlHeight.default}px;
  --tone-control-h-sm: ${geo.controlHeight.sm}px;
  --tone-control-h-md: ${geo.controlHeight.md}px;
  --tone-control-h-lg: ${geo.controlHeight.lg}px;
  --tone-btn-px-xs: ${geo.button.pxXs}px;
  --tone-btn-px-sm: ${geo.button.pxSm}px;
  --tone-btn-px-md: ${geo.button.pxMd}px;
  --tone-btn-px-lg: ${geo.button.pxLg}px;
  --tone-btn-gap: ${geo.button.gap}px;
  --tone-input-px-sm: ${geo.input.pxSm}px;
  --tone-input-px-md: ${geo.input.pxMd}px;
  --tone-input-px-lg: ${geo.input.pxLg}px;
  --tone-control-gap: ${geo.controlRow.gap}px;
  --tone-switch-w: ${geo.switchTrack.width}px;
  --tone-switch-h: ${geo.switchTrack.height}px;
  --tone-switch-pad: ${geo.switchTrack.pad}px;
  --tone-switch-thumb: ${geo.switchTrack.thumb}px;
  --tone-switch-travel: ${geo.switchTrack.travel}px;
  --tone-checkbox-size: ${geo.controlRow.checkboxSize}px;
  --tone-radio-size: ${geo.controlRow.radioSize}px;

  --tone-space-0-5: 2px;
  --tone-space-1: 4px;
  --tone-space-1-5: 6px;
  --tone-space-2: 8px;
  --tone-space-3: 12px;
  --tone-space-4: 16px;
  --tone-space-5: 20px;
  --tone-space-6: 24px;
  --tone-space-8: 32px;
  --tone-space-10: 40px;
  --tone-space-12: 48px;
  --tone-space-16: 64px;

  --tone-gap-inline: 6px;
  --tone-gap-field: 12px;
  --tone-gap-section: 24px;
  --tone-stack-gap: var(--tone-gap-field);
  --tone-page-px: clamp(16px, 1rem + 1.5vw, 32px);
  --tone-grid-gutter: 20px;
  --tone-bp-sm: 640px;
  --tone-bp-md: 768px;
  --tone-bp-lg: 1024px;
  --tone-bp-xl: 1280px;
  --tone-bp-2xl: 1536px;
  --tone-container-sm: 640px;
  --tone-container-md: 768px;
  --tone-container-lg: 1024px;
  --tone-container-xl: 1280px;
  --tone-container-editorial: 1440px;
  --tone-page-max-w: var(--tone-container-lg);
  --tone-section-py: clamp(3rem, 2.2rem + 3vw, 5rem);
  --tone-section-py-lg: clamp(4rem, 2.8rem + 4.5vw, 7rem);
  --tone-measure-prose: 65ch;

  --tone-z-base: 0;
  --tone-z-sticky: 20;
  --tone-z-header: 30;
  --tone-z-dock: 40;
  --tone-z-modal: 50;
  --tone-z-popover: 60;
  --tone-z-toast: 70;
  --tone-z-tooltip: 80;

  --tone-icon-xs: 12px;
  --tone-icon-sm: 14px;
  --tone-icon-md: 16px;
  --tone-icon-lg: 20px;
  --tone-icon-xl: 24px;
  --tone-icon-stroke: 1.5;

  /* 14. Multi-Platform Shell, Mobile Safe-Area & Bottom Sheet Handle Tokens */
  --tone-titlebar-h: 38px;
  --tone-traffic-lights-w: 78px;
  --tone-safe-top: env(safe-area-inset-top, 0px);
  --tone-safe-bottom: env(safe-area-inset-bottom, 0px);
  --tone-safe-left: env(safe-area-inset-left, 0px);
  --tone-safe-right: env(safe-area-inset-right, 0px);
  --tone-mobile-header-h: 52px;
  --tone-mobile-tabbar-h: 56px;
  --tone-sheet-handle-w: 36px;
  --tone-sheet-handle-h: 4px;
  --tone-keyboard-inset: 0px;

  /* 15. Pure-CSS Overlay-Only Liquid Glass Tokens (Single-Source from glass.ts) */
  --tone-blur-edge-sm: 8px;
  --tone-blur-edge-md: 16px;
  --tone-blur-edge-lg: 28px;
  --tone-glass-bg: ${glL.bg};
  --tone-glass-bg-clear: ${glL.bgClear};
  --tone-glass-bg-elevated: ${glL.bgElevated};
  --tone-glass-bar-bg: ${glL.barBg};
  --tone-glass-bar-blur: ${glL.barBlur};
  --tone-glass-bar-saturate: ${glL.barSaturate};
  --tone-glass-bar-border: ${glL.barBorder};
  --tone-glass-bar-shadow: ${glL.barShadow};
  --tone-glass-fill: ${glL.fill};
  --tone-glass-fill-clear: ${glL.fillClear};
  --tone-glass-fill-elevated: ${glL.fillElevated};
  --tone-glass-blur: ${glL.blur};
  --tone-glass-blur-clear: ${glL.blurClear};
  --tone-glass-saturate: ${glL.saturate};
  --tone-glass-brightness: ${glL.brightness};
  --tone-glass-contrast: ${glL.contrast};
  --tone-glass-border: ${glL.border};
  --tone-glass-edge-outer: ${glL.edgeOuter};
  --tone-glass-specular: ${glL.specular};
  --tone-glass-specular-mid: ${glL.specularMid};
  --tone-glass-specular-bottom: ${glL.specularBottom};
  --tone-glass-glint: ${glL.glint};
  --tone-glass-press-glow: ${glL.pressGlow};
  --tone-glass-pill-bg: ${glL.pillBg};
  --tone-glass-pill-fill: ${glL.pillFill};
  --tone-glass-pill-border: ${glL.pillBorder};
  --tone-glass-pill-shadow: ${glL.pillShadow};
  --tone-glass-pill-active-bg: ${glL.pillActiveBg};
  --tone-glass-pill-active-shadow: ${glL.pillActiveShadow};
  --tone-glass-pill-blur: ${glL.pillBlur};
  --tone-glass-pill-saturate: ${glL.pillSaturate};
  --tone-glass-dialog-shadow: ${glL.dialogShadow};

  /* Floating Overlay Liquid Glass Primitive (.tone-glass-floating) */
  --tone-glass-floating-bg: ${glL.floating.bg};
  --tone-glass-floating-fill: ${glL.floating.fill};
  --tone-glass-floating-blur: ${glL.floating.blur};
  --tone-glass-floating-saturate: ${glL.floating.saturate};
  --tone-glass-floating-border: ${glL.floating.border};
  --tone-glass-floating-shadow: ${glL.floating.shadow};

  /* Unified Media Alias Tokens (.tone-glass-media mirrors .tone-glass-floating 1:1) */
  --tone-glass-media-bg: ${glL.media.bg};
  --tone-glass-media-border: ${glL.media.border};
  --tone-glass-media-blur: ${glL.media.blur};
  --tone-glass-media-saturate: ${glL.media.saturate};
  --tone-glass-media-shadow: ${glL.media.shadow};

  /* Clean Nested Overlay Glass Steps */
  --tone-glass-nested-bg: ${glL.nested.bg};
  --tone-glass-nested-fill: ${glL.nested.fill};
  --tone-glass-nested-border: ${glL.nested.border};
  --tone-glass-nested-shadow: ${glL.nested.shadow};

  /* 16. shadcn/ui Standard Semantic Base Layer */
${SHADCN_SEMANTIC_ALIAS_BLOCK}
}

/* Progressive Physics Spring Upgrade via CSS linear() (Analytically Sampled from schema/motion.ts) */
@supports (animation-timing-function: linear(0, 1)) {
  :root {
    --tone-ease-spring: ${motLin.spring};
    --tone-ease-spring-snappy: ${motLin.springSnappy};
    --tone-ease-spring-tactile: ${motLin.springTactile};
    --tone-ease-spring-soft: ${motLin.springSoft};
    --tone-ease-press-release: ${motLin.pressRelease};
    --tone-ease-dialog-spring: ${formatCubicBezier(mot.easings.dialogSpring)};
  }
}

/* Authentic Apple G² Optical Compensation (counteracts CSS superellipse(1.75) 36.4% 45° inset shrinkage) */
@supports (corner-shape: squircle) {
  :root {
    --tone-g2-scale: ${geo.g2Compensation.md};
    --tone-radius-sm: calc(${geo.radius.sm}px * var(--tone-g2-scale));
    --tone-radius-md: calc(${geo.radius.md}px * var(--tone-g2-scale));
    --tone-radius-lg: calc(${geo.radius.lg}px * var(--tone-g2-scale));
    --tone-radius-xl: calc(${geo.radius.xl}px * var(--tone-g2-scale));
  }
}

/* ==========================================================================
 * Dark Polarity (Single-Source Monotonic Elevation from palettes.ts)
 * ========================================================================== */

${DARK_SELECTORS} {
  color-scheme: dark;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;

  /* Dark Pure Architectural Neutral Canvas & Semantic Surfaces (Monotonic Elevation: bg < recessed <= subtle < surface/card < popover <= elevated) */
  --tone-bg: ${baseD.bg};
  --tone-canvas-base: ${baseD.bg};
  --tone-bg-stage: ${baseD.stage};
  --tone-bg-surface: ${baseD.surface};
  --tone-bg-card: ${baseD.surface};
  --tone-bg-sidebar: ${baseD.subtle};
  --tone-bg-recessed: ${baseD.recessed};
  --tone-bg-subtle: ${baseD.subtle};
  --tone-bg-muted: rgba(255, 255, 255, 0.075);
  --tone-bg-elevated: ${baseD.stage};
  --tone-bg-popover: ${baseD.popover};
  --tone-bg-input: ${baseD.input};
  --tone-bg-hover: rgba(255, 255, 255, 0.065);
  --tone-bg-selected: rgba(255, 255, 255, 0.1);
  --tone-bg-active: rgba(255, 255, 255, 0.11);
  --tone-bg-bubble: #1d1d20;
  --tone-bg-disabled: rgba(255, 255, 255, 0.045);
  --tone-switch-track: ${TONE_SWITCH_SCHEMA.dark.track};
  --tone-switch-thumb-checked: #0a0a0b;
  --tone-switch-thumb-checked-shadow:
    0 1px 2.5px rgba(0, 0, 0, 0.28), 0 0.5px 1px rgba(0, 0, 0, 0.16),
    inset 0 0.5px 0 rgba(255, 255, 255, 0.14);
  --tone-control-track: rgba(255, 255, 255, 0.08);
  --tone-control-thumb: #27272a;
  --tone-control-thumb-border: rgba(255, 255, 255, 0.14);
  --tone-control-thumb-shadow:
    0 1px 3px rgba(0, 0, 0, 0.42), inset 0 1px 0 rgba(255, 255, 255, 0.09);
  --tone-control-accent: var(--tone-accent);
  --tone-rail: rgba(255, 255, 255, 0.08);
  --tone-rivet: rgba(255, 255, 255, 0.16);
  --tone-optical-grid-line: rgba(255, 255, 255, 0.09);
  --tone-scrim: rgba(0, 0, 0, 0.58);
  --tone-skeleton-shimmer: ${TONE_SKELETON_SCHEMA.dark.shimmer};

  /* Dark Content Inks (Single-Source from palettes.ts · WCAG 2.1 AA+ & APCA Calibrated) */
  --tone-ink: ${baseD.ink};
  --tone-ink-secondary: ${baseD.inkSecondary};
  --tone-ink-muted: ${baseD.inkMuted};
  --tone-ink-faint: ${baseD.inkFaint};
  --tone-ink-disabled: #52525b;

  /* Inverted Pure-White Primary CTA */
  --tone-primary: ${baseD.primary};
  --tone-primary-hover: ${baseD.primaryHover};
  --tone-primary-active: #ffffff;
  --tone-ink-on-primary: ${baseD.onPrimary};

  --tone-secondary: #222225;
  --tone-secondary-hover: #2d2d32;
  --tone-ink-on-secondary: #fafafa;

  /* Single 1% Functional Accent Touchpoint (Dark Pure Ink Monochrome — AAA >= 18:1 Verified) */
  --tone-accent: ${accD.accent};
  --tone-accent-solid: ${accD.solid};
  --tone-accent-solid-hover: ${accD.solidHover};
  --tone-accent-active: ${accD.active};
  --tone-ink-on-accent: ${accD.onAccent};
  --tone-accent-hover: ${accD.hover};
  --tone-accent-ink: ${accD.ink};
  --tone-accent-soft: ${accD.soft};
  --tone-accent-border: ${accD.border};
  --tone-selection-bg: ${accD.selectionBg};
  --tone-selection-ink: ${accD.selectionInk};

  /* Dark Pure-Neutral Hairlines & Top Specular Catchlight */
  --tone-border: ${baseD.border};
  --tone-border-subtle: rgba(255, 255, 255, 0.06);
  --tone-border-control: ${baseD.borderControl};
  --tone-border-control-soft: var(--tone-border-control);
  --tone-border-strong: ${baseD.borderStrong};
  --tone-border-hover: ${baseD.borderHover};
  --tone-ring: ${accD.ring};
  --tone-ring-neutral: rgba(255, 255, 255, 0.18);
  --tone-specular-top: ${elD.specularTop};

  /* Dark Semantic Status Groups (Single-Source from palettes.ts) */
  --tone-success: ${stD.success.base};
  --tone-success-solid: ${stD.success.solid};
  --tone-success-solid-hover: ${stD.success.solidHover};
  --tone-success-ink: ${stD.success.ink};
  --tone-success-soft: ${stD.success.soft};
  --tone-success-border: ${stD.success.border};
  --tone-ink-on-success: ${stD.success.onSolid};

  --tone-warning: ${stD.warning.base};
  --tone-warning-solid: ${stD.warning.solid};
  --tone-warning-solid-hover: ${stD.warning.solidHover};
  --tone-warning-ink: ${stD.warning.ink};
  --tone-warning-soft: ${stD.warning.soft};
  --tone-warning-border: ${stD.warning.border};
  --tone-ink-on-warning: ${stD.warning.onSolid};

  --tone-danger: ${stD.danger.base};
  --tone-danger-solid: ${stD.danger.solid};
  --tone-danger-solid-hover: ${stD.danger.solidHover};
  --tone-danger-ink: ${stD.danger.ink};
  --tone-danger-soft: ${stD.danger.soft};
  --tone-danger-border: ${stD.danger.border};
  --tone-ink-on-danger: ${stD.danger.onSolid};

  --tone-info: ${stD.info.base};
  --tone-info-solid: ${stD.info.solid};
  --tone-info-solid-hover: ${stD.info.solidHover};
  --tone-info-ink: ${stD.info.ink};
  --tone-info-soft: ${stD.info.soft};
  --tone-info-border: ${stD.info.border};
  --tone-ink-on-info: ${stD.info.onSolid};

  --tone-ai: ${stD.ai.base};
  --tone-ai-solid: ${stD.ai.solid};
  --tone-ai-solid-hover: ${stD.ai.solidHover};
  --tone-ai-ink: ${stD.ai.ink};
  --tone-ai-soft: ${stD.ai.soft};
  --tone-ai-border: ${stD.ai.border};
  --tone-ink-on-ai: ${stD.ai.onSolid};

  /* Dark Chart Scale */
  --tone-chart-1: #fafafa;
  --tone-chart-2: #a1a1aa;
  --tone-chart-3: ${TONE_CHART_SCHEMA.dark.chart3};
  --tone-chart-4: #e54d2e;
  --tone-chart-5: #29a383;
  --tone-chart-6: #ffc53d;
  --tone-chart-7: #5b5bd6;
  --tone-chart-8: #0090ff;
  --tone-chart-seq-1: #3b1813;
  --tone-chart-seq-2: #6e2920;
  --tone-chart-seq-3: #ac3928;
  --tone-chart-seq-4: #e54d2e;
  --tone-chart-seq-5: #ff977d;
  --tone-chart-div-neg: #e5484d;
  --tone-chart-div-mid: #27272a;
  --tone-chart-div-pos: #29a383;

  /* Dark Elevation, 1px Shadow-Border Ring & Polarity-Separated Bevels */
  --tone-shadow-border: ${elD.shadowBorder};
  --tone-shadow-xs: ${elD.shadowXs};
  --tone-shadow-sm: ${elD.shadowSm};
  --tone-shadow-md: ${elD.shadowMd};
  --tone-shadow-lg: ${elD.shadowLg};
  --tone-shadow-soft: ${elD.shadowSoft};
  --tone-input-trough: ${elD.inputTrough};
  --tone-shadow-input-focus: ${elD.shadowInputFocus};
  --tone-shadow-danger-focus: ${elD.shadowDangerFocus};
  --tone-shadow-focus: ${elD.shadowFocus};
  --tone-bevel-sheen: ${elD.bevelSheen};
  --tone-bevel-primary: ${elD.bevelPrimary};
  --tone-bevel-solid: ${elD.bevelSolid};
  --tone-bevel-pressed: ${elD.bevelPressed};
  --tone-grid-line: rgba(255, 255, 255, 0.055);
  --tone-stage-frame-mark: rgba(255, 255, 255, 0.2);
  --tone-spectrum-cool: #66a0c8;
  --tone-spectrum-mid: #3f3f46;
  --tone-spectrum-warm: #da702c;
  --tone-shadow-card: ${elD.shadowCard};
  --tone-shadow-popover: ${elD.shadowPopover};

  /* Dark Warm-Neutral 3-Primitive Overlay Glass Tokens (Single-Source from glass.ts) */
  --tone-glass-bg: ${glD.bg};
  --tone-glass-bg-clear: ${glD.bgClear};
  --tone-glass-bg-elevated: ${glD.bgElevated};
  --tone-glass-bar-bg: ${glD.barBg};
  --tone-glass-bar-blur: ${glD.barBlur};
  --tone-glass-bar-saturate: ${glD.barSaturate};
  --tone-glass-bar-border: ${glD.barBorder};
  --tone-glass-bar-shadow: ${glD.barShadow};
  --tone-glass-fill: ${glD.fill};
  --tone-glass-fill-clear: ${glD.fillClear};
  --tone-glass-fill-elevated: ${glD.fillElevated};
  --tone-glass-blur: ${glD.blur};
  --tone-glass-blur-clear: ${glD.blurClear};
  --tone-glass-saturate: ${glD.saturate};
  --tone-glass-brightness: ${glD.brightness};
  --tone-glass-contrast: ${glD.contrast};
  --tone-glass-border: ${glD.border};
  --tone-glass-edge-outer: ${glD.edgeOuter};
  --tone-glass-specular: ${glD.specular};
  --tone-glass-specular-mid: ${glD.specularMid};
  --tone-glass-specular-bottom: ${glD.specularBottom};
  --tone-glass-glint: ${glD.glint};
  --tone-glass-press-glow: ${glD.pressGlow};
  --tone-glass-pill-bg: ${glD.pillBg};
  --tone-glass-pill-fill: ${glD.pillFill};
  --tone-glass-pill-border: ${glD.pillBorder};
  --tone-glass-pill-shadow: ${glD.pillShadow};
  --tone-glass-pill-active-bg: ${glD.pillActiveBg};
  --tone-glass-pill-active-shadow: ${glD.pillActiveShadow};
  --tone-glass-pill-blur: ${glD.pillBlur};
  --tone-glass-pill-saturate: ${glD.pillSaturate};
  --tone-glass-dialog-shadow: ${glD.dialogShadow};

  /* Dark Floating Overlay Chrome Primitive (.tone-glass-floating) */
  --tone-glass-floating-bg: ${glD.floating.bg};
  --tone-glass-floating-fill: ${glD.floating.fill};
  --tone-glass-floating-blur: ${glD.floating.blur};
  --tone-glass-floating-saturate: ${glD.floating.saturate};
  --tone-glass-floating-border: ${glD.floating.border};
  --tone-glass-floating-shadow: ${glD.floating.shadow};

  /* Dark Unified Media Alias Tokens (.tone-glass-media mirrors .tone-glass-floating 1:1) */
  --tone-glass-media-bg: ${glD.media.bg};
  --tone-glass-media-border: ${glD.media.border};
  --tone-glass-media-blur: ${glD.media.blur};
  --tone-glass-media-saturate: ${glD.media.saturate};
  --tone-glass-media-shadow: ${glD.media.shadow};

  /* Dark Clean Nested Overlay Glass Steps */
  --tone-glass-nested-bg: ${glD.nested.bg};
  --tone-glass-nested-fill: ${glD.nested.fill};
  --tone-glass-nested-border: ${glD.nested.border};
  --tone-glass-nested-shadow: ${glD.nested.shadow};

  /* Dark shadcn/ui Standard Semantic Base Layer */
${SHADCN_SEMANTIC_ALIAS_BLOCK}
}

/* Optical Clarity Presets (Light & Dark Paired — Single Source from glass.ts) */
${clarityBlocks}
`;
}

export function renderThemePresetsGeneratedTs(): string {
  return `// AUTO-GENERATED BY scripts/build-tokens.ts — DO NOT HAND-EDIT
// Single Source of Truth: packages/tokens/src/schema/palettes.ts

export const TONE_CANVAS_PRESETS_GENERATED = ${JSON.stringify(TONE_CANVAS_PRESETS_SCHEMA, null, 2)} as const;
`;
}

export function renderNativeFallbacksGeneratedTs(): string {
  const baseL = TONE_DEFAULT_CANVAS_SCHEMA.light;
  const baseD = TONE_DEFAULT_CANVAS_SCHEMA.dark;
  const stL = TONE_STATUS_SCHEMA.light;
  const stD = TONE_STATUS_SCHEMA.dark;
  const elL = TONE_ELEVATION_SCHEMA.light;
  const elD = TONE_ELEVATION_SCHEMA.dark;
  const glL = TONE_GLASS_SCHEMA.light;
  const glD = TONE_GLASS_SCHEMA.dark;
  const accL = TONE_DEFAULT_ACCENT_SCHEMA.light;
  const accD = TONE_DEFAULT_ACCENT_SCHEMA.dark;

  const payload = {
    canvas: {
      light: baseL,
      dark: baseD,
    },
    accent: {
      light: accL,
      dark: accD,
    },
    status: {
      light: stL,
      dark: stD,
    },
    bevel: {
      lightHighlight: elL.bevelHighlightNative,
      darkHighlight: elD.bevelHighlightNative,
      lightShadow: elL.bevelShadowNative,
      darkShadow: elD.bevelShadowNative,
      lightPrimaryCss: elL.bevelPrimary,
      lightSolidCss: elL.bevelSolid,
      darkPrimaryCss: elD.bevelPrimary,
      darkSolidCss: elD.bevelSolid,
    },
    glass: {
      light: {
        barBg: glL.barBg,
        barBlur: glL.barBlur,
        barSaturate: glL.barSaturate,
        floatingBg: glL.floating.bg,
        floatingBorder: glL.floating.border,
        floatingBlur: glL.floating.blur,
        floatingSaturate: glL.floating.saturate,
        pillBg: glL.pillBg,
        pillBorder: glL.pillBorder,
        pillBlur: glL.pillBlur,
        pillSaturate: glL.pillSaturate,
      },
      dark: {
        barBg: glD.barBg,
        barBlur: glD.barBlur,
        barSaturate: glD.barSaturate,
        floatingBg: glD.floating.bg,
        floatingBorder: glD.floating.border,
        floatingBlur: glD.floating.blur,
        floatingSaturate: glD.floating.saturate,
        pillBg: glD.pillBg,
        pillBorder: glD.pillBorder,
        pillBlur: glD.pillBlur,
        pillSaturate: glD.pillSaturate,
      },
    },
    darkGlass: {
      fill: glD.fill,
      fillClear: glD.fillClear,
      fillElevated: glD.fillElevated,
      brightness: glD.brightness,
    },
    motion: {
      durationsMs: TONE_MOTION_SCHEMA.durationsMs,
      easings: {
        out: TONE_MOTION_SCHEMA.easings.out,
        exit: TONE_MOTION_SCHEMA.easings.exit,
        exitSpatial: TONE_MOTION_SCHEMA.easings.exitSpatial,
        inOut: TONE_MOTION_SCHEMA.easings.inOut,
        drawer: TONE_MOTION_SCHEMA.easings.drawer,
        dialogSpring: TONE_MOTION_SCHEMA.easings.dialogSpring,
      },
      springs: {
        default: TONE_MOTION_RESOLVED.metrics.fluid,
        snappy: TONE_MOTION_RESOLVED.metrics.snappy,
        tactile: TONE_MOTION_RESOLVED.metrics.tactile,
        fluid: TONE_MOTION_RESOLVED.metrics.fluid,
        gentle: TONE_MOTION_RESOLVED.metrics.gentle,
        pressRelease: TONE_MOTION_RESOLVED.metrics.pressRelease,
      },
    },
  };

  return `// AUTO-GENERATED BY scripts/build-tokens.ts — DO NOT HAND-EDIT
// Single Source of Truth: packages/tokens/src/schema/{palettes,elevation,glass,motion}.ts

export const TONE_NATIVE_FALLBACKS = ${JSON.stringify(payload, null, 2)} as const;
`;
}

export function assembleLayeredTokensCss(
  stylesDir: string,
  generatedTokensOverride?: string
): string {
  const readMod = (name: string) => readFileSync(join(stylesDir, name), "utf-8").trim();

  const mod00 = readMod("00-layers.css");
  const mod01 = (generatedTokensOverride ?? readMod("01-tokens.generated.css")).trim();
  const baseModules = [
    readMod("02-base-typography.css"),
    readMod("02b-prose.css"),
    readMod("02c-layout-utilities.css"),
    readMod("04-controls-tactile.css"),
    readMod("05-motion-transitions.css"),
    readMod("03-surfaces-glass.css"),
    readMod("06-prose-code.css"),
  ];
  const mod07 = readMod("07-a11y-print.css");

  const hoistedProps: string[] = [];
  const baseBodies: string[] = [];
  for (const mod of baseModules) {
    const { properties, rest } = hoistTopLevelCssRules(mod, {
      hoistImports: false,
      hoistProperties: true,
    });
    if (properties) hoistedProps.push(properties);
    if (rest) baseBodies.push(rest);
  }

  return [
    "/* ==========================================================================",
    " * AUTO-ASSEMBLED BY scripts/build-tokens.ts — DO NOT HAND-EDIT",
    " * Edit modular sources in registry/systems/brands/tone/styles/ or packages/tokens/src/schema/",
    " * ========================================================================== */",
    "",
    mod00,
    "",
    ...hoistedProps,
    "",
    "@layer tone.tokens {",
    mod01,
    "}",
    "",
    "@layer tone.base {",
    baseBodies.join("\n\n"),
    "}",
    "",
    "@layer tone.utilities {",
    mod07,
    "}",
    "",
  ]
    .filter((line, idx, arr) => !(line === "" && arr[idx - 1] === ""))
    .join("\n");
}

const TOKEN_SLICE_META: Readonly<
  Record<
    ToneTokenSliceId,
    {
      title: string;
      headerNote: string;
      prefixes: readonly string[];
      whenToLoad: string;
      contract: Readonly<Record<string, string>>;
    }
  >
> = {
  colors: {
    title: "Neutral Colors & Statuses",
    headerNote:
      "Polarity: pair --tone-ink-on-primary with --tone-primary ONLY; pair --tone-ink-on-{accent,success,warning,danger,info,ai} with colored fills.",
    prefixes: [
      "--tone-neutral-",
      "--tone-bg",
      "--tone-ink",
      "--tone-primary",
      "--tone-accent",
      "--tone-border",
      "--tone-success",
      "--tone-warning",
      "--tone-danger",
      "--tone-info",
      "--tone-ai",
      "--tone-chart-",
    ],
    whenToLoad: "Surfaces, inks, borders, CTAs & statuses.",
    contract: {
      ratio: "90% neutral ground / 9% ink & borders / 1% functional accent",
      polarity:
        "Never pair --tone-ink-on-primary with non-inverting colored fills; use --tone-ink-on-{accent,success,warning,danger,info,ai}.",
    },
  },
  geometry: {
    title: "G² Radii, Controls & Spacing",
    headerNote:
      "G² corners: rects use --tone-corner-shape superellipse(1.75); capsules use --tone-radius-pill superellipse(1.06); 1:1 circles use round.",
    prefixes: [
      "--tone-radius-",
      "--tone-corner-",
      "--tone-control-h",
      "--tone-space-",
      "--tone-gap-",
      "--tone-bp-",
      "--tone-icon-",
    ],
    whenToLoad: "G² radii, control heights, spacing & safe areas.",
    contract: {
      rectCornerShape: "superellipse(1.75)",
      capsuleCornerShape: "superellipse(1.06) via --tone-radius-pill",
      circleCornerShape: "round (1:1 aspect only)",
    },
  },
  typography: {
    title: "Fonts, Weights & 12px Floor",
    headerNote:
      "Typography contract: weights 400/500/600 only for UI; strict 12px floor (--tone-text-xs); self-host fonts via /r/tone/fonts.json.",
    prefixes: [
      "--tone-font-",
      "--tone-text-",
      "--tone-weight-",
      "--tone-leading-",
      "--tone-tracking-",
    ],
    whenToLoad: "Font stacks, >=12px scale & 400/500/600 weights.",
    contract: {
      weights: "400 / 500 / 600 only",
      floor: "12px minimum (--tone-text-xs)",
      numerals: "tabular-nums on metrics and tables",
    },
  },
  elevation: {
    title: "Shadows, Specular Top & Z-Index",
    headerNote:
      "Elevation: pure neutral contour shadows in Light; dark top specular catchlight (--tone-specular-top) + monotonic surface lift in Dark.",
    prefixes: ["--tone-shadow-", "--tone-specular-", "--tone-bevel-", "--tone-z-"],
    whenToLoad: "Shadows, dark specular edge, bevels & z-index.",
    contract: {
      darkTopEdge: "inset 0 1px 0 rgba(255, 255, 255, 0.06) via --tone-specular-top",
      bevelPolarity: "Never pair --tone-bevel-primary with colored fills; use --tone-bevel-solid.",
    },
  },
  glass: {
    title: "Pure-CSS Overlay-Only Liquid Glass",
    headerNote:
      "Pure-CSS Overlay-Only Liquid Glass (.tone-glass-bar, .tone-glass-floating, .tone-glass-pill-active) with 4-stop clarity, G² Fresnel rims & automatic solid fallback; layout cards stay opaque paper.",
    prefixes: ["--tone-glass-", "--tone-blur-edge-"],
    whenToLoad:
      "Translucent sticky bars, floating overlays, active droplet pills & 4-stop clarity.",
    contract: {
      primitives: ".tone-glass-bar | .tone-glass-floating | .tone-glass-pill-active",
      clarityStops: "clear | regular | frosted | tinted (via data-tone-glass-clarity)",
      solidFallback:
        'data-tone-surface="solid" / prefers-reduced-transparency -> var(--tone-bg-popover)',
    },
  },
  motion: {
    title: "Springs, <=250ms & 14px Travel",
    headerNote:
      "Motion budgets: UI <=250ms, faster exits, 14px spatial page travel (180ms enter / 120ms exit, 0px sibling); honor prefers-reduced-motion.",
    prefixes: ["--tone-dur-", "--tone-ease-", "--tone-press-scale", "--tone-page-travel"],
    whenToLoad: "Transitions (<=250ms), springs & 14px travel.",
    contract: {
      uiMaxMs: "250ms",
      pageEnterMs: "180ms",
      pageExitMs: "120ms",
      pageTravelPx: "14px",
    },
  },
};

export function classifyToneTokenSlice(varName: string): ToneTokenSliceId {
  if (varName.startsWith("--tone-glass-") || varName.startsWith("--tone-blur-edge-")) {
    return "glass";
  }
  if (
    varName === "--tone-specular-top" ||
    varName === "--tone-input-trough" ||
    varName.startsWith("--tone-shadow-") ||
    varName.startsWith("--tone-bevel-") ||
    varName.endsWith("-shadow") ||
    varName.startsWith("--tone-z-")
  ) {
    return "elevation";
  }
  if (
    varName.startsWith("--tone-dur-") ||
    varName.startsWith("--tone-ease-") ||
    varName.startsWith("--tone-press-scale") ||
    varName === "--tone-marquee-duration" ||
    varName === "--tone-page-travel"
  ) {
    return "motion";
  }
  if (
    varName.startsWith("--tone-font-") ||
    varName.startsWith("--tone-leading-") ||
    varName.startsWith("--tone-tracking-") ||
    varName.startsWith("--tone-weight-") ||
    varName.startsWith("--tone-text-") ||
    varName === "--tone-ui-font-size"
  ) {
    return "typography";
  }
  if (
    varName === "--tone-g2-scale" ||
    varName.startsWith("--tone-radius-") ||
    varName.startsWith("--tone-corner-") ||
    varName.startsWith("--tone-parent-") ||
    varName.startsWith("--tone-control-h") ||
    varName === "--tone-control-gap" ||
    varName.startsWith("--tone-btn-") ||
    varName.startsWith("--tone-input-px-") ||
    varName === "--tone-switch-w" ||
    varName === "--tone-switch-h" ||
    varName === "--tone-switch-pad" ||
    varName === "--tone-switch-thumb" ||
    varName === "--tone-switch-travel" ||
    varName.startsWith("--tone-checkbox-") ||
    varName.startsWith("--tone-radio-") ||
    varName.startsWith("--tone-space-") ||
    varName.startsWith("--tone-gap-") ||
    varName === "--tone-stack-gap" ||
    varName === "--tone-page-px" ||
    varName === "--tone-page-max-w" ||
    varName === "--tone-grid-gutter" ||
    varName.startsWith("--tone-bp-") ||
    varName.startsWith("--tone-container-") ||
    varName.startsWith("--tone-section-") ||
    varName.startsWith("--tone-measure-") ||
    varName.startsWith("--tone-icon-") ||
    varName.startsWith("--tone-titlebar-") ||
    varName.startsWith("--tone-traffic-") ||
    varName.startsWith("--tone-safe-") ||
    varName.startsWith("--tone-mobile-") ||
    varName.startsWith("--tone-sheet-") ||
    varName.startsWith("--tone-keyboard-") ||
    varName === "--tone-row-py" ||
    varName === "--tone-card-p"
  ) {
    return "geometry";
  }
  if (
    varName.startsWith("--tone-neutral-") ||
    varName === "--tone-bg" ||
    varName.startsWith("--tone-bg-") ||
    varName.startsWith("--tone-canvas-") ||
    varName === "--tone-ink" ||
    varName.startsWith("--tone-ink-") ||
    varName === "--tone-opacity-disabled" ||
    varName === "--tone-primary" ||
    varName.startsWith("--tone-primary-") ||
    varName === "--tone-secondary" ||
    varName.startsWith("--tone-secondary-") ||
    varName === "--tone-accent" ||
    varName.startsWith("--tone-accent-") ||
    varName.startsWith("--tone-selection-") ||
    varName === "--tone-border" ||
    varName.startsWith("--tone-border-") ||
    varName === "--tone-ring" ||
    varName.startsWith("--tone-ring-") ||
    varName === "--tone-success" ||
    varName.startsWith("--tone-success-") ||
    varName === "--tone-warning" ||
    varName.startsWith("--tone-warning-") ||
    varName === "--tone-danger" ||
    varName.startsWith("--tone-danger-") ||
    varName === "--tone-info" ||
    varName.startsWith("--tone-info-") ||
    varName === "--tone-ai" ||
    varName.startsWith("--tone-ai-") ||
    varName.startsWith("--tone-chart-") ||
    varName === "--tone-switch-track" ||
    varName === "--tone-switch-thumb-checked" ||
    varName === "--tone-control-track" ||
    varName === "--tone-control-thumb" ||
    varName === "--tone-control-thumb-border" ||
    varName === "--tone-control-accent" ||
    varName === "--tone-rail" ||
    varName === "--tone-rivet" ||
    varName === "--tone-optical-grid-line" ||
    varName === "--tone-scrim" ||
    varName === "--tone-skeleton-shimmer" ||
    varName === "--tone-grid-line" ||
    varName === "--tone-stage-frame-mark" ||
    varName.startsWith("--tone-spectrum-")
  ) {
    return "colors";
  }
  throw new Error(
    `[build-tokens] Unclassified --tone-* token "${varName}". Assign it in classifyToneTokenSlice().`
  );
}

function renderCompactGlassClarityCss(): string {
  const glL = TONE_GLASS_SCHEMA.light;
  const glD = TONE_GLASS_SCHEMA.dark;
  const darkWhere =
    ':where(.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"])';
  return (["clear", "frosted", "tinted"] as const)
    .map((key) => {
      const lc = glL.clarity[key];
      const dc = glD.clarity[key];
      const darkBlurLines = [
        dc.barBlur !== lc.barBlur ? `  --tone-glass-bar-blur: ${dc.barBlur};` : null,
        dc.blur !== lc.blur ? `  --tone-glass-blur: ${dc.blur};` : null,
        dc.blurClear !== lc.blurClear ? `  --tone-glass-blur-clear: ${dc.blurClear};` : null,
        dc.floatingBlur !== lc.floatingBlur
          ? `  --tone-glass-floating-blur: ${dc.floatingBlur};`
          : null,
        dc.mediaBlur !== lc.mediaBlur ? `  --tone-glass-media-blur: ${dc.mediaBlur};` : null,
        dc.pillBlur !== lc.pillBlur ? `  --tone-glass-pill-blur: ${dc.pillBlur};` : null,
      ].filter((line): line is string => line !== null);
      return `[data-tone-glass-clarity="${key}"] {
  --tone-glass-bg: ${lc.bg};
  --tone-glass-bg-clear: ${lc.bgClear};
  --tone-glass-bg-elevated: ${lc.bgElevated};
  --tone-glass-floating-bg: ${lc.floatingBg};
  --tone-glass-bar-bg: ${lc.barBg};
  --tone-glass-media-bg: ${lc.mediaBg};
  --tone-glass-pill-bg: ${lc.pillBg};
  --tone-glass-bar-blur: ${lc.barBlur};
  --tone-glass-bar-saturate: ${lc.saturate};
  --tone-glass-blur: ${lc.blur};
  --tone-glass-blur-clear: ${lc.blurClear};
  --tone-glass-floating-blur: ${lc.floatingBlur};
  --tone-glass-media-blur: ${lc.mediaBlur};
  --tone-glass-pill-blur: ${lc.pillBlur};
  --tone-glass-saturate: ${lc.saturate};
  --tone-glass-floating-saturate: ${lc.saturate};
  --tone-glass-media-saturate: ${lc.mediaSaturate};
  --tone-glass-pill-saturate: ${lc.pillSaturate};
}
${darkWhere} [data-tone-glass-clarity="${key}"],
${darkWhere}[data-tone-glass-clarity="${key}"] {
  --tone-glass-bg: ${dc.bg};
  --tone-glass-bg-clear: ${dc.bgClear};
  --tone-glass-bg-elevated: ${dc.bgElevated};
  --tone-glass-floating-bg: ${dc.floatingBg};
  --tone-glass-bar-bg: ${dc.barBg};
  --tone-glass-media-bg: ${dc.mediaBg};
  --tone-glass-pill-bg: ${dc.pillBg};${darkBlurLines.length > 0 ? `\n${darkBlurLines.join("\n")}` : ""}
  --tone-glass-bar-saturate: ${dc.saturate};
  --tone-glass-saturate: ${dc.saturate};
  --tone-glass-floating-saturate: ${dc.saturate};
  --tone-glass-media-saturate: ${dc.mediaSaturate};
  --tone-glass-pill-saturate: ${dc.pillSaturate};
}`;
    })
    .join("\n\n");
}

function renderGlassSolidFallbackCss(): string {
  return `@supports not ((backdrop-filter: blur(1px)) or (-webkit-backdrop-filter: blur(1px))) {
  :root {
    --tone-glass-bg: var(--tone-bg-surface);
    --tone-glass-bg-elevated: var(--tone-bg-popover);
    --tone-glass-bar-bg: var(--tone-bg);
    --tone-glass-floating-bg: var(--tone-bg-popover);
    --tone-glass-media-bg: var(--tone-bg-popover);
  }
}`;
}

function renderMotionLinearSupportsCss(): string {
  const motLin = TONE_MOTION_RESOLVED.cssLinear;
  return `@supports (animation-timing-function: linear(0, 1)) {
  :root {
    --tone-ease-spring: ${motLin.spring};
    --tone-ease-spring-snappy: ${motLin.springSnappy};
    --tone-ease-spring-tactile: ${motLin.springTactile};
    --tone-ease-spring-soft: ${motLin.springSoft};
    --tone-ease-press-release: ${motLin.pressRelease};
    --tone-ease-dialog-spring: ${formatCubicBezier(TONE_MOTION_SCHEMA.easings.dialogSpring)};
  }
}`;
}

let cachedTokenSlices: Record<ToneTokenSliceId, ToneTokenSliceArtifact> | null = null;

/**
 * Pure, zero-FS emitter deriving all 6 compact semantic token slices (CSS + JSON)
 * directly from `renderGeneratedTokensCss()` and `packages/tokens/src/schema/*`
 * so zero drift is structurally guaranteed against `01-tokens.generated.css`.
 */
export function renderToneTokenSlices(): Record<ToneTokenSliceId, ToneTokenSliceArtifact> {
  if (cachedTokenSlices) return cachedTokenSlices;

  const { light, dark } = extractCssRootAndDarkVars(renderGeneratedTokensCss());
  const lightBuckets: Record<ToneTokenSliceId, Array<[string, string]>> = {
    colors: [],
    geometry: [],
    typography: [],
    elevation: [],
    glass: [],
    motion: [],
  };
  const darkBuckets: Record<ToneTokenSliceId, Array<[string, string]>> = {
    colors: [],
    geometry: [],
    typography: [],
    elevation: [],
    glass: [],
    motion: [],
  };

  for (const [name, value] of light) {
    if (!name.startsWith("--tone-")) continue;
    lightBuckets[classifyToneTokenSlice(name)].push([name, value]);
  }
  for (const [name, value] of dark) {
    if (!name.startsWith("--tone-")) continue;
    darkBuckets[classifyToneTokenSlice(name)].push([name, value]);
  }

  const slices = {} as Record<ToneTokenSliceId, ToneTokenSliceArtifact>;

  for (const id of TONE_TOKEN_SLICE_IDS) {
    const meta = TOKEN_SLICE_META[id];
    const lightEntries = lightBuckets[id];
    const darkEntries = darkBuckets[id];
    const darkMap = new Map<string, string>(darkEntries);

    const cssParts: string[] = [
      `/* Tone UI Token Slice: ${id} — ${meta.title}`,
      ` * ${meta.headerNote}`,
      " * Auto-generated by scripts/build-tokens.ts (zero-drift SSOT) */",
      "",
      ":root {",
      ...(id === "colors" ? ["  color-scheme: light;"] : []),
      ...lightEntries.map(([name, value]) => `  ${name}: ${value};`),
      "}",
    ];

    if (darkEntries.length > 0) {
      cssParts.push(
        "",
        `${COMPACT_DARK_SELECTORS} {`,
        ...(id === "colors" ? ["  color-scheme: dark;"] : []),
        ...darkEntries.map(([name, value]) => `  ${name}: ${value};`),
        "}"
      );
    }

    if (id === "glass") {
      cssParts.push("", renderCompactGlassClarityCss(), "", renderGlassSolidFallbackCss());
    } else if (id === "motion") {
      cssParts.push("", renderMotionLinearSupportsCss());
    }

    const css = `${cssParts.join("\n")}\n`;

    const tokensJson: Record<string, string | { light: string; dark: string }> = {};
    for (const [name, lightVal] of lightEntries) {
      const darkVal = darkMap.get(name);
      tokensJson[name] =
        darkVal !== undefined && darkVal !== lightVal
          ? { light: lightVal, dark: darkVal }
          : lightVal;
    }
    for (const [name, darkVal] of darkEntries) {
      if (!(name in tokensJson)) {
        tokensJson[name] = { light: light.get(name) ?? darkVal, dark: darkVal };
      }
    }

    let extras: Record<string, unknown> | undefined;
    if (id === "glass") {
      extras = {
        clarity: {
          light: TONE_GLASS_SCHEMA.light.clarity,
          dark: TONE_GLASS_SCHEMA.dark.clarity,
          blurs: {
            clear: {
              barBlur: TONE_GLASS_SCHEMA.light.clarity.clear.barBlur,
              blur: TONE_GLASS_SCHEMA.light.clarity.clear.blur,
              blurClear: TONE_GLASS_SCHEMA.light.clarity.clear.blurClear,
              floatingBlur: TONE_GLASS_SCHEMA.light.clarity.clear.floatingBlur,
              mediaBlur: TONE_GLASS_SCHEMA.light.clarity.clear.mediaBlur,
              pillBlur: TONE_GLASS_SCHEMA.light.clarity.clear.pillBlur,
            },
            frosted: {
              barBlur: TONE_GLASS_SCHEMA.light.clarity.frosted.barBlur,
              blur: TONE_GLASS_SCHEMA.light.clarity.frosted.blur,
              blurClear: TONE_GLASS_SCHEMA.light.clarity.frosted.blurClear,
              floatingBlur: TONE_GLASS_SCHEMA.light.clarity.frosted.floatingBlur,
              mediaBlur: TONE_GLASS_SCHEMA.light.clarity.frosted.mediaBlur,
              pillBlur: TONE_GLASS_SCHEMA.light.clarity.frosted.pillBlur,
            },
            tinted: {
              barBlur: TONE_GLASS_SCHEMA.light.clarity.tinted.barBlur,
              blur: TONE_GLASS_SCHEMA.light.clarity.tinted.blur,
              blurClear: TONE_GLASS_SCHEMA.light.clarity.tinted.blurClear,
              floatingBlur: TONE_GLASS_SCHEMA.light.clarity.tinted.floatingBlur,
              mediaBlur: TONE_GLASS_SCHEMA.light.clarity.tinted.mediaBlur,
              pillBlur: TONE_GLASS_SCHEMA.light.clarity.tinted.pillBlur,
            },
          },
        },
        solidFallback: {
          "--tone-glass-bg": "var(--tone-bg-surface)",
          "--tone-glass-bg-elevated": "var(--tone-bg-popover)",
          "--tone-glass-bar-bg": "var(--tone-bg)",
          "--tone-glass-floating-bg": "var(--tone-bg-popover)",
          "--tone-glass-media-bg": "var(--tone-bg-popover)",
        },
      };
    } else if (id === "motion") {
      extras = {
        springs: TONE_MOTION_RESOLVED.metrics,
        cssLinear: TONE_MOTION_RESOLVED.cssLinear,
      };
    }

    const jsonData: ToneTokenSliceJsonPayload = {
      schemaVersion: "1.0.0",
      id,
      title: meta.title,
      whenToLoad: meta.whenToLoad,
      prefixes: meta.prefixes,
      contract: meta.contract,
      tokens: tokensJson,
      ...(extras ? { extras } : {}),
    };

    const json = `${JSON.stringify(jsonData)}\n`;
    const cssBytes = Buffer.byteLength(css, "utf-8");
    const jsonBytes = Buffer.byteLength(json, "utf-8");

    slices[id] = {
      id,
      title: meta.title,
      cssUrl: `/packs/tone/tokens/${id}.css`,
      jsonUrl: `/packs/tone/tokens/${id}.json`,
      css,
      json,
      jsonData,
      cssBytes,
      jsonBytes,
      tokenCount: Object.keys(tokensJson).length,
      prefixes: meta.prefixes,
      whenToLoad: meta.whenToLoad,
    };
  }

  cachedTokenSlices = slices;
  return slices;
}

export function renderToneTokenSlice(id: ToneTokenSliceId): ToneTokenSliceArtifact {
  return renderToneTokenSlices()[id];
}

export function renderToneTokenSlicesIndex(): ToneTokenSlicesIndex {
  const all = renderToneTokenSlices();
  const entries: ToneTokenSliceIndexEntry[] = TONE_TOKEN_SLICE_IDS.map((id) => {
    const s = all[id];
    return {
      id: s.id,
      title: s.title,
      cssUrl: s.cssUrl,
      jsonUrl: s.jsonUrl,
      cssBytes: s.cssBytes,
      jsonBytes: s.jsonBytes,
      tokenCount: s.tokenCount,
      prefixes: s.prefixes,
      whenToLoad: s.whenToLoad,
    };
  });

  return {
    schemaVersion: "1.0.0",
    baseUrl: "/packs/tone/tokens",
    monolithCssUrl: "/packs/tone/tokens.css",
    monolithJsonUrl: "/packs/tone/tokens.json",
    totalTokens: entries.reduce((sum, s) => sum + s.tokenCount, 0),
    totalCssBytes: entries.reduce((sum, s) => sum + s.cssBytes, 0),
    totalJsonBytes: entries.reduce((sum, s) => sum + s.jsonBytes, 0),
    slices: entries,
  };
}

export function renderToneStyleSlicesIndex(
  byteSizes: Readonly<Record<ToneStyleSliceId, number>>
): ToneStyleSlicesIndex {
  const slices: ToneStyleSliceIndexEntry[] = TONE_STYLE_SLICE_SPECS.map((spec) => ({
    id: spec.id,
    file: spec.file,
    url: spec.url,
    bytes: byteSizes[spec.id],
    purpose: spec.purpose,
    whenToLoad: spec.whenToLoad,
  }));

  return {
    schemaVersion: "1.0.0",
    baseUrl: "/packs/tone/styles",
    monolithCssUrl: "/packs/tone/tokens.css",
    totalBytes: slices.reduce((sum, s) => sum + s.bytes, 0),
    slices,
  };
}

/**
 * Publishes the 6 compact semantic token slices (`/packs/tone/tokens/`) and the
 * 10 modular CSS architecture slices (`/packs/tone/styles/`) plus their machine
 * indexes (`index.json`) into `tonePackDir`.
 */
export function emitToneModularSlices(
  tonePackDir: string,
  stylesSourceDir: string
): {
  tokensIndex: ToneTokenSlicesIndex;
  stylesIndex: ToneStyleSlicesIndex;
} {
  const tokensOutDir = join(tonePackDir, "tokens");
  const stylesOutDir = join(tonePackDir, "styles");
  mkdirSync(tokensOutDir, { recursive: true });
  mkdirSync(stylesOutDir, { recursive: true });

  const tokenSlices = renderToneTokenSlices();
  const keepTokenFiles = new Set<string>(["index.json"]);
  for (const id of TONE_TOKEN_SLICE_IDS) {
    const slice = tokenSlices[id];
    if (slice.cssBytes > TONE_TOKEN_SLICE_MAX_BYTES) {
      throw new Error(
        `[build-tokens] Token slice "${id}.css" (${slice.cssBytes} B) exceeds ${TONE_TOKEN_SLICE_MAX_BYTES} B cap.`
      );
    }
    if (slice.jsonBytes > TONE_TOKEN_SLICE_MAX_BYTES) {
      throw new Error(
        `[build-tokens] Token slice "${id}.json" (${slice.jsonBytes} B) exceeds ${TONE_TOKEN_SLICE_MAX_BYTES} B cap.`
      );
    }
    writeTextIfChanged(join(tokensOutDir, `${id}.css`), slice.css);
    writeTextIfChanged(join(tokensOutDir, `${id}.json`), slice.json);
    keepTokenFiles.add(`${id}.css`);
    keepTokenFiles.add(`${id}.json`);
  }

  const tokensIndex = renderToneTokenSlicesIndex();
  const tokensIndexText = `${JSON.stringify(tokensIndex)}\n`;
  const tokensIndexBytes = Buffer.byteLength(tokensIndexText, "utf-8");
  if (tokensIndexBytes > TONE_TOKEN_SLICES_INDEX_MAX_BYTES) {
    throw new Error(
      `[build-tokens] tokens/index.json (${tokensIndexBytes} B) exceeds ${TONE_TOKEN_SLICES_INDEX_MAX_BYTES} B cap.`
    );
  }
  writeTextIfChanged(join(tokensOutDir, "index.json"), tokensIndexText);
  pruneStaleFiles(
    tokensOutDir,
    keepTokenFiles,
    (name) => name.endsWith(".css") || name.endsWith(".json")
  );

  const styleByteSizes = {} as Record<ToneStyleSliceId, number>;
  const keepStyleFiles = new Set<string>(["index.json"]);
  for (const spec of TONE_STYLE_SLICE_SPECS) {
    const sourcePath = join(stylesSourceDir, spec.sourceFile);
    const cssText = readFileSync(sourcePath, "utf-8");
    styleByteSizes[spec.id] = Buffer.byteLength(cssText, "utf-8");
    writeTextIfChanged(join(stylesOutDir, spec.file), cssText);
    keepStyleFiles.add(spec.file);
  }

  const stylesIndex = renderToneStyleSlicesIndex(styleByteSizes);
  writeTextIfChanged(join(stylesOutDir, "index.json"), `${JSON.stringify(stylesIndex)}\n`);
  pruneStaleFiles(
    stylesOutDir,
    keepStyleFiles,
    (name) => name.endsWith(".css") || name.endsWith(".json")
  );

  return { tokensIndex, stylesIndex };
}

export function buildSingleSourceTokens(rootDir: string): {
  changed: string[];
  checkedCanvases: number;
} {
  const validation = validateToneTokenSchema();
  const stylesDir = join(rootDir, "registry/systems/brands/tone/styles");
  const generatedFiles: Array<[string, string]> = [
    [join(stylesDir, "01-tokens.generated.css"), renderGeneratedTokensCss()],
    [
      join(rootDir, "packages/core/src/generated/theme-presets.generated.ts"),
      renderThemePresetsGeneratedTs(),
    ],
    [
      join(rootDir, "packages/core/src/generated/native-fallbacks.generated.ts"),
      renderNativeFallbacksGeneratedTs(),
    ],
  ];

  const changed: string[] = [];
  for (const [filePath, content] of generatedFiles) {
    if (writeTextIfChanged(filePath, content)) {
      changed.push(filePath);
    }
  }

  const assembledTokens = assembleLayeredTokensCss(stylesDir);
  const tokensCssPath = join(rootDir, "registry/systems/brands/tone/tokens.css");
  if (writeTextIfChanged(tokensCssPath, assembledTokens)) {
    changed.push(tokensCssPath);
  }

  return { changed, checkedCanvases: validation.checkedCanvases };
}

const isDirectBuildTokensCli =
  isDirectExecution(import.meta.url) &&
  basename(fileURLToPath(import.meta.url)).startsWith("build-tokens");

if (isDirectBuildTokensCli) {
  const rootDir = resolve(import.meta.dirname, "..");
  const result = buildSingleSourceTokens(rootDir);
  console.log(
    `[build-tokens] Validated ${result.checkedCanvases} canvas presets & synced ${result.changed.length} file(s).`
  );
}
