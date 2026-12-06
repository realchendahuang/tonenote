import {
  useToneGlassGlint,
  useToneLiquidRefraction,
} from "@registry/systems/brands/tone/primitives";
import { Link } from "@tanstack/react-router";
import type { ColorMode, Locale, SystemSceneId } from "@tonenote/core";
import {
  ArrowLeft,
  ChevronDown,
  ChevronUp,
  LayoutPanelTop,
  Minimize2,
  Monitor,
  Moon,
  Smartphone,
  Sun,
  Tablet,
  Wifi,
} from "lucide-react";
import * as React from "react";
import { getGalleryCopy } from "@/lib/i18n";
import type { LocalizedDetailRoute, LocalizedGalleryRoute } from "@/lib/locale-url";

export type PreviewViewportMode = "desktop" | "tablet" | "mobile";

export interface HudSceneItem<TScene extends string = SystemSceneId> {
  id: TScene;
  title: { zh: string; en: string };
  summary?: { zh: string; en: string };
}

export interface HudInspectLink {
  to: LocalizedDetailRoute;
  params: { slug: string };
  search: { view: "detail"; scene: SystemSceneId; mode: ColorMode };
}

const DOT_MATRIX_STYLE: React.CSSProperties = {
  backgroundImage:
    "radial-gradient(color-mix(in srgb, var(--tone-ink) 10%, transparent) 1px, transparent 1px)",
  backgroundSize: "16px 16px",
};

export function ViewportDeviceFrame({
  viewport,
  mode,
  title,
  iframeSrc,
  iframeTitle,
  iframeKey,
  embedded = false,
  children,
}: {
  viewport: "tablet" | "mobile";
  mode: ColorMode;
  title: string;
  iframeSrc?: string;
  iframeTitle?: string;
  iframeKey?: string;
  embedded?: boolean;
  children?: React.ReactNode;
}) {
  const isMobile = viewport === "mobile";

  return (
    <div
      data-tone-mode={mode === "dark" ? "dark" : "light"}
      style={{
        backgroundColor: "var(--tone-bg-recessed)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
        ...DOT_MATRIX_STYLE,
      }}
      className={[
        "flex w-full flex-col items-center justify-center px-4 transition-colors duration-[var(--tone-dur-control)]",
        embedded ? "py-6 sm:py-8" : "min-h-dvh pt-8 pb-24",
      ].join(" ")}
    >
      <div
        className={[
          "max-w-full border border-[var(--tone-border-strong)] bg-[#0c0c0e] shadow-[var(--tone-shadow-lg)] dark:border-white/15",
          isMobile ? "w-[404px] rounded-[44px] p-[7px]" : "w-[784px] rounded-[26px] p-[8px]",
        ].join(" ")}
      >
        <div
          data-tone-mode={mode === "dark" ? "dark" : "light"}
          data-tn-mode={mode}
          className={[
            mode === "dark" ? "dark" : "",
            "flex flex-col overflow-hidden bg-[var(--tone-bg)] text-[var(--tone-ink)]",
            isMobile ? "rounded-[37px]" : "rounded-[18px]",
          ].join(" ")}
        >
          {isMobile ? (
            <div className="flex shrink-0 items-center justify-between border-b border-[var(--tone-border-subtle)] bg-[var(--tone-bg)] px-6 pt-3 pb-2 text-[11px] font-semibold text-[var(--tone-ink)]">
              <span className="tone-tabular">9:41</span>
              <span
                aria-hidden="true"
                className="h-[22px] w-[88px] rounded-full bg-[#09090b] ring-1 ring-white/10"
              />
              <span className="inline-flex items-center gap-1.5 text-[var(--tone-ink-secondary)]">
                <Wifi className="h-3 w-3" />
                <span className="inline-flex h-[10px] w-[18px] items-center rounded-[3px] border border-current p-[1px]">
                  <span className="h-full w-3 rounded-[1.5px] bg-current" />
                </span>
              </span>
            </div>
          ) : (
            <div
              style={{ fontFamily: "var(--tone-font-mono)" }}
              className="tone-tabular flex shrink-0 items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-sidebar)] px-4 py-2 text-[11px] text-[var(--tone-ink-muted)]"
            >
              <div className="flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
                <span className="h-2 w-2 rounded-full bg-[var(--tone-border-strong)]" />
              </div>
              <span className="truncate px-3 text-[var(--tone-ink-secondary)]">{title}</span>
              <span className="text-[10px] text-[var(--tone-ink-faint)]">768px</span>
            </div>
          )}

          {children ? (
            <div
              className={[
                "tone-scrollbar w-full overflow-x-clip overflow-y-auto",
                embedded
                  ? isMobile
                    ? "h-[680px] max-h-[70vh]"
                    : "h-[680px] max-h-[72vh]"
                  : "h-[740px] max-h-[calc(100vh-180px)]",
              ].join(" ")}
            >
              {children}
            </div>
          ) : (
            <iframe
              key={iframeKey}
              src={iframeSrc}
              title={iframeTitle ?? title}
              className={[
                "block w-full border-0",
                embedded
                  ? isMobile
                    ? "h-[680px] max-h-[70vh]"
                    : "h-[680px] max-h-[72vh]"
                  : "h-[740px] max-h-[calc(100vh-180px)]",
              ].join(" ")}
            />
          )}

          {isMobile ? (
            <div className="flex shrink-0 justify-center bg-[var(--tone-bg)] pt-1.5 pb-2">
              <span className="h-1 w-28 rounded-full bg-[var(--tone-ink)]/20" />
            </div>
          ) : null}
        </div>
      </div>
    </div>
  );
}

