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
  getLocalizedComponentsRoute,
  getLocalizedHomeRoute,
  getLocalizedShowcasesRoute,
} from "@/lib/locale-url";
import { getCachedSystemManifest, loadSystemManifest } from "@/lib/pack-client";
import { getCompactSceneLabel, isBrandOverlayOrInputFocused } from "@/lib/preview-utils";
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
  const {
    locale,
    setLocale,
    mode: siteMode,
    cjkEnabled,
    deliverySystemSlug,
    openDeliveryFor,
  } = useGallery();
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
    initialMode === "dark" || initialMode === "light" ? initialMode : siteMode
  );
  const [viewport, setViewport] = React.useState<PreviewViewport>("desktop");
  const [hudCollapsed, setHudCollapsed] = React.useState<boolean>(false);

  const isEmbedded = embedded || (typeof window !== "undefined" && window.self !== window.top);

  React.useEffect(() => {
    setActiveScene((scene as SystemSceneId) || "landing");
  }, [scene]);

  React.useEffect(() => {
    if (initialMode === "dark" || initialMode === "light") {
      setMode(initialMode);
    } else if (!isEmbedded) {
      setMode(siteMode);
    }
  }, [initialMode, isEmbedded, siteMode]);

  // Keep embedded iframe root synchronized with preview mode for portals and scrollbars
  React.useEffect(() => {
    if (!isEmbedded || typeof document === "undefined") return;
    const root = document.documentElement;
    if (mode === "dark") {
      root.classList.add("dark");
      root.setAttribute("data-theme", "dark");
      root.setAttribute("data-tone-mode", "dark");
    } else {
      root.classList.remove("dark");
      root.setAttribute("data-theme", "light");
      root.removeAttribute("data-tone-mode");
    }
  }, [isEmbedded, mode]);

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
  }, [slug, expectedKind]);

  const system = manifest?.slug === slug && manifest.kind === expectedKind ? manifest : null;
  const routeSegment = expectedKind === "theme" ? "themes" : "brands";

  const exitToShowcases = React.useCallback(() => {
    const href =
      activeScene === "primitives"
        ? `/${activeLocale}/components`
        : `/${activeLocale}/showcases/${activeScene}`;
    void router.navigate({ href });
  }, [activeLocale, activeScene, router]);

  React.useEffect(() => {
    if (system && !isEmbedded) {
      const sceneMeta = system.scenes.find((s) => s.id === activeScene);
      const sceneLabel = sceneMeta ? sceneMeta.title[activeLocale] : activeScene;
      document.title = `${system.name[activeLocale]} · ${sceneLabel} · Tone UI`;
    }
  }, [system, activeScene, activeLocale, isEmbedded]);

  React.useEffect(() => {
    if (isEmbedded || !system) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Escape" || e.defaultPrevented || deliverySystemSlug) return;
      if (isBrandOverlayOrInputFocused()) return;
      exitToShowcases();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [deliverySystemSlug, exitToShowcases, isEmbedded, system]);

  if (notFound) {
    return (
      <div className="flex min-h-dvh flex-col items-center justify-center bg-[var(--tone-bg)] px-6 py-20 text-center text-[var(--tone-ink)]">
        <p
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="text-[11px] tracking-[0.12em] text-[var(--tone-ink-faint)]"
        >
          {copy.notFound.eyebrow}
        </p>
        <h1 className="tone-display-heading mt-3 text-2xl text-[var(--tone-ink)] sm:text-3xl">
          {copy.notFound.title}
        </h1>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to={getLocalizedHomeRoute(activeLocale)}
            className="tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-4 text-sm font-medium text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)]"
          >
            {copy.notFound.cta}
          </Link>
          <Link
            to={getLocalizedComponentsRoute(activeLocale)}
            className="tone-surface tone-pressable tone-focus inline-flex h-8 items-center rounded-[var(--tone-radius-md)] px-4 text-sm font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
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
  const iframeSrc = `/${activeLocale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${mode}&embed=1&cjk=${resolvedCjk ? "1" : "0"}&lang=${activeLocale}`;
  const activeSceneMeta = system.scenes.find((s) => s.id === activeScene) ?? system.scenes[0];
  const modeToggleHint = copy.detail.modeShort[mode];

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
          backLabel={activeLocale === "zh" ? "返回样板房" : "Back to Showcases"}
          modeHint={modeToggleHint}
          collapsed={hudCollapsed}
          onSetCollapsed={setHudCollapsed}
          onSelectScene={(nextScene) => setActiveScene(nextScene)}
          onToggleMode={() => setMode((prev) => (prev === "dark" ? "light" : "dark"))}
          onSelectViewport={setViewport}
          onToggleLocale={() => setLocale(activeLocale === "zh" ? "en" : "zh")}
          onOpenDelivery={() => openDeliveryFor(system.slug, activeScene)}
          onExitFullscreen={exitToShowcases}
          onInspectSpec={() =>
            void router.navigate({ to: getLocalizedShowcasesRoute(activeLocale) })
          }
        />
      ) : null}
    </div>
  );
}
