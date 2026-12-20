import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import {
  TONE_RADIUS_PRESETS,
  type ToneDensityId,
  type ToneRadiusId,
  type ToneThemeConfig,
} from "@tonenote/core";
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

export function ThemeStudioShapeTab({
  messages,
  themeConfig,
  updateThemeConfig,
  previewThemeConfig,
}: {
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
    <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
      {/* Shape Section 1 · 5-Tier Concentric Radius */}
      <div className="flex flex-1 flex-col justify-center px-3.5 py-4 sm:px-5">
        <div className="mb-3 flex items-center justify-between text-[13px] font-medium text-[var(--tone-ink-muted)]">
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
                className={`tone-focus tone-pressable flex min-h-[72px] cursor-pointer flex-col items-center justify-center gap-2 rounded-[var(--tone-radius-md)] px-1 py-2 text-[12px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-[72px] ${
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
      <div className="px-3.5 py-5 sm:px-5 sm:py-6">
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
    </div>
  );
}
