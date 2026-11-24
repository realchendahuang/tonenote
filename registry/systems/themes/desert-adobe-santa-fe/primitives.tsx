import {
  AlertCircle,
  BookOpen,
  Check,
  Compass,
  Gem,
  Hammer,
  Home,
  Layers,
  Mountain,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";

export type AdbLocale = "zh" | "en";
export type AdbInlayTone = "sienna" | "turquoise";
export type AdbIconSize = "xs" | "sm" | "md" | "lg";
export type AdbBadgeTone = "inlay" | "sienna" | "turquoise" | "ochre" | "sage" | "chili" | "muted";

export function adbInlayClass(tone: AdbInlayTone): string {
  return `adb-inlay-${tone}`;
}

const ICON_SCALE: Record<AdbIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.6 },
  sm: { size: 16, strokeWidth: 1.55 },
  md: { size: 18, strokeWidth: 1.5 },
  lg: { size: 22, strokeWidth: 1.45 },
};

/**
 * Clean-room MESA & VIGA stepped Pueblo parapet & turquoise sun emblem.
 */
export function AdbPuebloMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="MESA & VIGA Pueblo Mark"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="var(--adb-adobe-plaster)"
        stroke="var(--adb-inlay)"
        strokeWidth="1.5"
      />
      <path d="M7 28 V19 H13 V14 H23 V19 H29 V28 Z" fill="var(--adb-inlay-fill)" />
      <rect x="15.5" y="21" width="5" height="7" rx="2.5" fill="var(--adb-on-inlay)" />
      <circle cx="25.5" cy="10" r="3" fill="var(--adb-turquoise-fill)" />
    </svg>
  );
}

/**
 * Interactive high-desert solar elevation & stepped Pueblo adobe shadow SVG (15°–75°).
 */
