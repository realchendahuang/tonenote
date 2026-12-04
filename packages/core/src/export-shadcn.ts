import {
  appendCjkFallback,
  extractBrandTokens,
  formatFontImports,
  type CssExportOptions,
  type ExtractedBrandTokens,
  type ThemeExportMeta,
} from "./token-extractor.ts";
import type { SystemPack } from "./types.ts";

/**
 * Formats a shadcn/ui CSS variables preset (`:root`, `.dark`, and Tailwind v4 `@theme inline`)
 * from already-extracted or customized `ExtractedBrandTokens`.
 */
export function formatShadcnCssVariables(
  manifest: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const { light, dark, typography, radii } = tokens;

  const polarityTip =
    manifest.defaultMode === "dark"
      ? `\n * Tip: ${manifest.name.en} is dark-first — add class="dark" to <html> for its signature polarity.`
      : "";

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote shadcn/ui Theme Preset — ${manifest.name.en} (${manifest.slug})`,
    ` * Default polarity: ${manifest.defaultMode} · Supports: ${manifest.supportsModes.join(", ")}`,
    ` * Usage: Paste into your globals.css alongside shadcn/ui & Tailwind CSS v4.${polarityTip}`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(manifest.fontImportUrls, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    ":root {",
    "  color-scheme: light;",
    `  --background: ${light.background};`,
    `  --foreground: ${light.foreground};`,
    `  --card: ${light.card};`,
    `  --card-foreground: ${light.cardForeground};`,
    `  --popover: ${light.popover};`,
    `  --popover-foreground: ${light.popoverForeground};`,
    `  --primary: ${light.primary};`,
    `  --primary-foreground: ${light.primaryForeground};`,
    `  --secondary: ${light.secondary};`,
    `  --secondary-foreground: ${light.secondaryForeground};`,
    `  --muted: ${light.muted};`,
    `  --muted-foreground: ${light.mutedForeground};`,
    `  --accent: ${light.accent};`,
    `  --accent-foreground: ${light.accentForeground};`,
    `  --destructive: ${light.destructive};`,
    `  --destructive-foreground: ${light.destructiveForeground};`,
    `  --border: ${light.border};`,
    `  --input: ${light.input};`,
    `  --ring: ${light.ring};`,
    `  --radius: ${radii.base};`,
    "",
    "  /* Chart Accents */",
    `  --chart-1: ${light.charts[0]};`,
    `  --chart-2: ${light.charts[1]};`,
    `  --chart-3: ${light.charts[2]};`,
    `  --chart-4: ${light.charts[3]};`,
    `  --chart-5: ${light.charts[4]};`,
    "",
    "  /* Sidebar Tokens */",
    `  --sidebar: ${light.sidebar};`,
    `  --sidebar-foreground: ${light.sidebarForeground};`,
    `  --sidebar-primary: ${light.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${light.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${light.sidebarAccentForeground};`,
    `  --sidebar-border: ${light.sidebarBorder};`,
    `  --sidebar-ring: ${light.sidebarRing};`,
    "",
    "  /* Typography */",
    `  --font-sans: ${typography.sans};`,
    `  --font-display: ${typography.display};`
  );
  if (typography.serif) {
    lines.push(`  --font-serif: ${typography.serif};`);
  }
  lines.push(`  --font-mono: ${typography.mono};`, "}", "");

  lines.push(
    ".dark {",
    "  color-scheme: dark;",
    `  --background: ${dark.background};`,
    `  --foreground: ${dark.foreground};`,
    `  --card: ${dark.card};`,
    `  --card-foreground: ${dark.cardForeground};`,
    `  --popover: ${dark.popover};`,
    `  --popover-foreground: ${dark.popoverForeground};`,
    `  --primary: ${dark.primary};`,
    `  --primary-foreground: ${dark.primaryForeground};`,
    `  --secondary: ${dark.secondary};`,
    `  --secondary-foreground: ${dark.secondaryForeground};`,
    `  --muted: ${dark.muted};`,
    `  --muted-foreground: ${dark.mutedForeground};`,
    `  --accent: ${dark.accent};`,
    `  --accent-foreground: ${dark.accentForeground};`,
    `  --destructive: ${dark.destructive};`,
    `  --destructive-foreground: ${dark.destructiveForeground};`,
    `  --border: ${dark.border};`,
    `  --input: ${dark.input};`,
    `  --ring: ${dark.ring};`,
    "",
    "  /* Chart Accents */",
    `  --chart-1: ${dark.charts[0]};`,
    `  --chart-2: ${dark.charts[1]};`,
    `  --chart-3: ${dark.charts[2]};`,
    `  --chart-4: ${dark.charts[3]};`,
    `  --chart-5: ${dark.charts[4]};`,
    "",
    "  /* Sidebar Tokens */",
    `  --sidebar: ${dark.sidebar};`,
    `  --sidebar-foreground: ${dark.sidebarForeground};`,
    `  --sidebar-primary: ${dark.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${dark.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${dark.sidebarAccentForeground};`,
    `  --sidebar-border: ${dark.sidebarBorder};`,
    `  --sidebar-ring: ${dark.sidebarRing};`,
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
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --font-sans: var(--font-sans);",
    "  --font-display: var(--font-display);",
    ...(typography.serif ? ["  --font-serif: var(--font-serif);"] : []),
    "  --font-mono: var(--font-mono);",
    "  --radius-sm: max(0px, calc(var(--radius) - 4px));",
    "  --radius-md: max(0px, calc(var(--radius) - 2px));",
    "  --radius-lg: var(--radius);",
    "  --radius-xl: calc(var(--radius) + 4px);",
    "}",
    ""
  );

  return lines.join("\n");
}

/**
 * Generates a deterministic, zero-dependency shadcn/ui CSS variables preset
 * (`:root`, `.dark`, and Tailwind v4 `@theme inline` bridge) from any ToneNote `SystemPack`.
 */
export function buildShadcnCssVariables(
  pack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const tokens = extractBrandTokens(pack, options);
  return formatShadcnCssVariables(pack.manifest, tokens, options);
}

function appendDualThemeLightBlock(
  lines: string[],
  selectorHeader: string,
  tokens: ExtractedBrandTokens,
  includeCjk: boolean
): void {
  const { light, typography, radii } = tokens;
  const fallbackSerif = includeCjk
    ? appendCjkFallback('Georgia, "Times New Roman", serif', true)
    : 'Georgia, "Times New Roman", serif';
  const serifStack = typography.serif ?? fallbackSerif;

  lines.push(
    `${selectorHeader} {`,
    "  color-scheme: light;",
    `  --background: ${light.background};`,
    `  --foreground: ${light.foreground};`,
    `  --card: ${light.card};`,
    `  --card-foreground: ${light.cardForeground};`,
    `  --popover: ${light.popover};`,
    `  --popover-foreground: ${light.popoverForeground};`,
    `  --primary: ${light.primary};`,
    `  --primary-foreground: ${light.primaryForeground};`,
    `  --secondary: ${light.secondary};`,
    `  --secondary-foreground: ${light.secondaryForeground};`,
    `  --muted: ${light.muted};`,
    `  --muted-foreground: ${light.mutedForeground};`,
    `  --accent: ${light.accent};`,
    `  --accent-foreground: ${light.accentForeground};`,
    `  --destructive: ${light.destructive};`,
    `  --destructive-foreground: ${light.destructiveForeground};`,
    `  --border: ${light.border};`,
    `  --border-strong: ${light.borderStrong};`,
    `  --input: ${light.input};`,
    `  --ring: ${light.ring};`,
    `  --radius: ${radii.base};`,
    `  --radius-sm: ${radii.sm};`,
    `  --radius-md: ${radii.md};`,
    `  --radius-lg: ${radii.lg};`,
    `  --radius-xl: ${radii.xl};`,
    `  --radius-card: ${radii.card};`,
    `  --radius-control: ${radii.control};`,
    `  --radius-pill: ${radii.pill};`,
    `  --chart-1: ${light.charts[0]};`,
    `  --chart-2: ${light.charts[1]};`,
    `  --chart-3: ${light.charts[2]};`,
    `  --chart-4: ${light.charts[3]};`,
    `  --chart-5: ${light.charts[4]};`,
    `  --sidebar: ${light.sidebar};`,
    `  --sidebar-foreground: ${light.sidebarForeground};`,
    `  --sidebar-primary: ${light.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${light.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${light.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${light.sidebarAccentForeground};`,
    `  --sidebar-border: ${light.sidebarBorder};`,
    `  --sidebar-ring: ${light.sidebarRing};`,
    `  --font-sans: ${typography.sans};`,
    `  --font-display: ${typography.display};`,
    `  --font-serif: ${serifStack};`,
    `  --font-mono: ${typography.mono};`,
    `  --shadow-card: ${light.shadowCard ?? "none"};`,
    `  --shadow-elevated: ${light.shadowElevated ?? "none"};`,
    "}",
    ""
  );
}

function appendDualThemeDarkBlock(
  lines: string[],
  selectorHeader: string,
  tokens: ExtractedBrandTokens
): void {
  const { dark } = tokens;
  lines.push(
    `${selectorHeader} {`,
    "  color-scheme: dark;",
    `  --background: ${dark.background};`,
    `  --foreground: ${dark.foreground};`,
    `  --card: ${dark.card};`,
    `  --card-foreground: ${dark.cardForeground};`,
    `  --popover: ${dark.popover};`,
    `  --popover-foreground: ${dark.popoverForeground};`,
    `  --primary: ${dark.primary};`,
    `  --primary-foreground: ${dark.primaryForeground};`,
    `  --secondary: ${dark.secondary};`,
    `  --secondary-foreground: ${dark.secondaryForeground};`,
    `  --muted: ${dark.muted};`,
    `  --muted-foreground: ${dark.mutedForeground};`,
    `  --accent: ${dark.accent};`,
    `  --accent-foreground: ${dark.accentForeground};`,
    `  --destructive: ${dark.destructive};`,
    `  --destructive-foreground: ${dark.destructiveForeground};`,
    `  --border: ${dark.border};`,
    `  --border-strong: ${dark.borderStrong};`,
    `  --input: ${dark.input};`,
    `  --ring: ${dark.ring};`,
    `  --chart-1: ${dark.charts[0]};`,
    `  --chart-2: ${dark.charts[1]};`,
    `  --chart-3: ${dark.charts[2]};`,
    `  --chart-4: ${dark.charts[3]};`,
    `  --chart-5: ${dark.charts[4]};`,
    `  --sidebar: ${dark.sidebar};`,
    `  --sidebar-foreground: ${dark.sidebarForeground};`,
    `  --sidebar-primary: ${dark.sidebarPrimary};`,
    `  --sidebar-primary-foreground: ${dark.sidebarPrimaryForeground};`,
    `  --sidebar-accent: ${dark.sidebarAccent};`,
    `  --sidebar-accent-foreground: ${dark.sidebarAccentForeground};`,
    `  --sidebar-border: ${dark.sidebarBorder};`,
    `  --sidebar-ring: ${dark.sidebarRing};`,
    `  --shadow-card: ${dark.shadowCard ?? "none"};`,
    `  --shadow-elevated: ${dark.shadowElevated ?? "none"};`,
    "}",
    ""
  );
}

/**
 * Generates a deterministic, switchable dual-theme CSS bundle exposing
 * `[data-theme="<left>"]` and `[data-theme="<right>"]` (both Light + Dark polarities)
 * plus a shared Tailwind CSS v4 / shadcn/ui `@theme inline` bridge for multi-brand apps.
 */
export function buildDualThemeComparisonCss(
  leftPack: Pick<SystemPack, "manifest" | "tokensCss">,
  rightPack: Pick<SystemPack, "manifest" | "tokensCss">,
  options: CssExportOptions = {}
): string {
  const includeFontImports = options.includeFontImports ?? true;
  const includeCjk = Boolean(options.includeCjk);

  const leftTokens = extractBrandTokens(leftPack, options);
  const rightTokens = extractBrandTokens(rightPack, options);

  const leftSlug = leftPack.manifest.slug;
  const rightSlug =
    rightPack.manifest.slug === leftSlug
      ? `${rightPack.manifest.slug}-alt`
      : rightPack.manifest.slug;

  const combinedFonts = Array.from(
    new Set([
      ...(leftPack.manifest.fontImportUrls ?? []),
      ...(rightPack.manifest.fontImportUrls ?? []),
    ])
  );

  const lines: string[] = [];
  lines.push(
    `/* ==========================================================================`,
    ` * ToneNote Multi-Theme Comparison Bundle`,
    ` * Theme A: ${leftPack.manifest.name.en} ([data-theme="${leftSlug}"], ${leftPack.manifest.defaultMode}-first)`,
    ` * Theme B: ${rightPack.manifest.name.en} ([data-theme="${rightSlug}"], ${rightPack.manifest.defaultMode}-first)`,
    ` * Usage: Apply data-theme="${leftSlug}" or data-theme="${rightSlug}" to <html> or any subtree.`,
    ` *        Toggle dark polarity with class="dark" or data-mode="dark".`,
    ` * ========================================================================== */`,
    ""
  );

  const fontImports = formatFontImports(combinedFonts, includeFontImports);
  if (fontImports) {
    lines.push(fontImports.trimEnd(), "");
  }

  lines.push(
    `@custom-variant dark (&:where(.dark, .dark *, [data-mode="dark"], [data-mode="dark"] *));`,
    "",
    `/* Theme A: ${leftPack.manifest.name.en} (${leftSlug}) — Light (Default Fallback) */`
  );

  appendDualThemeLightBlock(lines, `:root,\n[data-theme="${leftSlug}"]`, leftTokens, includeCjk);

  lines.push(`/* Theme A: ${leftPack.manifest.name.en} (${leftSlug}) — Dark */`);
  appendDualThemeDarkBlock(
    lines,
    `:root.dark,\n.dark [data-theme="${leftSlug}"]:not([data-mode="light"]),\n[data-theme="${leftSlug}"].dark,\n[data-theme="${leftSlug}"][data-mode="dark"]`,
    leftTokens
  );

  lines.push(`/* Theme B: ${rightPack.manifest.name.en} (${rightSlug}) — Light */`);
  appendDualThemeLightBlock(lines, `[data-theme="${rightSlug}"]`, rightTokens, includeCjk);

  lines.push(`/* Theme B: ${rightPack.manifest.name.en} (${rightSlug}) — Dark */`);
  appendDualThemeDarkBlock(
    lines,
    `.dark [data-theme="${rightSlug}"]:not([data-mode="light"]),\n[data-theme="${rightSlug}"].dark,\n[data-theme="${rightSlug}"][data-mode="dark"]`,
    rightTokens
  );

  lines.push(
    "/* Shared Tailwind CSS v4 + shadcn/ui Semantic Mapping */",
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
    "  --color-sidebar: var(--sidebar);",
    "  --color-sidebar-foreground: var(--sidebar-foreground);",
    "  --color-sidebar-primary: var(--sidebar-primary);",
    "  --color-sidebar-primary-foreground: var(--sidebar-primary-foreground);",
    "  --color-sidebar-accent: var(--sidebar-accent);",
    "  --color-sidebar-accent-foreground: var(--sidebar-accent-foreground);",
    "  --color-sidebar-border: var(--sidebar-border);",
    "  --color-sidebar-ring: var(--sidebar-ring);",
    "  --color-brand-bg: var(--background);",
    "  --color-brand-surface: var(--card);",
    "  --color-brand-surface-elevated: var(--popover);",
    "  --color-brand-surface-muted: var(--muted);",
    "  --color-brand-ink: var(--foreground);",
    "  --color-brand-ink-muted: var(--muted-foreground);",
    "  --color-brand-primary: var(--primary);",
    "  --color-brand-primary-fg: var(--primary-foreground);",
    "  --color-brand-secondary: var(--secondary);",
    "  --color-brand-secondary-fg: var(--secondary-foreground);",
    "  --color-brand-accent: var(--accent);",
    "  --color-brand-accent-fg: var(--accent-foreground);",
    "  --color-brand-border: var(--border);",
    "  --color-brand-border-strong: var(--border-strong);",
    "  --color-brand-ring: var(--ring);",
    "  --color-brand-danger: var(--destructive);",
    "  --color-brand-danger-fg: var(--destructive-foreground);",
    "  --font-sans: var(--font-sans);",
    "  --font-display: var(--font-display);",
    "  --font-serif: var(--font-serif);",
    "  --font-mono: var(--font-mono);",
    "  --radius-sm: var(--radius-sm);",
    "  --radius-md: var(--radius-md);",
    "  --radius-lg: var(--radius-lg);",
    "  --radius-xl: var(--radius-xl);",
    "  --radius-card: var(--radius-card);",
    "  --radius-control: var(--radius-control);",
    "  --radius-pill: var(--radius-pill);",
    "  --shadow-card: var(--shadow-card);",
    "  --shadow-elevated: var(--shadow-elevated);",
    "}",
    ""
  );

  return lines.join("\n");
}
