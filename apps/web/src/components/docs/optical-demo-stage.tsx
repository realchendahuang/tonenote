import {
  TONE_GLASS_CLARITY_STOPS,
  resolveToneGlassOptics,
  type ToneGlassClarity,
} from "@registry/systems/brands/tone/modules/glass";
import { TONE_SPRING_SNAPPY } from "@registry/systems/brands/tone/modules/motion-tokens";
import {
  useToneMotionMode,
  useToneMotionTransition,
} from "@registry/systems/brands/tone/modules/portal";
import { deriveToneOklchTheme, type Locale } from "@tonenote/core";
import { ArrowDownUp } from "lucide-react";
import { LayoutGroup, motion } from "motion/react";
import * as React from "react";

export type OpticalPlaneMode = "architectural" | "obsidian";

export const GLASS_CLARITY_LABELS: Record<ToneGlassClarity, { zh: string; en: string }> = {
  clear: { zh: "清透", en: "Clear" },
  regular: { zh: "标准", en: "Regular" },
  frosted: { zh: "磨砂", en: "Frosted" },
  tinted: { zh: "柔雾", en: "Tinted" },
};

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

function GlassClarityIcon({ filled }: { filled: boolean }) {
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
                className="tone-focus pointer-events-auto flex h-3.5 w-3.5 cursor-pointer items-center justify-center rounded-full disabled:cursor-not-allowed"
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

const DEFAULT_LIGHT_VARS = deriveToneOklchTheme({
  accent: "terracotta",
  canvas: "sand",
}).lightVars;

const LIGHT_STAGE_OVERRIDE_STYLE = {
  colorScheme: "light",
  "--tone-bg": DEFAULT_LIGHT_VARS["--tone-bg"],
  "--tone-bg-stage": DEFAULT_LIGHT_VARS["--tone-bg-stage"],
  "--tone-bg-surface": DEFAULT_LIGHT_VARS["--tone-bg-surface"],
  "--tone-bg-card": DEFAULT_LIGHT_VARS["--tone-bg-card"],
  "--tone-bg-subtle": DEFAULT_LIGHT_VARS["--tone-bg-subtle"],
  "--tone-bg-popover": DEFAULT_LIGHT_VARS["--tone-bg-popover"],
  "--tone-bg-input": DEFAULT_LIGHT_VARS["--tone-bg-input"],
  "--tone-glass-bar-bg": DEFAULT_LIGHT_VARS["--tone-glass-bar-bg"],
  "--tone-bg-muted": "color-mix(in srgb, var(--tone-ink) 5%, transparent)",
  "--tone-border": DEFAULT_LIGHT_VARS["--tone-border"],
  "--tone-border-control": DEFAULT_LIGHT_VARS["--tone-border-control"],
  "--tone-border-subtle": "color-mix(in srgb, var(--tone-ink) 6%, transparent)",
  "--tone-border-strong": DEFAULT_LIGHT_VARS["--tone-border-strong"],
  "--tone-ink": DEFAULT_LIGHT_VARS["--tone-ink"],
  "--tone-ink-secondary": DEFAULT_LIGHT_VARS["--tone-ink-secondary"],
  "--tone-ink-muted": DEFAULT_LIGHT_VARS["--tone-ink-muted"],
  "--tone-ink-faint": DEFAULT_LIGHT_VARS["--tone-ink-faint"],
  "--tone-primary": DEFAULT_LIGHT_VARS["--tone-primary"],
  "--tone-ink-on-primary": DEFAULT_LIGHT_VARS["--tone-ink-on-primary"],
} as React.CSSProperties;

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
  const [planeModeOverride, setPlaneModeOverride] = React.useState<OpticalPlaneMode | null>(
    defaultMode === "obsidian" ? "obsidian" : null
  );
  const [scrollTop, setScrollTop] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(stageRef);
  const motionMode = useToneMotionMode();
  const pillTransition = useToneMotionTransition(TONE_SPRING_SNAPPY);
  const groupId = React.useId();

  const optics = React.useMemo(() => resolveToneGlassOptics(frost), [frost]);
  const effectivePlaneMode: OpticalPlaneMode =
    planeModeOverride ?? (isHostDark ? "obsidian" : defaultMode);
  const isObsidian = effectivePlaneMode === "obsidian";
  const forceLightInsideDarkHost = !isObsidian && isHostDark;
  const tone: "auto" | "dark" | "light" = isObsidian ? "dark" : "light";

  const triggerScrollDemo = React.useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    const nextTop = el.scrollTop < 100 ? 180 : 0;
    el.scrollTo({ top: nextTop, behavior: motionMode === "normal" ? "smooth" : "auto" });
  }, [motionMode]);

  const renderState: OpticalDemoStageRenderState = {
    frost,
    planeMode: effectivePlaneMode,
    tone,
    scrollTop,
    scrollRef,
    triggerScrollDemo,
  };

  return (
    <div ref={stageRef} className={["w-full max-w-xl min-w-0 space-y-3", className].join(" ")}>
      {showControls ? (
        <div className="flex flex-wrap items-center justify-between gap-2">
          <LayoutGroup id={`optical-plane-${groupId}`}>
            <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
              {(
                [
                  { id: "architectural", zh: "浅色舞台", en: "Light" },
                  { id: "obsidian", zh: "深色舞台", en: "Dark" },
                ] as const
              ).map((opt) => {
                const active = effectivePlaneMode === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setPlaneModeOverride(opt.id)}
                    className={[
                      "tone-focus tone-pressable relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium",
                      active
                        ? "text-[var(--tone-ink)]"
                        : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                    ].join(" ")}
                  >
                    {active ? (
                      <motion.span
                        layoutId="optical-plane-pill"
                        transition={pillTransition}
                        style={{ borderRadius: 6 }}
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                      />
                    ) : null}
                    <span className="relative z-10">{isZh ? opt.zh : opt.en}</span>
                  </button>
                );
              })}
            </div>
          </LayoutGroup>

          <div className="flex flex-wrap items-center gap-1.5">
            <LayoutGroup id={`optical-clarity-${groupId}`}>
              <div className="inline-flex items-center gap-0.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-subtle)] p-0.5">
                {TONE_GLASS_CLARITY_STOPS.map((stop) => {
                  const active = optics.clarity === stop.id;
                  return (
                    <button
                      key={stop.id}
                      type="button"
                      onClick={() => setFrost(stop.frost)}
                      className={[
                        "tone-focus tone-pressable relative cursor-pointer rounded-[var(--tone-radius-sm)] px-2.5 py-1 text-[14px] font-medium",
                        active
                          ? "text-[var(--tone-ink)]"
                          : "text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]",
                      ].join(" ")}
                    >
                      {active ? (
                        <motion.span
                          layoutId="optical-clarity-pill"
                          transition={pillTransition}
                          style={{ borderRadius: 6 }}
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[var(--tone-bg-surface)] shadow-[var(--tone-shadow-xs)]"
                        />
                      ) : null}
                      <span className="relative z-10">
                        {isZh ? GLASS_CLARITY_LABELS[stop.id].zh : GLASS_CLARITY_LABELS[stop.id].en}
                      </span>
                    </button>
                  );
                })}
              </div>
            </LayoutGroup>
            {scrollable ? (
              <button
                type="button"
                onClick={triggerScrollDemo}
                className="tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 text-[14px] font-medium text-[var(--tone-ink-secondary)] hover:border-[var(--tone-border-hover)] hover:text-[var(--tone-ink)]"
              >
                <ArrowDownUp className="h-3.5 w-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                <span>{isZh ? "滚动预览" : "Scroll"}</span>
              </button>
            ) : null}
          </div>
        </div>
      ) : null}

      <div
        data-tone-mode={isObsidian ? "dark" : "light"}
        style={forceLightInsideDarkHost ? LIGHT_STAGE_OVERRIDE_STYLE : undefined}
        className={[
          isObsidian ? "dark" : "",
          "relative w-full overflow-hidden rounded-[var(--tone-radius-xl)] border border-[var(--tone-border)] bg-[var(--tone-bg-stage)] text-[var(--tone-ink)]",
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
                  <div className="text-[14px] font-medium text-[var(--tone-ink-muted)]">
                    {isZh ? "边缘集群" : "Edge Cluster"}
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
                  <div className="font-mono text-[13px] text-[var(--tone-ink-muted)]">SLA</div>
                  <div className="tone-tabular text-[14px] font-semibold text-[var(--tone-ink)]">
                    99.99%
                  </div>
                </div>
              </div>

              {/* Restrained monochrome + single accent metric trio (high contrast for glass blur legibility) */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-primary)] px-3 py-2.5 text-[var(--tone-ink-on-primary)]">
                  <div className="font-mono text-[13px] opacity-80">HKG-01</div>
                  <div className="tone-tabular mt-0.5 text-[14px] font-semibold">18 ms</div>
                </div>
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-accent-border)] bg-[var(--tone-accent)] px-3 py-2.5 text-[var(--tone-ink-on-accent)]">
                  <div className="font-mono text-[13px] opacity-90">NRT-04</div>
                  <div className="tone-tabular mt-0.5 text-[14px] font-semibold">99.98%</div>
                </div>
                <div className="rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                  <div className="font-mono text-[13px] text-[var(--tone-ink-muted)]">SIN-02</div>
                  <div className="tone-tabular mt-0.5 text-[14px] font-semibold text-[var(--tone-ink)]">
                    24 ms
                  </div>
                </div>
              </div>

              {/* Clean node status rows */}
              <div className="space-y-1.5">
                {STAGE_NODES.map((node) => (
                  <div
                    key={node.id}
                    className="flex items-center justify-between rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-2 text-[14px]"
                  >
                    <span className="flex items-center gap-2 font-mono text-[13px] text-[var(--tone-ink)]">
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
                      <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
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
