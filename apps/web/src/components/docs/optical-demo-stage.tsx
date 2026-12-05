import {
  TONE_GLASS_CLARITY_STOPS,
  resolveToneGlassOptics,
  type ToneGlassClarity,
} from "@registry/systems/brands/tone/primitives";
import type { Locale } from "@tonenote/core";
import { ArrowDownUp } from "lucide-react";
import * as React from "react";

export type GlassBackdropId = "park" | "horizon" | "prism";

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
  { id: "park", zh: "林荫", en: "Park" },
  { id: "horizon", zh: "晴空", en: "Sky" },
  { id: "prism", zh: "夜棱", en: "Prism" },
];

/**
 * Watches the nearest theme polarity ancestor (including local CodePreviewCard dark override)
 * so Liquid Glass adaptive foreground polarity works accurately in both light and dark modes.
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
 * Bidirectional Apple-style adaptive glass foreground polarity:
 * - Dark scenes / dark reflecting courtyard at low frost -> dark glass + crisp white ink
 * - Dark host theme over bright sky scenes at low frost -> light glass + crisp dark ink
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
    (backdrop === "park" && scrollTop >= 68 && scrollTop < 170 && frost < 48);
  if (adaptiveDark) return "dark";
  const adaptiveLight =
    isHostDark && (backdrop === "park" || backdrop === "horizon") && scrollTop < 72 && frost < 46;
  return adaptiveLight ? "light" : "auto";
}

export function GlassClarityIcon({ filled }: { filled: boolean }) {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
      <rect
        x="3.5"
        y="4.5"
        width="12.5"
        height="11"
        rx="3.2"
        fill={filled ? "currentColor" : "none"}
        fillOpacity={filled ? 0.38 : 0}
        stroke="currentColor"
        strokeWidth="1.6"
      />
      <rect
        x="8"
        y="8.5"
        width="12.5"
        height="11"
        rx="3.2"
        fill={filled ? "currentColor" : "var(--tone-bg-surface)"}
        fillOpacity={filled ? 0.92 : 0.72}
        stroke="currentColor"
        strokeWidth="1.6"
      />
    </svg>
  );
}

/**
 * 3 high-contrast architectural optical backdrops (Park / Horizon / Prism) with scoped SVG IDs.
 * Crisp diagonal mullions, bright highlights, and dark voids maximize visible Snell refraction & RGB dispersion.
 */
