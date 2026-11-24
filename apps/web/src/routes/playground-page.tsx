import { Link } from "@tanstack/react-router";
import {
  appendCjkRulesToCss,
  blendHexColors,
  computeWcagContrast,
  extractBrandTokens,
  formatShadcnCssVariables,
  formatTailwindV4ThemeCss,
  normalizeHexOrNull,
  pickReadableForeground,
  type ColorMode,
  type ExtractedBrandTokens,
  type GallerySystemEntry,
  type ModePalette,
  type RadiusTokens,
  type SystemKind,
  type SystemManifest,
  type ThemeExportMeta,
  type TypographyTokens,
  type WcagContrastAudit,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  AlertCircle,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  Layers,
  Link2,
  Moon,
  RotateCcw,
  Search,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
  Wand2,
  X,
} from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import { loadSystemPack } from "@/lib/pack-client";
import { useGallery } from "@/state/gallery-store";

type RadiusPresetId = "base" | "0" | "4" | "8" | "14" | "22";
type FontPresetId = "base" | "editorial" | "technical" | "mono";
type ExportFormatId = "tailwind-v4" | "shadcn" | "dtcg" | "tokens-css";
type OnAccentMode = "auto" | "#ffffff" | "#0a0a0a";
type SandboxTabId = "overview" | "releases" | "audit";

export interface PlaygroundPageProps {
  initialBase?: string;
  initialMode?: string;
  initialAccent?: string;
  initialBg?: string;
  initialSurface?: string;
  initialRadius?: string;
  initialFont?: string;
}

type SystemScopeFilter = "all" | SystemKind;

const BRAND_QUICK_PRESETS = [
  "claude",
  "linear",
  "apple",
  "material-3",
  "stripe",
  "vercel-geist",
  "ibm-carbon",
  "notion",
  "supabase",
] as const;

const THEME_QUICK_PRESETS = [
  "bauhaus",
  "kyoto-matcha-tea",
  "cyberpunk-2077",
  "neo-brutalism",
  "swiss-international",
  "catppuccin-pastel",
  "porcelain-celadon-glaze",
  "holographic-iridescent",
] as const;

const UNIVERSAL_ACCENT_SWATCHES = [
  { label: "Terracotta", hex: "#d97757" },
  { label: "Linear Indigo", hex: "#5e6ad2" },
  { label: "Cobalt", hex: "#0f62fe" },
  { label: "Emerald", hex: "#10b981" },
  { label: "Amber", hex: "#d97706" },
  { label: "Crimson", hex: "#dc2626" },
] as const;

const RADIUS_SCALE_ORDER: readonly Exclude<RadiusPresetId, "base">[] = ["0", "4", "8", "14", "22"];

const RADIUS_SCALE_MAP: Record<Exclude<RadiusPresetId, "base">, RadiusTokens> = {
  "0": {
    base: "0px",
    sm: "0px",
    md: "0px",
    lg: "0px",
    xl: "0px",
    card: "0px",
    control: "0px",
    pill: "2px",
  },
  "4": {
    base: "4px",
    sm: "2px",
    md: "4px",
    lg: "6px",
    xl: "8px",
    card: "6px",
    control: "4px",
    pill: "9999px",
  },
  "8": {
    base: "8px",
    sm: "4px",
    md: "8px",
    lg: "12px",
    xl: "16px",
    card: "12px",
    control: "8px",
    pill: "9999px",
  },
  "14": {
    base: "14px",
    sm: "8px",
    md: "14px",
    lg: "18px",
    xl: "24px",
    card: "18px",
    control: "12px",
    pill: "9999px",
  },
  "22": {
    base: "22px",
    sm: "12px",
    md: "18px",
    lg: "22px",
    xl: "28px",
    card: "24px",
    control: "9999px",
    pill: "9999px",
  },
};

const FONT_PRESET_ORDER: readonly FontPresetId[] = ["base", "editorial", "technical", "mono"];

const CJK_SANS_SUFFIX = '"PingFang SC", "Hiragino Sans GB", "Noto Sans SC", "Microsoft YaHei"';
const CJK_SERIF_SUFFIX = '"Noto Serif SC", "PingFang SC", "Hiragino Sans GB", "Microsoft YaHei"';

const GOOGLE_FONT_PRESET_URLS: Record<Exclude<FontPresetId, "base">, string[]> = {
  editorial: [
    "https://fonts.googleapis.com/css2?family=Newsreader:ital,opsz,wght@0,6..72,400;0,6..72,500;0,6..72,600&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap",
  ],
  technical: [
    "https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap",
  ],
  mono: ["https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@400;500;600&display=swap"],
};

function buildFontPresetTypography(
  preset: Exclude<FontPresetId, "base">,
  includeCjk: boolean
): TypographyTokens {
  const cjkSans = includeCjk ? `, ${CJK_SANS_SUFFIX}` : "";
  const cjkSerif = includeCjk ? `, ${CJK_SERIF_SUFFIX}` : "";
  if (preset === "editorial") {
    return {
      display: `"Newsreader", Georgia${cjkSerif}, serif`,
      sans: `"Inter", -apple-system, BlinkMacSystemFont${cjkSans}, sans-serif`,
      serif: `"Newsreader", Georgia${cjkSerif}, serif`,
      mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    };
  }
  if (preset === "technical") {
    return {
      display: `"Inter", -apple-system, BlinkMacSystemFont${cjkSans}, sans-serif`,
      sans: `"Inter", -apple-system, BlinkMacSystemFont${cjkSans}, sans-serif`,
      mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
    };
  }
  return {
    display: `"JetBrains Mono", ui-monospace, SFMono-Regular${cjkSans}, monospace`,
    sans: `"JetBrains Mono", ui-monospace, SFMono-Regular${cjkSans}, monospace`,
    mono: '"JetBrains Mono", ui-monospace, SFMono-Regular, monospace',
  };
}

function resolveSystemSlug(candidate: string | undefined): string {
  if (candidate && tonenoteGalleryIndex.systems.some((s) => s.slug === candidate)) {
    return candidate;
  }
  return "claude";
}

function findSystemEntry(slug: string): GallerySystemEntry {
  return (
    tonenoteGalleryIndex.systems.find((s) => s.slug === slug) ?? tonenoteGalleryIndex.systems[0]
  );
}

function resolveModeParam(candidate: string | undefined, fallback: ColorMode): ColorMode {
  if (candidate === "light" || candidate === "dark") return candidate;
  return fallback;
}

function parseHexParam(candidate: string | undefined): string | null {
  if (!candidate) return null;
  const trimmed = candidate.trim();
  const prefixed = trimmed.startsWith("#") ? trimmed : `#${trimmed}`;
  if (!/^#(?:[0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/.test(prefixed)) return null;
  return normalizeHexOrNull(prefixed);
}

function parseRadiusParam(candidate: string | undefined): RadiusPresetId {
  if (!candidate) return "base";
  const cleaned = candidate.trim().toLowerCase().replace(/px$/, "");
  if (
    cleaned === "0" ||
    cleaned === "4" ||
    cleaned === "8" ||
    cleaned === "14" ||
    cleaned === "22"
  ) {
    return cleaned;
  }
  return "base";
}

function parseFontParam(candidate: string | undefined): FontPresetId {
  if (
    candidate === "base" ||
    candidate === "editorial" ||
    candidate === "technical" ||
    candidate === "mono"
  ) {
    return candidate;
  }
  return "base";
}

function buildFallbackTokensFromIndex(entry: GallerySystemEntry): ExtractedBrandTokens {
  const accentHex = normalizeHexOrNull(entry.swatches[0]?.hex ?? "#2563eb") ?? "#2563eb";
  const accentFg = pickReadableForeground(accentHex);

  const makePalette = (mode: ColorMode): ModePalette => {
    const isDark = mode === "dark";
    const bg = isDark ? "#0d0e11" : "#faf9f7";
    const card = isDark ? "#16181d" : "#ffffff";
    const fg = isDark ? "#f4f4f5" : "#141413";
    const muted = isDark ? "#1e2027" : "#f1f0ec";
    const mutedFg = isDark ? "#a1a1aa" : "#5e5c57";
    const border = isDark ? "rgba(244, 244, 245, 0.14)" : "rgba(20, 20, 19, 0.12)";
    const borderStrong = isDark ? "rgba(244, 244, 245, 0.24)" : "rgba(20, 20, 19, 0.22)";
    return {
      background: bg,
      foreground: fg,
      card,
      cardForeground: fg,
      popover: card,
      popoverForeground: fg,
      primary: accentHex,
      primaryForeground: accentFg,
      secondary: muted,
      secondaryForeground: fg,
      muted,
      mutedForeground: mutedFg,
      accent: muted,
      accentForeground: fg,
      destructive: isDark ? "#ef4444" : "#dc2626",
      destructiveForeground: "#ffffff",
      border,
      borderStrong,
      input: borderStrong,
      ring: accentHex,
      sidebar: card,
      sidebarForeground: fg,
      sidebarPrimary: accentHex,
      sidebarPrimaryForeground: accentFg,
      sidebarAccent: muted,
      sidebarAccentForeground: fg,
      sidebarBorder: border,
      sidebarRing: accentHex,
      charts: [accentHex, "#10b981", "#f59e0b", "#6366f1", "#ec4899"],
      success: isDark ? "#34d399" : "#047857",
      warning: isDark ? "#fbbf24" : "#b45309",
      shadowCard: isDark
        ? "0 1px 2px rgba(0, 0, 0, 0.32)"
        : "0 1px 2px rgba(17, 17, 16, 0.06), 0 4px 12px rgba(17, 17, 16, 0.03)",
    };
  };

  return {
    light: makePalette("light"),
    dark: makePalette("dark"),
    typography: {
      display: '"Inter", system-ui, sans-serif',
      sans: '"Inter", system-ui, sans-serif',
      mono: '"JetBrains Mono", ui-monospace, monospace',
    },
    radii: RADIUS_SCALE_MAP["8"],
    motion: {},
    swatches: entry.swatches.map((s) => ({
      key: s.label
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, ""),
      hex: normalizeHexOrNull(s.hex) ?? s.hex,
    })),
  };
}

function round4(n: number): number {
  return Math.round(n * 10000) / 10000;
}

function hexToDtcgColorValue(raw: string):
  | {
      colorSpace: "srgb";
      components: [number, number, number];
      hex: string;
    }
  | string {
  const hex = normalizeHexOrNull(raw);
  if (!hex) return raw;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  return {
    colorSpace: "srgb",
    components: [round4(r / 255), round4(g / 255), round4(b / 255)],
    hex,
  };
}

