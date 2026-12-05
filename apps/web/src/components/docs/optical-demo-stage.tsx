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
    (backdrop === "park" && scrollTop >= 68 && scrollTop < 160 && frost < 46);
  if (adaptiveDark) return "dark";
  const adaptiveLight =
    isHostDark && (backdrop === "park" || backdrop === "horizon") && scrollTop < 72 && frost < 44;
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
 * Refined architectural light-study backdrops dedicated exclusively to the Foundations Liquid Glass Studio.
 * Restrained neutral tones + calibrated signal blue specular planes eliminate crude clipart geometry.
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
            <stop offset="0%" stopColor="#1e3a5f" />
            <stop offset="48%" stopColor="#60a5fa" stopOpacity="0.82" />
            <stop offset="100%" stopColor="#eff6ff" />
          </linearGradient>
          <radialGradient id={`${uid}-glow`} cx="74%" cy="30%" r="38%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.92" />
            <stop offset="55%" stopColor="#dbeafe" stopOpacity="0.34" />
            <stop offset="100%" stopColor="#dbeafe" stopOpacity="0" />
          </radialGradient>
          <linearGradient id={`${uid}-sea`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#182436" />
            <stop offset="100%" stopColor="#09090b" />
          </linearGradient>
          <linearGradient id={`${uid}-plinth`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fafafa" />
            <stop offset="100%" stopColor="#d4d4d8" />
          </linearGradient>
        </defs>
        <rect width="640" height="220" fill={`url(#${uid}-sky)`} />
        <rect width="640" height="220" fill={`url(#${uid}-glow)`} />
        <rect x="0" y="128" width="640" height="92" fill={`url(#${uid}-sea)`} />
        <line
          x1="0"
          y1="128"
          x2="640"
          y2="128"
          stroke="#ffffff"
          strokeOpacity="0.52"
          strokeWidth="1"
        />
        <polygon points="0,164 380,128 640,148 640,220 0,220" fill={`url(#${uid}-plinth)`} />
        <line x1="0" y1="164" x2="380" y2="128" stroke="#ffffff" strokeWidth="1.2" />
        <line
          x1="156"
          y1="220"
          x2="380"
          y2="128"
          stroke="#71717a"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <line
          x1="364"
          y1="220"
          x2="452"
          y2="136"
          stroke="#71717a"
          strokeOpacity="0.24"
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
            <stop offset="0%" stopColor="#09090b" />
            <stop offset="56%" stopColor="#11131a" />
            <stop offset="100%" stopColor="#18181b" />
          </linearGradient>
          <linearGradient id={`${uid}-beam`} x1="0" y1="0" x2="1" y2="0.25">
            <stop offset="0%" stopColor="#0b7fff" stopOpacity="0.58" />
            <stop offset="52%" stopColor="#60a5fa" stopOpacity="0.38" />
            <stop offset="100%" stopColor="#fafafa" stopOpacity="0.16" />
          </linearGradient>
          <linearGradient id={`${uid}-facet-a`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.18" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.02" />
          </linearGradient>
          <linearGradient id={`${uid}-facet-b`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#3b82f6" stopOpacity="0.26" />
            <stop offset="100%" stopColor="#09090b" stopOpacity="0" />
          </linearGradient>
        </defs>
        <rect width="640" height="220" fill={`url(#${uid}-bg)`} />
        <g stroke="#ffffff" strokeOpacity="0.06" strokeWidth="1">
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
        <polygon points="164,220 296,26 452,220" fill={`url(#${uid}-facet-a)`} />
        <polygon points="296,26 432,74 452,220" fill={`url(#${uid}-facet-b)`} />
        <path
          d="M164 220 L296 26 L452 220 M296 26 L432 74 L452 220"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="1"
        />
        <line
          x1="-20"
          y1="152"
          x2="660"
          y2="104"
          stroke="#dbeafe"
          strokeOpacity="0.54"
          strokeWidth="1.2"
        />
      </svg>
    );
  }

  // Default: "park" — Architectural monochrome glass pavilion & reflective stone court
  return (
    <svg
      viewBox="0 0 640 220"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <defs>
        <linearGradient id={`${uid}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#94a3b8" stopOpacity="0.38" />
          <stop offset="52%" stopColor="#e2e8f0" stopOpacity="0.65" />
          <stop offset="100%" stopColor="#f8fafc" />
        </linearGradient>
        <linearGradient id={`${uid}-canopy`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#e4e4e7" />
          <stop offset="48%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#d4d4d8" />
        </linearGradient>
        <linearGradient id={`${uid}-curtain`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#09090b" />
          <stop offset="54%" stopColor="#1e3a5f" />
          <stop offset="100%" stopColor="#18181b" />
        </linearGradient>
        <linearGradient id={`${uid}-terrace`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#27272a" />
          <stop offset="100%" stopColor="#09090b" />
        </linearGradient>
        <linearGradient id={`${uid}-water`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#0b7fff" stopOpacity="0.22" />
          <stop offset="100%" stopColor="#09090b" stopOpacity="0.06" />
        </linearGradient>
      </defs>
      <rect width="640" height="220" fill="#f4f4f5" />
      <rect width="640" height="220" fill={`url(#${uid}-sky)`} />
      {/* Subtle architectural curtain-wall arc */}
      <path
        d="M276 28 C396 56, 520 72, 640 74 L640 152 C520 150, 396 136, 276 108 Z"
        fill={`url(#${uid}-curtain)`}
      />
      <path
        d="M262 18 C388 48, 516 64, 640 66 L640 78 C516 76, 388 60, 262 30 Z"
        fill={`url(#${uid}-canopy)`}
      />
      <path
        d="M274 66 C394 90, 518 104, 640 106 L640 114 C518 112, 394 98, 274 74 Z"
        fill={`url(#${uid}-canopy)`}
      />
      <path
        d="M282 108 C400 128, 522 140, 640 142 L640 150 C522 148, 400 136, 282 116 Z"
        fill="#f4f4f5"
      />
      {/* Crisp vertical mullions for visible Snell refraction */}
      <g stroke="#e0f2fe" strokeOpacity="0.4" strokeWidth="1.2">
        <line x1="336" y1="44" x2="336" y2="118" />
        <line x1="398" y1="56" x2="398" y2="130" />
        <line x1="464" y1="65" x2="464" y2="139" />
        <line x1="534" y1="71" x2="534" y2="145" />
        <line x1="596" y1="74" x2="596" y2="148" />
      </g>
      {/* Reflective dark slate foreground court */}
      <rect x="0" y="148" width="640" height="72" fill={`url(#${uid}-terrace)`} />
      <rect x="0" y="148" width="640" height="72" fill={`url(#${uid}-water)`} />
      <line
        x1="0"
        y1="148"
        x2="640"
        y2="148"
        stroke="#ffffff"
        strokeOpacity="0.34"
        strokeWidth="1"
      />
      {/* Subtle perspective stone seams */}
      <g stroke="#ffffff" strokeOpacity="0.14" strokeWidth="1">
        <line x1="168" y1="220" x2="264" y2="148" />
        <line x1="468" y1="220" x2="384" y2="148" />
        <line x1="0" y1="184" x2="640" y2="184" />
      </g>
    </svg>
  );
}

/**
 * Pure architectural monochrome optical background used by thumbnails and component demos.
 * Zero clipart landscapes, zero rainbow stripes: pure Swiss grid + crisp contrast + single signal-blue cue.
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
      style={{
        backgroundImage: dark
          ? "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)"
          : "linear-gradient(to right, color-mix(in srgb, var(--tone-ink) 7%, transparent) 1px, transparent 1px), linear-gradient(to bottom, color-mix(in srgb, var(--tone-ink) 7%, transparent) 1px, transparent 1px)",
        backgroundSize: "18px 18px",
      }}
      className={["overflow-hidden", dark ? "bg-[#09090b]" : "bg-[var(--tone-bg)]", className].join(
        " "
      )}
    >
      {/* Calibrated optical light band */}
      <div
        style={{
          background: dark
            ? "radial-gradient(ellipse 70% 60% at 24% 28%, rgba(11,127,255,0.28), transparent 68%), radial-gradient(ellipse 55% 55% at 82% 76%, rgba(255,255,255,0.09), transparent 72%)"
            : "radial-gradient(ellipse 68% 60% at 22% 24%, rgba(11,127,255,0.13), transparent 68%), radial-gradient(ellipse 50% 50% at 84% 78%, rgba(9,9,11,0.08), transparent 72%)",
        }}
        className="absolute inset-0"
      />
      {/* High-contrast geometric typography rule for clear Snell refraction */}
      <div className="absolute inset-x-3 top-2.5 flex items-center justify-between font-mono text-[8px] tracking-[0.1em] uppercase">
        <span className={dark ? "text-white/35" : "text-[var(--tone-ink-faint)]"}>
          TONE · 1.52 ND
        </span>
        <span className={dark ? "text-sky-400/75" : "text-[var(--tone-accent)]"}>OPTICS</span>
      </div>
      <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between">
        <div className="flex items-end gap-1">
          {[14, 22, 18, 28, 20].map((h, idx) => (
            <span
              key={idx}
              style={{ height: `${h}px` }}
              className={[
                "w-1.5 rounded-t-[2px]",
                idx === 3 ? "bg-[#0b7fff]" : dark ? "bg-white/25" : "bg-[var(--tone-ink)]/20",
              ].join(" ")}
            />
          ))}
        </div>
        <span
          className={[
            "font-mono text-[13px] leading-none font-semibold tracking-tight",
            dark ? "text-white/22" : "text-[var(--tone-ink)]/14",
          ].join(" ")}
        >
          45° FRESNEL
        </span>
      </div>
    </div>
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
        "flex items-center gap-2.5 rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 shadow-[var(--tone-shadow-xs)]",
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
  planeMode: OpticalPlaneMode;
  tone: "auto" | "dark" | "light";
  scrollTop: number;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  triggerScrollDemo: () => void;
}

const STAGE_BARS = [42, 74, 58, 96, 66, 88, 72, 92] as const;

const STAGE_NODES = [
  { id: "HKG-01", service: "edge-router", p95: "18 ms", load: 74, accent: false },
  { id: "NRT-04", service: "optical-cdn", p95: "24 ms", load: 86, accent: true },
  { id: "SIN-02", service: "sync-worker", p95: "29 ms", load: 58, accent: false },
  { id: "FRA-03", service: "auth-gateway", p95: "31 ms", load: 64, accent: false },
] as const;

/**
 * Shared architectural monochrome optical stage for Liquid Glass, Fluid & Mobile component demos.
 * Uses pure Swiss grid + crisp monochrome / signal-blue geometry (no clipart landscapes or rainbow cards)
 * and guarantees full-height uniform dark/light polarity so floating overlays never straddle mismatched backgrounds.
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
          <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-recessed)] p-0.5">
            {(
              [
                { id: "architectural", zh: "建筑网格", en: "Studio" },
                { id: "obsidian", zh: "黑曜暗场", en: "Obsidian" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setPlaneMode(opt.id)}
                className={[
                  "tone-focus cursor-pointer rounded-[var(--tone-radius-pill)] px-2.5 py-1 text-[11px] font-medium transition-colors duration-[var(--tone-dur-micro)]",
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
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-recessed)] p-0.5">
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
        style={{
          backgroundImage: isObsidian
            ? "linear-gradient(to right, rgba(255,255,255,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.06) 1px, transparent 1px)"
            : "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
        className={[
          "relative w-full overflow-hidden rounded-[20px] border shadow-[var(--tone-shadow-xs)]",
          isObsidian
            ? "border-white/12 bg-[#09090b] text-white"
            : "border-[var(--tone-border)] bg-[var(--tone-bg)] text-[var(--tone-ink)]",
          heightClass,
        ].join(" ")}
      >
        {/* Subtle calibrated ambient field */}
        <div
          aria-hidden="true"
          style={{
            background: isObsidian
              ? "radial-gradient(ellipse 68% 55% at 22% 18%, rgba(11,127,255,0.22), transparent 68%), radial-gradient(ellipse 52% 48% at 86% 84%, rgba(255,255,255,0.07), transparent 72%)"
              : "radial-gradient(ellipse 64% 52% at 20% 16%, rgba(11,127,255,0.09), transparent 66%)",
          }}
          className="pointer-events-none absolute inset-0"
        />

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
              {/* Top high-contrast Swiss telemetry strip */}
              <div
                className={[
                  "grid grid-cols-3 items-end gap-3 border-b pb-4",
                  isObsidian ? "border-white/12" : "border-[var(--tone-border)]",
                ].join(" ")}
              >
                <div>
                  <div
                    style={{ fontFamily: "var(--tone-font-mono)" }}
                    className={[
                      "text-[10px] tracking-[0.06em] uppercase",
                      isObsidian ? "text-white/55" : "text-[var(--tone-ink-faint)]",
                    ].join(" ")}
                  >
                    EDGE CLUSTER
                  </div>
                  <div className="tone-tabular mt-1 text-2xl leading-none font-semibold tracking-[-0.03em]">
                    148,920
                  </div>
                </div>
                <div className="flex items-end justify-center gap-1">
                  {STAGE_BARS.map((pct, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(pct * 0.44)}px` }}
                      className={[
                        "w-2.5 rounded-t-[3px]",
                        i === 3 || i === 7
                          ? "bg-[#0b7fff]"
                          : isObsidian
                            ? i % 2 === 0
                              ? "bg-white/80"
                              : "bg-white/20"
                            : i % 2 === 0
                              ? "bg-[#09090b]"
                              : "bg-[#d4d4d8]",
                      ].join(" ")}
                    />
                  ))}
                </div>
                <div
                  className={[
                    "rounded-[var(--tone-radius-lg)] px-3 py-2",
                    isObsidian
                      ? "border border-white/14 bg-white/8 text-white"
                      : "bg-[#09090b] text-white",
                  ].join(" ")}
                >
                  <div className="font-mono text-[9px] opacity-70">SLA</div>
                  <div className="tone-tabular text-sm font-semibold">99.99%</div>
                </div>
              </div>

              {/* Pure monochrome + single signal-blue KPI trio */}
              <div className="grid grid-cols-3 gap-2.5">
                <div
                  className={[
                    "rounded-[var(--tone-radius-lg)] px-3 py-2.5",
                    isObsidian
                      ? "border border-white/14 bg-white/10 text-white"
                      : "bg-[#09090b] text-white",
                  ].join(" ")}
                >
                  <div className="font-mono text-[10px] opacity-70">HKG-01</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">18 ms</div>
                </div>
                <div
                  className={[
                    "rounded-[var(--tone-radius-lg)] border px-3 py-2.5",
                    isObsidian
                      ? "border-sky-400/30 bg-[#0b7fff]/18 text-sky-200"
                      : "border-[#bfdbfe] bg-[#eff6ff] text-[#0066dd]",
                  ].join(" ")}
                >
                  <div className="font-mono text-[10px] opacity-80">NRT-04</div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">99.98%</div>
                </div>
                <div
                  className={[
                    "rounded-[var(--tone-radius-lg)] border px-3 py-2.5",
                    isObsidian
                      ? "border-white/12 bg-white/5 text-white"
                      : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)] text-[var(--tone-ink)]",
                  ].join(" ")}
                >
                  <div
                    className={[
                      "font-mono text-[10px]",
                      isObsidian ? "text-white/55" : "text-[var(--tone-ink-faint)]",
                    ].join(" ")}
                  >
                    SIN-02
                  </div>
                  <div className="tone-tabular mt-0.5 text-sm font-semibold">24 ms</div>
                </div>
              </div>

              {/* Crisp telemetry rows */}
              <div className="space-y-1.5">
                {STAGE_NODES.map((node) => (
                  <div
                    key={node.id}
                    className={[
                      "flex items-center justify-between rounded-[var(--tone-radius-md)] border px-3 py-2 text-xs",
                      isObsidian
                        ? "border-white/10 bg-white/[0.04]"
                        : "border-[var(--tone-border)] bg-[var(--tone-bg-surface)]",
                    ].join(" ")}
                  >
                    <span className="flex items-center gap-2 font-mono">
                      <span
                        className={[
                          "h-2 w-2 rounded-full",
                          node.accent
                            ? "bg-[#0b7fff]"
                            : isObsidian
                              ? "bg-white/75"
                              : "bg-[#09090b]",
                        ].join(" ")}
                      />
                      <span>{node.service}</span>
                    </span>
                    <div className="flex items-center gap-3">
                      <div
                        className={[
                          "hidden h-1.5 w-20 overflow-hidden rounded-full sm:block",
                          isObsidian ? "bg-white/12" : "bg-[var(--tone-bg-muted)]",
                        ].join(" ")}
                      >
                        <div
                          style={{ width: `${node.load}%` }}
                          className={[
                            "h-full rounded-full",
                            node.accent
                              ? "bg-[#0b7fff]"
                              : isObsidian
                                ? "bg-white/80"
                                : "bg-[#09090b]",
                          ].join(" ")}
                        />
                      </div>
                      <span
                        className={[
                          "tone-tabular font-mono text-[11px]",
                          isObsidian ? "text-white/60" : "text-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      >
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
