import {
  Award,
  Bell,
  Calendar,
  Check,
  Clock,
  Compass,
  Copy,
  Crown,
  Diamond,
  KeyRound,
  RotateCcw,
  Shield,
  Sparkles,
  Wine,
} from "lucide-react";
import * as React from "react";

export type DcoLocale = "zh" | "en";

/**
 * Clean-room Art Deco symmetrical Chrysler-diamond salon mark.
 */
export function DcoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <polygon points="20,2 38,20 20,38 2,20" stroke="var(--dco-gold)" strokeWidth="1.4" />
      <polygon
        points="20,6.5 33.5,20 20,33.5 6.5,20"
        stroke="var(--dco-gold)"
        strokeWidth="1"
        strokeOpacity="0.65"
      />
      <path
        d="M20 10L24 20L20 30L16 20L20 10Z"
        fill="var(--dco-gold)"
        fillOpacity="0.22"
        stroke="var(--dco-gold)"
        strokeWidth="1.25"
      />
      <path d="M20 2V10M20 30V38M10 20H16M24 20H30" stroke="var(--dco-gold)" strokeWidth="1.2" />
      <polygon points="20,17 23,20 20,23 17,20" fill="var(--dco-gold)" />
    </svg>
  );
}

export type DcoIconSize = "xs" | "sm" | "md" | "lg";

const DCO_ICON_SPECS: Record<DcoIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.35 },
  sm: { px: 16, stroke: 1.25 },
  md: { px: 18, stroke: 1.25 },
  lg: { px: 22, stroke: 1.2 },
};

/**
 * Precision 1.25px hairline geometric icon wrapper over lucide-react.
 */
export function DcoIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DcoIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DCO_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Geometric Sunburst Radial SVG Backdrop (strictly overflow-clipped inside parent).
 */
export function DcoSunburst({
  className = "",
  variant = "top",
  intensity = 1,
}: {
  className?: string;
  variant?: "top" | "center";
  intensity?: number;
}) {
  const cy = variant === "top" ? 0 : 140;
  const rays = [-78, -65, -52, -39, -26, -13, 0, 13, 26, 39, 52, 65, 78];

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
    >
      <svg
        viewBox="0 0 600 280"
        preserveAspectRatio="xMidYMin slice"
        fill="none"
        style={{ opacity: `calc(var(--dco-sunburst-opacity) * ${intensity})` }}
        className="h-full w-full"
      >
        {rays.map((deg) => {
          const rad = ((deg - 90) * Math.PI) / 180;
          const x2 = 300 + Math.cos(rad) * 440;
          const y2 = cy - Math.sin(rad) * 440;
          return (
            <line
              key={deg}
              x1="300"
              y1={cy}
              x2={x2}
              y2={y2}
              stroke="var(--dco-gold)"
              strokeWidth={deg === 0 ? "1.6" : "0.95"}
            />
          );
        })}
        {[72, 136, 204, 272].map((r) => (
          <circle
            key={r}
            cx="300"
            cy={cy}
            r={r}
            stroke="var(--dco-gold)"
            strokeWidth="0.9"
            strokeDasharray={r === 136 ? "4 4" : undefined}
          />
        ))}
      </svg>
    </div>
  );
}

/**
 * 6 Clean-Room Art Deco Architectural Emblems (strictly bilateral symmetry).
 */
export type DcoEmblemKind =
  | "sunburst"
  | "spire"
  | "fan-arch"
  | "diamond-crest"
  | "tourbillon"
  | "salon-key";

export function DcoEmblem({
  kind,
  className = "h-12 w-12",
}: {
  kind: DcoEmblemKind;
  className?: string;
}) {
  switch (kind) {
    case "sunburst":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M6 34H42" stroke="var(--dco-gold)" strokeWidth="1.4" />
          <path d="M12 34A12 12 0 0 1 36 34" stroke="var(--dco-gold)" strokeWidth="1.4" />
          <path
            d="M17 34A7 7 0 0 1 31 34"
            fill="var(--dco-gold)"
            fillOpacity="0.2"
            stroke="var(--dco-gold)"
            strokeWidth="1.2"
          />
          <path
            d="M24 8V22M14 11L20 23M34 11L28 23M7 19L17 26M41 19L31 26"
            stroke="var(--dco-gold)"
            strokeWidth="1.25"
          />
          <polygon points="24,29 27,32 24,35 21,32" fill="var(--dco-gold)" />
        </svg>
      );
    case "spire":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M24 5L26 14H22L24 5Z" fill="var(--dco-gold)" />
          <path
            d="M17 20H31V41H17V20ZM13 26H35V41H13V26ZM9 33H39V41H9V33Z"
            stroke="var(--dco-gold)"
            strokeWidth="1.25"
          />
          <path
            d="M24 14V41M20 20V41M28 20V41"
            stroke="var(--dco-gold)"
            strokeWidth="1"
            strokeOpacity="0.7"
          />
        </svg>
      );
    case "fan-arch":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path d="M8 38V24A16 16 0 0 1 40 24V38H8Z" stroke="var(--dco-gold)" strokeWidth="1.35" />
          <path d="M13 38V24A11 11 0 0 1 35 24V38" stroke="var(--dco-gold)" strokeWidth="1.15" />
          <path
            d="M18 38V24A6 6 0 0 1 30 24V38"
            fill="var(--dco-gold)"
            fillOpacity="0.16"
            stroke="var(--dco-gold)"
            strokeWidth="1.15"
          />
          <path d="M24 8V38M12 16L24 26L36 16" stroke="var(--dco-gold)" strokeWidth="1.1" />
        </svg>
      );
    case "diamond-crest":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <polygon points="24,6 42,24 24,42 6,24" stroke="var(--dco-gold)" strokeWidth="1.35" />
          <polygon points="24,12 36,24 24,36 12,24" stroke="var(--dco-gold)" strokeWidth="1.2" />
          <polygon
            points="24,18 30,24 24,30 18,24"
            fill="var(--dco-gold)"
            fillOpacity="0.3"
            stroke="var(--dco-gold)"
            strokeWidth="1.2"
          />
          <path d="M6 24H12M36 24H42M24 6V12M24 36V42" stroke="var(--dco-gold)" strokeWidth="1.2" />
        </svg>
      );
    case "tourbillon":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <circle cx="24" cy="24" r="16" stroke="var(--dco-gold)" strokeWidth="1.35" />
          <circle
            cx="24"
            cy="24"
            r="11.5"
            stroke="var(--dco-gold)"
            strokeWidth="1"
            strokeDasharray="2 2.5"
          />
          <circle
            cx="24"
            cy="24"
            r="4"
            fill="var(--dco-gold)"
            fillOpacity="0.25"
            stroke="var(--dco-gold)"
            strokeWidth="1.2"
          />
          <path
            d="M24 8V13M24 35V40M8 24H13M35 24H40M24 24L31 17"
            stroke="var(--dco-gold)"
            strokeWidth="1.25"
          />
        </svg>
      );
    case "salon-key":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <polygon points="24,6 32,14 24,22 16,14" stroke="var(--dco-gold)" strokeWidth="1.35" />
          <polygon points="24,10 28,14 24,18 20,14" fill="var(--dco-gold)" fillOpacity="0.3" />
          <path
            d="M24 22V41M24 32H31M24 37H29M19 26H29"
            stroke="var(--dco-gold)"
            strokeWidth="1.35"
          />
        </svg>
      );
  }
}

