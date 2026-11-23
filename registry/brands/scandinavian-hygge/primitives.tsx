import {
  AlertCircle,
  BookOpen,
  Check,
  Coffee,
  Feather,
  Flame,
  Home,
  Lamp,
  Leaf,
  Moon,
  Sliders,
  Thermometer,
} from "lucide-react";
import * as React from "react";

export type HygLocale = "zh" | "en";
export type HygTone = "amber" | "sage";
export type HygIconSize = "xs" | "sm" | "md" | "lg";
export type HygBadgeTone = "tone" | "amber" | "sage" | "birch" | "berry" | "muted";

export function hygToneClass(tone: HygTone): string {
  return `hyg-tone-${tone}`;
}

const ICON_SCALE: Record<HygIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.55 },
  sm: { size: 16, strokeWidth: 1.5 },
  md: { size: 18, strokeWidth: 1.45 },
  lg: { size: 22, strokeWidth: 1.4 },
};

/**
 * Clean-room LYNG & ARNE hearth flame & woven wool medallion emblem.
 */
export function HygHearthMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="LYNG & ARNE Hearth Emblem"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="10"
        fill="var(--hyg-bg-surface)"
        stroke="var(--hyg-tone)"
        strokeWidth="1.5"
      />
      <rect
        x="5.5"
        y="5.5"
        width="25"
        height="25"
        rx="7"
        stroke="var(--hyg-knit-stitch)"
        strokeWidth="1"
        strokeDasharray="2.5 2.5"
      />
      <path
        d="M18 9 C21.5 14, 22.5 18.2, 18 22.5 C13.5 18.2, 14.5 14, 18 9 Z"
        fill="var(--hyg-tone-fill)"
      />
      <circle cx="18" cy="18.2" r="2.2" fill="var(--hyg-on-tone)" />
      <rect x="13" y="24" width="10" height="3" rx="1.5" fill="var(--hyg-sage-fill)" />
    </svg>
  );
}

/**
 * Interactive Danish beeswax taper candle hearth SVG (1 to 5 lit tapers).
 */