export function GlassBackdropArtwork({
  scene,
  className = "block h-[210px] w-full select-none",
}: {
  scene: GlassBackdropId;
  className?: string;
}) {
  const uid = React.useId().replace(/[^a-zA-Z0-9_-]/g, "");

  if (scene === "horizon") {
    return (
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#1d4ed8" />
            <stop offset="56%" stopColor="#38bdf8" />
            <stop offset="100%" stopColor="#e0f2fe" />
          </linearGradient>
          <radialGradient id={`${uid}-sun`} cx="72%" cy="32%" r="34%">
            <stop offset="0%" stopColor="#fffbeb" stopOpacity="0.98" />
            <stop offset="45%" stopColor="#fde68a" stopOpacity="0.52" />
            <stop offset="100%" stopColor="#fde68a" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0f294a" />
            <stop offset="100%" stopColor="#090d16" />
          </linearGradient>
          <linearGradient id={`${uid}-deck`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="100%" stopColor="#cbd5e1" />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill={`url(#${uid}-sky)`} />
        <rect width="640" height="240" fill={`url(#${uid}-sun)`} />
        <circle cx="462" cy="72" r="24" fill="#fffef7" opacity="0.96" />
        <path
          d="M0 132 L195 108 L380 122 L525 102 L640 116 L640 162 L0 162 Z"
          fill="#1e293b"
          opacity="0.38"
        />
        <rect x="0" y="148" width="640" height="92" fill={`url(#${uid}-sea)`} />
        <line
          x1="0"
          y1="148"
          x2="640"
          y2="148"
          stroke="#ffffff"
          strokeOpacity="0.6"
          strokeWidth="1.2"
        />
        <polygon points="0,182 360,148 640,172 640,240 0,240" fill={`url(#${uid}-deck)`} />
        <line x1="0" y1="182" x2="360" y2="148" stroke="#ffffff" strokeWidth="1.5" />
        <line
          x1="120"
          y1="240"
          x2="360"
          y2="148"
          stroke="#64748b"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <line
          x1="340"
          y1="240"
          x2="435"
          y2="156"
          stroke="#64748b"
          strokeOpacity="0.38"
          strokeWidth="1.2"
        />
        <rect x="448" y="164" width="144" height="6" rx="3" fill="#0f172a" opacity="0.24" />
        <rect x="476" y="178" width="96" height="4" rx="2" fill="#0f172a" opacity="0.16" />
      </svg>
    );
  }

  if (scene === "prism") {
    return (
      <svg
        viewBox="0 0 640 240"
        preserveAspectRatio="xMidYMid slice"
        className={className}
        aria-hidden="true"
      >
        <defs>
          <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="52%" stopColor="#0f172a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0.35">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.72" />
            <stop offset="48%" stopColor="#818cf8" stopOpacity="0.62" />
            <stop offset="78%" stopColor="#f472b6" stopOpacity="0.48" />
            <stop offset="100%" stopColor="#f59e0b" stopOpacity="0.56" />
          </linearGradient>
          <linearGradient id={`${uid}-fa`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.24" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.03" />
          </linearGradient>
          <linearGradient id={`${uid}-fb`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="240" fill={`url(#${uid}-bg)`} />
        <polygon
          points="-20,168 325,68 660,114 660,152 325,114 -20,190"
          fill={`url(#${uid}-beam)`}
        />
        <polygon points="150,240 288,28 456,240" fill={`url(#${uid}-fa)`} />
        <polygon points="288,28 432,76 456,240" fill={`url(#${uid}-fb)`} />
        <path
          d="M150 240 L288 28 L456 240 M288 28 L432 76 L456 240"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.36"
          strokeWidth="1.2"
        />
        <line
          x1="-20"
          y1="168"
          x2="660"
          y2="114"
          stroke="#e0f2fe"
          strokeOpacity="0.62"
          strokeWidth="1.5"
        />
        <line
          x1="20"
          y1="196"
          x2="640"
          y2="148"
          stroke="#93c5fd"
          strokeOpacity="0.34"
          strokeWidth="1.2"
        />
        <circle cx="148" cy="64" r="34" fill="#38bdf8" opacity="0.24" />
        <circle cx="516" cy="58" r="28" fill="#f59e0b" opacity="0.24" />
      </svg>
    );
  }

  // Default: "park" — Architectural glass ring pavilion & dark reflecting courtyard
  return (
    <svg
      viewBox="0 0 640 240"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0284c7" stopOpacity="0.46" />
          <stop offset="48%" stopColor="#bae6fd" stopOpacity="0.56" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id={`${uid}-ring`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <linearGradient id={`${uid}-glass`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0f172a" />
          <stop offset="52%" stopColor="#1d4ed8" stopOpacity="0.82" />
          <stop offset="100%" stopColor="#1e293b" />
        </linearGradient>
        <linearGradient id={`${uid}-lawn`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#0d9488" stopOpacity="0.92" />
          <stop offset="100%" stopColor="#064e3b" />
        </linearGradient>
        <linearGradient id={`${uid}-pool`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#18181b" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
      </defs>
      <rect width="640" height="240" fill="#e2e8f0" />
      <rect width="640" height="240" fill={`url(#${uid}-sky)`} />
      <path
        d="M0 144 C115 118, 245 128, 365 110 C475 94, 560 108, 640 96 L640 180 L0 180 Z"
        fill="#64748b"
        opacity="0.26"
      />
      <path
        d="M312 36 C420 62, 535 76, 640 78 L640 160 C532 158, 420 144, 312 118 Z"
        fill={`url(#${uid}-glass)`}
      />
      <path
        d="M296 24 C412 52, 530 68, 640 70 L640 84 C530 82, 412 66, 296 38 Z"
        fill={`url(#${uid}-ring)`}
      />
      <path
        d="M308 72 C416 96, 532 108, 640 110 L640 120 C532 118, 416 106, 308 82 Z"
        fill={`url(#${uid}-ring)`}
      />
      <path
        d="M316 116 C422 136, 536 146, 640 148 L640 158 C536 156, 422 146, 316 126 Z"
        fill="#f1f5f9"
      />
      <g stroke="#e0f2fe" strokeOpacity="0.48" strokeWidth="1.4">
        <line x1="368" y1="50" x2="368" y2="128" />
        <line x1="426" y1="62" x2="426" y2="138" />
        <line x1="488" y1="70" x2="488" y2="146" />
        <line x1="554" y1="75" x2="554" y2="152" />
      </g>
      <path d="M0 162 C180 146, 400 142, 640 162 L640 240 L0 240 Z" fill={`url(#${uid}-lawn)`} />
      <polygon points="210,240 296,154 374,154 446,240" fill={`url(#${uid}-pool)`} />
      <line
        x1="210"
        y1="240"
        x2="296"
        y2="154"
        stroke="#ffffff"
        strokeOpacity="0.34"
        strokeWidth="1.2"
      />
      <line
        x1="446"
        y1="240"
        x2="374"
        y2="154"
        stroke="#ffffff"
        strokeOpacity="0.24"
        strokeWidth="1.2"
      />
      <path
        d="M0 126 C58 122, 118 142, 182 178 C132 198, 62 212, 0 218 Z"
        fill="#065f46"
        opacity="0.84"
      />
      <path
        d="M0 156 C46 154, 92 170, 138 198 C90 218, 40 228, 0 232 Z"
        fill="#022c22"
        opacity="0.88"
      />
    </svg>
  );
}

/**
 * Apple macOS 26/27 stepped continuous Liquid Glass slider with magnifying droplet lens thumb on drag.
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
        "flex items-center gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5 shadow-[var(--tone-shadow-xs)]",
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
            style={{ left: `calc(${value}% - ${(value / 100) * 30}px)` }}
            data-dragging={dragging && !disabled ? "true" : undefined}
            aria-hidden="true"
            className={[
              "tone-slider-thumb pointer-events-none absolute top-1/2 h-[20px] w-[30px] -translate-y-1/2 rounded-full border",
              dragging && !disabled
                ? "scale-[1.16] border-white/80 bg-white/35 shadow-[0_4px_14px_-2px_rgba(9,9,11,0.22),inset_0_1px_0.5px_rgba(255,255,255,0.96),inset_0_-0.5px_0_rgba(255,255,255,0.65)] backdrop-blur-[3px] backdrop-saturate-[210%]"
                : "border-[rgba(9,9,11,0.14)] bg-white shadow-[0_2px_6px_rgba(0,0,0,0.18),0_0.5px_1px_rgba(0,0,0,0.08)]",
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
          aria-label={isZh ? "液态玻璃模糊与通透度调节" : "Liquid Glass frost and opacity"}
          aria-valuetext={`${activeLabel} ${value}%`}
          className="absolute inset-x-0 top-0 h-8 w-full cursor-pointer opacity-0 disabled:cursor-not-allowed"
        />

        <div className="pointer-events-none absolute inset-x-[15px] bottom-0 flex items-center justify-between">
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
  scene: GlassBackdropId;
  tone: "auto" | "dark" | "light";
  scrollTop: number;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  triggerScrollDemo: () => void;
}

/**
 * Shared high-contrast optical stage for Liquid Glass, Fluid & Mobile component demos.
 * Guarantees crisp visual contrast underneath glass chrome so Snell refraction & RGB dispersion are unmistakable.
 */
export function OpticalDemoStage({
  locale,
  defaultFrost = 14,
  defaultScene = "park",
  heightClass = "h-[320px]",
  showControls = true,
  scrollable = true,
  renderOverlay,
  renderScrollContent,
  className = "",
}: {
  locale: Locale;
  defaultFrost?: number;
  defaultScene?: GlassBackdropId;
  heightClass?: string;
  showControls?: boolean;
  scrollable?: boolean;
  renderOverlay: (state: OpticalDemoStageRenderState) => React.ReactNode;
  renderScrollContent?: (state: OpticalDemoStageRenderState) => React.ReactNode;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [frost, setFrost] = React.useState(defaultFrost);
  const [scene, setScene] = React.useState<GlassBackdropId>(defaultScene);
  const [scrollTop, setScrollTop] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(stageRef);

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const tone = resolveAdaptiveGlassTone({
    backdrop: scene,
    scrollTop,
    frost,
    isHostDark,
  });

  const triggerScrollDemo = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 120 ? 220 : 0;
    el.scrollTo({ top: nextTop, behavior: "smooth" });
  }, []);

  const renderState: OpticalDemoStageRenderState = {
    frost,
    scene,
    tone,
    scrollTop,
    scrollRef,
    triggerScrollDemo,
  };

  return (
    <div ref={stageRef} className={["w-full max-w-xl min-w-0 space-y-3", className].join(" ")}>
      {showControls ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
            {GLASS_BACKDROP_OPTIONS.map((b) => (
              <button
                key={b.id}
                type="button"
                onClick={() => setScene(b.id)}
                className={[
                  "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                  scene === b.id
                    ? "bg-[var(--tone-bg-surface)] text-[var(--tone-ink)] shadow-[var(--tone-shadow-xs)]"
                    : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                ].join(" ")}
              >
                {isZh ? b.zh : b.en}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
              {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                const active = optics.clarity === stop.id;
                return (
                  <button
                    key={stop.id}
                    type="button"
                    onClick={() => setFrost(stop.frost)}
                    className={[
                      "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2 py-0.5 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
                      active
                        ? "bg-[var(--tone-primary)] text-[var(--tone-ink-on-primary)]"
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
                className="tone-focus inline-flex h-6 cursor-pointer items-center gap-1 rounded-[var(--tone-radius-pill)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2 text-[11px] font-medium text-[var(--tone-ink-secondary)] transition-colors hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <ArrowDownUp className="h-3 w-3" />
                <span>{isZh ? "滚动穿透" : "Scroll"}</span>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div
        className={[
          "relative w-full overflow-hidden rounded-[20px] border border-[var(--tone-border)] bg-[var(--tone-bg)] shadow-[var(--tone-shadow-xs)]",
          heightClass,
        ].join(" ")}
      >
        {renderOverlay(renderState)}

        <div
          ref={scrollRef}
          onScroll={(e) => setScrollTop(e.currentTarget.scrollTop)}
          className={[
            "tone-no-scrollbar tone-overscroll-contain h-full scroll-smooth",
            scrollable ? "overflow-y-auto" : "overflow-hidden",
          ].join(" ")}
        >
          {renderScrollContent ? (
            renderScrollContent(renderState)
          ) : (
            <div>
              <GlassBackdropArtwork scene={scene} className="block h-[210px] w-full select-none" />
              <div className="space-y-3 bg-[var(--tone-bg-surface)] p-4 pb-20">
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-[var(--tone-radius-lg)] bg-[#0b7fff] px-3 py-2.5 text-white">
                    <div className="text-[10px] opacity-80">IOR</div>
                    <div className="tone-tabular text-sm font-semibold">1.52 nD</div>
                  </div>
                  <div className="rounded-[var(--tone-radius-lg)] bg-[#09090b] px-3 py-2.5 text-white dark:bg-[#fafafa] dark:text-[#09090b]">
                    <div className="text-[10px] opacity-70">SNELL</div>
                    <div className="tone-tabular text-sm font-semibold">
                      {optics.refractionScale}px
                    </div>
                  </div>
                  <div className="rounded-[var(--tone-radius-lg)] bg-gradient-to-br from-[#0d9488] to-[#065f46] px-3 py-2.5 text-white">
                    <div className="text-[10px] opacity-80">RGB SPLIT</div>
                    <div className="tone-tabular text-sm font-semibold">
                      ±{optics.dispersionPx}px
                    </div>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2">
                  {[
                    { k: "01 · Optical Rim", v: "45° Dual-Arc Fresnel", bar: "#0b7fff" },
                    { k: "02 · Snell Map", v: "Superellipse SDF", bar: "#7c3aed" },
                    { k: "03 · Dispersion", v: "3-Channel R/G/B", bar: "#10b981" },
                    { k: "04 · Polarity", v: "Bidirectional Auto", bar: "#f59e0b" },
                  ].map((item) => (
                    <div
                      key={item.k}
                      className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg)] p-3"
                    >
                      <div className="flex items-center gap-1.5">
                        <span
                          style={{ backgroundColor: item.bar }}
                          className="h-2 w-2 rounded-full"
                        />
                        <span className="font-mono text-[10px] text-[var(--tone-ink-faint)]">
                          {item.k}
                        </span>
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[var(--tone-ink)]">
                        {item.v}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
