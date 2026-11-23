import {
  AlertCircle,
  BookOpen,
  Check,
  Coffee,
  Disc3,
  Flame,
  Gauge,
  Headphones,
  Music,
  Radio,
  Sliders,
  Volume2,
} from "lucide-react";
import * as React from "react";

export type KsaLocale = "zh" | "en";
export type KsaObiTone = "amber" | "indigo";
export type KsaRpm = 33 | 45;
export type KsaIconSize = "xs" | "sm" | "md" | "lg";
export type KsaBadgeTone = "obi" | "amber" | "indigo" | "moss" | "vermilion" | "muted";

export function ksaObiClass(tone: KsaObiTone): string {
  return `ksa-obi-${tone}`;
}

const ICON_SCALE: Record<KsaIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.6 },
  sm: { size: 16, strokeWidth: 1.55 },
  md: { size: 18, strokeWidth: 1.5 },
  lg: { size: 22, strokeWidth: 1.45 },
};

/**
 * Clean-room KISSA HIBIKI vinyl & vacuum-tube seal emblem.
 */
export function KsaVinylMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="KISSA HIBIKI Vinyl Mark"
    >
      <circle
        cx="18"
        cy="18"
        r="16"
        fill="var(--ksa-vinyl-disc)"
        stroke="var(--ksa-obi)"
        strokeWidth="1.4"
      />
      <circle cx="18" cy="18" r="11.5" stroke="var(--ksa-vinyl-groove)" strokeWidth="1" />
      <circle cx="18" cy="18" r="8.2" stroke="var(--ksa-vinyl-groove)" strokeWidth="0.9" />
      <circle cx="18" cy="18" r="5.5" fill="var(--ksa-obi-fill)" />
      <circle cx="18" cy="18" r="1.6" fill="var(--ksa-on-obi)" />
    </svg>
  );
}

/**
 * Vertical bilingual Japanese/Chinese/Latin vinyl Obi-strip accent band.
 */
export function KsaObiStrip({
  label,
  catalogCode,
  tone = "indigo",
  className = "",
}: {
  label: string;
  catalogCode: string;
  tone?: KsaObiTone;
  className?: string;
}) {
  const bgVar = tone === "indigo" ? "var(--ksa-indigo-fill)" : "var(--ksa-amber-fill)";
  const fgVar = tone === "indigo" ? "var(--ksa-on-indigo)" : "var(--ksa-on-amber)";

  return (
    <div
      style={{ backgroundColor: bgVar, color: fgVar }}
      className={`ksa-vertical-obi flex shrink-0 items-center justify-between gap-3 px-2 py-3 text-[11px] font-semibold select-none ${className}`}
    >
      <span className="ksa-display">{label}</span>
      <span className="ksa-mono text-[10px] opacity-90">{catalogCode}</span>
    </div>
  );
}

/**
 * Interactive 33⅓ / 45 RPM rotary turntable deck SVG with tonearm.
 */