export function HygCandleHearth({
  candleCount,
  flameMotion = true,
  onChangeCandles,
  locale = "zh",
}: {
  candleCount: number;
  flameMotion?: boolean;
  onChangeCandles?: (next: number) => void;
  locale?: HygLocale;
}) {
  const isZh = locale === "zh";
  const count = Math.max(1, Math.min(5, candleCount));
  const positions = [36, 70, 104, 138, 172];
  const heights = [48, 60, 72, 58, 46];
  const kelvin = 2150 - (count - 1) * 65;

  return (
    <div className="hyg-alcove space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="hyg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--hyg-ink-muted)] uppercase">
          {isZh ? "蜂蜡长烛炉火台 · BEESWAX HEARTH" : "BEESWAX TAPER HEARTH"}
        </span>
        <span className="hyg-mono text-[11px] font-semibold text-[var(--hyg-amber-text)]">
          {count} {isZh ? "支燃烛" : count === 1 ? "TAPER" : "TAPERS"} · {kelvin}K
        </span>
      </div>

      <div className="flex justify-center py-1">
        <svg
          viewBox="0 0 208 136"
          fill="none"
          className="h-[126px] w-[198px]"
          role="img"
          aria-label={isZh ? `${count} 支蜂蜡烛火` : `${count} lit beeswax candles`}
        >
          {/* Pinewood Hearth Plinth */}
          <rect
            x="16"
            y="112"
            width="176"
            height="12"
            rx="6"
            fill="var(--hyg-bg-surface)"
            stroke="var(--hyg-border-strong)"
            strokeWidth="1.2"
          />
          <line
            x1="28"
            y1="118"
            x2="180"
            y2="118"
            stroke="var(--hyg-knit-stitch)"
            strokeWidth="1"
            strokeDasharray="3 4"
          />

          {positions.map((x, idx) => {
            const lit = idx < count;
            const h = heights[idx];
            const topY = 112 - h;
            return (
              <g key={x}>
                {/* Soft Amber Halo when lit */}
                {lit ? (
                  <circle
                    cx={x}
                    cy={topY - 12}
                    r="18"
                    fill="var(--hyg-flame-core)"
                    fillOpacity="0.16"
                  />
                ) : null}
                {/* Candle Wick */}
                <line
                  x1={x}
                  y1={topY}
                  x2={x}
                  y2={topY - 5}
                  stroke="var(--hyg-ink-muted)"
                  strokeWidth="1.3"
                  strokeLinecap="round"
                />
                {/* Glowing Beeswax Flame */}
                {lit ? (
                  <g className={flameMotion ? "hyg-candle-sway" : ""}>
                    <path
                      d={`M${x} ${topY - 22} C${x + 5.5} ${topY - 14}, ${x + 5.5} ${topY - 8}, ${x} ${topY - 4} C${x - 5.5} ${topY - 8}, ${x - 5.5} ${topY - 14}, ${x} ${topY - 22} Z`}
                      fill="var(--hyg-flame-core)"
                    />
                    <path
                      d={`M${x} ${topY - 15} C${x + 2.4} ${topY - 11}, ${x + 2.2} ${topY - 8}, ${x} ${topY - 6} C${x - 2.2} ${topY - 8}, ${x - 2.4} ${topY - 11}, ${x} ${topY - 15} Z`}
                      fill="var(--hyg-bg-card)"
                    />
                  </g>
                ) : null}
                {/* Beeswax Taper Column */}
                <rect
                  x={x - 7}
                  y={topY}
                  width="14"
                  height={h}
                  rx="3.5"
                  fill="var(--hyg-wax-body)"
                  stroke={lit ? "var(--hyg-amber)" : "var(--hyg-border-strong)"}
                  strokeWidth="1.2"
                />
                {/* Stoneware Holder Ring */}
                <rect
                  x={x - 10}
                  y="107"
                  width="20"
                  height="5"
                  rx="2.5"
                  fill={lit ? "var(--hyg-sage-fill)" : "var(--hyg-border)"}
                />
              </g>
            );
          })}
        </svg>
      </div>

      {onChangeCandles ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--hyg-border-faint)] pt-2.5">
          <span className="text-[12px] font-medium text-[var(--hyg-ink-sub)]">
            {isZh ? "增减蜂蜡烛光支数" : "Adjust lit tapers"}
          </span>
          <div className="flex items-center gap-1.5">
            {[1, 2, 3, 4, 5].map((n) => (
              <HygButton
                key={n}
                size="sm"
                variant="outline"
                selected={n === count}
                onClick={() => onChangeCandles(n)}
                className="min-w-[34px] px-2"
              >
                {n}
              </HygButton>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Clean-room matte sage stoneware ceramic mug & steeping warmth gauge.
 */
export function HygStonewareGauge({
  tempC,
  brewLabel,
  steamMotion = true,
  locale = "zh",
}: {
  tempC: number;
  brewLabel: string;
  steamMotion?: boolean;
  locale?: HygLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(60, Math.min(96, tempC));
  const pct = Math.round(((clamped - 60) / 36) * 100);
  const comfort =
    clamped >= 86
      ? isZh
        ? "刚出壶 · 初泡"
        : "FRESH STEEP"
      : clamped >= 72
        ? isZh
          ? "适口温润"
          : "IDEAL SIP"
        : isZh
          ? "余温微暖"
          : "GENTLE WARMTH";

  return (
    <div className="hyg-tray space-y-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="hyg-mono text-[11px] font-semibold text-[var(--hyg-ink-sub)]">
          {brewLabel}
        </span>
        <span className="hyg-mono text-[12px] font-bold text-[var(--hyg-sage-text)]">
          {clamped}°C
        </span>
      </div>

      <div className="flex items-center gap-3.5">
        <svg viewBox="0 0 64 56" fill="none" className="h-12 w-14 shrink-0" aria-hidden="true">
          {/* Rising Cardamom Tea Steam Wisps */}
          <g className={steamMotion ? "hyg-steam-drift" : ""}>
            <path
              d="M21 17 C19 13, 23 10, 21 6"
              stroke="var(--hyg-amber)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
            <path
              d="M31 15 C29 11, 33 8, 31 4"
              stroke="var(--hyg-sage)"
              strokeWidth="1.5"
              strokeLinecap="round"
            />
          </g>
          {/* Speckled Stoneware Mug Body */}
          <path
            d="M12 22 H42 V42 C42 47.5, 37.5 51, 31 51 H23 C16.5 51, 12 47.5, 12 42 Z"
            fill="var(--hyg-ceramic-glaze)"
            stroke="var(--hyg-sage)"
            strokeWidth="1.6"
          />
          {/* Ceramic Mug Handle */}
          <path
            d="M42 27 C50 27, 50 43, 42 43"
            stroke="var(--hyg-sage)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
          {/* Unglazed Clay Foot Rim */}
          <line
            x1="17"
            y1="51"
            x2="37"
            y2="51"
            stroke="var(--hyg-amber)"
            strokeWidth="2.2"
            strokeLinecap="round"
          />
        </svg>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <span className="font-semibold text-[var(--hyg-ink)]">{comfort}</span>
            <span className="hyg-mono text-[10.5px] text-[var(--hyg-ink-muted)]">{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--hyg-bg-deep)]">
            <div
              className="hyg-transition h-full rounded-full"
              style={{
                width: `${pct}%`,
                backgroundColor: clamped >= 86 ? "var(--hyg-amber-fill)" : "var(--hyg-sage-fill)",
              }}
            />
          </div>
          <div className="hyg-mono flex justify-between text-[10px] text-[var(--hyg-ink-muted)]">
            <span>60°C</span>
            <span>78°C</span>
            <span>96°C</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.5px Nordic craft stroke.
 */
export function HygIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HygIconSize;
  className?: string;
}) {
  const spec = ICON_SCALE[size];
  return (
    <Icon
      size={spec.size}
      strokeWidth={spec.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Cushioned wool & stoneware card with optional stitched yarn seam footer.
 */
export function HygKnitCard({
  children,
  active = false,
  stitched = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  stitched?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "hyg-card-active" : "hyg-card"} min-w-0 overflow-hidden ${className}`}
    >
      <div className="p-4 sm:p-5">{children}</div>
      {stitched ? <div aria-hidden="true" className="hyg-knit-stitch mx-4 mb-3 sm:mx-5" /> : null}
    </div>
  );
}

/**
 * Live hearth tone switcher (Candlelit Amber / Sage Stoneware).
 */
export function HygToneSwitcher({
  tone,
  onChange,
  locale = "zh",
}: {
  tone: HygTone;
  onChange: (next: HygTone) => void;
  locale?: HygLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: HygTone; label: string; code: string }> = [
    { id: "amber", label: isZh ? "烛火琥珀" : "Candle Amber", code: "1900K" },
    { id: "sage", label: isZh ? "鼠尾草粗陶" : "Sage Glaze", code: "CLAY" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "炉火主色切换" : "Hearth palette switcher"}
      className="hyg-tray inline-flex flex-wrap items-center gap-1 p-1"
    >
      {options.map((opt) => {
        const active = tone === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            style={
              active
                ? {
                    backgroundColor:
                      opt.id === "amber" ? "var(--hyg-amber-fill)" : "var(--hyg-sage-fill)",
                    color: opt.id === "amber" ? "var(--hyg-on-amber)" : "var(--hyg-on-sage)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--hyg-ink-sub)",
                  }
            }
            className="hyg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: active
                  ? opt.id === "amber"
                    ? "var(--hyg-on-amber)"
                    : "var(--hyg-on-sage)"
                  : opt.id === "amber"
                    ? "var(--hyg-amber)"
                    : "var(--hyg-sage)",
              }}
            />
            <span>{opt.label}</span>
            <span className="hyg-mono text-[10.5px]">{opt.code}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface HygButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "sage" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * Tactile 7-state Danish craft button.
 */
export function HygButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: HygButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--hyg-tone-fill)] bg-[var(--hyg-tone-fill)] text-[var(--hyg-on-tone)] hover:border-[var(--hyg-tone-hover)] hover:bg-[var(--hyg-tone-hover)]";
  } else if (variant === "sage") {
    variantClass =
      "border-[var(--hyg-sage-fill)] bg-[var(--hyg-sage-fill)] text-[var(--hyg-on-sage)] hover:border-[var(--hyg-sage-hover)] hover:bg-[var(--hyg-sage-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--hyg-tone)] bg-[var(--hyg-tone-soft)] text-[var(--hyg-tone-text)] hover:bg-[var(--hyg-bg-surface)]"
      : "border-[var(--hyg-border-strong)] bg-[var(--hyg-bg-card)] text-[var(--hyg-ink)] hover:border-[var(--hyg-tone)] hover:bg-[var(--hyg-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--hyg-tone-soft)] text-[var(--hyg-tone-text)] hover:bg-[var(--hyg-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--hyg-ink-sub)] hover:bg-[var(--hyg-bg-surface)] hover:text-[var(--hyg-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`hyg-transition inline-flex items-center justify-center gap-2 rounded-[var(--hyg-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)] active:translate-y-[0.5px] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <HygIcon icon={Flame} size="xs" className="hyg-candle-sway" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified woven wool & ceramic lot badge.
 */
export function HygBadge({
  children,
  tone = "tone",
  className = "",
}: {
  children: React.ReactNode;
  tone?: HygBadgeTone;
  className?: string;
}) {
  const palette: Record<HygBadgeTone, { bg: string; fg: string; border: string }> = {
    tone: { bg: "var(--hyg-tone-soft)", fg: "var(--hyg-tone-text)", border: "var(--hyg-tone)" },
    amber: { bg: "var(--hyg-amber-soft)", fg: "var(--hyg-amber-text)", border: "var(--hyg-amber)" },
    sage: { bg: "var(--hyg-sage-soft)", fg: "var(--hyg-sage-text)", border: "var(--hyg-sage)" },
    birch: { bg: "var(--hyg-birch-soft)", fg: "var(--hyg-birch-text)", border: "var(--hyg-birch)" },
    berry: { bg: "var(--hyg-berry-soft)", fg: "var(--hyg-berry-text)", border: "var(--hyg-berry)" },
    muted: { bg: "var(--hyg-bg-surface)", fg: "var(--hyg-ink-sub)", border: "var(--hyg-border)" },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`hyg-mono inline-flex items-center gap-1 rounded-[6px] border px-2 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface HygInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Oatmeal linen / charred-pine recessed text input with accessible alert state.
 */
export function HygInput({ id, label, helper, error, className = "", ...rest }: HygInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--hyg-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--hyg-bg-deep)",
          color: "var(--hyg-ink)",
          borderColor: error ? "var(--hyg-berry)" : "var(--hyg-border-strong)",
        }}
        className={`hyg-transition w-full rounded-[var(--hyg-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--hyg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--hyg-berry-text)]"
        >
          <HygIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--hyg-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile Nordic hearth toggle switch.
 */
export function HygToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--hyg-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--hyg-ink-muted)]">
            {description}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--hyg-tone-fill)" : "var(--hyg-bg-surface)",
          borderColor: checked ? "var(--hyg-tone-fill)" : "var(--hyg-border-strong)",
        }}
        className={`hyg-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--hyg-on-tone)" : "var(--hyg-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="hyg-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive wool-tray tab bar.
 */
export function HygTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel,
}: {
  items: Array<{ value: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="hyg-tray flex flex-wrap items-center gap-1.5 p-1"
    >
      {items.map((item) => {
        const active = item.value === value;
        return (
          <button
            key={item.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.value)}
            style={
              active
                ? {
                    backgroundColor: "var(--hyg-tone-fill)",
                    color: "var(--hyg-on-tone)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--hyg-ink-sub)",
                  }
            }
            className="hyg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--hyg-tone)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="hyg-mono text-[11px]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Scandinavian Hygge Primitives Lab showcase.
 */
export default function ScandinavianHyggePrimitives({ locale = "zh" }: { locale?: HygLocale }) {
  const isZh = locale === "zh";
  const [tone, setTone] = React.useState<HygTone>("amber");
  const [candles, setCandles] = React.useState(3);
  const [steepC, setSteepC] = React.useState(82);
  const [flameMotion, setFlameMotion] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [steeping, setSteeping] = React.useState(false);
  const [clubKey, setClubKey] = React.useState("HYG19-AARHUS");

  const keyInvalid = !clubKey.trim().startsWith("HYG19-");

  const swatches = [
    { token: "--hyg-bg", label: isZh ? "燕麦亚麻 / 松木暗炉底" : "Oatmeal Linen / Pinewood Dark" },
    { token: "--hyg-bg-card", label: isZh ? "粗陶卡面 / 炉边木架" : "Cream Card / Timber Shelf" },
    { token: "--hyg-bg-surface", label: isZh ? "羊毛织物托盘" : "Woven Wool Tray" },
    { token: "--hyg-amber-fill", label: isZh ? "蜂蜡烛火琥珀" : "Candlelit Beeswax Amber" },
    { token: "--hyg-sage-fill", label: isZh ? "鼠尾草粗陶釉绿" : "Sage Stoneware Glaze" },
    { token: "--hyg-birch-fill", label: isZh ? "焙烤桦木棕" : "Toasted Birch Wood" },
  ];

  const iconDeck = [
    { icon: Flame, name: "Flame" },
    { icon: Coffee, name: "Coffee" },
    { icon: Lamp, name: "Lamp" },
    { icon: Home, name: "Home" },
    { icon: BookOpen, name: "BookOpen" },
    { icon: Feather, name: "Feather" },
    { icon: Leaf, name: "Leaf" },
    { icon: Moon, name: "Moon" },
    { icon: Thermometer, name: "Thermometer" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
    { icon: AlertCircle, name: "AlertCircle" },
  ];

  return (
    <div className={`hyg-root ${hygToneClass(tone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <HygKnitCard active stitched>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <HygHearthMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="hyg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--hyg-tone-text)] uppercase">
                  LYNG &amp; ARNE · TN-BRAND-179 · --HYG-*
                </div>
                <h1 className="hyg-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--hyg-ink)] sm:text-[26px]">
                  {isZh ? "北欧炉火织物原语实验室" : "Scandinavian Hygge Primitives Lab"}
                </h1>
              </div>
            </div>
            <HygToneSwitcher tone={tone} onChange={setTone} locale={locale} />
          </div>
        </HygKnitCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <HygTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "tokens",
                  label: isZh ? "亚麻与松木色阶" : "Linen & Hearth Tokens",
                  count: 6,
                },
                { value: "controls", label: isZh ? "七态温润控件" : "7-State Controls", count: 5 },
                {
                  value: "icons",
                  label: isZh ? "1.5px 居家手艺图标" : "1.5px Craft Icons",
                  count: 12,
                },
              ]}
            />

            {activeTab === "tokens" ? (
              <HygKnitCard stitched>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                    {isZh
                      ? "燕麦亚麻 / 松木壁炉双极色阶"
                      : "Oatmeal Linen & Pinewood Hearth Ladder"}
                  </h2>
                  <HygBadge tone="sage">WCAG 2.1 AA</HygBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {swatches.map((sw) => (
                    <div key={sw.token} className="hyg-tray flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[8px] border border-[var(--hyg-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="hyg-mono truncate text-[12px] font-semibold text-[var(--hyg-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--hyg-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <HygBadge tone="tone">{isZh ? "当前炉火色" : "Active Hearth"}</HygBadge>
                  <HygBadge tone="amber">1900K Beeswax</HygBadge>
                  <HygBadge tone="sage">{isZh ? "鼠尾草粗陶" : "Sage Stoneware"}</HygBadge>
                  <HygBadge tone="birch">{isZh ? "桦木纹理" : "Toasted Birch"}</HygBadge>
                  <HygBadge tone="berry">{isZh ? "浆果红校验" : "Lingonberry Alert"}</HygBadge>
                </div>
              </HygKnitCard>
            ) : null}

            {activeTab === "controls" ? (
              <HygKnitCard stitched>
                <h2 className="hyg-display mb-3 text-[17px] font-bold text-[var(--hyg-ink)]">
                  {isZh ? "七态温润控件与手卡校验" : "7-State Domestic Controls & Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <HygButton
                    variant="primary"
                    onClick={() => setCandles((c) => (c >= 5 ? 1 : c + 1))}
                  >
                    <HygIcon icon={Flame} size="sm" />
                    <span>{isZh ? "添点一支蜂蜡烛" : "Add Beeswax Taper"}</span>
                  </HygButton>
                  <HygButton variant="sage">
                    <HygIcon icon={Coffee} size="sm" />
                    <span>{isZh ? "冲泡豆蔻热茶" : "Steep Cardamom"}</span>
                  </HygButton>
                  <HygButton variant="outline" selected>
                    {isZh ? "初剪羊毛已选" : "Virgin Wool"}
                  </HygButton>
                  <HygButton
                    variant="primary"
                    loading={steeping}
                    onClick={() => setSteeping((v) => !v)}
                  >
                    {steeping
                      ? isZh
                        ? "炉火暖杯中"
                        : "Warming Mug"
                      : isZh
                        ? "测试暖杯态"
                        : "Toggle Steep"}
                  </HygButton>
                  <HygButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </HygButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <HygInput
                    id="hyg-lab-pass"
                    label={isZh ? "工坊手卡号（HYG19-*）" : "Hearth Club Key (HYG19-*)"}
                    value={clubKey}
                    onChange={(e) => setClubKey(e.target.value)}
                    helper={isZh ? "校验冬日炉火沙龙入场凭证" : "Validates winter hearth club key"}
                    error={
                      keyInvalid
                        ? isZh
                          ? "手卡号须以 HYG19- 开头。"
                          : "Club key must start with HYG19-."
                        : undefined
                    }
                  />
                  <div className="hyg-tray space-y-1 p-3">
                    <HygToggle
                      checked={flameMotion}
                      onChange={setFlameMotion}
                      label={isZh ? "蜂蜡烛火微曳" : "Gentle Beeswax Sway"}
                      description={
                        isZh ? "自动响应 prefers-reduced-motion" : "Honors prefers-reduced-motion"
                      }
                    />
                    <div className="pt-1.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <label
                          htmlFor="hyg-prim-temp"
                          className="font-semibold text-[var(--hyg-ink)]"
                        >
                          {isZh ? "粗陶杯水温" : "Stoneware Mug Temp"}
                        </label>
                        <span className="hyg-mono font-semibold text-[var(--hyg-tone-text)]">
                          {steepC}°C
                        </span>
                      </div>
                      <input
                        id="hyg-prim-temp"
                        type="range"
                        min={60}
                        max={96}
                        step={1}
                        value={steepC}
                        onChange={(e) => setSteepC(Number(e.target.value))}
                        style={{ accentColor: "var(--hyg-tone-fill)" }}
                        className="mt-1 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </HygKnitCard>
            ) : null}

            {activeTab === "icons" ? (
              <HygKnitCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="hyg-display text-[17px] font-bold text-[var(--hyg-ink)]">
                    {isZh ? "1.5px 北欧居家工艺图标" : "1.5px Nordic Domestic Craft Icons"}
                  </h2>
                  <span className="hyg-mono text-[11px] text-[var(--hyg-ink-muted)]">
                    lucide-react · 1.5px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="hyg-tray flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <HygIcon icon={item.icon} size="md" className="text-[var(--hyg-tone-text)]" />
                      <span className="hyg-mono text-[11px] text-[var(--hyg-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </HygKnitCard>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <HygKnitCard active stitched>
              <div className="space-y-3.5">
                <HygCandleHearth
                  candleCount={candles}
                  flameMotion={flameMotion}
                  onChangeCandles={setCandles}
                  locale={locale}
                />
                <HygStonewareGauge
                  tempC={steepC}
                  brewLabel={isZh ? "豆蔻肉桂红茶 · 粗陶杯" : "CARDAMOM TEA · STONEWARE"}
                  steamMotion={flameMotion}
                  locale={locale}
                />
              </div>
            </HygKnitCard>
          </div>
        </div>
      </div>
    </div>
  );
}
