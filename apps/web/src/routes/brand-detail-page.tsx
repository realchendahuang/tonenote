import { Link, useRouter } from "@tanstack/react-router";
import {
  computeWcagContrast,
  extractBrandTokens,
  normalizeHexOrNull,
  pickReadableForeground,
  type ColorMode,
  type ExtractedBrandTokens,
  type Locale,
  type ModeProvenanceLevel,
  type SystemKind,
  type SystemManifest,
  type SystemOpenSourceProvenance,
  type SystemReferenceKind,
  type SystemReferenceLink,
  type SystemSceneId,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  BookOpen,
  Check,
  Copy,
  ExternalLink,
  FileText,
  GitBranch,
  Landmark,
  Layers,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Package,
  Play,
  Scale,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
  Terminal,
} from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { BrandPreviewFrame, injectBrandFonts } from "@/components/brand-preview-frame";
import {
  PreviewFloatingHud,
  type PreviewViewportMode,
  ViewportDeviceFrame,
} from "@/components/preview-hud";
import { TONE_SPRING_SNAPPY, ToneStatusPill } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import {
  DEFAULT_SYSTEM_SCENES,
  fetchPackText,
  getCachedSystemManifest,
  loadSystemManifest,
} from "@/lib/pack-client";
import { getRelatedSystems, getThemeCluster } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type StageViewport = PreviewViewportMode;

const EMPTY_FONT_IMPORT_URLS: readonly string[] = [];

const TONE_DETAIL_NATIVE_LINKS = [
  { label: "SwiftUI", file: "ToneTokens.swift" },
  { label: "Compose", file: "ToneTheme.kt" },
  { label: "WXSS", file: "tone.wxss" },
] as const;

const COMPACT_SCENE_FALLBACKS: Record<SystemSceneId, { zh: string; en: string }> = {
  landing: { zh: "主页", en: "Landing" },
  workspace: { zh: "工作台", en: "Workspace" },
  "content-or-chat": { zh: "核心交互", en: "Core Scene" },
  "auth-and-settings": { zh: "认证与设置", en: "Auth & Settings" },
  primitives: { zh: "原语", en: "Primitives" },
};

function measureVisualWidth(text: string): number {
  let width = 0;
  for (const ch of text) {
    width += ch.codePointAt(0)! > 0x2e7f ? 2 : 1;
  }
  return width;
}

function getCompactSceneLabel(
  sceneId: SystemSceneId,
  rawTitle: string,
  locale: Locale,
  maxWidth = 14
): string {
  const trimmed = rawTitle.trim();
  if (trimmed && measureVisualWidth(trimmed) <= maxWidth) {
    return trimmed;
  }
  return COMPACT_SCENE_FALLBACKS[sceneId]?.[locale] ?? trimmed;
}

const VALID_SCENES: SystemSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

const GENERIC_REF_HOSTS = new Set([
  "fonts.google.com",
  "en.wikipedia.org",
  "zh.wikipedia.org",
  "wikipedia.org",
]);

const DESIGN_DOC_PATH_RE =
  /design|hig|guidelines|primer|polaris|carbon|fluent|material|spectrum|orbit|skapa|dsfr|codex|gel|brand|tokens|docs|style/i;

function resolveSceneId(input?: string): SystemSceneId {
  if (input && VALID_SCENES.includes(input as SystemSceneId)) {
    return input as SystemSceneId;
  }
  return "landing";
}

function normalizeUrlKey(url: string): string {
  return url.trim().replace(/\/+$/, "").toLowerCase();
}

function isGenericReferenceUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();
    if (GENERIC_REF_HOSTS.has(host)) return true;
    if (host === "github.com" && parsed.pathname.toLowerCase().includes("awesome-design-md")) {
      return true;
    }
    return false;
  } catch {
    return false;
  }
}

function formatCompactUrlLabel(hostname: string, cleanPath: string, maxPathLen = 32): string {
  if (!cleanPath) return hostname;
  if (cleanPath.length <= maxPathLen) return `${hostname}/${cleanPath}`;
  const segments = cleanPath.split("/").filter(Boolean);
  if (segments.length >= 2) {
    const lastTwo = `${segments[segments.length - 2]}/${segments[segments.length - 1]}`;
    if (lastTwo.length <= 24) {
      return `${hostname}/…/${lastTwo}`;
    }
  }
  const last = segments[segments.length - 1] ?? cleanPath;
  const compactLast = last.length > 24 ? `${last.slice(0, 23)}…` : last;
  return `${hostname}/…/${compactLast}`;
}

function parseRepoDisplay(url: string): {
  host: "GitHub" | "GitLab" | "Bitbucket" | null;
  label: string;
} {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const path = parsed.pathname.replace(/^\/+|\/+$/g, "");
    if (hostname === "github.com") {
      return { host: "GitHub", label: path || hostname };
    }
    if (hostname === "gitlab.com") {
      return { host: "GitLab", label: path || hostname };
    }
    if (hostname === "bitbucket.org") {
      return { host: "Bitbucket", label: path || hostname };
    }
    return { host: null, label: formatCompactUrlLabel(hostname, path, 36) };
  } catch {
    return { host: null, label: url };
  }
}

function inferFallbackReference(url: string): {
  url: string;
  label: string;
  kind: SystemReferenceKind;
} {
  try {
    const parsed = new URL(url);
    const hostname = parsed.hostname.replace(/^www\./, "").toLowerCase();
    const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, "");

    if (hostname === "github.com" || hostname === "gitlab.com" || hostname === "bitbucket.org") {
      return {
        url,
        label: cleanPath || hostname,
        kind: "github-repo",
      };
    }
    if (
      hostname === "npmjs.com" ||
      hostname === "unpkg.com" ||
      hostname.includes("designtokens.org")
    ) {
      return {
        url,
        label: formatCompactUrlLabel(hostname, cleanPath, 36),
        kind: "token-package",
      };
    }
    if (
      hostname.endsWith("wikipedia.org") ||
      hostname === "archive.org" ||
      hostname.includes("moma.org") ||
      hostname.includes("tate.org.uk") ||
      hostname.includes("si.edu")
    ) {
      return {
        url,
        label: formatCompactUrlLabel(hostname, cleanPath, 36),
        kind: "historical-archive",
      };
    }
    return {
      url,
      label: formatCompactUrlLabel(hostname, cleanPath, 32),
      kind: "official-docs",
    };
  } catch {
    return { url, label: url, kind: "official-docs" };
  }
}

