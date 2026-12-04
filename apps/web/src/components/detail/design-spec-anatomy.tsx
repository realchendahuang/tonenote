import {
  blendHexColors,
  computeWcagContrast,
  formatShadcnCssVariables,
  formatTailwindV4ThemeCss,
  normalizeHexOrNull,
  pickReadableForeground,
  type ColorMode,
  type ExtractedBrandTokens,
  type ModePalette,
  type ModeProvenanceLevel,
  type SystemKind,
  type SystemManifest,
} from "@tonenote/core";
import {
  Check,
  Copy,
  Download,
  Layers,
  Moon,
  Play,
  RotateCcw,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Sun,
  Wand2,
} from "lucide-react";
import * as React from "react";
import { ToneStatusPill } from "@/components/tone-chrome";
import type { getGalleryCopy } from "@/lib/i18n";
import { downloadTextFile } from "@/lib/preview-utils";

export interface TokenTunerState {
  accentHex: string | null;
  radiusPx: number | null;
  contrastFixed: boolean;
}

export const INITIAL_TOKEN_TUNER_STATE: TokenTunerState = {
  accentHex: null,
  radiusPx: null,
  contrastFixed: false,
};

type TunerExportFormat = "tailwind-v4" | "shadcn" | "tokens-css";

const CURATED_TUNER_SWATCHES = [
  { label: "Obsidian", hex: "#09090b" },
  { label: "Signal Blue", hex: "#0b7fff" },
  { label: "Indigo", hex: "#5e6ad2" },
  { label: "Terracotta", hex: "#d97757" },
  { label: "Emerald", hex: "#15803d" },
  { label: "Amber", hex: "#b45309" },
  { label: "Violet", hex: "#7c3aed" },
  { label: "Crimson", hex: "#dc2626" },
] as const;

function parseCssPx(raw: string | undefined, fallback = 8): number {
  if (!raw) return fallback;
  const trimmed = raw.trim();
  const pxMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)px$/i);
  if (pxMatch) return Math.max(0, Math.min(20, Math.round(Number(pxMatch[1]))));
  const remMatch = trimmed.match(/^(-?\d+(?:\.\d+)?)rem$/i);
  if (remMatch) return Math.max(0, Math.min(20, Math.round(Number(remMatch[1]) * 16)));
  return fallback;
}

function nudgeColorToPassAA(fg: string, bg: string, backdrop: string, targetInk: string): string {
  if (computeWcagContrast(fg, bg, backdrop).passesAA) return fg;
  for (let step = 1; step <= 16; step++) {
    const candidate = blendHexColors(fg, targetInk, step / 16);
    if (computeWcagContrast(candidate, bg, backdrop).passesAA) {
      return candidate;
    }
  }
  return targetInk;
}

function tuneModePalette(base: ModePalette, mode: ColorMode, tuner: TokenTunerState): ModePalette {
  let primary = base.primary;
  let primaryForeground = base.primaryForeground;
  let accent = base.accent;
  let accentForeground = base.accentForeground;
  let ring = base.ring;
  let foreground = base.foreground;
  let cardForeground = base.cardForeground;
  let mutedForeground = base.mutedForeground;

  if (tuner.accentHex) {
    primary = tuner.accentHex;
    accent = tuner.accentHex;
    ring = tuner.accentHex;
    primaryForeground = pickReadableForeground(tuner.accentHex, "#ffffff", "#09090b");
    accentForeground = primaryForeground;
  }

  if (tuner.contrastFixed) {
    const canvasTarget = pickReadableForeground(base.background, "#fafafa", "#09090b");
    const cardTarget = pickReadableForeground(base.card, "#fafafa", "#09090b");

    foreground = nudgeColorToPassAA(foreground, base.background, base.background, canvasTarget);
    cardForeground = nudgeColorToPassAA(cardForeground, base.card, base.background, cardTarget);
    mutedForeground = nudgeColorToPassAA(
      mutedForeground,
      base.background,
      base.background,
      canvasTarget
    );

    // Ensure Primary / On-Primary passes AA (>= 4.5:1)
    let bestPrimaryFg = pickReadableForeground(primary, "#ffffff", "#09090b");
    if (!computeWcagContrast(bestPrimaryFg, primary, base.background).passesAA) {
      const nudgeTarget = mode === "dark" ? "#ffffff" : "#09090b";
      for (let step = 1; step <= 16; step++) {
        const candidatePrimary = blendHexColors(primary, nudgeTarget, step / 16);
        const candidateFg = pickReadableForeground(candidatePrimary, "#ffffff", "#09090b");
        if (computeWcagContrast(candidateFg, candidatePrimary, base.background).passesAA) {
          primary = candidatePrimary;
          bestPrimaryFg = candidateFg;
          if (tuner.accentHex) {
            accent = candidatePrimary;
            ring = candidatePrimary;
          }
          break;
        }
      }
    }
    primaryForeground = bestPrimaryFg;
    accentForeground = pickReadableForeground(accent, "#ffffff", "#09090b");
  }

  return {
    ...base,
    primary,
    primaryForeground,
    accent,
    accentForeground,
    ring,
    foreground,
    cardForeground,
    mutedForeground,
    sidebarPrimary: primary,
    sidebarPrimaryForeground: primaryForeground,
    sidebarRing: ring,
  };
}

export function applyTokenTuner(
  extracted: ExtractedBrandTokens | null,
  tuner: TokenTunerState
): ExtractedBrandTokens | null {
  if (!extracted) return null;
  const hasChange = tuner.accentHex !== null || tuner.radiusPx !== null || tuner.contrastFixed;
  if (!hasChange) return extracted;

  const nextRadii =
    tuner.radiusPx !== null
      ? {
          base: `${tuner.radiusPx}px`,
          sm: `${Math.max(0, Math.round(tuner.radiusPx * 0.5))}px`,
          md: `${tuner.radiusPx}px`,
          control: `${tuner.radiusPx}px`,
          card: `${Math.round(tuner.radiusPx * 1.35)}px`,
          lg: `${Math.round(tuner.radiusPx * 1.35)}px`,
          xl: `${Math.round(tuner.radiusPx * 1.75)}px`,
          pill: extracted.radii.pill,
        }
      : extracted.radii;

  return {
    ...extracted,
    light: tuneModePalette(extracted.light, "light", tuner),
    dark: tuneModePalette(extracted.dark, "dark", tuner),
    radii: nextRadii,
  };
}

