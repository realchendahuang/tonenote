import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  DEFAULT_TONE_GLASS,
  TONE_RADIUS_PRESETS,
  type Locale,
  type ToneDensityId,
  type ToneRadiusId,
  type ToneThemeConfig,
} from "@tonenote/core";
import { Layers, MoreHorizontal, Search, Share2 } from "lucide-react";
import type { SiteMessages } from "@/lib/i18n";

const RADIUS_GLYPH_PATHS: Record<ToneRadiusId, string> = {
  none: "M 3 13 V 3 H 13",
  sm: "M 3 13 V 5.5 Q 3 3 5.5 3 H 13",
  md: "M 3 13 V 8 Q 3 3 8 3 H 13",
  lg: "M 3 13 V 10.5 Q 3 3 10.5 3 H 13",
  full: "M 3 13 A 10 10 0 0 1 13 3",
};

function RadiusCornerGlyph({ id }: { id: ToneRadiusId }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <path
        d={RADIUS_GLYPH_PATHS[id]}
        stroke="currentColor"
        strokeWidth={1.6}
        strokeLinecap="round"
        strokeLinejoin="round"
        vectorEffect="non-scaling-stroke"
      />
    </svg>
  );
}

function GlassDensityGlyph({ dense }: { dense: boolean }) {
  return (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true" className="size-4 shrink-0">
      <rect
        x="2.25"
        y="2.75"
        width="8.25"
        height="7.5"
        rx="2"
        fill={dense ? "currentColor" : "none"}
        fillOpacity={dense ? 0.28 : 0}
        stroke="currentColor"
        strokeWidth={1.4}
      />
      <rect
        x="5.5"
        y="5.75"
        width="8.25"
        height="7.5"
        rx="2"
        fill="currentColor"
        fillOpacity={dense ? 0.85 : 0.14}
        stroke="currentColor"
        strokeWidth={1.4}
      />
    </svg>
  );
}

