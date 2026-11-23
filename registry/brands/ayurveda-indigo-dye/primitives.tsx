import {
  AlertCircle,
  BookOpen,
  Check,
  Droplets,
  Feather,
  FlaskConical,
  Grid2x2,
  Layers,
  Leaf,
  Scissors,
  Sliders,
  Sparkles,
} from "lucide-react";
import * as React from "react";

export type IdgLocale = "zh" | "en";
export type IdgDyeTone = "indigo" | "madder";
export type IdgShiboriPattern = "kanoko" | "arashi" | "itajime" | "kumo";
export type IdgIconSize = "xs" | "sm" | "md" | "lg";
export type IdgBadgeTone = "dye" | "indigo" | "madder" | "turmeric" | "neem" | "muted";

export function idgDyeClass(tone: IdgDyeTone): string {
  return `idg-dye-${tone}`;
}

const ICON_SCALE: Record<IdgIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.55 },
  sm: { size: 16, strokeWidth: 1.5 },
  md: { size: 18, strokeWidth: 1.45 },
  lg: { size: 22, strokeWidth: 1.4 },
};

/**
 * Clean-room NEEL & KHADI handloom shuttle & indigo vat emblem.
 */
export function IdgLoomMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      className={className}
      role="img"
      aria-label="NEEL & KHADI Loom Emblem"
    >
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="8"
        fill="var(--idg-bg-surface)"
        stroke="var(--idg-dye)"
        strokeWidth="1.5"
      />
      {/* Running-stitch madder selvedge inside mark */}
      <line
        x1="7"
        y1="6"
        x2="7"
        y2="30"
        stroke="var(--idg-selvedge-thread)"
        strokeWidth="1.6"
        strokeDasharray="3 2.5"
      />
      {/* Bound shibori diamond motif */}
      <polygon points="20,8 29,18 20,28 11,18" fill="var(--idg-dye-fill)" />
      <circle cx="20" cy="18" r="3.6" fill="var(--idg-on-dye)" />
    </svg>
  );
}

/**
 * Interactive 1-to-8 dip fermented indigo vat oxidation strip.
 */
export function IdgDyeVatSwatch({
  dips,
  onChangeDips,
  ripple = true,
  locale = "zh",
}: {
  dips: number;
  onChangeDips?: (next: number) => void;
  ripple?: boolean;
  locale?: IdgLocale;
}) {
  const isZh = locale === "zh";
  const count = Math.max(1, Math.min(8, dips));
  const shadeName =
    count <= 2
      ? isZh
        ? "浅缥（水蓝初浸）"
        : "Kamenozoki · Sky Dip"
      : count <= 4
        ? isZh
          ? "浅葱（晴空氧化）"
          : "Asagi · Mid Indigo"
        : count <= 6
          ? isZh
            ? "花色（醇厚靛青）"
            : "Hanada · Deep Indigo"
          : isZh
            ? "褐色（午夜八浸）"
            : "Kachi · Midnight Vat";

  const opacitySteps = [0.22, 0.34, 0.46, 0.58, 0.7, 0.82, 0.91, 1];

  return (
    <div className="idg-vat space-y-3 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="idg-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--idg-ink-muted)] uppercase">
          {isZh ? "草木靛缸多浸氧化谱 · VAT OXIDATION" : "BOTANICAL VAT OXIDATION"}
        </span>
        <span className="idg-mono text-[11px] font-semibold text-[var(--idg-dye-text)]">
          {count} {isZh ? "次浸染" : count === 1 ? "DIP" : "DIPS"} · pH 10.6
        </span>
      </div>

      {/* 8-Step Indigo Dip Immersion Ramp */}
      <div
        className="grid grid-cols-8 gap-1.5"
        role="group"
        aria-label={isZh ? "浸染次数色阶" : "Indigo dip steps"}
      >
        {opacitySteps.map((alpha, idx) => {
          const step = idx + 1;
          const active = step <= count;
          const current = step === count;
          return (
            <button
              key={step}
              type="button"
              onClick={onChangeDips ? () => onChangeDips(step) : undefined}
              aria-label={isZh ? `${step} 次浸染` : `${step} dips`}
              aria-pressed={current}
              className={`idg-transition flex h-11 flex-col items-center justify-end rounded-[5px] border p-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)] ${
                onChangeDips ? "cursor-pointer" : "cursor-default"
              }`}
              style={{
                borderColor: current ? "var(--idg-madder)" : "var(--idg-border-strong)",
                backgroundColor: "var(--idg-bg-card)",
              }}
            >
              <span
                aria-hidden="true"
                className={`mb-1 h-5 w-full rounded-[3px] ${current && ripple ? "idg-vat-ripple" : ""}`}
                style={{
                  backgroundColor: "var(--idg-vat-deep)",
                  opacity: active ? alpha : 0.1,
                }}
              />
              <span className="idg-mono text-[9.5px] font-semibold text-[var(--idg-ink)]">
                {step}
              </span>
            </button>
          );
        })}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--idg-border-faint)] pt-2 text-[12px]">
        <span className="idg-display font-bold text-[var(--idg-ink)]">{shadeName}</span>
        <span className="idg-mono text-[11px] text-[var(--idg-neem-text)]">
          {isZh ? "30°C 发酵缸 · 空气氧化 15m" : "30°C FERMENT · 15m AIR OX"}
        </span>
      </div>
    </div>
  );
}