/**
 * Generates scoped CSS variable overrides for the live `BrandPreviewFrame` stage by
 * matching the target system's own CSS custom properties (primary/accent, on-primary,
 * ink, muted, and radius scale) in `rawTokensCss`.
 */
export function buildLiveTunerScopedCss(
  slug: string,
  mode: ColorMode,
  rawTokensCss: string | null,
  baseTokens: ExtractedBrandTokens | null,
  tunedTokens: ExtractedBrandTokens | null,
  tuner: TokenTunerState
): string {
  const hasChange = tuner.accentHex !== null || tuner.radiusPx !== null || tuner.contrastFixed;
  if (!hasChange || !rawTokensCss || !baseTokens || !tunedTokens) return "";

  const basePalette = baseTokens[mode];
  const tunedPalette = tunedTokens[mode];
  const origPrimaryHex = normalizeHexOrNull(basePalette.primary);
  const origAccentHex = normalizeHexOrNull(basePalette.accent);
  const origPrimaryFgHex = normalizeHexOrNull(basePalette.primaryForeground);
  const origFgHex = normalizeHexOrNull(basePalette.foreground);
  const origMutedHex = normalizeHexOrNull(basePalette.mutedForeground);

  // Discover all CSS custom properties declared in rawTokensCss
  const varValues = new Map<string, string>();
  for (const match of rawTokensCss.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;{}]+);/gi)) {
    const name = match[1].trim();
    const val = match[2].trim();
    if (!varValues.has(name)) {
      varValues.set(name, val);
    }
  }

  const overrides = new Map<string, string>();

  // Standard semantic vars
  if (tuner.accentHex || tuner.contrastFixed) {
    overrides.set("--primary", tunedPalette.primary);
    overrides.set("--primary-foreground", tunedPalette.primaryForeground);
    overrides.set("--accent", tunedPalette.accent);
    overrides.set("--accent-foreground", tunedPalette.accentForeground);
    overrides.set("--ring", tunedPalette.ring);
  }
  if (tuner.contrastFixed) {
    overrides.set("--foreground", tunedPalette.foreground);
    overrides.set("--card-foreground", tunedPalette.cardForeground);
    overrides.set("--muted-foreground", tunedPalette.mutedForeground);
  }

  const hoverAccent = blendHexColors(
    tunedPalette.primary,
    mode === "dark" ? "#ffffff" : "#000000",
    0.14
  );

  for (const [varName, rawVal] of varValues.entries()) {
    const lower = varName.toLowerCase();
    const hex = normalizeHexOrNull(rawVal);

    if (tuner.accentHex || tuner.contrastFixed) {
      const isPrimaryLikeName =
        /(?:^|-)(?:primary|accent|brand|cta-bg|action|focus)(?:-bg|-fill|-base)?$/.test(lower);
      const isPrimaryHoverName = /(?:^|-)(?:primary|accent|brand)-hover$/.test(lower);
      const isOnPrimaryName =
        /(?:^|-)(?:on-primary|ink-on-primary|primary-fg|primary-foreground|on-accent|accent-fg|cta-fg|on-brand)$/.test(
          lower
        );
      const isSoftOrBorder = /(?:soft|subtle|muted|border|ring|glow|tint|shadow)/.test(lower);

      if (isOnPrimaryName || (origPrimaryFgHex && hex === origPrimaryFgHex && isOnPrimaryName)) {
        overrides.set(varName, tunedPalette.primaryForeground);
      } else if (isPrimaryHoverName) {
        overrides.set(varName, hoverAccent);
      } else if (
        !isSoftOrBorder &&
        (isPrimaryLikeName ||
          (hex !== null &&
            ((origPrimaryHex !== null && hex === origPrimaryHex) ||
              (origAccentHex !== null && hex === origAccentHex))))
      ) {
        // Avoid accidentally overwriting neutral background/foreground if primary was monochrome
        const isNeutralCanvasVar =
          /(?:^|-)(?:bg|background|canvas|surface|card|ink|text|fg|border|gray|neutral|white|black)/.test(
            lower
          );
        if (isPrimaryLikeName || !isNeutralCanvasVar) {
          overrides.set(varName, tunedPalette.primary);
        }
      }
    }

    if (tuner.contrastFixed) {
      if (
        /(?:^|-)(?:ink|fg|foreground|text-primary)$/.test(lower) &&
        (!origFgHex || hex === origFgHex)
      ) {
        overrides.set(varName, tunedPalette.foreground);
      } else if (
        /(?:^|-)(?:ink-muted|text-muted|muted-fg|muted-foreground|ink-secondary|ink-faint)$/.test(
          lower
        ) &&
        (!origMutedHex || hex === origMutedHex)
      ) {
        overrides.set(varName, tunedPalette.mutedForeground);
      }
    }

    if (tuner.radiusPx !== null && lower.includes("radius")) {
      if (
        /(?:pill|full|circle|round|zero)/.test(lower) ||
        rawVal.includes("9999") ||
        rawVal.includes("50%")
      ) {
        continue;
      }
      if (/(?:-xs)$/.test(lower)) {
        overrides.set(varName, `${Math.max(0, Math.round(tuner.radiusPx * 0.4))}px`);
      } else if (/(?:-sm)$/.test(lower)) {
        overrides.set(varName, tunedTokens.radii.sm);
      } else if (/(?:-2xl|-modal|-dialog|-sheet)$/.test(lower)) {
        overrides.set(varName, `${Math.round(tuner.radiusPx * 2)}px`);
      } else if (/(?:-xl)$/.test(lower)) {
        overrides.set(varName, tunedTokens.radii.xl);
      } else if (/(?:-lg|-card|-panel)$/.test(lower)) {
        overrides.set(varName, tunedTokens.radii.card);
      } else {
        overrides.set(varName, tunedTokens.radii.control);
      }
    }
  }

  if (tuner.radiusPx !== null) {
    overrides.set("--radius", tunedTokens.radii.control);
    overrides.set("--radius-sm", tunedTokens.radii.sm);
    overrides.set("--radius-md", tunedTokens.radii.md);
    overrides.set("--radius-lg", tunedTokens.radii.lg);
    overrides.set("--radius-xl", tunedTokens.radii.xl);
  }

  if (overrides.size === 0) return "";

  const decls = [...overrides.entries()].map(([k, v]) => `  ${k}: ${v};`).join("\n");
  return `[data-tn-brand="${slug}"][data-tn-mode="${mode}"] {\n${decls}\n}`;
}