/**
 * Symmetrical Art Deco Diamond Divider (——— ◇ ◆ ◇ ———).
 */
export function DcoDivider({
  label,
  tone = "default",
  className = "",
}: {
  label?: string;
  tone?: "default" | "emerald";
  className?: string;
}) {
  const isEmerald = tone === "emerald";
  const textColor = isEmerald ? "var(--dco-on-emerald-gold-hi)" : "var(--dco-gold-ink)";
  const diamondColor = isEmerald ? "var(--dco-on-emerald-gold)" : "var(--dco-gold)";
  const leftLineBg = isEmerald
    ? "linear-gradient(to right, transparent, var(--dco-on-emerald-border), var(--dco-on-emerald-gold))"
    : "linear-gradient(to right, transparent, var(--dco-border), var(--dco-gold))";
  const rightLineBg = isEmerald
    ? "linear-gradient(to left, transparent, var(--dco-on-emerald-border), var(--dco-on-emerald-gold))"
    : "linear-gradient(to left, transparent, var(--dco-border), var(--dco-gold))";

  return (
    <div className={`flex w-full items-center justify-center gap-3 ${className}`}>
      <span style={{ backgroundImage: leftLineBg }} className="h-px flex-1" />
      <span style={{ color: textColor }} className="inline-flex shrink-0 items-center gap-2">
        <span aria-hidden="true" className="text-[9px]">
          ◇
        </span>
        {label ? (
          <span className="dco-meta text-[10px] font-semibold">{label}</span>
        ) : (
          <span aria-hidden="true" style={{ color: diamondColor }} className="text-xs">
            ◆
          </span>
        )}
        <span aria-hidden="true" className="text-[9px]">
          ◇
        </span>
      </span>
      <span style={{ backgroundImage: rightLineBg }} className="h-px flex-1" />
    </div>
  );
}

/**
 * Signature Art Deco Architectural Frame:
 * - "stepped": Double-line perimeter + 4 ziggurat stepped corner brackets
 * - "chamfered": True 45° octagonal clipped plaque with nested gold chamfer border
 * - "arch": Double-line frame with symmetrical triple-stepped top crown crest
 */
export type DcoFrameVariant = "stepped" | "chamfered" | "arch";
export type DcoFrameSurface = "velvet" | "emerald" | "alt";

export interface DcoFrameProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: DcoFrameVariant;
  surface?: DcoFrameSurface;
  sunburst?: boolean;
  eyebrow?: string;
}

export function DcoFrame({
  variant = "stepped",
  surface = "velvet",
  sunburst = false,
  eyebrow,
  className = "",
  style,
  children,
  ...props
}: DcoFrameProps) {
  const isEmerald = surface === "emerald";
  const bg = isEmerald
    ? "var(--dco-emerald)"
    : surface === "alt"
      ? "var(--dco-surface-alt)"
      : "var(--dco-surface)";
  const fg = isEmerald ? "var(--dco-on-emerald)" : "var(--dco-ink)";
  const goldBorder = isEmerald ? "var(--dco-on-emerald-gold)" : "var(--dco-gold)";
  const goldText = isEmerald ? "var(--dco-on-emerald-gold-ink)" : "var(--dco-gold-ink)";

  if (variant === "chamfered") {
    return (
      <div
        style={{ backgroundColor: goldBorder, ...style }}
        className={`dco-chamfer relative min-w-0 p-[1.5px] ${className}`}
        {...props}
      >
        <div
          style={{ backgroundColor: bg, color: fg }}
          className="dco-chamfer relative h-full w-full min-w-0 overflow-hidden p-[5px]"
        >
          <div
            style={{ borderColor: `color-mix(in srgb, ${goldBorder} 45%, transparent)` }}
            className="relative h-full w-full min-w-0 border px-4 py-5 sm:px-6 sm:py-6"
          >
            {sunburst ? <DcoSunburst variant="top" /> : null}
            {eyebrow ? (
              <div
                style={{ color: goldText }}
                className="dco-meta relative z-10 mb-3 text-center text-[10px] font-semibold"
              >
                ◆ {eyebrow} ◆
              </div>
            ) : null}
            <div className="relative z-10 min-w-0">{children}</div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        backgroundColor: bg,
        color: fg,
        borderColor: goldBorder,
        boxShadow: "var(--dco-card-shadow)",
        ...style,
      }}
      className={`relative min-w-0 overflow-hidden border p-1.5 ${className}`}
      {...props}
    >
      {/* Inset Second Architectural Hairline */}
      <div
        style={{
          borderColor: `color-mix(in srgb, ${goldBorder} 50%, transparent)`,
        }}
        className="relative h-full w-full min-w-0 border px-4 py-5 sm:px-6 sm:py-6"
      >
        {/* Stepped Architectural Corner Brackets */}
        {variant === "stepped" ? (
          <>
            <span
              aria-hidden="true"
              style={{ borderColor: goldBorder }}
              className="pointer-events-none absolute -top-px -left-px h-3.5 w-3.5 border-t-2 border-l-2"
            />
            <span
              aria-hidden="true"
              style={{ borderColor: goldBorder }}
              className="pointer-events-none absolute -top-px -right-px h-3.5 w-3.5 border-t-2 border-r-2"
            />
            <span
              aria-hidden="true"
              style={{ borderColor: goldBorder }}
              className="pointer-events-none absolute -bottom-px -left-px h-3.5 w-3.5 border-b-2 border-l-2"
            />
            <span
              aria-hidden="true"
              style={{ borderColor: goldBorder }}
              className="pointer-events-none absolute -right-px -bottom-px h-3.5 w-3.5 border-r-2 border-b-2"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: goldBorder }}
              className="pointer-events-none absolute top-1.5 left-1.5 h-1 w-1 rotate-45"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: goldBorder }}
              className="pointer-events-none absolute top-1.5 right-1.5 h-1 w-1 rotate-45"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: goldBorder }}
              className="pointer-events-none absolute bottom-1.5 left-1.5 h-1 w-1 rotate-45"
            />
            <span
              aria-hidden="true"
              style={{ backgroundColor: goldBorder }}
              className="pointer-events-none absolute right-1.5 bottom-1.5 h-1 w-1 rotate-45"
            />
          </>
        ) : null}

        {/* Symmetrical Triple-Stepped Pediment Crown */}
        {variant === "arch" ? (
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 flex -translate-x-1/2 flex-col items-center"
          >
            <span style={{ backgroundColor: goldBorder }} className="h-[2px] w-24" />
            <span
              style={{ backgroundColor: goldBorder }}
              className="mt-1 h-[1.5px] w-14 opacity-75"
            />
            <span style={{ backgroundColor: goldBorder }} className="mt-1 h-1.5 w-1.5 rotate-45" />
          </div>
        ) : null}

        {sunburst ? <DcoSunburst variant="top" /> : null}

        {eyebrow ? (
          <div
            style={{ color: goldText }}
            className="dco-meta relative z-10 mb-3 text-center text-[10px] font-semibold"
          >
            ◆ {eyebrow} ◆
          </div>
        ) : null}

        <div className="relative z-10 min-w-0">{children}</div>
      </div>
    </div>
  );
}

