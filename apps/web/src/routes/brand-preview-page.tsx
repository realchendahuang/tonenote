import * as React from "react";
import { Link } from "@tanstack/react-router";
import { ArrowLeft, Minimize2, Moon, Sun } from "lucide-react";
import type { BrandSceneId, ColorMode, Locale } from "@tonenote/core";
import { tonenoteBundle } from "@tonenote/core/generated";
import { useGallery } from "@/state/gallery-store";
import { getGalleryCopy } from "@/lib/i18n";
import { BrandPreviewFrame } from "@/components/brand-preview-frame";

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

  const brand = React.useMemo(
    () => tonenoteBundle.brands.find((b) => b.manifest.slug === slug),
    [slug]
  );

  const [activeScene, setActiveScene] = React.useState<BrandSceneId>(
    (scene as BrandSceneId) || "landing"
  );
  const [mode, setMode] = React.useState<ColorMode>(
    initialMode === "dark" || initialMode === "light"
      ? initialMode
      : (brand?.manifest.defaultMode ?? "light")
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
    if (brand && !embedded) {
      document.title =
        activeLocale === "zh"
          ? `${brand.manifest.name.zh} · ${activeScene} ｜ ToneNote · 氛围手册`
          : `${brand.manifest.name.en} · ${activeScene} — ToneNote`;
    }
  }, [brand, activeScene, activeLocale, embedded]);

  if (!brand) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-3 bg-[var(--gallery-bg)] text-sm">
        <span>Brand not found: {slug}</span>
        <Link to="/$lang" params={{ lang: activeLocale }} className="underline">
          {copy.actions.back}
        </Link>
      </div>
    );
  }

  const isEmbedded =
    embedded || (typeof window !== "undefined" && window.self !== window.top);
  const resolvedCjk = cjkOverride ?? cjkEnabled;

  return (
    <div className="relative min-h-screen w-full">
      <BrandPreviewFrame
        brand={brand}
        sceneId={activeScene}
        mode={mode}
        locale={activeLocale}
        cjkEnabled={resolvedCjk}
        className="min-h-screen"
      />

      {/* Compact single-row floating HUD — hidden inside embedded 390px iframe previews */}
      {!isEmbedded ? (
        <div className="fixed right-3 bottom-3 left-3 z-50 mx-auto flex max-w-fit flex-nowrap items-center gap-1.5 overflow-x-auto rounded-full border border-black/15 bg-white/92 px-2.5 py-1.5 text-xs text-[#121211] shadow-xl backdrop-blur-md sm:right-4 sm:bottom-4 sm:left-auto">
          <Link
            to="/$lang"
            params={{ lang: activeLocale }}
            title={copy.actions.back}
            className="inline-flex shrink-0 items-center gap-1 rounded-full px-2 py-1 font-medium hover:bg-black/5"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
          </Link>

          <span className="h-3.5 w-px shrink-0 bg-black/15" />

          <div className="flex shrink-0 items-center gap-0.5">
            {brand.manifest.scenes.map((s) => (
              <button
                key={s.id}
                type="button"
                onClick={() => setActiveScene(s.id)}
                className={`shrink-0 whitespace-nowrap rounded-full px-2 py-1 text-[11px] font-medium transition-colors sm:px-2.5 ${
                  s.id === activeScene
                    ? "bg-[#121211] text-white"
                    : "text-black/65 hover:bg-black/5"
                }`}
              >
                {s.title[activeLocale]}
              </button>
            ))}
          </div>

          <span className="h-3.5 w-px shrink-0 bg-black/15" />

          <button
            type="button"
            onClick={() => setMode((m) => (m === "dark" ? "light" : "dark"))}
            aria-label="Toggle Light/Dark mode"
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full hover:bg-black/5"
          >
            {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <button
            type="button"
            onClick={() => setLocale(activeLocale === "zh" ? "en" : "zh")}
            aria-label="Toggle language"
            className="inline-flex h-7 shrink-0 items-center justify-center rounded-full px-2 text-[11px] font-medium text-black/75 hover:bg-black/5 hover:text-black"
          >
            {activeLocale === "zh" ? "EN" : "中"}
          </button>

          <Link
            to="/$lang/brands/$slug"
            params={{ lang: activeLocale, slug: brand.manifest.slug }}
            search={{ view: "detail", scene: activeScene, mode }}
            title={copy.actions.minimize}
            className="inline-flex h-7 shrink-0 items-center gap-1 rounded-full px-2 text-[11px] font-medium text-black/75 hover:bg-black/5 hover:text-black"
          >
            <Minimize2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{copy.actions.minimize}</span>
          </Link>

          <button
            type="button"
            onClick={() => openDeliveryFor(brand.manifest.slug)}
            className="inline-flex shrink-0 whitespace-nowrap items-center rounded-full bg-[#121211] px-2.5 py-1 text-[11px] font-medium text-white hover:opacity-90 sm:px-3"
          >
            <span>{copy.actions.useWithAi}</span>
          </button>
        </div>
      ) : null}
    </div>
  );
}