function primaryFontFamily(stack: string): string {
  const first = stack.split(",")[0]?.trim() ?? stack;
  return first.replace(/^["']|["']$/g, "");
}

function formatCssColorReadout(raw: string): string {
  const hex = normalizeHexOrNull(raw);
  return hex ? hex.toUpperCase() : raw;
}

function extractCssBezier(raw?: string): string {
  if (!raw) return "cubic-bezier(0.22, 1, 0.36, 1)";
  const match = raw.match(/cubic-bezier\([^)]+\)/i);
  return match ? match[0] : "cubic-bezier(0.22, 1, 0.36, 1)";
}

function extractCssDurationMs(raw?: string): number {
  if (!raw) return 260;
  const matches = [...raw.matchAll(/(\d{2,4})\s*ms/gi)]
    .map((m) => Number.parseInt(m[1], 10))
    .filter((n) => Number.isFinite(n) && n >= 80 && n <= 700);
  if (matches.length === 0) return 260;
  return matches[Math.min(1, matches.length - 1)] ?? matches[0];
}

function ModeProvenanceBadge({
  level,
  copy,
}: {
  level?: ModeProvenanceLevel;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  if (!level) return null;
  const dotTone =
    level === "official" ? "success" : level === "extrapolated" ? "warning" : "neutral";

  return <ToneStatusPill tone={dotTone}>{copy.detail.modeProvenance[level]}</ToneStatusPill>;
}

function MotionCurveDemo({
  primaryCurve,
  durationScale,
  accentColor,
  copy,
}: {
  primaryCurve: string;
  durationScale: string;
  accentColor: string;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const [shifted, setShifted] = React.useState(false);
  const bezier = React.useMemo(() => extractCssBezier(primaryCurve), [primaryCurve]);
  const durationMs = React.useMemo(() => extractCssDurationMs(durationScale), [durationScale]);

  return (
    <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular text-[10px] text-[var(--tone-ink-faint)]"
        >
          {durationMs}ms · {bezier.replace("cubic-bezier", "cb")}
        </span>
        <button
          type="button"
          onClick={() => setShifted((prev) => !prev)}
          className="tone-surface tone-pressable tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 py-0.5 text-[10px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          <Play className="h-2.5 w-2.5" />
          <span>{copy.detail.motionReplay}</span>
        </button>
      </div>

      <button
        type="button"
        onClick={() => setShifted((prev) => !prev)}
        onMouseEnter={() => setShifted(true)}
        onMouseLeave={() => setShifted(false)}
        aria-label={copy.detail.motionReplay}
        className="tone-focus relative flex h-9 w-full cursor-pointer items-center overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 h-px bg-[var(--tone-border-strong)]"
        />
        <span
          aria-hidden="true"
          style={{
            backgroundColor: accentColor,
            left: shifted ? "calc(100% - 2.5rem)" : "0.5rem",
            transitionProperty: "left",
            transitionDuration: `${Math.max(durationMs, 180)}ms`,
            transitionTimingFunction: bezier,
          }}
          className="absolute z-10 h-4 w-8 rounded-full shadow-[var(--tone-shadow-xs)] ring-1 ring-black/10"
        />
      </button>
    </div>
  );
}

export function DesignSpecAnatomySection({
  slug,
  kind,
  swatches,
  manifest,
  rawTokensCss,
  baseTokens,
  extractedTokens,
  tokensLoading,
  previewMode,
  cjkEnabled,
  tuner,
  onChangeTuner,
  onSelectMode,
  copy,
  copiedKey,
  onCopy,
}: {
  slug: string;
  kind: SystemKind;
  swatches: readonly { label: string; hex: string }[];
  manifest: SystemManifest | null;
  rawTokensCss: string | null;
  baseTokens: ExtractedBrandTokens | null;
  extractedTokens: ExtractedBrandTokens | null;
  tokensLoading: boolean;
  previewMode: ColorMode;
  cjkEnabled: boolean;
  tuner: TokenTunerState;
  onChangeTuner: React.Dispatch<React.SetStateAction<TokenTunerState>>;
  onSelectMode: (mode: ColorMode) => void;
  copy: ReturnType<typeof getGalleryCopy>;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}) {
  const isTheme = kind === "theme";
  const activePalette = extractedTokens ? extractedTokens[previewMode] : null;
  const basePalette = baseTokens ? baseTokens[previewMode] : null;
  const activeModeProvenance = manifest?.modeProvenance?.[previewMode];
  const [exportFormat, setExportFormat] = React.useState<TunerExportFormat>("tailwind-v4");

  const defaultAccentHex = React.useMemo(
    () => normalizeHexOrNull(basePalette?.primary ?? swatches[0]?.hex ?? "#09090b") ?? "#09090b",
    [basePalette?.primary, swatches]
  );
  const defaultRadiusPx = React.useMemo(
    () => parseCssPx(baseTokens?.radii.control, 8),
    [baseTokens?.radii.control]
  );

  const effectiveAccentHex = tuner.accentHex ?? defaultAccentHex;
  const effectiveRadiusPx = tuner.radiusPx ?? defaultRadiusPx;
  const isCustomized = tuner.accentHex !== null || tuner.radiusPx !== null || tuner.contrastFixed;

  const [hexDraft, setHexDraft] = React.useState<string>(effectiveAccentHex.toUpperCase());

  React.useEffect(() => {
    setHexDraft(effectiveAccentHex.toUpperCase());
  }, [effectiveAccentHex]);

  const semanticItems = React.useMemo(() => {
    if (!activePalette) return [];
    return [
      {
        key: "background",
        label: copy.detail.semanticRoleNames.background,
        value: activePalette.background,
      },
      { key: "card", label: copy.detail.semanticRoleNames.card, value: activePalette.card },
      {
        key: "foreground",
        label: copy.detail.semanticRoleNames.foreground,
        value: activePalette.foreground,
      },
      {
        key: "mutedForeground",
        label: copy.detail.semanticRoleNames.mutedForeground,
        value: activePalette.mutedForeground,
      },
      {
        key: "primary",
        label: copy.detail.semanticRoleNames.primary,
        value: activePalette.primary,
      },
      {
        key: "primaryForeground",
        label: copy.detail.semanticRoleNames.primaryForeground,
        value: activePalette.primaryForeground,
      },
      { key: "accent", label: copy.detail.semanticRoleNames.accent, value: activePalette.accent },
      { key: "border", label: copy.detail.semanticRoleNames.border, value: activePalette.border },
    ];
  }, [activePalette, copy.detail.semanticRoleNames]);

  const contrastRows = React.useMemo(() => {
    if (!activePalette) return [];
    const bg = activePalette.background;
    return [
      {
        key: "canvas-ink",
        label: copy.detail.contrastPairs.canvasInk,
        fg: activePalette.foreground,
        bg: activePalette.background,
        audit: computeWcagContrast(activePalette.foreground, activePalette.background, bg),
      },
      {
        key: "surface-ink",
        label: copy.detail.contrastPairs.surfaceInk,
        fg: activePalette.cardForeground,
        bg: activePalette.card,
        audit: computeWcagContrast(activePalette.cardForeground, activePalette.card, bg),
      },
      {
        key: "primary-ink",
        label: copy.detail.contrastPairs.primaryInk,
        fg: activePalette.primaryForeground,
        bg: activePalette.primary,
        audit: computeWcagContrast(activePalette.primaryForeground, activePalette.primary, bg),
      },
      {
        key: "muted-canvas",
        label: copy.detail.contrastPairs.mutedCanvas,
        fg: activePalette.mutedForeground,
        bg: activePalette.background,
        audit: computeWcagContrast(activePalette.mutedForeground, activePalette.background, bg),
      },
    ];
  }, [activePalette, copy.detail.contrastPairs]);

  const passingCount = contrastRows.filter((row) => row.audit.passesAA).length;
  const allPassingAA = contrastRows.length > 0 && passingCount === contrastRows.length;

  const radiusScaleItems = React.useMemo(() => {
    if (!extractedTokens) return [];
    return [
      { key: "sm", label: copy.detail.radiiRoles.sm, value: extractedTokens.radii.sm },
      {
        key: "control",
        label: copy.detail.radiiRoles.control,
        value: extractedTokens.radii.control,
      },
      { key: "card", label: copy.detail.radiiRoles.card, value: extractedTokens.radii.card },
      { key: "lg", label: copy.detail.radiiRoles.lg, value: extractedTokens.radii.lg },
      { key: "pill", label: copy.detail.radiiRoles.pill, value: extractedTokens.radii.pill },
    ];
  }, [copy.detail.radiiRoles, extractedTokens]);

  const buildCustomizedCss = React.useCallback(
    (format: TunerExportFormat): string => {
      if (!manifest || !extractedTokens) return "";
      if (format === "tailwind-v4") {
        return formatTailwindV4ThemeCss(manifest, extractedTokens, { includeCjk: cjkEnabled });
      }
      if (format === "shadcn") {
        return formatShadcnCssVariables(manifest, extractedTokens, { includeCjk: cjkEnabled });
      }
      const base = rawTokensCss ?? "";
      if (!isCustomized) return base;
      const lightOverride = buildLiveTunerScopedCss(
        slug,
        "light",
        rawTokensCss,
        baseTokens,
        extractedTokens,
        tuner
      ).replace(`[data-tn-brand="${slug}"][data-tn-mode="light"]`, ":root");
      const darkOverride = buildLiveTunerScopedCss(
        slug,
        "dark",
        rawTokensCss,
        baseTokens,
        extractedTokens,
        tuner
      ).replace(`[data-tn-brand="${slug}"][data-tn-mode="dark"]`, ".dark");
      return `${base}\n\n/* ToneNote Live Token Tuner Overrides */\n${lightOverride}\n\n${darkOverride}\n`;
    },
    [baseTokens, cjkEnabled, extractedTokens, isCustomized, manifest, rawTokensCss, slug, tuner]
  );

  const exportFilenameMap: Record<TunerExportFormat, string> = {
    "tailwind-v4": `${slug}${isCustomized ? "-custom" : ""}.tailwind-v4.css`,
    shadcn: `${slug}${isCustomized ? "-custom" : ""}.shadcn-theme.css`,
    "tokens-css": `${slug}${isCustomized ? "-custom" : ""}.tokens.css`,
  };

  const specimenBg = activePalette?.background ?? (previewMode === "dark" ? "#09090b" : "#ffffff");
  const specimenSurface = activePalette?.card ?? (previewMode === "dark" ? "#111113" : "#fafafa");
  const specimenFg = activePalette?.foreground ?? (previewMode === "dark" ? "#fafafa" : "#09090b");
  const specimenMuted =
    activePalette?.mutedForeground ?? (previewMode === "dark" ? "#a1a1aa" : "#52525b");
  const specimenBorder =
    activePalette?.border ?? (previewMode === "dark" ? "rgba(255,255,255,0.1)" : "#e4e4e7");
  const specimenPrimary = activePalette?.primary ?? swatches[0]?.hex ?? "#09090b";
  const specimenPrimaryFg =
    activePalette?.primaryForeground ?? pickReadableForeground(specimenPrimary);

  return (
    <section
      aria-labelledby="spec-anatomy-heading"
      className="space-y-6 border-t border-[var(--tone-border)] pt-12"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2.5">
          <h2
            id="spec-anatomy-heading"
            className="tone-display-heading text-[length:var(--tone-text-lg)] text-[var(--tone-ink)]"
          >
            {copy.detail.specSectionTitle}
          </h2>
          {isCustomized ? (
            <ToneStatusPill tone="info">{copy.detail.tunerModifiedBadge}</ToneStatusPill>
          ) : null}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Inspect color mode"
            className="inline-flex items-center rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] p-[3px] text-[11px]"
          >
            {(["light", "dark"] as const).map((m) => {
              const active = previewMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectMode(m)}
                  className={[
                    "tone-focus tone-pressable inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2.5 py-1 font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {m === "light" ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
                  <span>{copy.detail.modeShort[m]}</span>
                </button>
              );
            })}
          </div>

          {!isTheme ? <ModeProvenanceBadge level={activeModeProvenance} copy={copy} /> : null}
        </div>
      </div>

      {/* Inline Live Token Tuner (Primary/Accent + Radius Scale + WCAG Auto-Fix + Export) */}
      {extractedTokens && activePalette ? (
        <div className="tone-card space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <SlidersHorizontal className="h-3.5 w-3.5 text-[var(--tone-ink-muted)]" />
              <h3 className="text-[length:var(--tone-text-sm)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
                {copy.detail.tunerTitle}
              </h3>
              <ToneStatusPill tone={allPassingAA ? "success" : "warning"}>
                {copy.detail.tunerPassSummary(passingCount, contrastRows.length)}
              </ToneStatusPill>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                disabled={allPassingAA}
                onClick={() =>
                  onChangeTuner((prev) => ({
                    ...prev,
                    contrastFixed: true,
                  }))
                }
                className={[
                  "tone-pressable tone-focus inline-flex h-7 items-center gap-1.5 rounded-[var(--tone-radius-md)] border px-2.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  allPassingAA
                    ? "cursor-default border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-[var(--tone-ink-muted)] opacity-75"
                    : "cursor-pointer border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]",
                ].join(" ")}
              >
                <Wand2 className="h-3 w-3" />
                <span>{allPassingAA ? copy.detail.tunerAutoFixed : copy.detail.tunerAutoFix}</span>
              </button>

              {isCustomized ? (
                <button
                  type="button"
                  onClick={() => onChangeTuner(INITIAL_TOKEN_TUNER_STATE)}
                  className="tone-surface tone-pressable tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                >
                  <RotateCcw className="h-3 w-3" />
                  <span>{copy.detail.tunerReset}</span>
                </button>
              ) : null}
            </div>
          </div>

          <div className="grid gap-4 lg:grid-cols-[1.2fr_1fr]">
            {/* Primary / Accent Color Picker */}
            <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
                >
                  {copy.detail.tunerAccentLabel}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[11px] font-medium text-[var(--tone-ink)]"
                >
                  {effectiveAccentHex.toUpperCase()}
                </span>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <div className="flex flex-wrap items-center gap-1.5">
                  {CURATED_TUNER_SWATCHES.map((sw) => {
                    const active = effectiveAccentHex.toLowerCase() === sw.hex.toLowerCase();
                    return (
                      <button
                        key={sw.hex}
                        type="button"
                        title={`${sw.label} (${sw.hex.toUpperCase()})`}
                        aria-label={`${sw.label} ${sw.hex}`}
                        aria-pressed={active}
                        onClick={() =>
                          onChangeTuner((prev) => ({
                            ...prev,
                            accentHex: sw.hex,
                            contrastFixed: false,
                          }))
                        }
                        style={{ backgroundColor: sw.hex }}
                        className={[
                          "tone-focus tone-pressable h-6 w-6 cursor-pointer rounded-full border border-black/15 transition-transform duration-[var(--tone-dur-micro)]",
                          active
                            ? "ring-2 ring-[var(--tone-ink)] ring-offset-2 ring-offset-[var(--tone-bg-subtle)]"
                            : "hover:scale-105",
                        ].join(" ")}
                      />
                    );
                  })}
                </div>

                <div className="flex items-center gap-1.5 sm:ml-auto">
                  <label className="relative flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center overflow-hidden rounded-[var(--tone-radius-md)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]">
                    <span
                      aria-hidden="true"
                      style={{ backgroundColor: effectiveAccentHex }}
                      className="h-full w-full"
                    />
                    <input
                      type="color"
                      aria-label={copy.detail.tunerAccentLabel}
                      value={effectiveAccentHex}
                      onChange={(e) =>
                        onChangeTuner((prev) => ({
                          ...prev,
                          accentHex: e.target.value,
                          contrastFixed: false,
                        }))
                      }
                      className="absolute inset-0 cursor-pointer opacity-0"
                    />
                  </label>
                  <input
                    type="text"
                    value={hexDraft}
                    aria-label="Hex color"
                    onChange={(e) => {
                      const raw = e.target.value;
                      setHexDraft(raw);
                      const normalized = normalizeHexOrNull(raw.trim());
                      if (normalized && /^#[0-9a-f]{6}$/i.test(raw.trim())) {
                        onChangeTuner((prev) => ({
                          ...prev,
                          accentHex: normalized,
                          contrastFixed: false,
                        }));
                      }
                    }}
                    onBlur={() => setHexDraft(effectiveAccentHex.toUpperCase())}
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-focus h-7 w-22 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-input)] px-2 text-[11px] font-medium text-[var(--tone-ink)] uppercase"
                  />
                </div>
              </div>
            </div>

            {/* Radius Scale Slider */}
            <div className="space-y-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
                >
                  {copy.detail.tunerRadiusLabel}
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular text-[11px] font-medium text-[var(--tone-ink)]"
                >
                  {effectiveRadiusPx}px
                </span>
              </div>

              <div className="flex items-center gap-3 pt-1">
                <span
                  aria-hidden="true"
                  style={{ borderRadius: `${effectiveRadiusPx}px` }}
                  className="h-6 w-6 shrink-0 border border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)]"
                />
                <input
                  type="range"
                  min={0}
                  max={20}
                  step={1}
                  aria-label={copy.detail.tunerRadiusLabel}
                  value={effectiveRadiusPx}
                  onChange={(e) =>
                    onChangeTuner((prev) => ({
                      ...prev,
                      radiusPx: Number(e.target.value),
                    }))
                  }
                  className="h-1.5 flex-1 cursor-pointer accent-[var(--tone-primary)]"
                />
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-tabular flex shrink-0 items-center gap-1 text-[10px] text-[var(--tone-ink-faint)]"
                >
                  <span>0</span>
                  <span>–</span>
                  <span>20px</span>
                </div>
              </div>
            </div>
          </div>

          {/* 1-Click Copy / Download Customized CSS Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--tone-border)] pt-3.5">
            <div className="flex flex-wrap items-center gap-1.5">
              <span className="mr-1 text-[11px] font-medium text-[var(--tone-ink-muted)]">
                {copy.detail.tunerExportLabel}
              </span>
              {(
                [
                  { id: "tailwind-v4", label: "tailwind-v4.css" },
                  { id: "shadcn", label: "shadcn-theme.css" },
                  { id: "tokens-css", label: "tokens.css" },
                ] as const
              ).map((fmt) => {
                const active = exportFormat === fmt.id;
                return (
                  <button
                    key={fmt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setExportFormat(fmt.id)}
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={[
                      "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2.5 py-0.5 text-[10.5px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {fmt.label}
                  </button>
                );
              })}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onCopy(`tuner-${exportFormat}`, buildCustomizedCss(exportFormat))}
                className="tone-surface tone-pressable tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
              >
                {copiedKey === `tuner-${exportFormat}` ? (
                  <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                ) : (
                  <Copy className="h-3 w-3" />
                )}
                <span>
                  {copiedKey === `tuner-${exportFormat}` ? copy.actions.copied : copy.actions.copy}
                </span>
              </button>
              <button
                type="button"
                onClick={() =>
                  downloadTextFile(
                    exportFilenameMap[exportFormat],
                    buildCustomizedCss(exportFormat),
                    "text/css;charset=utf-8"
                  )
                }
                className="tone-pressable tone-focus inline-flex h-7 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
              >
                <Download className="h-3 w-3" />
                <span>{copy.actions.downloadCss}</span>
              </button>
            </div>
          </div>
        </div>
      ) : null}

      {/* Color Palette, Semantic Roles & WCAG Contrast */}
      <div className="tone-card space-y-5 p-5">
        <h3 className="text-[length:var(--tone-text-sm)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
          {isTheme ? copy.detail.themePaletteTitle : copy.detail.paletteTitle}
        </h3>

        {/* Curated Signature Swatches */}
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
          {swatches.map((sw) => {
            const copyId = `swatch-${sw.label}-${sw.hex}`;
            const isCopied = copiedKey === copyId;
            const inkOnSwatch = pickReadableForeground(sw.hex);
            return (
              <button
                key={`${sw.label}-${sw.hex}`}
                type="button"
                onClick={() => onCopy(copyId, sw.hex.toUpperCase())}
                className="tone-hover-card tone-pressable tone-focus group flex cursor-pointer flex-col overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] text-left"
              >
                <div
                  style={{ backgroundColor: sw.hex, color: inkOnSwatch }}
                  className="relative flex h-14 w-full items-end justify-between p-2 ring-1 ring-black/8 ring-inset"
                >
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-[10px] font-medium opacity-75"
                  >
                    Aa
                  </span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10 opacity-75 transition-opacity duration-[var(--tone-dur-micro)] group-hover:opacity-100">
                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-2.5 w-2.5" />}
                  </span>
                </div>
                <div className="space-y-0.5 px-2.5 py-2">
                  <p className="truncate text-[11px] font-medium text-[var(--tone-ink)]">
                    {sw.label}
                  </p>
                  <p
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="tone-tabular text-[10px] text-[var(--tone-ink-muted)]"
                  >
                    {isCopied ? copy.actions.copied : sw.hex.toUpperCase()}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Semantic Mode Roles + WCAG 2.1 Audit */}
        {tokensLoading && !activePalette ? (
          <p
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="border-t border-[var(--tone-border)] pt-4 text-[11px] text-[var(--tone-ink-muted)]"
          >
            {copy.detail.loadingTokens}
          </p>
        ) : activePalette ? (
          <div className="grid gap-4 border-t border-[var(--tone-border)] pt-5 lg:grid-cols-[1.25fr_1fr]">
            {/* Semantic Roles */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
                >
                  {copy.detail.semanticRolesLabel} ({previewMode})
                </span>
              </div>
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {semanticItems.map((item) => {
                  const copyId = `semantic-${previewMode}-${item.key}`;
                  const isCopied = copiedKey === copyId;
                  const readout = formatCssColorReadout(item.value);
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onCopy(copyId, readout)}
                      title={`${item.label}: ${item.value}`}
                      className="tone-hover-card tone-pressable tone-focus group flex min-w-0 cursor-pointer items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-2 text-left hover:bg-[var(--tone-bg-hover)]"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.value }}
                        className="h-5 w-5 shrink-0 rounded-[5px] border border-[var(--tone-border-strong)]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] text-[var(--tone-ink-muted)]">
                          {item.label}
                        </p>
                        <p
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-tabular truncate text-[10px] font-medium text-[var(--tone-ink)]"
                        >
                          {isCopied ? copy.actions.copied : readout}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* WCAG Contrast Audit */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
                >
                  {copy.detail.wcagAuditLabel}
                </span>
              </div>
              <div className="space-y-1.5">
                {contrastRows.map((row) => {
                  const badgeLabel = row.audit.passesAAA
                    ? "AAA"
                    : row.audit.passesAA
                      ? "AA"
                      : row.audit.passesAALarge
                        ? "AA Large"
                        : "Check";
                  const dotTone = row.audit.passesAA
                    ? "success"
                    : row.audit.passesAALarge
                      ? "warning"
                      : "danger";
                  return (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ backgroundColor: row.bg, color: row.fg }}
                          className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] font-sans text-[11px] font-semibold"
                        >
                          Aa
                        </span>
                        <span className="truncate text-[11px] text-[var(--tone-ink-secondary)]">
                          {row.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-tabular text-[11px] text-[var(--tone-ink)]"
                        >
                          {row.audit.formatted}
                        </span>
                        <ToneStatusPill tone={dotTone}>{badgeLabel}</ToneStatusPill>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        ) : null}
      </div>

      {/* Live Typography Specimen + Font Strategy Mapping */}
      <div className="tone-card space-y-5 p-5">
        <h3 className="text-[length:var(--tone-text-sm)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
          {copy.detail.typographySpecimenTitle}
        </h3>

        {extractedTokens ? (
          <div
            style={{
              backgroundColor: specimenBg,
              color: specimenFg,
              borderColor: specimenBorder,
            }}
            className="divide-y overflow-hidden rounded-[var(--tone-radius-xl)] border"
          >
            {/* Display Specimen */}
            <div style={{ borderColor: specimenBorder }} className="space-y-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: specimenMuted, fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeDisplayLabel} ·{" "}
                  {primaryFontFamily(extractedTokens.typography.display)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-display", extractedTokens.typography.display)}
                  style={{
                    borderColor: specimenBorder,
                    color: specimenMuted,
                    fontFamily: "var(--tone-font-mono)",
                  }}
                  className="tone-pressable tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[10px] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
                >
                  {copiedKey === "font-display" ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    <Copy className="h-2.5 w-2.5" />
                  )}
                  <span>
                    {copiedKey === "font-display" ? copy.actions.copied : copy.actions.copy}
                  </span>
                </button>
              </div>
              <p
                style={{ fontFamily: extractedTokens.typography.display }}
                className="text-2xl leading-tight font-semibold tracking-[-0.02em] sm:text-[28px]"
              >
                Aa Bb — {copy.detail.typeSampleHeadline}
              </p>
            </div>

            {/* Body Specimen */}
            <div style={{ borderColor: specimenBorder }} className="space-y-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: specimenMuted, fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeBodyLabel} · {primaryFontFamily(extractedTokens.typography.sans)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-sans", extractedTokens.typography.sans)}
                  style={{
                    borderColor: specimenBorder,
                    color: specimenMuted,
                    fontFamily: "var(--tone-font-mono)",
                  }}
                  className="tone-pressable tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[10px] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
                >
                  {copiedKey === "font-sans" ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    <Copy className="h-2.5 w-2.5" />
                  )}
                  <span>{copiedKey === "font-sans" ? copy.actions.copied : copy.actions.copy}</span>
                </button>
              </div>
              <p
                style={{ fontFamily: extractedTokens.typography.sans }}
                className="tone-wrap-phrase max-w-3xl text-sm leading-relaxed"
              >
                {copy.detail.typeSampleBody}
              </p>
            </div>

            {/* Monospace Specimen */}
            <div style={{ borderColor: specimenBorder }} className="space-y-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: specimenMuted, fontFamily: "var(--tone-font-mono)" }}
                  className="text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeMonoLabel} · {primaryFontFamily(extractedTokens.typography.mono)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-mono", extractedTokens.typography.mono)}
                  style={{
                    borderColor: specimenBorder,
                    color: specimenMuted,
                    fontFamily: "var(--tone-font-mono)",
                  }}
                  className="tone-pressable tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[10px] transition-opacity duration-[var(--tone-dur-micro)] hover:opacity-80"
                >
                  {copiedKey === "font-mono" ? (
                    <Check className="h-2.5 w-2.5" />
                  ) : (
                    <Copy className="h-2.5 w-2.5" />
                  )}
                  <span>{copiedKey === "font-mono" ? copy.actions.copied : copy.actions.copy}</span>
                </button>
              </div>
              <p
                style={{ fontFamily: extractedTokens.typography.mono, color: specimenMuted }}
                className="tone-no-scrollbar tone-tabular overflow-x-auto text-xs whitespace-nowrap"
              >
                {copy.detail.typeSampleMono}
              </p>
            </div>
          </div>
        ) : null}

        {/* Reference-to-Open Font Mapping Table */}
        {manifest ? (
          <div className="overflow-x-auto">
            <table className="w-full border-collapse text-left text-xs">
              <thead>
                <tr className="border-b border-[var(--tone-border)] text-[var(--tone-ink-muted)]">
                  <th className="py-2 pr-6 font-medium">{copy.detail.colReference}</th>
                  <th className="py-2 font-medium">{copy.detail.colImplementation}</th>
                </tr>
              </thead>
              <tbody>
                {manifest.attribution.fontStrategy.map((row) => {
                  const copyId = `font-row-${row.reference}`;
                  const isCopied = copiedKey === copyId;
                  return (
                    <tr
                      key={row.reference}
                      className="border-b border-[var(--tone-border-subtle)] last:border-b-0"
                    >
                      <td className="py-2.5 pr-6 font-medium text-[var(--tone-ink)]">
                        {row.reference}
                      </td>
                      <td className="py-2.5">
                        <button
                          type="button"
                          onClick={() => onCopy(copyId, row.implementation)}
                          title={copy.actions.copy}
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-focus group inline-flex max-w-full cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-xs)] text-left text-[11px] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                        >
                          <span className="truncate">{row.implementation}</span>
                          {isCopied ? (
                            <Check className="h-3 w-3 shrink-0 text-[var(--tone-success-ink)]" />
                          ) : (
                            <Copy className="h-3 w-3 shrink-0 opacity-0 transition-opacity duration-[var(--tone-dur-micro)] group-hover:opacity-65" />
                          )}
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : null}
      </div>

      {/* Geometry, Surface Elevation, Iconography & Motion Craft */}
      <div className="grid gap-4 lg:grid-cols-2">
        {/* Radii & Surface Ladder */}
        {extractedTokens && activePalette ? (
          <div className="tone-card space-y-5 p-5">
            <h3 className="text-[length:var(--tone-text-sm)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
              {copy.detail.geometrySurfaceTitle}
            </h3>

            {/* Radius Scale Visual Tiles */}
            <div className="space-y-2.5">
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="block text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
              >
                {copy.detail.radiiScaleLabel}
              </span>
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-5">
                {radiusScaleItems.map((item) => {
                  const copyId = `radius-${item.key}`;
                  const isCopied = copiedKey === copyId;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => onCopy(copyId, item.value)}
                      className="tone-hover-card tone-pressable tone-focus flex cursor-pointer flex-col items-center gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2 py-3 text-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          borderRadius: item.value,
                          backgroundColor: specimenSurface,
                          borderColor: specimenBorder,
                        }}
                        className="flex h-10 w-10 items-center justify-center border shadow-[var(--tone-shadow-xs)]"
                      >
                        <span
                          style={{ backgroundColor: specimenPrimary }}
                          className="h-2 w-2 rounded-full"
                        />
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-[var(--tone-ink-muted)]">{item.label}</p>
                        <p
                          style={{ fontFamily: "var(--tone-font-mono)" }}
                          className="tone-tabular text-[10px] font-medium text-[var(--tone-ink)]"
                        >
                          {isCopied ? copy.actions.copied : item.value}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Surface & Shadow Ladder */}
            <div className="space-y-2.5 border-t border-[var(--tone-border)] pt-4">
              <span
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="block text-[10px] tracking-[0.08em] text-[var(--tone-ink-muted)] uppercase"
              >
                {copy.detail.surfaceLadderLabel} ({previewMode})
              </span>
              <div
                style={{
                  backgroundColor: activePalette.background,
                  borderColor: activePalette.border,
                  color: activePalette.foreground,
                }}
                className="rounded-[var(--tone-radius-xl)] border p-4"
              >
                <div
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="mb-2.5 flex items-center justify-between text-[10px]"
                >
                  <span style={{ color: activePalette.mutedForeground }}>
                    {copy.detail.surfaceCanvasLabel}
                  </span>
                  <span style={{ color: activePalette.mutedForeground }}>
                    {formatCssColorReadout(activePalette.background)}
                  </span>
                </div>

                <div
                  style={{
                    backgroundColor: activePalette.card,
                    borderColor: activePalette.border,
                    borderRadius: extractedTokens.radii.card,
                    boxShadow: activePalette.shadowCard ?? "none",
                    color: activePalette.cardForeground,
                  }}
                  className="border p-3.5"
                >
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="mb-3 flex items-center justify-between text-[10px]"
                  >
                    <span>{copy.detail.surfaceCardLabel}</span>
                    <span style={{ color: activePalette.mutedForeground }}>
                      {formatCssColorReadout(activePalette.card)}
                    </span>
                  </div>

                  <div
                    style={{
                      backgroundColor: activePalette.popover,
                      borderColor: activePalette.borderStrong,
                      borderRadius: extractedTokens.radii.control,
                      boxShadow: activePalette.shadowElevated ?? activePalette.shadowCard ?? "none",
                      color: activePalette.popoverForeground,
                    }}
                    className="flex items-center justify-between gap-3 border px-3 py-2.5"
                  >
                    <div className="min-w-0">
                      <p className="text-[11px] font-medium">{copy.detail.surfaceElevatedLabel}</p>
                      <p
                        style={{
                          color: activePalette.mutedForeground,
                          fontFamily: "var(--tone-font-mono)",
                        }}
                        className="truncate text-[10px]"
                      >
                        {formatCssColorReadout(activePalette.popover)} · r{" "}
                        {extractedTokens.radii.control}
                      </p>
                    </div>
                    <span
                      style={{
                        backgroundColor: specimenPrimary,
                        color: specimenPrimaryFg,
                        borderRadius: extractedTokens.radii.control,
                      }}
                      className="shrink-0 px-2.5 py-1 text-[10px] font-medium"
                    >
                      CTA
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : null}

        {/* Iconography & Motion Craft */}
        {manifest?.iconStrategy || manifest?.motionSignature ? (
          <div className="tone-card space-y-5 p-5">
            <h3 className="text-[length:var(--tone-text-sm)] font-semibold tracking-[-0.01em] text-[var(--tone-ink)]">
              {copy.detail.iconMotionTitle}
            </h3>

            {manifest.iconStrategy ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3.5 py-2.5">
                  <div className="flex items-center gap-3 text-[var(--tone-ink)]">
                    <Sparkles className="h-4 w-4" strokeWidth={manifest.iconStrategy.strokeWidth} />
                    <Layers className="h-4 w-4" strokeWidth={manifest.iconStrategy.strokeWidth} />
                    <ShieldCheck
                      className="h-4 w-4"
                      strokeWidth={manifest.iconStrategy.strokeWidth}
                    />
                    <span className="h-3.5 w-px bg-[var(--tone-border-strong)]" />
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular text-[11px] font-medium"
                    >
                      {manifest.iconStrategy.strokeWidth}px
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--tone-ink-muted)]">
                    {copy.detail.strokePreviewLabel}
                  </span>
                </div>

                <dl className="space-y-2 text-xs">
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--tone-ink-muted)]">{copy.detail.iconLibrary}</dt>
                    <dd
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] text-[var(--tone-ink-secondary)]"
                    >
                      {manifest.iconStrategy.library} ({manifest.iconStrategy.sizeScale})
                    </dd>
                  </div>
                </dl>
              </div>
            ) : null}

            {manifest.motionSignature ? (
              <div className="space-y-3 border-t border-[var(--tone-border)] pt-4">
                <MotionCurveDemo
                  primaryCurve={manifest.motionSignature.primaryCurve}
                  durationScale={manifest.motionSignature.durationScale}
                  accentColor={specimenPrimary}
                  copy={copy}
                />

                <dl className="space-y-2 text-xs">
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--tone-ink-muted)]">{copy.detail.motionCurves}</dt>
                    <dd
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] text-[var(--tone-ink-secondary)]"
                    >
                      {manifest.motionSignature.primaryCurve}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--tone-ink-muted)]">{copy.detail.motionDuration}</dt>
                    <dd
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="text-[11px] text-[var(--tone-ink-secondary)]"
                    >
                      {manifest.motionSignature.durationScale}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : null}
          </div>
        ) : null}
      </div>
    </section>
  );
}
