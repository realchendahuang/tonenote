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
  type SystemSceneMeta,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
  BookOpen,
  Check,
  ChevronDown,
  ChevronUp,
  Copy,
  ExternalLink,
  FileText,
  GitBranch,
  Globe,
  Landmark,
  Layers,
  LayoutPanelTop,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Package,
  Play,
  Scale,
  ShieldCheck,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
  Sun,
  Tablet,
} from "lucide-react";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { BrandPreviewFrame, injectBrandFonts } from "@/components/brand-preview-frame";
import { getGalleryCopy } from "@/lib/i18n";
import {
  DEFAULT_SYSTEM_SCENES,
  fetchPackText,
  getCachedSystemManifest,
  loadSystemManifest,
} from "@/lib/pack-client";
import {
  getDefaultComparePartner,
  getRelatedSystems,
  getThemeCluster,
} from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type StageViewport = "desktop" | "tablet" | "mobile";

const EMPTY_FONT_IMPORT_URLS: readonly string[] = [];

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
  compact = false,
}: {
  level?: ModeProvenanceLevel;
  copy: ReturnType<typeof getGalleryCopy>;
  compact?: boolean;
}) {
  if (!level) return null;
  const toneClass =
    level === "official"
      ? "border-emerald-900/12 bg-emerald-50/80 text-emerald-900"
      : level === "extrapolated"
        ? "border-amber-900/15 bg-amber-50/80 text-amber-900"
        : "border-[var(--gallery-border)] bg-[var(--gallery-subtle)] text-[var(--gallery-muted)]";

  return (
    <span
      className={[
        "inline-flex items-center rounded-full border font-medium whitespace-nowrap",
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[10px]",
        toneClass,
      ].join(" ")}
    >
      {copy.detail.modeProvenance[level]}
    </span>
  );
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
    <div className="space-y-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-3">
      <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
        <span className="text-[var(--gallery-muted)]">{copy.detail.motionDemoHint}</span>
        <div className="flex items-center gap-2">
          <span className="font-mono text-[10px] text-[var(--gallery-faint)]">
            {durationMs}ms · {bezier.replace("cubic-bezier", "cb")}
          </span>
          <button
            type="button"
            onClick={() => setShifted((prev) => !prev)}
            className="inline-flex items-center gap-1 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            <Play className="h-2.5 w-2.5" />
            <span>{copy.detail.motionReplay}</span>
          </button>
        </div>
      </div>

      <button
        type="button"
        onClick={() => setShifted((prev) => !prev)}
        onMouseEnter={() => setShifted(true)}
        onMouseLeave={() => setShifted(false)}
        aria-label={copy.detail.motionReplay}
        className="relative flex h-9 w-full items-center overflow-hidden rounded-[9px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none"
      >
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-3 h-px bg-[var(--gallery-border-strong)]"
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
          className="absolute z-10 h-4 w-8 rounded-full shadow-sm ring-1 ring-black/10"
        />
      </button>
    </div>
  );
}