export function KsaTurntableDeck({
  rpm,
  spinning,
  title,
  catalogCode,
  onToggleSpin,
  onChangeRpm,
  locale = "zh",
}: {
  rpm: KsaRpm;
  spinning: boolean;
  title: string;
  catalogCode: string;
  onToggleSpin: () => void;
  onChangeRpm: (next: KsaRpm) => void;
  locale?: KsaLocale;
}) {
  const isZh = locale === "zh";

  return (
    <div className="ksa-recess space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="ksa-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--ksa-ink-muted)] uppercase">
          {isZh ? "直驱黑胶唱盘 · DIRECT DRIVE" : "DIRECT-DRIVE TURNTABLE"}
        </span>
        <div className="flex items-center gap-1.5">
          <KsaButton
            size="sm"
            variant="outline"
            selected={rpm === 33}
            onClick={() => onChangeRpm(33)}
          >
            33⅓ RPM
          </KsaButton>
          <KsaButton
            size="sm"
            variant="outline"
            selected={rpm === 45}
            onClick={() => onChangeRpm(45)}
          >
            45 RPM
          </KsaButton>
        </div>
      </div>

      <div className="flex flex-col items-center justify-center py-1">
        <svg
          viewBox="0 0 210 180"
          fill="none"
          className="h-[168px] w-[196px]"
          role="img"
          aria-label={title}
        >
          {/* Turntable Aluminum Strobe Bevel */}
          <circle cx="92" cy="92" r="76" stroke="var(--ksa-border-strong)" strokeWidth="2.4" />
          <circle
            cx="92"
            cy="92"
            r="72"
            stroke="var(--ksa-obi)"
            strokeWidth="1.2"
            strokeDasharray="2 5"
            strokeOpacity="0.65"
          />

          {/* Spinning Vinyl Record Platter */}
          <g
            style={{ transformOrigin: "92px 92px" }}
            className={spinning ? (rpm === 33 ? "ksa-spin-33" : "ksa-spin-45") : ""}
          >
            <circle cx="92" cy="92" r="68" fill="var(--ksa-vinyl-disc)" />
            <circle cx="92" cy="92" r="59" stroke="var(--ksa-vinyl-groove)" strokeWidth="1" />
            <circle cx="92" cy="92" r="50" stroke="var(--ksa-vinyl-groove)" strokeWidth="0.9" />
            <circle cx="92" cy="92" r="41" stroke="var(--ksa-vinyl-groove)" strokeWidth="1" />
            <circle cx="92" cy="92" r="32" stroke="var(--ksa-vinyl-groove)" strokeWidth="0.9" />
            {/* Center Press Label */}
            <circle cx="92" cy="92" r="22" fill="var(--ksa-obi-fill)" />
            <path
              d="M77 92 A15 15 0 0 1 107 92"
              stroke="var(--ksa-on-obi)"
              strokeWidth="1"
              strokeOpacity="0.55"
            />
            <circle cx="92" cy="92" r="3.6" fill="var(--ksa-on-obi)" />
            {/* Strobe phase tick */}
            <line
              x1="92"
              y1="26"
              x2="92"
              y2="34"
              stroke="var(--ksa-amber)"
              strokeWidth="1.6"
              strokeLinecap="round"
            />
          </g>

          {/* S-Shaped Tonearm Pivot & Headshell */}
          <circle
            cx="176"
            cy="40"
            r="13"
            fill="var(--ksa-bg-surface)"
            stroke="var(--ksa-border-strong)"
            strokeWidth="1.5"
          />
          <circle cx="176" cy="40" r="4.5" fill="var(--ksa-obi)" />
          <path
            d={spinning ? "M176 40 C176 74, 162 92, 146 116" : "M176 40 C184 74, 184 98, 180 124"}
            stroke="var(--ksa-ink-sub)"
            strokeWidth="2.6"
            strokeLinecap="round"
            className="ksa-transition"
          />
          <rect
            x={spinning ? 138 : 173}
            y={spinning ? 112 : 120}
            width="12"
            height="18"
            rx="2"
            transform={spinning ? "rotate(26 144 121)" : "rotate(4 179 129)"}
            fill="var(--ksa-obi-fill)"
            className="ksa-transition"
          />
        </svg>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--ksa-border-faint)] pt-2.5">
        <div className="min-w-0">
          <div className="ksa-display truncate text-[13.5px] font-bold text-[var(--ksa-ink)]">
            {title}
          </div>
          <div className="ksa-mono text-[11px] text-[var(--ksa-ink-muted)]">
            {catalogCode} · {rpm === 33 ? "33.3 RPM" : "45.0 RPM"}
          </div>
        </div>
        <KsaButton size="sm" variant="primary" onClick={onToggleSpin}>
          <KsaIcon icon={Disc3} size="xs" />
          <span>
            {spinning ? (isZh ? "抬起唱臂" : "Lift Arm") : isZh ? "落针播放" : "Drop Needle"}
          </span>
        </KsaButton>
      </div>
    </div>
  );
}

/**
 * Illuminated twin-channel analog VU meter with damped needle movement.
 */
