import {
  AlertCircle,
  BookOpen,
  Check,
  Compass,
  Droplets,
  Flame,
  Flower2,
  Leaf,
  Mountain,
  Sliders,
  Sparkles,
  Wind,
} from "lucide-react";
import * as React from "react";

export type MtcLocale = "zh" | "en";
export type MtcTeaTone = "matcha" | "hojicha";
export type MtcPrepStyle = "usucha" | "koicha";
export type MtcIconSize = "xs" | "sm" | "md" | "lg";
export type MtcBadgeTone = "tea" | "matcha" | "hojicha" | "celadon" | "hanko" | "muted";

export function mtcTeaClass(tone: MtcTeaTone): string {
  return `mtc-tea-${tone}`;
}

const ICON_SCALE: Record<MtcIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.5 },
  sm: { size: 16, strokeWidth: 1.45 },
  md: { size: 18, strokeWidth: 1.4 },
  lg: { size: 22, strokeWidth: 1.35 },
};

/**
 * Clean-room CHASHITSU UJISUI raku bowl & Uji stone-mill emblem.
 */
export function MtcTeaSealMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="CHASHITSU UJISUI Seal Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="15.5"
        fill="var(--mtc-raku-bowl)"
        stroke="var(--mtc-tea)"
        strokeWidth="1.5"
      />
      <circle cx="18" cy="18" r="10.5" fill="var(--mtc-tea-fill)" />
      <path
        d="M11.5 18 A6.5 6.5 0 0 1 24.5 18"
        stroke="var(--mtc-on-tea)"
        strokeWidth="1.2"
        strokeLinecap="round"
      />
      <circle cx="15" cy="15" r="1.4" fill="var(--mtc-on-tea)" />
      <circle cx="21" cy="20.5" r="1.1" fill="var(--mtc-on-tea)" />
    </svg>
  );
}

/**
 * Vertical tokonoma hanging-scroll spine band.
 */
export function MtcTokonomaScroll({
  phrase,
  code,
  tone = "matcha",
  className = "",
}: {
  phrase: string;
  code: string;
  tone?: MtcTeaTone;
  className?: string;
}) {
  const bgVar = tone === "matcha" ? "var(--mtc-matcha-fill)" : "var(--mtc-hojicha-fill)";
  const fgVar = tone === "matcha" ? "var(--mtc-on-matcha)" : "var(--mtc-on-hojicha)";

  return (
    <div
      style={{ backgroundColor: bgVar, color: fgVar }}
      className={`mtc-tokonoma-scroll flex shrink-0 items-center justify-between gap-3 px-2 py-3 text-[11px] font-semibold select-none ${className}`}
    >
      <span className="mtc-display">{phrase}</span>
      <span className="mtc-mono text-[10px]">{code}</span>
    </div>
  );
}

/**
 * Interactive top-down Black-Raku Chawan matcha bowl SVG with Usucha/Koicha whisk toggle.
 */