/**
 * 45° Chamfered Art Deco Button (Brushed Gold Foil / Gilded Outline / Chrysler Emerald).
 */
export type DcoButtonVariant = "foil" | "outline" | "emerald" | "ghost";

export interface DcoButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DcoButtonVariant;
  size?: "sm" | "md" | "lg";
  active?: boolean;
  loading?: boolean;
}

export function DcoButton({
  variant = "foil",
  size = "md",
  active = false,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: DcoButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-12 px-7 text-xs sm:text-[13px] gap-2"
        : "h-10 px-5 text-xs gap-2";

  const focusClass =
    "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)] disabled:cursor-not-allowed disabled:opacity-50";

  const spinner = loading ? (
    <span aria-hidden="true" className="inline-flex items-center gap-1">
      <span className="h-1.5 w-1.5 rotate-45 animate-pulse bg-current" />
      <span className="h-1.5 w-1.5 rotate-45 animate-pulse bg-current opacity-60" />
    </span>
  ) : null;

  if (variant === "foil") {
    return (
      <button
        type="button"
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        className={[
          "dco-chamfer-sm dco-gold-foil dco-focusable inline-flex cursor-pointer select-none items-center justify-center font-bold uppercase tracking-[0.16em] whitespace-nowrap",
          focusClass,
          sizeClass,
          className,
        ].join(" ")}
        style={{ fontFamily: "var(--dco-font-sans)", ...style }}
        {...props}
      >
        {spinner}
        {children}
      </button>
    );
  }

  if (variant === "emerald") {
    return (
      <button
        type="button"
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        style={{
          backgroundColor: "var(--dco-emerald)",
          color: "var(--dco-on-emerald)",
          borderColor: "var(--dco-on-emerald-gold)",
          fontFamily: "var(--dco-font-sans)",
          ...style,
        }}
        className={[
          "dco-focusable inline-flex cursor-pointer select-none items-center justify-center border font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-colors duration-300 hover:brightness-125",
          focusClass,
          sizeClass,
          className,
        ].join(" ")}
        {...props}
      >
        {spinner}
        {children}
      </button>
    );
  }

  if (variant === "ghost") {
    return (
      <button
        type="button"
        disabled={disabled || loading}
        aria-busy={loading || undefined}
        style={{
          color: active ? "var(--dco-gold-ink)" : "var(--dco-ink-secondary)",
          fontFamily: "var(--dco-font-sans)",
          ...style,
        }}
        className={[
          "dco-focusable inline-flex cursor-pointer select-none items-center justify-center border border-transparent font-semibold uppercase tracking-[0.15em] whitespace-nowrap transition-colors duration-200 hover:border-[var(--dco-border-subtle)] hover:text-[var(--dco-ink)]",
          focusClass,
          sizeClass,
          className,
        ].join(" ")}
        {...props}
      >
        {spinner}
        {children}
      </button>
    );
  }

  // Outline variant
  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        backgroundColor: active
          ? "color-mix(in srgb, var(--dco-gold) 18%, var(--dco-surface))"
          : "transparent",
        color: active ? "var(--dco-ink)" : "var(--dco-gold-ink)",
        borderColor: "var(--dco-gold)",
        fontFamily: "var(--dco-font-sans)",
        ...style,
      }}
      className={[
        "dco-focusable inline-flex cursor-pointer select-none items-center justify-center border font-semibold uppercase tracking-[0.16em] whitespace-nowrap transition-all duration-300 hover:bg-[color-mix(in_srgb,var(--dco-gold)_14%,transparent)]",
        focusClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {spinner}
      {children}
    </button>
  );
}

/**
 * Brushed-gold specular loading bar for stately concierge reservation & verification states.
 */
export function DcoLoadingBar({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <div className="flex items-center justify-between gap-2 text-[10px]">
          <span className="dco-meta truncate font-semibold text-[var(--dco-gold-ink)]">
            ◆ {label}
          </span>
          <span
            style={{ fontFamily: "var(--dco-font-mono)" }}
            className="shrink-0 font-semibold text-[var(--dco-ink-muted)]"
          >
            SYNC
          </span>
        </div>
      ) : null}
      <div className="h-1.5 w-full overflow-hidden border border-[var(--dco-border)] bg-[var(--dco-surface-alt)]">
        <span aria-hidden="true" className="dco-gold-foil dco-sheen-active block h-full w-full" />
      </div>
    </div>
  );
}

/**
 * Wide-tracked diamond-flanked Art Deco Badge.
 */
