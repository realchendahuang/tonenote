import {
  TONE_GLASS_CLARITY_STOPS,
  resolveToneGlassOptics,
  type ToneGlassClarity,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { ArrowDownUp } from "lucide-react";
import * as React from "react";

export type GlassBackdropId = "park" | "horizon" | "prism";
export type OpticalPlaneMode = "architectural" | "obsidian";

export const GLASS_CLARITY_LABELS: Record<ToneGlassClarity, { zh: string; en: string }> = {
  clear: { zh: "清透", en: "Clear" },
  regular: { zh: "标准", en: "Regular" },
  frosted: { zh: "磨砂", en: "Frosted" },
  tinted: { zh: "柔雾", en: "Tinted" },
};

export const GLASS_BACKDROP_OPTIONS: ReadonlyArray<{
  id: GlassBackdropId;
  zh: string;
  en: string;
}> = [
  { id: "park", zh: "建筑", en: "Pavilion" },
  { id: "horizon", zh: "海平", en: "Horizon" },
  { id: "prism", zh: "暗棱", en: "Obsidian" },
];

/**
 * Watches the nearest theme polarity ancestor (including local CodePreviewCard dark override)
 * so adaptive foreground polarity works accurately in both light and dark modes.
 */
export function useHostDarkMode(ref: React.RefObject<HTMLElement | null>): boolean {
  const [isDark, setIsDark] = React.useState(false);

  React.useEffect(() => {
    const el = ref.current;
    if (!el || typeof document === "undefined") return;
    const sync = () => {
      setIsDark(
        Boolean(
          el.closest('.dark, [data-theme="dark"], [data-tn-mode="dark"], [data-tone-mode="dark"]')
        )
      );
    };
    sync();
    if (typeof MutationObserver === "undefined") return;
    const observed: HTMLElement[] = [];
    let node: HTMLElement | null = el;
    while (node) {
      observed.push(node);
      if (node === document.documentElement) break;
      node = node.parentElement;
    }
    const observer = new MutationObserver(sync);
    for (const target of observed) {
      observer.observe(target, {
        attributes: true,
        attributeFilter: ["class", "data-theme", "data-tn-mode", "data-tone-mode"],
      });
    }
    return () => observer.disconnect();
  }, [ref]);

  return isDark;
}

/**
 * Adaptive foreground polarity helper for overlay surfaces.
 */
export function resolveAdaptiveGlassTone({
  backdrop,
  scrollTop,
  frost,
  isHostDark,
  reduceTransparency = false,
}: {
  backdrop: GlassBackdropId;
  scrollTop: number;
  frost: number;
  isHostDark: boolean;
  reduceTransparency?: boolean;
}): "auto" | "dark" | "light" {
  if (reduceTransparency) return "auto";
  const adaptiveDark =
    (backdrop === "prism" && scrollTop < 160 && frost < 74) ||
    (backdrop === "park" && scrollTop >= 68 && scrollTop < 160 && frost < 46);
  if (adaptiveDark) return "dark";
  const adaptiveLight =
    isHostDark && (backdrop === "park" || backdrop === "horizon") && scrollTop < 72 && frost < 44;
  return adaptiveLight ? "light" : "auto";
}

export function GlassClarityIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="12.5"
        height="11"
        rx="3"
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.35 : 0}
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <rect
        x="8"
        y="8.5"
        width="12.5"
        height="11"
        rx="3"
        fill={filled ? "currentColor" : "var(--tone-bg-surface)"}
        fillOpacity={filled ? 0.9 : 0.72}
        stroke="currentColor"
        strokeWidth="1.5"
      />
    </svg>
  );
}

/**
 * Restrained architectural monochrome light-study backdrops calibrated to Radix Sand + Flexoki.
 */
