import * as React from "react";
import {
  scopeBrandCss,
  type BrandPack,
  type BrandSceneId,
  type ColorMode,
  type Locale,
} from "@tonenote/core";
import { getBrandSceneComponent } from "@/lib/brand-components";

interface BrandPreviewFrameProps {
  brand: BrandPack;
  sceneId: BrandSceneId;
  mode: ColorMode;
  locale?: Locale;
  cjkEnabled?: boolean;
  className?: string;
}

export function BrandPreviewFrame({
  brand,
  sceneId,
  mode,
  locale = "zh",
  cjkEnabled = false,
  className = "",
}: BrandPreviewFrameProps) {
  const SceneComponent = getBrandSceneComponent(brand.manifest.slug, sceneId);

  const scopedCss = React.useMemo(
    () => scopeBrandCss(brand.tokensCss, brand.manifest.slug),
    [brand.tokensCss, brand.manifest.slug]
  );

  React.useEffect(() => {
    const existing = new Set(
      Array.from(document.querySelectorAll<HTMLLinkElement>('link[data-tn-brand-font="1"]')).map(
        (el) => el.href
      )
    );
    for (const url of brand.manifest.fontImportUrls) {
      if (!existing.has(url)) {
        const link = document.createElement("link");
        link.rel = "stylesheet";
        link.href = url;
        link.dataset.tnBrandFont = "1";
        document.head.appendChild(link);
      }
    }
  }, [brand.manifest.fontImportUrls]);

  if (!SceneComponent) {
    return (
      <div className="flex min-h-[420px] items-center justify-center bg-[var(--gallery-subtle)] p-8 text-sm text-[var(--gallery-muted)]">
        Scene not found: {brand.manifest.slug}/{sceneId}
      </div>
    );
  }

  return (
    <div
      data-tn-brand={brand.manifest.slug}
      data-tn-mode={mode}
      className={[
        mode === "dark" ? "dark" : "",
        cjkEnabled ? "tn-prose-cjk" : "",
        "relative flex w-full flex-col overflow-x-hidden [&>*:not(style)]:grow",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <React.Suspense
        fallback={
          <div
            role="status"
            aria-label={locale === "zh" ? "正在加载场景" : "Loading scene"}
            className={[
              "flex min-h-[420px] w-full grow items-center justify-center p-8 font-mono text-xs tracking-wider",
              mode === "dark"
                ? "bg-[#0d0d0d] text-white/45"
                : "bg-[var(--gallery-subtle)] text-[var(--gallery-muted)]",
            ].join(" ")}
          >
            <span className="inline-flex items-center gap-2">
              <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-current" />
              <span>{brand.manifest.slug}/{sceneId}</span>
            </span>
          </div>
        }
      >
        <SceneComponent locale={locale} />
      </React.Suspense>
    </div>
  );
}
