import {
  TONE_CANVAS_PRESETS,
  TONE_PALETTE_FAMILIES,
  type DerivedToneTheme,
  type Locale,
  type ToneAccentPreset,
  type TonePaletteFamily,
  type TonePaletteFamilyId,
  type ToneThemeConfig,
} from "@tonenote/core";
import { AlertTriangle, Check, ChevronDown, Dices } from "lucide-react";
import * as React from "react";
import type { SiteMessages } from "@/lib/i18n";
import type { ThemeStudioLocaleLabels } from "@/lib/i18n/theme-studio";

const FAMILY_SHORT_LABELS: Record<TonePaletteFamilyId, string> = {
  radix: "Radix",
  apple: "Apple",
  tailwind: "Tailwind",
  "open-color": "Open Color",
  geist: "Geist",
  primer: "Primer",
};

const LazyToneColorPicker = React.lazy(() =>
  import("@registry/systems/brands/tone/modules/ui/color-picker").then((m) => ({
    default: m.ToneColorPicker,
  }))
);

function LazyStudioColorPicker({
  value,
  onChange,
  locale,
  ariaLabel,
}: {
  value: string;
  onChange: (raw: string) => void;
  locale: Locale;
  ariaLabel: string;
}) {
  const [activated, setActivated] = React.useState(false);
  const autoOpenPendingRef = React.useRef(false);

  const handleRealTriggerRef = React.useCallback((el: HTMLButtonElement | null) => {
    if (el && autoOpenPendingRef.current) {
      autoOpenPendingRef.current = false;
      el.click();
    }
  }, []);

  const fallbackButton = (
    <button
      type="button"
      aria-label={ariaLabel}
      aria-expanded={false}
      aria-haspopup="dialog"
      onClick={() => {
        autoOpenPendingRef.current = true;
        setActivated(true);
      }}
      style={{ fontFamily: "var(--tone-font-sans)" }}
      className="tone-input-focus tone-field-surface inline-flex h-[var(--tone-control-h-sm)] w-full min-w-0 cursor-pointer items-center justify-between gap-2.5 rounded-[var(--tone-radius-md)] px-3 text-start"
    >
      <span className="flex min-w-0 items-center gap-2">
        <span
          aria-hidden="true"
          className="relative h-5 w-5 shrink-0 overflow-hidden rounded-[var(--tone-radius-sm)] border border-[var(--tone-border-strong)]"
        >
          <span style={{ backgroundColor: value }} className="absolute inset-0 block" />
        </span>
        <span
          style={{ fontFamily: "var(--tone-font-mono)" }}
          className="tone-tabular truncate text-[length:var(--tone-text-sm)] font-medium text-[var(--tone-ink)]"
        >
          {value}
        </span>
      </span>
      <ChevronDown
        size={13}
        strokeWidth={1.5}
        absoluteStrokeWidth
        aria-hidden="true"
        className="shrink-0 text-[var(--tone-ink-muted)]"
      />
    </button>
  );

  if (!activated) {
    return fallbackButton;
  }

  return (
    <React.Suspense fallback={fallbackButton}>
      <LazyToneColorPicker
        ref={handleRealTriggerRef}
        size="sm"
        value={value}
        onChange={onChange}
        defaultFormat="hex"
        showAlpha={false}
        showCopy={false}
        swatches={[]}
        locale={locale}
        aria-label={ariaLabel}
        className="min-w-0"
      />
    </React.Suspense>
  );
}

export function getAccentPresetLabel(
  locale: Locale,
  preset: ToneAccentPreset,
  labels: ThemeStudioLocaleLabels
): string {
  if (locale === "zh") return preset.labelZh;
  return labels.accentColors[preset.labelEn] ?? preset.labelEn;
}

