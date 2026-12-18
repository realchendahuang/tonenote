import { extractCssVariablesByMode } from "./dtcg.ts";
import {
  extractBrandTokens,
  formatFontImports,
  resolveCssVarValue,
  type CssExportOptions,
  type ExtractedBrandTokens,
  type ThemeExportMeta,
} from "./token-extractor.ts";
import type { SystemPack } from "./types.ts";

export interface TailwindV4ThemeOptions extends CssExportOptions {
  /**
   * When `true`, omits static shadcn `--color-background`..`--color-sidebar-border`, `--font-*`,
   * and `--radius-{sm,md,lg,xl}` declarations from `@theme` / `.dark` because a trailing
   * `@theme inline` runtime bridge defines those exact utilities against live `--tone-*` vars.
   */
  omitInlineOverriddenAliases?: boolean;
  /**
   * Optional explicit light/dark `--tone-bg-elevated` hex overrides so `--color-brand-surface-elevated`
   * preserves true Layer-2 elevation (`#ffffff` light / `#222220` dark) instead of collapsing into
   * Layer-1 `popover` (`#1e1e1c` dark).
   */
  surfaceElevatedOverride?: {
    light?: string;
    dark?: string;
  };
}

const TONE_DARK_CUSTOM_VARIANT =
  '@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *, [data-tn-mode="dark"], [data-tn-mode="dark"] *, [data-tone-mode="dark"], [data-tone-mode="dark"] *));';

/**
 * Formats a Tailwind CSS v4 `@theme` stylesheet with dark-mode overrides from
 * already-extracted or customized `ExtractedBrandTokens`.
 */