export function AdbMesaHorizon({
  sunAngle,
  lightLabel,
  onChangeAngle,
  locale = "zh",
}: {
  sunAngle: number;
  lightLabel: string;
  onChangeAngle?: (next: number) => void;
  locale?: AdbLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(15, Math.min(75, sunAngle));
  const norm = (clamped - 15) / 60;
  const sunX = 36 + norm * 136;
  const sunY = 58 - Math.sin(norm * Math.PI) * 34;
  const shadowLen = Math.round(44 - norm * 28);

  return (
    <div className="adb-niche space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="adb-mono text-[11px] font-bold tracking-[0.1em] text-[var(--adb-ink-muted)] uppercase">
          {isZh ? "圣菲高地日照投影 · MESA SUN" : "SANTA FE SOLAR HORIZON"}
        </span>
        <span className="adb-mono text-[11px] font-bold text-[var(--adb-inlay-text)]">
          ALT {clamped}° · {lightLabel}
        </span>
      </div>

      <div className="flex justify-center py-1">
        <svg
          viewBox="0 0 212 132"
          fill="none"
          className="h-[124px] w-[204px]"
          role="img"
          aria-label={
            isZh ? `圣菲土坯日照角 ${clamped} 度` : `Santa Fe sun altitude ${clamped} degrees`
          }
        >
          {/* Desert Sky Arc */}
          <path
            d="M28 66 A82 52 0 0 1 184 66"
            stroke="var(--adb-border-strong)"
            strokeWidth="1.1"
            strokeDasharray="3 4"
          />
          {/* High-Desert Sun Disc */}
          <circle
            cx={sunX}
            cy={sunY}
            r="15"
            fill="var(--adb-sienna-fill)"
            fillOpacity="0.18"
            className="adb-transition"
          />
          <circle
            cx={sunX}
            cy={sunY}
            r="8.5"
            fill="var(--adb-sienna-fill)"
            className="adb-transition"
          />

          {/* Distant Mesa Ridge */}
          <path
            d="M8 106 L34 86 H68 L84 96 H124 L144 82 H184 L204 106 Z"
            fill="var(--adb-bg-surface)"
            stroke="var(--adb-border)"
            strokeWidth="1"
          />

          {/* Cast Dynamic Shadow on Adobe Courtyard */}
          <polygon
            points={`54,106 ${54 + shadowLen},120 ${158 + shadowLen},120 158,106`}
            fill="var(--adb-ink)"
            fillOpacity="0.14"
            className="adb-transition"
          />

          {/* Stepped Pueblo Revival Adobe Building */}
          <path
            d="M54 106 V70 H88 V58 H134 V74 H158 V106 Z"
            fill="var(--adb-adobe-plaster)"
            stroke="var(--adb-border-strong)"
            strokeWidth="1.5"
          />
          {/* Protruding Carved Piñon Viga Beams */}
          <circle cx="98" cy="66" r="2.6" fill="var(--adb-viga-timber)" />
          <circle cx="111" cy="66" r="2.6" fill="var(--adb-viga-timber)" />
          <circle cx="124" cy="66" r="2.6" fill="var(--adb-viga-timber)" />
          <circle cx="66" cy="78" r="2.4" fill="var(--adb-viga-timber)" />
          <circle cx="78" cy="78" r="2.4" fill="var(--adb-viga-timber)" />

          {/* Turquoise Framed Courtyard Doorway */}
          <rect x="103" y="84" width="16" height="22" rx="7" fill="var(--adb-turquoise-fill)" />
          <rect x="106.5" y="88" width="9" height="18" rx="4.5" fill="var(--adb-bg-deep)" />

          {/* Earthen Baseline */}
          <line
            x1="12"
            y1="106"
            x2="200"
            y2="106"
            stroke="var(--adb-viga-timber)"
            strokeWidth="2.2"
          />
        </svg>
      </div>

      {onChangeAngle ? (
        <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--adb-border-faint)] pt-2.5">
          <span className="text-[12px] font-medium text-[var(--adb-ink-sub)]">
            {isZh ? "快速切换沙漠日光角" : "Preset solar altitude"}
          </span>
          <div className="flex flex-wrap items-center gap-1.5">
            {[20, 42, 68].map((deg) => (
              <AdbButton
                key={deg}
                size="sm"
                variant="outline"
                selected={Math.abs(clamped - deg) <= 4}
                onClick={() => onChangeAngle(deg)}
              >
                {deg}°
              </AdbButton>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Clean-room stamped sterling-silver turquoise cabochon inlay swatch.
 */
export function AdbTurquoiseInlay({
  stoneName,
  mineOrigin,
  shimmer = true,
  locale = "zh",
}: {
  stoneName: string;
  mineOrigin: string;
  shimmer?: boolean;
  locale?: AdbLocale;
}) {
  const isZh = locale === "zh";

  return (
    <div className="adb-bench flex items-center gap-3.5 p-3.5">
      <svg viewBox="0 0 60 60" fill="none" className="h-13 w-13 shrink-0" aria-hidden="true">
        {/* Oxidized Sterling Silver Stamped Backing */}
        <circle
          cx="30"
          cy="30"
          r="26"
          fill="var(--adb-bg-card)"
          stroke="var(--adb-silver-bezel)"
          strokeWidth="2.4"
          strokeDasharray="4 2"
        />
        <circle cx="30" cy="30" r="20" fill="var(--adb-silver-bezel)" fillOpacity="0.22" />
        {/* Veined Kingman Turquoise Cabochon */}
        <ellipse
          cx="30"
          cy="30"
          rx="14"
          ry="17"
          fill="var(--adb-turquoise-fill)"
          stroke="var(--adb-silver-bezel)"
          strokeWidth="2"
        />
        <path
          d="M21 25 C26 22, 33 28, 39 23"
          stroke="var(--adb-on-turquoise)"
          strokeOpacity="0.55"
          strokeWidth="1.2"
          strokeLinecap="round"
        />
        <path
          d="M22 36 C28 33, 33 38, 38 34"
          stroke="var(--adb-ink)"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeLinecap="round"
        />
        {/* Sterling Sheen Highlight */}
        <circle
          cx="25"
          cy="21"
          r="2.4"
          fill="var(--adb-on-turquoise)"
          className={shimmer ? "adb-silver-sheen" : ""}
        />
      </svg>

      <div className="min-w-0 flex-1 space-y-1">
        <div className="flex flex-wrap items-center justify-between gap-1.5">
          <span className="adb-display truncate text-[14px] font-bold text-[var(--adb-ink)]">
            {stoneName}
          </span>
          <AdbBadge tone="turquoise">925 STERLING</AdbBadge>
        </div>
        <div className="adb-mono text-[11px] text-[var(--adb-turquoise-text)]">{mineOrigin}</div>
        <div className="text-[11.5px] text-[var(--adb-ink-muted)]">
          {isZh ? "手工凿纹包边 · 天然铁线矿脉" : "Hand-stamped bezel · Natural matrix veins"}
        </div>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.55px Southwestern silver-stamp stroke.
 */
export function AdbIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: AdbIconSize;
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
 * Hand-troweled adobe plaster card with optional carved cedar viga beam header rule.
 */
export function AdbPlasterCard({
  children,
  active = false,
  vigaTrim = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  vigaTrim?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "adb-plaster-active" : "adb-plaster"} ${
        vigaTrim ? "adb-viga-rule" : ""
      } min-w-0 overflow-hidden ${className}`}
    >
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Live Southwestern inlay switcher (Canyon Sienna / Turquoise Silver).
 */
export function AdbInlaySwitcher({
  tone,
  onChange,
  locale = "zh",
}: {
  tone: AdbInlayTone;
  onChange: (next: AdbInlayTone) => void;
  locale?: AdbLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: AdbInlayTone; label: string; code: string }> = [
    { id: "sienna", label: isZh ? "峡谷赭红" : "Canyon Sienna", code: "CLAY" },
    { id: "turquoise", label: isZh ? "绿松石银镶" : "Turquoise", code: "925" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "圣菲主色调切换" : "Santa Fe accent switcher"}
      className="adb-bench inline-flex flex-wrap items-center gap-1 p-1"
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
                      opt.id === "sienna" ? "var(--adb-sienna-fill)" : "var(--adb-turquoise-fill)",
                    color: opt.id === "sienna" ? "var(--adb-on-sienna)" : "var(--adb-on-turquoise)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--adb-ink-sub)",
                  }
            }
            className="adb-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: active
                  ? opt.id === "sienna"
                    ? "var(--adb-on-sienna)"
                    : "var(--adb-on-turquoise)"
                  : opt.id === "sienna"
                    ? "var(--adb-sienna)"
                    : "var(--adb-turquoise)",
              }}
            />
            <span>{opt.label}</span>
            <span className="adb-mono text-[10.5px]">{opt.code}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface AdbButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "turquoise" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * Grounded 7-state adobe workshop button.
 */
export function AdbButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: AdbButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--adb-inlay-fill)] bg-[var(--adb-inlay-fill)] text-[var(--adb-on-inlay)] hover:border-[var(--adb-inlay-hover)] hover:bg-[var(--adb-inlay-hover)]";
  } else if (variant === "turquoise") {
    variantClass =
      "border-[var(--adb-turquoise-fill)] bg-[var(--adb-turquoise-fill)] text-[var(--adb-on-turquoise)] hover:border-[var(--adb-turquoise-hover)] hover:bg-[var(--adb-turquoise-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--adb-inlay)] bg-[var(--adb-inlay-soft)] text-[var(--adb-inlay-text)] hover:bg-[var(--adb-bg-surface)]"
      : "border-[var(--adb-border-strong)] bg-[var(--adb-bg-card)] text-[var(--adb-ink)] hover:border-[var(--adb-inlay)] hover:bg-[var(--adb-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--adb-inlay-soft)] text-[var(--adb-inlay-text)] hover:bg-[var(--adb-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--adb-ink-sub)] hover:bg-[var(--adb-bg-surface)] hover:text-[var(--adb-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`adb-transition inline-flex items-center justify-center gap-2 rounded-[var(--adb-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)] active:translate-y-[0.5px] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <AdbIcon icon={Sun} size="xs" className="adb-silver-sheen" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified stamped-silver & mineral pigment badge.
 */
export function AdbBadge({
  children,
  tone = "inlay",
  className = "",
}: {
  children: React.ReactNode;
  tone?: AdbBadgeTone;
  className?: string;
}) {
  const palette: Record<AdbBadgeTone, { bg: string; fg: string; border: string }> = {
    inlay: { bg: "var(--adb-inlay-soft)", fg: "var(--adb-inlay-text)", border: "var(--adb-inlay)" },
    sienna: {
      bg: "var(--adb-sienna-soft)",
      fg: "var(--adb-sienna-text)",
      border: "var(--adb-sienna)",
    },
    turquoise: {
      bg: "var(--adb-turquoise-soft)",
      fg: "var(--adb-turquoise-text)",
      border: "var(--adb-turquoise)",
    },
    ochre: { bg: "var(--adb-ochre-soft)", fg: "var(--adb-ochre-text)", border: "var(--adb-ochre)" },
    sage: { bg: "var(--adb-sage-soft)", fg: "var(--adb-sage-text)", border: "var(--adb-sage)" },
    chili: { bg: "var(--adb-chili-soft)", fg: "var(--adb-chili-text)", border: "var(--adb-chili)" },
    muted: { bg: "var(--adb-bg-surface)", fg: "var(--adb-ink-sub)", border: "var(--adb-border)" },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`adb-mono inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] leading-tight font-bold ${className}`}
    >
      {children}
    </span>
  );
}

export interface AdbInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed kiva niche input with accessible chili-red alert state.
 */
export function AdbInput({ id, label, helper, error, className = "", ...rest }: AdbInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--adb-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--adb-bg-deep)",
          color: "var(--adb-ink)",
          borderColor: error ? "var(--adb-chili)" : "var(--adb-border-strong)",
        }}
        className={`adb-transition w-full rounded-[var(--adb-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--adb-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--adb-chili-text)]"
        >
          <AdbIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--adb-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile carved-timber switch toggle.
 */
export function AdbToggle({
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
        <div className="text-[13px] font-semibold text-[var(--adb-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--adb-ink-muted)]">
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
          backgroundColor: checked ? "var(--adb-inlay-fill)" : "var(--adb-bg-surface)",
          borderColor: checked ? "var(--adb-inlay-fill)" : "var(--adb-border-strong)",
        }}
        className={`adb-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--adb-on-inlay)" : "var(--adb-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="adb-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive timber-bench tab bar.
 */
export function AdbTabs<T extends string>({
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
      className="adb-bench flex flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--adb-inlay-fill)",
                    color: "var(--adb-on-inlay)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--adb-ink-sub)",
                  }
            }
            className="adb-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--adb-inlay)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="adb-mono text-[11px]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Desert Adobe Santa Fe Primitives Lab showcase.
 */
export default function DesertAdobeSantaFePrimitives({ locale = "zh" }: { locale?: AdbLocale }) {
  const isZh = locale === "zh";
  const [inlay, setInlay] = React.useState<AdbInlayTone>("sienna");
  const [sunAngle, setSunAngle] = React.useState(44);
  const [shimmer, setShimmer] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [curing, setCuring] = React.useState(false);
  const [passInput, setPassInput] = React.useState("ADB72-SANTAFE");

  const passInvalid = !passInput.trim().startsWith("ADB72-");

  const swatches = [
    { token: "--adb-bg", label: isZh ? "日晒土坯 / 峡谷夜底" : "Adobe Clay / Canyon Dusk" },
    { token: "--adb-bg-card", label: isZh ? "手抹泥灰 / 夜窑墙面" : "Plaster Wall / Kiln Card" },
    { token: "--adb-bg-surface", label: isZh ? "凿木长凳层" : "Carved Viga Bench" },
    { token: "--adb-sienna-fill", label: isZh ? "峡谷赭红土色" : "Canyon Sienna Earth" },
    { token: "--adb-turquoise-fill", label: isZh ? "绿松石银镶蓝" : "Turquoise Silver Inlay" },
    { token: "--adb-ochre-fill", label: isZh ? "高原沙漠金赭" : "High-Desert Ochre" },
  ];

  const iconDeck = [
    { icon: Sun, name: "Sun" },
    { icon: Mountain, name: "Mountain" },
    { icon: Gem, name: "Gem" },
    { icon: Hammer, name: "Hammer" },
    { icon: Home, name: "Home" },
    { icon: Layers, name: "Layers" },
    { icon: Compass, name: "Compass" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: BookOpen, name: "BookOpen" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
    { icon: AlertCircle, name: "AlertCircle" },
  ];

  return (
    <div className={`adb-root ${adbInlayClass(inlay)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <AdbPlasterCard active vigaTrim>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <AdbPuebloMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="adb-mono text-[11px] font-bold tracking-[0.12em] text-[var(--adb-inlay-text)] uppercase">
                  MESA &amp; VIGA · TN-THEME-081 · --ADB-*
                </div>
                <h1 className="adb-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--adb-ink)] sm:text-[26px]">
                  {isZh ? "圣菲沙漠土坯原语实验室" : "Desert Adobe Primitives Lab"}
                </h1>
              </div>
            </div>
            <AdbInlaySwitcher tone={inlay} onChange={setInlay} locale={locale} />
          </div>
        </AdbPlasterCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <AdbTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "tokens",
                  label: isZh ? "土坯与矿石色阶" : "Adobe & Mineral Tokens",
                  count: 6,
                },
                { value: "controls", label: isZh ? "七态厚土控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.55px 银凿图标" : "1.55px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <AdbPlasterCard vigaTrim>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                    {isZh ? "日晒土坯 / 峡谷暮夜双极色阶" : "Sun-Baked Adobe & Canyon Dusk Ladder"}
                  </h2>
                  <AdbBadge tone="sage">WCAG 2.1 AA</AdbBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {swatches.map((sw) => (
                    <div key={sw.token} className="adb-bench flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[6px] border border-[var(--adb-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="adb-mono truncate text-[12px] font-bold text-[var(--adb-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--adb-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <AdbBadge tone="inlay">{isZh ? "当前镶嵌色" : "Active Inlay"}</AdbBadge>
                  <AdbBadge tone="sienna">Canyon Sienna</AdbBadge>
                  <AdbBadge tone="turquoise">{isZh ? "绿松石 925" : "Turquoise 925"}</AdbBadge>
                  <AdbBadge tone="ochre">{isZh ? "沙漠金赭" : "Mesa Ochre"}</AdbBadge>
                  <AdbBadge tone="chili">{isZh ? "辣椒红校验" : "Chili Alert"}</AdbBadge>
                </div>
              </AdbPlasterCard>
            ) : null}

            {activeTab === "controls" ? (
              <AdbPlasterCard vigaTrim>
                <h2 className="adb-display mb-3 text-[17px] font-bold text-[var(--adb-ink)]">
                  {isZh ? "七态西南工坊控件与驻地校验" : "7-State Atelier Controls & Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <AdbButton
                    variant="primary"
                    onClick={() => setSunAngle((a) => (a >= 70 ? 20 : a + 12))}
                  >
                    <AdbIcon icon={Sun} size="sm" />
                    <span>{isZh ? "推进高原日照角" : "Advance Sun Arc"}</span>
                  </AdbButton>
                  <AdbButton variant="turquoise">
                    <AdbIcon icon={Gem} size="sm" />
                    <span>{isZh ? "检视银镶松石" : "Inspect Cabochon"}</span>
                  </AdbButton>
                  <AdbButton variant="outline" selected>
                    {isZh ? "30% 黏土配比" : "30% Clay Mix"}
                  </AdbButton>
                  <AdbButton
                    variant="primary"
                    loading={curing}
                    onClick={() => setCuring((v) => !v)}
                  >
                    {curing
                      ? isZh
                        ? "土坯日晒定型中"
                        : "Sun-Curing Brick"
                      : isZh
                        ? "测试定型态"
                        : "Toggle Cure"}
                  </AdbButton>
                  <AdbButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </AdbButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <AdbInput
                    id="adb-lab-pass"
                    label={isZh ? "驻地工坊证（ADB72-*）" : "Residency Pass (ADB72-*)"}
                    value={passInput}
                    onChange={(e) => setPassInput(e.target.value)}
                    helper={isZh ? "校验圣菲土坯庭院工坊通行号" : "Validates Santa Fe studio pass"}
                    error={
                      passInvalid
                        ? isZh
                          ? "工坊证须以 ADB72- 开头。"
                          : "Pass code must start with ADB72-."
                        : undefined
                    }
                  />
                  <div className="adb-bench space-y-1 p-3">
                    <AdbToggle
                      checked={shimmer}
                      onChange={setShimmer}
                      label={isZh ? "绿松石银镶微辉" : "Sterling Inlay Sheen"}
                      description={
                        isZh ? "遵循 reduced-motion 约束" : "Honors prefers-reduced-motion"
                      }
                    />
                    <div className="pt-1.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <label
                          htmlFor="adb-prim-sun"
                          className="font-semibold text-[var(--adb-ink)]"
                        >
                          {isZh ? "高原太阳高度角" : "Desert Solar Elevation"}
                        </label>
                        <span className="adb-mono font-bold text-[var(--adb-inlay-text)]">
                          {sunAngle}°
                        </span>
                      </div>
                      <input
                        id="adb-prim-sun"
                        type="range"
                        min={15}
                        max={75}
                        step={1}
                        value={sunAngle}
                        onChange={(e) => setSunAngle(Number(e.target.value))}
                        style={{ accentColor: "var(--adb-inlay-fill)" }}
                        className="mt-1 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </AdbPlasterCard>
            ) : null}

            {activeTab === "icons" ? (
              <AdbPlasterCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="adb-display text-[17px] font-bold text-[var(--adb-ink)]">
                    {isZh ? "1.55px 西南银凿与木构图标" : "1.55px Silver-Stamp & Timber Icons"}
                  </h2>
                  <span className="adb-mono text-[11px] text-[var(--adb-ink-muted)]">
                    lucide-react · 1.55px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="adb-bench flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <AdbIcon
                        icon={item.icon}
                        size="md"
                        className="text-[var(--adb-inlay-text)]"
                      />
                      <span className="adb-mono text-[11px] text-[var(--adb-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </AdbPlasterCard>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <AdbPlasterCard active vigaTrim>
              <div className="space-y-3.5">
                <AdbMesaHorizon
                  sunAngle={sunAngle}
                  lightLabel={isZh ? "高地晴昼" : "HIGH DESERT"}
                  onChangeAngle={setSunAngle}
                  locale={locale}
                />
                <AdbTurquoiseInlay
                  stoneName={isZh ? "金曼天然铁线绿松石" : "Kingman Matrix Turquoise"}
                  mineOrigin="CERRILLOS · SANTA FE, NM"
                  shimmer={shimmer}
                  locale={locale}
                />
              </div>
            </AdbPlasterCard>
          </div>
        </div>
      </div>
    </div>
  );
}
