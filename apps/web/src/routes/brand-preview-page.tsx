import { Link, useRouter } from "@tanstack/react-router";
import type { ColorMode, Locale, SystemKind, SystemManifest, SystemSceneId } from "@tonenote/core";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import {
  PreviewFloatingHud,
  type PreviewViewportMode,
  ViewportDeviceFrame,
} from "@/components/preview-hud";
import { getGalleryCopy } from "@/lib/i18n";
import {
  getLocalizedDetailRoute,
  getLocalizedGalleryRoute,
  getLocalizedHomeRoute,
  getLocalizedThemesRoute,
} from "@/lib/locale-url";
import { getCachedSystemManifest, loadSystemManifest } from "@/lib/pack-client";
import {
  getCompactSceneLabel,
  isBrandOverlayOrInputFocused,
  resolvePrimaryOfficialUrl,
} from "@/lib/preview-utils";
import { useGallery } from "@/state/gallery-store";

type PreviewViewport = PreviewViewportMode;

export function BrandPreviewPage({
  slug,
  expectedKind = "brand",
  scene,
  initialMode,
  embedded = false,
  cjkOverride,
  langOverride,
}: {
  slug: string;
  expectedKind?: SystemKind;
  scene: string;
  initialMode?: string;
  embedded?: boolean;
  cjkOverride?: boolean;
  langOverride?: Locale;
}) {
  const router = useRouter();
  const { locale, setLocale, cjkEnabled, deliverySystemSlug, openDeliveryFor } = useGallery();
  const activeLocale = langOverride ?? locale;
  const copy = getGalleryCopy(activeLocale);

  const [manifest, setManifest] = React.useState<SystemManifest | null>(() =>
    getCachedSystemManifest(slug)
  );
  const [notFound, setNotFound] = React.useState<boolean>(false);

  const [activeScene, setActiveScene] = React.useState<SystemSceneId>(
    (scene as SystemSceneId) || "landing"
  );
  const [mode, setMode] = React.useState<ColorMode>(() =>
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (getCachedSystemManifest(slug)?.defaultMode ?? "light")
  );
  const [viewport, setViewport] = React.useState<PreviewViewport>("desktop");
  const [hudCollapsed, setHudCollapsed] = React.useState<boolean>(false);

  React.useEffect(() => {
    setActiveScene((scene as SystemSceneId) || "landing");
  }, [scene]);

  React.useEffect(() => {
    if (initialMode === "dark" || initialMode === "light") {
      setMode(initialMode);
    }
  }, [initialMode]);

  React.useEffect(() => {
    setViewport("desktop");
    setHudCollapsed(false);
  }, [slug]);

  React.useEffect(() => {
    let active = true;
    setNotFound(false);
    const cached = getCachedSystemManifest(slug);
    if (cached) {
      if (cached.kind !== expectedKind) {
        setManifest(null);
        setNotFound(true);
        return;
      }
      setManifest(cached);
      if (initialMode !== "dark" && initialMode !== "light") {
        setMode(cached.defaultMode);
      }
      return;
    }

    setManifest(null);
    loadSystemManifest(slug)
      .then((loaded) => {
        if (!active) return;
        if (loaded.kind !== expectedKind) {
          setManifest(null);
          setNotFound(true);
          return;
        }
        setManifest(loaded);
        if (initialMode !== "dark" && initialMode !== "light") {
          setMode(loaded.defaultMode);
        }
      })
      .catch(() => {
        if (active) {
          setManifest(null);
          setNotFound(true);
        }
      });

    return () => {
      active = false;
    };
  }, [slug, expectedKind, initialMode]);

  const system = manifest?.slug === slug && manifest.kind === expectedKind ? manifest : null;
  const isEmbedded = embedded || (typeof window !== "undefined" && window.self !== window.top);
  const routeSegment = expectedKind === "theme" ? "themes" : "brands";
  const galleryRoute = getLocalizedGalleryRoute(activeLocale, expectedKind);
  const detailRoute = getLocalizedDetailRoute(activeLocale, expectedKind);
  const backLabel =
    expectedKind === "theme" ? copy.actions.backToThemes : copy.actions.backToBrands;

  const syncStandaloneUrl = React.useCallback(
    (nextScene: SystemSceneId, nextMode: ColorMode) => {
      if (isEmbedded || !system) return;
      const params = new URLSearchParams();
      if (nextMode !== system.defaultMode) params.set("mode", nextMode);
      const query = params.toString();
      const basePath = `/${activeLocale}/${routeSegment}/${system.slug}/preview/${nextScene}`;
      const href = query ? `${basePath}?${query}` : basePath;
      void router.navigate({ href, replace: true });
    },
    [activeLocale, isEmbedded, routeSegment, router, system]
  );

  const handleSelectScene = React.useCallback(
    (nextScene: SystemSceneId) => {
      setActiveScene(nextScene);
      syncStandaloneUrl(nextScene, mode);
    },
    [mode, syncStandaloneUrl]
  );

  const handleToggleMode = React.useCallback(() => {
    const nextMode: ColorMode = mode === "dark" ? "light" : "dark";
    setMode(nextMode);
    syncStandaloneUrl(activeScene, nextMode);
  }, [activeScene, mode, syncStandaloneUrl]);

  React.useEffect(() => {
    if (system && !isEmbedded) {
      const sceneMeta = system.scenes.find((s) => s.id === activeScene);
      const sceneLabel = sceneMeta ? sceneMeta.title[activeLocale] : activeScene;
      document.title =
        activeLocale === "zh"
          ? `${system.name.zh} · ${sceneLabel} ｜ ToneNote · 氛围手册`
          : `${system.name.en} · ${sceneLabel} — ToneNote`;
    }
  }, [system, activeScene, activeLocale, isEmbedded]);

  React.useEffect(() => {
    if (isEmbedded || !system) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || deliverySystemSlug) return;
      if (isBrandOverlayOrInputFocused()) return;
      void router.navigate({
        to: detailRoute,
        params: { slug: system.slug },
        search: { view: "detail", scene: activeScene, mode },
      });
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [
    activeLocale,
    activeScene,
    deliverySystemSlug,
    detailRoute,
    isEmbedded,
    mode,
    router,
    system,
  ]);

  if (notFound) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[var(--tone-bg)] px-6 py-20 text-center text-[var(--tone-ink)]">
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
            to={getLocalizedHomeRoute(activeLocale)}
            className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            {copy.notFound.cta}
          </Link>
          <Link
            to={getLocalizedThemesRoute(activeLocale)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] px-4 text-[length:var(--tone-text-sm)] font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
          >
            {copy.notFound.ctaThemes}
          </Link>
        </div>
      </div>
    );
  }

  if (!system) {
    return (
      <div
        role="status"
        data-tone-mode={mode === "dark" ? "dark" : "light"}
        aria-label={activeLocale === "zh" ? "正在加载预览" : "Loading preview"}
        style={{ fontFamily: "var(--tone-font-mono)" }}
        className="flex min-h-dvh w-full items-center justify-center bg-[var(--tone-bg)] p-8 text-xs tracking-wider text-[var(--tone-ink-muted)]"
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--tone-accent)]" />
          <span>
            {slug}/{activeScene}
          </span>
        </span>
      </div>
    );
  }

  const resolvedCjk = cjkOverride ?? cjkEnabled;
  const iframeSrc = `/${activeLocale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${mode}&embed=1&cjk=${resolvedCjk ? "1" : "0"}`;
  const activeSceneMeta = system.scenes.find((s) => s.id === activeScene) ?? system.scenes[0];
  const primaryOfficial = system.kind === "brand" ? resolvePrimaryOfficialUrl(system) : null;
  const activeModeProvenance = system.modeProvenance?.[mode];
  const modeToggleHint = activeModeProvenance
    ? `${copy.detail.modeShort[mode]} · ${copy.detail.modeProvenance[activeModeProvenance]}`
    : copy.detail.modeShort[mode];

  return (
    <div className="relative min-h-dvh w-full overflow-x-clip">
      {!isEmbedded && viewport !== "desktop" ? (
        <ViewportDeviceFrame
          viewport={viewport}
          mode={mode}
          title={system.name[activeLocale]}
          iframeKey={`standalone-${viewport}-${iframeSrc}`}
          iframeSrc={iframeSrc}
          iframeTitle={`${system.name[activeLocale]} ${activeSceneMeta?.title[activeLocale] ?? activeScene} (${viewport === "mobile" ? "390px" : "768px"} preview)`}
        />
      ) : (
        <BrandPreviewFrame
          slug={system.slug}
          fontImportUrls={system.fontImportUrls}
          sceneId={activeScene}
          mode={mode}
          locale={activeLocale}
          cjkEnabled={resolvedCjk}
          contained={false}
          className="min-h-dvh"
        />
      )}

      {!isEmbedded ? (
        <PreviewFloatingHud
          systemName={system.name[activeLocale]}
          locale={activeLocale}
          mode={mode}
          viewport={viewport}
          scenes={system.scenes}
          activeScene={activeScene}
          getSceneLabel={(id, title) => getCompactSceneLabel(id, title, activeLocale)}
          galleryRoute={galleryRoute}
          backLabel={backLabel}
          modeHint={modeToggleHint}
          primaryOfficial={
            primaryOfficial
              ? {
                  url: primaryOfficial.url,
                  ariaLabel: `${copy.actions.officialDesignSystem}: ${primaryOfficial.host}`,
                  title: `${copy.actions.officialDesignSystem} · ${primaryOfficial.host}`,
                }
              : null
          }
          collapsed={hudCollapsed}
          onSetCollapsed={setHudCollapsed}
          onSelectScene={handleSelectScene}
          onToggleMode={handleToggleMode}
          onSelectViewport={setViewport}
          onToggleLocale={() => setLocale(activeLocale === "zh" ? "en" : "zh")}
          onOpenDelivery={() => openDeliveryFor(system.slug, activeScene)}
          inspectLink={{
            to: detailRoute,
            params: { slug: system.slug },
            search: { view: "detail", scene: activeScene, mode },
          }}
        />
      ) : null}
    </div>
  );
}
