import {
  appendCjkRulesToCss,
  scopeSystemCss,
  type ColorMode,
  type Locale,
  type SystemSceneId,
} from "@tonenote/core";
import * as React from "react";
import { getSystemSceneComponent } from "@/lib/brand-components";
import { getGalleryCopy } from "@/lib/i18n";
import { fetchPackText } from "@/lib/pack-client";
import "@/styles/registry-preview.css";

interface BrandPreviewFrameProps {
  slug: string;
  fontImportUrls: readonly string[];
  sceneId: SystemSceneId;
  mode: ColorMode;
  locale?: Locale;
  cjkEnabled?: boolean;
  /**
   * When true (framed detail card), isolates stacking context via `isolation: isolate` while
   * keeping `overflow-x-clip` so `position: sticky` headers and glass bars work naturally inside
   * scrollable preview stages.
   */
  contained?: boolean;
  /**
   * Optional additional scoped CSS rules (e.g. from Live Token Tuner) injected after pack tokens.
   */
  extraScopedCss?: string;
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

export function injectBrandFonts(fontImportUrls: readonly string[]) {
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
    sceneId: SystemSceneId;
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
          data-tone-mode={this.props.mode === "dark" ? "dark" : "light"}
          className="flex min-h-[420px] w-full flex-col items-center justify-center gap-3 bg-[var(--tone-bg-subtle)] p-8 text-center text-xs text-[var(--tone-ink-secondary)]"
        >
          <p style={{ fontFamily: "var(--tone-font-mono)" }}>
            {this.props.slug}/{this.props.sceneId}
          </p>
          <p className="max-w-md opacity-80">{this.state.error.message}</p>
          <button
            type="button"
            onClick={this.handleRetry}
            className="tone-surface tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-md)] px-3.5 py-1.5 text-xs font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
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
  extraScopedCss,
  className = "",
}: BrandPreviewFrameProps) {
  const SceneComponent = getSystemSceneComponent(slug, sceneId);
  const [loadedCss, setLoadedCss] = React.useState<{ slug: string; css: string } | null>(null);
  const [cssError, setCssError] = React.useState<string | null>(null);
  const [retryCount, setRetryCount] = React.useState(0);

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
  }, [slug, retryCount]);

  const rawTokensCss = loadedCss?.slug === slug ? loadedCss.css : null;

  const scopedCss = React.useMemo(() => {
    if (!rawTokensCss) return "";
    const effectiveCss = appendCjkRulesToCss(rawTokensCss, cjkEnabled);
    return scopeSystemCss(effectiveCss, slug);
  }, [rawTokensCss, cjkEnabled, slug]);

  React.useEffect(() => {
    injectBrandFonts(fontImportUrls);
  }, [fontImportUrls]);

  if (!SceneComponent) {
    return (
      <div
        data-tone-mode={mode === "dark" ? "dark" : "light"}
        className={[
          "flex min-h-[420px] items-center justify-center bg-[var(--tone-bg-subtle)] p-8 text-sm text-[var(--tone-ink-muted)]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        Scene not found: {slug}/{sceneId}
      </div>
    );
  }

  const loadingFallback = (
    <div
      role="status"
      data-tone-mode={mode === "dark" ? "dark" : "light"}
      aria-label={locale === "zh" ? "正在加载场景" : "Loading scene"}
      style={{ fontFamily: "var(--tone-font-mono)" }}
      className={[
        "flex min-h-[420px] w-full grow items-center justify-center bg-[var(--tone-bg-subtle)] p-8 text-xs tracking-wider text-[var(--tone-ink-muted)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <span className="inline-flex items-center gap-2">
        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[var(--tone-accent)]" />
        <span>
          {slug}/{sceneId}
        </span>
      </span>
    </div>
  );

  if (cssError) {
    const copy = getGalleryCopy(locale);
    return (
      <div
        role="alert"
        data-tone-mode={mode === "dark" ? "dark" : "light"}
        className={[
          "flex min-h-[420px] w-full flex-col items-center justify-center gap-3 bg-[var(--tone-bg-subtle)] p-8 text-center text-xs text-[var(--tone-ink-secondary)]",
          className,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        <p style={{ fontFamily: "var(--tone-font-mono)" }}>{slug}/tokens.css</p>
        <p className="max-w-md opacity-80">{cssError}</p>
        <button
          type="button"
          onClick={() => setRetryCount((c) => c + 1)}
          className="tone-surface tone-pressable tone-focus cursor-pointer rounded-[var(--tone-radius-md)] px-3.5 py-1.5 text-xs font-medium hover:border-[var(--tone-border-hover)] hover:bg-[var(--tone-bg-hover)]"
        >
          {copy.actions.retry}
        </button>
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
      style={contained ? { isolation: "isolate" } : undefined}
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
      {extraScopedCss ? <style dangerouslySetInnerHTML={{ __html: extraScopedCss }} /> : null}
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
