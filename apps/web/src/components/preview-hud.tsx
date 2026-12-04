import { Link } from "@tanstack/react-router";
import type { ColorMode, Locale, SystemSceneId } from "@tonenote/core";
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
import { useToneGlassGlint, useToneLiquidRefraction } from "@/components/tone-chrome";
import { getGalleryCopy } from "@/lib/i18n";
import type { LocalizedDetailRoute, LocalizedGalleryRoute } from "@/lib/locale-url";

export type PreviewViewportMode = "desktop" | "tablet" | "mobile";

export interface HudSceneItem {
  id: SystemSceneId;
  title: { zh: string; en: string };
  summary?: { zh: string; en: string };
}

export interface HudInspectLink {
  to: LocalizedDetailRoute;
  params: { slug: string };
  search: { view: "detail"; scene: SystemSceneId; mode: ColorMode };
}

export function ViewportDeviceFrame({
  viewport,
  mode,
  title,
  iframeSrc,
  iframeTitle,
  iframeKey,
}: {
  viewport: "tablet" | "mobile";
  mode: ColorMode;
  title: string;
  iframeSrc: string;
  iframeTitle: string;
  iframeKey: string;
}) {
  return (
    <div
      data-tone-mode={mode === "dark" ? "dark" : "light"}
      style={{
        backgroundColor: "var(--tone-bg-recessed)",
        color: "var(--tone-ink)",
        fontFamily: "var(--tone-font-sans)",
      }}
      className="flex min-h-dvh w-full flex-col items-center justify-center px-4 pt-8 pb-24 transition-colors duration-[var(--tone-dur-control)]"
    >
      <div
        className={[
          "max-w-full overflow-hidden border border-[var(--tone-border-strong)] bg-[var(--tone-bg-card)] shadow-[var(--tone-shadow-lg)]",
          viewport === "mobile" ? "w-[390px] rounded-[28px]" : "w-[768px] rounded-[20px]",
        ].join(" ")}
      >
        <div
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular flex items-center justify-between border-b border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] px-4 py-2 text-[10px] text-[var(--tone-ink-faint)]"
        >
          <span>{title}</span>
          <span>{viewport === "mobile" ? "390px" : "768px"}</span>
        </div>
        <iframe
          key={iframeKey}
          src={iframeSrc}
          title={iframeTitle}
          className="block h-[760px] max-h-[calc(100vh-140px)] w-full border-0"
        />
      </div>
    </div>
  );
}