export function MtcChawanBowl({
  prepStyle,
  whisking,
  cultivarTitle,
  harvestCode,
  onToggleWhisk,
  onChangePrep,
  locale = "zh",
}: {
  prepStyle: MtcPrepStyle;
  whisking: boolean;
  cultivarTitle: string;
  harvestCode: string;
  onToggleWhisk: () => void;
  onChangePrep: (next: MtcPrepStyle) => void;
  locale?: MtcLocale;
}) {
  const isZh = locale === "zh";
  const isKoicha = prepStyle === "koicha";

  return (
    <div className="mtc-hearth space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="mtc-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--mtc-ink-muted)] uppercase">
          {isZh ? "黑乐茶碗 · RAKU CHAWAN" : "BLACK-RAKU CHAWAN"}
        </span>
        <div className="flex items-center gap-1.5">
          <MtcButton
            size="sm"
            variant="outline"
            selected={prepStyle === "usucha"}
            onClick={() => onChangePrep("usucha")}
          >
            {isZh ? "薄茶 Usucha" : "Usucha"}
          </MtcButton>
          <MtcButton
            size="sm"
            variant="outline"
            selected={prepStyle === "koicha"}
            onClick={() => onChangePrep("koicha")}
          >
            {isZh ? "浓茶 Koicha" : "Koicha"}
          </MtcButton>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <svg
          viewBox="0 0 184 156"
          fill="none"
          className="h-[146px] w-[172px]"
          role="img"
          aria-label={cultivarTitle}
        >
          {/* Tatami Mat Square Under Bowl */}
          <rect
            x="16"
            y="12"
            width="152"
            height="132"
            rx="6"
            fill="var(--mtc-bg-surface)"
            stroke="var(--mtc-border-strong)"
            strokeWidth="1.2"
          />
          <line
            x1="16"
            y1="141"
            x2="168"
            y2="141"
            stroke="var(--mtc-tatami-edge)"
            strokeWidth="3"
          />

          {/* Hand-Pinched Black Raku Ceramic Rim */}
          <circle
            cx="92"
            cy="77"
            r="56"
            fill="var(--mtc-raku-bowl)"
            stroke="var(--mtc-border-strong)"
            strokeWidth="2"
          />
          <circle
            cx="92"
            cy="77"
            r="48"
            stroke="var(--mtc-tea)"
            strokeOpacity="0.45"
            strokeWidth="1"
          />

          {/* Stone-Milled Matcha Pool & Concentric Bamboo Chasen Swirl */}
          <g style={{ transformOrigin: "92px 77px" }} className={whisking ? "mtc-foam-swirl" : ""}>
            <circle
              cx="92"
              cy="77"
              r="42"
              fill={isKoicha ? "var(--mtc-matcha-fill)" : "var(--mtc-matcha-froth)"}
            />
            <circle
              cx="92"
              cy="77"
              r="31"
              stroke="var(--mtc-on-matcha)"
              strokeOpacity={isKoicha ? "0.22" : "0.42"}
              strokeWidth="1.2"
              strokeDasharray={isKoicha ? "10 8" : "4 5"}
            />
            <path
              d="M70 77 A22 22 0 0 1 114 77"
              stroke="var(--mtc-on-matcha)"
              strokeOpacity="0.55"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M78 82 A15 15 0 0 0 106 72"
              stroke="var(--mtc-on-matcha)"
              strokeOpacity="0.4"
              strokeWidth="1.1"
              strokeLinecap="round"
            />
            {!isKoicha ? (
              <>
                <circle cx="77" cy="64" r="2.2" fill="var(--mtc-on-matcha)" fillOpacity="0.6" />
                <circle cx="107" cy="87" r="1.8" fill="var(--mtc-on-matcha)" fillOpacity="0.55" />
                <circle cx="96" cy="58" r="1.5" fill="var(--mtc-on-matcha)" fillOpacity="0.5" />
              </>
            ) : null}
          </g>
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--mtc-border-faint)] pt-2.5">
        <div className="min-w-0">
          <div className="mtc-display truncate text-[13.5px] font-bold text-[var(--mtc-ink)]">
            {cultivarTitle}
          </div>
          <div className="mtc-mono text-[11px] text-[var(--mtc-ink-muted)]">
            {harvestCode} · {isKoicha ? "4.0g / 40mL" : "2.0g / 70mL"}
          </div>
        </div>
        <MtcButton size="sm" variant="primary" onClick={onToggleWhisk}>
          <MtcIcon icon={Wind} size="xs" />
          <span>
            {whisking ? (isZh ? "收筅静置" : "Rest Chasen") : isZh ? "点茶起沫" : "Whisk Foam"}
          </span>
        </MtcButton>
      </div>
    </div>
  );
}

/**
 * Iron-kettle water temperature & umami extraction gauge (68°C–90°C).
 */
