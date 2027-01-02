import {
  TONE_GLASS_CLARITY_STOPS,
  resolveToneGlassOptics,
  type ToneGlassClarity,
} from "@registry/systems/brands/tone/modules/glass";
import { useToneMotionMode } from "@registry/systems/brands/tone/modules/portal";
import { ToneButton } from "@registry/systems/brands/tone/modules/ui/button";
import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import { deriveToneOklchTheme, type Locale } from "@tonenote/core";
import { ArrowDownUp } from "lucide-react";
import * as React from "react";
import { useLocaleCopy } from "@/lib/i18n";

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
  showBars = true,
  className = "absolute inset-0 h-full w-full",
}: {
  dark?: boolean;
  showBars?: boolean;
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
      {showBars ? (
        <div className="absolute inset-x-3 bottom-2.5 flex items-end justify-between">
          <div className="flex items-end gap-1">
            {[12, 20, 16, 26, 18].map((h, idx) => (
              <span
                key={idx}
                style={{ height: `${h}px` }}
                className={[
                  "w-1.5 rounded-t-[var(--tone-radius-sm)]",
                  idx === 3 ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-border-strong)]",
                ].join(" ")}
              />
            ))}
          </div>
        </div>
      ) : null}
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
  const t = useLocaleCopy("components-meta", locale);
  const marks = React.useMemo(
    () =>
      TONE_GLASS_CLARITY_STOPS.map((stop) => ({
        value: stop.frost,
        label: t(GLASS_CLARITY_LABELS[stop.id].zh, GLASS_CLARITY_LABELS[stop.id].en),
      })),
    [t]
  );

  return (
    <div
      className={[
        "flex items-center gap-2 rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-2.5 py-2",
        disabled ? "opacity-45" : "",
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <ToneButton
        variant="ghost"
        size="icon-sm"
        disabled={disabled}
        onClick={() => onChange(0)}
        aria-label={t("设为清透 (Clear)", "Set Clear (0%)")}
        title={t("清透 Clear", "Clear")}
        className="shrink-0 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
      >
        <GlassClarityIcon filled={false} />
      </ToneButton>

      <div className="min-w-0 flex-1 px-1">
        <ToneSlider
          value={value}
          onValueChange={onChange}
          min={0}
          max={100}
          step={1}
          tone="accent"
          showValue={false}
          disabled={disabled}
          locale={locale}
          marks={marks}
          aria-label={t("通透度调节", "Surface clarity")}
          formatValue={(v) => {
            const c = resolveToneGlassOptics(v).clarity;
            const lbl = t(GLASS_CLARITY_LABELS[c].zh, GLASS_CLARITY_LABELS[c].en);
            return `${lbl} · ${v}%`;
          }}
        />
      </div>

      <ToneButton
        variant="ghost"
        size="icon-sm"
        disabled={disabled}
        onClick={() => onChange(100)}
        aria-label={t("设为柔雾 (Tinted)", "Set Tinted (100%)")}
        title={t("柔雾 Tinted", "Tinted")}
        className="shrink-0 text-[var(--tone-ink-muted)] hover:text-[var(--tone-ink)]"
      >
        <GlassClarityIcon filled />
      </ToneButton>
    </div>
  );
}

export interface OpticalDemoStageRenderState {
  frost: number;
  clarity: ToneGlassClarity;
  planeMode: OpticalPlaneMode;
  tone: "auto" | "dark" | "light";
  scrollTop: number;
  scrollRef: React.RefObject<HTMLDivElement | null>;
  triggerScrollDemo: () => void;
}

const STAGE_BARS = [42, 74, 58, 96, 66, 88, 72, 92] as const;

const STAGE_GEOMETRY_ROWS = [
  { barW: "w-24", load: 74, chipW: "w-9", accent: false },
  { barW: "w-20", load: 86, chipW: "w-11", accent: true },
  { barW: "w-28", load: 58, chipW: "w-8", accent: false },
  { barW: "w-16", load: 64, chipW: "w-10", accent: false },
  { barW: "w-24", load: 78, chipW: "w-9", accent: true },
  { barW: "w-20", load: 52, chipW: "w-8", accent: false },
] as const;

const DEFAULT_LIGHT_VARS = deriveToneOklchTheme({
  accent: "obsidian",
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
  showPolarityToggle = false,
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
  showPolarityToggle?: boolean;
  scrollable?: boolean;
  renderOverlay: (state: OpticalDemoStageRenderState) => React.ReactNode;
  renderScrollContent?: (state: OpticalDemoStageRenderState) => React.ReactNode;
  className?: string;
}) {
  const t = useLocaleCopy("components-meta", locale);
  const [frost, setFrost] = React.useState(defaultFrost);
  const [planeModeOverride, setPlaneModeOverride] = React.useState<OpticalPlaneMode | null>(
    defaultMode === "obsidian" ? "obsidian" : null
  );
  const [scrollTop, setScrollTop] = React.useState(0);
  const stageRef = React.useRef<HTMLDivElement | null>(null);
  const scrollRef = React.useRef<HTMLDivElement | null>(null);
  const isHostDark = useHostDarkMode(stageRef);
  const motionMode = useToneMotionMode();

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
    clarity: optics.clarity,
    planeMode: effectivePlaneMode,
    tone,
    scrollTop,
    scrollRef,
    triggerScrollDemo,
  };

  return (
    <div ref={stageRef} className={["w-full max-w-xl min-w-0 space-y-3", className].join(" ")}>
      {showControls ? (
        <div
          className={[
            "flex flex-wrap items-center gap-2",
            showPolarityToggle ? "justify-between" : "justify-end",
          ].join(" ")}
        >
          {showPolarityToggle ? (
            <ToneSegmentedControl<OpticalPlaneMode>
              size="sm"
              locale={locale}
              ariaLabel={t("舞台明暗", "Stage polarity")}
              value={effectivePlaneMode}
              onChange={setPlaneModeOverride}
              options={[
                { value: "architectural", label: t("浅色舞台", "Light") },
                { value: "obsidian", label: t("深色舞台", "Dark") },
              ]}
            />
          ) : null}

          <div className="flex flex-wrap items-center gap-1.5">
            <ToneSegmentedControl<ToneGlassClarity>
              size="sm"
              locale={locale}
              ariaLabel={t("玻璃通透度", "Glass clarity")}
              value={optics.clarity}
              onChange={(nextClarity) => {
                const match = TONE_GLASS_CLARITY_STOPS.find((stop) => stop.id === nextClarity);
                if (match) setFrost(match.frost);
              }}
              options={TONE_GLASS_CLARITY_STOPS.map((stop) => ({
                value: stop.id,
                label: t(GLASS_CLARITY_LABELS[stop.id].zh, GLASS_CLARITY_LABELS[stop.id].en),
              }))}
            />
            {scrollable ? (
              <ToneButton variant="secondary" size="sm" onClick={triggerScrollDemo}>
                <ArrowDownUp className="h-3.5 w-3.5" strokeWidth={1.5} absoluteStrokeWidth />
                <span>{t("滚动预览", "Scroll")}</span>
              </ToneButton>
            ) : null}
          </div>
        </div>
      ) : null}

      <div
        data-tone-mode={isObsidian ? "dark" : "light"}
        data-tone-glass-clarity={optics.clarity === "regular" ? undefined : optics.clarity}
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
            <div
              aria-hidden="true"
              style={{
                backgroundImage:
                  "linear-gradient(to right, var(--tone-border-subtle) 1px, transparent 1px), linear-gradient(to bottom, var(--tone-border-subtle) 1px, transparent 1px)",
                backgroundSize: "24px 24px",
              }}
              className="space-y-4 p-5 pb-20"
            >
              {/* Top architectural geometry header */}
              <div className="grid grid-cols-3 items-end gap-3 border-b border-[var(--tone-border-subtle)] pb-4">
                <div className="space-y-2">
                  <span className="block h-1.5 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
                  <span className="block h-3 w-24 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]" />
                  <span className="block h-1.5 w-16 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
                </div>
                <div className="flex items-end justify-center gap-1">
                  {STAGE_BARS.map((pct, i) => (
                    <span
                      key={i}
                      style={{ height: `${Math.round(pct * 0.42)}px` }}
                      className={[
                        "w-2 rounded-t-[var(--tone-radius-sm)]",
                        i === 3 || i === 7
                          ? "bg-[var(--tone-accent)]"
                          : i % 2 === 0
                            ? "bg-[var(--tone-ink)]/75"
                            : "bg-[var(--tone-border-strong)]",
                      ].join(" ")}
                    />
                  ))}
                </div>
                <div className="space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="block h-1.5 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
                    <span className="h-2 w-2 rounded-full bg-[var(--tone-accent)]" />
                  </div>
                  <span className="block h-2 w-16 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]" />
                </div>
              </div>

              {/* High-contrast monochrome + accent surface trio for glass refraction legibility */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-primary)] px-3 py-3">
                  <span className="block h-1.5 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-primary)] opacity-55" />
                  <span className="block h-2 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-primary)]" />
                </div>
                <div className="space-y-2 rounded-[var(--tone-radius-md)] bg-[var(--tone-accent)] px-3 py-3">
                  <span className="block h-1.5 w-12 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-accent)] opacity-65" />
                  <span className="block h-2 w-16 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink-on-accent)]" />
                </div>
                <div className="space-y-2 rounded-[var(--tone-radius-md)] border border-[var(--tone-border)] bg-[var(--tone-bg-surface)] px-3 py-3">
                  <span className="block h-1.5 w-10 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]" />
                  <span className="block h-2 w-14 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]" />
                </div>
              </div>

              {/* Minimalist geometric proportion rows */}
              <div className="space-y-2">
                {STAGE_GEOMETRY_ROWS.map((row, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between gap-3 rounded-[var(--tone-radius-md)] border border-[var(--tone-border-subtle)] bg-[var(--tone-bg-surface)] px-3 py-2.5"
                  >
                    <div className="flex items-center gap-2.5">
                      <span
                        className={[
                          "h-2 w-2 shrink-0 rounded-full",
                          row.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-ink-muted)]",
                        ].join(" ")}
                      />
                      <span
                        className={[
                          "block h-1.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-ink)]/70",
                          row.barW,
                        ].join(" ")}
                      />
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="hidden h-1.5 w-20 overflow-hidden rounded-[var(--tone-radius-pill)] bg-[var(--tone-bg-muted)] sm:block">
                        <div
                          style={{ width: `${row.load}%` }}
                          className={[
                            "h-full rounded-[var(--tone-radius-pill)]",
                            row.accent ? "bg-[var(--tone-accent)]" : "bg-[var(--tone-ink)]/70",
                          ].join(" ")}
                        />
                      </div>
                      <span
                        className={[
                          "block h-1.5 rounded-[var(--tone-radius-pill)] bg-[var(--tone-border-strong)]",
                          row.chipW,
                        ].join(" ")}
                      />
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