export function PreviewFloatingHud({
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
  primaryOfficial,
  collapsed,
  onSetCollapsed,
  onSelectScene,
  onToggleMode,
  onSelectViewport,
  onToggleLocale,
  onOpenDelivery,
  onInspectSpec,
  inspectLink,
}: {
  systemName: string;
  locale: Locale;
  mode: ColorMode;
  viewport: PreviewViewportMode;
  scenes: ReadonlyArray<HudSceneItem>;
  activeScene: SystemSceneId;
  getSceneLabel: (sceneId: SystemSceneId, fullTitle: string) => string;
  galleryRoute: LocalizedGalleryRoute;
  backLabel: string;
  modeHint: string;
  primaryOfficial?: { url: string; ariaLabel: string; title: string } | null;
  collapsed: boolean;
  onSetCollapsed: (next: boolean) => void;
  onSelectScene: (sceneId: SystemSceneId) => void;
  onToggleMode: () => void;
  onSelectViewport: (next: PreviewViewportMode) => void;
  onToggleLocale: () => void;
  onOpenDelivery: () => void;
  onInspectSpec?: () => void;
  inspectLink?: HudInspectLink;
}) {
  const copy = getGalleryCopy(locale);
  const pillGlint = useToneGlassGlint(true);
  const barGlint = useToneGlassGlint(true);
  const pillRef = React.useRef<HTMLButtonElement | null>(null);
  const barRef = React.useRef<HTMLDivElement | null>(null);
  const pillOptics = useToneLiquidRefraction(pillRef, {
    enabled: collapsed,
    variant: "regular",
    dispersion: 1.6,
  });
  const barOptics = useToneLiquidRefraction(barRef, {
    enabled: !collapsed,
    variant: "regular",
    dispersion: 1.6,
  });
  const toneMode = mode === "dark" ? "dark" : "light";

  if (collapsed) {
    return (
      <div data-tone-mode={toneMode}>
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
          className="tone-glass-btn tone-glass-interactive tone-pressable tone-focus fixed right-4 bottom-[max(1rem,var(--tone-safe-bottom))] z-[999] inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-3 text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
        >
          {pillOptics.filterNode}
          <span className="relative z-10">{systemName}</span>
          <ChevronUp className="relative z-10 h-3.5 w-3.5 opacity-75" />
        </button>
      </div>
    );
  }

  return (
    <div data-tone-mode={toneMode}>
      <div
        ref={barRef}
        data-tone-glass-surface="true"
        onPointerMove={barGlint.onPointerMove}
        onPointerLeave={barGlint.onPointerLeave}
        style={{ fontFamily: "var(--tone-font-sans)", ...barOptics.backdropStyle }}
        className="tone-chrome-glass tone-floating-bar tone-glass-interactive fixed inset-x-3 bottom-[max(0.75rem,var(--tone-safe-bottom))] z-[999] mx-auto max-w-fit px-2.5 py-1.5 text-[length:var(--tone-text-sm)] sm:bottom-[max(1rem,var(--tone-safe-bottom))]"
      >
        {barOptics.filterNode}
        <div className="tone-no-scrollbar relative z-10 flex flex-nowrap items-center gap-1.5 overflow-x-auto">
          <Link
            to={galleryRoute}
            aria-label={backLabel}
            title={backLabel}
            className="tone-focus tone-pressable relative z-10 inline-flex h-7 shrink-0 items-center gap-1.5 rounded-[var(--tone-radius-pill)] px-2 font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span className="hidden max-w-[120px] truncate md:inline">{systemName}</span>
          </Link>

          <span className="relative z-10 h-3.5 w-px shrink-0 bg-[var(--tone-border-strong)]" />

          <div
            role="tablist"
            aria-label={locale === "zh" ? "场景切换" : "Scene switcher"}
            className="relative z-10 flex shrink-0 items-center gap-0.5"
          >
            {scenes.map((s) => {
              const active = s.id === activeScene;
              const fullTitle = s.title[locale];
              const compactLabel = getSceneLabel(s.id, fullTitle);
              const tooltip = s.summary?.[locale]
                ? `${fullTitle} — ${s.summary[locale]}`
                : fullTitle;
              return (
                <button
                  key={s.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  title={tooltip}
                  onClick={() => onSelectScene(s.id)}
                  className={[
                    "tone-focus tone-pressable max-w-[116px] shrink-0 cursor-pointer truncate rounded-[var(--tone-radius-pill)] px-2 py-1 text-[11px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] sm:px-2.5",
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

          <span className="relative z-10 h-3.5 w-px shrink-0 bg-[var(--tone-border-strong)]" />

          <button
            type="button"
            onClick={onToggleMode}
            aria-label={mode === "dark" ? "Light preview mode" : "Dark preview mode"}
            title={modeHint}
            className="tone-focus tone-pressable relative z-10 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {mode === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
          </button>

          <div
            className="relative z-10 hidden shrink-0 items-center gap-0.5 sm:flex"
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

          {primaryOfficial ? (
            <a
              href={primaryOfficial.url}
              target="_blank"
              rel="noreferrer"
              aria-label={primaryOfficial.ariaLabel}
              title={primaryOfficial.title}
              className="tone-focus relative z-10 hidden h-7 w-7 shrink-0 items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] lg:inline-flex"
            >
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          ) : null}

          <button
            type="button"
            onClick={onToggleLocale}
            aria-label="Toggle language"
            className="tone-focus tone-pressable relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            {locale === "zh" ? "EN" : "中"}
          </button>

          {inspectLink ? (
            <Link
              to={inspectLink.to}
              params={inspectLink.params}
              search={inspectLink.search}
              title={copy.actions.inspectSpec}
              className="tone-focus tone-pressable relative z-10 inline-flex h-7 shrink-0 items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">{copy.actions.inspectSpec}</span>
            </Link>
          ) : (
            <button
              type="button"
              onClick={onInspectSpec}
              aria-label={copy.actions.inspectSpec}
              title={copy.actions.inspectSpec}
              className="tone-focus tone-pressable relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] px-2 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-secondary)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              <LayoutPanelTop className="h-3.5 w-3.5" />
              <span>{copy.actions.inspectSpec}</span>
            </button>
          )}

          <button
            type="button"
            onClick={onOpenDelivery}
            className="tone-focus tone-pressable relative z-10 inline-flex h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-pill)] bg-[var(--tone-primary)] px-2.5 text-[11px] font-medium whitespace-nowrap text-[var(--tone-ink-on-primary)] hover:bg-[var(--tone-primary-hover)] sm:px-3"
          >
            <span>{copy.actions.useWithAi}</span>
          </button>

          <button
            type="button"
            onClick={() => onSetCollapsed(true)}
            aria-label={copy.actions.hideHud}
            title={copy.actions.hideHud}
            className="tone-focus tone-pressable relative z-10 inline-flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-pill)] text-[var(--tone-ink-faint)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
          >
            <ChevronDown className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </div>
  );
}
