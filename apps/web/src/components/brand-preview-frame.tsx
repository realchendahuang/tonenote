import {
  appendCjkRulesToCss,
  scopeBrandCss,
  type BrandSceneId,
  type ColorMode,
  type Locale,
} from "@tonenote/core";
import * as React from "react";
import { getBrandSceneComponent } from "@/lib/brand-components";
import { getGalleryCopy } from "@/lib/i18n";
import { fetchPackText } from "@/lib/pack-client";

interface BrandPreviewFrameProps {
  slug: string;
  fontImportUrls: readonly string[];
  sceneId: BrandSceneId;
  mode: ColorMode;
  locale?: Locale;
  cjkEnabled?: boolean;
  /**
   * When true (framed detail card), applies `contain: layout paint` to trap `position: fixed`
   * overlays inside the preview box. Fullscreen keeps `overflow-x-clip` so `position: sticky` works.
   */
  contained?: boolean;
  className?: string;
}

const loadedFontFamilies = new Set<string>();
const loadedFontUrls = new Set<string>();
let preloadedScanned = false;

function extractGoogleFontFamilies(url: string): string[] {
  try {
    const parsed = new URL(url);
    if (parsed.hostname !== "fonts.googleapis.com") return [];
    return parsed.searchParams.getAll("family");
  } catch {
    return [];
  }
}

function scanPreloadedFonts() {
  if (preloadedScanned || typeof document === "undefined") return;
  preloadedScanned = true;
  for (const el of document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"]')) {
    if (!el.href) continue;
    loadedFontUrls.add(el.href);
    for (const fam of extractGoogleFontFamilies(el.href)) {
      loadedFontFamilies.add(fam);
    }
  }
}

function injectMissingFonts(fontImportUrls: readonly string[]) {
  if (typeof document === "undefined") return;
  scanPreloadedFonts();

  for (const url of fontImportUrls) {
    if (!url || loadedFontUrls.has(url)) continue;

    const families = extractGoogleFontFamilies(url);
    if (families.length > 0) {
      const missingFamilies = families.filter((fam) => !loadedFontFamilies.has(fam));
      if (missingFamilies.length === 0) {
        loadedFontUrls.add(url);
        continue;
      }

      const dedupUrl = new URL("https://fonts.googleapis.com/css2");
      for (const fam of missingFamilies) {
        dedupUrl.searchParams.append("family", fam);
        loadedFontFamilies.add(fam);
      }
      dedupUrl.searchParams.set("display", "swap");
      const finalHref = dedupUrl.toString();
      loadedFontUrls.add(url);
      if (loadedFontUrls.has(finalHref)) continue;
      loadedFontUrls.add(finalHref);

      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = finalHref;
      link.dataset.tnBrandFont = "1";
      document.head.appendChild(link);
    } else {
      loadedFontUrls.add(url);
      const link = document.createElement("link");
      link.rel = "stylesheet";
      link.href = url;
      link.dataset.tnBrandFont = "1";
      document.head.appendChild(link);
    }
  }
}

interface ErrorBoundaryState {
  error: Error | null;
}

class PreviewErrorBoundary extends React.Component<
  {
    slug: string;
    sceneId: BrandSceneId;
    mode: ColorMode;
    locale: Locale;
    children: React.ReactNode;
  },
  ErrorBoundaryState
> {
  state: ErrorBoundaryState = { error: null };

  static getDerivedStateFromError(error: Error): ErrorBoundaryState {
    return { error };
  }

  handleRetry = () => {
    this.setState({ error: null });
  };

  render() {
    if (this.state.error) {
      const copy = getGalleryCopy(this.props.locale);
      return (
        <div
          role="alert"
          className={[
            "flex min-h-[420px] w-full flex-col items-center justify-center gap-3 p-8 text-center text-xs",
            this.props.mode === "dark"
              ? "bg-[#111110] text-white/75"
              : "bg-[var(--gallery-subtle)] text-[var(--gallery-secondary)]",
          ].join(" ")}
        >
          <p className="font-mono">
            {this.props.slug}/{this.props.sceneId}
          </p>
          <p className="max-w-md opacity-80">{this.state.error.message}</p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="rounded-full border border-current/25 px-3.5 py-1.5 text-xs font-medium transition-opacity hover:opacity-80"
          >
            {copy.actions.retry}
          </button>
        </div>
      );
    }
    return this.props.children;
  }
}

export function BrandPreviewFrame({
  slug,
  fontImportUrls,
  sceneId,
  mode,
  locale = "zh",
  cjkEnabled = false,
  contained = false,
  className = "",
}: BrandPreviewFrameProps) {
  const SceneComponent = getBrandSceneComponent(slug, sceneId);
  const [loadedCss, setLoadedCss] = React.useState<{ slug: string; css: string } | null>(null);
  const [cssError, setCssError] = React.useState<string | null>(null);

  React.useEffect(() => {
    let active = true;
    setCssError(null);
    fetchPackText(`/packs/${slug}/tokens.css`)
      .then((css) => {
        if (active) setLoadedCss({ slug, css });
      })
      .catch((err: unknown) => {
        if (active) {
          setCssError(err instanceof Error ? err.message : "Failed to load tokens.css");
        }
      });
    return () => {
      active = false;
    };
  }, [slug]);

  const rawTokensCss = loadedCss?.slug === slug ? loadedCss.css : null;

  const scopedCss = React.useMemo(() => {
    if (!rawTokensCss) return "";
    const effectiveCss = appendCjkRulesToCss(rawTokensCss, cjkEnabled);
    return scopeBrandCss(effectiveCss, slug);
  }, [rawTokensCss, cjkEnabled, slug]);

  React.useEffect(() => {
    injectMissingFonts(fontImportUrls);
  }, [fontImportUrls]);

  if (!SceneComponent) {
    return (
      <div className="flex min-h-[420px] items-center justify-center bg-[var(--gallery-subtle)] p-8 text-sm text-[var(--gallery-muted)]">
        Scene not found: {slug}/{sceneId}
      </div>
    );
  }

  const loadingFallback = (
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
        <span>
          {slug}/{sceneId}
        </span>
      </span>
    </div>
  );

  if (cssError) {
    return (
      <div
        role="alert"
        className="flex min-h-[420px] items-center justify-center bg-[var(--gallery-subtle)] p-8 text-xs text-[var(--gallery-muted)]"
      >
        {cssError}
      </div>
    );
  }

  if (rawTokensCss === null) {
    return loadingFallback;
  }

  return (
    <div
      data-tn-brand={slug}
      data-tn-mode={mode}
      style={contained ? { contain: "layout paint" } : undefined}
      className={[
        mode === "dark" ? "dark" : "",
        cjkEnabled ? "tn-prose-cjk" : "",
        "relative flex w-full flex-col overflow-x-clip [&>*:not(style)]:grow",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <style dangerouslySetInnerHTML={{ __html: scopedCss }} />
      <PreviewErrorBoundary
        key={`${slug}:${sceneId}`}
        slug={slug}
        sceneId={sceneId}
        mode={mode}
        locale={locale}
      >
        <React.Suspense fallback={loadingFallback}>
          <SceneComponent locale={locale} />
        </React.Suspense>
      </PreviewErrorBoundary>
    </div>
  );
}
