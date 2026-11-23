import { Link } from "@tanstack/react-router";
import type { BrandManifest, BrandSceneId, ColorMode, Locale } from "@tonenote/core";
import { ArrowLeft, Minimize2, Moon, Sun } from "lucide-react";
import * as React from "react";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";
import { getGalleryCopy } from "@/lib/i18n";
import { getCachedBrandManifest, loadBrandManifest } from "@/lib/pack-client";
import { useGallery } from "@/state/gallery-store";

export function BrandPreviewPage({
  slug,
  scene,
  initialMode,
  embedded = false,
  cjkOverride,
  langOverride,
}: {
  slug: string;
  scene: string;
  initialMode?: string;
  embedded?: boolean;
  cjkOverride?: boolean;
  langOverride?: Locale;
}) {
  const { locale, setLocale, cjkEnabled, openDeliveryFor } = useGallery();
  const activeLocale = langOverride ?? locale;
  const copy = getGalleryCopy(activeLocale);

  const [manifest, setManifest] = React.useState<BrandManifest | null>(() =>
    getCachedBrandManifest(slug)
  );
  const [notFound, setNotFound] = React.useState<boolean>(false);

  const [activeScene, setActiveScene] = React.useState<BrandSceneId>(
    (scene as BrandSceneId) || "landing"
  );
  const [mode, setMode] = React.useState<ColorMode>(() =>
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (getCachedBrandManifest(slug)?.defaultMode ?? "light")
  );

  React.useEffect(() => {
    setActiveScene((scene as BrandSceneId) || "landing");
  }, [scene]);

  React.useEffect(() => {
    if (initialMode === "dark" || initialMode === "light") {
      setMode(initialMode);
    }
  }, [initialMode]);

  React.useEffect(() => {
    let active = true;
    setNotFound(false);
    const cached = getCachedBrandManifest(slug);
    if (cached) {
      setManifest(cached);
      if (initialMode !== "dark" && initialMode !== "light") {
        setMode(cached.defaultMode);
      }
      return;
    }

    setManifest(null);
    loadBrandManifest(slug)
      .then((loaded) => {
        if (!active) return;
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
  }, [slug, initialMode]);

  const brand = manifest?.slug === slug ? manifest : null;

  React.useEffect(() => {
    if (brand && !embedded) {
      document.title =
        activeLocale === "zh"
          ? `${brand.name.zh} · ${activeScene} ｜ ToneNote · 氛围手册`
          : `${brand.name.en} · ${activeScene} — ToneNote`;
    }
  }, [brand, activeScene, activeLocale, embedded]);

  if (notFound) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[var(--gallery-bg)] text-sm">
        <span>Brand not found: {slug}</span>
        <Link to="/$lang" params={{ lang: activeLocale }} className="underline">
          {copy.actions.back}
        </Link>
      </div>
    );
  }

  if (!brand) {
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

  const isEmbedded = embedded || (typeof window !== "undefined" && window.self !== window.top);
  const resolvedCjk = cjkOverride ?? cjkEnabled;
  const isDarkHud = mode === "dark";

  return (
    <div className="relative min-h-screen w-full overflow-x-clip">
      <BrandPreviewFrame
        slug={brand.slug}
        fontImportUrls={brand.fontImportUrls}
        sceneId={activeScene}
        mode={mode}
        locale={activeLocale}
        cjkEnabled={resolvedCjk}
        contained={false}
        className="min-h-screen"
      />

      {/* Compact single-row floating HUD — hidden inside embedded 390px iframe previews */}
      {!isEmbedded ? (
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
            params={{ lang: activeLocale }}
            title={copy.actions.back}
            className={`inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 font-medium ${
              isDarkHud ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>

          <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/15"}`} />

          <div className="flex shrink-0 items-center gap-0.5" role="tablist">
            {brand.scenes.map((s) => (
              <button
                key={s.id}
                type="button"
                role="tab"
                aria-selected={s.id === activeScene}
                onClick={() => setActiveScene(s.id)}
                className={`shrink-0 rounded-full px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors sm:px-2.5 ${
                  s.id === activeScene
                    ? isDarkHud
                      ? "bg-white text-[#121211]"
                      : "bg-[#121211] text-white"
                    : isDarkHud
                      ? "text-white/70 hover:bg-white/10"
                      : "text-black/65 hover:bg-black/5"
                }`}
              >
                {s.title[activeLocale]}
              </button>
            ))}
          </div>

          <span className={`h-3.5 w-px shrink-0 ${isDarkHud ? "bg-white/15" : "bg-black/15"}`} />

          <button
            type="button"
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            aria-label="Toggle Light/Dark mode"
            className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full ${
              isDarkHud ? "hover:bg-white/10" : "hover:bg-black/5"
            }`}
          >
            {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setLocale(activeLocale === "zh" ? "en" : "zh")}
            aria-label="Toggle language"
            className={`inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium ${
              isDarkHud
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-black/75 hover:bg-black/5 hover:text-black"
            }`}
          >
            {activeLocale === "zh" ? "EN" : "中"}
          </button>

          <Link
            to="/$lang/brands/$slug"
            params={{ lang: activeLocale, slug: brand.slug }}
            search={{ view: "detail", scene: activeScene, mode }}
            title={copy.actions.minimize}
            className={`inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-medium ${
              isDarkHud
                ? "text-white/80 hover:bg-white/10 hover:text-white"
                : "text-black/75 hover:bg-black/5 hover:text-black"
            }`}
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.actions.minimize}</span>
          </Link>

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
      ) : null}
    </div>
  );
}