export function KsaVuMeter({
  levelDb,
  channelLabel,
  locale = "zh",
}: {
  levelDb: number;
  channelLabel: string;
  locale?: KsaLocale;
}) {
  const isZh = locale === "zh";
  const clamped = Math.max(-20, Math.min(3, levelDb));
  const normalized = (clamped + 20) / 23;
  const angleDeg = -46 + normalized * 92;
  const isPeak = clamped >= 0;

  return (
    <div
      style={{ backgroundColor: "var(--ksa-vu-dial)" }}
      className="rounded-[var(--ksa-radius-ctrl)] border border-[var(--ksa-border-strong)] p-3"
    >
      <div className="mb-1 flex items-center justify-between text-[10.5px]">
        <span className="ksa-mono font-semibold text-[var(--ksa-ink-sub)]">{channelLabel}</span>
        <span
          className="ksa-mono font-bold"
          style={{ color: isPeak ? "var(--ksa-vermilion-text)" : "var(--ksa-amber-text)" }}
        >
          {clamped > 0 ? `+${clamped.toFixed(1)}` : clamped.toFixed(1)} dB
        </span>
      </div>
      <svg viewBox="0 0 160 72" fill="none" className="h-[64px] w-full" aria-hidden="true">
        {/* Safe amber arc (-20 to 0 dB) */}
        <path
          d="M22 60 A64 64 0 0 1 114 22"
          stroke="var(--ksa-ink-muted)"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {/* Peak vermilion arc (0 to +3 dB) */}
        <path
          d="M114 22 A64 64 0 0 1 138 60"
          stroke="var(--ksa-vermilion)"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        {/* Scale numerals */}
        <text
          x="20"
          y="42"
          fill="var(--ksa-ink-muted)"
          style={{ fontFamily: "var(--ksa-font-mono)", fontSize: "8px" }}
        >
          -20
        </text>
        <text
          x="74"
          y="18"
          fill="var(--ksa-ink-sub)"
          style={{ fontFamily: "var(--ksa-font-mono)", fontSize: "8px" }}
        >
          -3
        </text>
        <text
          x="116"
          y="34"
          fill="var(--ksa-vermilion-text)"
          style={{ fontFamily: "var(--ksa-font-mono)", fontSize: "8px", fontWeight: 700 }}
        >
          +3
        </text>
        {/* Damped VU Needle */}
        <g
          style={{
            transform: `rotate(${angleDeg}deg)`,
            transformOrigin: "80px 66px",
            transition: "transform var(--ksa-dur-vu) var(--ksa-ease-analog)",
          }}
        >
          <line
            x1="80"
            y1="66"
            x2="80"
            y2="16"
            stroke="var(--ksa-ink)"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>
        <circle cx="80" cy="66" r="5" fill="var(--ksa-obi-fill)" />
      </svg>
      <div className="ksa-mono mt-0.5 flex items-center justify-between text-[9.5px] text-[var(--ksa-ink-muted)]">
        <span>{isZh ? "模拟表头 · VU" : "ANALOG VU"}</span>
        <span>{isPeak ? (isZh ? "峰值过载" : "PEAK") : isZh ? "暖胆稳态" : "WARM"}</span>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.55px hi-fi faceplate stroke.
 */
export function KsaIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: KsaIconSize;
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
 * Warm vinyl sleeve container card with optional left vertical Obi-strip.
 */
export function KsaSleeveCard({
  children,
  active = false,
  obiLabel,
  obiCode,
  obiTone = "indigo",
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  obiLabel?: string;
  obiCode?: string;
  obiTone?: KsaObiTone;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "ksa-sleeve-active" : "ksa-sleeve"} flex min-w-0 overflow-hidden ${className}`}
    >
      {obiLabel && obiCode ? (
        <KsaObiStrip label={obiLabel} catalogCode={obiCode} tone={obiTone} />
      ) : null}
      <div className="min-w-0 flex-1 p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Live Obi-strip & tube accent switcher (Vacuum-Tube Amber / Aizome Indigo).
 */
export function KsaObiSwitcher({
  tone,
  onChange,
  locale = "zh",
}: {
  tone: KsaObiTone;
  onChange: (next: KsaObiTone) => void;
  locale?: KsaLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: KsaObiTone; label: string; code: string }> = [
    { id: "amber", label: isZh ? "真空管琥珀" : "Tube Amber", code: "300B" },
    { id: "indigo", label: isZh ? "蓝染靛青帯" : "Aizome Obi", code: "藍染" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "聆听室主色调切换" : "Kissa accent switcher"}
      className="ksa-plinth inline-flex flex-wrap items-center gap-1 p-1"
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
                      opt.id === "amber" ? "var(--ksa-amber-fill)" : "var(--ksa-indigo-fill)",
                    color: opt.id === "amber" ? "var(--ksa-on-amber)" : "var(--ksa-on-indigo)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--ksa-ink-sub)",
                  }
            }
            className="ksa-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: active
                  ? opt.id === "amber"
                    ? "var(--ksa-on-amber)"
                    : "var(--ksa-on-indigo)"
                  : opt.id === "amber"
                    ? "var(--ksa-amber)"
                    : "var(--ksa-indigo)",
              }}
            />
            <span>{opt.label}</span>
            <span className="ksa-mono text-[10.5px] opacity-85">{opt.code}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface KsaButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "indigo" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * Tactile 7-state hi-fi faceplate button.
 */
export function KsaButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: KsaButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--ksa-obi-fill)] bg-[var(--ksa-obi-fill)] text-[var(--ksa-on-obi)] hover:border-[var(--ksa-obi-hover)] hover:bg-[var(--ksa-obi-hover)]";
  } else if (variant === "indigo") {
    variantClass =
      "border-[var(--ksa-indigo-fill)] bg-[var(--ksa-indigo-fill)] text-[var(--ksa-on-indigo)] hover:border-[var(--ksa-indigo-hover)] hover:bg-[var(--ksa-indigo-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--ksa-obi)] bg-[var(--ksa-obi-soft)] text-[var(--ksa-obi-text)] hover:bg-[var(--ksa-bg-surface)]"
      : "border-[var(--ksa-border-strong)] bg-[var(--ksa-bg-card)] text-[var(--ksa-ink)] hover:border-[var(--ksa-obi)] hover:bg-[var(--ksa-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--ksa-obi-soft)] text-[var(--ksa-obi-text)] hover:bg-[var(--ksa-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--ksa-ink-sub)] hover:bg-[var(--ksa-bg-surface)] hover:text-[var(--ksa-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`ksa-transition inline-flex items-center justify-center gap-2 rounded-[var(--ksa-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)] active:translate-y-[0.5px] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <KsaIcon icon={Disc3} size="xs" className="ksa-spin-45" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified Japanese vinyl pressing & sleeve badge.
 */
export function KsaBadge({
  children,
  tone = "obi",
  className = "",
}: {
  children: React.ReactNode;
  tone?: KsaBadgeTone;
  className?: string;
}) {
  const palette: Record<KsaBadgeTone, { bg: string; fg: string; border: string }> = {
    obi: { bg: "var(--ksa-obi-soft)", fg: "var(--ksa-obi-text)", border: "var(--ksa-obi)" },
    amber: { bg: "var(--ksa-amber-soft)", fg: "var(--ksa-amber-text)", border: "var(--ksa-amber)" },
    indigo: {
      bg: "var(--ksa-indigo-soft)",
      fg: "var(--ksa-indigo-text)",
      border: "var(--ksa-indigo)",
    },
    moss: { bg: "var(--ksa-moss-soft)", fg: "var(--ksa-moss-text)", border: "var(--ksa-moss)" },
    vermilion: {
      bg: "var(--ksa-vermilion-soft)",
      fg: "var(--ksa-vermilion-text)",
      border: "var(--ksa-vermilion)",
    },
    muted: { bg: "var(--ksa-bg-surface)", fg: "var(--ksa-ink-sub)", border: "var(--ksa-border)" },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`ksa-mono inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] font-semibold leading-tight ${className}`}
    >
      {children}
    </span>
  );
}

export interface KsaInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Liner-note rag-paper / walnut recessed input with accessible alert state.
 */
export function KsaInput({ id, label, helper, error, className = "", ...rest }: KsaInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--ksa-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--ksa-bg-deep)",
          color: "var(--ksa-ink)",
          borderColor: error ? "var(--ksa-vermilion)" : "var(--ksa-border-strong)",
        }}
        className={`ksa-transition w-full rounded-[var(--ksa-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--ksa-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ksa-vermilion-text)]"
        >
          <KsaIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--ksa-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile analog toggle lever switch.
 */
export function KsaToggle({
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
        <div className="text-[13px] font-semibold text-[var(--ksa-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--ksa-ink-muted)]">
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
          backgroundColor: checked ? "var(--ksa-obi-fill)" : "var(--ksa-bg-surface)",
          borderColor: checked ? "var(--ksa-obi-fill)" : "var(--ksa-border-strong)",
        }}
        className={`ksa-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--ksa-on-obi)" : "var(--ksa-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="ksa-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive record-divider tab bar.
 */
export function KsaTabs<T extends string>({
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
      className="ksa-plinth flex flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--ksa-obi-fill)",
                    color: "var(--ksa-on-obi)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--ksa-ink-sub)",
                  }
            }
            className="ksa-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ksa-obi)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="ksa-mono text-[11px] opacity-80">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Japanese Kissa Vinyl Primitives Lab showcase.
 */
export default function JapaneseKissaVinylPrimitives({ locale = "zh" }: { locale?: KsaLocale }) {
  const isZh = locale === "zh";
  const [obiTone, setObiTone] = React.useState<KsaObiTone>("amber");
  const [rpm, setRpm] = React.useState<KsaRpm>(33);
  const [spinning, setSpinning] = React.useState(true);
  const [vuDb, setVuDb] = React.useState(-3.5);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [warming, setWarming] = React.useState(false);
  const [passInput, setPassInput] = React.useState("KSA74-HIBIKI");

  const passInvalid = !passInput.trim().startsWith("KSA74-");

  const swatches = [
    { token: "--ksa-bg", label: isZh ? "烘焙胡桃木 / 棉纸基底" : "Walnut Room / Rag Paper" },
    { token: "--ksa-bg-card", label: isZh ? "唱片柜 / 封套卡面" : "Cabinet Card / Sleeve" },
    { token: "--ksa-bg-surface", label: isZh ? "唱机木座层" : "Turntable Plinth" },
    { token: "--ksa-amber-fill", label: isZh ? "真空管琥珀光" : "Vacuum-Tube Amber" },
    { token: "--ksa-indigo-fill", label: isZh ? "蓝染靛青侧标" : "Aizome Indigo Obi" },
    { token: "--ksa-moss-fill", label: isZh ? "抹茶频闪指示绿" : "Strobe Moss" },
  ];

  const iconDeck = [
    { icon: Disc3, name: "Disc3" },
    { icon: Volume2, name: "Volume2" },
    { icon: Flame, name: "Flame" },
    { icon: Headphones, name: "Headphones" },
    { icon: Coffee, name: "Coffee" },
    { icon: Music, name: "Music" },
    { icon: Gauge, name: "Gauge" },
    { icon: Radio, name: "Radio" },
    { icon: BookOpen, name: "BookOpen" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
    { icon: AlertCircle, name: "AlertCircle" },
  ];

  return (
    <div className={`ksa-root ${ksaObiClass(obiTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <KsaSleeveCard
          active
          obiLabel={isZh ? "喫茶響 · 原語標本" : "KISSA · SPECIMEN"}
          obiCode="KSA-74"
          obiTone={obiTone === "amber" ? "indigo" : "amber"}
        >
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <KsaVinylMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="ksa-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--ksa-obi-text)] uppercase">
                  KISSA HIBIKI · TN-BRAND-170 · --KSA-*
                </div>
                <h1 className="ksa-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--ksa-ink)] sm:text-[26px]">
                  {isZh ? "昭和爵士喫茶黑胶原语实验室" : "Japanese Kissa Vinyl Primitives Lab"}
                </h1>
              </div>
            </div>
            <KsaObiSwitcher tone={obiTone} onChange={setObiTone} locale={locale} />
          </div>
        </KsaSleeveCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <KsaTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "tokens",
                  label: isZh ? "双极木质与纸感色阶" : "Walnut & Paper Tokens",
                  count: 6,
                },
                { value: "controls", label: isZh ? "七态模拟控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.55px 铭牌图标" : "1.55px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <KsaSleeveCard>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                    {isZh ? "胡桃木暗房 / 米白棉纸浅色阶梯" : "Roasted-Walnut & Rag-Paper Ladder"}
                  </h2>
                  <KsaBadge tone="moss">WCAG 2.1 AA</KsaBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {swatches.map((sw) => (
                    <div key={sw.token} className="ksa-plinth flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[6px] border border-[var(--ksa-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="ksa-mono truncate text-[12px] font-semibold text-[var(--ksa-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--ksa-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <KsaBadge tone="obi">{isZh ? "主侧标色" : "Active Obi"}</KsaBadge>
                  <KsaBadge tone="amber">300B Amber</KsaBadge>
                  <KsaBadge tone="indigo">{isZh ? "藍染 Indigo" : "Aizome Indigo"}</KsaBadge>
                  <KsaBadge tone="moss">{isZh ? "转速锁定" : "Strobe Lock"}</KsaBadge>
                  <KsaBadge tone="vermilion">{isZh ? "峰值 +3 dB" : "Peak +3 dB"}</KsaBadge>
                </div>
              </KsaSleeveCard>
            ) : null}

            {activeTab === "controls" ? (
              <KsaSleeveCard>
                <h2 className="ksa-display mb-3 text-[17px] font-bold text-[var(--ksa-ink)]">
                  {isZh ? "七态功放按键与聆听席输入" : "7-State Amplifier Controls & Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <KsaButton variant="primary" onClick={() => setSpinning((v) => !v)}>
                    <KsaIcon icon={Disc3} size="sm" />
                    <span>
                      {spinning
                        ? isZh
                          ? "暂停唱盘"
                          : "Pause Platter"
                        : isZh
                          ? "启动唱盘"
                          : "Spin Platter"}
                    </span>
                  </KsaButton>
                  <KsaButton variant="indigo">
                    <KsaIcon icon={BookOpen} size="sm" />
                    <span>{isZh ? "翻阅内页" : "Liner Notes"}</span>
                  </KsaButton>
                  <KsaButton variant="outline" selected>
                    {isZh ? "A 面已选" : "Side A"}
                  </KsaButton>
                  <KsaButton
                    variant="primary"
                    loading={warming}
                    onClick={() => setWarming((v) => !v)}
                  >
                    {warming
                      ? isZh
                        ? "灯丝预热中"
                        : "Warming Tubes"
                      : isZh
                        ? "测试预热态"
                        : "Toggle Warmup"}
                  </KsaButton>
                  <KsaButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </KsaButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <KsaInput
                    id="ksa-lab-pass"
                    label={
                      isZh ? "常客席卡号（须以 KSA74- 开头）" : "Listener Pass (Prefix KSA74-)"
                    }
                    value={passInput}
                    onChange={(e) => setPassInput(e.target.value)}
                    helper={isZh ? "校验常客听音席编号" : "Validates member listening seat pass"}
                    error={
                      passInvalid
                        ? isZh
                          ? "卡号须以 KSA74- 开头方可入座。"
                          : "Pass code must start with KSA74-."
                        : undefined
                    }
                  />
                  <div className="ksa-plinth space-y-1 p-3">
                    <KsaToggle
                      checked={spinning}
                      onChange={setSpinning}
                      label={isZh ? "直驱唱盘微转" : "Turntable Platter Spin"}
                      description={
                        isZh ? "遵循 reduced-motion 动效约束" : "Honors prefers-reduced-motion"
                      }
                    />
                    <div className="pt-1.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <label
                          htmlFor="ksa-prim-vu"
                          className="font-semibold text-[var(--ksa-ink)]"
                        >
                          {isZh ? "模拟表头增益" : "VU Input Level"}
                        </label>
                        <span className="ksa-mono font-semibold text-[var(--ksa-obi-text)]">
                          {vuDb.toFixed(1)} dB
                        </span>
                      </div>
                      <input
                        id="ksa-prim-vu"
                        type="range"
                        min={-20}
                        max={3}
                        step={0.5}
                        value={vuDb}
                        onChange={(e) => setVuDb(Number(e.target.value))}
                        style={{ accentColor: "var(--ksa-obi-fill)" }}
                        className="mt-1 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </KsaSleeveCard>
            ) : null}

            {activeTab === "icons" ? (
              <KsaSleeveCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="ksa-display text-[17px] font-bold text-[var(--ksa-ink)]">
                    {isZh ? "1.55px 昭和音响铭牌图标" : "1.55px Hi-Fi Faceplate Icons"}
                  </h2>
                  <span className="ksa-mono text-[11px] text-[var(--ksa-ink-muted)]">
                    lucide-react · 1.55px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="ksa-plinth flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <KsaIcon icon={item.icon} size="md" className="text-[var(--ksa-obi-text)]" />
                      <span className="ksa-mono text-[11px] text-[var(--ksa-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </KsaSleeveCard>
            ) : null}
          </div>

          {/* Right Column: Live Spinning Turntable & Analog VU Meter */}
          <div className="min-w-0 space-y-4 lg:col-span-5">
            <KsaSleeveCard active>
              <KsaTurntableDeck
                rpm={rpm}
                spinning={spinning}
                title={isZh ? "神保町深夜四重奏 · Side A" : "Jinbocho Midnight Quartet · Side A"}
                catalogCode="KSA-7401 · MONO"
                onToggleSpin={() => setSpinning((v) => !v)}
                onChangeRpm={setRpm}
                locale={locale}
              />
              <div className="mt-3 grid grid-cols-2 gap-2.5">
                <KsaVuMeter levelDb={vuDb} channelLabel="CH-L" locale={locale} />
                <KsaVuMeter
                  levelDb={Math.max(-20, vuDb - 1.2)}
                  channelLabel="CH-R"
                  locale={locale}
                />
              </div>
            </KsaSleeveCard>
          </div>
        </div>
      </div>
    </div>
  );
}
