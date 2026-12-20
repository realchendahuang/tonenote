import { ToneSegmentedControl } from "@registry/systems/brands/tone/modules/ui/segmented-control";
import { ToneSlider } from "@registry/systems/brands/tone/modules/ui/slider";
import {
  TONE_FONT_PRESETS,
  type Locale,
  type ToneFontPreset,
  type ToneFontSizeId,
  type ToneFontWeightId,
  type ToneThemeConfig,
} from "@tonenote/core";
import { Check } from "lucide-react";
import type { SiteMessages } from "@/lib/i18n";
import type { ThemeStudioLocaleLabels } from "@/lib/i18n/theme-studio";

function getFontPresetLabel(preset: ToneFontPreset, labels: ThemeStudioLocaleLabels): string {
  return labels.fonts[preset.id] ?? preset.labelEn;
}

export function ThemeStudioTypographyTab({
  locale,
  messages,
  studioLabels,
  themeConfig,
  updateThemeConfig,
  previewThemeConfig,
}: {
  locale: Locale;
  messages: SiteMessages;
  studioLabels: ThemeStudioLocaleLabels;
  themeConfig: Required<ToneThemeConfig>;
  updateThemeConfig: (patch: Partial<ToneThemeConfig>) => void;
  previewThemeConfig: (patch: Partial<ToneThemeConfig> | null) => void;
}) {
  const fontSizeNum = Number(themeConfig.fontSize);
  const fontScalePct = Math.round((fontSizeNum / 15) * 100);

  return (
    <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
      {/* Typography Section 1 · Curated Bilingual Typeface Rows */}
      <div
        onMouseLeave={() => previewThemeConfig(null)}
        className="flex flex-col gap-0.5 px-2.5 py-2 sm:px-3.5 sm:py-2"
      >
        {TONE_FONT_PRESETS.map((preset) => {
          const selected = themeConfig.font === preset.id;
          return (
            <button
              key={preset.id}
              type="button"
              data-font-preset={preset.id}
              onClick={() => updateThemeConfig({ font: preset.id })}
              onMouseEnter={() => previewThemeConfig({ font: preset.id })}
              onFocus={() => previewThemeConfig({ font: preset.id })}
              onBlur={() => previewThemeConfig(null)}
              aria-pressed={selected}
              style={{
                fontFamily: preset.previewStack,
                fontFeatureSettings: "normal",
                letterSpacing: "0em",
              }}
              className={`tone-focus tone-pressable flex min-h-[42px] w-full cursor-pointer items-center justify-between gap-3 rounded-[var(--tone-radius-md)] px-3 py-1.5 text-start transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:min-h-11 ${
                selected
                  ? "tone-nav-item-active"
                  : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
              }`}
            >
              <span className="min-w-0 truncate text-[14px] leading-snug font-medium text-[var(--tone-ink)]">
                {getFontPresetLabel(preset, studioLabels)}
              </span>
              <span className="flex shrink-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`text-[14px] leading-snug font-normal whitespace-nowrap ${
                    selected ? "text-[var(--tone-ink-secondary)]" : "text-[var(--tone-ink-muted)]"
                  }`}
                >
                  {messages.themeStudio.fontSpecimenSample}
                </span>
                <span
                  aria-hidden="true"
                  className="inline-flex size-4 shrink-0 items-center justify-center"
                >
                  {selected ? (
                    <Check
                      className="size-4 text-[var(--tone-ink)]"
                      strokeWidth={1.75}
                      absoluteStrokeWidth
                    />
                  ) : null}
                </span>
              </span>
            </button>
          );
        })}
      </div>

      {/* Typography Section 2 · Optical Scale Slider (12–20px) + 3-Tier Weight */}
      <div className="flex flex-1 flex-col justify-center gap-3.5 px-3.5 py-3 sm:px-5">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2 text-[13px]">
            <span className="font-medium text-[var(--tone-ink-muted)]">
              {messages.themeStudio.fontSizeHeading}
            </span>
            <span className="tone-tabular font-mono text-[13px] text-[var(--tone-ink)]">
              {fontSizeNum}px · {fontScalePct}%
            </span>
          </div>
          <div data-tone-font-size-slider="">
            <ToneSlider
              min={12}
              max={20}
              step={1}
              value={fontSizeNum}
              onValueChange={(next) => {
                const clamped = Math.min(20, Math.max(12, Math.round(next)));
                updateThemeConfig({
                  fontSize: String(clamped) as ToneFontSizeId,
                });
              }}
              showValue={false}
              showDragTooltip={false}
              locale={locale}
              aria-label={messages.themeStudio.fontSizeHeading}
            />
          </div>
        </div>

        <div className="flex items-center justify-between gap-3">
          <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
            {messages.themeStudio.fontWeightHeading}
          </span>
          <div className="max-w-[260px] min-w-0 flex-1">
            <ToneSegmentedControl<ToneFontWeightId>
              ariaLabel={messages.themeStudio.fontWeightHeading}
              size="sm"
              fullWidth
              className="[&_button]:px-1.5"
              value={themeConfig.fontWeight}
              onChange={(fontWeight) => updateThemeConfig({ fontWeight })}
              options={[
                { value: "light", label: messages.themeStudio.fontWeightLight },
                { value: "normal", label: messages.themeStudio.fontWeightNormal },
                { value: "bold", label: messages.themeStudio.fontWeightBold },
              ]}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