function parsePxDimension(raw: string): { value: number; unit: "px" | "rem" } {
  const m = raw.trim().match(/^([\d.]+)(px|rem)$/);
  if (m) {
    return { value: parseFloat(m[1]), unit: m[2] as "px" | "rem" };
  }
  return { value: 0, unit: "px" };
}

function splitFontFamilyList(stack: string): string[] {
  return stack
    .split(",")
    .map((part) => part.trim().replace(/^["']|["']$/g, ""))
    .filter(Boolean);
}

function buildCustomDtcgJson(
  meta: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  activeMode: ColorMode,
  radiusPreset: RadiusPresetId,
  fontPreset: FontPresetId
): string {
  const colorEntries: Array<[string, keyof ModePalette, string]> = [
    ["canvas", "background", "Primary page canvas background"],
    ["surface", "card", "Elevated card and panel surface"],
    ["surface-muted", "muted", "Recessed or subtle secondary surface"],
    ["ink", "foreground", "Primary body and heading ink"],
    ["ink-muted", "mutedForeground", "Secondary captions and metadata ink"],
    ["primary", "primary", "Brand primary and CTA accent fill"],
    ["on-primary", "primaryForeground", "Readable ink on top of primary accent"],
    ["secondary", "secondary", "Secondary action surface"],
    ["on-secondary", "secondaryForeground", "Readable ink on secondary surface"],
    ["destructive", "destructive", "Destructive and error accent"],
    ["on-destructive", "destructiveForeground", "Readable ink on destructive fill"],
    ["border", "border", "Hairline structural border"],
    ["ring", "ring", "Interactive focus ring color"],
  ];

  const color: Record<string, unknown> = {};
  for (const [tokenName, key, desc] of colorEntries) {
    const lightVal = String(tokens.light[key]);
    const darkVal = String(tokens.dark[key]);
    const activeVal = activeMode === "dark" ? darkVal : lightVal;
    color[tokenName] = {
      $type: "color",
      $value: hexToDtcgColorValue(activeVal),
      $description: desc,
      $extensions: {
        "com.tonenote": {
          mode: {
            light: hexToDtcgColorValue(lightVal),
            dark: hexToDtcgColorValue(darkVal),
          },
        },
      },
    };
  }

  const dimension: Record<string, unknown> = {
    "radius-sm": { $type: "dimension", $value: parsePxDimension(tokens.radii.sm) },
    "radius-md": { $type: "dimension", $value: parsePxDimension(tokens.radii.md) },
    "radius-lg": { $type: "dimension", $value: parsePxDimension(tokens.radii.lg) },
    "radius-xl": { $type: "dimension", $value: parsePxDimension(tokens.radii.xl) },
    "radius-card": { $type: "dimension", $value: parsePxDimension(tokens.radii.card) },
    "radius-control": { $type: "dimension", $value: parsePxDimension(tokens.radii.control) },
    "radius-pill": { $type: "dimension", $value: parsePxDimension(tokens.radii.pill) },
  };

  const fontFamily: Record<string, unknown> = {
    display: { $type: "fontFamily", $value: splitFontFamilyList(tokens.typography.display) },
    sans: { $type: "fontFamily", $value: splitFontFamilyList(tokens.typography.sans) },
    ...(tokens.typography.serif
      ? { serif: { $type: "fontFamily", $value: splitFontFamilyList(tokens.typography.serif) } }
      : {}),
    mono: { $type: "fontFamily", $value: splitFontFamilyList(tokens.typography.mono) },
  };

  const doc = {
    $schema: "https://www.designtokens.org/tr/2025.10/format/",
    $description: `ToneNote Playground custom tokens derived from ${meta.name.en} (${meta.slug}).`,
    $extensions: {
      "com.tonenote": {
        format: "w3c-dtcg-2025.10",
        baseSlug: meta.slug,
        activeMode,
        radiusPreset,
        fontPreset,
        fontImportUrls: meta.fontImportUrls,
      },
    },
    color,
    dimension,
    fontFamily,
  };

  return `${JSON.stringify(doc, null, 2)}\n`;
}

function buildCustomTokensCss(
  meta: ThemeExportMeta,
  tokens: ExtractedBrandTokens,
  includeCjk: boolean
): string {
  const { light, dark, typography, radii } = tokens;
  const fontImports = meta.fontImportUrls
    .filter(Boolean)
    .map((url) => `@import url("${url}");`)
    .join("\n");

  const lines: string[] = [
    "/* ==========================================================================",
    ` * ToneNote Custom Design Tokens — Base: ${meta.name.en} (${meta.slug})`,
    ` * Active default polarity: ${meta.defaultMode}`,
    " * ========================================================================== */",
    "",
  ];

  if (fontImports) {
    lines.push(fontImports, "");
  }

  lines.push(
    ":root {",
    "  color-scheme: light;",
    `  --tn-bg: ${light.background};`,
    `  --tn-surface: ${light.card};`,
    `  --tn-surface-elevated: ${light.popover};`,
    `  --tn-surface-muted: ${light.muted};`,
    `  --tn-ink: ${light.foreground};`,
    `  --tn-ink-muted: ${light.mutedForeground};`,
    `  --tn-primary: ${light.primary};`,
    `  --tn-primary-fg: ${light.primaryForeground};`,
    `  --tn-secondary: ${light.secondary};`,
    `  --tn-secondary-fg: ${light.secondaryForeground};`,
    `  --tn-danger: ${light.destructive};`,
    `  --tn-danger-fg: ${light.destructiveForeground};`,
    `  --tn-border: ${light.border};`,
    `  --tn-border-strong: ${light.borderStrong};`,
    `  --tn-ring: ${light.ring};`,
    `  --tn-radius-sm: ${radii.sm};`,
    `  --tn-radius-md: ${radii.md};`,
    `  --tn-radius-lg: ${radii.lg};`,
    `  --tn-radius-xl: ${radii.xl};`,
    `  --tn-radius-card: ${radii.card};`,
    `  --tn-radius-control: ${radii.control};`,
    `  --tn-radius-pill: ${radii.pill};`,
    `  --tn-font-display: ${typography.display};`,
    `  --tn-font-sans: ${typography.sans};`,
    ...(typography.serif ? [`  --tn-font-serif: ${typography.serif};`] : []),
    `  --tn-font-mono: ${typography.mono};`,
    ...(light.shadowCard ? [`  --tn-shadow-card: ${light.shadowCard};`] : []),
    "}",
    "",
    ".dark {",
    "  color-scheme: dark;",
    `  --tn-bg: ${dark.background};`,
    `  --tn-surface: ${dark.card};`,
    `  --tn-surface-elevated: ${dark.popover};`,
    `  --tn-surface-muted: ${dark.muted};`,
    `  --tn-ink: ${dark.foreground};`,
    `  --tn-ink-muted: ${dark.mutedForeground};`,
    `  --tn-primary: ${dark.primary};`,
    `  --tn-primary-fg: ${dark.primaryForeground};`,
    `  --tn-secondary: ${dark.secondary};`,
    `  --tn-secondary-fg: ${dark.secondaryForeground};`,
    `  --tn-danger: ${dark.destructive};`,
    `  --tn-danger-fg: ${dark.destructiveForeground};`,
    `  --tn-border: ${dark.border};`,
    `  --tn-border-strong: ${dark.borderStrong};`,
    `  --tn-ring: ${dark.ring};`,
    ...(dark.shadowCard ? [`  --tn-shadow-card: ${dark.shadowCard};`] : []),
    "}",
    ""
  );

  return appendCjkRulesToCss(lines.join("\n"), includeCjk);
}

function resolveReadablePillPair(
  rawBg: string | undefined,
  fallbackBg: string
): { bg: string; fg: string } {
  const bg = normalizeHexOrNull(rawBg ?? "") ?? fallbackBg;
  const preferredFg = pickReadableForeground(bg, "#ffffff", "#09090b");
  if (computeWcagContrast(preferredFg, bg).ratio >= 4.5) {
    return { bg, fg: preferredFg };
  }
  return { bg, fg: pickReadableForeground(bg, "#ffffff", "#000000") };
}

function downloadTextFile(filename: string, content: string, mimeType: string) {
  if (typeof window === "undefined" || !content) return;
  const blob = new Blob([content], { type: mimeType });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  URL.revokeObjectURL(url);
}

function ColorHexInput({
  id,
  label,
  value,
  onChange,
  compact = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (nextHex: string) => void;
  compact?: boolean;
}) {
  const normalizedHex = normalizeHexOrNull(value) ?? "#111111";
  const [draft, setDraft] = React.useState(normalizedHex);
  const [focused, setFocused] = React.useState(false);

  React.useEffect(() => {
    if (!focused) {
      setDraft(normalizedHex);
    }
  }, [normalizedHex, focused]);

  const handleTextChange = (raw: string) => {
    setDraft(raw);
    const parsed = parseHexParam(raw);
    if (parsed) {
      onChange(parsed);
    }
  };

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block truncate font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase"
      >
        {label}
      </label>
      <div
        className={[
          "flex min-w-0 items-center gap-2 rounded-[10px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-2",
          compact ? "h-9" : "h-9.5",
        ].join(" ")}
      >
        <input
          type="color"
          aria-label={`${label} picker`}
          value={normalizedHex}
          onChange={(e) => onChange(e.target.value.toLowerCase())}
          className="h-6 w-6 shrink-0 cursor-pointer rounded-[6px] border border-black/15 bg-transparent p-0"
        />
        <input
          id={id}
          type="text"
          spellCheck={false}
          value={draft}
          onFocus={() => setFocused(true)}
          onBlur={() => {
            setFocused(false);
            const parsed = parseHexParam(draft);
            if (parsed) {
              onChange(parsed);
              setDraft(parsed);
            } else {
              setDraft(normalizedHex);
            }
          }}
          onChange={(e) => handleTextChange(e.target.value)}
          className="min-w-0 flex-1 bg-transparent font-mono text-xs text-[var(--gallery-ink)] focus:outline-none"
        />
      </div>
    </div>
  );
}

function ContrastBadge({ audit }: { audit: WcagContrastAudit }) {
  const styleClass =
    audit.grade === "AAA"
      ? "border-emerald-600/25 bg-emerald-500/12 text-emerald-700"
      : audit.grade === "AA"
        ? "border-teal-600/25 bg-teal-500/12 text-teal-700"
        : "border-rose-600/25 bg-rose-500/12 text-rose-700";

  return (
    <span
      title={
        audit.grade === "FAIL" && audit.passesAALarge
          ? `Ratio ${audit.formatted} — passes AA Large (3:1+) only`
          : `WCAG 2.1 contrast ratio ${audit.formatted}`
      }
      className={[
        "inline-flex shrink-0 items-center rounded-full border px-2 py-0.5 font-mono text-[10px] font-semibold tracking-wide",
        styleClass,
      ].join(" ")}
    >
      {audit.grade}
    </span>
  );
}

export function PlaygroundPage({
  initialBase,
  initialMode,
  initialAccent,
  initialBg,
  initialSurface,
  initialRadius,
  initialFont,
}: PlaygroundPageProps) {
  const { locale, cjkEnabled, setCjkEnabled } = useGallery();
  const copy = getGalleryCopy(locale);

  const initialBrand = React.useMemo(
    () => findSystemEntry(resolveSystemSlug(initialBase)),
    [initialBase]
  );

  const [baseSlug, setBaseSlug] = React.useState<string>(() => resolveSystemSlug(initialBase));
  const [mode, setMode] = React.useState<ColorMode>(() =>
    resolveModeParam(initialMode, initialBrand.defaultMode)
  );
  const [accentOverride, setAccentOverride] = React.useState<string | null>(() =>
    parseHexParam(initialAccent)
  );
  const [onAccentMode, setOnAccentMode] = React.useState<OnAccentMode>("auto");
  const [bgOverrides, setBgOverrides] = React.useState<Partial<Record<ColorMode, string>>>(() => {
    const parsed = parseHexParam(initialBg);
    return parsed ? { [resolveModeParam(initialMode, initialBrand.defaultMode)]: parsed } : {};
  });
  const [surfaceOverrides, setSurfaceOverrides] = React.useState<
    Partial<Record<ColorMode, string>>
  >(() => {
    const parsed = parseHexParam(initialSurface);
    return parsed ? { [resolveModeParam(initialMode, initialBrand.defaultMode)]: parsed } : {};
  });
  const [inkOverrides, setInkOverrides] = React.useState<Partial<Record<ColorMode, string>>>({});
  const [mutedInkOverrides, setMutedInkOverrides] = React.useState<
    Partial<Record<ColorMode, string>>
  >({});
  const [radiusPreset, setRadiusPreset] = React.useState<RadiusPresetId>(() =>
    parseRadiusParam(initialRadius)
  );
  const [fontPreset, setFontPreset] = React.useState<FontPresetId>(() =>
    parseFontParam(initialFont)
  );

  const [systemScope, setSystemScope] = React.useState<SystemScopeFilter>("all");
  const [systemQuery, setSystemQuery] = React.useState("");
  const [exportFormat, setExportFormat] = React.useState<ExportFormatId>("tailwind-v4");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  // Interactive Sandbox local state
  const [sandboxTab, setSandboxTab] = React.useState<SandboxTabId>("overview");
  const [showSandboxAlert, setShowSandboxAlert] = React.useState(true);
  const [sandboxInputValue, setSandboxInputValue] = React.useState("tonenote-design-tokens");
  const [sandboxAutoSync, setSandboxAutoSync] = React.useState(true);
  const [sandboxToast, setSandboxToast] = React.useState<string | null>(null);

  // Fetched pack data
  const [loadedPack, setLoadedPack] = React.useState<{
    slug: string;
    manifest: SystemManifest;
    tokensCss: string;
  } | null>(null);
  const [loadingPack, setLoadingPack] = React.useState(false);

  const activeBrandEntry = React.useMemo(() => findSystemEntry(baseSlug), [baseSlug]);

  React.useEffect(() => {
    document.title =
      locale === "zh"
        ? `${activeBrandEntry.name.zh} · ${copy.playground.title} ｜ ToneNote`
        : `${activeBrandEntry.name.en} · ${copy.playground.title} — ToneNote`;
  }, [activeBrandEntry.name, copy.playground.title, locale]);

  // Fetch base system manifest & tokens.css on demand
  React.useEffect(() => {
    let active = true;
    setLoadingPack(true);
    loadSystemPack(baseSlug)
      .then(({ manifest, tokensCss }) => {
        if (!active) return;
        setLoadedPack({ slug: baseSlug, manifest, tokensCss });
        setLoadingPack(false);
      })
      .catch(() => {
        if (active) {
          setLoadingPack(false);
        }
      });
    return () => {
      active = false;
    };
  }, [baseSlug]);

  const activeFontImportUrls = React.useMemo(
    () => (loadedPack && loadedPack.slug === baseSlug ? loadedPack.manifest.fontImportUrls : []),
    [baseSlug, loadedPack]
  );

  // Dynamically inject the active base pack's web fonts so the live preview reflects authentic type
  React.useEffect(() => {
    if (typeof document === "undefined") return;
    for (const url of activeFontImportUrls) {
      if (!url) continue;
      const existing = document.querySelector(`link[rel="stylesheet"][href="${url}"]`);
      if (existing) continue;
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.dataset.tnPlaygroundFont = "1";
      document.head.appendChild(link);
    }
  }, [activeFontImportUrls]);

  // Extract normalized base tokens (falls back seamlessly during initial 20ms fetch)
  const baseTokens = React.useMemo<ExtractedBrandTokens>(() => {
    if (loadedPack && loadedPack.slug === baseSlug) {
      return extractBrandTokens(
        { manifest: loadedPack.manifest, tokensCss: loadedPack.tokensCss },
        { includeCjk: cjkEnabled }
      );
    }
    return buildFallbackTokensFromIndex(activeBrandEntry);
  }, [activeBrandEntry, baseSlug, cjkEnabled, loadedPack]);

  // Compute effective customized tokens across both Light & Dark polarities
  const effectiveTokens = React.useMemo<ExtractedBrandTokens>(() => {
    const applyModeOverrides = (m: ColorMode): ModePalette => {
      const basePal = baseTokens[m];
      const bgOverride = bgOverrides[m];
      const surfOverride = surfaceOverrides[m];
      const inkOverride = inkOverrides[m];
      const mutedInkOverride = mutedInkOverrides[m];

      const background = bgOverride ?? basePal.background;
      const card = surfOverride ?? basePal.card;
      const foreground = inkOverride ?? basePal.foreground;
      const cardForeground = inkOverride ?? (surfOverride ? foreground : basePal.cardForeground);
      const popover = surfOverride ?? basePal.popover;
      const popoverForeground = cardForeground;

      const primary = accentOverride ?? basePal.primary;
      const primaryForeground =
        onAccentMode !== "auto"
          ? onAccentMode
          : accentOverride
            ? pickReadableForeground(primary, "#ffffff", "#0a0a0a")
            : basePal.primaryForeground;

      const ring = accentOverride ?? basePal.ring;
      const mutedForeground = mutedInkOverride ?? basePal.mutedForeground;

      const secondary =
        bgOverride || surfOverride
          ? blendHexColors(background, foreground, m === "dark" ? 0.11 : 0.06)
          : basePal.secondary;
      const secondaryForeground =
        bgOverride || surfOverride || inkOverride
          ? pickReadableForeground(secondary, "#f5f5f5", "#111111")
          : basePal.secondaryForeground;

      const muted =
        bgOverride || surfOverride
          ? blendHexColors(background, foreground, m === "dark" ? 0.08 : 0.045)
          : basePal.muted;

      const accent =
        accentOverride || bgOverride
          ? blendHexColors(background, primary, m === "dark" ? 0.18 : 0.1)
          : basePal.accent;
      const accentForeground =
        accentOverride || bgOverride || inkOverride
          ? pickReadableForeground(accent, "#f5f5f5", "#111111")
          : basePal.accentForeground;

      return {
        ...basePal,
        background,
        foreground,
        card,
        cardForeground,
        popover,
        popoverForeground,
        primary,
        primaryForeground,
        secondary,
        secondaryForeground,
        muted,
        mutedForeground,
        accent,
        accentForeground,
        ring,
        sidebar: card,
        sidebarForeground: cardForeground,
        sidebarPrimary: primary,
        sidebarPrimaryForeground: primaryForeground,
        sidebarAccent: accent,
        sidebarAccentForeground: accentForeground,
        sidebarRing: ring,
        charts: [
          primary,
          basePal.charts[1],
          basePal.charts[2],
          basePal.charts[3],
          basePal.charts[4],
        ],
      };
    };

    const radii: RadiusTokens =
      radiusPreset === "base" ? baseTokens.radii : RADIUS_SCALE_MAP[radiusPreset];

    const typography: TypographyTokens =
      fontPreset === "base"
        ? baseTokens.typography
        : buildFontPresetTypography(fontPreset, cjkEnabled);

    return {
      ...baseTokens,
      light: applyModeOverrides("light"),
      dark: applyModeOverrides("dark"),
      radii,
      typography,
    };
  }, [
    accentOverride,
    baseTokens,
    bgOverrides,
    cjkEnabled,
    fontPreset,
    inkOverrides,
    mutedInkOverrides,
    onAccentMode,
    radiusPreset,
    surfaceOverrides,
  ]);

  const activePalette = effectiveTokens[mode];
  const activeBasePalette = baseTokens[mode];

  // Live WCAG 2.1 AA contrast audits for the 4 key pairs
  const contrastAudits = React.useMemo(() => {
    const canvasInk = computeWcagContrast(activePalette.foreground, activePalette.background);
    const surfaceInk = computeWcagContrast(
      activePalette.cardForeground,
      activePalette.card,
      activePalette.background
    );
    const accentOnAccent = computeWcagContrast(
      activePalette.primaryForeground,
      activePalette.primary,
      activePalette.background
    );
    const mutedCanvas = computeWcagContrast(
      activePalette.mutedForeground,
      activePalette.background
    );
    return {
      canvasInk,
      surfaceInk,
      accentOnAccent,
      mutedCanvas,
      passingCount: [canvasInk, surfaceInk, accentOnAccent, mutedCanvas].filter((a) => a.passesAA)
        .length,
    };
  }, [activePalette]);

  // Modification counter for Reset button & badge
  const modificationCount = React.useMemo(() => {
    let count = 0;
    if (accentOverride) count += 1;
    if (onAccentMode !== "auto") count += 1;
    if (bgOverrides[mode]) count += 1;
    if (surfaceOverrides[mode]) count += 1;
    if (inkOverrides[mode] || mutedInkOverrides[mode]) count += 1;
    if (radiusPreset !== "base") count += 1;
    if (fontPreset !== "base") count += 1;
    return count;
  }, [
    accentOverride,
    bgOverrides,
    fontPreset,
    inkOverrides,
    mode,
    mutedInkOverrides,
    onAccentMode,
    radiusPreset,
    surfaceOverrides,
  ]);

  // URL sync via history.replaceState (debounced to stay 60fps-safe when dragging color pickers)
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const timer = window.setTimeout(() => {
      try {
        const params = new URLSearchParams();
        params.set("base", baseSlug);
        params.set("mode", mode);
        if (accentOverride) params.set("accent", accentOverride.replace(/^#/, ""));
        if (bgOverrides[mode]) params.set("bg", bgOverrides[mode].replace(/^#/, ""));
        if (surfaceOverrides[mode]) params.set("surface", surfaceOverrides[mode].replace(/^#/, ""));
        if (radiusPreset !== "base") params.set("radius", `${radiusPreset}px`);
        if (fontPreset !== "base") params.set("font", fontPreset);
        const nextUrl = `${window.location.pathname}?${params.toString()}`;
        if (`${window.location.pathname}${window.location.search}` !== nextUrl) {
          window.history.replaceState(window.history.state, "", nextUrl);
        }
      } catch {
        // Ignore history rate-limit errors in restricted environments
      }
    }, 120);
    return () => window.clearTimeout(timer);
  }, [
    accentOverride,
    baseSlug,
    bgOverrides,
    fontPreset,
    locale,
    mode,
    radiusPreset,
    surfaceOverrides,
  ]);

  // Handlers
  const handleSelectBase = (nextSlug: string) => {
    const resolved = resolveSystemSlug(nextSlug);
    const entry = findSystemEntry(resolved);
    setBaseSlug(resolved);
    setMode(entry.defaultMode);
    setAccentOverride(null);
    setOnAccentMode("auto");
    setBgOverrides({});
    setSurfaceOverrides({});
    setInkOverrides({});
    setMutedInkOverrides({});
    setRadiusPreset("base");
    setFontPreset("base");
  };

  const handleResetToBase = () => {
    setMode(activeBrandEntry.defaultMode);
    setAccentOverride(null);
    setOnAccentMode("auto");
    setBgOverrides({});
    setSurfaceOverrides({});
    setInkOverrides({});
    setMutedInkOverrides({});
    setRadiusPreset("base");
    setFontPreset("base");
  };

  const handleAutoFixContrast = () => {
    const bgHex = normalizeHexOrNull(activePalette.background) ?? activePalette.background;
    const nextInk = pickReadableForeground(bgHex, "#f5f5f5", "#111111");
    setInkOverrides((prev) => ({ ...prev, [mode]: nextInk }));

    // Ensure surface has >= 4.5:1 with nextInk
    const surfAudit = computeWcagContrast(nextInk, activePalette.card, bgHex);
    if (!surfAudit.passesAA) {
      const safeSurface = blendHexColors(bgHex, nextInk, 0.04);
      setSurfaceOverrides((prev) => ({ ...prev, [mode]: safeSurface }));
    }

    // Ensure muted foreground has >= 4.6:1 against canvas
    let safeMuted = nextInk;
    for (const weight of [0.38, 0.3, 0.22, 0.14, 0.06, 0]) {
      const candidate = blendHexColors(nextInk, bgHex, weight);
      if (computeWcagContrast(candidate, bgHex).ratio >= 4.6) {
        safeMuted = candidate;
        break;
      }
    }
    setMutedInkOverrides((prev) => ({ ...prev, [mode]: safeMuted }));

    // Ensure accent/on-accent passes AA (>= 4.5:1)
    const accentHex = normalizeHexOrNull(activePalette.primary) ?? activePalette.primary;
    const whiteRatio = computeWcagContrast("#ffffff", accentHex).ratio;
    const blackRatio = computeWcagContrast("#0a0a0a", accentHex).ratio;
    const bestOnAccent: OnAccentMode = whiteRatio >= blackRatio ? "#ffffff" : "#0a0a0a";
    setOnAccentMode(bestOnAccent);
    if (Math.max(whiteRatio, blackRatio) < 4.5) {
      // Gently deepen accent toward black or lighten toward white so white/dark ink passes >= 4.6:1
      const target = whiteRatio >= blackRatio ? "#000000" : "#ffffff";
      for (const step of [0.1, 0.18, 0.26, 0.34, 0.42]) {
        const adjusted = blendHexColors(accentHex, target, step);
        const testInk = pickReadableForeground(adjusted, "#ffffff", "#0a0a0a");
        if (computeWcagContrast(testInk, adjusted).ratio >= 4.6) {
          setAccentOverride(adjusted);
          setOnAccentMode(testInk === "#ffffff" ? "#ffffff" : "#0a0a0a");
          break;
        }
      }
    }
  };

  // Export meta + generated strings
  const exportMeta = React.useMemo<ThemeExportMeta>(() => {
    const fontImportUrls =
      fontPreset === "base" ? activeFontImportUrls : GOOGLE_FONT_PRESET_URLS[fontPreset];
    return {
      name: activeBrandEntry.name,
      slug: activeBrandEntry.slug,
      defaultMode: mode,
      supportsModes: ["light", "dark"],
      fontImportUrls,
    };
  }, [activeBrandEntry, activeFontImportUrls, fontPreset, mode]);

  const exportOutput = React.useMemo(() => {
    if (exportFormat === "tailwind-v4") {
      return {
        filename: `tonenote-${baseSlug}-playground-tailwind-v4.css`,
        mime: "text/css;charset=utf-8",
        code: formatTailwindV4ThemeCss(exportMeta, effectiveTokens, {
          includeFontImports: true,
          includeCjk: cjkEnabled,
        }),
      };
    }
    if (exportFormat === "shadcn") {
      return {
        filename: `tonenote-${baseSlug}-playground-shadcn.css`,
        mime: "text/css;charset=utf-8",
        code: formatShadcnCssVariables(exportMeta, effectiveTokens, {
          includeFontImports: true,
          includeCjk: cjkEnabled,
        }),
      };
    }
    if (exportFormat === "dtcg") {
      return {
        filename: `tonenote-${baseSlug}-playground-tokens.json`,
        mime: "application/json;charset=utf-8",
        code: buildCustomDtcgJson(exportMeta, effectiveTokens, mode, radiusPreset, fontPreset),
      };
    }
    return {
      filename: `tonenote-${baseSlug}-playground-tokens.css`,
      mime: "text/css;charset=utf-8",
      code: buildCustomTokensCss(exportMeta, effectiveTokens, cjkEnabled),
    };
  }, [
    baseSlug,
    cjkEnabled,
    effectiveTokens,
    exportFormat,
    exportMeta,
    fontPreset,
    mode,
    radiusPreset,
  ]);

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((prev) => (prev === key ? null : prev));
      }, 1800);
    } catch {
      // Clipboard fallback ignored silently
    }
  };

  // Searchable & gallery-scoped system lists
  const scopedSystems = React.useMemo(
    () =>
      systemScope === "all"
        ? tonenoteGalleryIndex.systems
        : tonenoteGalleryIndex.systems.filter((s) => s.kind === systemScope),
    [systemScope]
  );

  const filteredBrands = React.useMemo(() => {
    const q = systemQuery.trim().toLowerCase();
    if (!q) return scopedSystems;
    const tokens = q.split(/\s+/).filter(Boolean);
    return scopedSystems.filter((s) => {
      const hay = [
        s.slug,
        s.name.zh,
        s.name.en,
        s.shortTag?.zh ?? "",
        s.shortTag?.en ?? "",
        s.category,
        ...(s.tags ?? []),
      ]
        .join(" ")
        .toLowerCase();
      return tokens.every((t) => hay.includes(t));
    });
  }, [scopedSystems, systemQuery]);

  const brandGroup = React.useMemo(
    () => filteredBrands.filter((s) => s.kind === "brand"),
    [filteredBrands]
  );
  const themeGroup = React.useMemo(
    () => filteredBrands.filter((s) => s.kind === "theme"),
    [filteredBrands]
  );

  const quickPresets = React.useMemo(() => {
    const slugs =
      systemScope === "brand"
        ? BRAND_QUICK_PRESETS
        : systemScope === "theme"
          ? THEME_QUICK_PRESETS
          : [...BRAND_QUICK_PRESETS.slice(0, 5), ...THEME_QUICK_PRESETS.slice(0, 4)];
    return slugs
      .map((slug) => tonenoteGalleryIndex.systems.find((s) => s.slug === slug))
      .filter((s): s is GallerySystemEntry => Boolean(s));
  }, [systemScope]);

  const accentSwatches = React.useMemo(() => {
    const seen = new Set<string>();
    const items: Array<{ label: string; hex: string }> = [];
    for (const sw of activeBrandEntry.swatches) {
      const hex = normalizeHexOrNull(sw.hex);
      if (hex && !seen.has(hex)) {
        seen.add(hex);
        items.push({ label: sw.label, hex });
      }
    }
    for (const sw of UNIVERSAL_ACCENT_SWATCHES) {
      if (!seen.has(sw.hex)) {
        seen.add(sw.hex);
        items.push({ label: sw.label, hex: sw.hex });
      }
    }
    return items.slice(0, 10);
  }, [activeBrandEntry.swatches]);

  // Scoped 60fps CSS variables for the live interactive sandbox
  const sandboxVars = React.useMemo(() => {
    const successPill = resolveReadablePillPair(
      activePalette.success,
      mode === "dark" ? "#34d399" : "#047857"
    );
    const warningPill = resolveReadablePillPair(
      activePalette.warning,
      mode === "dark" ? "#fbbf24" : "#b45309"
    );
    return {
      "--pg-bg": activePalette.background,
      "--pg-surface": activePalette.card,
      "--pg-muted": activePalette.muted,
      "--pg-ink": activePalette.foreground,
      "--pg-card-ink": activePalette.cardForeground,
      "--pg-muted-ink": activePalette.mutedForeground,
      "--pg-primary": activePalette.primary,
      "--pg-primary-fg": activePalette.primaryForeground,
      "--pg-secondary": activePalette.secondary,
      "--pg-secondary-fg": activePalette.secondaryForeground,
      "--pg-accent": activePalette.accent,
      "--pg-accent-fg": activePalette.accentForeground,
      "--pg-danger": activePalette.destructive,
      "--pg-danger-fg": activePalette.destructiveForeground,
      "--pg-success": successPill.bg,
      "--pg-success-fg": successPill.fg,
      "--pg-warning": warningPill.bg,
      "--pg-warning-fg": warningPill.fg,
      "--pg-border": activePalette.border,
      "--pg-border-strong": activePalette.borderStrong,
      "--pg-input": activePalette.input,
      "--pg-ring": activePalette.ring,
      "--pg-radius-sm": effectiveTokens.radii.sm,
      "--pg-radius-md": effectiveTokens.radii.md,
      "--pg-radius-card": effectiveTokens.radii.card,
      "--pg-radius-control": effectiveTokens.radii.control,
      "--pg-radius-pill": effectiveTokens.radii.pill,
      "--pg-font-display": effectiveTokens.typography.display,
      "--pg-font-sans": effectiveTokens.typography.sans,
      "--pg-font-mono": effectiveTokens.typography.mono,
      "--pg-shadow-card": activePalette.shadowCard ?? "none",
    } as React.CSSProperties;
  }, [activePalette, effectiveTokens.radii, effectiveTokens.typography, mode]);

  const sandboxReleases = React.useMemo(
    () => [
      {
        id: "rel-1",
        name: locale === "zh" ? "核心语义色板 v2.4" : "Core Semantic Palette v2.4",
        tag: "overview" as const,
        status: locale === "zh" ? "已上线" : "Live",
        tone: "success" as const,
        metric: "99.94%",
      },
      {
        id: "rel-2",
        name: locale === "zh" ? "Tailwind v4 @theme 导出器" : "Tailwind v4 @theme Exporter",
        tag: "releases" as const,
        status: locale === "zh" ? "发布中" : "Rollout",
        tone: "primary" as const,
        metric: "42ms",
      },
      {
        id: "rel-3",
        name: locale === "zh" ? "WCAG AA 对比度门禁" : "WCAG AA Contrast Gate",
        tag: "audit" as const,
        status:
          contrastAudits.passingCount === 4
            ? locale === "zh"
              ? "全部通过"
              : "4/4 Pass"
            : locale === "zh"
              ? "待复核"
              : "Needs Review",
        tone: contrastAudits.passingCount === 4 ? ("success" as const) : ("warning" as const),
        metric: contrastAudits.canvasInk.formatted,
      },
    ],
    [contrastAudits.canvasInk.formatted, contrastAudits.passingCount, locale]
  );

  const visibleSandboxRows =
    sandboxTab === "overview"
      ? sandboxReleases
      : sandboxReleases.filter((item) => item.tag === sandboxTab || item.tag === "overview");

  const handleSandboxSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = sandboxInputValue.trim() || baseSlug;
    setSandboxToast(
      locale === "zh"
        ? `已生成主题快照 "${trimmed}" (${mode})`
        : `Snapshot "${trimmed}" staged (${mode})`
    );
    window.setTimeout(() => setSandboxToast(null), 2600);
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <section className="space-y-2">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-medium tracking-[-0.02em] text-[var(--gallery-ink)] sm:text-3xl">
                {copy.playground.title}
              </h1>
              <span className="inline-flex items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--gallery-muted)]">
                {modificationCount > 0
                  ? copy.playground.modifiedBadge(modificationCount)
                  : copy.playground.unmodifiedBadge}
              </span>
            </div>
            <p className="mt-1.5 max-w-3xl text-xs leading-relaxed text-[var(--gallery-muted)] sm:text-[13px]">
              {copy.playground.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => handleCopy("share", window.location.href)}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 text-xs font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.04)] transition-colors hover:bg-[var(--gallery-subtle)]"
            >
              {copiedKey === "share" ? (
                <Check
                  className="h-3.5 w-3.5 text-emerald-600"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              ) : (
                <Link2 className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              )}
              <span>
                {copiedKey === "share" ? copy.playground.shareCopied : copy.playground.copyShareUrl}
              </span>
            </button>

            <button
              type="button"
              onClick={handleResetToBase}
              disabled={modificationCount === 0 && mode === activeBrandEntry.defaultMode}
              className="inline-flex h-8.5 items-center gap-1.5 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3 text-xs font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)] disabled:cursor-not-allowed disabled:opacity-45"
            >
              <RotateCcw className="h-3.5 w-3.5" strokeWidth={1.75} aria-hidden="true" />
              <span>{copy.playground.resetToBase}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Base System Selector Bar */}
      <section className="space-y-3 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4">
        <div className="flex flex-wrap items-center gap-1.5">
          {(
            [
              { id: "all", label: copy.playground.scopeAll },
              { id: "brand", label: copy.home.galleries.brand },
              { id: "theme", label: copy.home.galleries.theme },
            ] as const
          ).map((opt) => {
            const active = systemScope === opt.id;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={active}
                onClick={() => setSystemScope(opt.id)}
                className={[
                  "rounded-full border px-2.5 py-0.5 text-[11px] font-medium transition-colors",
                  active
                    ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                    : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-3 md:grid-cols-[minmax(0,260px)_minmax(0,1fr)_auto]">
          {/* Search filter */}
          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="pg-system-search"
              className="flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-[var(--gallery-muted)] uppercase"
            >
              <span>{copy.playground.baseSystemLabel}</span>
              <span>
                {filteredBrands.length} / {scopedSystems.length}
              </span>
            </label>
            <div className="relative">
              <Search
                className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2 text-[var(--gallery-faint)]"
                aria-hidden="true"
              />
              <input
                id="pg-system-search"
                type="search"
                value={systemQuery}
                onChange={(e) => setSystemQuery(e.target.value)}
                placeholder={copy.playground.searchPlaceholder}
                className="h-9.5 w-full rounded-[10px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] pr-7 pl-8 text-xs text-[var(--gallery-ink)] placeholder:text-[var(--gallery-faint)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)]"
              />
              {systemQuery ? (
                <button
                  type="button"
                  onClick={() => setSystemQuery("")}
                  aria-label={copy.home.clearSearch}
                  className="absolute top-1/2 right-2 -translate-y-1/2 rounded-full p-0.5 text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                >
                  <X className="h-3 w-3" aria-hidden="true" />
                </button>
              ) : null}
            </div>
          </div>

          {/* Curated select */}
          <div className="min-w-0 space-y-1.5">
            <label
              htmlFor="pg-system-select"
              className="flex items-center justify-between font-mono text-[10px] tracking-[0.1em] text-[var(--gallery-muted)] uppercase"
            >
              <span>
                {activeBrandEntry.name[locale]} ({activeBrandEntry.slug})
              </span>
              {loadingPack ? <span>{copy.playground.loadingBase}</span> : null}
            </label>
            <select
              id="pg-system-select"
              value={baseSlug}
              onChange={(e) => handleSelectBase(e.target.value)}
              className="h-9.5 w-full rounded-[10px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-ink)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)]"
            >
              {!filteredBrands.some((s) => s.slug === baseSlug) ? (
                <option value={baseSlug}>
                  {activeBrandEntry.name[locale]} · {activeBrandEntry.slug}
                </option>
              ) : null}
              {brandGroup.length > 0 ? (
                <optgroup label={copy.home.galleries.brand}>
                  {brandGroup.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                    </option>
                  ))}
                </optgroup>
              ) : null}
              {themeGroup.length > 0 ? (
                <optgroup label={copy.home.galleries.theme}>
                  {themeGroup.map((s) => (
                    <option key={s.slug} value={s.slug}>
                      {s.name[locale]} · {s.shortTag?.[locale] ?? s.slug}
                    </option>
                  ))}
                </optgroup>
              ) : null}
            </select>
          </div>

          {/* Quick links to system detail & compare */}
          <div className="flex flex-wrap items-end gap-2">
            <Link
              to="/$lang/compare"
              params={{ lang: locale }}
              search={{ a: baseSlug }}
              className="inline-flex h-9.5 items-center gap-1 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
            >
              <span>{copy.playground.compareWithBase}</span>
            </Link>
            <Link
              to={activeBrandEntry.kind === "theme" ? "/$lang/themes/$slug" : "/$lang/brands/$slug"}
              params={{ lang: locale, slug: baseSlug }}
              search={{ mode }}
              className="inline-flex h-9.5 items-center gap-1 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 text-xs font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
            >
              <span>{copy.playground.openSystem}</span>
            </Link>
          </div>
        </div>

        {/* Live search result pills when filtering */}
        {systemQuery.trim() && filteredBrands.length > 0 ? (
          <div className="flex flex-wrap items-center gap-1.5 border-t border-[var(--gallery-border)] pt-2.5">
            {filteredBrands.slice(0, 12).map((b) => {
              const active = b.slug === baseSlug;
              return (
                <button
                  key={b.slug}
                  type="button"
                  onClick={() => handleSelectBase(b.slug)}
                  className={[
                    "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium transition-colors",
                    active
                      ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-secondary)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  <span
                    className="h-2 w-2 rounded-full border border-black/15"
                    style={{ backgroundColor: b.swatches[0]?.hex ?? "#888" }}
                  />
                  <span>{b.name[locale]}</span>
                </button>
              );
            })}
          </div>
        ) : null}

        {/* Curated Quick Preset Pills */}
        <div className="flex [scrollbar-width:none] items-center gap-1.5 overflow-x-auto border-t border-[var(--gallery-border)] pt-2.5 [&::-webkit-scrollbar]:hidden">
          <span className="inline-flex shrink-0 items-center gap-1 pr-1 font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-faint)] uppercase">
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            <span>{copy.playground.quickPresetsLabel}</span>
          </span>
          {quickPresets.map((preset) => {
            const active = preset.slug === baseSlug;
            return (
              <button
                key={preset.slug}
                type="button"
                aria-pressed={active}
                onClick={() => handleSelectBase(preset.slug)}
                className={[
                  "inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors",
                  active
                    ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                    : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                ].join(" ")}
              >
                <span
                  className="h-2 w-2 rounded-full border border-black/15"
                  style={{ backgroundColor: preset.swatches[0]?.hex ?? "#888" }}
                />
                <span>{preset.name[locale]}</span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Main Two-Column Studio: Left Control Deck + WCAG Inspector | Right Live Sandbox */}
      <section className="grid items-start gap-6 lg:grid-cols-[minmax(0,370px)_minmax(0,1fr)]">
        {/* Left Column: Controls & Contrast Inspector */}
        <div className="min-w-0 space-y-5">
          {/* Interactive Controls Card */}
          <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 sm:p-5">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Sliders className="h-4 w-4 text-[var(--gallery-secondary)]" aria-hidden="true" />
                <h2 className="text-sm font-medium text-[var(--gallery-ink)]">
                  {copy.playground.controlsTitle}
                </h2>
              </div>
              <label className="inline-flex cursor-pointer items-center gap-1.5 text-[11px] text-[var(--gallery-muted)] select-none">
                <input
                  type="checkbox"
                  checked={cjkEnabled}
                  onChange={(e) => setCjkEnabled(e.target.checked)}
                  className="h-3.5 w-3.5 rounded accent-[var(--gallery-ink)]"
                />
                <span>{copy.playground.cjkToggle}</span>
              </label>
            </div>

            {/* 1. Polarity */}
            <div className="space-y-2">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                {copy.playground.polarityLabel}
              </span>
              <div
                role="group"
                aria-label={copy.playground.polarityLabel}
                className="grid grid-cols-2 gap-1.5 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/80 p-1"
              >
                {(
                  [
                    {
                      id: "light" as const,
                      label: copy.playground.polarityLight,
                      icon: <Sun className="h-3.5 w-3.5" aria-hidden="true" />,
                    },
                    {
                      id: "dark" as const,
                      label: copy.playground.polarityDark,
                      icon: <Moon className="h-3.5 w-3.5" aria-hidden="true" />,
                    },
                  ] as const
                ).map((item) => {
                  const active = mode === item.id;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setMode(item.id)}
                      className={[
                        "inline-flex items-center justify-center gap-1.5 rounded-[9px] py-1.5 text-xs font-medium transition-all",
                        active
                          ? "bg-[var(--gallery-surface)] text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.08)] ring-1 ring-black/6"
                          : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                      ].join(" ")}
                    >
                      {item.icon}
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 2. Primary / Accent Color + Swatch Picker + On-Accent */}
            <div className="space-y-2.5 border-t border-[var(--gallery-border)] pt-4">
              <ColorHexInput
                id="pg-accent-hex"
                label={copy.playground.accentLabel}
                value={activePalette.primary}
                onChange={(hex) => setAccentOverride(hex)}
              />

              <div className="space-y-1.5">
                <span className="block text-[11px] text-[var(--gallery-muted)]">
                  {copy.playground.accentSwatchesLabel}
                </span>
                <div className="flex flex-wrap items-center gap-1.5">
                  {accentSwatches.map((sw) => {
                    const selected =
                      normalizeHexOrNull(activePalette.primary)?.toLowerCase() ===
                      sw.hex.toLowerCase();
                    return (
                      <button
                        key={`${sw.label}-${sw.hex}`}
                        type="button"
                        title={`${sw.label} (${sw.hex})`}
                        aria-label={`${sw.label} ${sw.hex}`}
                        aria-pressed={selected}
                        onClick={() => setAccentOverride(sw.hex)}
                        className={[
                          "h-6 w-6 rounded-full border transition-transform hover:scale-110",
                          selected
                            ? "scale-110 border-[var(--gallery-ink)] ring-2 ring-[var(--gallery-ink)] ring-offset-1 ring-offset-[var(--gallery-surface)]"
                            : "border-black/15",
                        ].join(" ")}
                        style={{ backgroundColor: sw.hex }}
                      />
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
                <span className="text-[11px] text-[var(--gallery-muted)]">
                  {copy.playground.onAccentLabel}
                </span>
                <div className="inline-flex items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)]/75 p-0.5 text-[11px]">
                  {(
                    [
                      { id: "auto" as const, label: copy.playground.onAccentAuto },
                      { id: "#ffffff" as const, label: "#fff" },
                      { id: "#0a0a0a" as const, label: "#0a0a0a" },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setOnAccentMode(opt.id)}
                      className={[
                        "rounded-full px-2 py-0.5 font-mono transition-colors",
                        onAccentMode === opt.id
                          ? "bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)] shadow-[0_1px_1px_rgba(0,0,0,0.06)]"
                          : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                      ].join(" ")}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* 3. Canvas Background & Surface Tint */}
            <div className="grid grid-cols-2 gap-3 border-t border-[var(--gallery-border)] pt-4">
              <ColorHexInput
                id="pg-canvas-hex"
                label={copy.playground.canvasLabel}
                value={activePalette.background}
                compact
                onChange={(hex) => setBgOverrides((prev) => ({ ...prev, [mode]: hex }))}
              />
              <ColorHexInput
                id="pg-surface-hex"
                label={copy.playground.surfaceLabel}
                value={activePalette.card}
                compact
                onChange={(hex) => setSurfaceOverrides((prev) => ({ ...prev, [mode]: hex }))}
              />
            </div>

            {/* 4. Border Radius Scale */}
            <div className="space-y-2 border-t border-[var(--gallery-border)] pt-4">
              <div className="flex items-center justify-between">
                <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                  {copy.playground.radiusLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setRadiusPreset("base")}
                  className={[
                    "rounded-full px-2 py-0.5 font-mono text-[10px] transition-colors",
                    radiusPreset === "base"
                      ? "bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]",
                  ].join(" ")}
                >
                  {copy.playground.radiusBase} ({baseTokens.radii.base})
                </button>
              </div>
              <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-5">
                {RADIUS_SCALE_ORDER.map((id) => {
                  const active = radiusPreset === id;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setRadiusPreset(id)}
                      className={[
                        "flex flex-col items-center justify-center gap-1 rounded-[10px] border px-1.5 py-2 text-[11px] font-medium transition-colors",
                        active
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                          : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-secondary)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                      ].join(" ")}
                    >
                      <span
                        aria-hidden="true"
                        className="h-3.5 w-6 border border-current opacity-80"
                        style={{ borderRadius: id === "22" ? "9999px" : `${id}px` }}
                      />
                      <span className="truncate text-[10px]">
                        {copy.playground.radiusPresets[id]}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 5. Typography Pairing */}
            <div className="space-y-2 border-t border-[var(--gallery-border)] pt-4">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                {copy.playground.fontLabel}
              </span>
              <div className="grid grid-cols-2 gap-2">
                {FONT_PRESET_ORDER.map((id) => {
                  const active = fontPreset === id;
                  const meta = copy.playground.fontPresets[id];
                  const sampleFont =
                    id === "base"
                      ? baseTokens.typography.display
                      : buildFontPresetTypography(id, cjkEnabled).display;
                  return (
                    <button
                      key={id}
                      type="button"
                      aria-pressed={active}
                      onClick={() => setFontPreset(id)}
                      className={[
                        "flex flex-col items-start rounded-[12px] border p-2.5 text-left transition-colors",
                        active
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                          : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-ink)] hover:border-[var(--gallery-border-strong)]",
                      ].join(" ")}
                    >
                      <span
                        style={{ fontFamily: sampleFont }}
                        className="text-sm leading-tight font-medium"
                      >
                        Aa {meta.label}
                      </span>
                      <span
                        className={[
                          "mt-1 line-clamp-1 text-[10px]",
                          active ? "opacity-75" : "text-[var(--gallery-muted)]",
                        ].join(" ")}
                      >
                        {meta.hint}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Real-Time WCAG 2.1 AA Contrast Inspector */}
          <div className="space-y-3 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <ShieldCheck
                  className={
                    contrastAudits.passingCount === 4
                      ? "h-4 w-4 text-emerald-600"
                      : "h-4 w-4 text-amber-600"
                  }
                  aria-hidden="true"
                />
                <h2 className="text-sm font-medium text-[var(--gallery-ink)]">
                  {copy.playground.wcagTitle}
                </h2>
              </div>

              {contrastAudits.passingCount < 4 ? (
                <button
                  type="button"
                  onClick={handleAutoFixContrast}
                  className="inline-flex items-center gap-1 rounded-full bg-[var(--gallery-ink)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
                >
                  <Wand2 className="h-3 w-3" aria-hidden="true" />
                  <span>{copy.playground.wcagAutoFix}</span>
                </button>
              ) : null}
            </div>

            <p
              className={[
                "font-mono text-[11px]",
                contrastAudits.passingCount === 4 ? "text-emerald-700" : "text-amber-700",
              ].join(" ")}
            >
              {contrastAudits.passingCount === 4
                ? copy.playground.wcagSummaryPass
                : copy.playground.wcagSummaryWarn(contrastAudits.passingCount)}
            </p>

            <div className="space-y-2">
              {(
                [
                  {
                    key: "canvasInk",
                    label: copy.playground.wcagPairs.canvasInk,
                    fg: activePalette.foreground,
                    bg: activePalette.background,
                    audit: contrastAudits.canvasInk,
                  },
                  {
                    key: "surfaceInk",
                    label: copy.playground.wcagPairs.surfaceInk,
                    fg: activePalette.cardForeground,
                    bg: activePalette.card,
                    audit: contrastAudits.surfaceInk,
                  },
                  {
                    key: "accentOnAccent",
                    label: copy.playground.wcagPairs.accentOnAccent,
                    fg: activePalette.primaryForeground,
                    bg: activePalette.primary,
                    audit: contrastAudits.accentOnAccent,
                  },
                  {
                    key: "mutedCanvas",
                    label: copy.playground.wcagPairs.mutedCanvas,
                    fg: activePalette.mutedForeground,
                    bg: activePalette.background,
                    audit: contrastAudits.mutedCanvas,
                  },
                ] as const
              ).map((row) => (
                <div
                  key={row.key}
                  className="flex items-center justify-between gap-2.5 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)]/80 px-3 py-2"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: row.bg, color: row.fg }}
                      className="flex h-7 w-9 shrink-0 items-center justify-center rounded-[7px] border border-black/15 font-mono text-xs font-semibold"
                    >
                      Aa
                    </span>
                    <div className="min-w-0">
                      <p className="truncate text-xs font-medium text-[var(--gallery-ink)]">
                        {row.label}
                      </p>
                      <p className="truncate font-mono text-[10px] text-[var(--gallery-muted)]">
                        {normalizeHexOrNull(row.fg) ?? row.fg} /{" "}
                        {normalizeHexOrNull(row.bg) ?? row.bg}
                      </p>
                    </div>
                  </div>
                  <div className="flex shrink-0 items-center gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--gallery-ink)] tabular-nums">
                      {row.audit.formatted}
                    </span>
                    <ContrastBadge audit={row.audit} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: Live 60fps Scoped Interactive Sandbox */}
        <div className="min-w-0 space-y-5">
          <div className="overflow-hidden rounded-[18px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]">
            {/* Gallery chrome header */}
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/80 px-4 py-2.5">
              <div className="flex min-w-0 items-center gap-2">
                <Layers
                  className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-secondary)]"
                  aria-hidden="true"
                />
                <span className="truncate text-xs font-medium text-[var(--gallery-ink)]">
                  {copy.playground.sandboxTitle}
                </span>
                <span className="hidden text-[11px] text-[var(--gallery-muted)] sm:inline">
                  · {copy.playground.sandboxSubtitle}
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-2 font-mono text-[10px] text-[var(--gallery-muted)] uppercase">
                <span className="rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5">
                  {activeBrandEntry.slug}
                </span>
                <span className="rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5">
                  {mode}
                </span>
              </div>
            </div>

            {/* Scoped 60fps Sandbox Surface */}
            <div
              data-playground-sandbox={baseSlug}
              data-playground-mode={mode}
              style={sandboxVars}
              className="min-w-0 p-4 transition-colors duration-100 sm:p-6"
            >
              <div
                style={{
                  backgroundColor: "var(--pg-bg)",
                  color: "var(--pg-ink)",
                  fontFamily: "var(--pg-font-sans)",
                  borderRadius: "var(--pg-radius-card)",
                  border: "1px solid var(--pg-border)",
                }}
                className="min-w-0 space-y-4 overflow-hidden p-4 sm:p-5"
              >
                {/* 1. Sandbox Navbar */}
                <header
                  style={{
                    backgroundColor: "var(--pg-surface)",
                    color: "var(--pg-card-ink)",
                    borderColor: "var(--pg-border)",
                    borderRadius: "var(--pg-radius-card)",
                    boxShadow: "var(--pg-shadow-card)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{
                        backgroundColor: "var(--pg-primary)",
                        color: "var(--pg-primary-fg)",
                        borderRadius: "var(--pg-radius-control)",
                      }}
                      className="flex h-7 w-7 shrink-0 items-center justify-center font-mono text-xs font-semibold"
                    >
                      TN
                    </span>
                    <div className="min-w-0">
                      <p
                        style={{ fontFamily: "var(--pg-font-display)" }}
                        className="truncate text-sm leading-tight font-semibold"
                      >
                        {activeBrandEntry.name[locale]} Studio
                      </p>
                      <p
                        style={{ color: "var(--pg-muted-ink)", fontFamily: "var(--pg-font-mono)" }}
                        className="truncate text-[10px]"
                      >
                        tokens · {mode} · {effectiveTokens.radii.base}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1.5">
                    <span
                      style={{
                        backgroundColor: "var(--pg-muted)",
                        color: "var(--pg-muted-ink)",
                        borderRadius: "var(--pg-radius-pill)",
                        fontFamily: "var(--pg-font-mono)",
                      }}
                      className="px-2.5 py-1 text-[10px]"
                    >
                      v2.4
                    </span>
                    <button
                      type="button"
                      onClick={() => setShowSandboxAlert((prev) => !prev)}
                      aria-label="Toggle sandbox notification"
                      style={{
                        backgroundColor: "var(--pg-secondary)",
                        color: "var(--pg-secondary-fg)",
                        borderColor: "var(--pg-border)",
                        borderRadius: "var(--pg-radius-control)",
                      }}
                      className="inline-flex h-7 w-7 items-center justify-center border transition-opacity hover:opacity-80"
                    >
                      <Bell className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        setSandboxToast(
                          locale === "zh" ? "已触发主操作按钮" : "Primary action triggered"
                        )
                      }
                      style={{
                        backgroundColor: "var(--pg-primary)",
                        color: "var(--pg-primary-fg)",
                        borderRadius: "var(--pg-radius-control)",
                      }}
                      className="inline-flex h-7 items-center gap-1 px-2.5 text-[11px] font-medium transition-opacity hover:opacity-90"
                    >
                      <span>{locale === "zh" ? "发布" : "Publish"}</span>
                      <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                    </button>
                  </div>
                </header>

                {/* 2. Alert Banner */}
                {showSandboxAlert ? (
                  <div
                    role="status"
                    style={{
                      backgroundColor: "var(--pg-accent)",
                      color: "var(--pg-accent-fg)",
                      borderColor: "var(--pg-border-strong)",
                      borderRadius: "var(--pg-radius-card)",
                    }}
                    className="flex items-start justify-between gap-3 border px-3.5 py-2.5 text-xs"
                  >
                    <div className="flex min-w-0 items-start gap-2">
                      <AlertCircle
                        style={{ color: "var(--pg-accent-fg)" }}
                        className="mt-0.5 h-4 w-4 shrink-0"
                        aria-hidden="true"
                      />
                      <div className="min-w-0">
                        <p className="font-medium">
                          {locale === "zh" ? "实时 Token 管线已连接" : "Live Token Pipeline Active"}
                        </p>
                        <p className="mt-0.5 text-[11px] opacity-85">
                          {locale === "zh"
                            ? `当前主色 ${normalizeHexOrNull(activePalette.primary) ?? activePalette.primary} · 画布对比度 ${contrastAudits.canvasInk.formatted} (${contrastAudits.canvasInk.grade})。`
                            : `Primary ${normalizeHexOrNull(activePalette.primary) ?? activePalette.primary} · Canvas contrast ${contrastAudits.canvasInk.formatted} (${contrastAudits.canvasInk.grade}).`}
                        </p>
                      </div>
                    </div>
                    <button
                      type="button"
                      onClick={() => setShowSandboxAlert(false)}
                      aria-label={locale === "zh" ? "关闭提示" : "Dismiss banner"}
                      className="shrink-0 rounded p-0.5 opacity-70 transition-opacity hover:opacity-100"
                    >
                      <X className="h-3.5 w-3.5" aria-hidden="true" />
                    </button>
                  </div>
                ) : null}

                {/* 3. Metric KPI Row */}
                <div className="grid gap-3 sm:grid-cols-3">
                  {[
                    {
                      label: locale === "zh" ? "对比度评分" : "Contrast Ratio",
                      value: contrastAudits.canvasInk.formatted,
                      delta: contrastAudits.canvasInk.grade,
                      barWidth: `${Math.min(100, Math.round((contrastAudits.canvasInk.ratio / 16) * 100))}%`,
                    },
                    {
                      label: locale === "zh" ? "圆角基准" : "Base Radius",
                      value: effectiveTokens.radii.base,
                      delta: effectiveTokens.radii.card,
                      barWidth: "74%",
                    },
                    {
                      label: locale === "zh" ? "渲染帧率" : "Sync Latency",
                      value: "0.4ms",
                      delta: "60fps",
                      barWidth: "92%",
                    },
                  ].map((kpi) => (
                    <div
                      key={kpi.label}
                      style={{
                        backgroundColor: "var(--pg-surface)",
                        color: "var(--pg-card-ink)",
                        borderColor: "var(--pg-border)",
                        borderRadius: "var(--pg-radius-card)",
                        boxShadow: "var(--pg-shadow-card)",
                      }}
                      className="min-w-0 space-y-2 border p-3.5"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span
                          style={{ color: "var(--pg-muted-ink)" }}
                          className="truncate text-[11px]"
                        >
                          {kpi.label}
                        </span>
                        <span
                          style={{
                            backgroundColor: "var(--pg-secondary)",
                            color: "var(--pg-secondary-fg)",
                            borderColor: "var(--pg-border)",
                            borderRadius: "var(--pg-radius-pill)",
                            fontFamily: "var(--pg-font-mono)",
                          }}
                          className="shrink-0 border px-1.5 py-0.5 text-[10px] font-medium"
                        >
                          {kpi.delta}
                        </span>
                      </div>
                      <p
                        style={{ fontFamily: "var(--pg-font-display)" }}
                        className="text-xl font-semibold tracking-tight tabular-nums"
                      >
                        {kpi.value}
                      </p>
                      <div
                        style={{
                          backgroundColor: "var(--pg-muted)",
                          borderRadius: "var(--pg-radius-pill)",
                        }}
                        className="h-1.5 w-full overflow-hidden"
                      >
                        <div
                          style={{
                            backgroundColor: "var(--pg-primary)",
                            width: kpi.barWidth,
                            borderRadius: "var(--pg-radius-pill)",
                          }}
                          className="h-full transition-all duration-150"
                        />
                      </div>
                    </div>
                  ))}
                </div>

                {/* 4. Interactive Tabs + Status Badges + Buttons + Form */}
                <div className="grid gap-4 md:grid-cols-2">
                  {/* Left Subcard: Interactive Tabs + Status List + Buttons */}
                  <div
                    style={{
                      backgroundColor: "var(--pg-surface)",
                      color: "var(--pg-card-ink)",
                      borderColor: "var(--pg-border)",
                      borderRadius: "var(--pg-radius-card)",
                      boxShadow: "var(--pg-shadow-card)",
                    }}
                    className="flex min-w-0 flex-col justify-between gap-4 border p-4"
                  >
                    <div className="space-y-3">
                      {/* Interactive Tab Strip */}
                      <div
                        role="tablist"
                        aria-label={locale === "zh" ? "沙盒视图标签" : "Sandbox view tabs"}
                        style={{
                          backgroundColor: "var(--pg-muted)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="inline-flex w-full items-center gap-1 p-1"
                      >
                        {(
                          [
                            {
                              id: "overview" as const,
                              label: locale === "zh" ? "总览" : "Overview",
                            },
                            {
                              id: "releases" as const,
                              label: locale === "zh" ? "发布" : "Releases",
                            },
                            { id: "audit" as const, label: locale === "zh" ? "审查" : "Audit" },
                          ] as const
                        ).map((t) => {
                          const active = sandboxTab === t.id;
                          return (
                            <button
                              key={t.id}
                              type="button"
                              role="tab"
                              aria-selected={active}
                              onClick={() => setSandboxTab(t.id)}
                              style={{
                                backgroundColor: active ? "var(--pg-surface)" : "transparent",
                                color: active ? "var(--pg-card-ink)" : "var(--pg-muted-ink)",
                                borderRadius: "var(--pg-radius-sm)",
                              }}
                              className="flex-1 px-2 py-1 text-[11px] font-medium transition-colors"
                            >
                              {t.label}
                            </button>
                          );
                        })}
                      </div>

                      {/* Filtered Status Rows */}
                      <div className="space-y-2">
                        {visibleSandboxRows.map((row) => (
                          <div
                            key={row.id}
                            style={{
                              borderColor: "var(--pg-border)",
                              borderRadius: "var(--pg-radius-sm)",
                            }}
                            className="flex items-center justify-between gap-2 border px-2.5 py-2 text-xs"
                          >
                            <span className="truncate font-medium">{row.name}</span>
                            <div className="flex shrink-0 items-center gap-2">
                              <span
                                style={{
                                  color: "var(--pg-muted-ink)",
                                  fontFamily: "var(--pg-font-mono)",
                                }}
                                className="text-[10px] tabular-nums"
                              >
                                {row.metric}
                              </span>
                              <span
                                style={{
                                  backgroundColor:
                                    row.tone === "primary"
                                      ? "var(--pg-primary)"
                                      : row.tone === "success"
                                        ? "var(--pg-success)"
                                        : "var(--pg-warning)",
                                  color:
                                    row.tone === "primary"
                                      ? "var(--pg-primary-fg)"
                                      : row.tone === "success"
                                        ? "var(--pg-success-fg)"
                                        : "var(--pg-warning-fg)",
                                  borderRadius: "var(--pg-radius-pill)",
                                }}
                                className="px-2 py-0.5 text-[10px] font-medium"
                              >
                                {row.status}
                              </span>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Status Badges Showcase */}
                      <div className="flex flex-wrap items-center gap-1.5 pt-1">
                        <span
                          style={{
                            backgroundColor: "var(--pg-primary)",
                            color: "var(--pg-primary-fg)",
                            borderRadius: "var(--pg-radius-pill)",
                          }}
                          className="px-2.5 py-0.5 text-[10px] font-medium"
                        >
                          {locale === "zh" ? "主色徽章" : "Primary"}
                        </span>
                        <span
                          style={{
                            backgroundColor: "var(--pg-secondary)",
                            color: "var(--pg-secondary-fg)",
                            borderRadius: "var(--pg-radius-pill)",
                          }}
                          className="px-2.5 py-0.5 text-[10px] font-medium"
                        >
                          {locale === "zh" ? "次级标签" : "Secondary"}
                        </span>
                        <span
                          style={{
                            borderColor: "var(--pg-border-strong)",
                            color: "var(--pg-muted-ink)",
                            borderRadius: "var(--pg-radius-pill)",
                            fontFamily: "var(--pg-font-mono)",
                          }}
                          className="border px-2.5 py-0.5 text-[10px]"
                        >
                          DTCG 2025.10
                        </span>
                      </div>
                    </div>

                    {/* Action Buttons Row */}
                    <div
                      className="flex flex-wrap items-center gap-2 border-t pt-3"
                      style={{ borderColor: "var(--pg-border)" }}
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setSandboxToast(
                            locale === "zh" ? "已应用主色方案" : "Applied primary action"
                          )
                        }
                        style={{
                          backgroundColor: "var(--pg-primary)",
                          color: "var(--pg-primary-fg)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
                      >
                        {locale === "zh" ? "主要操作" : "Primary CTA"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSandboxToast(
                            locale === "zh" ? "已切换次级状态" : "Secondary action triggered"
                          )
                        }
                        style={{
                          backgroundColor: "var(--pg-secondary)",
                          color: "var(--pg-secondary-fg)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-85"
                      >
                        {locale === "zh" ? "次要操作" : "Secondary"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSandboxToast(
                            locale === "zh" ? "轮廓按钮响应正常" : "Outline action clicked"
                          )
                        }
                        style={{
                          borderColor: "var(--pg-border-strong)",
                          color: "var(--pg-card-ink)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="border px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
                      >
                        {locale === "zh" ? "轮廓" : "Outline"}
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          setSandboxToast(
                            locale === "zh" ? "危险态按钮预览" : "Destructive action preview"
                          )
                        }
                        style={{
                          backgroundColor: "var(--pg-danger)",
                          color: "var(--pg-danger-fg)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="px-3 py-1.5 text-xs font-medium transition-opacity hover:opacity-90"
                      >
                        {locale === "zh" ? "危险态" : "Danger"}
                      </button>
                    </div>
                  </div>

                  {/* Right Subcard: Interactive Form Input + Toggle + Live Feedback */}
                  <form
                    onSubmit={handleSandboxSubmit}
                    style={{
                      backgroundColor: "var(--pg-surface)",
                      color: "var(--pg-card-ink)",
                      borderColor: "var(--pg-border)",
                      borderRadius: "var(--pg-radius-card)",
                      boxShadow: "var(--pg-shadow-card)",
                    }}
                    className="flex min-w-0 flex-col justify-between gap-4 border p-4"
                  >
                    <div className="space-y-3">
                      <div>
                        <h3
                          style={{ fontFamily: "var(--pg-font-display)" }}
                          className="text-sm font-semibold"
                        >
                          {locale === "zh" ? "主题快照配置" : "Theme Snapshot Form"}
                        </h3>
                        <p style={{ color: "var(--pg-muted-ink)" }} className="mt-0.5 text-[11px]">
                          {locale === "zh"
                            ? "测试输入框边界、聚焦环与表单控件圆角。"
                            : "Inspect input border contrast, focus rings, and control radii."}
                        </p>
                      </div>

                      <div className="space-y-1.5">
                        <label htmlFor="pg-sandbox-input" className="block text-[11px] font-medium">
                          {locale === "zh" ? "令牌包名称" : "Token Package Name"}
                        </label>
                        <input
                          id="pg-sandbox-input"
                          type="text"
                          value={sandboxInputValue}
                          onChange={(e) => setSandboxInputValue(e.target.value)}
                          style={{
                            backgroundColor: "var(--pg-bg)",
                            color: "var(--pg-ink)",
                            borderColor: "var(--pg-input)",
                            borderRadius: "var(--pg-radius-control)",
                            fontFamily: "var(--pg-font-mono)",
                            outlineColor: "var(--pg-ring)",
                          }}
                          className="h-9 w-full border px-3 text-xs focus:outline-2 focus:outline-offset-1"
                        />
                      </div>

                      <div
                        style={{
                          backgroundColor: "var(--pg-muted)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="flex items-center justify-between gap-2 px-3 py-2"
                      >
                        <div className="min-w-0">
                          <p className="truncate text-xs font-medium">
                            {locale === "zh" ? "自动生成暗色变量" : "Sync Dark Polarity"}
                          </p>
                          <p
                            style={{ color: "var(--pg-muted-ink)" }}
                            className="truncate text-[10px]"
                          >
                            {locale === "zh"
                              ? "同时输出 :root 与 .dark 主题块"
                              : "Emit both :root and .dark scopes"}
                          </p>
                        </div>
                        <button
                          type="button"
                          role="switch"
                          aria-checked={sandboxAutoSync}
                          onClick={() => setSandboxAutoSync((v) => !v)}
                          style={{
                            backgroundColor: sandboxAutoSync
                              ? "var(--pg-primary)"
                              : "var(--pg-border-strong)",
                            borderRadius: "var(--pg-radius-pill)",
                          }}
                          className="relative inline-flex h-5 w-9 shrink-0 items-center transition-colors"
                        >
                          <span
                            style={{
                              backgroundColor: sandboxAutoSync
                                ? "var(--pg-primary-fg)"
                                : "var(--pg-surface)",
                            }}
                            className={[
                              "inline-block h-3.5 w-3.5 rounded-full transition-transform",
                              sandboxAutoSync ? "translate-x-4.5" : "translate-x-1",
                            ].join(" ")}
                          />
                        </button>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <button
                        type="submit"
                        style={{
                          backgroundColor: "var(--pg-primary)",
                          color: "var(--pg-primary-fg)",
                          borderRadius: "var(--pg-radius-control)",
                        }}
                        className="w-full py-2 text-xs font-medium transition-opacity hover:opacity-90"
                      >
                        {locale === "zh" ? "保存临时快照" : "Stage Theme Snapshot"}
                      </button>

                      {sandboxToast ? (
                        <p
                          role="status"
                          style={{
                            color: "var(--pg-muted-ink)",
                            fontFamily: "var(--pg-font-mono)",
                          }}
                          className="flex items-center gap-1.5 text-[11px]"
                        >
                          <CheckCircle2
                            style={{ color: "var(--pg-card-ink)" }}
                            className="h-3.5 w-3.5 shrink-0"
                            aria-hidden="true"
                          />
                          <span className="truncate">{sandboxToast}</span>
                        </p>
                      ) : null}
                    </div>
                  </form>
                </div>
              </div>
            </div>
          </div>

          {/* Instant Multi-Format Token Export Panel */}
          <section className="min-w-0 overflow-hidden rounded-[18px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]">
            <div className="space-y-3 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/80 px-4 py-3.5 sm:px-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="text-sm font-medium text-[var(--gallery-ink)]">
                    {copy.playground.exportTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--gallery-muted)]">
                    {copy.playground.exportSubtitle}
                  </p>
                </div>

                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopy(`export-${exportFormat}`, exportOutput.code)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[var(--gallery-ink)] px-3 text-xs font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
                  >
                    {copiedKey === `export-${exportFormat}` ? (
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    <span>
                      {copiedKey === `export-${exportFormat}`
                        ? copy.actions.copied
                        : copy.actions.copy}
                    </span>
                  </button>

                  <button
                    type="button"
                    onClick={() =>
                      downloadTextFile(exportOutput.filename, exportOutput.code, exportOutput.mime)
                    }
                    className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
                  >
                    <Download className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>
                      {exportFormat === "dtcg"
                        ? copy.actions.downloadJson
                        : copy.actions.downloadCss}
                    </span>
                  </button>
                </div>
              </div>

              {/* Format Switcher Tabs */}
              <div
                role="tablist"
                aria-label={copy.playground.exportTitle}
                className="flex flex-wrap items-center gap-1.5"
              >
                {(["tailwind-v4", "shadcn", "dtcg", "tokens-css"] as const).map((fmt) => {
                  const active = exportFormat === fmt;
                  return (
                    <button
                      key={fmt}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setExportFormat(fmt)}
                      className={[
                        "rounded-full border px-3 py-1 text-xs font-medium transition-colors",
                        active
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-bg)]"
                          : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]",
                      ].join(" ")}
                    >
                      {copy.playground.exportFormats[fmt]}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="min-w-0 bg-[var(--gallery-bg)]/45 p-4">
              <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--gallery-muted)]">
                <span className="truncate">{exportOutput.filename}</span>
                <span className="shrink-0">
                  {exportOutput.code.split("\n").length} lines ·{" "}
                  {(exportOutput.code.length / 1024).toFixed(1)} KB
                </span>
              </div>
              <pre className="max-h-80 overflow-x-auto overflow-y-auto rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-3.5 font-mono text-[11px] leading-relaxed text-[var(--gallery-ink)]">
                <code>{exportOutput.code}</code>
              </pre>
              <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2 text-[11px] text-[var(--gallery-muted)]">
                <span>
                  {locale === "zh"
                    ? `原厂参考基准：${activeBasePalette.primary} · ${baseTokens.radii.base}`
                    : `Base preset reference: ${activeBasePalette.primary} · ${baseTokens.radii.base}`}
                </span>
                <a
                  href={`/packs/${baseSlug}/${exportFormat === "dtcg" ? "tokens.json" : exportFormat === "tailwind-v4" ? "tailwind-v4.css" : exportFormat === "shadcn" ? "shadcn-theme.css" : "tokens.css"}`}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1 font-mono text-[var(--gallery-secondary)] hover:text-[var(--gallery-ink)]"
                >
                  <span>{copy.actions.openRaw}</span>
                  <ExternalLink className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>
            </div>
          </section>
        </div>
      </section>
    </div>
  );
}