export function ThemeStudioColorTab({
  locale,
  isDark,
  messages,
  studioLabels,
  themeConfig,
  derivedTheme,
  displayDerived,
  activeFamily,
  activeColorName,
  collisionHint,
  showContrastDetail,
  setShowContrastDetail,
  familyBarRef,
  familyFadeMask,
  iconBtnCls,
  setActiveFamilyId,
  updateThemeConfig,
  previewThemeConfig,
  scheduleAccentPreview,
  clearHoverPreview,
  onSelectPreset,
  onRandomize,
  onColorPickerInput,
}: {
  locale: Locale;
  isDark: boolean;
  messages: SiteMessages;
  studioLabels: ThemeStudioLocaleLabels;
  themeConfig: Required<ToneThemeConfig>;
  derivedTheme: DerivedToneTheme;
  displayDerived: DerivedToneTheme;
  activeFamily: TonePaletteFamily;
  activeColorName: string;
  collisionHint: string | null;
  showContrastDetail: boolean;
  setShowContrastDetail: React.Dispatch<React.SetStateAction<boolean>>;
  familyBarRef: React.RefObject<HTMLDivElement | null>;
  familyFadeMask: string | undefined;
  iconBtnCls: string;
  setActiveFamilyId: (id: TonePaletteFamilyId) => void;
  updateThemeConfig: (patch: Partial<ToneThemeConfig>) => void;
  previewThemeConfig: (
    patch: Partial<ToneThemeConfig> | null,
    precomputed?: DerivedToneTheme
  ) => void;
  scheduleAccentPreview: (preset: ToneAccentPreset) => void;
  clearHoverPreview: () => void;
  onSelectPreset: (preset: ToneAccentPreset) => void;
  onRandomize: () => void;
  onColorPickerInput: (raw: string) => void;
}) {
  const displayInkWcag = isDark ? displayDerived.wcag.darkInk : displayDerived.wcag.lightInk;
  const displayInkLc = isDark ? displayDerived.apca.darkInkLc : displayDerived.apca.lightInkLc;

  return (
    <div className="flex h-full flex-col divide-y divide-[var(--tone-border-subtle)]">
      {/* Section 1 · Neutral Canvas */}
      <div className="flex flex-col gap-2 px-3.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5 sm:py-3">
        <span className="shrink-0 text-[13px] font-medium text-[var(--tone-ink-muted)]">
          {messages.themeStudio.canvasHeading}
        </span>
        <div
          onMouseLeave={() => previewThemeConfig(null)}
          className="grid grid-cols-4 gap-1.5 sm:flex sm:items-center sm:gap-1"
        >
          {TONE_CANVAS_PRESETS.map((canvas) => {
            const selected = themeConfig.canvas === canvas.id;
            return (
              <button
                key={canvas.id}
                type="button"
                onClick={() => updateThemeConfig({ canvas: canvas.id })}
                onMouseEnter={() => previewThemeConfig({ canvas: canvas.id })}
                aria-pressed={selected}
                className={`tone-touch-target tone-focus tone-pressable inline-flex h-8 cursor-pointer items-center justify-center gap-1.5 rounded-[var(--tone-radius-md)] px-2.5 text-[13px] font-medium transition-colors duration-[var(--tone-dur-micro)] pointer-coarse:h-11 ${
                  selected
                    ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)] ring-1 ring-[var(--tone-border-control)]"
                    : "bg-transparent text-[var(--tone-ink-secondary)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                }`}
              >
                <span
                  style={{
                    backgroundColor: isDark ? canvas.swatchDark : canvas.swatchLight,
                  }}
                  className="size-3 shrink-0 rounded-[calc(var(--tone-radius-sm)*0.65)] ring-1 ring-[var(--tone-border-strong)]"
                />
                <span className="truncate">{studioLabels.canvases[canvas.id]}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Section 2 · Accent Palette (Families + Scoped Randomize + Flush 7×3 Grid + Picker) */}
      <div className="flex flex-1 flex-col justify-between gap-2.5 px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex items-center justify-between gap-2">
          <div
            ref={familyBarRef}
            role="group"
            aria-label={messages.themeStudio.colorSystemsAria}
            style={
              familyFadeMask
                ? { maskImage: familyFadeMask, WebkitMaskImage: familyFadeMask }
                : undefined
            }
            className="tone-no-scrollbar flex min-w-0 flex-1 items-center gap-0.5 overflow-x-auto sm:gap-1"
          >
            {TONE_PALETTE_FAMILIES.map((family) => {
              const active = activeFamily.id === family.id;
              return (
                <button
                  key={family.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setActiveFamilyId(family.id)}
                  className={`tone-touch-target tone-focus tone-pressable inline-flex h-7 shrink-0 cursor-pointer items-center justify-center rounded-[var(--tone-radius-sm)] px-2 text-[12px] font-medium whitespace-nowrap transition-colors duration-[var(--tone-dur-micro)] sm:px-2.5 sm:text-[13px] pointer-coarse:h-11 ${
                    active
                      ? "bg-[var(--tone-bg-selected)] text-[var(--tone-ink)]"
                      : "bg-transparent text-[var(--tone-ink-muted)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
                  }`}
                >
                  {FAMILY_SHORT_LABELS[family.id]}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={onRandomize}
            aria-label={messages.themeStudio.randomizeAria}
            title={messages.themeStudio.randomizeTitle}
            className={iconBtnCls}
          >
            <Dices className="size-3.5" strokeWidth={1.5} absoluteStrokeWidth />
          </button>
        </div>

        <div
          onMouseLeave={clearHoverPreview}
          className="grid grid-cols-7 content-start gap-2 py-0.5 sm:gap-2.5"
        >
          {activeFamily.presets.map((preset) => {
            const tokens = isDark ? preset.calibrated.dark : preset.calibrated.light;
            const active = derivedTheme.presetId === preset.id;
            const presetLabel = getAccentPresetLabel(locale, preset, studioLabels);
            return (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectPreset(preset)}
                onMouseEnter={() => scheduleAccentPreview(preset)}
                onFocus={() => scheduleAccentPreview(preset)}
                onBlur={clearHoverPreview}
                aria-label={`${presetLabel} ${tokens.accent}`}
                aria-pressed={active}
                title={`${presetLabel} · ${tokens.accent.toUpperCase()}`}
                style={{ backgroundColor: tokens.accent }}
                className={`tone-touch-target tone-focus relative flex h-8.5 w-full cursor-pointer items-center justify-center rounded-[var(--tone-radius-md)] transition-transform duration-[var(--tone-dur-micro)] hover:scale-[1.04] sm:h-9 pointer-coarse:h-11 ${
                  active
                    ? "ring-[1.5px] ring-[var(--tone-ink)]/85 ring-offset-2 ring-offset-[var(--tone-bg-surface)]"
                    : "ring-1 ring-[var(--tone-border-strong)] ring-inset"
                }`}
              >
                {active ? (
                  <Check
                    className="size-3.5"
                    strokeWidth={2}
                    absoluteStrokeWidth
                    style={{ color: tokens.onAccent }}
                  />
                ) : null}
              </button>
            );
          })}
        </div>

        <div className="space-y-1.5 pt-0.5">
          <div className="flex items-center justify-between gap-2">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="w-[136px] shrink-0 sm:w-[168px]">
                <LazyStudioColorPicker
                  value={derivedTheme.accentHex.toUpperCase()}
                  onChange={onColorPickerInput}
                  locale={locale}
                  ariaLabel={messages.themeStudio.colorPicker}
                />
              </div>
              <div className="flex min-w-0 items-center gap-1">
                <span
                  data-tone-color-name=""
                  className="truncate text-[13px] font-medium text-[var(--tone-ink)]"
                >
                  {activeColorName}
                </span>
                {collisionHint ? (
                  <AlertTriangle
                    aria-hidden="true"
                    className="size-3.5 shrink-0 text-[var(--tone-warning-ink)]"
                    strokeWidth={1.5}
                    absoluteStrokeWidth
                  />
                ) : null}
              </div>
            </div>
            <button
              type="button"
              aria-expanded={showContrastDetail}
              onClick={() => setShowContrastDetail((v) => !v)}
              className="tone-focus tone-touch-target tone-tabular inline-flex min-h-7 shrink-0 cursor-pointer items-center rounded-[var(--tone-radius-sm)] px-1.5 py-0.5 font-mono text-[12.5px] text-[var(--tone-ink-muted)] transition-colors duration-[var(--tone-dur-micro)] hover:bg-[var(--tone-bg-hover)] hover:text-[var(--tone-ink)]"
            >
              {displayInkWcag.grade} {displayInkWcag.ratio.toFixed(1)}
            </button>
          </div>
          <div className="min-h-[38px] space-y-1">
            {collisionHint ? (
              <p
                role="note"
                className="flex items-center gap-1.5 text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-warning-ink)]"
              >
                <span>{collisionHint}</span>
              </p>
            ) : null}
            {showContrastDetail ? (
              <p className="tone-tabular font-mono text-[length:var(--tone-text-caption)] leading-snug text-[var(--tone-ink-muted)]">
                WCAG 2.1 {displayInkWcag.grade} {displayInkWcag.formatted} · APCA-W3 Lc{" "}
                {displayInkLc}
              </p>
            ) : null}
          </div>
        </div>
      </div>
    </div>
  );
}