/**
 * Pure-SVG Shibori resist-dyed khadi cloth swatch across 4 traditional techniques.
 */
export function IdgShiboriSwatch({
  pattern,
  dips,
  clothLabel,
  locale = "zh",
}: {
  pattern: IdgShiboriPattern;
  dips: number;
  clothLabel: string;
  locale?: IdgLocale;
}) {
  const isZh = locale === "zh";
  const depthOpacity = Math.max(0.35, Math.min(1, 0.25 + dips * 0.095));

  return (
    <div className="idg-loom space-y-2.5 p-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <span className="idg-mono text-[11px] font-semibold text-[var(--idg-ink-sub)]">
          {clothLabel}
        </span>
        <IdgBadge tone="indigo">{pattern.toUpperCase()} SHIBORI</IdgBadge>
      </div>

      <svg
        viewBox="0 0 216 96"
        fill="none"
        className="h-[88px] w-full rounded-[6px] border border-[var(--idg-border-strong)]"
        role="img"
        aria-label={isZh ? `${pattern} 绞缬防染布样` : `${pattern} shibori cloth swatch`}
      >
        {/* Base Unbleached Khadi Cloth */}
        <rect x="0" y="0" width="216" height="96" fill="var(--idg-bg-card)" />
        {/* Indigo Vat Saturation Overlay */}
        <rect
          x="0"
          y="0"
          width="216"
          height="96"
          fill="var(--idg-vat-deep)"
          fillOpacity={depthOpacity}
          className="idg-transition"
        />

        {/* Madder Red Running-Stitch Selvedge Along Left Margin */}
        <line
          x1="10"
          y1="6"
          x2="10"
          y2="90"
          stroke="var(--idg-selvedge-thread)"
          strokeWidth="2.2"
          strokeDasharray="5 4"
        />

        {/* Pattern-Specific Khadi Resist Geometry */}
        {pattern === "kanoko" ? (
          <>
            {[46, 86, 126, 166, 198].map((cx, i) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy={i % 2 === 0 ? 32 : 64}
                  r="13"
                  stroke="var(--idg-bg-card)"
                  strokeWidth="2.2"
                  strokeDasharray="3.5 2.5"
                />
                <circle cx={cx} cy={i % 2 === 0 ? 32 : 64} r="5" fill="var(--idg-bg-card)" />
              </g>
            ))}
          </>
        ) : null}

        {pattern === "arashi" ? (
          <>
            {[24, 48, 72, 96, 120, 144, 168, 192].map((x) => (
              <line
                key={x}
                x1={x}
                y1="0"
                x2={x - 22}
                y2="96"
                stroke="var(--idg-bg-card)"
                strokeWidth="3"
                strokeOpacity="0.82"
                strokeDasharray="8 4"
              />
            ))}
          </>
        ) : null}

        {pattern === "itajime" ? (
          <>
            {[42, 92, 142, 190].map((cx) => (
              <g key={cx}>
                <polygon
                  points={`${cx},14 ${cx + 18},48 ${cx},82 ${cx - 18},48`}
                  stroke="var(--idg-bg-card)"
                  strokeWidth="2.4"
                  fill="none"
                />
                <polygon
                  points={`${cx},28 ${cx + 9},48 ${cx},68 ${cx - 9},48`}
                  fill="var(--idg-bg-card)"
                  fillOpacity="0.82"
                />
              </g>
            ))}
          </>
        ) : null}

        {pattern === "kumo" ? (
          <>
            {[64, 152].map((cx) => (
              <g key={cx}>
                <circle
                  cx={cx}
                  cy="48"
                  r="30"
                  stroke="var(--idg-bg-card)"
                  strokeWidth="1.5"
                  strokeDasharray="4 3"
                />
                <circle
                  cx={cx}
                  cy="48"
                  r="20"
                  stroke="var(--idg-bg-card)"
                  strokeWidth="1.8"
                  strokeDasharray="3 3"
                />
                <circle cx={cx} cy="48" r="10" stroke="var(--idg-bg-card)" strokeWidth="2" />
                <circle cx={cx} cy="48" r="3.5" fill="var(--idg-bg-card)" />
              </g>
            ))}
          </>
        ) : null}
      </svg>

      <div className="idg-mono flex items-center justify-between text-[10.5px] text-[var(--idg-ink-muted)]">
        <span>{isZh ? "60s 手纺卡迪原棉" : "60s HAND-SPUN KHADI"}</span>
        <span>{isZh ? "茜红平针织边" : "MADDER SELVEDGE"}</span>
      </div>
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.5px woven-thread stroke.
 */
export function IdgIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: IdgIconSize;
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
 * Folded khadi cloth card supporting optional madder-thread running-stitch left selvedge.
 */
export function IdgSelvedgeCard({
  children,
  active = false,
  selvedge = false,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  selvedge?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "idg-cloth-active" : "idg-cloth"} ${
        selvedge ? "idg-selvedge-rule" : ""
      } min-w-0 overflow-hidden ${className}`}
    >
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Live botanical dye-bath switcher (Natural Indigo / Madder Root).
 */
export function IdgDyeSwitcher({
  tone,
  onChange,
  locale = "zh",
}: {
  tone: IdgDyeTone;
  onChange: (next: IdgDyeTone) => void;
  locale?: IdgLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: IdgDyeTone; label: string; code: string }> = [
    { id: "indigo", label: isZh ? "发酵木蓝靛" : "Natural Indigo", code: "VAT" },
    { id: "madder", label: isZh ? "茜草根砖红" : "Madder Root", code: "ALUM" },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "草木染浴主色切换" : "Botanical dye accent switcher"}
      className="idg-loom inline-flex flex-wrap items-center gap-1 p-1"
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
                      opt.id === "indigo" ? "var(--idg-indigo-fill)" : "var(--idg-madder-fill)",
                    color: opt.id === "indigo" ? "var(--idg-on-indigo)" : "var(--idg-on-madder)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--idg-ink-sub)",
                  }
            }
            className="idg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)]"
          >
            <span
              aria-hidden="true"
              className="h-2 w-2 rounded-full"
              style={{
                backgroundColor: active
                  ? opt.id === "indigo"
                    ? "var(--idg-on-indigo)"
                    : "var(--idg-on-madder)"
                  : opt.id === "indigo"
                    ? "var(--idg-indigo)"
                    : "var(--idg-madder)",
              }}
            />
            <span>{opt.label}</span>
            <span className="idg-mono text-[10.5px]">{opt.code}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface IdgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "madder" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * Tactile 7-state botanical dyehouse button.
 */
export function IdgButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: IdgButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-[var(--idg-dye-fill)] bg-[var(--idg-dye-fill)] text-[var(--idg-on-dye)] hover:border-[var(--idg-dye-hover)] hover:bg-[var(--idg-dye-hover)]";
  } else if (variant === "madder") {
    variantClass =
      "border-[var(--idg-madder-fill)] bg-[var(--idg-madder-fill)] text-[var(--idg-on-madder)] hover:border-[var(--idg-madder-hover)] hover:bg-[var(--idg-madder-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-[var(--idg-dye)] bg-[var(--idg-dye-soft)] text-[var(--idg-dye-text)] hover:bg-[var(--idg-bg-surface)]"
      : "border-[var(--idg-border-strong)] bg-[var(--idg-bg-card)] text-[var(--idg-ink)] hover:border-[var(--idg-dye)] hover:bg-[var(--idg-bg-surface)]";
  } else {
    variantClass = selected
      ? "border-transparent bg-[var(--idg-dye-soft)] text-[var(--idg-dye-text)] hover:bg-[var(--idg-bg-surface)]"
      : "border-transparent bg-transparent text-[var(--idg-ink-sub)] hover:bg-[var(--idg-bg-surface)] hover:text-[var(--idg-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`idg-transition inline-flex items-center justify-center gap-2 rounded-[var(--idg-radius-ctrl)] border font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)] active:translate-y-[0.5px] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <IdgIcon icon={Droplets} size="xs" className="idg-vat-ripple" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified woven cloth & botanical vat badge.
 */