export function DcoBadge({
  tone = "outline",
  className = "",
  children,
}: {
  tone?: "foil" | "outline" | "emerald";
  className?: string;
  children: React.ReactNode;
}) {
  if (tone === "foil") {
    return (
      <span
        className={`dco-chamfer-sm dco-gold-foil dco-meta inline-flex items-center gap-1.5 px-3 py-1 text-[10px] font-bold whitespace-nowrap ${className}`}
      >
        {children}
      </span>
    );
  }

  if (tone === "emerald") {
    return (
      <span
        style={{
          backgroundColor: "var(--dco-emerald)",
          color: "var(--dco-on-emerald)",
          borderColor: "var(--dco-on-emerald-gold)",
        }}
        className={`dco-meta inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap ${className}`}
      >
        <span aria-hidden="true" className="text-[8px] text-[var(--dco-on-emerald-gold-ink)]">
          ◆
        </span>
        {children}
      </span>
    );
  }

  return (
    <span
      style={{
        borderColor: "var(--dco-border)",
        color: "var(--dco-gold-ink)",
        backgroundColor: "color-mix(in srgb, var(--dco-gold) 8%, transparent)",
      }}
      className={`dco-meta inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-semibold whitespace-nowrap ${className}`}
    >
      <span aria-hidden="true" className="text-[8px]">
        ◆
      </span>
      {children}
    </span>
  );
}

/**
 * Architectural Input with double-hairline gilded focus.
 */
export interface DcoInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  helper?: string;
  error?: string;
}

