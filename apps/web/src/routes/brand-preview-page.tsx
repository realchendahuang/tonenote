import { Link, useRouter } from "@tanstack/react-router";
import type { ColorMode, Locale, SystemKind, SystemManifest, SystemSceneId } from "@tonenote/core";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  LayoutPanelTop,
  Monitor,
  Moon,
  Smartphone,
  Sun,
  Tablet,
} from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import { getGalleryCopy } from "@/lib/i18n";
import { getCachedSystemManifest, loadSystemManifest } from "@/lib/pack-client";
import { useGallery } from "@/state/gallery-store";

type PreviewViewport = "desktop" | "tablet" | "mobile";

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

function getCompactSceneLabel(sceneId: SystemSceneId, rawTitle: string, locale: Locale): string {
  const trimmed = rawTitle.trim();
  if (trimmed && measureVisualWidth(trimmed) <= 14) {
    return trimmed;
  }
  return COMPACT_SCENE_FALLBACKS[sceneId]?.[locale] ?? trimmed;
}

const GENERIC_REF_HOSTS = new Set([
  "fonts.google.com",
  "en.wikipedia.org",
  "zh.wikipedia.org",
  "wikipedia.org",
]);

function isGenericAggregatorUrl(url: string): boolean {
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

function resolvePrimaryOfficialUrl(manifest: SystemManifest): { url: string; host: string } | null {
  const candidates: string[] = [];
  if (manifest.openSource?.docsUrl) candidates.push(manifest.openSource.docsUrl);
  if (manifest.references) {
    for (const ref of manifest.references) {
      if (ref.kind === "official-docs") candidates.push(ref.url);
    }
  }
  for (const url of manifest.attribution.referenceUrls) {
    if (!isGenericAggregatorUrl(url)) candidates.push(url);
  }
  if (manifest.openSource?.repoUrl) candidates.push(manifest.openSource.repoUrl);

  for (const url of candidates) {
    try {
      const parsed = new URL(url);
      return { url, host: parsed.hostname.replace(/^www\./, "") };
    } catch {
      continue;
    }
  }
  return null;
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
  const galleryRoute = expectedKind === "theme" ? "/$lang/themes" : "/$lang/brands";
  const detailRoute = expectedKind === "theme" ? "/$lang/themes/$slug" : "/$lang/brands/$slug";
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
        params: { lang: activeLocale, slug: system.slug },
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
      <div className="flex min-h-screen flex-col items-center justify-center bg-[var(--gallery-bg)] px-6 py-20 text-center">
        <p className="font-mono text-[11px] tracking-[0.12em] text-[var(--gallery-faint)]">
          {copy.notFound.eyebrow}
        </p>
        <h1
          style={{ fontFamily: "var(--gallery-font-serif)" }}
          className="mt-3 text-2xl font-normal tracking-tight text-[var(--gallery-ink)] sm:text-3xl"
        >
          {copy.notFound.title}
        </h1>
        <p className="mt-3 max-w-md text-xs leading-relaxed text-[var(--gallery-muted)]">
          {copy.notFound.body}
        </p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5">
          <Link
            to="/$lang/brands"
            params={{ lang: activeLocale }}
            className="inline-flex items-center rounded-full bg-[var(--gallery-ink)] px-4 py-2 text-xs font-medium text-[var(--gallery-surface)] hover:opacity-85"
          >
            {copy.notFound.ctaThemes}
          </Link>
          <Link
            to="/$lang/themes"
            params={{ lang: activeLocale }}
            className="inline-flex items-center rounded-full border border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] px-4 py-2 text-xs font-medium text-[var(--gallery-ink)] hover:bg-[var(--gallery-subtle)]"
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
        aria-label={activeLocale === "zh" ? "正在加载预览" : "Loading preview"}
        className={[
          "flex min-h-screen w-full items-center justify-center p-8 font-mono text-xs tracking-wider",
          mode === "dark"
            ? "bg-[#0d0d0d] text-white/45"
            : "bg-[var(--gallery-bg)] text-[var(--gallery-muted)]",
        ].join(" ")}
      >
        <span className="inline-flex items-center gap-2">
          <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
          <span>
            {slug}/{activeScene}
          </span>
        </span>
      </div>
    );
  }

  const resolvedCjk = cjkOverride ?? cjkEnabled;
  const isDarkHud = mode === "dark";
  const iframeSrc = `/${activeLocale}/${routeSegment}/${system.slug}/preview/${activeScene}?mode=${mode}&embed=1&cjk=${resolvedCjk ? "1" : "0"}`;
  const activeSceneMeta = system.scenes.find((s) => s.id === activeScene) ?? system.scenes[0];
  const primaryOfficial = system.kind === "brand" ? resolvePrimaryOfficialUrl(system) : null;
  const activeModeProvenance = system.modeProvenance?.[mode];
  const modeToggleHint = activeModeProvenance
    ? `${copy.detail.modeShort[mode]} · ${copy.detail.modeProvenance[activeModeProvenance]}`
    : copy.detail.modeShort[mode];

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      {!isEmbedded && viewport !== "desktop" ? (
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
                : "border-[var(--gallery-border-strong)] bg-[var(--gallery-surface)] shadow-[0_24px_60px_-22px_rgba(0,0,0,0.22)]",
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
              <span>{system.name[activeLocale]}</span>
              <span>{viewport === "mobile" ? "390px" : "768px"}</span>
            </div>
            <iframe
              key={`standalone-${viewport}-${iframeSrc}`}
              src={iframeSrc}
              title={`${system.name[activeLocale]} ${activeSceneMeta?.title[activeLocale] ?? activeScene} (${viewport === "mobile" ? "390px" : "768px"} preview)`}
              className="block h-[760px] max-h-[calc(100vh-140px)] w-full border-0"
            />
          </div>
        </div>
      ) : (
        <BrandPreviewFrame
          slug={system.slug}
          fontImportUrls={system.fontImportUrls}
          sceneId={activeScene}
          mode={mode}
          locale={activeLocale}
          cjkEnabled={resolvedCjk}
          contained={false}
          className="min-h-screen"
        />
      )}

      {/* Adaptive Centered Floating Control Pill — hidden inside embedded iframe previews */}
      {!isEmbedded ? (
        hudCollapsed ? (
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
            <span>{system.name[activeLocale]}</span>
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
              params={{ lang: activeLocale }}
              aria-label={backLabel}
              title={backLabel}
              className={`inline-flex h-7 shrink-0 items-center gap-1.5 rounded-full px-2 font-medium transition-colors ${
                isDarkHud
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-black/80 hover:bg-black/5 hover:text-black"
              }`}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden max-w-[120px] truncate md:inline">
                {system.name[activeLocale]}
              </span>
            </Link>

            <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/12"}`} />

            <div
              className="flex shrink-0 items-center gap-0.5"
              role="tablist"
              aria-label={activeLocale === "zh" ? "场景切换" : "Scene switcher"}
            >
              {system.scenes.map((s) => {
                const fullTitle = s.title[activeLocale];
                const compactLabel = getCompactSceneLabel(s.id, fullTitle, activeLocale);
                const tooltip = s.summary[activeLocale]
                  ? `${fullTitle} — ${s.summary[activeLocale]}`
                  : fullTitle;
                return (
                  <button
                    key={s.id}
                    type="button"
                    role="tab"
                    aria-selected={s.id === activeScene}
                    title={tooltip}
                    onClick={() => handleSelectScene(s.id)}
                    className={`max-w-[116px] shrink-0 truncate rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors sm:px-2.5 ${
                      s.id === activeScene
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
              onClick={handleToggleMode}
              aria-label={mode === "dark" ? "Light preview mode" : "Dark preview mode"}
              title={modeToggleHint}
              className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                isDarkHud ? "hover:bg-white/10" : "hover:bg-black/5"
              }`}
            >
              {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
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

            {primaryOfficial ? (
              <a
                href={primaryOfficial.url}
                target="_blank"
                rel="noreferrer"
                aria-label={`${copy.actions.officialDesignSystem}: ${primaryOfficial.host}`}
                title={`${copy.actions.officialDesignSystem} · ${primaryOfficial.host}`}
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
              onClick={() => setLocale(activeLocale === "zh" ? "en" : "zh")}
              aria-label="Toggle language"
              className={`inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium transition-colors ${
                isDarkHud
                  ? "text-white/80 hover:bg-white/10 hover:text-white"
                  : "text-black/75 hover:bg-black/5 hover:text-black"
              }`}
            >
              {activeLocale === "zh" ? "EN" : "中"}
            </button>

            <Link
              to={detailRoute}
              params={{ lang: activeLocale, slug: system.slug }}
              search={{ view: "detail", scene: activeScene, mode }}
              title={copy.actions.inspectSpec}
              className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-medium whitespace-nowrap transition-colors ${
                isDarkHud
                  ? "text-white/85 hover:bg-white/10 hover:text-white"
                  : "text-black/80 hover:bg-black/5 hover:text-black"
              }`}
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.actions.inspectSpec}</span>
            </Link>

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
        )
      ) : null}
    </div>
  );
}
