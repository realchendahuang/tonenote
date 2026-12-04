import { Link, useRouter } from "@tanstack/react-router";
import {
  extractBrandTokens,
  type ColorMode,
  type ExtractedBrandTokens,
  type SystemKind,
  type SystemManifest,
  type SystemSceneId,
} from "@tonenote/core";
import { tonenoteGalleryIndex } from "@tonenote/core/gallery";
import {
  Check,
  Copy,
  ExternalLink,
  Maximize2,
  Minimize2,
  Monitor,
  Moon,
  Smartphone,
  Sun,
  Tablet,
  Terminal,
} from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";
import { AppShell } from "@/components/app-shell";
import { BrandPreviewFrame, injectBrandFonts } from "@/components/brand-preview-frame";
import {
  applyTokenTuner,
  buildLiveTunerScopedCss,
  DesignSpecAnatomySection,
  INITIAL_TOKEN_TUNER_STATE,
  type TokenTunerState,
} from "@/components/detail/design-spec-anatomy";
import { PackFileExplorer } from "@/components/detail/pack-file-explorer";
import {
  extractPrimaryOfficialLinks,
  SystemProvenanceCard,
} from "@/components/detail/provenance-card";
import {
  PreviewFloatingHud,
  type PreviewViewportMode,
  ViewportDeviceFrame,
} from "@/components/preview-hud";
import { TONE_SPRING_SNAPPY } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedDetailRoute,
  getLocalizedGalleryRoute,
  getLocalizedHomeRoute,
  getLocalizedThemesRoute,
} from "@/lib/locale-url";
import {
  DEFAULT_SYSTEM_SCENES,
  fetchPackText,
  getCachedSystemManifest,
  loadSystemManifest,
} from "@/lib/pack-client";
import { getCompactSceneLabel, isBrandOverlayOrInputFocused } from "@/lib/preview-utils";
import { getRelatedSystems, getThemeCluster } from "@/lib/style-discovery";
import { useGallery } from "@/state/gallery-store";

type StageViewport = PreviewViewportMode;

const EMPTY_FONT_IMPORT_URLS: readonly string[] = [];

const TONE_DETAIL_NATIVE_LINKS = [
  { label: "SwiftUI", file: "ToneTokens.swift" },
  { label: "Compose", file: "ToneTheme.kt" },
  { label: "WXSS", file: "tone.wxss" },
] as const;

const VALID_SCENES: SystemSceneId[] = [
  "landing",
  "workspace",
  "content-or-chat",
  "auth-and-settings",
  "primitives",
];

function resolveSceneId(input?: string): SystemSceneId {
  if (input && VALID_SCENES.includes(input as SystemSceneId)) {
    return input as SystemSceneId;
  }
  return "landing";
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
  const [tuner, setTuner] = React.useState<TokenTunerState>(INITIAL_TOKEN_TUNER_STATE);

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
      setTuner(INITIAL_TOKEN_TUNER_STATE);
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

  // Lazily hydrate full SystemManifest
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

  React.useEffect(() => {
    if (!isFullscreen && fontImportUrls.length > 0) {
      injectBrandFonts(fontImportUrls);
    }
  }, [fontImportUrls, isFullscreen]);

  const activeRawTokensCss = system && rawTokensCss?.slug === system.slug ? rawTokensCss.css : null;

  const baseExtractedTokens = React.useMemo<ExtractedBrandTokens | null>(() => {
    if (!activeManifest || !activeRawTokensCss) {
      return null;
    }
    try {
      return extractBrandTokens(
        { manifest: activeManifest, tokensCss: activeRawTokensCss },
        { includeCjk: cjkEnabled }
      );
    } catch {
      return null;
    }
  }, [activeManifest, activeRawTokensCss, cjkEnabled]);

  const tunedTokens = React.useMemo(
    () => applyTokenTuner(baseExtractedTokens, tuner),
    [baseExtractedTokens, tuner]
  );

  const liveTunerCss = React.useMemo(
    () =>
      system
        ? buildLiveTunerScopedCss(
            system.slug,
            previewMode,
            activeRawTokensCss,
            baseExtractedTokens,
            tunedTokens,
            tuner
          )
        : "",
    [activeRawTokensCss, baseExtractedTokens, previewMode, system, tunedTokens, tuner]
  );

  React.useEffect(() => {
    if (system) {
      document.title =
        locale === "zh"
          ? `${system.name.zh} ｜ ToneNote · 氛围手册`
          : `${system.name.en} — ToneNote`;
    }
  }, [system, locale]);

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

  const galleryRoute = getLocalizedGalleryRoute(locale, expectedKind);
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
              to={getLocalizedHomeRoute(locale)}
              className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
            >
              {copy.notFound.cta}
            </Link>
            <Link
              to={getLocalizedThemesRoute(locale)}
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
            extraScopedCss={liveTunerCss}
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

  return (
    <AppShell>
      <div className="space-y-12 sm:space-y-14">
        {/* Quiet Editorial Header */}
        <section className="space-y-4">
          <div className="flex items-center gap-2 text-[length:var(--tone-text-sm)] text-[var(--tone-ink-muted)]">
            <Link
              to={galleryRoute}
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
                    extraScopedCss={liveTunerCss}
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

        {/* Visual Design Spec, Token Anatomy & Live Token Tuner */}
        <DesignSpecAnatomySection
          slug={system.slug}
          kind={system.kind}
          swatches={activeManifest?.swatches ?? system.swatches}
          manifest={activeManifest}
          rawTokensCss={activeRawTokensCss}
          baseTokens={baseExtractedTokens}
          extractedTokens={tunedTokens}
          tokensLoading={tokensLoading}
          previewMode={previewMode}
          cjkEnabled={cjkEnabled}
          tuner={tuner}
          onChangeTuner={setTuner}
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
          <PackFileExplorer
            slug={system.slug}
            entries={packFileEntries}
            activeEntry={activePackEntry}
            packFileText={packFileText}
            packFileLoading={packFileLoading}
            packWrapLines={packWrapLines}
            cjkEnabled={cjkEnabled}
            copiedKey={copiedKey}
            onSelectFile={setSelectedPackFile}
            onToggleWrapLines={() => setPackWrapLines((prev) => !prev)}
            onToggleCjk={setCjkEnabled}
            onCopy={handleCopy}
            copy={copy}
          />
        ) : null}

        {/* Same-Gallery Related Recommendations */}
        {(() => {
          const related = getRelatedSystems(system.slug, tonenoteGalleryIndex.systems, 3);
          if (related.length === 0) return null;
          const relRoute = getLocalizedDetailRoute(locale, system.kind);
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
                    params={{ slug: rel.slug }}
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