export function DcoInput({ label, helper, error, className = "", id, ...props }: DcoInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const feedbackId = `${inputId}-feedback`;
  const hasError = Boolean(error);

  return (
    <div className="min-w-0 w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="dco-meta block text-[10px] font-semibold text-[var(--dco-gold-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={hasError || undefined}
        aria-describedby={error || helper ? feedbackId : undefined}
        style={{
          backgroundColor: hasError ? "var(--dco-danger-bg)" : "var(--dco-surface-alt)",
          color: "var(--dco-ink)",
          borderColor: hasError ? "var(--dco-danger)" : "var(--dco-border)",
          fontFamily: "var(--dco-font-sans)",
        }}
        className={[
          "dco-focusable w-full min-w-0 border px-3.5 py-2.5 text-sm placeholder:text-[var(--dco-ink-muted)] transition-colors duration-300",
          "focus:border-[var(--dco-gold)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={feedbackId}
          role="alert"
          style={{ color: "var(--dco-danger-ink)" }}
          className="text-[11px] font-semibold"
        >
          ◆ {error}
        </p>
      ) : helper ? (
        <p id={feedbackId} className="text-[11px] text-[var(--dco-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Diamond-Detent Art Deco Switch.
 */
export function DcoSwitch({
  checked,
  onChange,
  ariaLabel,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--dco-emerald)" : "var(--dco-surface-alt)",
        borderColor: checked ? "var(--dco-on-emerald-gold)" : "var(--dco-border)",
      }}
      className="dco-focusable relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border p-1 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--dco-on-emerald-gold)" : "var(--dco-ink-muted)",
          transitionTimingFunction: "var(--dco-ease-curtain)",
        }}
        className={`block h-3.5 w-3.5 rotate-45 transition-transform duration-200 ${
          checked ? "translate-x-6" : "translate-x-0.5"
        }`}
      />
    </button>
  );
}

/* ==========================================================================
 * Interactive Primitives Lab (Default Scene Export)
 * ========================================================================== */

export default function ArtDecoPrimitivesDemo({
  locale = "zh",
}: {
  locale?: DcoLocale;
} = {}) {
  const isZh = locale === "zh";

  // 1. Frame Library Inspector State
  const [frameVariant, setFrameVariant] = React.useState<DcoFrameVariant>("stepped");
  const [frameSurface, setFrameSurface] = React.useState<DcoFrameSurface>("emerald");
  const [showSunburst, setShowSunburst] = React.useState(true);
  const [copiedCss, setCopiedCss] = React.useState(false);

  // 2. Controls Kit State
  const [gildedSheen, setGildedSheen] = React.useState(true);
  const [symmetryGrid, setSymmetryGrid] = React.useState(true);
  const [monogramInput, setMonogramInput] = React.useState("MAISON AURELIA · 1928");

  // 3. Iconography Spec State
  const [strokeCompare, setStrokeCompare] = React.useState<"deco" | "heavy">("deco");
  const [activeIcon, setActiveIcon] = React.useState("crown");

  // 4. Stately Curtain Motion Lab State
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);
  const [curtainIdx, setCurtainIdx] = React.useState(0);

  const cssSnippet =
    frameVariant === "chamfered"
      ? `clip-path: polygon(12px 0%, calc(100% - 12px) 0%, 100% 12px, 100% calc(100% - 12px), calc(100% - 12px) 100%, 12px 100%, 0% calc(100% - 12px), 0% 12px);`
      : frameVariant === "arch"
        ? `border: 1px solid var(--dco-gold); outline: 1px solid var(--dco-border-subtle); outline-offset: -6px;`
        : `border: 1px solid var(--dco-gold); box-shadow: inset 0 0 0 5px var(--dco-surface), inset 0 0 0 6px var(--dco-border);`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(cssSnippet).catch(() => {});
    }
    setCopiedCss(true);
    window.setTimeout(() => setCopiedCss(false), 1500);
  };

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const specIcons = [
    { id: "crown", label: isZh ? "冠冕" : "Crown", icon: Crown },
    { id: "diamond", label: isZh ? "菱钻" : "Facet", icon: Diamond },
    { id: "key", label: isZh ? "金钥" : "Keycard", icon: KeyRound },
    { id: "clock", label: isZh ? "时计" : "Caliber", icon: Clock },
    { id: "wine", label: isZh ? "沙龙" : "Salon", icon: Wine },
    { id: "bell", label: isZh ? "礼宾" : "Concierge", icon: Bell },
    { id: "compass", label: isZh ? "对称" : "Axis", icon: Compass },
    { id: "award", label: isZh ? "徽章" : "Seal", icon: Award },
  ];

  const emblemList: { kind: DcoEmblemKind; label: string }[] = [
    { kind: "sunburst", label: isZh ? "日光扇纹" : "Sunburst" },
    { kind: "spire", label: isZh ? "阶梯尖塔" : "Chrysler Spire" },
    { kind: "fan-arch", label: isZh ? "几何拱扇" : "Fan Arch" },
    { kind: "diamond-crest", label: isZh ? "菱形家徽" : "Diamond Crest" },
    { kind: "tourbillon", label: isZh ? "陀飞轮盘" : "Tourbillon" },
    { kind: "salon-key", label: isZh ? "沙龙金钥" : "Salon Key" },
  ];

  const curtainStages = isZh
    ? [
        {
          title: "第一幕 · 克莱斯勒沙龙",
          sub: "1928 · GRAND SALON",
          emblem: "sunburst" as DcoEmblemKind,
        },
        {
          title: "第二幕 · 精密制表工坊",
          sub: "CAL. 28-A · HOROLOGY",
          emblem: "tourbillon" as DcoEmblemKind,
        },
        {
          title: "第三幕 · 午夜香槟酒廊",
          sub: "SUITE 42 · CONSERVATORY",
          emblem: "fan-arch" as DcoEmblemKind,
        },
      ]
    : [
        {
          title: "ACT I · THE CHRYSLER SALON",
          sub: "1928 · GRAND ATRIUM",
          emblem: "sunburst" as DcoEmblemKind,
        },
        {
          title: "ACT II · HAUTE HORLOGERIE",
          sub: "CAL. 28-A · ATELIER",
          emblem: "tourbillon" as DcoEmblemKind,
        },
        {
          title: "ACT III · MIDNIGHT CONSERVATORY",
          sub: "SUITE 42 · CHAMPAGNE BAR",
          emblem: "fan-arch" as DcoEmblemKind,
        },
      ];

  const currentCurtain = curtainStages[curtainIdx % curtainStages.length];

  return (
    <div className="dco-canvas min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-9">
        {/* Symmetrical Marquee Header */}
        <header className="relative overflow-hidden border-b border-[var(--dco-border)] pb-8 text-center">
          <DcoSunburst variant="top" intensity={0.9} />
          <div className="relative z-10 mx-auto max-w-3xl space-y-3.5">
            <div className="flex justify-center">
              <DcoMark className="h-11 w-11" />
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <DcoBadge tone="outline">TN-THEME-014 · ART DECO</DcoBadge>
              <DcoBadge tone="emerald">CHRYSLER EMERALD & GOLD</DcoBadge>
            </div>
            <h1
              style={{ fontFamily: "var(--dco-font-display)" }}
              className="text-3xl font-semibold tracking-[0.06em] sm:text-5xl"
            >
              {isZh ? "装饰艺术几何原语实验室" : "ART DECO PRIMITIVES & ORNAMENT LAB"}
            </h1>
            <p className="mx-auto max-w-2xl text-sm leading-relaxed text-[var(--dco-ink-secondary)]">
              {isZh
                ? "1920 年代奢华几何的数字建筑语法：双线阶梯折角画框、45° 切角牌匾、放射日光 SVG 背景、暗色香槟金与浅色古铜金双重 WCAG 对比校准，以及 480ms 庄重幕布展开动效。"
                : "1920s architectural luxury crafted for modern screens: double-line stepped & 45° chamfered frames, radial SVG sunburst backdrops, WCAG-calibrated dark champagne & light burnished gold tokens, and 480ms stately curtain reveals."}
            </p>
            <DcoDivider label={isZh ? "对称 · 秩序 · 鎏金" : "SYMMETRY · ORDER · GILD"} />
          </div>
        </header>

        {/* SECTION 1: Stepped & Chamfered Frame Library */}
        <DcoFrame
          variant="stepped"
          eyebrow={isZh ? "01 / 阶梯与切角建筑画框库" : "01 / STEPPED & CHAMFERED FRAME LIBRARY"}
          className="space-y-6"
        >
          <div className="grid gap-6 lg:grid-cols-12">
            {/* Inspector Controls */}
            <div className="min-w-0 space-y-5 lg:col-span-5">
              <div className="space-y-2">
                <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                  {isZh ? "画框几何形制 (Frame Geometry)" : "Architectural Geometry"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "stepped", zh: "双线阶梯", en: "Stepped" },
                      { id: "chamfered", zh: "45° 切角", en: "Chamfered" },
                      { id: "arch", zh: "山花拱冠", en: "Pediment" },
                    ] as const
                  ).map((item) => (
                    <DcoButton
                      key={item.id}
                      size="sm"
                      variant={frameVariant === item.id ? "foil" : "outline"}
                      active={frameVariant === item.id}
                      onClick={() => setFrameVariant(item.id)}
                    >
                      {isZh ? item.zh : item.en}
                    </DcoButton>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="dco-meta text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                  {isZh ? "基底材质 (Surface Register)" : "Surface Register"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "emerald", zh: "祖母绿", en: "Emerald" },
                      { id: "velvet", zh: "石板/象牙", en: "Surface" },
                      { id: "alt", zh: "内凹岩面", en: "Recessed" },
                    ] as const
                  ).map((s) => (
                    <DcoButton
                      key={s.id}
                      size="sm"
                      variant={frameSurface === s.id ? "emerald" : "outline"}
                      active={frameSurface === s.id}
                      onClick={() => setFrameSurface(s.id)}
                    >
                      {isZh ? s.zh : s.en}
                    </DcoButton>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-between gap-3 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] px-3.5 py-2.5">
                <span className="text-xs font-semibold">
                  {isZh ? "启用放射日光 SVG 背景 (Sunburst)" : "Sunburst Radial SVG Backdrop"}
                </span>
                <DcoSwitch
                  checked={showSunburst}
                  onChange={setShowSunburst}
                  ariaLabel="Toggle sunburst backdrop"
                />
              </div>

              {/* Copyable CSS Snippet */}
              <div className="flex min-w-0 items-center justify-between gap-2 border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] px-3 py-2">
                <code
                  style={{ fontFamily: "var(--dco-font-mono)" }}
                  className="min-w-0 flex-1 truncate text-[11px] text-[var(--dco-ink)]"
                >
                  {cssSnippet}
                </code>
                <DcoButton size="sm" variant="foil" onClick={handleCopy}>
                  <DcoIcon icon={copiedCss ? Check : Copy} size="xs" />
                  {copiedCss ? (isZh ? "已复制" : "COPIED") : isZh ? "复制" : "COPY"}
                </DcoButton>
              </div>
            </div>

            {/* Live Architectural Frame Specimen */}
            <div className="min-w-0 lg:col-span-7">
              <DcoFrame
                variant={frameVariant}
                surface={frameSurface}
                sunburst={showSunburst}
                eyebrow={
                  frameVariant === "chamfered"
                    ? "CHAMFERED OCTAGON PLAQUE · 45°"
                    : frameVariant === "arch"
                      ? "TRIPLE-STEPPED PEDIMENT ARCH"
                      : "DOUBLE-LINE STEPPED ZIGGURAT"
                }
                className="flex min-h-[250px] flex-col items-center justify-center text-center"
              >
                <div className="mx-auto max-w-md space-y-3 py-3">
                  <div className="flex justify-center">
                    <DcoEmblem
                      kind={
                        frameVariant === "arch"
                          ? "fan-arch"
                          : frameVariant === "chamfered"
                            ? "diamond-crest"
                            : "spire"
                      }
                      className="h-14 w-14"
                    />
                  </div>
                  <h2
                    style={{ fontFamily: "var(--dco-font-display)" }}
                    className="text-2xl font-semibold tracking-[0.08em] sm:text-3xl"
                  >
                    {isZh ? "奥瑞利亚大沙龙 · 1928" : "MAISON AURELIA · 1928"}
                  </h2>
                  <p
                    style={{
                      color:
                        frameSurface === "emerald"
                          ? "var(--dco-on-emerald-muted)"
                          : "var(--dco-ink-secondary)",
                    }}
                    className="text-xs leading-relaxed sm:text-sm"
                  >
                    {isZh
                      ? "外框与内线构成建筑浮雕般的双层韵律，搭配菱形角钉与对称轴线，取代千篇一律的圆角卡片。"
                      : "Dual-hairline moldings, beveled 45° chamfers, and central symmetry replace generic rounded cards with architectural permanence."}
                  </p>
                  <div className="pt-1">
                    <DcoButton size="sm" variant="foil">
                      <DcoIcon icon={Sparkles} size="xs" />
                      {isZh ? "探索沙龙礼遇" : "ENTER THE SALON"}
                    </DcoButton>
                  </div>
                </div>
              </DcoFrame>
            </div>
          </div>
        </DcoFrame>

        {/* SECTION 2: Brushed Gold Foil vs Matte Token Matrix & Controls */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Foil vs Matte Token Matrix */}
          <DcoFrame
            variant="stepped"
            eyebrow={
              isZh ? "02 / 拉丝金箔与建筑哑光令牌" : "02 / BRUSHED GOLD FOIL VS MATTE TOKENS"
            }
            className="space-y-4 lg:col-span-6"
          >
            {/* Brushed Gold Foil Specimen Banner */}
            <div className="dco-chamfer-sm dco-gold-foil flex flex-wrap items-center justify-between gap-2 px-4 py-3">
              <div>
                <div className="dco-meta text-[10px] font-bold">
                  {isZh ? "拉丝香槟金箔 · BRUSHED FOIL" : "BRUSHED CHAMPAGNE FOIL"}
                </div>
                <div
                  style={{ fontFamily: "var(--dco-font-display)" }}
                  className="text-sm font-bold tracking-wider"
                >
                  #C8A035 → #F3D98B → #D4AF37
                </div>
              </div>
              <span
                style={{ fontFamily: "var(--dco-font-mono)" }}
                className="border border-[var(--dco-on-gold-rule)] bg-[var(--dco-on-gold-chip)] px-2 py-0.5 text-[10px] font-bold"
              >
                AAA 9.1:1 ON FOIL
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
              {[
                {
                  name: isZh ? "克莱斯勒绿" : "Chrysler Emerald",
                  hex: "#09221d",
                  bg: "var(--dco-emerald)",
                  fg: "var(--dco-on-emerald)",
                },
                {
                  name: isZh ? "午夜黑曜石" : "Midnight Onyx",
                  hex: "#0d0f12",
                  bg: "var(--dco-onyx)",
                  fg: "var(--dco-on-emerald)",
                },
                {
                  name: isZh ? "面板基底" : "Panel Surface",
                  hex: "#141b1a",
                  bg: "var(--dco-surface)",
                  fg: "var(--dco-ink)",
                },
                {
                  name: isZh ? "香槟金" : "Champagne Gold",
                  hex: "#d4af37",
                  bg: "var(--dco-on-emerald-gold)",
                  fg: "var(--dco-onyx)",
                },
                {
                  name: isZh ? "内凹岩面" : "Recessed Surface",
                  hex: "#ebe2ce",
                  bg: "var(--dco-surface-alt)",
                  fg: "var(--dco-ink)",
                },
                {
                  name: isZh ? "结构金线" : "Structural Gold",
                  hex: "#a88022",
                  bg: "var(--dco-gold)",
                  fg: "var(--dco-on-gold)",
                },
              ].map((sw) => (
                <div
                  key={sw.hex}
                  style={{ backgroundColor: sw.bg, color: sw.fg }}
                  className="min-w-0 border border-[var(--dco-border)] p-3"
                >
                  <div
                    style={{ fontFamily: "var(--dco-font-mono)" }}
                    className="text-[10px] font-semibold"
                  >
                    {sw.hex.toUpperCase()}
                  </div>
                  <div className="mt-1 truncate text-xs font-semibold">{sw.name}</div>
                </div>
              ))}
            </div>

            <p className="border-t border-[var(--dco-border-subtle)] pt-3 text-xs leading-relaxed text-[var(--dco-ink-secondary)]">
              {isZh
                ? "对比度红线：暗色模式采用明亮香槟金（#d4af37 / #e8c968）；浅色大宴奶油白模式自动切换深沉古铜金（#7a580e 文字 / #9a731c 边框），保证小号宽字距元数据同样通过 WCAG AA+。"
                : "Contrast law: Dark mode uses luminous Champagne Gold (#d4af37 / #e8c968); Light Ballroom Cream switches small labels to Burnished Antique Gold (#7a580e, 5.8:1 AA+) so metadata stays razor-sharp."}
            </p>
          </DcoFrame>

          {/* Controls Kit */}
          <DcoFrame
            variant="stepped"
            eyebrow={isZh ? "03 / 切角控件与菱形棘轮开关" : "03 / CHAMFERED CONTROLS & DETENT KIT"}
            className="flex flex-col justify-between space-y-5 lg:col-span-6"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2.5">
                <DcoButton variant="foil">
                  <DcoIcon icon={Crown} size="xs" />
                  {isZh ? "尊享预约" : "RESERVE BOX"}
                </DcoButton>
                <DcoButton variant="emerald" loading>
                  {isZh ? "核验席位" : "VERIFYING"}
                </DcoButton>
                <DcoButton variant="outline" disabled>
                  {isZh ? "已售罄" : "LOCKED"}
                </DcoButton>
              </div>

              <DcoLoadingBar
                label={isZh ? "大剧院礼宾席位实时同步中" : "Syncing Grand Theater Box Ledger"}
              />

              <div className="space-y-3 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] p-3.5">
                <div className="flex items-center justify-between gap-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">
                      {isZh ? "拉丝金箔光泽掠映 (Gilded Sheen)" : "Brushed Foil Specular Sheen"}
                    </div>
                    <div className="text-[11px] text-[var(--dco-ink-muted)]">
                      {isZh
                        ? "悬停时 720ms 缓慢扫过香槟高光"
                        : "Subtle 720ms metallic sweep across primary plaques"}
                    </div>
                  </div>
                  <DcoSwitch
                    checked={gildedSheen}
                    onChange={setGildedSheen}
                    ariaLabel="Gilded sheen"
                  />
                </div>
                <div className="flex items-center justify-between gap-3 border-t border-[var(--dco-border-subtle)] pt-3">
                  <div className="min-w-0">
                    <div className="text-xs font-semibold">
                      {isZh ? "中心对称排布网格 (Bilateral Axis)" : "Symmetrical Marquee Alignment"}
                    </div>
                    <div className="text-[11px] text-[var(--dco-ink-muted)]">
                      {isZh
                        ? "主标题与章节分隔符沿中轴严格对齐"
                        : "Lock marquee headings & diamond dividers to center axis"}
                    </div>
                  </div>
                  <DcoSwitch
                    checked={symmetryGrid}
                    onChange={setSymmetryGrid}
                    ariaLabel="Symmetry grid"
                  />
                </div>
              </div>

              <DcoInput
                label={isZh ? "沙龙铭牌镌刻文字 (Engraved Marquee)" : "Engraved Marquee Title"}
                value={monogramInput}
                onChange={(e) => setMonogramInput(e.target.value)}
                error={
                  monogramInput.trim().length < 4
                    ? isZh
                      ? "铭牌文字至少 4 位字符方可镌刻"
                      : "Engraved title must be at least 4 characters"
                    : undefined
                }
                helper={
                  isZh
                    ? "清空至 3 字以内即可预览报错态边框与 role=alert 提示。"
                    : "Shorten below 4 characters to preview validation alert state."
                }
              />
            </div>

            <div className="border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] px-3.5 py-2.5 text-center">
              <span
                style={{ fontFamily: "var(--dco-font-display)" }}
                className="block truncate text-xs font-semibold tracking-[0.22em] text-[var(--dco-gold-ink)] uppercase"
              >
                ◆ {monogramInput || "MAISON AURELIA · 1928"} ◆
              </span>
            </div>
          </DcoFrame>
        </section>

        {/* SECTION 3: 1.25px Geometric Diamond Icons & 6 Sunburst Emblems */}
        <DcoFrame
          variant="arch"
          eyebrow={
            isZh
              ? "04 / 1.25px 几何菱形图标与 6 枚日光徽章"
              : "04 / 1.25PX GEOMETRIC ICONS & 6 SUNBURST EMBLEMS"
          }
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-xs leading-relaxed text-[var(--dco-ink-secondary)]">
              {isZh
                ? "精雕 1.25px 纤细几何线条与表盘玑镂刻纹同源，嵌入旋转 45° 的菱形徽框内，避免粗笨线条破坏奢华比例。"
                : "Precision 1.25px hairline strokes mirror watchmaker guilloché engravings and double-line moldings — preserving architectural poise."}
            </p>
            <div className="flex flex-wrap gap-2">
              <DcoButton
                size="sm"
                variant={strokeCompare === "deco" ? "foil" : "outline"}
                onClick={() => setStrokeCompare("deco")}
              >
                1.25px {isZh ? "装饰艺术标准" : "Deco Hairline"}
              </DcoButton>
              <DcoButton
                size="sm"
                variant={strokeCompare === "heavy" ? "emerald" : "outline"}
                onClick={() => setStrokeCompare("heavy")}
              >
                2.4px {isZh ? "过粗对比" : "Too Heavy"}
              </DcoButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid min-w-0 grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {specIcons.map((item) => {
                const selected = activeIcon === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => setActiveIcon(item.id)}
                    style={{
                      backgroundColor: selected ? "var(--dco-emerald)" : "var(--dco-surface-alt)",
                      color: selected ? "var(--dco-on-emerald)" : "var(--dco-ink)",
                      borderColor: selected
                        ? "var(--dco-on-emerald-gold)"
                        : "var(--dco-border-subtle)",
                    }}
                    className="dco-focusable flex min-w-0 cursor-pointer flex-col items-center gap-2.5 border p-3.5 transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--dco-gold-hi)]"
                  >
                    <span
                      style={{
                        borderColor: selected ? "var(--dco-on-emerald-gold)" : "var(--dco-border)",
                      }}
                      className="flex h-9 w-9 items-center justify-center border"
                    >
                      <DcoIcon
                        icon={item.icon}
                        size="md"
                        strokeWidth={strokeCompare === "deco" ? 1.25 : 2.4}
                        className={
                          selected
                            ? "text-[var(--dco-on-emerald-gold-ink)]"
                            : "text-[var(--dco-gold-ink)]"
                        }
                      />
                    </span>
                    <span className="dco-meta text-[10px] font-semibold">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="min-w-0 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] p-4 lg:col-span-5">
              <div className="dco-meta mb-3 text-center text-[10px] font-semibold text-[var(--dco-gold-ink)]">
                ◆ {isZh ? "6 枚 Clean-Room 建筑纹章" : "6 CLEAN-ROOM DECO EMBLEMS"} ◆
              </div>
              <div className="grid grid-cols-3 gap-2.5">
                {emblemList.map((em) => (
                  <div
                    key={em.kind}
                    className="flex min-w-0 flex-col items-center gap-1.5 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface)] p-2.5 text-center"
                  >
                    <DcoEmblem kind={em.kind} className="h-11 w-11" />
                    <span className="truncate text-[10px] font-semibold text-[var(--dco-ink-secondary)]">
                      {em.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </DcoFrame>

        {/* SECTION 4: Stately Curtain Motion Lab */}
        <DcoFrame
          variant="stepped"
          eyebrow={isZh ? "05 / 480ms 庄重幕布展开动效赛道" : "05 / STATELY CURTAIN MOTION LAB"}
          className="space-y-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="max-w-xl text-xs leading-relaxed text-[var(--dco-ink-secondary)]">
              {isZh
                ? "奢华从不仓促弹跳：采用 480ms cubic-bezier(0.25, 0.8, 0.25, 1) 从中轴优雅揭幕，金属按钮则以 720ms 缓慢扫过香槟高光。"
                : "Luxury never bounces nervously: panels unfurl along the central axis in 480ms cubic-bezier(0.25, 0.8, 0.25, 1) while brushed foil glides smoothly."}
            </p>
            <div className="flex flex-wrap gap-2">
              <DcoButton
                size="sm"
                variant={slowMo ? "emerald" : "outline"}
                onClick={() => setSlowMo((s) => !s)}
              >
                {slowMo ? "0.35× SLOW-MO ON" : "0.35× SLOW-MO"}
              </DcoButton>
              <DcoButton size="sm" variant="foil" onClick={replayRace}>
                <DcoIcon icon={RotateCcw} size="xs" />
                {isZh ? "重播幕布" : "REPLAY"}
              </DcoButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Motion Curves */}
            <div key={raceRun} className="min-w-0 space-y-3 lg:col-span-7">
              {[
                {
                  name: isZh
                    ? "庄重幕布展开 (--dco-ease-curtain)"
                    : "Stately Curtain Reveal (--dco-ease-curtain)",
                  meta: "480ms · cubic-bezier(0.25, 0.8, 0.25, 1)",
                  dur: 480,
                  ease: "cubic-bezier(0.25, 0.8, 0.25, 1)",
                },
                {
                  name: isZh
                    ? "鎏金掠光扫映 (--dco-ease-gild)"
                    : "Gilded Foil Sweep (--dco-ease-gild)",
                  meta: "720ms · cubic-bezier(0.33, 1, 0.68, 1)",
                  dur: 720,
                  ease: "cubic-bezier(0.33, 1, 0.68, 1)",
                },
                {
                  name: isZh ? "菱形表冠棘轮 (Crown Detent)" : "Diamond Crown Detent",
                  meta: "240ms · cubic-bezier(0.25, 0.8, 0.25, 1)",
                  dur: 240,
                  ease: "cubic-bezier(0.25, 0.8, 0.25, 1)",
                },
              ].map((tr) => (
                <div
                  key={tr.name}
                  className="min-w-0 space-y-1.5 border border-[var(--dco-border-subtle)] bg-[var(--dco-surface-alt)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold">{tr.name}</span>
                    <span
                      style={{ fontFamily: "var(--dco-font-mono)" }}
                      className="text-[10px] text-[var(--dco-gold-ink)]"
                    >
                      {tr.meta}
                    </span>
                  </div>
                  <div className="relative h-7 w-full overflow-hidden border border-[var(--dco-border)] bg-[var(--dco-surface)] p-1">
                    <div
                      style={{
                        transitionProperty: "transform",
                        transitionDuration: `${tr.dur * (slowMo ? 2.8 : 1)}ms`,
                        transitionTimingFunction: tr.ease,
                        transform: raceOn ? "translateX(calc(100% - 26px))" : "translateX(0%)",
                      }}
                      className="flex h-full w-full items-center"
                    >
                      <span className="dco-gold-foil block h-4 w-4 rotate-45 border border-[var(--dco-on-gold-rule)]" />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Curtain Reveal Stage */}
            <div className="min-w-0 lg:col-span-5">
              <DcoFrame
                variant="chamfered"
                surface="emerald"
                sunburst
                className="flex h-full flex-col items-center justify-center text-center"
              >
                <div key={curtainIdx} className="dco-curtain-enter space-y-3 py-2">
                  <div className="flex justify-center">
                    <DcoEmblem kind={currentCurtain.emblem} className="h-12 w-12" />
                  </div>
                  <div className="dco-meta text-[10px] text-[var(--dco-on-emerald-gold-ink)]">
                    {currentCurtain.sub}
                  </div>
                  <div
                    style={{ fontFamily: "var(--dco-font-display)" }}
                    className="text-lg font-semibold tracking-wider text-[var(--dco-on-emerald)]"
                  >
                    {currentCurtain.title}
                  </div>
                </div>
                <div className="mt-4">
                  <DcoButton size="sm" variant="foil" onClick={() => setCurtainIdx((i) => i + 1)}>
                    <DcoIcon icon={Calendar} size="xs" />
                    {isZh ? "切换下一幕揭幕" : "UNFURL NEXT ACT"}
                  </DcoButton>
                </div>
              </DcoFrame>
            </div>
          </div>

          {/* Do / Don't Guardrails */}
          <div className="grid gap-4 text-xs sm:grid-cols-2">
            <div className="min-w-0 space-y-1.5 border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] p-4">
              <div className="dco-meta flex items-center gap-1.5 text-[10px] font-bold text-[var(--dco-gold-ink)]">
                <DcoIcon icon={Shield} size="xs" />
                {isZh ? "✓ 装饰艺术建筑准则 (DO)" : "✓ ART DECO CRAFT LAW (DO)"}
              </div>
              <p className="leading-relaxed text-[var(--dco-ink-secondary)]">
                {isZh
                  ? "坚持双线阶梯/45°切角几何、对称居中大标题（Cinzel + Noto Sans SC 无宋体）、0.22em 宽字距元数据，并在浅色奶油底上严格使用深古铜金（#7a580e）保障 AA+ 清晰度。"
                  : "Enforce stepped & 45° chamfered moldings, symmetrical Cinzel + Noto Sans SC headlines (zero Songti), 0.22em tracked metadata, and high-contrast Burnished Gold (#7a580e) on Light Cream."}
              </p>
            </div>
            <div className="min-w-0 space-y-1.5 border border-[var(--dco-border)] bg-[var(--dco-surface-alt)] p-4">
              <div className="dco-meta text-[10px] font-bold text-[var(--dco-gold-ink)]">
                {isZh ? "✕ 严禁廉价退化 (DON'T)" : "✕ ANTI-SLOP REDLINES (DON'T)"}
              </div>
              <p className="leading-relaxed text-[var(--dco-ink-secondary)]">
                {isZh
                  ? "严禁在奶油白背景上用浅黄香槟金写小字导致对比失焦，严禁使用圆胖胶囊按钮与弹簧果冻动效，严禁在中文标题末尾写 bare serif 退化成宋体。"
                  : "Never put pale yellow gold text on light cream, never use bubbly pill buttons or rubbery spring bounce, and never fall back Chinese headings to bare serif/Songti."}
              </p>
            </div>
          </div>
        </DcoFrame>
      </div>
    </div>
  );
}

export { ArtDecoPrimitivesDemo };