export function GlassBackdropArtwork({
  scene,
  className = "block h-[196px] w-full select-none",
}: {
  scene: GlassBackdropId;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  if (scene === "horizon") {
    return (
      <svg
        viewBox="0 0 640 220"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--tone-neutral-200)" />
            <stop offset="55%" stopColor="var(--tone-neutral-100)" />
            <stop offset="100%" stopColor="var(--tone-neutral-50)" />
          </linearGradient>
          <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--tone-neutral-800)" />
            <stop offset="100%" stopColor="var(--tone-neutral-950)" />
          </linearGradient>
          <linearGradient id={`${uid}-plinth`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--tone-neutral-50)" />
            <stop offset="100%" stopColor="var(--tone-neutral-200)" />
          </linearGradient>
        </defs>
        <rect width="640" height="220" fill={`url(#${uid}-sky)`} />
        <rect x="0" y="128" width="640" height="92" fill={`url(#${uid}-sea)`} />
        <line
          x1="0"
          y1="128"
          x2="640"
          y2="128"
          stroke="var(--tone-accent)"
          strokeOpacity="0.45"
          strokeWidth="1"
        />
        <polygon points="0,164 380,128 640,148 640,220 0,220" fill={`url(#${uid}-plinth)`} />
        <line
          x1="156"
          y1="220"
          x2="380"
          y2="128"
          stroke="var(--tone-neutral-500)"
          strokeOpacity="0.24"
          strokeWidth="1"
        />
        <line
          x1="364"
          y1="220"
          x2="452"
          y2="136"
          stroke="var(--tone-neutral-500)"
          strokeOpacity="0.18"
          strokeWidth="1"
        />
      </svg>
    );
  }

  if (scene === "prism") {
    return (
      <svg
        viewBox="0 0 640 220"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="var(--tone-neutral-950)" />
            <stop offset="100%" stopColor="var(--tone-neutral-850)" />
          </linearGradient>
          <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0.2">
            <stop offset="0%" stopColor="var(--tone-accent)" stopOpacity="0.32" />
            <stop offset="60%" stopColor="var(--tone-neutral-400)" stopOpacity="0.18" />
            <stop offset="100%" stopColor="var(--tone-neutral-50)" stopOpacity="0.06" />
          </linearGradient>
          <linearGradient id={`${uid}-facet`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="var(--tone-neutral-0)" stopOpacity="0.14" />
            <stop offset="100%" stopColor="var(--tone-neutral-0)" stopOpacity="0.02" />
          </linearGradient>
        </defs>
        <rect width="640" height="220" fill={`url(#${uid}-bg)`} />
        <g stroke="var(--tone-neutral-0)" strokeOpacity="0.05" strokeWidth="1">
          <line x1="0" y1="55" x2="640" y2="55" />
          <line x1="0" y1="110" x2="640" y2="110" />
          <line x1="0" y1="165" x2="640" y2="165" />
          <line x1="160" y1="0" x2="160" y2="220" />
          <line x1="320" y1="0" x2="320" y2="220" />
          <line x1="480" y1="0" x2="480" y2="220" />
        </g>
        <polygon
          points="-20,152 318,64 660,104 660,136 318,104 -20,174"
          fill={`url(#${uid}-beam)`}
        />
        <polygon points="164,220 296,26 452,220" fill={`url(#${uid}-facet)`} />
        <path
          d="M164 220 L296 26 L452 220 M296 26 L432 74 L452 220"
          fill="none"
          stroke="var(--tone-neutral-0)"
          strokeOpacity="0.22"
          strokeWidth="1"
        />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 640 220"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--tone-neutral-200)" />
          <stop offset="100%" stopColor="var(--tone-neutral-50)" />
        </linearGradient>
        <linearGradient id={`${uid}-curtain`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="var(--tone-neutral-900)" />
          <stop offset="100%" stopColor="var(--tone-neutral-800)" />
        </linearGradient>
        <linearGradient id={`${uid}-terrace`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="var(--tone-neutral-850)" />
          <stop offset="100%" stopColor="var(--tone-neutral-950)" />
        </linearGradient>
      </defs>
      <rect width="640" height="220" fill={`url(#${uid}-sky)`} />
      <path
        d="M276 28 C396 56, 520 72, 640 74 L640 152 C520 150, 396 136, 276 108 Z"
        fill={`url(#${uid}-curtain)`}
      />
      <path
        d="M262 18 C388 48, 516 64, 640 66 L640 76 C516 74, 388 58, 262 28 Z"
        fill="var(--tone-neutral-150)"
      />
      <g stroke="var(--tone-neutral-0)" strokeOpacity="0.18" strokeWidth="1">
        <line x1="336" y1="44" x2="336" y2="118" />
        <line x1="398" y1="56" x2="398" y2="130" />
        <line x1="464" y1="65" x2="464" y2="139" />
        <line x1="534" y1="71" x2="534" y2="145" />
        <line x1="596" y1="74" x2="596" y2="148" />
      </g>
      <rect x="0" y="148" width="640" height="72" fill={`url(#${uid}-terrace)`} />
      <line
        x1="0"
        y1="148"
        x2="640"
        y2="148"
        stroke="var(--tone-neutral-0)"
        strokeOpacity="0.22"
        strokeWidth="1"
      />
    </svg>
  );
}

/**
 * Pure Radix Sand architectural neutral backdrop used by thumbnails and component demos.
 * Zero clipart landscapes, zero rainbow stripes, zero hardcoded zinc/sky hex.
 */
export function ArchitecturalOpticalBackdrop({
  dark = false,
  className = "absolute inset-0 h-full w-full",
}: {
  dark?: boolean;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      data-tone-mode={dark ? "dark" : undefined}
      style={{
        backgroundImage:
          "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
        backgroundSize: "32px 32px",
      }}
      className={[
        dark ? "dark" : "",
        "overflow-hidden bg-[var(--tone-bg-stage)] text-[var(--tone-ink)]",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <div className="absolute inset-x-3 top-2.5 flex items-center justify-between font-mono text-[10px] tracking-[0.06em] uppercase">
        <span className="text-[var(--tone-ink-faint)]">TONE</span>
        <span className="text-[var(--tone-accent-ink)]">SURFACE</span>
      </div>
      <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between">
        <div className="flex items-end gap-1">
          {[12, 20, 16, 26, 18].map((h, idx) => (
            <span
              key={idx}
              style={{ height: `${h}px` }}
              className={[
                "w-1.5 rounded-t-[2px]",
                idx === 3 ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
              ].join(" ")}
            />
          ))}
        </div>
        <span className="font-mono text-[11px] leading-none font-medium tracking-tight text-[var(--tone-ink-faint)] opacity-60">
          01
        </span>
      </div>
    </div>
  );
}

/**
 * Restrained stepped clarity slider using semantic tokens and Apple G² continuous radii.
 */
export function AppleGlassSlider({
  value,
  onChange,
  disabled = false,
  locale,
}: {
  value: number;
  onChange: (next: number) => void;
  disabled?: boolean;
  locale: Locale;
}) {
  const isZh = locale === "zh";
  const [dragging, setDragging] = React.useState(false);
  const optics = React.useMemo(() => resolveToneGlassOptics(value), [value]);
  const activeLabel = isZh
    ? GLASS_CLARITY_LABELS[optics.clarity].zh
    : GLASS_CLARITY_LABELS[optics.clarity].en;

  return (
    <div
      className={[
        "flex items-center gap-2.5 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2",
        disabled ? "opacity-45" : "",
      ].join(" ")}
    >
      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(0)}
        aria-label={isZh ? "设为清透 (Clear)" : "Set Clear (0%)"}
        title={isZh ? "清透 Clear" : "Clear"}
        className="tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed"
      >
        <GlassClarityIcon filled={false} />
      </button>

      <div className="relative flex-1 pt-2 pb-4">
        <div className="relative h-1.5 w-full rounded-full bg-[var(--tone-bg-muted)]">
          <div
            style={{ width: `${value}%` }}
            className="h-full rounded-full bg-[var(--tone-accent)]"
          />
          <div
            style={{ left: `calc(${value}% - ${(value / 100) * 26}px)` }}
            data-dragging={dragging && !disabled ? "true" : undefined}
            aria-hidden="true"
            className={[
              "tone-slider-thumb pointer-events-none absolute top-1/2 h-[18px] w-[26px] -translate-y-1/2 rounded-full border transition-transform duration-[var(--tone-dur-micro)]",
              dragging && !disabled
                ? "scale-110 border-[var(--tone-accent)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-sm)]"
                : "border-[var(--tone-border-strong)] bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]",
            ].join(" ")}
          />
        </div>

        <input
          type="range"
          min={0}
          max={100}
          step={1}
          value={value}
          disabled={disabled}
          onPointerDown={() => {
            if (!disabled) setDragging(true);
          }}
          onPointerUp={() => setDragging(false)}
          onPointerCancel={() => setDragging(false)}
          onBlur={() => setDragging(false)}
          onChange={(e) => onChange(Number(e.target.value))}
          aria-label={isZh ? "通透度调节" : "Surface clarity"}
          aria-valuetext={`${activeLabel} ${value}%`}
          className="absolute inset-x-0 top-0 h-8 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />

        <div className="pointer-events-none absolute inset-x-[13px] bottom-0 flex items-center justify-between">
          {TONE_GLASS_CLARITY_STOPS.map((stop) => {
            const isActive = !disabled && Math.abs(value - stop.frost) <= 6;
            return (
              <button
                key={stop.id}
                type="button"
                disabled={disabled}
                onClick={() => onChange(stop.frost)}
                aria-label={
                  isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en
                }
                className="pointer-events-auto flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed"
              >
                <span
                  className={[
                    "block rounded-full transition-colors duration-[var(--tone-dur-micro)]",
                    isActive
                      ? "h-1.5 w-1.5 bg-[var(--tone-accent)]"
                      : "h-1 w-1 bg-[var(--tone-border-hover)]",
                  ].join(" ")}
                />
              </button>
            );
          })}
        </div>
      </div>

      <button
        type="button"
        disabled={disabled}
        onClick={() => onChange(100)}
        aria-label={isZh ? "设为柔雾 (Tinted)" : "Set Tinted (100%)"}
        title={isZh ? "柔雾 Tinted" : "Tinted"}
        className="tone-focus inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)] disabled:cursor-not-allowed"
      >
        <GlassClarityIcon filled />
      </button>
    </div>
  );
}

export interface OpticalDemoStageRenderState {
  frost: number;
  planeMode: OpticalPlaneMode;
  tone: "auto" | "dark" | "light";
  scrollTop: number;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  triggerScrollDemo: () => void;
}

const STAGE_BARS = [42, 74, 58, 96, 66, 88, 72, 92] as const;

const STAGE_NODES = [
  { id: "HKG-01", service: "edge-router", p95: "18 ms", load: 74, accent: false },
  { id: "NRT-04", service: "asset-cdn", p95: "24 ms", load: 86, accent: true },
  { id: "SIN-02", service: "sync-worker", p95: "29 ms", load: 58, accent: false },
  { id: "FRA-03", service: "auth-gateway", p95: "31 ms", load: 64, accent: false },
] as const;

/**
 * Clean Radix Sand architectural stage for overlay, fluid, and mobile component demos.
 * Strictly token-driven in both light and dark modes with crisp 1px framing and Apple G² radii.
 */
export function OpticalDemoStage({
  locale,
  defaultFrost = 16,
  defaultMode = "architectural",
  heightClass = "h-[320px]",
  showControls = true,
  scrollable = true,
  renderOverlay,
  renderScrollContent,
  className = "",
}: {
  locale: Locale;
  defaultFrost?: number;
  defaultMode?: OpticalPlaneMode;
  heightClass?: string;
  showControls?: boolean;
  scrollable?: boolean;
  renderOverlay: (state: OpticalDemoStageRenderState) => React.ReactNode;
  renderScrollContent?: (state: OpticalDemoStageRenderState) => React.ReactNode;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [frost, setFrost] = React.useState(defaultFrost);
  const [planeMode, setPlaneMode] = React.useState<OpticalPlaneMode>(defaultMode);
  const [scrollTop, setScrollTop] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(stageRef);

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const isObsidian = planeMode === "obsidian" || isHostDark;
  const tone: "auto" | "dark" | "light" =
    planeMode === "obsidian" ? "dark" : isHostDark ? "dark" : "light";

  const triggerScrollDemo = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 100 ? 180 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const renderState: OpticalDemoStageRenderState = {
    frost,
    planeMode,
    tone,
    scrollTop,
    scrollRef,
    triggerScrollDemo,
  };

  return (
    <div ref={stageRef} className={["w-full max-w-xl min-w-0 space-y-3", className].join(" ")}>
      {showControls ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
            {(
              [
                { id: "architectural", zh: "浅色舞台", en: "Light" },
                { id: "obsidian", zh: "深色舞台", en: "Dark" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlaneMode(opt.id)}
                className={[
                  "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  planeMode === opt.id
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? opt.zh : opt.en}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
              {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                const active = optics.clarity === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setFrost(stop.frost)}
                    className={[
                      "tone-focus cursor-pointer rounded-[var(--tone-radius-sm)] px-2 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en}
                  </button>
                );
              })}
            </div>
            {scrollable ? (
              <button
                type="button"
                onClick={triggerScrollDemo}
                className="tone-focus inline-flex h-7 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <ArrowDownUp className="h-3 w-3" strokeWidth={1.6} />
                <span>{isZh ? "滚动预览" : "Scroll"}</span>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div
        data-tone-mode={isObsidian ? "dark" : undefined}
        className={[
          isObsidian ? "dark" : "",
          "relative w-full overflow-hidden rounded-[var(--tone-radius-2xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] text-[var(--tone-ink)]",
          heightClass,
        ]
          .filter(Boolean)
          .join(" ")}
      >
        {renderOverlay(renderState)}

        <div
          ref={scrollRef}
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          className={[
            "tone-no-scrollbar tone-overscroll-contain relative z-10 h-full scroll-smooth",
            scrollable ? "overflow-y-auto" : "overflow-hidden",
          ].join(" ")}
        >
          {renderScrollContent ? (
            renderScrollContent(renderState)
          ) : (
            <div className="space-y-4 p-5 pb-20">
              {/* Top restrained metric header */}
              <div className="grid grid-cols-3 items-end gap-3 border-b border-[var(--tone-border-subtle)] pb-4">
                <div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className="text-[10px] tracking-[0.06em] text-[var(--tone-ink-faint)] uppercase"
                  >
                    EDGE CLUSTER
                  </div>
                  <div className="tone-tabular mt-1 text-2xl leading-none font-semibold tracking-[-0.025em] text-[var(--tone-ink)]">
                    148,920
                  </div>
                </div>
                <div className="flex items-end justify-center gap-1">
                  {STAGE_BARS.map((pct, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(pct * 0.42)}px` }}
                      className={[
                        "w-2 rounded-t-[2px]",
                        i === 3 || i === 7
                          ? "bg-[var(--tone-accent)]"
                          : i % 2 === 0
                            ? "bg-[var(--tone-ink)]/75"
                            : "bg-[var(--tone-border-strong)]",
                      ].join(" ")}
                    />
                  ))}
                </div>
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2">
                  <div className="font-mono text-[10px] text-[var(--tone-ink-faint)]">SLA</div>
                  <div className="tone-tabular text-sm font-semibold text-[var(--tone-ink)]">
                    99.99%
                  </div>
                </div>
              </div>

              {/* Restrained monochrome + single accent metric trio */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                  <div className="font-mono text-[10px] text-[var(--tone-ink-faint)]">HKG-01</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold text-[var(--tone-ink)]">
                    18 ms
                  </div>
                </div>
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent-soft)] px-3 py-2.5 text-[var(--tone-accent-ink)]">
                  <div className="font-mono text-[10px] opacity-80">NRT-04</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">99.98%</div>
                </div>
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                  <div className="font-mono text-[10px] text-[var(--tone-ink-faint)]">SIN-02</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold text-[var(--tone-ink)]">
                    24 ms
                  </div>
                </div>
              </div>

              {/* Clean node status rows */}
              <div className="space-y-1.5">
                {STAGE_NODES.map((node) => (
                  <div
                    key={node.id}
                    className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-xs"
                  >
                    <span className="flex items-center gap-2 font-mono text-[var(--tone-ink)]">
                      <span
                        className={[
                          "h-1.5 w-1.5 rounded-full",
                          node.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      />
                      <span>{node.service}</span>
                    </span>
                    <div className="flex items-center gap-3">
                      <div className="hidden h-1.5 w-20 overflow-hidden rounded-full bg-[var(--tone-bg-muted)] sm:block">
                        <div
                          style={{ width: `${node.load}%` }}
                          className={[
                            "h-full rounded-full",
                            node.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-ink)]/70",
                          ].join(" ")}
                        />
                      </div>
                      <span className="tone-tabular font-mono text-[11px] text-[var(--tone-ink-muted)]">
                        {node.p95}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