export function ThemeStudioShapeTab({
  locale,
  messages,
  themeConfig,
  updateThemeConfig,
  previewThemeConfig,
}: {
  locale: Locale;
  messages: SiteMessages;
  themeConfig: Required<ToneThemeConfig>;
  updateThemeConfig: (patch: Partial<ToneThemeConfig>) => void;
  previewThemeConfig: (patch: Partial<ToneThemeConfig> | null) => void;
}) {
  const activeRadiusPreset =
    TONE_RADIUS_PRESETS.find((r) => r.id === themeConfig.radius) ?? TONE_RADIUS_PRESETS[2]!;

  const radiusLabels: Record<ToneRadiusId, string> = {
    none: messages.themeStudio.radiusNone,
    sm: messages.themeStudio.radiusSm,
    md: messages.themeStudio.radiusMd,
    lg: messages.themeStudio.radiusLg,
    full: messages.themeStudio.radiusFull,
  };

  return (
    <div className="flex flex-col divide-y divide-[var(--tone-border-subtle)]">
      {/* Shape Section 1 · 5-Tier Concentric Radius */}
      <div className="px-3.5 py-2.5 sm:px-5">
        <div className="mb-2 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
          <span>{messages.themeStudio.radiusHeading}</span>
          <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink-muted)]">
            {activeRadiusPreset.md}
          </span>
        </div>
        <div onMouseLeave={() => previewThemeConfig(null)} className="grid grid-cols-5 gap-2">
          {TONE_RADIUS_PRESETS.map((preset) => {
            const selected = themeConfig.radius === preset.id;
            return (
              <button
                key={preset.id}
                type="button"
                data-radius-preset={preset.id}
                onClick={() => updateThemeConfig({ radius: preset.id })}
                onMouseEnter={() => previewThemeConfig({ radius: preset.id })}
                onFocus={() => previewThemeConfig({ radius: preset.id })}
                onBlur={() => previewThemeConfig(null)}
                aria-pressed={selected}
                className={`tone-focus tone-pressable flex min-h-[54px] cursor-pointer flex-col items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-1 py-1.5 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-[56px] ${
                  selected
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                    : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <RadiusCornerGlyph id={preset.id} />
                <span className="max-w-full truncate leading-tight">{radiusLabels[preset.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Shape Section 2 · 3-Tier Information Density */}
      <div className="px-3.5 py-2.5 sm:px-5">
        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
            {messages.themeStudio.densityHeading}
          </span>
          <div className="max-w-[260px] min-w-0 flex-1">
            <ToneSegmentedControl<ToneDensityId>
              ariaLabel={messages.themeStudio.densityHeading}
              size="sm"
              fullWidth
              className="[&_button]:px-1.5"
              value={themeConfig.density}
              onChange={(density) => updateThemeConfig({ density })}
              options={[
                { value: "compact", label: messages.themeStudio.densityCompact },
                { value: "default", label: messages.themeStudio.densityDefault },
                { value: "spacious", label: messages.themeStudio.densitySpacious },
              ]}
            />
          </div>
        </div>
      </div>

      {/* Shape Section 3 · Global Liquid Glass Intensity (0–100) + Live Floating Capsule Preview */}
      <div className="space-y-2.5 px-3.5 py-3 sm:px-5">
        <div className="flex items-center justify-between gap-2 text-[13px] font-medium text-[var(--tone-ink-muted)]">
          <span>{messages.themeStudio.glassHeading}</span>
          <button
            type="button"
            data-glass-reset=""
            onClick={() => updateThemeConfig({ glass: DEFAULT_TONE_GLASS })}
            title={messages.themeStudio.glassAria}
            className="tone-focus tone-tabular cursor-pointer rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-mono text-[13px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] [@media(hover:hover)]:hover:bg-[var(--tone-bg-hover)] [@media(hover:hover)]:hover:text-[var(--tone-ink)]"
          >
            {themeConfig.glass}%
          </button>
        </div>

        {/* Live Kyoto photo preview with 3 floating Liquid Glass capsules reacting in real time */}
        <div
          data-glass-live-preview=""
          className="relative h-[84px] w-full overflow-hidden rounded-[var(--tone-radius-lg)] border border-[var(--tone-border)] bg-[var(--tone-bg-recessed)]"
        >
          <img
            src="/images/principles/kyoto-lane.webp"
            alt={messages.themeStudio.glassPreviewTitle}
            width={960}
            height={540}
            loading="lazy"
            decoding="async"
            className="pointer-events-none absolute inset-0 h-full w-full object-cover object-[50%_58%]"
          />
          <div className="pointer-events-none absolute inset-x-3 bottom-2.5 z-10 flex items-center gap-2">
            {/* 1. Grouped floating action capsule [Share | More] */}
            <div
              data-glass-preview-pill="actions"
              data-tone-glass-overlay="true"
              data-tone-glass-surface="true"
              data-tone-glass-radius="pill"
              className="tone-glass-floating tone-corner-capsule flex h-8 shrink-0 items-center gap-2.5 rounded-[var(--tone-radius-pill)] border px-2.5 text-[var(--tone-ink)]"
            >
              <Share2 className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
              <MoreHorizontal className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            </div>

            {/* 2. Circular floating icon capsule [Layers] */}
            <div
              data-glass-preview-pill="icon"
              data-tone-glass-overlay="true"
              data-tone-glass-surface="true"
              className="tone-glass-floating flex size-8 shrink-0 items-center justify-center rounded-full border text-[var(--tone-ink)]"
            >
              <Layers className="size-3.5 shrink-0" strokeWidth={1.5} absoluteStrokeWidth />
            </div>

            {/* 3. Floating search capsule [Search + label] */}
            <div
              data-glass-preview-pill="search"
              data-tone-glass-overlay="true"
              data-tone-glass-surface="true"
              data-tone-glass-radius="pill"
              className="tone-glass-floating tone-corner-capsule flex h-8 min-w-0 flex-1 items-center gap-1.5 rounded-[var(--tone-radius-pill)] border px-3 text-[13px] font-medium text-[var(--tone-ink)]"
            >
              <Search
                className="size-3.5 shrink-0 text-[var(--tone-ink-secondary)]"
                strokeWidth={1.5}
                absoluteStrokeWidth
              />
              <span className="truncate">{messages.themeStudio.glassPreviewSearch}</span>
            </div>
          </div>
        </div>

        {/* Continuous 0–100 Liquid Glass intensity slider with clear/dense endpoint triggers */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            data-glass-min=""
            onClick={() => updateThemeConfig({ glass: 0 })}
            aria-label={`${messages.themeStudio.glassAria} 0%`}
            className="tone-focus tone-pressable tone-touch-target inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] [@media(hover:hover)]:hover:bg-[var(--tone-bg-hover)] [@media(hover:hover)]:hover:text-[var(--tone-ink)]"
          >
            <GlassDensityGlyph dense={false} />
          </button>

          <div data-glass-slider="" className="min-w-0 flex-1 px-0.5">
            <ToneSlider
              value={themeConfig.glass}
              onValueChange={(glass) => updateThemeConfig({ glass })}
              min={0}
              max={100}
              step={1}
              tone="accent"
              showValue={false}
              locale={locale}
              aria-label={messages.themeStudio.glassAria}
              formatValue={(v) => `${Math.round(v)}%`}
            />
          </div>

          <button
            type="button"
            data-glass-max=""
            onClick={() => updateThemeConfig({ glass: 100 })}
            aria-label={`${messages.themeStudio.glassAria} 100%`}
            className="tone-focus tone-pressable tone-touch-target inline-flex size-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] text-[var(--tone-ink-muted)] [@media(hover:hover)]:hover:bg-[var(--tone-bg-hover)] [@media(hover:hover)]:hover:text-[var(--tone-ink)]"
          >
            <GlassDensityGlyph dense />
          </button>
        </div>
      </div>
    </div>
  );
}