interface PrimaryOfficialLink {
  url: string;
  badge: string;
  display: string;
  kind: "docs" | "site" | "repo";
}

function extractPrimaryOfficialLinks(
  manifest: SystemManifest,
  copy: ReturnType<typeof getGalleryCopy>
): PrimaryOfficialLink[] {
  const isTheme = manifest.kind === "theme";
  const seen = new Set<string>();
  const links: PrimaryOfficialLink[] = [];

  const pushLink = (
    url: string | undefined,
    kind: PrimaryOfficialLink["kind"],
    badge: string,
    customDisplay?: string
  ) => {
    if (!url) return;
    const key = normalizeUrlKey(url);
    if (!key || seen.has(key)) return;
    try {
      const parsed = new URL(url);
      const host = parsed.hostname.replace(/^www\./, "");
      const cleanPath = parsed.pathname.replace(/^\/+|\/+$/g, "");
      seen.add(key);
      links.push({
        url,
        kind,
        badge,
        display: customDisplay ?? formatCompactUrlLabel(host, cleanPath, 24),
      });
    } catch {
      // ignore invalid URL
    }
  };

  if (manifest.openSource?.docsUrl) {
    pushLink(
      manifest.openSource.docsUrl,
      "docs",
      isTheme ? copy.detail.provenanceOfficialDocs : copy.actions.officialDesignSystem
    );
  }

  if (manifest.references) {
    for (const ref of manifest.references) {
      if (ref.kind === "official-docs") {
        pushLink(
          ref.url,
          "docs",
          isTheme ? copy.detail.provenanceOfficialDocs : copy.actions.officialDesignSystem,
          ref.label.length <= 30 ? ref.label : undefined
        );
      }
    }
  }

  if (!isTheme) {
    for (const url of manifest.attribution.referenceUrls) {
      if (links.length >= 3) break;
      if (isGenericReferenceUrl(url)) continue;
      const inferred = inferFallbackReference(url);
      if (inferred.kind === "github-repo") {
        pushLink(url, "repo", "GitHub", inferred.label);
      } else {
        const isDesignDoc = DESIGN_DOC_PATH_RE.test(url);
        pushLink(
          url,
          isDesignDoc ? "docs" : "site",
          isDesignDoc ? copy.actions.officialDesignSystem : copy.actions.officialSite
        );
      }
    }
  }

  if (manifest.openSource?.repoUrl && links.length < 3) {
    const repoInfo = parseRepoDisplay(manifest.openSource.repoUrl);
    pushLink(
      manifest.openSource.repoUrl,
      "repo",
      repoInfo.host ?? copy.detail.provenanceUpstreamRepo,
      repoInfo.label
    );
  }

  return links.slice(0, isTheme ? 2 : 3);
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

function ReferenceKindIcon({ kind }: { kind: SystemReferenceKind }) {
  switch (kind) {
    case "github-repo":
      return <GitBranch className="h-3 w-3 shrink-0" />;
    case "token-package":
      return <Package className="h-3 w-3 shrink-0" />;
    case "design-md":
      return <FileText className="h-3 w-3 shrink-0" />;
    case "css-framework":
      return <Layers className="h-3 w-3 shrink-0" />;
    case "historical-archive":
      return <Landmark className="h-3 w-3 shrink-0" />;
    default:
      return <BookOpen className="h-3 w-3 shrink-0" />;
  }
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

function DesignSpecAnatomySection({
  kind,
  swatches,
  manifest,
  extractedTokens,
  tokensLoading,
  previewMode,
  onSelectMode,
  copy,
  copiedKey,
  onCopy,
}: {
  kind: SystemKind;
  swatches: readonly { label: string; hex: string }[];
  manifest: SystemManifest | null;
  extractedTokens: ExtractedBrandTokens | null;
  tokensLoading: boolean;
  previewMode: ColorMode;
  onSelectMode: (mode: ColorMode) => void;
  copy: ReturnType<typeof getGalleryCopy>;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}) {
  const isTheme = kind === "theme";
  const activePalette = extractedTokens ? extractedTokens[previewMode] : null;
  const activeModeProvenance = manifest?.modeProvenance?.[previewMode];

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
        <h2
          id="spec-anatomy-heading"
          className="tone-display-heading text-[length:var(--tone-text-lg)] text-[var(--tone-ink)]"
        >
          {copy.detail.specSectionTitle}
        </h2>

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

      {/* C. Live Typography Specimen + Font Strategy Mapping */}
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

      {/* D. Geometry, Surface Elevation, Iconography & Motion Craft */}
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

function SystemProvenanceCard({
  kind,
  openSource,
  references,
  referenceUrls,
  copy,
}: {
  kind: SystemKind;
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  referenceUrls?: string[];
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const hasStructuredRefs = Boolean(references && references.length > 0);
  const extraFallbackRefs = React.useMemo(() => {
    if (!referenceUrls || referenceUrls.length === 0) return [];
    const seen = new Set<string>();
    if (openSource?.repoUrl) seen.add(normalizeUrlKey(openSource.repoUrl));
    if (openSource?.docsUrl) seen.add(normalizeUrlKey(openSource.docsUrl));
    if (references) {
      for (const ref of references) {
        seen.add(normalizeUrlKey(ref.url));
      }
    }
    return referenceUrls
      .filter((u) => {
        const normalized = normalizeUrlKey(u);
        if (!normalized || seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
      })
      .map(inferFallbackReference);
  }, [openSource?.docsUrl, openSource?.repoUrl, referenceUrls, references]);

  if (!openSource && !hasStructuredRefs && extraFallbackRefs.length === 0) {
    return null;
  }

  const isTheme = kind === "theme";
  const repoInfo = openSource ? parseRepoDisplay(openSource.repoUrl) : null;

  const heading = isTheme
    ? openSource
      ? copy.detail.themeProvenanceTitle
      : copy.detail.themeInspirationTitle
    : copy.detail.provenanceTitle;

  return (
    <section
      aria-labelledby="provenance-heading"
      className="space-y-4 border-t border-[var(--tone-border)] pt-12"
    >
      <div className="tone-card space-y-5 p-5 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <h2
            id="provenance-heading"
            className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]"
          >
            {heading}
          </h2>

          {openSource ? (
            <div className="flex flex-wrap items-center gap-2">
              <span
                title={copy.detail.provenanceSpdxLabel}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink)]"
              >
                <Scale className="h-3 w-3 text-[var(--tone-ink-muted)]" />
                <span>{openSource.spdx}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--tone-ink-secondary)]">
                <ShieldCheck className="h-3 w-3 text-[var(--tone-ink-muted)]" />
                <span>{copy.detail.provenanceRelationships[openSource.relationship]}</span>
              </span>

              {openSource.tokenSource ? (
                <span
                  title={copy.detail.provenanceTokenSourceLabel}
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="inline-flex items-center rounded-[var(--tone-radius-sm)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-1 text-[11px] text-[var(--tone-ink-muted)]"
                >
                  {copy.detail.provenanceTokenSources[openSource.tokenSource]}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {openSource && repoInfo ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-medium text-[var(--tone-ink-muted)]">
                {copy.detail.provenanceUpstreamRepo}
              </span>
              <a
                href={openSource.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-surface tone-hover-card tone-focus group inline-flex max-w-full items-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 py-1 text-xs font-medium"
              >
                <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                {repoInfo.host ? (
                  <span className="shrink-0 text-[11px] text-[var(--tone-ink-muted)]">
                    {repoInfo.host}
                  </span>
                ) : null}
                {repoInfo.host ? <span className="text-[var(--tone-border-strong)]">/</span> : null}
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate text-[11px]"
                >
                  {repoInfo.label}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            </div>

            {openSource.docsUrl ? (
              <a
                href={openSource.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="tone-surface tone-pressable tone-focus inline-flex items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 py-1 text-xs font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
              >
                <BookOpen className="h-3 w-3" />
                <span>{copy.detail.provenanceOfficialDocs}</span>
                <ExternalLink className="h-3 w-3 text-[var(--tone-ink-faint)]" />
              </a>
            ) : null}
          </div>
        ) : null}

        {hasStructuredRefs && references ? (
          <div className="flex flex-wrap gap-2">
            {references.map((ref) => (
              <a
                key={`${ref.kind}:${ref.url}`}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                title={ref.url}
                className="tone-hover-card tone-focus group inline-flex max-w-full items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-xs hover:bg-[var(--tone-bg-hover)]"
              >
                <span className="inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-muted)]">
                  <ReferenceKindIcon kind={ref.kind} />
                  <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                </span>
                <span className="truncate font-medium text-[var(--tone-ink)]">{ref.label}</span>
                {ref.spdx ? (
                  <span
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="shrink-0 text-[10px] text-[var(--tone-ink-faint)]"
                  >
                    {ref.spdx}
                  </span>
                ) : null}
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            ))}
          </div>
        ) : null}

        {extraFallbackRefs.length > 0 ? (
          <div className="flex flex-wrap gap-2">
            {extraFallbackRefs.map((ref) => (
              <a
                key={ref.url}
                href={ref.url}
                target="_blank"
                rel="noreferrer"
                title={ref.url}
                className="tone-hover-card tone-focus group inline-flex max-w-full items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-1.5 text-xs hover:bg-[var(--tone-bg-hover)]"
              >
                <span className="inline-flex shrink-0 items-center gap-1 rounded-[var(--tone-radius-xs)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--tone-ink-muted)]">
                  <ReferenceKindIcon kind={ref.kind} />
                  <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                </span>
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="truncate text-[11px] text-[var(--tone-ink)]"
                >
                  {ref.label}
                </span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] group-hover:text-[var(--tone-ink)]" />
              </a>
            ))}
          </div>
        ) : null}
      </div>
    </section>
  );
}

function isBrandOverlayOrInputFocused(): boolean {
  if (typeof document === "undefined") return false;
  const active = document.activeElement;
  if (active && active.closest("[data-tn-brand]")) {
    const tag = active.tagName;
    if (
      tag === "INPUT" ||
      tag === "TEXTAREA" ||
      tag === "SELECT" ||
      active.getAttribute("contenteditable") === "true" ||
      active.closest('[role="dialog"], [aria-modal="true"], [role="menu"], [role="listbox"]')
    ) {
      return true;
    }
  }
  return Boolean(
    document.querySelector('[data-tn-brand] [role="dialog"], [data-tn-brand] [aria-modal="true"]')
  );
}

export function BrandDetailPage({
  slug,
  expectedKind = "brand",
  initialView = "fullscreen",
  initialScene,
  initialMode,
}: {
  slug: string;
  expectedKind?: SystemKind;
  initialView?: "fullscreen" | "detail";
  initialScene?: string;
  initialMode?: string;
}) {
  const router = useRouter();
  const { locale, setLocale, cjkEnabled, setCjkEnabled, deliverySystemSlug, openDeliveryFor } =
    useGallery();
  const copy = getGalleryCopy(locale);

  const system = React.useMemo(() => {
    const found = tonenoteGalleryIndex.systems.find((s) => s.slug === slug);
    if (!found || found.kind !== expectedKind) return undefined;
    return found;
  }, [slug, expectedKind]);

  const [fullManifest, setFullManifest] = React.useState<SystemManifest | null>(() =>
    getCachedSystemManifest(slug)
  );
  const [rawTokensCss, setRawTokensCss] = React.useState<{ slug: string; css: string } | null>(
    null
  );
  const [tokensLoading, setTokensLoading] = React.useState<boolean>(false);

  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(initialView !== "detail");
  const [activeScene, setActiveScene] = React.useState<SystemSceneId>(() =>
    resolveSceneId(initialScene)
  );
  const [previewMode, setPreviewMode] = React.useState<ColorMode>(() =>
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (system?.defaultMode ?? "light")
  );
  const [stageTab, setStageTab] = React.useState<"preview" | "source">("preview");
  const [viewport, setViewport] = React.useState<StageViewport>("desktop");
  const [stageExpanded, setStageExpanded] = React.useState<boolean>(false);
  const [hudCollapsed, setHudCollapsed] = React.useState<boolean>(false);
  const [packWrapLines, setPackWrapLines] = React.useState<boolean>(false);
  const [selectedPackFile, setSelectedPackFile] = React.useState<string>("SKILL.md");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const [sceneSourceText, setSceneSourceText] = React.useState<string>("");
  const [sceneSourceLoading, setSceneSourceLoading] = React.useState<boolean>(false);
  const [packFileText, setPackFileText] = React.useState<string>("");
  const [packFileLoading, setPackFileLoading] = React.useState<boolean>(false);

  const syncUrlParams = React.useCallback(
    (next: { scene?: SystemSceneId; mode?: ColorMode; fullscreen?: boolean }) => {
      if (!system) return;
      const nextScene = next.scene ?? activeScene;
      const nextMode = next.mode ?? previewMode;
      const nextFullscreen = next.fullscreen ?? isFullscreen;

      const params = new URLSearchParams();
      if (!nextFullscreen) params.set("view", "detail");
      if (nextScene !== "landing") params.set("scene", nextScene);
      if (nextMode !== system.defaultMode) params.set("mode", nextMode);

      const query = params.toString();
      const basePath = router.state.location.pathname;
      const href = query ? `${basePath}?${query}` : basePath;
      void router.navigate({ href, replace: true });
    },
    [activeScene, system, isFullscreen, previewMode, router]
  );

  const handleSelectScene = React.useCallback(
    (nextScene: SystemSceneId) => {
      setActiveScene(nextScene);
      syncUrlParams({ scene: nextScene });
    },
    [syncUrlParams]
  );

  const handleSelectMode = React.useCallback(
    (nextMode: ColorMode) => {
      setPreviewMode(nextMode);
      syncUrlParams({ mode: nextMode });
    },
    [syncUrlParams]
  );

  const handleSetFullscreen = React.useCallback(
    (nextFullscreen: boolean) => {
      setIsFullscreen(nextFullscreen);
      setHudCollapsed(false);
      syncUrlParams({ fullscreen: nextFullscreen });
    },
    [syncUrlParams]
  );

  React.useEffect(() => {
    if (system) {
      setStageTab("preview");
      setViewport("desktop");
      setStageExpanded(false);
      setHudCollapsed(false);
      setSelectedPackFile("SKILL.md");
    }
  }, [system?.slug]);

  React.useEffect(() => {
    if (!system) return;
    setIsFullscreen(initialView !== "detail");
    setActiveScene(resolveSceneId(initialScene));
    setPreviewMode(
      initialMode === "dark" || initialMode === "light" ? initialMode : system.defaultMode
    );
  }, [system, initialView, initialScene, initialMode]);

  // Lazily hydrate full SystemManifest (scenes, fontImportUrls, openSource, references, attribution)
  React.useEffect(() => {
    if (!system) {
      setFullManifest(null);
      return;
    }
    const cached = getCachedSystemManifest(system.slug);
    if (cached) {
      setFullManifest(cached);
      return;
    }
    let active = true;
    loadSystemManifest(system.slug)
      .then((manifest) => {
        if (active) setFullManifest(manifest);
      })
      .catch(() => {
        if (active) setFullManifest(null);
      });
    return () => {
      active = false;
    };
  }, [system]);

  // Reuse cached tokens.css for live Design Spec & Token Anatomy in Detail view
  React.useEffect(() => {
    if (!system || isFullscreen) return;
    let active = true;
    setTokensLoading(true);
    fetchPackText(`/packs/${system.slug}/tokens.css`)
      .then((css) => {
        if (active) {
          setRawTokensCss({ slug: system.slug, css });
          setTokensLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setRawTokensCss(null);
          setTokensLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, isFullscreen]);

  const activeManifest = system && fullManifest?.slug === system.slug ? fullManifest : null;
  const systemScenes = activeManifest?.scenes ?? DEFAULT_SYSTEM_SCENES;
  const fontImportUrls = activeManifest?.fontImportUrls ?? EMPTY_FONT_IMPORT_URLS;

  // Ensure pack fonts are loaded even when viewing Mobile/Tablet iframe or Source tab in Detail View
  React.useEffect(() => {
    if (!isFullscreen && fontImportUrls.length > 0) {
      injectBrandFonts(fontImportUrls);
    }
  }, [fontImportUrls, isFullscreen]);

  const extractedTokens = React.useMemo<ExtractedBrandTokens | null>(() => {
    if (!activeManifest || !rawTokensCss || rawTokensCss.slug !== activeManifest.slug) {
      return null;
    }
    try {
      return extractBrandTokens(
        { manifest: activeManifest, tokensCss: rawTokensCss.css },
        { includeCjk: cjkEnabled }
      );
    } catch {
      return null;
    }
  }, [activeManifest, cjkEnabled, rawTokensCss]);

  React.useEffect(() => {
    if (system) {
      document.title =
        locale === "zh"
          ? `${system.name.zh} ｜ ToneNote · 氛围手册`
          : `${system.name.en} — ToneNote`;
    }
  }, [system, locale]);

  // Press Escape in fullscreen to enter Detail & Spec view, unless a dialog or brand-internal overlay/input is active
  React.useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || deliverySystemSlug) return;
      if (isBrandOverlayOrInputFocused()) return;
      handleSetFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deliverySystemSlug, handleSetFullscreen, isFullscreen]);

  const activeSceneMeta = system
    ? (systemScenes.find((s) => s.id === activeScene) ?? systemScenes[0])
    : undefined;
  const activeSceneFile = activeSceneMeta?.file;

  // Fetch scene source on demand only when "Source" tab is active
  React.useEffect(() => {
    if (!system || isFullscreen || stageTab !== "source" || !activeSceneFile) return;
    let active = true;
    setSceneSourceLoading(true);
    fetchPackText(`/packs/${system.slug}/${activeSceneFile}`)
      .then((text) => {
        if (active) {
          setSceneSourceText(text);
          setSceneSourceLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setSceneSourceText("");
          setSceneSourceLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, isFullscreen, stageTab, activeSceneFile]);

  const packFileEntries = React.useMemo(() => {
    if (!system) return [];
    const cjkQuery = cjkEnabled ? "?cjk=1" : "";
    return [
      { path: "SKILL.md", rawUrl: `/packs/${system.slug}/SKILL.md${cjkQuery}` },
      { path: "DESIGN.md", rawUrl: `/packs/${system.slug}/DESIGN.md${cjkQuery}` },
      { path: "tokens.css", rawUrl: `/packs/${system.slug}/tokens.css${cjkQuery}` },
      { path: "tokens.json", rawUrl: `/packs/${system.slug}/tokens.json` },
      { path: "figma-variables.json", rawUrl: `/packs/${system.slug}/figma-variables.json` },
      { path: "pack.json", rawUrl: `/packs/${system.slug}/pack.json` },
      { path: "primitives.tsx", rawUrl: `/packs/${system.slug}/primitives.tsx` },
      ...systemScenes
        .filter((s) => s.id !== "primitives")
        .map((s) => ({
          path: s.file,
          rawUrl: `/packs/${system.slug}/${s.file}`,
        })),
    ];
  }, [system, systemScenes, cjkEnabled]);

  const activePackEntry =
    packFileEntries.find((f) => f.path === selectedPackFile) ?? packFileEntries[0];
  const activePackRawUrl = activePackEntry?.rawUrl;

  // Fetch selected context pack file on demand in Detail view
  React.useEffect(() => {
    if (!system || isFullscreen || !activePackRawUrl) return;
    let active = true;
    setPackFileLoading(true);
    fetchPackText(activePackRawUrl)
      .then((text) => {
        if (active) {
          setPackFileText(text);
          setPackFileLoading(false);
        }
      })
      .catch(() => {
        if (active) {
          setPackFileText("");
          setPackFileLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, [system, isFullscreen, activePackRawUrl]);

  const primaryOfficialLinks = React.useMemo(
    () => (activeManifest ? extractPrimaryOfficialLinks(activeManifest, copy) : []),
    [activeManifest, copy]
  );

  const galleryRoute = expectedKind === "theme" ? "/$lang/themes" : "/$lang";
  const backLabel =
    expectedKind === "theme" ? copy.actions.backToThemes : copy.actions.backToBrands;

  if (!system || !activeSceneMeta) {
    return (
      <AppShell>
        <div className="mx-auto flex max-w-lg flex-col items-center justify-center py-20 text-center">
          <p
            style={{ fontFamily: "var(--tone-font-mono)" }}
            className="text-[11px] tracking-[0.12em] text-[var(--tone-ink-faint)]"
          >
            {copy.notFound.eyebrow}
          </p>
          <h1 className="tone-display-heading mt-3 text-[length:var(--tone-text-2xl)] text-[var(--tone-ink)] sm:text-[length:var(--tone-text-3xl)]">
            {copy.notFound.title}
          </h1>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/$lang"
              params={{ lang: locale }}
              className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {copy.notFound.cta}
            </Link>
            <Link
              to="/$lang/themes"
              params={{ lang: locale }}
              className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] px-4 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
            >
              {copy.notFound.ctaThemes}
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const isTheme = system.kind === "theme";
  const isTone = system.slug === "tone";
  const origin =
    typeof window !== "undefined" ? window.location.origin : "https://tonenote.cherrybook.cc";
  const toneShadcnCmd = `npx shadcn@latest add ${origin}/r/tone/all.json`;
  const routeSegment = isTheme ? "themes" : "brands";
  const iframeSrc = `/${locale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${previewMode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;
  const standalonePreviewHref = `/${locale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${previewMode}`;

  const themeClusterId = isTheme ? getThemeCluster(system.slug) : undefined;
  const taxonomyLabel = isTheme
    ? themeClusterId
      ? (copy.home.themeClusters[themeClusterId] ?? "")
      : ""
    : (copy.home.categories[system.category] ?? system.category);
  const activeModeProvenance = activeManifest?.modeProvenance?.[previewMode];

  const handleCopy = async (key: string, text: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      window.setTimeout(() => setCopiedKey(null), 1500);
    } catch {
      // ignore
    }
  };

  const isDarkHud = previewMode === "dark";
  const primaryBrandOfficial = !isTheme ? primaryOfficialLinks[0] : undefined;
  const modeToggleHint = activeModeProvenance
    ? `${copy.detail.modeShort[previewMode]} · ${copy.detail.modeProvenance[activeModeProvenance]}`
    : copy.detail.modeShort[previewMode];

  /* =========================================================================
   * Default Immersive Fullscreen Stage
   * ========================================================================= */
  if (isFullscreen) {
    return (
      <div className="relative min-h-dvh w-full">
        {viewport !== "desktop" ? (
          <ViewportDeviceFrame
            viewport={viewport}
            mode={previewMode}
            title={system.name[locale]}
            iframeKey={`fs-${viewport}-${iframeSrc}`}
            iframeSrc={iframeSrc}
            iframeTitle={`${system.name[locale]} ${activeSceneMeta.title[locale]} (${viewport === "mobile" ? "390px" : "768px"} preview)`}
          />
        ) : (
          <BrandPreviewFrame
            slug={system.slug}
            fontImportUrls={fontImportUrls}
            sceneId={activeScene}
            mode={previewMode}
            locale={locale}
            cjkEnabled={cjkEnabled}
            contained={false}
            className="min-h-dvh"
          />
        )}

        <PreviewFloatingHud
          systemName={system.name[locale]}
          locale={locale}
          mode={previewMode}
          viewport={viewport}
          scenes={activeManifest?.scenes ?? systemScenes}
          activeScene={activeScene}
          getSceneLabel={(id, title) => getCompactSceneLabel(id, title, locale, 14)}
          galleryRoute={galleryRoute}
          backLabel={backLabel}
          modeHint={modeToggleHint}
          primaryOfficial={
            primaryBrandOfficial
              ? {
                  url: primaryBrandOfficial.url,
                  ariaLabel: `${primaryBrandOfficial.badge}: ${primaryBrandOfficial.display}`,
                  title: `${primaryBrandOfficial.badge} · ${primaryBrandOfficial.display}`,
                }
              : null
          }
          collapsed={hudCollapsed}
          onSetCollapsed={setHudCollapsed}
          onSelectScene={handleSelectScene}
          onToggleMode={() => handleSelectMode(previewMode === "dark" ? "light" : "dark")}
          onSelectViewport={setViewport}
          onToggleLocale={() => setLocale(locale === "zh" ? "en" : "zh")}
          onOpenDelivery={() => openDeliveryFor(system.slug, activeScene)}
          onInspectSpec={() => handleSetFullscreen(false)}
        />
      </div>
    );
  }

  /* =========================================================================
   * Minimized Detail, Design Spec & Source Explorer View
   * ========================================================================= */
  return (
    <AppShell>
      <div className="space-y-12 sm:space-y-14">
        {/* Quiet Editorial Header */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            <Link
              to={galleryRoute}
              params={{ lang: locale }}
              className="tone-focus rounded-[var(--tone-radius-xs)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
            >
              {backLabel}
            </Link>
            {taxonomyLabel ? (
              <>
                <span aria-hidden="true" className="text-[var(--tone-border-strong)]">
                  ·
                </span>
                <span>{taxonomyLabel}</span>
              </>
            ) : null}
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl min-w-0 space-y-2.5">
              <h1 className="tone-display-heading text-3xl text-[var(--tone-ink)] sm:text-4xl">
                {system.name[locale]}
              </h1>

              {primaryOfficialLinks.length > 0 ? (
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 pt-1 text-[length:var(--tone-text-sm)]">
                  {primaryOfficialLinks.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noreferrer"
                      title={link.url}
                      className="tone-focus inline-flex max-w-full items-center gap-1 rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]"
                    >
                      <span className="truncate">{link.display}</span>
                      <ExternalLink className="h-3 w-3 shrink-0 opacity-65" />
                    </a>
                  ))}
                </div>
              ) : null}
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setStageTab("preview");
                  handleSetFullscreen(true);
                }}
                className="tone-surface tone-pressable tone-focus inline-flex h-[var(--tone-control-h)] cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] px-3 text-[length:var(--tone-text-caption)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{copy.actions.fullscreen}</span>
              </button>

              <button
                type="button"
                onClick={() => openDeliveryFor(system.slug, activeScene)}
                className="tone-pressable tone-focus inline-flex h-[var(--tone-control-h)] cursor-pointer items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-caption)] font-medium text-[var(--tone-ink-on-primary)] shadow-[var(--tone-shadow-xs)] hover:bg-[var(--tone-primary-hover)]"
              >
                {copy.actions.useWithAi}
              </button>
            </div>
          </div>

          {isTone ? (
            <div
              role="region"
              aria-label={copy.detail.toneQuickInstallLabel}
              className="tone-card flex flex-col gap-3 p-3.5 lg:flex-row lg:items-center lg:justify-between"
            >
              <div className="flex min-w-0 flex-1 items-center justify-between gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-3 py-2">
                <div className="flex min-w-0 items-center gap-2">
                  <Terminal className="h-3.5 w-3.5 shrink-0 text-[var(--tone-ink-muted)]" />
                  <code
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="truncate text-xs text-[var(--tone-ink)]"
                  >
                    {toneShadcnCmd}
                  </code>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("tone-shadcn-all", toneShadcnCmd)}
                  className="tone-surface tone-pressable tone-focus inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                >
                  {copiedKey === "tone-shadcn-all" ? (
                    <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                  ) : (
                    <Copy className="h-3 w-3" />
                  )}
                  <span>
                    {copiedKey === "tone-shadcn-all" ? copy.actions.copied : copy.actions.copy}
                  </span>
                </button>
              </div>

              <div className="flex shrink-0 flex-wrap items-center gap-1.5">
                <a
                  href="/r/tone/llms.txt"
                  target="_blank"
                  rel="noreferrer"
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                >
                  <span>llms.txt</span>
                  <ExternalLink className="h-3 w-3 text-[var(--tone-ink-faint)]" />
                </a>

                <span
                  aria-hidden="true"
                  className="mx-0.5 hidden h-4 w-px bg-[var(--tone-border-strong)] sm:block"
                />

                {TONE_DETAIL_NATIVE_LINKS.map((item) => (
                  <a
                    key={item.file}
                    href={`/r/tone/native/${item.file}`}
                    target="_blank"
                    rel="noreferrer"
                    title={item.file}
                    className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center gap-1 rounded-[var(--tone-radius-md)] px-2.5 text-[11px] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
                  >
                    <span>{item.label}</span>
                    <ExternalLink className="h-3 w-3 text-[var(--tone-ink-faint)]" />
                  </a>
                ))}
              </div>
            </div>
          ) : null}
        </section>

        {/* Single-Row Stage Toolbar + Framed Interactive Stage */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] pb-3">
            {/* Compact Non-Wrapping Scene Tabs */}
            <LayoutGroup id={`detail-scenes-${system.slug}`}>
              <div
                role="tablist"
                aria-label={locale === "zh" ? "示例场景" : "Example scenes"}
                className="tone-no-scrollbar tone-scroll-fade-r relative flex min-w-0 items-center gap-1 overflow-x-auto"
              >
                {systemScenes.map((scene) => {
                  const active = scene.id === activeScene;
                  const fullScene = activeManifest?.scenes.find((item) => item.id === scene.id);
                  const fullTitle = scene.title[locale];
                  const compactLabel = getCompactSceneLabel(scene.id, fullTitle, locale, 16);
                  const tooltip = fullScene?.summary[locale]
                    ? `${fullTitle} — ${fullScene.summary[locale]}`
                    : fullTitle;
                  return (
                    <button
                      key={scene.id}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      title={tooltip}
                      onClick={() => handleSelectScene(scene.id)}
                      className={[
                        "tone-focus relative max-w-[144px] shrink-0 cursor-pointer truncate rounded-[var(--tone-radius-pill)] px-3 py-1.5 text-[length:var(--tone-text-sm)] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {active ? (
                        <motion.span
                          layoutId={`detail-scene-pill-${system.slug}`}
                          transition={TONE_SPRING_SNAPPY}
                          className="pointer-events-none absolute inset-0 rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)]"
                        />
                      ) : null}
                      <span className="relative z-10">{compactLabel}</span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>

            {/* Right Controls */}
            <div className="flex shrink-0 flex-wrap items-center gap-2 text-[length:var(--tone-text-sm)]">
              <div className="flex items-center gap-0.5" role="group" aria-label="Color mode">
                <button
                  type="button"
                  onClick={() => handleSelectMode("light")}
                  aria-label="Light preview mode"
                  aria-pressed={previewMode === "light"}
                  title={copy.detail.modeShort.light}
                  className={[
                    "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] p-1.5 transition-colors duration-[var(--tone-dur-micro)]",
                    previewMode === "light"
                      ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectMode("dark")}
                  aria-label="Dark preview mode"
                  aria-pressed={previewMode === "dark"}
                  title={copy.detail.modeShort.dark}
                  className={[
                    "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] p-1.5 transition-colors duration-[var(--tone-dur-micro)]",
                    previewMode === "dark"
                      ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <Moon className="h-3.5 w-3.5" />
                </button>
              </div>

              {stageTab === "preview" ? (
                <div
                  className="hidden items-center gap-0.5 sm:flex"
                  role="group"
                  aria-label="Viewport"
                >
                  {(
                    [
                      { id: "desktop", icon: Monitor, label: copy.detail.viewportDesktop },
                      { id: "tablet", icon: Tablet, label: copy.detail.viewportTablet },
                      { id: "mobile", icon: Smartphone, label: copy.detail.viewportMobile },
                    ] as const
                  ).map(({ id, icon: Icon, label }) => (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setViewport(id)}
                      aria-label={label}
                      aria-pressed={viewport === id}
                      title={label}
                      className={[
                        "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] p-1.5 transition-colors duration-[var(--tone-dur-micro)]",
                        viewport === id
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  ))}

                  {viewport === "desktop" ? (
                    <button
                      type="button"
                      onClick={() => setStageExpanded((prev) => !prev)}
                      aria-label={stageExpanded ? copy.actions.fitStage : copy.actions.expandStage}
                      aria-pressed={stageExpanded}
                      title={stageExpanded ? copy.actions.fitStage : copy.actions.expandStage}
                      className={[
                        "tone-focus tone-pressable cursor-pointer rounded-[var(--tone-radius-sm)] p-1.5 transition-colors duration-[var(--tone-dur-micro)]",
                        stageExpanded
                          ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {stageExpanded ? (
                        <Minimize2 className="h-3.5 w-3.5" />
                      ) : (
                        <Maximize2 className="h-3.5 w-3.5" />
                      )}
                    </button>
                  ) : null}

                  <a
                    href={standalonePreviewHref}
                    target="_blank"
                    rel="noreferrer"
                    aria-label={copy.actions.openStandalonePreview}
                    title={copy.actions.openStandalonePreview}
                    className="tone-focus rounded-[var(--tone-radius-sm)] p-1.5 text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => setCjkEnabled(!cjkEnabled)}
                aria-pressed={cjkEnabled}
                title={copy.detail.cjkLabel}
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className={[
                  "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] border px-2 py-1 text-[10px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  cjkEnabled
                    ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                    : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {copy.detail.cjkShort}
              </button>

              <div
                role="tablist"
                aria-label={locale === "zh" ? "视图切换" : "Stage mode"}
                className="flex items-center gap-3 sm:border-l sm:border-[var(--tone-border)] sm:pl-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageTab === "preview"}
                  onClick={() => setStageTab("preview")}
                  className={[
                    "tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    stageTab === "preview"
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {copy.detail.preview}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageTab === "source"}
                  onClick={() => setStageTab("source")}
                  className={[
                    "tone-focus cursor-pointer rounded-[var(--tone-radius-xs)] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                    stageTab === "source"
                      ? "text-[var(--tone-ink)]"
                      : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {copy.detail.source}
                </button>
              </div>
            </div>
          </div>

          {/* Preview Stage OR Source Code */}
          {stageTab === "preview" ? (
            <div className="tone-card overflow-clip">
              {viewport !== "desktop" ? (
                <div
                  data-tone-mode={isDarkHud ? "dark" : "light"}
                  style={{ backgroundColor: "var(--tone-bg-recessed)" }}
                  className="flex justify-center px-4 py-7 transition-colors duration-[var(--tone-dur-control)]"
                >
                  <div
                    className={[
                      "max-w-full overflow-hidden border border-[var(--tone-border-strong)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-lg)]",
                      viewport === "mobile"
                        ? "w-[390px] rounded-[28px]"
                        : "w-[768px] rounded-[20px]",
                    ].join(" ")}
                  >
                    <div
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="tone-tabular flex items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2 text-[10px] text-[var(--tone-ink-faint)]"
                    >
                      <span>{activeSceneMeta.title[locale]}</span>
                      <span>{viewport === "mobile" ? "390px" : "768px"}</span>
                    </div>
                    <iframe
                      key={`${viewport}-${iframeSrc}`}
                      src={iframeSrc}
                      title={`${system.name[locale]} ${activeSceneMeta.title[locale]} (${viewport === "mobile" ? "390px" : "768px"} preview)`}
                      className="block h-[760px] w-full border-0"
                    />
                  </div>
                </div>
              ) : (
                <div
                  className={
                    stageExpanded
                      ? "w-full overflow-x-clip"
                      : "max-h-[760px] w-full overflow-x-clip overflow-y-auto"
                  }
                >
                  <BrandPreviewFrame
                    slug={system.slug}
                    fontImportUrls={fontImportUrls}
                    sceneId={activeScene}
                    mode={previewMode}
                    locale={locale}
                    cjkEnabled={cjkEnabled}
                    contained={true}
                  />
                </div>
              )}
            </div>
          ) : (
            <div className="tone-card overflow-hidden">
              <div className="flex items-center justify-between border-b border-[var(--tone-border)] px-5 py-3 text-xs">
                <span
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className="text-[var(--tone-ink-muted)]"
                >
                  {activeSceneMeta.file}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={`/packs/${system.slug}/${activeSceneMeta.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="tone-focus rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                  >
                    {copy.actions.openRaw}
                  </a>
                  <button
                    type="button"
                    disabled={sceneSourceLoading || !sceneSourceText}
                    onClick={() => handleCopy("scene-source", sceneSourceText)}
                    className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] font-medium text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    {copiedKey === "scene-source" ? (
                      <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>
                      {copiedKey === "scene-source" ? copy.actions.copied : copy.actions.copy}
                    </span>
                  </button>
                </div>
              </div>
              <pre
                style={{ fontFamily: "var(--tone-font-mono)" }}
                className="max-h-[620px] overflow-auto bg-[var(--tone-bg-subtle)] p-6 text-xs leading-relaxed text-[var(--tone-ink-secondary)]"
              >
                {sceneSourceLoading ? copy.detail.loadingSource : sceneSourceText}
              </pre>
            </div>
          )}
        </section>

        {/* Visual Design Spec & Token Anatomy */}
        <DesignSpecAnatomySection
          kind={system.kind}
          swatches={activeManifest?.swatches ?? system.swatches}
          manifest={activeManifest}
          extractedTokens={extractedTokens}
          tokensLoading={tokensLoading}
          previewMode={previewMode}
          onSelectMode={handleSelectMode}
          copy={copy}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        {/* Provenance & Official References */}
        <SystemProvenanceCard
          kind={system.kind}
          openSource={activeManifest?.openSource}
          references={activeManifest?.references}
          referenceUrls={activeManifest?.attribution.referenceUrls}
          copy={copy}
        />

        {/* Context Pack Explorer */}
        {activePackEntry ? (
          <section className="space-y-4 border-t border-[var(--tone-border)] pt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                {copy.detail.contextTitle}
              </h2>

              <label className="flex cursor-pointer items-center gap-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:text-[var(--tone-ink)]">
                <input
                  type="checkbox"
                  checked={cjkEnabled}
                  onChange={(e) => setCjkEnabled(e.target.checked)}
                  className="accent-[var(--tone-accent)]"
                />
                <span>{copy.detail.cjkLabel}</span>
              </label>
            </div>

            <div className="tone-card grid overflow-hidden lg:grid-cols-[220px_1fr]">
              <aside className="space-y-1 border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-3 lg:border-r lg:border-b-0">
                {packFileEntries.map((file) => {
                  const active = file.path === activePackEntry.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setSelectedPackFile(file.path)}
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className={[
                        "tone-focus tone-pressable flex w-full cursor-pointer items-center rounded-[var(--tone-radius-md)] px-3 py-2 text-left text-xs transition-colors duration-[var(--tone-dur-micro)]",
                        active
                          ? "bg-[var(--tone-primary)] font-medium text-[var(--tone-ink-on-primary)]"
                          : "text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      <span className="truncate">{file.path}</span>
                    </button>
                  );
                })}
              </aside>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--tone-border)] px-5 py-3 text-xs">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className="truncate text-[var(--tone-ink-muted)]"
                    >
                      {system.slug}/{activePackEntry.path}
                    </span>
                    {!packFileLoading && packFileText ? (
                      <span
                        style={{ fontFamily: "var(--tone-font-mono)" }}
                        className="tone-tabular hidden shrink-0 text-[10px] text-[var(--tone-ink-faint)] sm:inline"
                      >
                        {packFileText.split("\n").length} lines ·{" "}
                        {(packFileText.length / 1024).toFixed(1)} KB
                      </span>
                    ) : null}
                  </div>
                  <div className="flex shrink-0 items-center gap-3.5">
                    <button
                      type="button"
                      onClick={() => setPackWrapLines((prev) => !prev)}
                      aria-pressed={packWrapLines}
                      style={{ fontFamily: "var(--tone-font-mono)" }}
                      className={[
                        "tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] border px-2 py-0.5 text-[10px] transition-colors duration-[var(--tone-dur-micro)]",
                        packWrapLines
                          ? "border-[var(--tone-primary)] bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                          : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink-muted)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {packWrapLines ? copy.actions.wrapLines : copy.actions.nowrapLines}
                    </button>
                    <a
                      href={activePackEntry.rawUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="tone-focus rounded-[var(--tone-radius-xs)] text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
                    >
                      {copy.actions.openRaw}
                    </a>
                    <button
                      type="button"
                      disabled={packFileLoading || !packFileText}
                      onClick={() => handleCopy("pack-file", packFileText)}
                      className="tone-focus inline-flex cursor-pointer items-center gap-1 rounded-[var(--tone-radius-xs)] font-medium text-[var(--tone-ink)] disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {copiedKey === "pack-file" ? (
                        <Check className="h-3 w-3 text-[var(--tone-success-ink)]" />
                      ) : (
                        <Copy className="h-3 w-3" />
                      )}
                      <span>
                        {copiedKey === "pack-file" ? copy.actions.copied : copy.actions.copy}
                      </span>
                    </button>
                  </div>
                </div>
                <pre
                  style={{ fontFamily: "var(--tone-font-mono)" }}
                  className={[
                    "max-h-[460px] overflow-auto bg-[var(--tone-bg-subtle)] p-5 text-[11.5px] leading-[1.65] text-[var(--tone-ink-secondary)]",
                    packWrapLines ? "break-words whitespace-pre-wrap" : "whitespace-pre",
                  ].join(" ")}
                >
                  {packFileLoading ? copy.detail.loadingSource : packFileText}
                </pre>
              </div>
            </div>
          </section>
        ) : null}

        {/* Same-Gallery Related Recommendations */}
        {(() => {
          const related = getRelatedSystems(system.slug, tonenoteGalleryIndex.systems, 3);
          if (related.length === 0) return null;
          const relRoute = isTheme ? "/$lang/themes/$slug" : "/$lang/brands/$slug";
          return (
            <section className="space-y-5 border-t border-[var(--tone-border)] pt-12">
              <h2 className="text-[length:var(--tone-text-base)] font-semibold tracking-[-0.015em] text-[var(--tone-ink)]">
                {isTheme ? copy.detail.relatedThemeTitle : copy.detail.relatedBrandTitle}
              </h2>

              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((rel) => (
                  <Link
                    key={rel.slug}
                    to={relRoute}
                    params={{ lang: locale, slug: rel.slug }}
                    className="tone-card tone-hover-card tone-focus group flex flex-col justify-between gap-4 p-5"
                  >
                    <div className="flex items-center gap-1.5">
                      {rel.swatches.slice(0, 4).map((sw) => (
                        <span
                          key={sw.label}
                          style={{ backgroundColor: sw.hex }}
                          className="h-2.5 w-2.5 rounded-full border border-[var(--tone-border-strong)]"
                        />
                      ))}
                    </div>

                    <span className="block text-[length:var(--tone-text-base)] font-medium text-[var(--tone-ink)] transition-opacity duration-[var(--tone-dur-micro)] group-hover:opacity-75">
                      {rel.name[locale]}
                    </span>
                  </Link>
                ))}
              </div>
            </section>
          );
        })()}
      </div>
    </AppShell>
  );
}