export function PreviewFloatingHud<TScene extends string = SystemSceneId>({
  systemName,
  locale,
  mode,
  viewport,
  scenes,
  activeScene,
  getSceneLabel,
  galleryRoute,
  backLabel,
  modeHint,
  collapsed,
  onSetCollapsed,
  onSelectScene,
  onToggleMode,
  onSelectViewport,
  onToggleLocale,
  onOpenDelivery,
  onInspectSpec,
  onExitFullscreen,
  inspectLink,
}: {
  systemName: string;
  locale: Locale;
  mode: ColorMode;
  viewport: PreviewViewportMode;
  scenes: ReadonlyArray<HudSceneItem<TScene>>;
  activeScene: TScene;
  getSceneLabel: (sceneId: TScene, fullTitle: string) => string;
  galleryRoute?: LocalizedGalleryRoute;
  backLabel: string;
  modeHint: string;
  primaryOfficial?: { url: string; ariaLabel: string; title: string } | null;
  collapsed: boolean;
  onSetCollapsed: (next: boolean) => void;
  onSelectScene: (sceneId: TScene) => void;
  onToggleMode: () => void;
  onSelectViewport: (next: PreviewViewportMode) => void;
  onToggleLocale: () => void;
  onOpenDelivery: () => void;
  onInspectSpec?: () => void;
  onExitFullscreen?: () => void;
  inspectLink?: HudInspectLink;
}) {
  const copy = getGalleryCopy(locale);
  const toneMode = mode === "dark" ? "dark" : "light";
  const isZh = locale === "zh";
  const pillGlint = useToneGlassGlint(true);
  const barGlint = useToneGlassGlint(true);
  const pillRef = React.useRef<HTMLButtonElement | null>(null);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const pillOptics = useToneLiquidRefraction(pillRef, {
    enabled: collapsed,
    variant: "regular",
    dispersion: 1.4,
  });
  const barOptics = useToneLiquidRefraction(barRef, {
    enabled: !collapsed,
    variant: "regular",
    dispersion: 1.4,
  });

  if (collapsed) {
    return (
      <div data-tone-mode={toneMode} className={mode === "dark" ? "dark" : ""}>
        <button
          ref={pillRef}
          type="button"
          data-tone-glass-surface="true"
          onClick={() => onSetCollapsed(false)}
          onPointerMove={pillGlint.onPointerMove}
          onPointerLeave={pillGlint.onPointerLeave}
          aria-label={copy.actions.showHud}
          title={copy.actions.showHud}
          style={{ fontFamily: "var(--tone-font-sans)", ...pillOptics.backdropStyle }}
          className="tone-glass-btn tone-glass-interactive tone-pressable tone-focus fixed right-4 bottom-[max(1rem,var(--tone-safe-bottom))] z-[999] inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 text-[12px] font-medium text-[var(--tone-ink)]"
        >
          {pillOptics.filterNode}
          <span className="relative z-10">{systemName}</span>
          <ChevronUp className="relative z-10 h-3.5 w-3.5 opacity-75" />
        </button>
      </div>
    );
  }

  return (
    <div data-tone-mode={toneMode} className={mode === "dark" ? "dark" : ""}>
      <div
        ref={barRef}
        data-tone-glass-surface="true"
        onPointerMove={barGlint.onPointerMove}
        onPointerLeave={barGlint.onPointerLeave}
        style={{ fontFamily: "var(--tone-font-sans)", ...barOptics.backdropStyle }}
        className="tone-chrome-glass tone-floating-bar tone-glass-interactive fixed inset-x-3 bottom-[max(0.75rem,var(--tone-safe-bottom))] z-[999] mx-auto max-w-[calc(100vw-24px)] px-2.5 py-1.5 text-[12px] text-[var(--tone-ink)] sm:bottom-[max(1rem,var(--tone-safe-bottom))] sm:w-fit"
      >
        {barOptics.filterNode}
        <div className="tone-no-scrollbar relative z-10 flex flex-nowrap items-center gap-1 overflow-x-auto">
          {onExitFullscreen ? (
            <button
              type="button"
              onClick={onExitFullscreen}
              aria-label={isZh ? "退出全屏 (ESC)" : "Exit fullscreen (ESC)"}
              title={isZh ? "退出全屏 (ESC)" : "Exit fullscreen (ESC)"}
              className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2.5 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <Minimize2 className="h-3.5 w-3.5" />
              <span className="hidden md:inline">{isZh ? "退出" : "Exit"}</span>
            </button>
          ) : galleryRoute ? (
            <Link
              to={galleryRoute}
              aria-label={backLabel}
              title={backLabel}
              className="tone-focus tone-pressable inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden max-w-[110px] truncate md:inline">{systemName}</span>
            </Link>
          ) : null}

          <span className="h-3.5 w-px shrink-0 bg-[var(--tone-border-strong)]" />

          <div
            role="tablist"
            aria-label={isZh ? "场景切换" : "Scene switcher"}
            className="flex shrink-0 items-center gap-0.5"
          >
            {scenes.map((s) => {
              const active = s.id === activeScene;
              const fullTitle = s.title[locale];
              const compactLabel = getSceneLabel(s.id, fullTitle);
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={fullTitle}
                  onClick={() => onSelectScene(s.id)}
                  className={[
                    "tone-focus tone-pressable max-w-[116px] shrink-0 cursor-pointer truncate rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)]",
                    active
                      ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
                      : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  {compactLabel}
                </button>
              );
            })}
          </div>

          <span className="h-3.5 w-px shrink-0 bg-[var(--tone-border-strong)]" />

          <button
            type="button"
            onClick={onToggleMode}
            aria-label={mode === "dark" ? "Light preview mode" : "Dark preview mode"}
            title={modeHint}
            className="tone-focus tone-pressable inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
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
                onClick={() => onSelectViewport(id)}
                aria-label={label}
                aria-pressed={viewport === id}
                title={label}
                className={[
                  "tone-focus tone-pressable inline-flex h-7 w-7 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] transition-colors duration-[var(--tone-dur-micro)]",
                  viewport === id
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                    : "text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                <Icon className="h-3.5 w-3.5" />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {isZh ? "EN" : "中"}
          </button>

          {inspectLink ? (
            <Link
              to={inspectLink.to}
              params={inspectLink.params}
              search={inspectLink.search}
              title={copy.actions.inspectSpec}
              className="tone-focus tone-pressable inline-flex h-7 shrink-0 items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.actions.inspectSpec}</span>
            </Link>
          ) : onInspectSpec ? (
            <button
              type="button"
              onClick={onInspectSpec}
              aria-label={isZh ? "源码" : "Source"}
              title={isZh ? "源码" : "Source"}
              className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{isZh ? "源码" : "Source"}</span>
            </button>
          ) : null}

          <button
            type="button"
            onClick={onOpenDelivery}
            className="tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2.5 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] sm:px-3"
          >
            <span>{copy.actions.useWithAi}</span>
          </button>

          <button
            type="button"
            onClick={() => onSetCollapsed(true)}
            aria-label={copy.actions.hideHud}
            title={copy.actions.hideHud}
            className="tone-focus tone-pressable inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
