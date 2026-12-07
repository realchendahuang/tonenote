import { extractCssVariablesByMode } from "./dtcg.ts";
import {
  extractBrandTokens,
  formatFontImports,
  type CssExportOptions,
  type ExtractedBrandTokens,
  type ThemeExportMeta,
} from "./token-extractor.ts";
import type { SystemPack } from "./types.ts";

/**
 * Formats a Tailwind CSS v4 `@theme` stylesheet with `.dark` overrides from
 * already-extracted or customized `ExtractedBrandTokens`.
 */
export function formatTailwindV4ThemeCss(
  manifest: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const { light, dark, typography, radii, motion, swatches } = tokens;

  const polarityTip =
    manifest.defaultMode === "dark"
      ? `\n * Tip: ${manifest.name.en} is dark-first — add class="dark" to <html> for its signature polarity.`
      : "";

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote Tailwind CSS v4 Theme — ${manifest.name.en} (${manifest.slug})`,
    ` * Default polarity: ${manifest.defaultMode} · Supports: ${manifest.supportsModes.join(", ")}`,
    ` * Usage: Import after \`@import "tailwindcss";\` in your global stylesheet.${polarityTip}`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(manifest.fontImportUrls, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    `@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *));`,
    "",
    "@theme {",
    "  /* Semantic Surface, Ink & Brand Colors (Light) */",
    `  --color-brand-bg: ${light.background};`,
    `  --color-brand-surface: ${light.card};`,
    `  --color-brand-surface-elevated: ${light.popover};`,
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

  if (swatches.length > 0) {
    lines.push("", "  /* Curated Brand Swatches */");
    for (const sw of swatches) {
      lines.push(`  --color-swatch-${sw.key}: ${sw.hex};`);
    }
  }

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

  // Dark mode overrides
  lines.push(
    ".dark {",
    "  color-scheme: dark;",
    `  --color-brand-bg: ${dark.background};`,
    `  --color-brand-surface: ${dark.card};`,
    `  --color-brand-surface-elevated: ${dark.popover};`,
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
  ["--color-tone-accent-hover", "--tone-accent-hover"],
  ["--color-tone-accent-ink", "--tone-accent-ink"],
  ["--color-tone-accent-soft", "--tone-accent-soft"],
  ["--color-tone-accent-border", "--tone-accent-border"],
  ["--color-tone-border", "--tone-border"],
  ["--color-tone-border-subtle", "--tone-border-subtle"],
  ["--color-tone-border-strong", "--tone-border-strong"],
  ["--color-tone-border-hover", "--tone-border-hover"],
  ["--color-tone-grid-line", "--tone-grid-line"],
  ["--color-tone-ring", "--tone-ring"],
  ["--color-tone-success", "--tone-success"],
  ["--color-tone-success-soft", "--tone-success-soft"],
  ["--color-tone-warning", "--tone-warning"],
  ["--color-tone-warning-soft", "--tone-warning-soft"],
  ["--color-tone-danger", "--tone-danger"],
  ["--color-tone-danger-solid", "--tone-danger-solid"],
  ["--color-tone-danger-soft", "--tone-danger-soft"],
  ["--color-tone-danger-fg", "--tone-ink-on-danger"],
  ["--color-tone-info", "--tone-info"],
  ["--color-tone-info-soft", "--tone-info-soft"],
  ["--color-tone-ai", "--tone-ai"],
  ["--color-tone-ai-soft", "--tone-ai-soft"],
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
  ["--color-tone-glass-border", "--tone-glass-border"],
  ["--color-tone-glass-specular", "--tone-glass-specular"],
  ["--color-tone-glass-caustic", "--tone-glass-caustic"],
  ["--color-tone-glass-substrate-bg", "--tone-glass-substrate-bg"],
  ["--color-tone-glass-substrate-border", "--tone-glass-substrate-border"],
  ["--color-tone-glass-vessel-bg", "--tone-glass-vessel-bg"],
  ["--color-tone-glass-vessel-border", "--tone-glass-vessel-border"],
  ["--color-tone-glass-lens-bg", "--tone-glass-lens-bg"],
  ["--color-tone-glass-lens-border", "--tone-glass-lens-border"],
  ["--color-tone-glass-floating-bg", "--tone-glass-floating-bg"],
  ["--color-tone-glass-floating-border", "--tone-glass-floating-border"],
  ["--color-tone-glass-nested-bg", "--tone-glass-nested-bg"],
  ["--color-tone-glass-nested-recessed-bg", "--tone-glass-nested-recessed-bg"],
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
  ["--radius-tone-xs", "--tone-radius-xs"],
  ["--radius-tone-sm", "--tone-radius-sm"],
  ["--radius-tone-md", "--tone-radius-md"],
  ["--radius-tone-lg", "--tone-radius-lg"],
  ["--radius-tone-xl", "--tone-radius-xl"],
  ["--radius-tone-2xl", "--tone-radius-2xl"],
  ["--radius-tone-3xl", "--tone-radius-3xl"],
  ["--radius-tone-pill", "--tone-radius-pill"],
  ["--radius-tone-concentric", "--tone-radius-concentric"],
  ["--shadow-tone-xs", "--tone-shadow-xs"],
  ["--shadow-tone-sm", "--tone-shadow-sm"],
  ["--shadow-tone-md", "--tone-shadow-md"],
  ["--shadow-tone-lg", "--tone-shadow-lg"],
  ["--shadow-tone-soft", "--tone-shadow-soft"],
  ["--shadow-tone-focus", "--tone-shadow-focus"],
  ["--shadow-tone-bevel-primary", "--tone-bevel-primary"],
  ["--shadow-tone-bevel-pressed", "--tone-bevel-pressed"],
  ["--shadow-tone-glass", "--tone-glass-shadow"],
  ["--shadow-tone-glass-sm", "--tone-glass-shadow-sm"],
  ["--shadow-tone-glass-card", "--tone-glass-card-shadow"],
  ["--shadow-tone-glass-dialog", "--tone-glass-dialog-shadow"],
  ["--shadow-tone-glass-substrate", "--tone-glass-substrate-shadow"],
  ["--shadow-tone-glass-vessel", "--tone-glass-vessel-shadow"],
  ["--shadow-tone-glass-lens", "--tone-glass-lens-shadow"],
  ["--shadow-tone-glass-floating", "--tone-glass-floating-shadow"],
  ["--shadow-tone-glass-nested", "--tone-glass-nested-shadow"],
  ["--blur-tone-glass", "--tone-glass-blur"],
  ["--blur-tone-glass-clear", "--tone-glass-blur-clear"],
  ["--blur-tone-glass-substrate", "--tone-glass-substrate-blur"],
  ["--blur-tone-glass-vessel", "--tone-glass-vessel-blur"],
  ["--blur-tone-glass-lens", "--tone-glass-lens-blur"],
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

/**
 * Emits a Tailwind CSS v4 `@theme inline` runtime bridge block for packs exposing the complete
 * `--tone-*` semantic variable system, preserving runtime `.dark` and ergonomic switching.
 */
export function buildToneTailwindInlineBlock(tokensCss: string): string | null {
  const { light, dark } = extractCssVariablesByMode(tokensCss);
  const defined = new Set<string>([...light.keys(), ...dark.keys()]);
  if (!TONE_SEMANTIC_SENTINELS.every((v) => defined.has(v))) {
    return null;
  }

  const mappedLines = TONE_TAILWIND_INLINE_MAPPINGS.filter(([, toneVar]) =>
    defined.has(toneVar)
  ).map(([twVar, toneVar]) => `  ${twVar}: var(${toneVar});`);
  if (mappedLines.length === 0) return null;

  return [
    "/* Runtime --tone-* Semantic Utilities Bridge (requires tokens.css loaded) */",
    "@theme inline {",
    ...mappedLines,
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
  const hasBgHover = defined.has("--tone-bg-hover");
  const hasDangerSolid = defined.has("--tone-danger-solid");
  const hasChart1 = defined.has("--tone-chart-1");
  const hasChart6 = defined.has("--tone-chart-6");
  const hasChart7 = defined.has("--tone-chart-7");
  const hasChart8 = defined.has("--tone-chart-8");
  const hasFontDisplay = defined.has("--tone-font-display");
  const inlineBlock = buildToneTailwindInlineBlock(tokensCss);

  const lines: string[] = [
    "/* ==========================================================================",
    " * Tone UI — Physical WebGL2 Liquid Glass + Architectural Studio Tailwind CSS v4 `@theme inline` Bridge",
    ' * Usage: Import after `@import "tailwindcss";` and `@import "./tone-tokens.css";`',
    " * ========================================================================== */",
    "",
    `@custom-variant dark (&:where(.dark, .dark *, [data-theme="dark"], [data-theme="dark"] *, [data-tn-mode="dark"], [data-tn-mode="dark"] *));`,
    "",
    ":root,",
    ".dark,",
    '[data-theme="dark"],',
    '[data-tn-mode="dark"] {',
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
    `  --accent: ${hasBgHover ? "var(--tone-bg-hover)" : "var(--tone-secondary)"};`,
    "  --accent-foreground: var(--tone-ink);",
    "  --brand-accent: var(--tone-accent);",
    "  --brand-accent-foreground: var(--tone-ink-on-primary);",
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
    `  --sidebar-accent: ${hasBgHover ? "var(--tone-bg-hover)" : "var(--tone-secondary)"};`,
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
    "  --radius-sm: var(--tone-radius-sm);",
    "  --radius-md: var(--tone-radius-md);",
    "  --radius-lg: var(--tone-radius-lg);",
    "  --radius-xl: var(--tone-radius-xl);",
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
  const baseCss = formatTailwindV4ThemeCss(pack.manifest, tokens, options);
  const toneInlineBlock = buildToneTailwindInlineBlock(pack.tokensCss);
  if (!toneInlineBlock) {
    return baseCss;
  }
  return `${baseCss}\n${toneInlineBlock}`;
}