export function IdgBadge({
  children,
  tone = "dye",
  className = "",
}: {
  children: React.ReactNode;
  tone?: IdgBadgeTone;
  className?: string;
}) {
  const palette: Record<IdgBadgeTone, { bg: string; fg: string; border: string }> = {
    dye: { bg: "var(--idg-dye-soft)", fg: "var(--idg-dye-text)", border: "var(--idg-dye)" },
    indigo: {
      bg: "var(--idg-indigo-soft)",
      fg: "var(--idg-indigo-text)",
      border: "var(--idg-indigo)",
    },
    madder: {
      bg: "var(--idg-madder-soft)",
      fg: "var(--idg-madder-text)",
      border: "var(--idg-madder)",
    },
    turmeric: {
      bg: "var(--idg-turmeric-soft)",
      fg: "var(--idg-turmeric-text)",
      border: "var(--idg-turmeric)",
    },
    neem: { bg: "var(--idg-neem-soft)", fg: "var(--idg-neem-text)", border: "var(--idg-neem)" },
    muted: { bg: "var(--idg-bg-surface)", fg: "var(--idg-ink-sub)", border: "var(--idg-border)" },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: colors.bg,
        color: colors.fg,
        borderColor: colors.border,
      }}
      className={`idg-mono inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface IdgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed khadi/vat text input with accessible madder-root alert state.
 */
export function IdgInput({ id, label, helper, error, className = "", ...rest }: IdgInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--idg-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--idg-bg-deep)",
          color: "var(--idg-ink)",
          borderColor: error ? "var(--idg-madder)" : "var(--idg-border-strong)",
        }}
        className={`idg-transition w-full rounded-[var(--idg-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--idg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--idg-madder-text)]"
        >
          <IdgIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--idg-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile loom-treadle toggle switch.
 */
export function IdgToggle({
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
        <div className="text-[13px] font-semibold text-[var(--idg-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--idg-ink-muted)]">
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
          backgroundColor: checked ? "var(--idg-dye-fill)" : "var(--idg-bg-surface)",
          borderColor: checked ? "var(--idg-dye-fill)" : "var(--idg-border-strong)",
        }}
        className={`idg-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--idg-on-dye)" : "var(--idg-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="idg-transition block h-4.5 w-4.5 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive wooden shuttle-bench tab bar.
 */
export function IdgTabs<T extends string>({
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
      className="idg-loom flex flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--idg-dye-fill)",
                    color: "var(--idg-on-dye)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--idg-ink-sub)",
                  }
            }
            className="idg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[5px] px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--idg-dye)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span className="idg-mono text-[11px]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Ayurveda Indigo Dye Primitives Lab showcase.
 */
export default function AyurvedaIndigoDyePrimitives({ locale = "zh" }: { locale?: IdgLocale }) {
  const isZh = locale === "zh";
  const [dyeTone, setDyeTone] = React.useState<IdgDyeTone>("indigo");
  const [dips, setDips] = React.useState(6);
  const [pattern, setPattern] = React.useState<IdgShiboriPattern>("kanoko");
  const [ripple, setRipple] = React.useState(true);
  const [activeTab, setActiveTab] = React.useState<"tokens" | "controls" | "icons">("tokens");
  const [steeping, setSteeping] = React.useState(false);
  const [guildId, setGuildId] = React.useState("IDG54-KUTCH");

  const idInvalid = !guildId.trim().startsWith("IDG54-");

  const swatches = [
    { token: "--idg-bg", label: isZh ? "未漂卡迪棉 / 午夜染缸" : "Khadi Cotton / Midnight Vat" },
    { token: "--idg-bg-card", label: isZh ? "织样卡面 / 夜织机板" : "Swatch Card / Night Loom" },
    { token: "--idg-bg-surface", label: isZh ? "木质织梭台" : "Shuttle Bench" },
    { token: "--idg-indigo-fill", label: isZh ? "发酵木蓝靛青" : "Natural Vat Indigo" },
    { token: "--idg-madder-fill", label: isZh ? "茜草根砖红" : "Madder-Root Brick" },
    { token: "--idg-turmeric-fill", label: isZh ? "诃子姜黄媒染" : "Myrobalan Turmeric" },
  ];

  const iconDeck = [
    { icon: Droplets, name: "Droplets" },
    { icon: Scissors, name: "Scissors" },
    { icon: Grid2x2, name: "Grid2x2" },
    { icon: Layers, name: "Layers" },
    { icon: Leaf, name: "Leaf" },
    { icon: FlaskConical, name: "FlaskConical" },
    { icon: Feather, name: "Feather" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: BookOpen, name: "BookOpen" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
    { icon: AlertCircle, name: "AlertCircle" },
  ];

  return (
    <div className={`idg-root ${idgDyeClass(dyeTone)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        <IdgSelvedgeCard active selvedge>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <IdgLoomMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="idg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--idg-dye-text)] uppercase">
                  NEEL &amp; KHADI · TN-BRAND-182 · --IDG-*
                </div>
                <h1 className="idg-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--idg-ink)] sm:text-[26px]">
                  {isZh ? "草木靛蓝绞缬原语实验室" : "Ayurveda Indigo Primitives Lab"}
                </h1>
              </div>
            </div>
            <IdgDyeSwitcher tone={dyeTone} onChange={setDyeTone} locale={locale} />
          </div>
        </IdgSelvedgeCard>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <IdgTabs
              ariaLabel={isZh ? "原语分类" : "Primitives sections"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "tokens",
                  label: isZh ? "卡迪棉与靛缸色阶" : "Khadi & Vat Tokens",
                  count: 6,
                },
                { value: "controls", label: isZh ? "七态织染控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.5px 织梭图标" : "1.5px Icons", count: 12 },
              ]}
            />

            {activeTab === "tokens" ? (
              <IdgSelvedgeCard selvedge>
                <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                  <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                    {isZh ? "未漂卡迪棉 / 午夜靛缸双极色阶" : "Khadi Cotton & Midnight Vat Ladder"}
                  </h2>
                  <IdgBadge tone="neem">WCAG 2.1 AA</IdgBadge>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {swatches.map((sw) => (
                    <div key={sw.token} className="idg-loom flex items-center gap-3 p-3">
                      <span
                        aria-hidden="true"
                        className="h-9 w-9 shrink-0 rounded-[6px] border border-[var(--idg-border-strong)]"
                        style={{ backgroundColor: `var(${sw.token})` }}
                      />
                      <div className="min-w-0">
                        <div className="idg-mono truncate text-[12px] font-semibold text-[var(--idg-ink)]">
                          {sw.token}
                        </div>
                        <div className="truncate text-[12px] text-[var(--idg-ink-muted)]">
                          {sw.label}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-4 flex flex-wrap gap-2">
                  <IdgBadge tone="dye">{isZh ? "当前染浴色" : "Active Vat"}</IdgBadge>
                  <IdgBadge tone="indigo">Indigofera</IdgBadge>
                  <IdgBadge tone="madder">{isZh ? "茜草根砖红" : "Madder Brick"}</IdgBadge>
                  <IdgBadge tone="turmeric">{isZh ? "诃子姜黄" : "Turmeric Ochre"}</IdgBadge>
                  <IdgBadge tone="neem">{isZh ? "苦楝发酵稳态" : "Neem Active"}</IdgBadge>
                </div>
              </IdgSelvedgeCard>
            ) : null}

            {activeTab === "controls" ? (
              <IdgSelvedgeCard selvedge>
                <h2 className="idg-display mb-3 text-[17px] font-bold text-[var(--idg-ink)]">
                  {isZh ? "七态织染控件与行会证校验" : "7-State Dyehouse Controls & Inputs"}
                </h2>
                <div className="flex flex-wrap items-center gap-2.5">
                  <IdgButton variant="primary" onClick={() => setDips((d) => (d >= 8 ? 1 : d + 1))}>
                    <IdgIcon icon={Droplets} size="sm" />
                    <span>{isZh ? "再浸一次靛缸" : "Dip Again"}</span>
                  </IdgButton>
                  <IdgButton
                    variant="madder"
                    onClick={() =>
                      setPattern((p) =>
                        p === "kanoko"
                          ? "arashi"
                          : p === "arashi"
                            ? "itajime"
                            : p === "itajime"
                              ? "kumo"
                              : "kanoko"
                      )
                    }
                  >
                    <IdgIcon icon={Grid2x2} size="sm" />
                    <span>{isZh ? "切换绞缬纹样" : "Cycle Shibori"}</span>
                  </IdgButton>
                  <IdgButton variant="outline" selected>
                    {isZh ? "60s 卡迪棉已选" : "60s Khadi"}
                  </IdgButton>
                  <IdgButton
                    variant="primary"
                    loading={steeping}
                    onClick={() => setSteeping((v) => !v)}
                  >
                    {steeping
                      ? isZh
                        ? "染液氧化中"
                        : "Oxidizing Cloth"
                      : isZh
                        ? "测试浸染态"
                        : "Toggle Steep"}
                  </IdgButton>
                  <IdgButton variant="outline" disabled>
                    {isZh ? "禁用态" : "Disabled"}
                  </IdgButton>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <IdgInput
                    id="idg-lab-pass"
                    label={isZh ? "行会织工编号（IDG54-*）" : "Guild Loom Pass (IDG54-*)"}
                    value={guildId}
                    onChange={(e) => setGuildId(e.target.value)}
                    helper={isZh ? "校验草木染坊织工准入凭证" : "Validates dyehouse artisan pass"}
                    error={
                      idInvalid
                        ? isZh
                          ? "编号须以 IDG54- 开头。"
                          : "Pass must begin with IDG54-."
                        : undefined
                    }
                  />
                  <div className="idg-loom space-y-1 p-3">
                    <IdgToggle
                      checked={ripple}
                      onChange={setRipple}
                      label={isZh ? "发酵染缸柔波" : "Vat Surface Breath"}
                      description={
                        isZh ? "自动响应 reduced-motion" : "Honors prefers-reduced-motion"
                      }
                    />
                    <div className="pt-1.5">
                      <div className="flex items-center justify-between text-[11.5px]">
                        <label
                          htmlFor="idg-prim-dips"
                          className="font-semibold text-[var(--idg-ink)]"
                        >
                          {isZh ? "靛缸浸染次数" : "Indigo Vat Dips"}
                        </label>
                        <span className="idg-mono font-semibold text-[var(--idg-dye-text)]">
                          {dips} DIPS
                        </span>
                      </div>
                      <input
                        id="idg-prim-dips"
                        type="range"
                        min={1}
                        max={8}
                        step={1}
                        value={dips}
                        onChange={(e) => setDips(Number(e.target.value))}
                        style={{ accentColor: "var(--idg-dye-fill)" }}
                        className="mt-1 w-full cursor-pointer"
                      />
                    </div>
                  </div>
                </div>
              </IdgSelvedgeCard>
            ) : null}

            {activeTab === "icons" ? (
              <IdgSelvedgeCard>
                <div className="mb-3 flex items-center justify-between gap-2">
                  <h2 className="idg-display text-[17px] font-bold text-[var(--idg-ink)]">
                    {isZh ? "1.5px 织梭与草木染图标" : "1.5px Loom & Dye-Vat Icons"}
                  </h2>
                  <span className="idg-mono text-[11px] text-[var(--idg-ink-muted)]">
                    lucide-react · 1.5px
                  </span>
                </div>
                <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                  {iconDeck.map((item) => (
                    <div
                      key={item.name}
                      className="idg-loom flex flex-col items-center gap-1.5 p-3 text-center"
                    >
                      <IdgIcon icon={item.icon} size="md" className="text-[var(--idg-dye-text)]" />
                      <span className="idg-mono text-[11px] text-[var(--idg-ink-sub)]">
                        {item.name}
                      </span>
                    </div>
                  ))}
                </div>
              </IdgSelvedgeCard>
            ) : null}
          </div>

          <div className="min-w-0 space-y-4 lg:col-span-5">
            <IdgSelvedgeCard active selvedge>
              <div className="space-y-3.5">
                <IdgDyeVatSwatch
                  dips={dips}
                  onChangeDips={setDips}
                  ripple={ripple}
                  locale={locale}
                />
                <IdgShiboriSwatch
                  pattern={pattern}
                  dips={dips}
                  clothLabel={isZh ? "手纺卡迪绞缬试片" : "HAND-LOOMED SHIBORI SWATCH"}
                  locale={locale}
                />
              </div>
            </IdgSelvedgeCard>
          </div>
        </div>
      </div>
    </div>
  );
}