export function formatTailwindV4ThemeCss(
  manifest: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  options: TailwindV4ThemeOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const omitInlineOverriddenAliases = options.omitInlineOverriddenAliases ?? false;
  const { light, dark, typography, radii, motion, swatches } = tokens;

  const polarityTip =
    manifest.defaultMode === "dark"
      ? `\n * Tip: ${manifest.name.en} is dark-first — add class="dark" or data-tone-mode="dark" to <html> for its signature polarity.`
      : "";

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote Tailwind CSS v4 Theme — ${manifest.name.en} (${manifest.slug})`,
    ` * Default polarity: ${manifest.defaultMode} · Supports: ${manifest.supportsModes.join(", ")}`,
    ` * Usage: Import after \`@import "tailwindcss";\` and \`@import "./styles/tone-tokens.css" layer(components);\`.${polarityTip}`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(manifest.fontImportUrls, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  const lightElevated = options.surfaceElevatedOverride?.light ?? light.popover;
  const darkElevated = options.surfaceElevatedOverride?.dark ?? dark.popover;

  lines.push(
    TONE_DARK_CUSTOM_VARIANT,
    "",
    "@theme {",
    "  /* Semantic Surface, Ink & Brand Colors (Light) */",
    `  --color-brand-bg: ${light.background};`,
    `  --color-brand-surface: ${light.card};`,
    `  --color-brand-surface-elevated: ${lightElevated};`,
    `  --color-brand-surface-muted: ${light.muted};`,
    `  --color-brand-ink: ${light.foreground};`,
    `  --color-brand-ink-muted: ${light.mutedForeground};`,
    `  --color-brand-primary: ${light.primary};`,
    `  --color-brand-primary-fg: ${light.primaryForeground};`,
    `  --color-brand-secondary: ${light.secondary};`,
    `  --color-brand-secondary-fg: ${light.secondaryForeground};`,
    `  --color-brand-accent: ${light.accent};`,
    `  --color-brand-accent-fg: ${light.accentForeground};`,
    `  --color-brand-border: ${light.border};`,
    `  --color-brand-border-strong: ${light.borderStrong};`,
    `  --color-brand-ring: ${light.ring};`,
    `  --color-brand-danger: ${light.destructive};`,
    `  --color-brand-danger-fg: ${light.destructiveForeground};`
  );

  if (light.success) {
    lines.push(`  --color-brand-success: ${light.success};`);
  }
  if (light.warning) {
    lines.push(`  --color-brand-warning: ${light.warning};`);
  }

  if (!omitInlineOverriddenAliases) {
    lines.push(
      "",
      "  /* Semantic shadcn-Compatible Color Aliases (Light) */",
      `  --color-background: ${light.background};`,
      `  --color-foreground: ${light.foreground};`,
      `  --color-card: ${light.card};`,
      `  --color-card-foreground: ${light.cardForeground};`,
      `  --color-popover: ${light.popover};`,
      `  --color-popover-foreground: ${light.popoverForeground};`,
      `  --color-primary: ${light.primary};`,
      `  --color-primary-foreground: ${light.primaryForeground};`,
      `  --color-secondary: ${light.secondary};`,
      `  --color-secondary-foreground: ${light.secondaryForeground};`,
      `  --color-muted: ${light.muted};`,
      `  --color-muted-foreground: ${light.mutedForeground};`,
      `  --color-accent: ${light.accent};`,
      `  --color-accent-foreground: ${light.accentForeground};`,
      `  --color-destructive: ${light.destructive};`,
      `  --color-destructive-foreground: ${light.destructiveForeground};`,
      `  --color-border: ${light.border};`,
      `  --color-input: ${light.input};`,
      `  --color-ring: ${light.ring};`,
      `  --color-sidebar: ${light.sidebar};`,
      `  --color-sidebar-foreground: ${light.sidebarForeground};`,
      `  --color-sidebar-border: ${light.sidebarBorder};`
    );
  }

  if (swatches.length > 0) {
    lines.push("", "  /* Curated Brand Swatches */");
    for (const sw of swatches) {
      lines.push(`  --color-swatch-${sw.key}: ${sw.hex};`);
    }
  }

  if (!omitInlineOverriddenAliases) {
    lines.push(
      "",
      "  /* Typography */",
      `  --font-display: ${typography.display};`,
      `  --font-sans: ${typography.sans};`
    );
    if (typography.serif) {
      lines.push(`  --font-serif: ${typography.serif};`);
    }
    lines.push(`  --font-mono: ${typography.mono};`);

    lines.push(
      "",
      "  /* Radii */",
      `  --radius-sm: ${radii.sm};`,
      `  --radius-md: ${radii.md};`,
      `  --radius-lg: ${radii.lg};`,
      `  --radius-xl: ${radii.xl};`,
      `  --radius-card: ${radii.card};`,
      `  --radius-control: ${radii.control};`,
      `  --radius-pill: ${radii.pill};`
    );
  } else {
    if (typography.serif) {
      lines.push("", "  /* Typography */", `  --font-serif: ${typography.serif};`);
    }
    lines.push(
      "",
      "  /* Semantic Component Radii */",
      `  --radius-card: ${radii.card};`,
      `  --radius-control: ${radii.control};`,
      `  --radius-pill: ${radii.pill};`
    );
  }

  if (light.shadowCard || light.shadowElevated) {
    lines.push("", "  /* Elevation & Shadows */");
    if (light.shadowCard) {
      lines.push(`  --shadow-card: ${light.shadowCard};`);
    }
    if (light.shadowElevated) {
      lines.push(`  --shadow-elevated: ${light.shadowElevated};`);
    }
  }

  if (motion.easeBrand || motion.durationBase) {
    lines.push("", "  /* Motion */");
    if (motion.easeBrand) {
      lines.push(`  --ease-brand: ${motion.easeBrand};`);
    }
    if (motion.durationBase) {
      lines.push(`  --default-transition-duration: ${motion.durationBase};`);
    }
  }

  lines.push("}", "");

  // Dark mode overrides (keep `.dark {` last in selector list for compatibility while covering all 4 dark hooks)
  lines.push(
    '[data-theme="dark"],',
    '[data-tn-mode="dark"],',
    '[data-tone-mode="dark"],',
    ".dark {",
    "  color-scheme: dark;",
    `  --color-brand-bg: ${dark.background};`,
    `  --color-brand-surface: ${dark.card};`,
    `  --color-brand-surface-elevated: ${darkElevated};`,
    `  --color-brand-surface-muted: ${dark.muted};`,
    `  --color-brand-ink: ${dark.foreground};`,
    `  --color-brand-ink-muted: ${dark.mutedForeground};`,
    `  --color-brand-primary: ${dark.primary};`,
    `  --color-brand-primary-fg: ${dark.primaryForeground};`,
    `  --color-brand-secondary: ${dark.secondary};`,
    `  --color-brand-secondary-fg: ${dark.secondaryForeground};`,
    `  --color-brand-accent: ${dark.accent};`,
    `  --color-brand-accent-fg: ${dark.accentForeground};`,
    `  --color-brand-border: ${dark.border};`,
    `  --color-brand-border-strong: ${dark.borderStrong};`,
    `  --color-brand-ring: ${dark.ring};`,
    `  --color-brand-danger: ${dark.destructive};`,
    `  --color-brand-danger-fg: ${dark.destructiveForeground};`
  );

  if (!omitInlineOverriddenAliases) {
    lines.push(
      `  --color-background: ${dark.background};`,
      `  --color-foreground: ${dark.foreground};`,
      `  --color-card: ${dark.card};`,
      `  --color-card-foreground: ${dark.cardForeground};`,
      `  --color-popover: ${dark.popover};`,
      `  --color-popover-foreground: ${dark.popoverForeground};`,
      `  --color-primary: ${dark.primary};`,
      `  --color-primary-foreground: ${dark.primaryForeground};`,
      `  --color-secondary: ${dark.secondary};`,
      `  --color-secondary-foreground: ${dark.secondaryForeground};`,
      `  --color-muted: ${dark.muted};`,
      `  --color-muted-foreground: ${dark.mutedForeground};`,
      `  --color-accent: ${dark.accent};`,
      `  --color-accent-foreground: ${dark.accentForeground};`,
      `  --color-destructive: ${dark.destructive};`,
      `  --color-destructive-foreground: ${dark.destructiveForeground};`,
      `  --color-border: ${dark.border};`,
      `  --color-input: ${dark.input};`,
      `  --color-ring: ${dark.ring};`,
      `  --color-sidebar: ${dark.sidebar};`,
      `  --color-sidebar-foreground: ${dark.sidebarForeground};`,
      `  --color-sidebar-border: ${dark.sidebarBorder};`
    );
  }

  if (dark.success && dark.success !== light.success) {
    lines.push(`  --color-brand-success: ${dark.success};`);
  }
  if (dark.warning && dark.warning !== light.warning) {
    lines.push(`  --color-brand-warning: ${dark.warning};`);
  }
  if (dark.shadowCard && dark.shadowCard !== light.shadowCard) {
    lines.push(`  --shadow-card: ${dark.shadowCard};`);
  }
  if (dark.shadowElevated && dark.shadowElevated !== light.shadowElevated) {
    lines.push(`  --shadow-elevated: ${dark.shadowElevated};`);
  }

  lines.push("}", "");

  return lines.join("\n");
}

const TONE_TAILWIND_INLINE_MAPPINGS: ReadonlyArray<readonly [twVar: string, toneVar: string]> = [
  ["--color-tone-bg", "--tone-bg"],
  ["--color-tone-canvas-base", "--tone-canvas-base"],
  ["--color-tone-stage", "--tone-bg-stage"],
  ["--color-tone-surface", "--tone-bg-surface"],
  ["--color-tone-card", "--tone-bg-card"],
  ["--color-tone-sidebar", "--tone-bg-sidebar"],
  ["--color-tone-recessed", "--tone-bg-recessed"],
  ["--color-tone-subtle", "--tone-bg-subtle"],
  ["--color-tone-muted", "--tone-bg-muted"],
  ["--color-tone-elevated", "--tone-bg-elevated"],
  ["--color-tone-popover", "--tone-bg-popover"],
  ["--color-tone-input", "--tone-bg-input"],
  ["--color-tone-hover", "--tone-bg-hover"],
  ["--color-tone-selected", "--tone-bg-selected"],
  ["--color-tone-switch-track", "--tone-switch-track"],
  ["--color-tone-control-accent", "--tone-control-accent"],
  ["--color-tone-rail", "--tone-rail"],
  ["--color-tone-rivet", "--tone-rivet"],
  ["--color-tone-optical-grid-line", "--tone-optical-grid-line"],
  ["--color-tone-ink", "--tone-ink"],
  ["--color-tone-ink-secondary", "--tone-ink-secondary"],
  ["--color-tone-ink-muted", "--tone-ink-muted"],
  ["--color-tone-ink-faint", "--tone-ink-faint"],
  ["--color-tone-ink-disabled", "--tone-ink-disabled"],
  ["--color-tone-bg-disabled", "--tone-bg-disabled"],
  ["--color-tone-primary", "--tone-primary"],
  ["--color-tone-primary-hover", "--tone-primary-hover"],
  ["--color-tone-primary-fg", "--tone-ink-on-primary"],
  ["--color-tone-secondary", "--tone-secondary"],
  ["--color-tone-secondary-hover", "--tone-secondary-hover"],
  ["--color-tone-secondary-fg", "--tone-ink-on-secondary"],
  ["--color-tone-accent", "--tone-accent"],
  ["--color-tone-accent-solid", "--tone-accent-solid"],
  ["--color-tone-accent-solid-hover", "--tone-accent-solid-hover"],
  ["--color-tone-accent-fg", "--tone-ink-on-accent"],
  ["--color-tone-accent-hover", "--tone-accent-hover"],
  ["--color-tone-accent-ink", "--tone-accent-ink"],
  ["--color-tone-accent-soft", "--tone-accent-soft"],
  ["--color-tone-accent-border", "--tone-accent-border"],
  ["--color-tone-border", "--tone-border"],
  ["--color-tone-border-subtle", "--tone-border-subtle"],
  ["--color-tone-border-control", "--tone-border-control"],
  ["--color-tone-border-control-soft", "--tone-border-control-soft"],
  ["--color-tone-border-strong", "--tone-border-strong"],
  ["--color-tone-border-hover", "--tone-border-hover"],
  ["--color-tone-grid-line", "--tone-grid-line"],
  ["--color-tone-ring", "--tone-ring"],
  ["--color-tone-success", "--tone-success"],
  ["--color-tone-success-solid", "--tone-success-solid"],
  ["--color-tone-success-ink", "--tone-success-ink"],
  ["--color-tone-success-soft", "--tone-success-soft"],
  ["--color-tone-success-border", "--tone-success-border"],
  ["--color-tone-success-fg", "--tone-ink-on-success"],
  ["--color-tone-warning", "--tone-warning"],
  ["--color-tone-warning-solid", "--tone-warning-solid"],
  ["--color-tone-warning-ink", "--tone-warning-ink"],
  ["--color-tone-warning-soft", "--tone-warning-soft"],
  ["--color-tone-warning-border", "--tone-warning-border"],
  ["--color-tone-warning-fg", "--tone-ink-on-warning"],
  ["--color-tone-danger", "--tone-danger"],
  ["--color-tone-danger-solid", "--tone-danger-solid"],
  ["--color-tone-danger-ink", "--tone-danger-ink"],
  ["--color-tone-danger-soft", "--tone-danger-soft"],
  ["--color-tone-danger-border", "--tone-danger-border"],
  ["--color-tone-danger-fg", "--tone-ink-on-danger"],
  ["--color-tone-info", "--tone-info"],
  ["--color-tone-info-solid", "--tone-info-solid"],
  ["--color-tone-info-ink", "--tone-info-ink"],
  ["--color-tone-info-soft", "--tone-info-soft"],
  ["--color-tone-info-border", "--tone-info-border"],
  ["--color-tone-info-fg", "--tone-ink-on-info"],
  ["--color-tone-ai", "--tone-ai"],
  ["--color-tone-ai-solid", "--tone-ai-solid"],
  ["--color-tone-ai-ink", "--tone-ai-ink"],
  ["--color-tone-ai-soft", "--tone-ai-soft"],
  ["--color-tone-ai-border", "--tone-ai-border"],
  ["--color-tone-ai-fg", "--tone-ink-on-ai"],
  ["--color-tone-chart-1", "--tone-chart-1"],
  ["--color-tone-chart-2", "--tone-chart-2"],
  ["--color-tone-chart-3", "--tone-chart-3"],
  ["--color-tone-chart-4", "--tone-chart-4"],
  ["--color-tone-chart-5", "--tone-chart-5"],
  ["--color-tone-chart-6", "--tone-chart-6"],
  ["--color-tone-chart-7", "--tone-chart-7"],
  ["--color-tone-chart-8", "--tone-chart-8"],
  ["--color-tone-glass-bg", "--tone-glass-bg"],
  ["--color-tone-glass-bg-clear", "--tone-glass-bg-clear"],
  ["--color-tone-glass-bg-elevated", "--tone-glass-bg-elevated"],
  ["--color-tone-glass-bar-bg", "--tone-glass-bar-bg"],
  ["--color-tone-glass-bar-border", "--tone-glass-bar-border"],
  ["--color-tone-glass-pill-bg", "--tone-glass-pill-bg"],
  ["--color-tone-glass-pill-border", "--tone-glass-pill-border"],
  ["--color-tone-glass-border", "--tone-glass-border"],
  ["--color-tone-glass-specular", "--tone-glass-specular"],
  ["--color-tone-glass-floating-bg", "--tone-glass-floating-bg"],
  ["--color-tone-glass-floating-border", "--tone-glass-floating-border"],
  ["--color-tone-glass-nested-bg", "--tone-glass-nested-bg"],
  ["--color-tone-glass-nested-border", "--tone-glass-nested-border"],
  ["--font-tone-sans", "--tone-font-sans"],
  ["--font-tone-display", "--tone-font-display"],
  ["--font-tone-mono", "--tone-font-mono"],
  ["--text-tone-display-sm", "--tone-text-display-sm"],
  ["--text-tone-display-md", "--tone-text-display-md"],
  ["--text-tone-display-lg", "--tone-text-display-lg"],
  ["--container-tone-editorial", "--tone-container-editorial"],
  ["--spacing-tone-0-5", "--tone-space-0-5"],
  ["--spacing-tone-1", "--tone-space-1"],
  ["--spacing-tone-1-5", "--tone-space-1-5"],
  ["--spacing-tone-2", "--tone-space-2"],
  ["--spacing-tone-3", "--tone-space-3"],
  ["--spacing-tone-4", "--tone-space-4"],
  ["--spacing-tone-5", "--tone-space-5"],
  ["--spacing-tone-6", "--tone-space-6"],
  ["--spacing-tone-8", "--tone-space-8"],
  ["--spacing-tone-10", "--tone-space-10"],
  ["--spacing-tone-12", "--tone-space-12"],
  ["--spacing-tone-16", "--tone-space-16"],
  ["--spacing-tone-gap-inline", "--tone-gap-inline"],
  ["--spacing-tone-gap-field", "--tone-gap-field"],
  ["--spacing-tone-gap-section", "--tone-gap-section"],
  ["--spacing-tone-page-px", "--tone-page-px"],
  ["--spacing-tone-section-py", "--tone-section-py"],
  ["--spacing-tone-section-py-lg", "--tone-section-py-lg"],
  ["--z-tone-base", "--tone-z-base"],
  ["--z-tone-sticky", "--tone-z-sticky"],
  ["--z-tone-header", "--tone-z-header"],
  ["--z-tone-dock", "--tone-z-dock"],
  ["--z-tone-modal", "--tone-z-modal"],
  ["--z-tone-popover", "--tone-z-popover"],
  ["--z-tone-toast", "--tone-z-toast"],
  ["--z-tone-tooltip", "--tone-z-tooltip"],
  ["--radius-tone-sm", "--tone-radius-sm"],
  ["--radius-tone-md", "--tone-radius-md"],
  ["--radius-tone-lg", "--tone-radius-lg"],
  ["--radius-tone-xl", "--tone-radius-xl"],
  ["--radius-tone-pill", "--tone-radius-pill"],
  ["--radius-tone-concentric", "--tone-radius-concentric"],
  ["--shadow-tone-xs", "--tone-shadow-xs"],
  ["--shadow-tone-sm", "--tone-shadow-sm"],
  ["--shadow-tone-md", "--tone-shadow-md"],
  ["--shadow-tone-lg", "--tone-shadow-lg"],
  ["--shadow-tone-soft", "--tone-shadow-soft"],
  ["--shadow-tone-card", "--tone-shadow-card"],
  ["--shadow-tone-popover", "--tone-shadow-popover"],
  ["--shadow-tone-focus", "--tone-shadow-focus"],
  ["--shadow-tone-bevel-primary", "--tone-bevel-primary"],
  ["--shadow-tone-bevel-solid", "--tone-bevel-solid"],
  ["--shadow-tone-bevel-pressed", "--tone-bevel-pressed"],
  ["--shadow-tone-glass-bar", "--tone-glass-bar-shadow"],
  ["--shadow-tone-glass-pill", "--tone-glass-pill-shadow"],
  ["--shadow-tone-glass-dialog", "--tone-glass-dialog-shadow"],
  ["--shadow-tone-glass-floating", "--tone-glass-floating-shadow"],
  ["--shadow-tone-glass-nested", "--tone-glass-nested-shadow"],
  ["--blur-tone-glass", "--tone-glass-blur"],
  ["--blur-tone-glass-clear", "--tone-glass-blur-clear"],
  ["--blur-tone-glass-bar", "--tone-glass-bar-blur"],
  ["--blur-tone-glass-pill", "--tone-glass-pill-blur"],
  ["--blur-tone-glass-floating", "--tone-glass-floating-blur"],
  ["--ease-tone-dialog-spring", "--tone-ease-dialog-spring"],
];

const TONE_SEMANTIC_SENTINELS = [
  "--tone-bg",
  "--tone-ink",
  "--tone-primary",
  "--tone-accent",
  "--tone-border",
  "--tone-radius-md",
] as const;

const TONE_TAILWIND_FONT_SCALE_BRIDGE: ReadonlyArray<readonly [twVar: string, expr: string]> = [
  ["--text-xs", "calc(0.75rem * var(--tone-font-scale, 1))"],
  ["--text-sm", "calc(0.875rem * var(--tone-font-scale, 1))"],
  ["--text-base", "calc(1rem * var(--tone-font-scale, 1))"],
  ["--text-lg", "calc(1.125rem * var(--tone-font-scale, 1))"],
  ["--text-xl", "calc(1.25rem * var(--tone-font-scale, 1))"],
  ["--text-2xl", "calc(1.5rem * var(--tone-font-scale, 1))"],
  ["--text-3xl", "calc(1.875rem * var(--tone-font-scale, 1))"],
  ["--text-4xl", "calc(2.25rem * var(--tone-font-scale, 1))"],
  ["--text-5xl", "calc(3rem * var(--tone-font-scale, 1))"],
];

const TONE_TAILWIND_GRAVITY_TYPOGRAPHY_RADII_SHADOWS: ReadonlyArray<
  readonly [twVar: string, toneVar: string]
> = [
  ["--font-sans", "--tone-font-sans"],
  ["--font-display", "--tone-font-display"],
  ["--font-mono", "--tone-font-mono"],
  ["--radius-sm", "--tone-radius-sm"],
  ["--radius-md", "--tone-radius-md"],
  ["--radius-lg", "--tone-radius-lg"],
  ["--radius-xl", "--tone-radius-xl"],
  ["--shadow-xs", "--tone-shadow-xs"],
  ["--shadow-sm", "--tone-shadow-sm"],
  ["--shadow-md", "--tone-shadow-md"],
  ["--shadow-lg", "--tone-shadow-lg"],
];

const TONE_TAILWIND_GRAVITY_SEMANTIC_COLORS: ReadonlyArray<
  readonly [twVar: string, toneVar: string, fallbackVar: string]
> = [
  ["--color-background", "--tone-bg", "--color-brand-bg"],
  ["--color-foreground", "--tone-ink", "--color-brand-ink"],
  ["--color-card", "--tone-bg-card", "--color-brand-surface"],
  ["--color-card-foreground", "--tone-ink", "--color-brand-ink"],
  ["--color-popover", "--tone-bg-popover", "--color-brand-surface-elevated"],
  ["--color-popover-foreground", "--tone-ink", "--color-brand-ink"],
  ["--color-primary", "--tone-primary", "--color-brand-primary"],
  ["--color-primary-foreground", "--tone-ink-on-primary", "--color-brand-primary-fg"],
  ["--color-secondary", "--tone-secondary", "--color-brand-secondary"],
  ["--color-secondary-foreground", "--tone-ink-on-secondary", "--color-brand-secondary-fg"],
  ["--color-muted", "--tone-bg-muted", "--color-brand-surface-muted"],
  ["--color-muted-foreground", "--tone-ink-muted", "--color-brand-ink-muted"],
  ["--color-accent", "--tone-secondary", "--color-brand-accent"],
  ["--color-accent-foreground", "--tone-ink", "--color-brand-accent-fg"],
  // `--color-brand-accent` in `@theme` is the soft neutral accent surface (`#f3f3f2` light / `#222220` dark),
  // so its foreground must pair with `--tone-ink` rather than inverting `--tone-ink-on-accent` (1.09:1).
  ["--color-brand-accent-foreground", "--tone-ink", "--color-brand-accent-fg"],
  ["--color-destructive", "--tone-danger-solid", "--color-brand-danger"],
  ["--color-destructive-foreground", "--tone-ink-on-danger", "--color-brand-danger-fg"],
  ["--color-border", "--tone-border", "--color-brand-border"],
  ["--color-input", "--tone-border-strong", "--color-brand-border-strong"],
  ["--color-ring", "--tone-ring", "--color-brand-ring"],
  ["--color-sidebar", "--tone-bg-sidebar", "--color-brand-surface-muted"],
  ["--color-sidebar-foreground", "--tone-ink", "--color-brand-ink"],
  ["--color-sidebar-border", "--tone-border", "--color-brand-border"],
];

export interface ToneTailwindInlineOptions {
  /**
   * Include default Tailwind gravity mappings (`--font-sans/mono/display`, `--radius-sm/md/lg/xl`,
   * `--shadow-xs/sm/md/lg`, and shadcn-compatible `--color-*` aliases) so standard Tailwind
   * utilities naturally pull into Tone UI's visual physics. Defaults to `true`.
   */
  includeGravityAliases?: boolean;
}

function normalizeInlineFallback(raw: string | undefined): string | null {
  if (!raw) return null;
  const compact = raw.replace(/\s+/g, " ").trim();
  if (!compact || compact.includes(";")) return null;
  return compact;
}

/**
 * Emits a Tailwind CSS v4 `@theme inline` runtime bridge block for packs exposing the complete
 * `--tone-*` semantic variable system, preserving runtime `.dark` and ergonomic switching.
 */
export function buildToneTailwindInlineBlock(
  tokensCss: string,
  options: ToneTailwindInlineOptions = {}
): string | null {
  const { light, dark } = extractCssVariablesByMode(tokensCss);
  const defined = new Set<string>([...light.keys(), ...dark.keys()]);
  if (!TONE_SEMANTIC_SENTINELS.every((v) => defined.has(v))) {
    return null;
  }

  const mappedLines = TONE_TAILWIND_INLINE_MAPPINGS.filter(([, toneVar]) =>
    defined.has(toneVar)
  ).map(([twVar, toneVar]) => `  ${twVar}: var(${toneVar});`);
  if (mappedLines.length === 0) return null;

  const includeGravityAliases = options.includeGravityAliases ?? true;
  const gravityLines: string[] = [];
  if (includeGravityAliases) {
    const physicsLines = TONE_TAILWIND_GRAVITY_TYPOGRAPHY_RADII_SHADOWS.filter(([, toneVar]) =>
      defined.has(toneVar)
    ).map(([twVar, toneVar]) => {
      const fallback = normalizeInlineFallback(light.get(toneVar));
      return fallback
        ? `  ${twVar}: var(${toneVar}, ${fallback});`
        : `  ${twVar}: var(${toneVar});`;
    });

    const fontScaleLines = defined.has("--tone-font-scale")
      ? TONE_TAILWIND_FONT_SCALE_BRIDGE.map(([twVar, expr]) => `  ${twVar}: ${expr};`)
      : [];

    const semanticColorLines = TONE_TAILWIND_GRAVITY_SEMANTIC_COLORS.filter(
      ([twVar, toneVar, fallbackVar]) => defined.has(toneVar) && twVar !== fallbackVar
    ).map(([twVar, toneVar, fallbackVar]) => `  ${twVar}: var(${toneVar}, var(${fallbackVar}));`);

    if (physicsLines.length > 0 || fontScaleLines.length > 0 || semanticColorLines.length > 0) {
      gravityLines.push(
        "",
        "  /* CSS Gravity Aliases: Standard Tailwind & shadcn Utilities -> Tone UI Physics */",
        ...physicsLines,
        ...fontScaleLines,
        ...semanticColorLines
      );
    }
  }

  return [
    "/* Runtime --tone-* Semantic Utilities Bridge (requires tokens.css loaded) */",
    "@theme inline {",
    ...mappedLines,
    ...gravityLines,
    "}",
    "",
  ].join("\n");
}

/**
 * Builds the standalone `tone-tailwind.css` bridge file used by the shadcn v3 Custom Registry
 * (`base.json`), wiring both `--tone-*` Tailwind utilities and shadcn semantic variables to `--tone-*`.
 */
export function buildToneTailwindBridgeCss(tokensCss: string): string {
  const { light, dark } = extractCssVariablesByMode(tokensCss);
  const defined = new Set<string>([...light.keys(), ...dark.keys()]);
  const hasDangerSolid = defined.has("--tone-danger-solid");
  const hasChart1 = defined.has("--tone-chart-1");
  const hasChart6 = defined.has("--tone-chart-6");
  const hasChart7 = defined.has("--tone-chart-7");
  const hasChart8 = defined.has("--tone-chart-8");
  const hasFontDisplay = defined.has("--tone-font-display");
  const hasInkOnAccent = defined.has("--tone-ink-on-accent");
  const hasShadowXs = defined.has("--tone-shadow-xs");
  const hasShadowSm = defined.has("--tone-shadow-sm");
  const hasShadowMd = defined.has("--tone-shadow-md");
  const hasShadowLg = defined.has("--tone-shadow-lg");
  const hasFontScale = defined.has("--tone-font-scale");
  const inlineBlock = buildToneTailwindInlineBlock(tokensCss, { includeGravityAliases: false });

  const lines: string[] = [
    "/* ==========================================================================",
    " * Tone UI — Pure CSS Refined Glass + Architectural Studio Tailwind CSS v4 `@theme inline` Bridge",
    ' * Usage: Import after `@import "tailwindcss";` and `@import "./styles/tone-tokens.css" layer(components);`',
    " * ========================================================================== */",
    "",
    TONE_DARK_CUSTOM_VARIANT,
    "",
    ":root,",
    '[data-theme="dark"],',
    '[data-tn-mode="dark"],',
    '[data-tone-mode="dark"],',
    ".dark {",
    "  --background: var(--tone-bg);",
    "  --foreground: var(--tone-ink);",
    "  --card: var(--tone-bg-card);",
    "  --card-foreground: var(--tone-ink);",
    "  --popover: var(--tone-bg-popover);",
    "  --popover-foreground: var(--tone-ink);",
    "  --primary: var(--tone-primary);",
    "  --primary-foreground: var(--tone-ink-on-primary);",
    "  --secondary: var(--tone-secondary);",
    "  --secondary-foreground: var(--tone-ink-on-secondary);",
    "  --muted: var(--tone-bg-muted);",
    "  --muted-foreground: var(--tone-ink-muted);",
    "  --accent: var(--tone-secondary);",
    "  --accent-foreground: var(--tone-ink);",
    "  --brand-accent: var(--tone-accent);",
    `  --brand-accent-foreground: ${hasInkOnAccent ? "var(--tone-ink-on-accent)" : "var(--tone-ink)"};`,
    `  --destructive: ${hasDangerSolid ? "var(--tone-danger-solid)" : "var(--tone-danger)"};`,
    "  --destructive-foreground: var(--tone-ink-on-danger);",
    "  --border: var(--tone-border);",
    "  --input: var(--tone-border-strong);",
    "  --ring: var(--tone-ring);",
    "  --radius: var(--tone-radius-md);",
    `  --chart-1: ${hasChart1 ? "var(--tone-chart-1)" : "var(--tone-primary)"};`,
    `  --chart-2: ${hasChart1 ? "var(--tone-chart-2)" : "var(--tone-ink-muted)"};`,
    `  --chart-3: ${hasChart1 ? "var(--tone-chart-3)" : "var(--tone-border-hover)"};`,
    `  --chart-4: ${hasChart1 ? "var(--tone-chart-4)" : "var(--tone-accent)"};`,
    `  --chart-5: ${hasChart1 ? "var(--tone-chart-5)" : "var(--tone-success)"};`,
    ...(hasChart6 ? ["  --chart-6: var(--tone-chart-6);"] : []),
    ...(hasChart7 ? ["  --chart-7: var(--tone-chart-7);"] : []),
    ...(hasChart8 ? ["  --chart-8: var(--tone-chart-8);"] : []),
    "  --sidebar: var(--tone-bg-sidebar);",
    "  --sidebar-foreground: var(--tone-ink);",
    "  --sidebar-primary: var(--tone-primary);",
    "  --sidebar-primary-foreground: var(--tone-ink-on-primary);",
    "  --sidebar-accent: var(--tone-secondary);",
    "  --sidebar-accent-foreground: var(--tone-ink);",
    "  --sidebar-border: var(--tone-border);",
    "  --sidebar-ring: var(--tone-ring);",
    "}",
    "",
    "@theme inline {",
    "  --color-background: var(--background);",
    "  --color-foreground: var(--foreground);",
    "  --color-card: var(--card);",
    "  --color-card-foreground: var(--card-foreground);",
    "  --color-popover: var(--popover);",
    "  --color-popover-foreground: var(--popover-foreground);",
    "  --color-primary: var(--primary);",
    "  --color-primary-foreground: var(--primary-foreground);",
    "  --color-secondary: var(--secondary);",
    "  --color-secondary-foreground: var(--secondary-foreground);",
    "  --color-muted: var(--muted);",
    "  --color-muted-foreground: var(--muted-foreground);",
    "  --color-accent: var(--accent);",
    "  --color-accent-foreground: var(--accent-foreground);",
    "  --color-brand-accent: var(--brand-accent);",
    "  --color-brand-accent-foreground: var(--brand-accent-foreground);",
    ...(!inlineBlock ? ["  --color-tone-accent: var(--tone-accent);"] : []),
    "  --color-destructive: var(--destructive);",
    "  --color-destructive-foreground: var(--destructive-foreground);",
    "  --color-border: var(--border);",
    "  --color-input: var(--input);",
    "  --color-ring: var(--ring);",
    "  --color-chart-1: var(--chart-1);",
    "  --color-chart-2: var(--chart-2);",
    "  --color-chart-3: var(--chart-3);",
    "  --color-chart-4: var(--chart-4);",
    "  --color-chart-5: var(--chart-5);",
    ...(hasChart6 ? ["  --color-chart-6: var(--chart-6);"] : []),
    ...(hasChart7 ? ["  --color-chart-7: var(--chart-7);"] : []),
    ...(hasChart8 ? ["  --color-chart-8: var(--chart-8);"] : []),
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --font-sans: var(--tone-font-sans);",
    `  --font-display: ${hasFontDisplay ? "var(--tone-font-display)" : "var(--tone-font-sans)"};`,
    "  --font-mono: var(--tone-font-mono);",
    "  --font-weight-light: var(--tone-weight-light);",
    "  --font-weight-normal: var(--tone-weight-regular);",
    "  --font-weight-medium: var(--tone-weight-medium);",
    "  --font-weight-semibold: var(--tone-weight-semibold);",
    "  --font-weight-bold: var(--tone-weight-bold);",
    ...(hasFontScale
      ? TONE_TAILWIND_FONT_SCALE_BRIDGE.map(([twVar, expr]) => `  ${twVar}: ${expr};`)
      : []),
    "  --radius-sm: var(--tone-radius-sm);",
    "  --radius-md: var(--tone-radius-md);",
    "  --radius-lg: var(--tone-radius-lg);",
    "  --radius-xl: var(--tone-radius-xl);",
    ...(hasShadowXs ? ["  --shadow-xs: var(--tone-shadow-xs);"] : []),
    ...(hasShadowSm ? ["  --shadow-sm: var(--tone-shadow-sm);"] : []),
    ...(hasShadowMd ? ["  --shadow-md: var(--tone-shadow-md);"] : []),
    ...(hasShadowLg ? ["  --shadow-lg: var(--tone-shadow-lg);"] : []),
    "}",
    "",
  ];

  if (inlineBlock) {
    lines.push(inlineBlock.trimEnd(), "");
  }

  return lines.join("\n");
}

/**
 * Generates a deterministic, zero-dependency Tailwind CSS v4 `@theme` stylesheet
 * with `.dark` overrides from any ToneNote `SystemPack`.
 */
export function buildTailwindV4ThemeCss(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const tokens = extractBrandTokens(pack, options);
  const toneInlineBlock = buildToneTailwindInlineBlock(pack.tokensCss);
  const { light: lightVars, dark: darkVars } = extractCssVariablesByMode(pack.tokensCss);
  const mergedDarkVars = new Map(lightVars);
  for (const [k, v] of darkVars) mergedDarkVars.set(k, v);
  const rawLightElevated = lightVars.get("--tone-bg-elevated");
  const rawDarkElevated = mergedDarkVars.get("--tone-bg-elevated");
  const resolvedLightElevated = rawLightElevated
    ? resolveCssVarValue(rawLightElevated, lightVars)
    : undefined;
  const resolvedDarkElevated = rawDarkElevated
    ? resolveCssVarValue(rawDarkElevated, mergedDarkVars)
    : undefined;
  const surfaceElevatedOverride = {
    light:
      resolvedLightElevated && !resolvedLightElevated.includes("var(")
        ? resolvedLightElevated
        : undefined,
    dark:
      resolvedDarkElevated && !resolvedDarkElevated.includes("var(")
        ? resolvedDarkElevated
        : undefined,
  };
  const baseCss = formatTailwindV4ThemeCss(pack.manifest, tokens, {
    ...options,
    omitInlineOverriddenAliases: Boolean(toneInlineBlock),
    surfaceElevatedOverride,
  });
  if (!toneInlineBlock) {
    return baseCss;
  }
  return `${baseCss}\n${toneInlineBlock}`;
}
