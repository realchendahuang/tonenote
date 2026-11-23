import { Link, useRouter } from "@tanstack/react-router";
import type {
  BrandManifest,
  BrandOpenSourceProvenance,
  BrandReferenceKind,
  BrandReferenceLink,
  BrandSceneId,
  ColorMode,
  Locale,
} from "@tonenote/core";
import { tonenoteCatalog } from "@tonenote/core/catalog";
import { tonenoteManifestIndex } from "@tonenote/core/manifests";
import {
  AlertTriangle,
  ArrowLeft,
  ArrowLeftRight,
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
  Scale,
  ShieldCheck,
  Smartphone,
  Sun,
} from "lucide-react";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import { getGalleryCopy } from "@/lib/i18n";
import { fetchBrandManifest, fetchPackText } from "@/lib/pack-client";
import { getDefaultComparePartner, getRelatedBrands } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

const VALID_SCENES: BrandSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

function resolveSceneId(input?: string): BrandSceneId {
  if (input && VALID_SCENES.includes(input as BrandSceneId)) {
    return input as BrandSceneId;
  }
  return "landing";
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
  kind: BrandReferenceKind;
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

function ReferenceKindIcon({ kind }: { kind: BrandReferenceKind }) {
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

function BrandProvenanceCard({
  openSource,
  references,
  referenceUrls,
  inspiredBy,
  locale,
  copy,
}: {
  openSource?: BrandOpenSourceProvenance;
  references?: BrandReferenceLink[];
  referenceUrls?: string[];
  inspiredBy?: string;
  locale: Locale;
  copy: ReturnType<typeof getGalleryCopy>;
}) {
  const hasStructuredRefs = Boolean(references && references.length > 0);
  const fallbackRefs = React.useMemo(() => {
    if (hasStructuredRefs || !referenceUrls || referenceUrls.length === 0) return [];
    const seen = new Set<string>();
    if (openSource?.repoUrl) seen.add(openSource.repoUrl.replace(/\/+$/, ""));
    if (openSource?.docsUrl) seen.add(openSource.docsUrl.replace(/\/+$/, ""));
    return referenceUrls
      .filter((u) => {
        const normalized = u.replace(/\/+$/, "");
        if (!normalized || seen.has(normalized)) return false;
        seen.add(normalized);
        return true;
      })
      .map(inferFallbackReference);
  }, [hasStructuredRefs, openSource?.docsUrl, openSource?.repoUrl, referenceUrls]);

  if (!openSource && !hasStructuredRefs && fallbackRefs.length === 0) {
    return null;
  }

  const repoInfo = openSource ? parseRepoDisplay(openSource.repoUrl) : null;
  const subtitle =
    openSource?.note?.[locale] ??
    (openSource ? copy.detail.provenanceSubtitle : copy.detail.provenanceReferenceFallbackSubtitle);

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
              {copy.detail.provenanceTitle}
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
                className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-2.5 py-1 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <BookOpen className="h-3 w-3" />
                <span>{copy.detail.provenanceOfficialDocs}</span>
                <ExternalLink className="h-3 w-3 text-[var(--gallery-faint)]" />
              </a>
            ) : null}
          </div>
        ) : null}

        {openSource?.assetRestrictions ? (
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

        {!openSource && inspiredBy ? (
          <p className="text-xs text-[var(--gallery-secondary)]">
            <span className="text-[var(--gallery-muted)]">
              {copy.detail.provenanceInspiredByLabel}:{" "}
            </span>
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
        ) : fallbackRefs.length > 0 ? (
          <div className="space-y-2.5">
            <p className="text-[11px] font-medium text-[var(--gallery-muted)]">
              {copy.detail.provenanceFallbackReferencesLabel}
            </p>
            <div className="flex flex-wrap gap-2">
              {fallbackRefs.map((ref) => (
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
  initialView = "fullscreen",
  initialScene,
  initialMode,
}: {
  slug: string;
  initialView?: "fullscreen" | "detail";
  initialScene?: string;
  initialMode?: string;
}) {
  const router = useRouter();
  const { locale, setLocale, cjkEnabled, setCjkEnabled, deliveryBrandSlug, openDeliveryFor } =
    useGallery();
  const copy = getGalleryCopy(locale);

  const brand = React.useMemo(
    () => tonenoteManifestIndex.brands.find((b) => b.slug === slug),
    [slug]
  );

  const [fullManifest, setFullManifest] = React.useState<BrandManifest | null>(null);
  const [isFullscreen, setIsFullscreen] = React.useState<boolean>(initialView !== "detail");
  const [activeScene, setActiveScene] = React.useState<BrandSceneId>(() =>
    resolveSceneId(initialScene)
  );
  const [previewMode, setPreviewMode] = React.useState<ColorMode>(() =>
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (brand?.defaultMode ?? "light")
  );
  const [stageTab, setStageTab] = React.useState<"preview" | "source">("preview");
  const [viewport, setViewport] = React.useState<"desktop" | "mobile">("desktop");
  const [selectedPackFile, setSelectedPackFile] = React.useState<string>("SKILL.md");
  const [copiedKey, setCopiedKey] = React.useState<string | null>(null);

  const [sceneSourceText, setSceneSourceText] = React.useState<string>("");
  const [sceneSourceLoading, setSceneSourceLoading] = React.useState<boolean>(false);
  const [packFileText, setPackFileText] = React.useState<string>("");
  const [packFileLoading, setPackFileLoading] = React.useState<boolean>(false);

  const syncUrlParams = React.useCallback(
    (next: { scene?: BrandSceneId; mode?: ColorMode; fullscreen?: boolean }) => {
      if (!brand) return;
      const nextScene = next.scene ?? activeScene;
      const nextMode = next.mode ?? previewMode;
      const nextFullscreen = next.fullscreen ?? isFullscreen;

      const params = new URLSearchParams();
      if (!nextFullscreen) params.set("view", "detail");
      if (nextScene !== "landing") params.set("scene", nextScene);
      if (nextMode !== brand.defaultMode) params.set("mode", nextMode);

      const query = params.toString();
      const basePath = router.state.location.pathname;
      const href = query ? `${basePath}?${query}` : basePath;
      void router.navigate({ href, replace: true });
    },
    [activeScene, brand, isFullscreen, previewMode, router]
  );

  const handleSelectScene = React.useCallback(
    (nextScene: BrandSceneId) => {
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
      syncUrlParams({ fullscreen: nextFullscreen });
    },
    [syncUrlParams]
  );

  React.useEffect(() => {
    if (brand) {
      setStageTab("preview");
      setViewport("desktop");
      setSelectedPackFile("SKILL.md");
    }
  }, [brand?.slug]);

  React.useEffect(() => {
    if (!brand) return;
    setIsFullscreen(initialView !== "detail");
    setActiveScene(resolveSceneId(initialScene));
    setPreviewMode(
      initialMode === "dark" || initialMode === "light" ? initialMode : brand.defaultMode
    );
  }, [brand, initialView, initialScene, initialMode]);

  // Fetch full manifest (attribution, iconStrategy, motionSignature) only in Detail view
  React.useEffect(() => {
    if (!brand || isFullscreen) return;
    let active = true;
    fetchBrandManifest(brand.slug)
      .then((manifest) => {
        if (active) setFullManifest(manifest);
      })
      .catch(() => {
        if (active) setFullManifest(null);
      });
    return () => {
      active = false;
    };
  }, [brand, isFullscreen]);

  React.useEffect(() => {
    if (brand) {
      document.title =
        locale === "zh" ? `${brand.name.zh} ｜ ToneNote · 氛围手册` : `${brand.name.en} — ToneNote`;
    }
  }, [brand, locale]);

  // Press Escape in fullscreen to minimize, unless a dialog or brand-internal overlay/input is active
  React.useEffect(() => {
    if (!isFullscreen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || deliveryBrandSlug) return;
      if (isBrandOverlayOrInputFocused()) return;
      handleSetFullscreen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deliveryBrandSlug, handleSetFullscreen, isFullscreen]);

  const activeSceneMeta = brand?.scenes.find((s) => s.id === activeScene) ?? brand?.scenes[0];

  // Fetch scene source on demand only when "Source" tab is active
  React.useEffect(() => {
    if (!brand || isFullscreen || stageTab !== "source" || !activeSceneMeta) return;
    let active = true;
    setSceneSourceLoading(true);
    fetchPackText(`/packs/${brand.slug}/${activeSceneMeta.file}`)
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
  }, [brand, isFullscreen, stageTab, activeSceneMeta]);

  const packFileEntries = React.useMemo(() => {
    if (!brand) return [];
    const cjkQuery = cjkEnabled ? "?cjk=1" : "";
    return [
      { path: "SKILL.md", rawUrl: `/packs/${brand.slug}/SKILL.md${cjkQuery}` },
      { path: "DESIGN.md", rawUrl: `/packs/${brand.slug}/DESIGN.md${cjkQuery}` },
      { path: "tokens.css", rawUrl: `/packs/${brand.slug}/tokens.css${cjkQuery}` },
      { path: "tokens.json", rawUrl: `/packs/${brand.slug}/tokens.json` },
      { path: "figma-variables.json", rawUrl: `/packs/${brand.slug}/figma-variables.json` },
      { path: "brand.json", rawUrl: `/packs/${brand.slug}/brand.json` },
      { path: "primitives.tsx", rawUrl: `/packs/${brand.slug}/primitives.tsx` },
      ...brand.scenes
        .filter((s) => s.id !== "primitives")
        .map((s) => ({
          path: s.file,
          rawUrl: `/packs/${brand.slug}/${s.file}`,
        })),
    ];
  }, [brand, cjkEnabled]);

  const activePackEntry =
    packFileEntries.find((f) => f.path === selectedPackFile) ?? packFileEntries[0];

  // Fetch selected context pack file on demand in Detail view
  React.useEffect(() => {
    if (!brand || isFullscreen || !activePackEntry) return;
    let active = true;
    setPackFileLoading(true);
    fetchPackText(activePackEntry.rawUrl)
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
  }, [brand, isFullscreen, activePackEntry]);

  if (!brand || !activeSceneMeta) {
    return (
      <AppShell>
        <div className="space-y-4 py-20 text-center">
          <p className="text-sm text-[var(--gallery-muted)]">Not found: {slug}</p>
          <Link to="/$lang" params={{ lang: locale }} className="text-xs underline">
            {copy.actions.back}
          </Link>
        </div>
      </AppShell>
    );
  }

  const iframeSrc = `/${locale}/brands/${brand.slug}/preview/${activeScene}?mode=${previewMode}&embed=1&cjk=${cjkEnabled ? "1" : "0"}`;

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

  /* =========================================================================
   * Default Immersive Fullscreen Stage
   * ========================================================================= */
  if (isFullscreen) {
    return (
      <div className="relative min-h-screen w-full">
        {viewport === "mobile" ? (
          <div className="flex min-h-screen w-full items-center justify-center bg-[var(--gallery-bg)] px-4 py-10 pb-24">
            <div className="w-[390px] max-w-full overflow-hidden rounded-[28px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.28)]">
              <div className="flex items-center justify-center border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] py-2.5">
                <span className="h-1 w-14 rounded-full bg-[var(--gallery-border-strong)]" />
              </div>
              <iframe
                key={`fs-${iframeSrc}`}
                src={iframeSrc}
                title={`${brand.name[locale]} ${activeSceneMeta.title[locale]} (390px mobile preview)`}
                className="block h-[760px] w-full border-0"
              />
            </div>
          </div>
        ) : (
          <BrandPreviewFrame
            slug={brand.slug}
            fontImportUrls={brand.fontImportUrls}
            sceneId={activeScene}
            mode={previewMode}
            locale={locale}
            cjkEnabled={cjkEnabled}
            contained={false}
            className="min-h-screen"
          />
        )}

        {/* Adaptive Light/Dark Frosted Floating Control Pill (z-[999] above brand z-50 overlays) */}
        <div
          className={[
            "fixed right-3 bottom-3 left-3 z-[999] mx-auto flex max-w-fit flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border px-2.5 py-1.5 text-xs shadow-xl backdrop-blur-md transition-colors sm:right-4 sm:bottom-4 sm:left-auto",
            isDarkHud
              ? "border-white/15 bg-[#161616]/88 text-white"
              : "border-black/15 bg-white/92 text-[#121211]",
          ].join(" ")}
        >
          <Link
            to="/$lang"
            params={{ lang: locale }}
            aria-label={copy.actions.back}
            title={copy.actions.back}
            className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 font-medium transition-colors ${
              isDarkHud
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-black/75 hover:bg-black/5 hover:text-black"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden md:inline">{brand.name[locale]}</span>
          </Link>

          <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/15"}`} />

          <div
            role="tablist"
            aria-label={locale === "zh" ? "场景切换" : "Scene switcher"}
            className="flex shrink-0 items-center gap-0.5"
          >
            {brand.scenes.map((s) => {
              const active = s.id === activeScene;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => handleSelectScene(s.id)}
                  className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors sm:px-2.5 ${
                    active
                      ? isDarkHud
                        ? "bg-white text-[#121211]"
                        : "bg-[#121211] text-white"
                      : isDarkHud
                        ? "text-white/70 hover:bg-white/10 hover:text-white"
                        : "text-black/65 hover:bg-black/5"
                  }`}
                >
                  {s.title[locale]}
                </button>
              );
            })}
          </div>

          <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/15"}`} />

          <button
            type="button"
            onClick={() => handleSelectMode(previewMode === "dark" ? "light" : "dark")}
            aria-label={previewMode === "dark" ? "Light preview mode" : "Dark preview mode"}
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              isDarkHud ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
          >
            {previewMode === "dark" ? (
              <Sun className="h-3.5 w-3.5" />
            ) : (
              <Moon className="h-3.5 w-3.5" />
            )}
          </button>

          <div className="hidden shrink-0 items-center gap-0.5 sm:flex">
            <button
              type="button"
              onClick={() => setViewport("desktop")}
              aria-label="Viewport desktop"
              aria-pressed={viewport === "desktop"}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                viewport === "desktop"
                  ? isDarkHud
                    ? "bg-white/15 text-white"
                    : "bg-black/10 text-black"
                  : isDarkHud
                    ? "text-white/60 hover:bg-white/10"
                    : "text-black/55 hover:bg-black/5"
              }`}
            >
              <Monitor className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setViewport("mobile")}
              aria-label="Viewport mobile"
              aria-pressed={viewport === "mobile"}
              className={`inline-flex h-7 w-7 items-center justify-center rounded-full transition-colors ${
                viewport === "mobile"
                  ? isDarkHud
                    ? "bg-white/15 text-white"
                    : "bg-black/10 text-black"
                  : isDarkHud
                    ? "text-white/60 hover:bg-white/10"
                    : "text-black/55 hover:bg-black/5"
              }`}
            >
              <Smartphone className="h-3.5 w-3.5" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setLocale(locale === "zh" ? "en" : "zh")}
            aria-label="Toggle language"
            className={`inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium ${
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
            aria-label={copy.actions.minimize}
            title={copy.actions.minimize}
            className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-medium whitespace-nowrap ${
              isDarkHud
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-black/75 hover:bg-black/5 hover:text-black"
            }`}
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span>{copy.actions.minimize}</span>
          </button>

          <button
            type="button"
            onClick={() => openDeliveryFor(brand.slug, activeScene)}
            className={`inline-flex shrink-0 items-center rounded-full px-2.5 py-1 text-[11px] font-medium whitespace-nowrap hover:opacity-90 sm:px-3 ${
              isDarkHud ? "bg-white text-[#121211]" : "bg-[#121211] text-white"
            }`}
          >
            <span>{copy.actions.useWithAi}</span>
          </button>
        </div>
      </div>
    );
  }

  /* =========================================================================
   * Minimized Museum Detail & Source Explorer View
   * ========================================================================= */
  return (
    <AppShell>
      <div className="space-y-10 sm:space-y-12">
        {/* Quiet Brand Header */}
        <section className="space-y-3.5">
          <Link
            to="/$lang"
            params={{ lang: locale }}
            className="inline-block text-xs text-[var(--gallery-muted)] transition-colors hover:text-[var(--gallery-ink)]"
          >
            {copy.actions.back}
          </Link>

          <div className="flex flex-wrap items-end justify-between gap-6">
            <div>
              <h1 className="text-3xl font-medium tracking-[-0.025em] text-[var(--gallery-ink)] sm:text-4xl">
                {brand.name[locale]}
              </h1>
              <p className="mt-2 text-sm text-[var(--gallery-muted)]">{brand.tagline[locale]}</p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <Link
                to="/$lang/compare"
                params={{ lang: locale }}
                search={{
                  a: brand.slug,
                  b: getDefaultComparePartner(brand.slug, tonenoteCatalog.brands),
                  scene: activeScene,
                }}
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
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
                className="inline-flex h-8.5 items-center gap-1.5 rounded-[8px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] px-3.5 text-xs text-[var(--gallery-secondary)] transition-colors hover:border-[var(--gallery-border-strong)] hover:text-[var(--gallery-ink)]"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                <span>{copy.actions.fullscreen}</span>
              </button>

              <button
                type="button"
                onClick={() => openDeliveryFor(brand.slug, activeScene)}
                className="inline-flex h-8.5 items-center rounded-[8px] bg-[var(--gallery-ink)] px-4 text-xs font-medium text-[var(--gallery-surface)] transition-opacity hover:opacity-85"
              >
                {copy.actions.useWithAi}
              </button>
            </div>
          </div>
        </section>

        {/* Single-Row Stage Toolbar + Frameless Preview */}
        <section className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--gallery-border)] pb-3">
            {/* Scene Tabs */}
            <div
              role="tablist"
              aria-label={locale === "zh" ? "示例场景" : "Example scenes"}
              className="flex flex-wrap items-center gap-5"
            >
              {brand.scenes.map((scene) => {
                const active = scene.id === activeScene;
                return (
                  <button
                    key={scene.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => handleSelectScene(scene.id)}
                    className={`relative -mb-[13px] pb-3 text-xs transition-colors ${
                      active
                        ? "border-b border-[var(--gallery-ink)] font-medium text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    {scene.title[locale]}
                  </button>
                );
              })}
            </div>

            {/* Right Controls */}
            <div className="flex items-center gap-4 text-xs">
              <div className="flex items-center gap-1" role="group" aria-label="Color mode">
                <button
                  type="button"
                  onClick={() => handleSelectMode("light")}
                  aria-label="Light preview mode"
                  aria-pressed={previewMode === "light"}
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
                  className="hidden items-center gap-1 sm:flex"
                  role="group"
                  aria-label="Viewport"
                >
                  <button
                    type="button"
                    onClick={() => setViewport("desktop")}
                    aria-label="Viewport desktop"
                    aria-pressed={viewport === "desktop"}
                    className={`rounded-[6px] p-1.5 transition-colors ${
                      viewport === "desktop"
                        ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    <Monitor className="h-3.5 w-3.5" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setViewport("mobile")}
                    aria-label="Viewport mobile"
                    aria-pressed={viewport === "mobile"}
                    className={`rounded-[6px] p-1.5 transition-colors ${
                      viewport === "mobile"
                        ? "bg-[var(--gallery-subtle)] text-[var(--gallery-ink)]"
                        : "text-[var(--gallery-muted)] hover:text-[var(--gallery-ink)]"
                    }`}
                  >
                    <Smartphone className="h-3.5 w-3.5" />
                  </button>
                </div>
              ) : null}

              <div
                role="tablist"
                aria-label={locale === "zh" ? "视图切换" : "Stage mode"}
                className="flex items-center gap-3 sm:border-l sm:border-[var(--gallery-border)] sm:pl-4"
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
            viewport === "mobile" ? (
              <div className="flex justify-center py-2">
                <div className="w-[390px] max-w-full overflow-hidden rounded-[28px] border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_18px_48px_-20px_rgba(0,0,0,0.22)]">
                  <div className="flex items-center justify-center border-b border-[var(--gallery-border)] bg-[var(--gallery-bg)] py-2.5">
                    <span className="h-1 w-14 rounded-full bg-[var(--gallery-border-strong)]" />
                  </div>
                  <iframe
                    key={iframeSrc}
                    src={iframeSrc}
                    title={`${brand.name[locale]} ${activeSceneMeta.title[locale]} (390px mobile preview)`}
                    className="block h-[760px] w-full border-0"
                  />
                </div>
              </div>
            ) : (
              <div className="overflow-x-clip rounded-[16px] border border-[var(--gallery-border)] bg-transparent">
                <BrandPreviewFrame
                  slug={brand.slug}
                  fontImportUrls={brand.fontImportUrls}
                  sceneId={activeScene}
                  mode={previewMode}
                  locale={locale}
                  cjkEnabled={cjkEnabled}
                  contained={true}
                />
              </div>
            )
          ) : (
            <div className="overflow-hidden rounded-[16px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)]">
              <div className="flex items-center justify-between border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                <span className="font-mono text-[var(--gallery-muted)]">
                  {activeSceneMeta.file}
                </span>
                <div className="flex items-center gap-4">
                  <a
                    href={`/packs/${brand.slug}/${activeSceneMeta.file}`}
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

        {/* Context Pack Explorer */}
        {activePackEntry ? (
          <section className="space-y-5 pt-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-medium tracking-tight">{copy.detail.contextTitle}</h2>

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
                <div className="flex items-center justify-between border-b border-[var(--gallery-border)] px-5 py-3 text-xs">
                  <span className="font-mono text-[var(--gallery-muted)]">
                    {brand.slug}/{activePackEntry.path}
                  </span>
                  <div className="flex items-center gap-4">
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
                <pre className="max-h-[440px] overflow-auto p-6 font-mono text-xs leading-relaxed text-[var(--gallery-secondary)]">
                  {packFileLoading ? copy.detail.loadingSource : packFileText}
                </pre>
              </div>
            </div>
          </section>
        ) : null}

        {/* Open-Source Provenance & References */}
        {(() => {
          const activeManifest = fullManifest?.slug === brand.slug ? fullManifest : null;
          return (
            <>
              <BrandProvenanceCard
                openSource={activeManifest?.openSource ?? brand.openSource}
                references={
                  activeManifest?.references && activeManifest.references.length > 0
                    ? activeManifest.references
                    : brand.references
                }
                referenceUrls={activeManifest?.attribution.referenceUrls}
                inspiredBy={activeManifest?.attribution.inspiredBy}
                locale={locale}
                copy={copy}
              />

              {/* Quiet Editorial Colophon (Loaded on demand from /packs/<slug>/brand.json) */}
              {activeManifest ? (
                <section className="space-y-6 border-t border-[var(--gallery-border)] pt-10">
                  <div className="space-y-1.5">
                    <h2 className="text-xs font-medium text-[var(--gallery-ink)]">
                      {copy.detail.attributionTitle}
                    </h2>
                    <p className="max-w-2xl text-xs leading-relaxed text-[var(--gallery-muted)]">
                      {activeManifest.attribution.disclaimer}
                    </p>
                  </div>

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
                        {activeManifest.attribution.fontStrategy.map((row) => (
                          <tr
                            key={row.reference}
                            className="border-b border-[var(--gallery-border)]/70 last:border-b-0"
                          >
                            <td className="py-2.5 pr-6 text-[var(--gallery-ink)]">
                              {row.reference}
                            </td>
                            <td className="py-2.5 pr-6 font-mono text-[11px] text-[var(--gallery-secondary)]">
                              {row.implementation}
                            </td>
                            <td className="py-2.5 text-[var(--gallery-muted)]">{row.rationale}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {activeManifest.iconStrategy || activeManifest.motionSignature ? (
                    <div className="space-y-3 border-t border-[var(--gallery-border)]/70 pt-6">
                      <h3 className="text-xs font-medium text-[var(--gallery-ink)]">
                        {copy.detail.iconMotionTitle}
                      </h3>
                      <div className="grid gap-6 md:grid-cols-2">
                        {activeManifest.iconStrategy ? (
                          <dl className="space-y-2.5 text-xs">
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.iconLibrary}
                              </dt>
                              <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                                {activeManifest.iconStrategy.library} ·{" "}
                                {activeManifest.iconStrategy.strokeWidth}px (
                                {activeManifest.iconStrategy.sizeScale})
                              </dd>
                            </div>
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.iconActive}
                              </dt>
                              <dd className="text-[var(--gallery-secondary)]">
                                {activeManifest.iconStrategy.activeTreatment}
                              </dd>
                            </div>
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.iconSpot}
                              </dt>
                              <dd className="text-[var(--gallery-secondary)]">
                                {activeManifest.iconStrategy.spotIllustration}
                              </dd>
                            </div>
                          </dl>
                        ) : null}

                        {activeManifest.motionSignature ? (
                          <dl className="space-y-2.5 text-xs">
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.motionPersonality}
                              </dt>
                              <dd className="font-medium text-[var(--gallery-ink)]">
                                {activeManifest.motionSignature.personality[locale]}
                              </dd>
                            </div>
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.motionCurves}
                              </dt>
                              <dd className="font-mono text-[11px] text-[var(--gallery-secondary)]">
                                {activeManifest.motionSignature.primaryCurve} ·{" "}
                                {activeManifest.motionSignature.springPhysics}
                              </dd>
                            </div>
                            <div className="grid grid-cols-[110px_1fr] gap-3">
                              <dt className="text-[var(--gallery-muted)]">
                                {copy.detail.motionRestraint}
                              </dt>
                              <dd className="text-[var(--gallery-secondary)]">
                                {activeManifest.motionSignature.restraintRule}
                              </dd>
                            </div>
                          </dl>
                        ) : null}
                      </div>
                    </div>
                  ) : null}
                </section>
              ) : null}
            </>
          );
        })()}

        {/* Related & Neighboring Aesthetics */}
        {(() => {
          const related = getRelatedBrands(brand.slug, tonenoteCatalog.brands, 3);
          if (related.length === 0) return null;
          return (
            <section className="space-y-4 border-t border-[var(--gallery-border)] pt-10">
              <div className="flex items-baseline justify-between gap-4">
                <div>
                  <h2 className="text-sm font-medium tracking-tight text-[var(--gallery-ink)]">
                    {copy.detail.relatedTitle}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--gallery-muted)]">
                    {copy.detail.relatedSubtitle}
                  </p>
                </div>
              </div>

              <div className="grid gap-4 sm:grid-cols-3">
                {related.map((rel) => {
                  const relTag = rel.shortTag?.[locale] ?? copy.home.shortTags[rel.slug] ?? "";
                  return (
                    <div
                      key={rel.slug}
                      className="flex flex-col justify-between gap-4 rounded-[14px] border border-[var(--gallery-border)] bg-[var(--gallery-surface)] p-4 transition-colors hover:border-[var(--gallery-border-strong)]"
                    >
                      <Link
                        to="/$lang/brands/$slug"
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
                          to="/$lang/brands/$slug"
                          params={{ lang: locale, slug: rel.slug }}
                          className="font-medium text-[var(--gallery-ink)] hover:opacity-75"
                        >
                          {copy.actions.explore} →
                        </Link>
                        <Link
                          to="/$lang/compare"
                          params={{ lang: locale }}
                          search={{ a: brand.slug, b: rel.slug, scene: activeScene }}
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