export function MtcBrewGauge({
  waterTempC,
  tineCount,
  mistMotion = true,
  locale = "zh",
}: {
  waterTempC: number;
  tineCount: string;
  mistMotion?: boolean;
  locale?: MtcLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(68, Math.min(90, waterTempC));
  const pct = Math.round(((clamped - 68) / 22) * 100);
  const isScald = clamped >= 85;
  const statusLabel = isScald
    ? isZh
      ? "偏烫 · 易出苦涩"
      : "HIGH · ASTRINGENT"
    : clamped >= 75
      ? isZh
        ? "甘鲜适温 · UMAMI"
        : "IDEAL UMAMI"
      : isZh
        ? "温润低萃取"
        : "GENTLE MILD";

  return (
    <div className="mtc-tray space-y-2.5 p-3.5">
      <div className="flex items-center justify-between gap-2">
        <span className="mtc-mono text-[11px] font-semibold text-[var(--mtc-ink-sub)]">
          {isZh ? "铁釜汤温 · CHASEN" : "KETTLE TEMP · CHASEN"} · {tineCount}
        </span>
        <span
          className="mtc-mono text-[12px] font-bold"
          style={{ color: isScald ? "var(--mtc-hanko-text)" : "var(--mtc-matcha-text)" }}
        >
          {clamped}°C
        </span>
      </div>

      <div className="flex items-center gap-3">
        <svg viewBox="0 0 56 48" fill="none" className="h-11 w-12 shrink-0" aria-hidden="true">
          <g className={mistMotion ? "mtc-kettle-mist" : ""}>
            <path
              d="M22 14 C20 10, 24 8, 22 4"
              stroke="var(--mtc-tea)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
            <path
              d="M32 13 C30 9, 34 7, 32 3"
              stroke="var(--mtc-hojicha)"
              strokeWidth="1.4"
              strokeLinecap="round"
            />
          </g>
          {/* Cast-Iron Tetsu-bin Kettle Silhouette */}
          <path
            d="M14 26 C14 20, 20 17, 28 17 C36 17, 42 20, 42 26 C42 35, 36 41, 28 41 C20 41, 14 35, 14 26 Z"
            fill="var(--mtc-raku-bowl)"
            stroke="var(--mtc-border-strong)"
            strokeWidth="1.4"
          />
          <path
            d="M17 19 C17 10, 39 10, 39 19"
            stroke="var(--mtc-ink-muted)"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <circle cx="28" cy="17" r="2.2" fill="var(--mtc-tea-fill)" />
        </svg>

        <div className="min-w-0 flex-1 space-y-1.5">
          <div className="flex items-center justify-between text-[11.5px]">
            <span
              className="font-semibold"
              style={{ color: isScald ? "var(--mtc-hanko-text)" : "var(--mtc-ink)" }}
            >
              {statusLabel}
            </span>
            <span className="mtc-mono text-[10.5px] text-[var(--mtc-ink-muted)]">{pct}%</span>
          </div>
          <div className="h-2 w-full overflow-hidden rounded-full bg-[var(--mtc-bg-deep)]">
            <div
              className="mtc-transition h-full rounded-full"
              style={{
                width: `${pct}%`,
                backgroundColor: isScald ? "var(--mtc-hanko-fill)" : "var(--mtc-tea-fill)",
              }}
            />
          </div>
          <div className="mtc-mono flex justify-between text-[10px] text-[var(--mtc-ink-muted)]">
            <span>68°C</span>
            <span>78°C</span>
            <span>90°C</span>
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.45px bamboo-joinery stroke.
 */
export function MtcIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: MtcIconSize;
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
 * Asymmetric chashitsu alcove card supporting optional vertical hanging scroll & tatami hem.
 */
export function MtcAlcoveCard({
  children,
  active = false,
  tatamiEdge = false,
  scrollPhrase,
  scrollCode,
  scrollTone = "matcha",
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  tatamiEdge?: boolean;
  scrollPhrase?: string;
  scrollCode?: string;
  scrollTone?: MtcTeaTone;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "mtc-alcove-active" : "mtc-alcove"} ${
        tatamiEdge ? "mtc-tatami-edge" : ""
      } flex min-w-0 overflow-hidden ${className}`}
    >
      {scrollPhrase && scrollCode ? (
        <MtcTokonomaScroll phrase={scrollPhrase} code={scrollCode} tone={scrollTone} />
      ) : null}
      <div className="min-w-0 flex-1 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Live tea-room accent switcher (Uji Matcha / Roasted Hojicha).
 */
export function MtcTeaSwitcher({
  tone,
  onChange,
  locale = "zh",
}: {
  tone: MtcTeaTone;
  onChange: (next: MtcTeaTone) => void;
  locale?: MtcLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: MtcTeaTone; label: string; code: string }> = [
    { id: "matcha", label: isZh ? "宇治抹茶" : "Uji Matcha", code: "抹茶" },
    { id: "hojicha", label: isZh ? "炭焙焙茶" : "Hojicha", code: "焙茶" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "茶室主色切换" : "Tea-room accent switcher"}
      className="mtc-tray inline-flex flex-wrap items-center gap-1 p-1"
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
                      opt.id === "matcha" ? "var(--mtc-matcha-fill)" : "var(--mtc-hojicha-fill)",
                    color: opt.id === "matcha" ? "var(--mtc-on-matcha)" : "var(--mtc-on-hojicha)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--mtc-ink-sub)",
                  }
            }
            className="mtc-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: active
                  ? opt.id === "matcha"
                    ? "var(--mtc-on-matcha)"
                    : "var(--mtc-on-hojicha)"
                  : opt.id === "matcha"
                    ? "var(--mtc-matcha)"
                    : "var(--mtc-hojicha)",
              }}
            />
            <span>{opt.label}</span>
            <span className="mtc-mono text-[10.5px]">{opt.code}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface MtcButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "hojicha" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * Serene 7-state chanoyu button.
 */
export function MtcButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: MtcButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--mtc-tea-fill)] bg-[var(--mtc-tea-fill)] text-[var(--mtc-on-tea)] hover:border-[var(--mtc-tea-hover)] hover:bg-[var(--mtc-tea-hover)]";
  } else if (variant === "hojicha") {
    variantClass =
      "border-[var(--mtc-hojicha-fill)] bg-[var(--mtc-hojicha-fill)] text-[var(--mtc-on-hojicha)] hover:border-[var(--mtc-hojicha-hover)] hover:bg-[var(--mtc-hojicha-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--mtc-tea)] bg-[var(--mtc-tea-soft)] text-[var(--mtc-tea-text)] hover:bg-[var(--mtc-bg-surface)]"
      : "border-[var(--mtc-border-strong)] bg-[var(--mtc-bg-card)] text-[var(--mtc-ink)] hover:border-[var(--mtc-tea)] hover:bg-[var(--mtc-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--mtc-tea-soft)] text-[var(--mtc-tea-text)] hover:bg-[var(--mtc-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--mtc-ink-sub)] hover:bg-[var(--mtc-bg-surface)] hover:text-[var(--mtc-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`mtc-transition inline-flex items-center justify-center gap-2 rounded-[var(--mtc-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)] active:translate-y-[0.5px] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <MtcIcon icon={Wind} size="xs" className="mtc-kettle-mist" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified paulownia tea-tin badge.
 */
export function MtcBadge({
  children,
  tone = "tea",
  className = "",
}: {
  children: React.ReactNode;
  tone?: MtcBadgeTone;
  className?: string;
}) {
  const palette: Record<MtcBadgeTone, { bg: string; fg: string; border: string }> = {
    tea: { bg: "var(--mtc-tea-soft)", fg: "var(--mtc-tea-text)", border: "var(--mtc-tea)" },
    matcha: {
      bg: "var(--mtc-matcha-soft)",
      fg: "var(--mtc-matcha-text)",
      border: "var(--mtc-matcha)",
    },
    hojicha: {
      bg: "var(--mtc-hojicha-soft)",
      fg: "var(--mtc-hojicha-text)",
      border: "var(--mtc-hojicha)",
    },
    celadon: {
      bg: "var(--mtc-celadon-soft)",
      fg: "var(--mtc-celadon-text)",
      border: "var(--mtc-celadon)",
    },
    hanko: {
      bg: "var(--mtc-hanko-soft)",
      fg: "var(--mtc-hanko-text)",
      border: "var(--mtc-hanko)",
    },
    muted: { bg: "var(--mtc-bg-surface)", fg: "var(--mtc-ink-sub)", border: "var(--mtc-border)" },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`mtc-mono inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface MtcInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed tatami/raku text input with accessible hanko alert state.
 */
export function MtcInput({ id, label, helper, error, className = "", ...rest }: MtcInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--mtc-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--mtc-bg-deep)",
          color: "var(--mtc-ink)",
          borderColor: error ? "var(--mtc-hanko)" : "var(--mtc-border-strong)",
        }}
        className={`mtc-transition w-full rounded-[var(--mtc-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--mtc-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--mtc-hanko-text)]"
        >
          <MtcIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--mtc-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Quiet shoji-frame switch toggle.
 */
export function MtcToggle({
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
        <div className="text-[13px] font-semibold text-[var(--mtc-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--mtc-ink-muted)]">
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
          backgroundColor: checked ? "var(--mtc-tea-fill)" : "var(--mtc-bg-surface)",
          borderColor: checked ? "var(--mtc-tea-fill)" : "var(--mtc-border-strong)",
        }}
        className={`mtc-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--mtc-on-tea)" : "var(--mtc-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="mtc-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive hinoki tea-tray tab rail.
 */
export function MtcTabs<T extends string>({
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
      className="mtc-tray flex flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--mtc-tea-fill)",
                    color: "var(--mtc-on-tea)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--mtc-ink-sub)",
                  }
            }
            className="mtc-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--mtc-tea)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="mtc-mono text-[11px]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Kyoto Matcha Tea Primitives Lab showcase.
 */
export default function KyotoMatchaTeaPrimitives({ locale = "zh" }: { locale?: MtcLocale }) {
  const isZh = locale === "zh";
  const [teaTone, setTeaTone] = React.useState<MtcTeaTone>("matcha");
  const [prepStyle, setPrepStyle] = React.useState<MtcPrepStyle>("usucha");
  const [whisking, setWhisking] = React.useState(true);
  const [waterTempC, setWaterTempC] = React.useState(78);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [milling, setMilling] = React.useState(false);
  const [inviteCode, setInviteCode] = React.useState("MTC08-UJISUI");

  const inviteInvalid = !inviteCode.trim().startsWith("MTC08-");

  const swatches = [
    { token: "--mtc-bg", label: isZh ? "榻榻米蔺草 / 黑乐窑底" : "Tatami Straw / Raku Kiln" },
    { token: "--mtc-bg-card", label: isZh ? "障子和纸 / 炭木壁龛" : "Shoji Washi / Charred Cedar" },
    { token: "--mtc-bg-surface", label: isZh ? "桧木茶盘层" : "Hinoki Tea Tray" },
    { token: "--mtc-matcha-fill", label: isZh ? "宇治石臼抹茶绿" : "Uji Stone-Milled Matcha" },
    { token: "--mtc-hojicha-fill", label: isZh ? "炭焙焙茶琥珀" : "Roasted Hojicha Amber" },
    { token: "--mtc-celadon-fill", label: isZh ? "青瓷茶罐釉青" : "Celadon Tea Caddy" },
  ];

  const iconDeck = [
    { icon: Leaf, name: "Leaf" },
    { icon: Wind, name: "Wind" },
    { icon: Droplets, name: "Droplets" },
    { icon: Flame, name: "Flame" },
    { icon: Flower2, name: "Flower2" },
    { icon: Mountain, name: "Mountain" },
    { icon: Compass, name: "Compass" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: BookOpen, name: "BookOpen" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
    { icon: AlertCircle, name: "AlertCircle" },
  ];

  return (
    <div className={`mtc-root ${mtcTeaClass(teaTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <MtcAlcoveCard
          active
          tatamiEdge
          scrollPhrase={isZh ? "和敬清寂 · 原語" : "CHASHITSU · LAB"}
          scrollCode="MTC-08"
          scrollTone={teaTone === "matcha" ? "hojicha" : "matcha"}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <MtcTeaSealMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="mtc-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--mtc-tea-text)] uppercase">
                  CHASHITSU UJISUI · TN-BRAND-180 · --MTC-*
                </div>
                <h1 className="mtc-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--mtc-ink)] sm:text-[26px]">
                  {isZh ? "京都抹茶茶室原语实验室" : "Kyoto Matcha Primitives Lab"}
                </h1>
              </div>
            </div>
            <MtcTeaSwitcher tone={teaTone} onChange={setTeaTone} locale={locale} />
          </div>
        </MtcAlcoveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <MtcTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "tokens",
                  label: isZh ? "榻榻米与黑乐色阶" : "Tatami & Raku Tokens",
                  count: 6,
                },
                { value: "controls", label: isZh ? "七态茶道控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.45px 竹艺图标" : "1.45px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <MtcAlcoveCard tatamiEdge>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                    {isZh ? "蔺草榻榻米 / 黑乐窑双极色阶" : "Woven Tatami & Raku Kiln Ladder"}
                  </h2>
                  <MtcBadge tone="matcha">WCAG 2.1 AA</MtcBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {swatches.map((sw) => (
                    <div key={sw.token} className="mtc-tray flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[5px] border border-[var(--mtc-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="mtc-mono truncate text-[12px] font-semibold text-[var(--mtc-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--mtc-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <MtcBadge tone="tea">{isZh ? "当前茶韵色" : "Active Tea"}</MtcBadge>
                  <MtcBadge tone="matcha">Uji Tencha</MtcBadge>
                  <MtcBadge tone="hojicha">{isZh ? "炭焙焙茶" : "Hojicha Stem"}</MtcBadge>
                  <MtcBadge tone="celadon">{isZh ? "青瓷茶罐" : "Celadon Caddy"}</MtcBadge>
                  <MtcBadge tone="hanko">{isZh ? "朱印告警" : "Hanko Alert"}</MtcBadge>
                </div>
              </MtcAlcoveCard>
            ) : null}

            {activeTab === "controls" ? (
              <MtcAlcoveCard tatamiEdge>
                <h2 className="mtc-display mb-3 text-[17px] font-bold text-[var(--mtc-ink)]">
                  {isZh ? "七态茶室控件与席贴核验" : "7-State Chanoyu Controls & Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <MtcButton variant="primary" onClick={() => setWhisking((v) => !v)}>
                    <MtcIcon icon={Wind} size="sm" />
                    <span>
                      {whisking
                        ? isZh
                          ? "静置茶碗"
                          : "Rest Whisk"
                        : isZh
                          ? "拂动细沫"
                          : "Whisk Bowl"}
                    </span>
                  </MtcButton>
                  <MtcButton variant="hojicha">
                    <MtcIcon icon={Flame} size="sm" />
                    <span>{isZh ? "炭火温釜" : "Warm Kettle"}</span>
                  </MtcButton>
                  <MtcButton variant="outline" selected>
                    {isZh ? "一番茶已选" : "First Flush"}
                  </MtcButton>
                  <MtcButton
                    variant="primary"
                    loading={milling}
                    onClick={() => setMilling((v) => !v)}
                  >
                    {milling
                      ? isZh
                        ? "石臼细碾中"
                        : "Stone Milling"
                      : isZh
                        ? "测试碾茶态"
                        : "Toggle Mill"}
                  </MtcButton>
                  <MtcButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </MtcButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <MtcInput
                    id="mtc-lab-invite"
                    label={isZh ? "茶会席贴号（MTC08-*）" : "Chakai Invitation (MTC08-*)"}
                    value={inviteCode}
                    onChange={(e) => setInviteCode(e.target.value)}
                    helper={isZh ? "校验宇治四叠半茶席入场编号" : "Validates Uji chakai seat pass"}
                    error={
                      inviteInvalid
                        ? isZh
                          ? "席贴编号须以 MTC08- 开头。"
                          : "Invitation code must start with MTC08-."
                        : undefined
                    }
                  />
                  <div className="mtc-tray space-y-1 p-3">
                    <MtcToggle
                      checked={whisking}
                      onChange={setWhisking}
                      label={isZh ? "茶沫微旋动效" : "Microfoam Swirl Motion"}
                      description={
                        isZh ? "严格响应 reduced-motion" : "Honors prefers-reduced-motion"
                      }
                    />
                    <div className="pt-1.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <label
                          htmlFor="mtc-prim-temp"
                          className="font-semibold text-[var(--mtc-ink)]"
                        >
                          {isZh ? "铁釜汤温" : "Kettle Water Temp"}
                        </label>
                        <span className="mtc-mono font-semibold text-[var(--mtc-tea-text)]">
                          {waterTempC}°C
                        </span>
                      </div>
                      <input
                        id="mtc-prim-temp"
                        type="range"
                        min={68}
                        max={90}
                        step={1}
                        value={waterTempC}
                        onChange={(e) => setWaterTempC(Number(e.target.value))}
                        style={{ accentColor: "var(--mtc-tea-fill)" }}
                        className="mt-1 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </MtcAlcoveCard>
            ) : null}

            {activeTab === "icons" ? (
              <MtcAlcoveCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="mtc-display text-[17px] font-bold text-[var(--mtc-ink)]">
                    {isZh ? "1.45px 竹艺与茶室图标" : "1.45px Bamboo & Tea-Room Icons"}
                  </h2>
                  <span className="mtc-mono text-[11px] text-[var(--mtc-ink-muted)]">
                    lucide-react · 1.45px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="mtc-tray flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <MtcIcon icon={item.icon} size="md" className="text-[var(--mtc-tea-text)]" />
                      <span className="mtc-mono text-[11px] text-[var(--mtc-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </MtcAlcoveCard>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <MtcAlcoveCard active tatamiEdge>
              <div className="space-y-3.5">
                <MtcChawanBowl
                  prepStyle={prepStyle}
                  whisking={whisking}
                  cultivarTitle={isZh ? "宇治さみどり · 石臼初摘" : "Uji Samidori · First Flush"}
                  harvestCode="MTC-0801"
                  onToggleWhisk={() => setWhisking((v) => !v)}
                  onChangePrep={setPrepStyle}
                  locale={locale}
                />
                <MtcBrewGauge
                  waterTempC={waterTempC}
                  tineCount={prepStyle === "koicha" ? "80-TINE" : "100-TINE"}
                  mistMotion={whisking}
                  locale={locale}
                />
              </div>
            </MtcAlcoveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