function DesignSpecAnatomySection({
  systemSlug,
  kind,
  swatches,
  manifest,
  extractedTokens,
  tokensLoading,
  previewMode,
  onSelectMode,
  locale,
  copy,
  copiedKey,
  onCopy,
}: {
  systemSlug: string;
  kind: SystemKind;
  swatches: readonly { label: string; hex: string }[];
  manifest: SystemManifest | null;
  extractedTokens: ExtractedBrandTokens | null;
  tokensLoading: boolean;
  previewMode: ColorMode;
  onSelectMode: (mode: ColorMode) => void;
  locale: Locale;
  copy: ReturnType<typeof getGalleryCopy>;
  copiedKey: string | null;
  onCopy: (key: string, text: string) => void;
}) {
  const isTheme = kind === "theme";
  const activePalette = extractedTokens ? extractedTokens[previewMode] : null;
  const activeModeProvenance = manifest?.modeProvenance?.[previewMode];
  const traits = manifest?.signatureTraits[locale] ?? [];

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

  const specimenBg = activePalette?.background ?? (previewMode === "dark" ? "#111112" : "#ffffff");
  const specimenSurface = activePalette?.card ?? (previewMode === "dark" ? "#19191b" : "#f7f7f5");
  const specimenFg = activePalette?.foreground ?? (previewMode === "dark" ? "#f5f5f4" : "#111110");
  const specimenMuted =
    activePalette?.mutedForeground ?? (previewMode === "dark" ? "#a1a1aa" : "#686660");
  const specimenBorder =
    activePalette?.border ??
    (previewMode === "dark" ? "rgba(255,255,255,0.12)" : "rgba(17,17,16,0.1)");
  const specimenPrimary = activePalette?.primary ?? swatches[0]?.hex ?? "#111110";
  const specimenPrimaryFg =
    activePalette?.primaryForeground ?? pickReadableForeground(specimenPrimary);

  return (
    <section
      aria-labelledby="spec-anatomy-heading"
      className="space-y-6 border-t border-[var(--gallery-border)] pt-10"
    >
      {/* Section Header */}
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div className="space-y-1">
          <h2
            id="spec-anatomy-heading"
            className="text-base font-medium tracking-[-0.015em] text-[var(--gallery-ink)]"
          >
            {copy.detail.specSectionTitle}
          </h2>
          <p className="max-w-2xl text-xs leading-relaxed text-[var(--gallery-muted)]">
            {copy.detail.specSectionSubtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <div
            role="group"
            aria-label="Inspect color mode"
            className="inline-flex items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-0.5 text-[11px]"
          >
            {(["light", "dark"] as const).map((m) => {
              const active = previewMode === m;
              return (
                <button
                  key={m}
                  type="button"
                  aria-pressed={active}
                  onClick={() => onSelectMode(m)}
                  className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 font-medium transition-colors ${
                    active
                      ? "bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {m === "light" ? <Sun className="h-3 w-3" /> : <Moon className="h-3 w-3" />}
                  <span>{copy.detail.modeShort[m]}</span>
                </button>
              );
            })}
          </div>

          {!isTheme ? <ModeProvenanceBadge level={activeModeProvenance} copy={copy} /> : null}

          <Link
            to="/$lang/playground"
            params={{ lang: locale }}
            search={{ base: systemSlug, mode: previewMode }}
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 text-[11px] font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
          >
            <SlidersHorizontal className="h-3 w-3" />
            <span>{copy.actions.openPlayground}</span>
          </Link>
        </div>
      </div>

      {/* A. Signature Design Grammar */}
      {traits.length > 0 ? (
        <div className="space-y-3 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5">
          <h3 className="text-xs font-medium tracking-tight text-[var(--gallery-ink)]">
            {isTheme ? copy.detail.themeTraitsTitle : copy.detail.brandTraitsTitle}
          </h3>
          <ol className="grid gap-3 md:grid-cols-2">
            {traits.map((trait, index) => (
              <li
                key={trait}
                className="flex items-start gap-3 rounded-[12px] border border-[var(--gallery-border)]/80 bg-[var(--gallery-bg)]/70 px-3.5 py-3 text-xs leading-relaxed text-[var(--gallery-secondary)]"
              >
                <span className="mt-0.5 shrink-0 font-mono text-[10px] font-medium text-[var(--gallery-faint)]">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>{trait}</span>
              </li>
            ))}
          </ol>
        </div>
      ) : null}

      {/* B. Color Palette, Semantic Roles & WCAG Contrast */}
      <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <h3 className="text-xs font-medium tracking-tight text-[var(--gallery-ink)]">
            {isTheme ? copy.detail.themePaletteTitle : copy.detail.paletteTitle}
          </h3>
          <span className="font-mono text-[10px] tracking-[0.06em] text-[var(--gallery-faint)] uppercase">
            {copy.detail.curatedSwatchesLabel} · {swatches.length}
          </span>
        </div>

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
                className="group flex flex-col overflow-hidden rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-left transition-colors hover:border-[var(--gallery-border-strong)] focus-visible:ring-2 focus-visible:ring-[var(--gallery-ink)] focus-visible:outline-none"
              >
                <div
                  style={{ backgroundColor: sw.hex, color: inkOnSwatch }}
                  className="relative flex h-14 w-full items-end justify-between p-2 ring-1 ring-black/8 ring-inset"
                >
                  <span className="font-mono text-[10px] font-medium opacity-75">Aa</span>
                  <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-black/10 opacity-75 transition-opacity group-hover:opacity-100">
                    {isCopied ? <Check className="h-3 w-3" /> : <Copy className="h-2.5 w-2.5" />}
                  </span>
                </div>
                <div className="space-y-0.5 px-2.5 py-2">
                  <p className="truncate text-[11px] font-medium text-[var(--gallery-ink)]">
                    {sw.label}
                  </p>
                  <p className="font-mono text-[10px] text-[var(--gallery-muted)]">
                    {isCopied ? copy.actions.copied : sw.hex.toUpperCase()}
                  </p>
                </div>
              </button>
            );
          })}
        </div>

        {/* Semantic Mode Roles + WCAG 2.1 Audit */}
        {tokensLoading && !activePalette ? (
          <p className="border-t border-[var(--gallery-border)] pt-4 font-mono text-[11px] text-[var(--gallery-muted)]">
            {copy.detail.loadingTokens}
          </p>
        ) : activePalette ? (
          <div className="grid gap-4 border-t border-[var(--gallery-border)] pt-5 lg:grid-cols-[1.25fr_1fr]">
            {/* Semantic Roles */}
            <div className="space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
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
                      className="group flex min-w-0 items-center gap-2 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2.5 py-2 text-left transition-colors hover:border-[var(--gallery-border-strong)] hover:bg-[var(--gallery-subtle)]"
                    >
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: item.value }}
                        className="h-5 w-5 shrink-0 rounded-[5px] border border-black/15"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-[10px] text-[var(--gallery-muted)]">
                          {item.label}
                        </p>
                        <p className="truncate font-mono text-[10px] font-medium text-[var(--gallery-ink)]">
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
                <span className="font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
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
                  const badgeTone = row.audit.passesAA
                    ? "border-emerald-900/15 bg-emerald-50/85 text-emerald-900"
                    : row.audit.passesAALarge
                      ? "border-amber-900/15 bg-amber-50/85 text-amber-900"
                      : "border-rose-900/15 bg-rose-50/80 text-rose-900";
                  return (
                    <div
                      key={row.key}
                      className="flex items-center justify-between gap-3 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 py-1.5 text-xs"
                    >
                      <div className="flex min-w-0 items-center gap-2.5">
                        <span
                          style={{ backgroundColor: row.bg, color: row.fg }}
                          className="inline-flex h-6 w-8 shrink-0 items-center justify-center rounded-[6px] border border-black/15 font-sans text-[11px] font-semibold"
                        >
                          Aa
                        </span>
                        <span className="truncate text-[11px] text-[var(--gallery-secondary)]">
                          {row.label}
                        </span>
                      </div>
                      <div className="flex shrink-0 items-center gap-2">
                        <span className="font-mono text-[11px] text-[var(--gallery-ink)] tabular-nums">
                          {row.audit.formatted}
                        </span>
                        <span
                          className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-medium ${badgeTone}`}
                        >
                          {badgeLabel}
                        </span>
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
      <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div>
            <h3 className="text-xs font-medium tracking-tight text-[var(--gallery-ink)]">
              {copy.detail.typographySpecimenTitle}
            </h3>
            <p className="mt-0.5 text-[11px] text-[var(--gallery-muted)]">
              {copy.detail.typographySpecimenSubtitle}
            </p>
          </div>
          {extractedTokens ? (
            <span className="font-mono text-[10px] text-[var(--gallery-faint)]">
              {primaryFontFamily(extractedTokens.typography.display)} ·{" "}
              {primaryFontFamily(extractedTokens.typography.sans)} ·{" "}
              {primaryFontFamily(extractedTokens.typography.mono)}
            </span>
          ) : null}
        </div>

        {extractedTokens ? (
          <div
            style={{
              backgroundColor: specimenBg,
              color: specimenFg,
              borderColor: specimenBorder,
            }}
            className="divide-y overflow-hidden rounded-[14px] border"
          >
            {/* Display Specimen */}
            <div style={{ borderColor: specimenBorder }} className="space-y-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: specimenMuted }}
                  className="font-mono text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeDisplayLabel} ·{" "}
                  {primaryFontFamily(extractedTokens.typography.display)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-display", extractedTokens.typography.display)}
                  style={{ borderColor: specimenBorder, color: specimenMuted }}
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-opacity hover:opacity-80"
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
                  style={{ color: specimenMuted }}
                  className="font-mono text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeBodyLabel} · {primaryFontFamily(extractedTokens.typography.sans)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-sans", extractedTokens.typography.sans)}
                  style={{ borderColor: specimenBorder, color: specimenMuted }}
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-opacity hover:opacity-80"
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
                className="max-w-3xl text-sm leading-relaxed"
              >
                {copy.detail.typeSampleBody}
              </p>
            </div>

            {/* Monospace Specimen */}
            <div style={{ borderColor: specimenBorder }} className="space-y-2 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span
                  style={{ color: specimenMuted }}
                  className="font-mono text-[10px] tracking-[0.08em] uppercase"
                >
                  {copy.detail.typeMonoLabel} · {primaryFontFamily(extractedTokens.typography.mono)}
                </span>
                <button
                  type="button"
                  onClick={() => onCopy("font-mono", extractedTokens.typography.mono)}
                  style={{ borderColor: specimenBorder, color: specimenMuted }}
                  className="inline-flex items-center gap-1 rounded-full border px-2 py-0.5 font-mono text-[10px] transition-opacity hover:opacity-80"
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
                className="overflow-x-auto text-xs whitespace-nowrap tabular-nums"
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
                <tr className="border-b border-[var(--gallery-border)] text-[var(--gallery-muted)]">
                  <th className="py-2 pr-6 font-medium">{copy.detail.colReference}</th>
                  <th className="py-2 pr-6 font-medium">{copy.detail.colImplementation}</th>
                  <th className="py-2 font-medium">{copy.detail.colRationale}</th>
                </tr>
              </thead>
              <tbody>
                {manifest.attribution.fontStrategy.map((row) => {
                  const copyId = `font-row-${row.reference}`;
                  const isCopied = copiedKey === copyId;
                  return (
                    <tr
                      key={row.reference}
                      className="border-b border-[var(--gallery-border)]/70 last:border-b-0"
                    >
                      <td className="py-2.5 pr-6 font-medium text-[var(--gallery-ink)]">
                        {row.reference}
                      </td>
                      <td className="py-2.5 pr-6">
                        <button
                          type="button"
                          onClick={() => onCopy(copyId, row.implementation)}
                          title={copy.actions.copy}
                          className="group inline-flex max-w-sm items-center gap-1.5 text-left font-mono text-[11px] text-[var(--gallery-secondary)] transition-colors hover:text-[var(--gallery-ink)]"
                        >
                          <span className="truncate">{row.implementation}</span>
                          {isCopied ? (
                            <Check className="h-3 w-3 shrink-0 text-emerald-700" />
                          ) : (
                            <Copy className="h-3 w-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-65" />
                          )}
                        </button>
                      </td>
                      <td className="py-2.5 text-[var(--gallery-muted)]">{row.rationale}</td>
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
          <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5">
            <h3 className="text-xs font-medium tracking-tight text-[var(--gallery-ink)]">
              {copy.detail.geometrySurfaceTitle}
            </h3>

            {/* Radius Scale Visual Tiles */}
            <div className="space-y-2.5">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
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
                      className="flex flex-col items-center gap-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2 py-3 text-center transition-colors hover:border-[var(--gallery-border-strong)]"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          borderRadius: item.value,
                          backgroundColor: specimenSurface,
                          borderColor: specimenBorder,
                        }}
                        className="flex h-10 w-10 items-center justify-center border shadow-xs"
                      >
                        <span
                          style={{ backgroundColor: specimenPrimary }}
                          className="h-2 w-2 rounded-full"
                        />
                      </span>
                      <div className="space-y-0.5">
                        <p className="text-[10px] text-[var(--gallery-muted)]">{item.label}</p>
                        <p className="font-mono text-[10px] font-medium text-[var(--gallery-ink)]">
                          {isCopied ? copy.actions.copied : item.value}
                        </p>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Live Surface & Shadow Ladder */}
            <div className="space-y-2.5 border-t border-[var(--gallery-border)] pt-4">
              <span className="block font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-muted)] uppercase">
                {copy.detail.surfaceLadderLabel} ({previewMode})
              </span>
              <div
                style={{
                  backgroundColor: activePalette.background,
                  borderColor: activePalette.border,
                  color: activePalette.foreground,
                }}
                className="rounded-[14px] border p-4"
              >
                <div className="mb-2.5 flex items-center justify-between font-mono text-[10px]">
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
                  <div className="mb-3 flex items-center justify-between font-mono text-[10px]">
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
                        style={{ color: activePalette.mutedForeground }}
                        className="truncate font-mono text-[10px]"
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
          <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5">
            <h3 className="text-xs font-medium tracking-tight text-[var(--gallery-ink)]">
              {copy.detail.iconMotionTitle}
            </h3>

            {manifest.iconStrategy ? (
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3.5 py-2.5">
                  <div className="flex items-center gap-3 text-[var(--gallery-ink)]">
                    <Sparkles className="h-4 w-4" strokeWidth={manifest.iconStrategy.strokeWidth} />
                    <Layers className="h-4 w-4" strokeWidth={manifest.iconStrategy.strokeWidth} />
                    <ShieldCheck
                      className="h-4 w-4"
                      strokeWidth={manifest.iconStrategy.strokeWidth}
                    />
                    <span className="h-3.5 w-px bg-[var(--gallery-border-strong)]" />
                    <span className="font-mono text-[11px] font-medium">
                      {manifest.iconStrategy.strokeWidth}px
                    </span>
                  </div>
                  <span className="text-[10px] text-[var(--gallery-muted)]">
                    {copy.detail.strokePreviewLabel}
                  </span>
                </div>

                <dl className="space-y-2 text-xs">
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.iconLibrary}</dt>
                    <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                      {manifest.iconStrategy.library} ({manifest.iconStrategy.sizeScale})
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.iconActive}</dt>
                    <dd className="text-[var(--gallery-secondary)]">
                      {manifest.iconStrategy.activeTreatment}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.iconSpot}</dt>
                    <dd className="text-[var(--gallery-secondary)]">
                      {manifest.iconStrategy.spotIllustration}
                    </dd>
                  </div>
                </dl>
              </div>
            ) : null}

            {manifest.motionSignature ? (
              <div className="space-y-3 border-t border-[var(--gallery-border)] pt-4">
                <MotionCurveDemo
                  primaryCurve={manifest.motionSignature.primaryCurve}
                  durationScale={manifest.motionSignature.durationScale}
                  accentColor={specimenPrimary}
                  copy={copy}
                />

                <dl className="space-y-2 text-xs">
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.motionPersonality}</dt>
                    <dd className="font-medium text-[var(--gallery-ink)]">
                      {manifest.motionSignature.personality[locale]}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.motionCurves}</dt>
                    <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                      {manifest.motionSignature.primaryCurve}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.motionDuration}</dt>
                    <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                      {manifest.motionSignature.durationScale}
                    </dd>
                  </div>
                  <div className="grid grid-cols-[100px_1fr] gap-3">
                    <dt className="text-[var(--gallery-muted)]">{copy.detail.motionRestraint}</dt>
                    <dd className="text-[var(--gallery-secondary)]">
                      {manifest.motionSignature.restraintRule}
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
  inspiredBy,
  disclaimer,
  locale,
  copy,
}: {
  kind: SystemKind;
  openSource?: SystemOpenSourceProvenance;
  references?: SystemReferenceLink[];
  referenceUrls?: string[];
  inspiredBy?: string;
  disclaimer?: string;
  locale: Locale;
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

  if (
    !openSource &&
    !hasStructuredRefs &&
    extraFallbackRefs.length === 0 &&
    !inspiredBy &&
    !(kind === "brand" && disclaimer)
  ) {
    return null;
  }

  const isTheme = kind === "theme";
  const repoInfo = openSource ? parseRepoDisplay(openSource.repoUrl) : null;

  const heading = isTheme
    ? openSource
      ? copy.detail.themeProvenanceTitle
      : copy.detail.themeInspirationTitle
    : copy.detail.provenanceTitle;

  const subtitle = isTheme
    ? openSource
      ? (openSource.note?.[locale] ?? copy.detail.themeProvenanceSubtitle)
      : copy.detail.themeInspirationSubtitle
    : (openSource?.note?.[locale] ??
      (openSource
        ? copy.detail.provenanceSubtitle
        : copy.detail.provenanceReferenceFallbackSubtitle));

  const inspiredLabel = isTheme
    ? copy.detail.themeInspiredByLabel
    : copy.detail.provenanceInspiredByLabel;

  return (
    <section
      aria-labelledby="provenance-heading"
      className="space-y-4 border-t border-[var(--gallery-border)] pt-10"
    >
      <div className="space-y-5 rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h2
              id="provenance-heading"
              className="text-sm font-medium tracking-tight text-[var(--gallery-ink)]"
            >
              {heading}
            </h2>
            <p className="max-w-2xl text-xs leading-relaxed text-[var(--gallery-muted)]">
              {subtitle}
            </p>
          </div>

          {openSource ? (
            <div className="flex flex-wrap items-center gap-2">
              <span
                title={copy.detail.provenanceSpdxLabel}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-bg)] px-2.5 py-1 font-mono text-[11px] font-medium text-[var(--gallery-ink)]"
              >
                <Scale className="h-3 w-3 text-[var(--gallery-muted)]" />
                <span>{openSource.spdx}</span>
              </span>

              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)] px-2.5 py-1 text-[11px] font-medium text-[var(--gallery-secondary)]">
                <ShieldCheck className="h-3 w-3 text-[var(--gallery-muted)]" />
                <span>{copy.detail.provenanceRelationships[openSource.relationship]}</span>
              </span>

              {openSource.tokenSource ? (
                <span
                  title={copy.detail.provenanceTokenSourceLabel}
                  className="inline-flex items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--gallery-muted)]"
                >
                  {copy.detail.provenanceTokenSources[openSource.tokenSource]}
                </span>
              ) : null}
            </div>
          ) : null}
        </div>

        {openSource && repoInfo ? (
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-4 py-3">
            <div className="flex min-w-0 flex-wrap items-center gap-2.5">
              <span className="text-[11px] font-medium text-[var(--gallery-muted)]">
                {copy.detail.provenanceUpstreamRepo}
              </span>
              <a
                href={openSource.repoUrl}
                target="_blank"
                rel="noreferrer"
                className="group inline-flex max-w-full items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-2.5 py-1 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:border-[var(--gallery-ink)]/30"
              >
                <GitBranch className="h-3.5 w-3.5 shrink-0 text-[var(--gallery-muted)]" />
                {repoInfo.host ? (
                  <span className="shrink-0 text-[11px] text-[var(--gallery-muted)]">
                    {repoInfo.host}
                  </span>
                ) : null}
                {repoInfo.host ? (
                  <span className="text-[var(--gallery-border-strong)]">/</span>
                ) : null}
                <span className="truncate font-mono text-[11px]">{repoInfo.label}</span>
                <ExternalLink className="h-3 w-3 shrink-0 text-[var(--gallery-faint)] transition-colors group-hover:text-[var(--gallery-ink)]" />
              </a>
            </div>

            {openSource.docsUrl ? (
              <a
                href={openSource.docsUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-3 py-1 text-xs font-medium text-[var(--gallery-ink)] transition-colors hover:bg-[var(--gallery-subtle)]"
              >
                <BookOpen className="h-3 w-3" />
                <span>{copy.detail.provenanceOfficialDocs}</span>
                <ExternalLink className="h-3 w-3 text-[var(--gallery-faint)]" />
              </a>
            ) : null}
          </div>
        ) : null}

        {!isTheme && openSource?.assetRestrictions ? (
          <div
            role="note"
            className="flex items-start gap-2.5 rounded-[10px] border border-amber-900/15 bg-amber-50/75 px-3.5 py-2.5 text-xs leading-relaxed text-amber-950"
          >
            <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0 text-amber-700" />
            <p>
              <span className="font-medium">{copy.detail.provenanceAssetRestrictions}: </span>
              <span>{openSource.assetRestrictions}</span>
            </p>
          </div>
        ) : null}

        {inspiredBy ? (
          <p className="text-xs leading-relaxed text-[var(--gallery-secondary)]">
            <span className="text-[var(--gallery-muted)]">{inspiredLabel}: </span>
            <span className="font-medium text-[var(--gallery-ink)]">{inspiredBy}</span>
          </p>
        ) : null}

        {hasStructuredRefs && references ? (
          <div className="space-y-2.5">
            <p className="text-[11px] font-medium text-[var(--gallery-muted)]">
              {copy.detail.provenanceReferencesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {references.map((ref) => (
                <a
                  key={`${ref.kind}:${ref.url}`}
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  title={ref.note ?? ref.url}
                  className="group inline-flex max-w-full flex-col gap-0.5 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 py-2 text-xs transition-colors hover:border-[var(--gallery-border-strong)] hover:bg-[var(--gallery-subtle)]"
                >
                  <span className="flex items-center gap-2">
                    <span className="inline-flex shrink-0 items-center gap-1 rounded-[5px] bg-[var(--gallery-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--gallery-muted)] ring-1 ring-[var(--gallery-border)]">
                      <ReferenceKindIcon kind={ref.kind} />
                      <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                    </span>
                    <span className="truncate font-medium text-[var(--gallery-ink)]">
                      {ref.label}
                    </span>
                    {ref.spdx ? (
                      <span className="shrink-0 font-mono text-[10px] text-[var(--gallery-faint)]">
                        {ref.spdx}
                      </span>
                    ) : null}
                    <ExternalLink className="h-3 w-3 shrink-0 text-[var(--gallery-faint)] transition-colors group-hover:text-[var(--gallery-ink)]" />
                  </span>
                  {ref.note ? (
                    <span className="line-clamp-1 text-[11px] text-[var(--gallery-muted)]">
                      {ref.note}
                    </span>
                  ) : null}
                </a>
              ))}
            </div>
          </div>
        ) : null}

        {extraFallbackRefs.length > 0 ? (
          <div className="space-y-2.5">
            <p className="text-[11px] font-medium text-[var(--gallery-muted)]">
              {copy.detail.provenanceFallbackReferencesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {extraFallbackRefs.map((ref) => (
                <a
                  key={ref.url}
                  href={ref.url}
                  target="_blank"
                  rel="noreferrer"
                  title={ref.url}
                  className="group inline-flex max-w-full items-center gap-2 rounded-[10px] border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-3 py-1.5 text-xs transition-colors hover:border-[var(--gallery-border-strong)] hover:bg-[var(--gallery-subtle)]"
                >
                  <span className="inline-flex shrink-0 items-center gap-1 rounded-[5px] bg-[var(--gallery-surface)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--gallery-muted)] ring-1 ring-[var(--gallery-border)]">
                    <ReferenceKindIcon kind={ref.kind} />
                    <span>{copy.detail.provenanceReferenceKinds[ref.kind]}</span>
                  </span>
                  <span className="truncate font-mono text-[11px] text-[var(--gallery-ink)]">
                    {ref.label}
                  </span>
                  <ExternalLink className="h-3 w-3 shrink-0 text-[var(--gallery-faint)] transition-colors group-hover:text-[var(--gallery-ink)]" />
                </a>
              ))}
            </div>
          </div>
        ) : null}

        {/* Clean-Room Trademark Disclaimer — strictly for Brand References only */}
        {!isTheme && disclaimer ? (
          <div className="border-t border-[var(--gallery-border)] pt-4">
            <p className="mb-1 text-[11px] font-medium text-[var(--gallery-secondary)]">
              {copy.detail.cleanRoomNoticeLabel}
            </p>
            <p className="max-w-3xl text-xs leading-relaxed text-[var(--gallery-muted)]">
              {disclaimer}
            </p>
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
  const activeFullSceneMeta: SystemSceneMeta | undefined = activeManifest?.scenes.find(
    (s) => s.id === activeScene
  );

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
          <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--gallery-faint)]">
            {copy.notFound.eyebrow}
          </p>
          <h1
            style={{ fontFamily: "var(--gallery-font-serif)" }}
            className="mt-3 text-2xl font-normal tracking-tight text-[var(--gallery-ink)] sm:text-3xl"
          >
            {copy.notFound.title}
          </h1>
          <p className="mt-3 text-xs leading-relaxed text-[var(--gallery-muted)]">
            {copy.notFound.body}
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
            <Link
              to="/$lang"
              params={{ lang: locale }}
              className="inline-flex items-center rounded-full bg-[var(--gallery-ink)] px-4 py-2 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
            >
              {copy.notFound.cta}
            </Link>
            <Link
              to="/$lang/themes"
              params={{ lang: locale }}
              className="inline-flex items-center rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-2 text-xs font-medium text-[var(--gallery-ink)] hover:bg-[var(--gallery-subtle)]"
            >
              {copy.notFound.ctaThemes}
            </Link>
          </div>
        </div>
      </AppShell>
    );
  }

  const isTheme = system.kind === "theme";
  const routeSegment = isTheme ? "themes" : "brands";
  const iframeSrc = `/${locale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${previewMode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;
  const standalonePreviewHref = `/${locale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${previewMode}`;

  const themeClusterId = isTheme ? getThemeCluster(system.slug) : undefined;
  const taxonomyLabel = isTheme
    ? themeClusterId
      ? (copy.home.themeClusters[themeClusterId] ?? "")
      : ""
    : (copy.home.categories[system.category] ?? system.category);
  const galleryLabel = isTheme ? copy.home.galleries.theme : copy.home.galleries.brand;
  const activeModeProvenance = activeManifest?.modeProvenance?.[previewMode];
  const sourceSurfaceLabel =
    !isTheme && activeManifest?.sourceSurface
      ? copy.detail.sourceSurfaces[activeManifest.sourceSurface]
      : null;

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

  /* =========================================================================
   * Default Immersive Fullscreen Stage
   * ========================================================================= */
  if (isFullscreen) {
    return (
      <div className="relative min-h-screen w-full">
        {viewport !== "desktop" ? (
          <div
            className={[
              "flex min-h-screen w-full flex-col items-center justify-center px-4 pt-8 pb-24 transition-colors",
              isDarkHud ? "bg-[#0d0d0e]" : "bg-[var(--gallery-bg)]",
            ].join(" ")}
          >
            <div
              className={[
                "max-w-full overflow-hidden border transition-all",
                viewport === "mobile" ? "w-[390px] rounded-[30px]" : "w-[768px] rounded-[22px]",
                isDarkHud
                  ? "border-white/14 bg-[#161618] shadow-[0_28px_72px_-24px_rgba(0,0,0,0.65)]"
                  : "border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.24)]",
              ].join(" ")}
            >
              <div
                className={[
                  "flex items-center justify-between border-b px-4 py-2 font-mono text-[10px]",
                  isDarkHud
                    ? "border-white/10 bg-[#121214] text-white/45"
                    : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-faint)]",
                ].join(" ")}
              >
                <span>{system.name[locale]}</span>
                <span>{viewport === "mobile" ? "390px" : "768px"}</span>
              </div>
              <iframe
                key={`fs-${viewport}-${iframeSrc}`}
                src={iframeSrc}
                title={`${system.name[locale]} ${activeSceneMeta.title[locale]} (${viewport === "mobile" ? "390px" : "768px"} preview)`}
                className="block h-[760px] max-h-[calc(100vh-140px)] w-full border-0"
              />
            </div>
          </div>
        ) : (
          <BrandPreviewFrame
            slug={system.slug}
            fontImportUrls={fontImportUrls}
            sceneId={activeScene}
            mode={previewMode}
            locale={locale}
            cjkEnabled={cjkEnabled}
            contained={false}
            className="min-h-screen"
          />
        )}

        {/* Adaptive Centered Frosted Floating Control Pill (z-[999] above z-50 overlays) */}
        {hudCollapsed ? (
          <button
            type="button"
            onClick={() => setHudCollapsed(false)}
            aria-label={copy.actions.showHud}
            title={copy.actions.showHud}
            className={[
              "fixed right-4 bottom-4 z-[999] inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-xs font-medium shadow-lg backdrop-blur-md transition-colors",
              isDarkHud
                ? "border-white/15 bg-[#161616]/88 text-white hover:bg-[#1f1f21]"
                : "border-black/15 bg-white/92 text-[#121211] hover:bg-white",
            ].join(" ")}
          >
            <span>{system.name[locale]}</span>
            <ChevronUp className="h-3.5 w-3.5 opacity-70" />
          </button>
        ) : (
          <div
            className={[
              "no-scrollbar fixed inset-x-3 bottom-3 z-[999] mx-auto flex max-w-fit flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border px-2.5 py-1.5 text-xs shadow-xl backdrop-blur-md transition-colors sm:bottom-4",
              isDarkHud
                ? "border-white/15 bg-[#161616]/90 text-white shadow-[0_14px_38px_-10px_rgba(0,0,0,0.6)]"
                : "border-black/12 bg-white/94 text-[#121211] shadow-[0_14px_36px_-12px_rgba(17,17,16,0.2)]",
            ].join(" ")}
          >
            <Link
              to={galleryRoute}
              params={{ lang: locale }}
              aria-label={backLabel}
              title={backLabel}
              className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2 font-medium transition-colors ${
                isDarkHud
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-black/80 hover:bg-black/5 hover:text-black"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden max-w-[120px] truncate md:inline">{system.name[locale]}</span>
            </Link>

            <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/12"}`} />

            <div
              role="tablist"
              aria-label={locale === "zh" ? "场景切换" : "Scene switcher"}
              className="flex shrink-0 items-center gap-0.5"
            >
              {systemScenes.map((s) => {
                const active = s.id === activeScene;
                const fullScene = activeManifest?.scenes.find((item) => item.id === s.id);
                const fullTitle = s.title[locale];
                const compactLabel = getCompactSceneLabel(s.id, fullTitle, locale, 14);
                const tooltip = fullScene?.summary[locale]
                  ? `${fullTitle} — ${fullScene.summary[locale]}`
                  : fullTitle;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    title={tooltip}
                    onClick={() => handleSelectScene(s.id)}
                    className={`max-w-[116px] shrink-0 truncate rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors sm:px-2.5 ${
                      active
                        ? isDarkHud
                          ? "bg-white text-[#121211]"
                          : "bg-[#121211] text-white"
                        : isDarkHud
                          ? "text-white/70 hover:bg-white/10 hover:text-white"
                          : "text-black/65 hover:bg-black/5 hover:text-black"
                    }`}
                  >
                    {compactLabel}
                  </button>
                );
              })}
            </div>

            <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/12"}`} />

            <button
              type="button"
              onClick={() => handleSelectMode(previewMode === "dark" ? "light" : "dark")}
              aria-label={previewMode === "dark" ? "Light preview mode" : "Dark preview mode"}
              title={
                activeModeProvenance
                  ? `${copy.detail.modeShort[previewMode]} · ${copy.detail.modeProvenance[activeModeProvenance]}`
                  : copy.detail.modeShort[previewMode]
              }
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                isDarkHud ? "hover:bg-white/10" : "hover:bg-black/5"
              }`}
            >
              {previewMode === "dark" ? (
                <Sun className="h-3.5 w-3.5" />
              ) : (
                <Moon className="h-3.5 w-3.5" />
              )}
            </button>

            <div
              className="hidden shrink-0 items-center gap-0.5 sm:flex"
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
                  className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                    viewport === id
                      ? isDarkHud
                        ? "bg-white/15 text-white"
                        : "bg-black/10 text-black"
                      : isDarkHud
                        ? "text-white/60 hover:bg-white/10 hover:text-white"
                        : "text-black/55 hover:bg-black/5 hover:text-black"
                  }`}
                >
                  <Icon className="h-3.5 w-3.5" />
                </button>
              ))}
            </div>

            {primaryBrandOfficial ? (
              <a
                href={primaryBrandOfficial.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${primaryBrandOfficial.badge}: ${primaryBrandOfficial.display}`}
                title={`${primaryBrandOfficial.badge} · ${primaryBrandOfficial.display}`}
                className={`hidden h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors lg:inline-flex ${
                  isDarkHud
                    ? "text-white/75 hover:bg-white/10 hover:text-white"
                    : "text-black/70 hover:bg-black/5 hover:text-black"
                }`}
              >
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            ) : null}

            <button
              type="button"
              onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
              aria-label="Toggle language"
              className={`inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium transition-colors ${
                isDarkHud
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-black/75 hover:bg-black/5 hover:text-black"
              }`}
            >
              {locale === "zh" ? "EN" : "中"}
            </button>

            <button
              type="button"
              onClick={() => handleSetFullscreen(false)}
              aria-label={copy.actions.inspectSpec}
              title={copy.actions.inspectSpec}
              className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                isDarkHud
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-black/80 hover:bg-black/5 hover:text-black"
              }`}
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span>{copy.actions.inspectSpec}</span>
            </button>

            <button
              type="button"
              onClick={() => openDeliveryFor(system.slug, activeScene)}
              className={`inline-flex h-7 shrink-0 items-center rounded-full px-2.5 text-[11px] font-medium whitespace-nowrap transition-opacity hover:opacity-90 sm:px-3 ${
                isDarkHud ? "bg-white text-[#121211]" : "bg-[#121211] text-white"
              }`}
            >
              <span>{copy.actions.useWithAi}</span>
            </button>

            <button
              type="button"
              onClick={() => setHudCollapsed(true)}
              aria-label={copy.actions.hideHud}
              title={copy.actions.hideHud}
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                isDarkHud
                  ? "text-white/55 hover:bg-white/10 hover:text-white"
                  : "text-black/45 hover:bg-black/5 hover:text-black"
              }`}
            >
              <ChevronDown className="h-3.5 w-3.5" />
            </button>
          </div>
        )}
      </div>
    );
  }

  /* =========================================================================
   * Minimized Museum Detail, Design Spec & Source Explorer View
   * ========================================================================= */
  return (
    <AppShell>
      <div className="space-y-10 sm:space-y-12">
        {/* Quiet Editorial Header & Official Reference Strip */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <Link
              to={galleryRoute}
              params={{ lang: locale }}
              className="text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)]"
            >
              {backLabel}
            </Link>
            <span aria-hidden="true" className="text-[var(--gallery-border-strong)]">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--gallery-secondary)]">
              <span>{galleryLabel}</span>
              {taxonomyLabel ? (
                <>
                  <span aria-hidden="true" className="text-[var(--gallery-faint)]">
                    /
                  </span>
                  <span className="text-[var(--gallery-muted)]">{taxonomyLabel}</span>
                </>
              ) : null}
            </span>

            {sourceSurfaceLabel ? (
              <span className="inline-flex items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-subtle)] px-2.5 py-0.5 text-[11px] text-[var(--gallery-secondary)]">
                {sourceSurfaceLabel}
              </span>
            ) : null}

            {!isTheme && activeManifest?.openSource?.spdx ? (
              <span className="inline-flex items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2 py-0.5 font-mono text-[10px] text-[var(--gallery-muted)]">
                <Scale className="h-2.5 w-2.5" />
                <span>{activeManifest.openSource.spdx}</span>
              </span>
            ) : null}
          </div>

          <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-2xl min-w-0 space-y-2">
              <div className="flex flex-wrap items-baseline gap-3">
                <h1 className="text-3xl font-medium tracking-[-0.025em] text-[var(--gallery-ink)] sm:text-4xl">
                  {system.name[locale]}
                </h1>
                {system.shortTag?.[locale] ? (
                  <span className="text-xs font-medium text-[var(--gallery-faint)]">
                    {system.shortTag[locale]}
                  </span>
                ) : null}
              </div>
              <p className="text-sm leading-relaxed text-[var(--gallery-muted)]">
                {system.tagline[locale]}
              </p>
            </div>

            <div className="flex shrink-0 flex-wrap items-center gap-2">
              <Link
                to="/$lang/playground"
                params={{ lang: locale }}
                search={{ base: system.slug, mode: previewMode }}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <SlidersHorizontal className="h-3.5 w-3.5" />
                <span>{copy.actions.openPlayground}</span>
              </Link>

              <Link
                to="/$lang/compare"
                params={{ lang: locale }}
                search={{
                  a: system.slug,
                  b: getDefaultComparePartner(system.slug, tonenoteGalleryIndex.systems),
                  scene: activeScene,
                }}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <ArrowLeftRight className="h-3.5 w-3.5" />
                <span>{copy.actions.compare}</span>
              </Link>

              <button
                type="button"
                onClick={() => {
                  setStageTab("preview");
                  handleSetFullscreen(true);
                }}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{copy.actions.fullscreen}</span>
              </button>

              <button
                type="button"
                onClick={() => openDeliveryFor(system.slug, activeScene)}
                className="inline-flex h-8.5 items-center rounded-[8px] bg-[var(--gallery-ink)] px-4 text-xs font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
              >
                {copy.actions.useWithAi}
              </button>
            </div>
          </div>

          {/* Prominent Official Reference Bar (Above the Fold) */}
          {primaryOfficialLinks.length > 0 ? (
            <div className="flex flex-wrap items-center gap-2 rounded-[12px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]/85 px-3.5 py-2.5 text-xs">
              <span className="mr-1 font-mono text-[10px] tracking-[0.08em] text-[var(--gallery-faint)] uppercase">
                {isTheme ? copy.detail.themeRefsLabel : copy.detail.officialRefsLabel}
              </span>
              {primaryOfficialLinks.map((link) => (
                <a
                  key={link.url}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  title={link.url}
                  className="group inline-flex max-w-full items-center gap-1.5 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-bg)] px-2.5 py-1 text-[11px] transition-colors hover:border-[var(--gallery-border-strong)] hover:bg-[var(--gallery-subtle)]"
                >
                  {link.kind === "repo" ? (
                    <GitBranch className="h-3 w-3 shrink-0 text-[var(--gallery-muted)]" />
                  ) : link.kind === "docs" ? (
                    <BookOpen className="h-3 w-3 shrink-0 text-[var(--gallery-muted)]" />
                  ) : (
                    <Globe className="h-3 w-3 shrink-0 text-[var(--gallery-muted)]" />
                  )}
                  <span className="shrink-0 font-medium text-[var(--gallery-ink)]">
                    {link.badge}
                  </span>
                  <span className="truncate font-mono text-[10px] text-[var(--gallery-muted)]">
                    {link.display}
                  </span>
                  <ExternalLink className="h-2.5 w-2.5 shrink-0 text-[var(--gallery-faint)] transition-colors group-hover:text-[var(--gallery-ink)]" />
                </a>
              ))}
            </div>
          ) : null}
        </section>

        {/* Single-Row Stage Toolbar + Framed Interactive Stage */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gallery-border)] pb-3">
            {/* Compact Non-Wrapping Scene Tabs */}
            <div
              role="tablist"
              aria-label={locale === "zh" ? "示例场景" : "Example scenes"}
              className="no-scrollbar flex min-w-0 items-center gap-1 overflow-x-auto"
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
                    className={`max-w-[144px] shrink-0 truncate rounded-full px-3 py-1.5 text-xs whitespace-nowrap transition-all ${
                      active
                        ? "bg-[var(--gallery-surface)] font-medium text-[var(--gallery-ink)] shadow-[0_1px_2px_rgba(17,17,16,0.06)] ring-1 ring-black/8"
                        : "text-[var(--gallery-muted)] hover:bg-[var(--gallery-subtle)]/75 hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    {compactLabel}
                  </button>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex shrink-0 flex-wrap items-center gap-3 text-xs">
              <div className="flex items-center gap-0.5" role="group" aria-label="Color mode">
                <button
                  type="button"
                  onClick={() => handleSelectMode("light")}
                  aria-label="Light preview mode"
                  aria-pressed={previewMode === "light"}
                  title={copy.detail.modeShort.light}
                  className={`rounded-[6px] p-1.5 transition-colors ${
                    previewMode === "light"
                      ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  <Sun className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => handleSelectMode("dark")}
                  aria-label="Dark preview mode"
                  aria-pressed={previewMode === "dark"}
                  title={copy.detail.modeShort.dark}
                  className={`rounded-[6px] p-1.5 transition-colors ${
                    previewMode === "dark"
                      ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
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
                      className={`rounded-[6px] p-1.5 transition-colors ${
                        viewport === id
                          ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                          : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                      }`}
                    >
                      <Icon className="h-3.5 w-3.5" />
                    </button>
                  ))}
                </div>
              ) : null}

              <button
                type="button"
                onClick={() => setCjkEnabled(!cjkEnabled)}
                aria-pressed={cjkEnabled}
                title={copy.detail.cjkLabel}
                className={`rounded-[6px] border px-2 py-1 font-mono text-[10px] font-medium transition-colors ${
                  cjkEnabled
                    ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                    : "border-[var(--gallery-border)] bg-[var(--gallery-surface)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                }`}
              >
                {copy.detail.cjkShort}
              </button>

              <div
                role="tablist"
                aria-label={locale === "zh" ? "视图切换" : "Stage mode"}
                className="flex items-center gap-3 sm:border-l sm:border-[var(--gallery-border)] sm:pl-3"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageTab === "preview"}
                  onClick={() => setStageTab("preview")}
                  className={`transition-colors ${
                    stageTab === "preview"
                      ? "font-medium text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {copy.detail.preview}
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={stageTab === "source"}
                  onClick={() => setStageTab("source")}
                  className={`transition-colors ${
                    stageTab === "source"
                      ? "font-medium text-[var(--gallery-ink)]"
                      : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  }`}
                >
                  {copy.detail.source}
                </button>
              </div>
            </div>
          </div>

          {/* Preview Stage OR Source Code */}
          {stageTab === "preview" ? (
            <div className="overflow-clip rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] shadow-[0_1px_2px_rgba(17,17,16,0.03)]">
              {/* Quiet Museum Stage Rim: Full Scene Title + Summary + Mode/Viewport Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)]/85 px-4 py-2.5 text-[11px]">
                <div
                  className="flex min-w-0 flex-1 items-center gap-2"
                  title={
                    activeFullSceneMeta?.summary[locale]
                      ? `${activeSceneMeta.title[locale]} · ${activeFullSceneMeta.summary[locale]}`
                      : activeSceneMeta.title[locale]
                  }
                >
                  <span className="shrink-0 font-medium text-[var(--gallery-ink)]">
                    {activeSceneMeta.title[locale]}
                  </span>
                  {activeFullSceneMeta?.summary[locale] ? (
                    <>
                      <span aria-hidden="true" className="text-[var(--gallery-border-strong)]">
                        ·
                      </span>
                      <p className="truncate text-[var(--gallery-muted)]">
                        {activeFullSceneMeta.summary[locale]}
                      </p>
                    </>
                  ) : null}
                </div>

                <div className="flex shrink-0 items-center gap-2">
                  {!isTheme ? (
                    <ModeProvenanceBadge level={activeModeProvenance} copy={copy} compact={true} />
                  ) : null}

                  {viewport === "desktop" ? (
                    <button
                      type="button"
                      onClick={() => setStageExpanded((prev) => !prev)}
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-0.5 text-[10px] font-medium text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
                    >
                      {stageExpanded ? (
                        <Minimize2 className="h-2.5 w-2.5" />
                      ) : (
                        <Maximize2 className="h-2.5 w-2.5" />
                      )}
                      <span>
                        {stageExpanded ? copy.actions.fitStage : copy.actions.expandStage}
                      </span>
                    </button>
                  ) : null}

                  <a
                    href={standalonePreviewHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center rounded-full border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-0.5 font-mono text-[10px] text-[var(--gallery-muted)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.actions.openStandalonePreview}
                  </a>
                </div>
              </div>

              {viewport !== "desktop" ? (
                <div
                  className={[
                    "flex justify-center px-4 py-7 transition-colors",
                    isDarkHud ? "bg-[#0d0d0e]" : "bg-[var(--gallery-subtle)]/55",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "max-w-full overflow-hidden border transition-all",
                      viewport === "mobile"
                        ? "w-[390px] rounded-[28px]"
                        : "w-[768px] rounded-[20px]",
                      isDarkHud
                        ? "border-white/14 bg-[#161618] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.65)]"
                        : "border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_18px_48px_-20px_rgba(0,0,0,0.22)]",
                    ].join(" ")}
                  >
                    <div
                      className={[
                        "flex items-center justify-between border-b px-4 py-2 font-mono text-[10px]",
                        isDarkHud
                          ? "border-white/10 bg-[#121214] text-white/45"
                          : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-faint)]",
                      ].join(" ")}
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
            <div className="overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                <span className="font-mono text-[var(--gallery-muted)]">
                  {activeSceneMeta.file}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={`/packs/${system.slug}/${activeSceneMeta.file}`}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                  >
                    {copy.actions.openRaw}
                  </a>
                  <button
                    type="button"
                    disabled={sceneSourceLoading || !sceneSourceText}
                    onClick={() => handleCopy("scene-source", sceneSourceText)}
                    className="inline-flex items-center gap-1 text-[var(--gallery-ink)] disabled:opacity-50"
                  >
                    {copiedKey === "scene-source" ? (
                      <Check className="h-3 w-3" />
                    ) : (
                      <Copy className="h-3 w-3" />
                    )}
                    <span>
                      {copiedKey === "scene-source" ? copy.actions.copied : copy.actions.copy}
                    </span>
                  </button>
                </div>
              </div>
              <pre className="max-h-[620px] overflow-auto p-6 font-mono text-xs leading-relaxed text-[var(--gallery-secondary)]">
                {sceneSourceLoading ? copy.detail.loadingSource : sceneSourceText}
              </pre>
            </div>
          )}
        </section>

        {/* Visual Design Spec & Token Anatomy */}
        <DesignSpecAnatomySection
          systemSlug={system.slug}
          kind={system.kind}
          swatches={activeManifest?.swatches ?? system.swatches}
          manifest={activeManifest}
          extractedTokens={extractedTokens}
          tokensLoading={tokensLoading}
          previewMode={previewMode}
          onSelectMode={handleSelectMode}
          locale={locale}
          copy={copy}
          copiedKey={copiedKey}
          onCopy={handleCopy}
        />

        {/* Provenance (Brand) OR Palette Lineage & References (Theme) */}
        <SystemProvenanceCard
          kind={system.kind}
          openSource={activeManifest?.openSource}
          references={activeManifest?.references}
          referenceUrls={activeManifest?.attribution.referenceUrls}
          inspiredBy={activeManifest?.attribution.inspiredBy}
          disclaimer={activeManifest?.attribution.disclaimer}
          locale={locale}
          copy={copy}
        />

        {/* Context Pack Explorer */}
        {activePackEntry ? (
          <section className="space-y-4 border-t border-[var(--gallery-border)] pt-10">
            <div className="flex items-center justify-between">
              <h2 className="text-sm font-medium tracking-tight text-[var(--gallery-ink)]">
                {copy.detail.contextTitle}
              </h2>

              <label className="flex cursor-pointer items-center gap-2 text-xs text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]">
                <input
                  type="checkbox"
                  checked={cjkEnabled}
                  onChange={(e) => setCjkEnabled(e.target.checked)}
                  className="accent-[var(--gallery-ink)]"
                />
                <span>{copy.detail.cjkLabel}</span>
              </label>
            </div>

            <div className="grid overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] lg:grid-cols-[220px_1fr]">
              <aside className="space-y-1 border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] p-3 lg:border-r lg:border-b-0">
                {packFileEntries.map((file) => {
                  const active = file.path === activePackEntry.path;
                  return (
                    <button
                      key={file.path}
                      type="button"
                      aria-current={active ? "true" : undefined}
                      onClick={() => setSelectedPackFile(file.path)}
                      className={`flex w-full items-center rounded-[8px] px-3 py-2 text-left font-mono text-xs transition-colors ${
                        active
                          ? "bg-[var(--gallery-ink)] font-medium text-[var(--gallery-surface)]"
                          : "text-[var(--gallery-secondary)] hover:bg-[var(--gallery-subtle)]"
                      }`}
                    >
                      <span className="truncate">{file.path}</span>
                    </button>
                  );
                })}
              </aside>

              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="truncate font-mono text-[var(--gallery-muted)]">
                      {system.slug}/{activePackEntry.path}
                    </span>
                    {!packFileLoading && packFileText ? (
                      <span className="hidden shrink-0 font-mono text-[10px] text-[var(--gallery-faint)] sm:inline">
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
                      className={`rounded-full border px-2 py-0.5 font-mono text-[10px] transition-colors ${
                        packWrapLines
                          ? "border-[var(--gallery-ink)] bg-[var(--gallery-ink)] text-[var(--gallery-surface)]"
                          : "border-[var(--gallery-border)] bg-[var(--gallery-bg)] text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                      }`}
                    >
                      {packWrapLines ? copy.actions.wrapLines : copy.actions.nowrapLines}
                    </button>
                    <a
                      href={activePackEntry.rawUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    >
                      {copy.actions.openRaw}
                    </a>
                    <button
                      type="button"
                      disabled={packFileLoading || !packFileText}
                      onClick={() => handleCopy("pack-file", packFileText)}
                      className="inline-flex items-center gap-1 text-[var(--gallery-ink)] disabled:opacity-50"
                    >
                      {copiedKey === "pack-file" ? (
                        <Check className="h-3 w-3" />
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
                  className={[
                    "max-h-[460px] overflow-auto bg-[var(--gallery-bg)]/35 p-5 font-mono text-[11.5px] leading-[1.65] text-[var(--gallery-secondary)]",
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
            <section className="space-y-4 border-t border-[var(--gallery-border)] pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="text-sm font-medium tracking-tight text-[var(--gallery-ink)]">
                    {isTheme ? copy.detail.relatedThemeTitle : copy.detail.relatedBrandTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--gallery-muted)]">
                    {isTheme ? copy.detail.relatedThemeSubtitle : copy.detail.relatedBrandSubtitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((rel) => {
                  const relTag = rel.shortTag?.[locale] ?? "";
                  return (
                    <div
                      key={rel.slug}
                      className="flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 transition-colors hover:border-[var(--gallery-border-strong)]"
                    >
                      <Link
                        to={relRoute}
                        params={{ lang: locale, slug: rel.slug }}
                        className="group block space-y-2.5 focus-visible:outline-none"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-1.5">
                            {rel.swatches.slice(0, 4).map((sw) => (
                              <span
                                key={sw.label}
                                style={{ backgroundColor: sw.hex }}
                                className="h-3 w-3 rounded-full border border-black/12"
                              />
                            ))}
                          </div>
                          <span className="font-mono text-[10px] text-[var(--gallery-faint)] uppercase">
                            {rel.defaultMode}
                          </span>
                        </div>

                        <div>
                          <div className="flex items-baseline gap-2">
                            <span className="text-sm font-medium text-[var(--gallery-ink)] group-hover:opacity-75">
                              {rel.name[locale]}
                            </span>
                            {relTag ? (
                              <span className="text-[11px] text-[var(--gallery-muted)]">
                                {relTag}
                              </span>
                            ) : null}
                          </div>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-[var(--gallery-muted)]">
                            {rel.tagline[locale]}
                          </p>
                        </div>
                      </Link>

                      <div className="flex items-center justify-between border-t border-[var(--gallery-border)]/70 pt-2.5 text-[11px]">
                        <Link
                          to={relRoute}
                          params={{ lang: locale, slug: rel.slug }}
                          className="font-medium text-[var(--gallery-ink)] hover:opacity-75"
                        >
                          {copy.actions.explore} →
                        </Link>
                        <Link
                          to="/$lang/compare"
                          params={{ lang: locale }}
                          search={{ a: system.slug, b: rel.slug, scene: activeScene }}
                          className="inline-flex items-center gap-1 text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                        >
                          <ArrowLeftRight className="h-3 w-3" />
                          <span>{copy.actions.compare}</span>
                        </Link>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })()}
      </div>
    </AppShell>
  );
}
