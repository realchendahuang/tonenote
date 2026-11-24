import {
  AlertTriangle,
  CheckCircle2,
  Cloud,
  Download,
  Gamepad2,
  HardDrive,
  Info,
  Play,
  RefreshCw,
  Search,
  Sparkles,
  Trophy,
  Wifi,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room EmeraldNexusMark geometric console emblem (zero Microsoft/Xbox trademarks).
 */
export function EmeraldNexusMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <circle
        cx="14"
        cy="14"
        r="12.5"
        fill="var(--xbx-surface-elevated)"
        stroke="var(--xbx-border-strong)"
        strokeWidth="1.2"
      />
      <path
        d="M8.2 9.4C10.9 11.4 13.8 14.2 19.8 18.6"
        stroke="var(--xbx-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M19.8 9.4C17.1 11.4 14.2 14.2 8.2 18.6"
        stroke="var(--xbx-primary)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="2.2" fill="var(--xbx-ink)" />
    </svg>
  );
}

export type XbxGameArtId =
  | "starfall"
  | "apex-tarmac"
  | "cinderborn"
  | "solstice"
  | "vanguard-zero"
  | "emerald-drift";

/**
 * Clean-room living-room AAA game cover & dynamic dashboard art for Xbox Fluent tiles.
 */
export function XbxGameArt({
  artId,
  className = "h-full w-full",
}: {
  artId: XbxGameArtId;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  return (
    <svg
      viewBox="0 0 320 180"
      preserveAspectRatio="xMidYMid slice"
      className={`block ${className}`}
      aria-hidden="true"
    >
      {artId === "starfall" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#091f14" />
              <stop offset="52%" stopColor="#104e2a" />
              <stop offset="100%" stopColor="#0d2538" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="242" cy="52" r="38" fill="#52c443" opacity="0.22" />
          <ellipse
            cx="172"
            cy="92"
            rx="126"
            ry="32"
            transform="rotate(-12 172 92)"
            stroke="#80e872"
            strokeWidth="3"
            fill="none"
            opacity="0.72"
          />
          <path
            d="M0 132 L84 82 L166 118 L244 74 L320 108 L320 180 L0 180 Z"
            fill="#0d110e"
            opacity="0.84"
          />
          <circle cx="88" cy="40" r="2.2" fill="#f3f5f3" opacity="0.8" />
          <circle cx="284" cy="28" r="2" fill="#80e872" opacity="0.9" />
        </>
      )}
      {artId === "apex-tarmac" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#26140f" />
              <stop offset="55%" stopColor="#4c2313" />
              <stop offset="100%" stopColor="#12141a" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <path
            d="M-12 162 Q132 76 332 108"
            stroke="#f2b824"
            strokeWidth="5"
            fill="none"
            opacity="0.85"
          />
          <path
            d="M-12 174 Q146 94 332 124"
            stroke="#ffffff"
            strokeWidth="1.5"
            fill="none"
            opacity="0.45"
          />
          <polygon points="82,118 176,84 242,98 148,130" fill="#101010" />
          <polygon points="108,108 176,88 214,96 146,115" fill="#f2b824" />
        </>
      )}
      {artId === "cinderborn" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#1b1428" />
              <stop offset="56%" stopColor="#3c1d2e" />
              <stop offset="100%" stopColor="#101014" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="160" cy="72" r="40" fill="#f97316" opacity="0.28" />
          <path d="M52 180 L94 82 L160 36 L226 82 L268 180 Z" fill="#101012" />
          <path d="M148 136 V96 A12 12 0 0 1 172 96 V136 Z" fill="#f2b824" opacity="0.82" />
        </>
      )}
      {artId === "solstice" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0c2238" />
              <stop offset="55%" stopColor="#174c78" />
              <stop offset="100%" stopColor="#0f1c2e" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <circle cx="192" cy="64" r="30" fill="#8ecfff" opacity="0.34" />
          <path
            d="M0 140 Q94 114 192 138 T320 128 L320 180 L0 180 Z"
            fill="#09131e"
            opacity="0.88"
          />
          <rect x="116" y="72" width="16" height="64" fill="#101820" />
          <circle cx="124" cy="68" r="10" fill="#4db2ff" />
        </>
      )}
      {artId === "vanguard-zero" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#121c16" />
              <stop offset="55%" stopColor="#1f3b28" />
              <stop offset="100%" stopColor="#101412" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <polygon
            points="108,162 140,62 180,62 212,162"
            fill="#0d110e"
            stroke="#52c443"
            strokeWidth="2"
          />
          <rect x="142" y="78" width="36" height="10" fill="#52c443" />
          <line
            x1="20"
            y1="150"
            x2="300"
            y2="150"
            stroke="#80e872"
            strokeWidth="1.5"
            opacity="0.35"
          />
        </>
      )}
      {artId === "emerald-drift" && (
        <>
          <defs>
            <linearGradient id={`${uid}-bg`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#0d1f26" />
              <stop offset="55%" stopColor="#0f4c45" />
              <stop offset="100%" stopColor="#101916" />
            </linearGradient>
          </defs>
          <rect width="320" height="180" fill={`url(#${uid}-bg)`} />
          <path d="M0 148 Q160 56 320 116" stroke="#52c443" strokeWidth="4" fill="none" />
          <path d="M0 162 Q160 80 320 132" stroke="#4db2ff" strokeWidth="2.5" fill="none" />
          <circle cx="220" cy="54" r="22" fill="#80e872" opacity="0.25" />
        </>
      )}
    </svg>
  );
}

export function XbxIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.9 : size === "sm" ? 1.85 : size === "lg" ? 1.7 : 1.8;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function XbxSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="xbx-spinner inline-block shrink-0 rounded-full border-[1.8px]"
      aria-hidden="true"
    />
  );
}

export type XbxButtonVariant =
  | "default"
  | "primary"
  | "emerald"
  | "gold"
  | "cloud"
  | "danger"
  | "ghost";

export function XbxButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: XbxButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: React.MouseEventHandler<HTMLButtonElement>;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const palette: Record<
    XbxButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    default: {
      bg: "var(--xbx-surface-elevated)",
      hoverBg: "var(--xbx-surface-hover)",
      fg: "var(--xbx-ink)",
      border: "var(--xbx-border-strong)",
    },
    primary: {
      bg: "var(--xbx-primary)",
      hoverBg: "var(--xbx-primary-hover)",
      fg: "var(--xbx-ink-on-primary)",
      border: "var(--xbx-primary)",
    },
    emerald: {
      bg: "var(--xbx-brand-emerald)",
      hoverBg: "var(--xbx-primary-hover)",
      fg: "var(--xbx-ink-on-emerald)",
      border: "var(--xbx-brand-emerald)",
    },
    gold: {
      bg: "var(--xbx-gold)",
      hoverBg: "var(--xbx-gold-hover)",
      fg: "var(--xbx-ink-on-gold)",
      border: "var(--xbx-gold)",
    },
    cloud: {
      bg: "var(--xbx-cloud)",
      hoverBg: "var(--xbx-cloud-hover)",
      fg: "var(--xbx-ink-on-cloud)",
      border: "var(--xbx-cloud)",
    },
    danger: {
      bg: "var(--xbx-danger)",
      hoverBg: "var(--xbx-danger-hover)",
      fg: "var(--xbx-ink-on-danger)",
      border: "var(--xbx-danger)",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--xbx-surface-hover)",
      fg: "var(--xbx-ink)",
      border: "transparent",
    },
  };

  const p = palette[variant];
  const height =
    size === "sm"
      ? "var(--xbx-control-h-sm)"
      : size === "lg"
        ? "var(--xbx-control-h-lg)"
        : "var(--xbx-control-h)";
  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-5 text-[14px]"
        : "px-3.5 text-[13px]";

  return (
    <button
      type={type}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      disabled={isDisabled}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height,
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: variant === "emerald" && hovered && !isDisabled ? "var(--xbx-ink-on-primary)" : p.fg,
        borderColor: p.border,
        borderRadius: "var(--xbx-radius-sm)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className={`xbx-motion xbx-focus inline-flex items-center justify-center gap-1.5 border font-bold whitespace-nowrap select-none active:scale-[0.99] ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <XbxSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

/**
 * Iconic Achievement Gamerscore (G) medallion pill.
 */
export function XbxGamerscorePill({
  score,
  delta,
  className = "",
}: {
  score: number;
  delta?: string;
  className?: string;
}) {
  return (
    <span
      style={{
        backgroundColor: "var(--xbx-gold-soft)",
        borderColor: "var(--xbx-border)",
        color: "var(--xbx-gold-ink)",
        borderRadius: "var(--xbx-radius-pill)",
        fontFamily: "var(--xbx-font-mono)",
      }}
      className={`xbx-tabular inline-flex items-center gap-1.5 border px-2.5 py-1 text-[12px] font-bold ${className}`}
    >
      <span
        style={{
          backgroundColor: "var(--xbx-gold)",
          color: "var(--xbx-ink-on-gold)",
          borderRadius: "var(--xbx-radius-pill)",
        }}
        className="inline-flex h-4 w-4 shrink-0 items-center justify-center text-[10px] font-black"
        aria-hidden="true"
      >
        G
      </span>
      <span>{score.toLocaleString()}</span>
      {delta ? (
        <span style={{ color: "var(--xbx-primary-ink)" }} className="text-[11px] font-extrabold">
          {delta}
        </span>
      ) : null}
    </span>
  );
}

export type XbxBadgeTone = "pass" | "quick" | "cloud" | "gold" | "danger" | "neutral";

export function XbxBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: XbxBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<XbxBadgeTone, { bg: string; fg: string; border: string }> = {
    pass: {
      bg: "var(--xbx-brand-emerald)",
      fg: "var(--xbx-ink-on-emerald)",
      border: "var(--xbx-brand-emerald)",
    },
    quick: {
      bg: "var(--xbx-primary-soft)",
      fg: "var(--xbx-primary-ink)",
      border: "var(--xbx-border)",
    },
    cloud: {
      bg: "var(--xbx-cloud-soft)",
      fg: "var(--xbx-cloud-ink)",
      border: "var(--xbx-border)",
    },
    gold: {
      bg: "var(--xbx-gold-soft)",
      fg: "var(--xbx-gold-ink)",
      border: "var(--xbx-border)",
    },
    danger: {
      bg: "var(--xbx-danger-soft)",
      fg: "var(--xbx-danger-ink)",
      border: "var(--xbx-border-danger)",
    },
    neutral: {
      bg: "var(--xbx-surface-elevated)",
      fg: "var(--xbx-ink-secondary)",
      border: "var(--xbx-border)",
    },
  };
  const s = styles[tone];

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--xbx-radius-xs)",
        fontFamily: "var(--xbx-font-mono)",
      }}
      className={`inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10.5px] font-bold tracking-[0.04em] uppercase ${className}`}
    >
      {children}
    </span>
  );
}

export function XbxPanel({
  title,
  subtitle,
  blade = false,
  headerRight,
  children,
  className = "",
}: {
  title?: string;
  subtitle?: string;
  blade?: boolean;
  headerRight?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <section
      style={{
        backgroundColor: blade ? "var(--xbx-surface-blade)" : "var(--xbx-surface)",
        borderColor: "var(--xbx-border)",
        borderRadius: "var(--xbx-radius-lg)",
        boxShadow: blade ? "var(--xbx-shadow-blade)" : "var(--xbx-shadow-card)",
      }}
      className={`border p-4 sm:p-5 ${className}`}
    >
      {title || headerRight ? (
        <div
          style={{ borderBottomColor: "var(--xbx-divider)" }}
          className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b pb-3"
        >
          <div className="min-w-0">
            {title ? (
              <h2
                style={{
                  color: "var(--xbx-ink)",
                  fontFamily: "var(--xbx-font-display)",
                }}
                className="text-[16px] leading-[1.2] font-bold sm:text-[17px]"
              >
                {title}
              </h2>
            ) : null}
            {subtitle ? (
              <p style={{ color: "var(--xbx-ink-muted)" }} className="mt-0.5 text-[12px]">
                {subtitle}
              </p>
            ) : null}
          </div>
          {headerRight ? <div className="shrink-0">{headerRight}</div> : null}
        </div>
      ) : null}
      {children}
    </section>
  );
}

export function XbxGuideTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel = "Console Guide sections",
}: {
  tabs: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--xbx-surface-elevated)",
        borderColor: "var(--xbx-border)",
        borderRadius: "var(--xbx-radius-md)",
      }}
      className="flex flex-wrap items-center gap-1 border p-1"
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              backgroundColor: active ? "var(--xbx-primary-soft)" : "transparent",
              color: active ? "var(--xbx-primary-ink)" : "var(--xbx-ink-secondary)",
              borderColor: active ? "var(--xbx-border-focus)" : "transparent",
              borderRadius: "var(--xbx-radius-sm)",
            }}
            className="xbx-motion xbx-focus inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[12.5px] font-bold"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{ fontFamily: "var(--xbx-font-mono)" }}
                className="xbx-tabular text-[11px]"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export type XbxGlyphButton = "A" | "B" | "X" | "Y" | "LB" | "RB" | "MENU";

export function XbxGlyph({ button }: { button: XbxGlyphButton }) {
  const isPill = button === "LB" || button === "RB" || button === "MENU";
  const glyphColors: Record<XbxGlyphButton, { bg: string; fg: string }> = {
    A: { bg: "var(--xbx-brand-emerald)", fg: "var(--xbx-ink-on-emerald)" },
    B: { bg: "var(--xbx-danger)", fg: "var(--xbx-ink-on-danger)" },
    X: { bg: "var(--xbx-cloud)", fg: "var(--xbx-ink-on-cloud)" },
    Y: { bg: "var(--xbx-gold)", fg: "var(--xbx-ink-on-gold)" },
    LB: { bg: "var(--xbx-surface-elevated)", fg: "var(--xbx-ink)" },
    RB: { bg: "var(--xbx-surface-elevated)", fg: "var(--xbx-ink)" },
    MENU: { bg: "var(--xbx-surface-elevated)", fg: "var(--xbx-ink)" },
  };
  const g = glyphColors[button];

  return (
    <span
      style={{
        backgroundColor: g.bg,
        color: g.fg,
        borderColor: isPill ? "var(--xbx-border-strong)" : "transparent",
        borderRadius: isPill ? "var(--xbx-radius-xs)" : "var(--xbx-radius-pill)",
        fontFamily: "var(--xbx-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center justify-center border font-black ${
        isPill ? "h-5 px-1.5 text-[9.5px]" : "h-5 w-5 text-[10.5px]"
      }`}
      aria-hidden="true"
    >
      {button === "MENU" ? "≡" : button}
    </span>
  );
}

export function XbxPromptBar({
  prompts,
  rightMeta,
}: {
  prompts: Array<{ button: XbxGlyphButton; label: string; onClick?: () => void }>;
  rightMeta?: React.ReactNode;
}) {
  return (
    <footer
      style={{
        backgroundColor: "var(--xbx-surface)",
        borderColor: "var(--xbx-border)",
        borderRadius: "var(--xbx-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-3 border px-3.5 py-2.5"
    >
      <div className="flex flex-wrap items-center gap-3">
        {prompts.map((item) =>
          item.onClick ? (
            <button
              key={`${item.button}-${item.label}`}
              type="button"
              onClick={item.onClick}
              style={{ color: "var(--xbx-ink)" }}
              className="xbx-motion xbx-focus inline-flex cursor-pointer items-center gap-1.5 rounded px-1 py-0.5 text-[12px] font-semibold"
            >
              <XbxGlyph button={item.button} />
              <span>{item.label}</span>
            </button>
          ) : (
            <span
              key={`${item.button}-${item.label}`}
              style={{ color: "var(--xbx-ink-secondary)" }}
              className="inline-flex items-center gap-1.5 text-[12px] font-semibold"
            >
              <XbxGlyph button={item.button} />
              <span>{item.label}</span>
            </span>
          )
        )}
      </div>
      {rightMeta ? (
        <div
          style={{
            color: "var(--xbx-ink-muted)",
            fontFamily: "var(--xbx-font-mono)",
          }}
          className="xbx-tabular flex flex-wrap items-center gap-2 text-[11px]"
        >
          {rightMeta}
        </div>
      ) : null}
    </footer>
  );
}

export function XbxStatTile({
  label,
  value,
  sublabel,
  accent = "emerald",
}: {
  label: string;
  value: string;
  sublabel?: string;
  accent?: "emerald" | "gold" | "cloud";
}) {
  const colorMap = {
    emerald: "var(--xbx-primary-ink)",
    gold: "var(--xbx-gold-ink)",
    cloud: "var(--xbx-cloud-ink)",
  };
  return (
    <div
      style={{
        backgroundColor: "var(--xbx-surface-elevated)",
        borderColor: "var(--xbx-border)",
        borderRadius: "var(--xbx-radius-md)",
      }}
      className="min-w-0 border p-3"
    >
      <div
        style={{ color: "var(--xbx-ink-muted)" }}
        className="text-[11px] font-semibold uppercase"
      >
        {label}
      </div>
      <div
        style={{
          color: "var(--xbx-ink)",
          fontFamily: "var(--xbx-font-mono)",
        }}
        className="xbx-tabular mt-1 text-[20px] leading-none font-bold"
      >
        {value}
      </div>
      {sublabel ? (
        <div
          style={{
            color: colorMap[accent],
            fontFamily: "var(--xbx-font-mono)",
          }}
          className="xbx-tabular mt-1 text-[11px] font-semibold"
        >
          {sublabel}
        </div>
      ) : null}
    </div>
  );
}

export function XbxInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  error,
  helperText,
  leftIcon,
  disabled = false,
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  type?: string;
  error?: string | null;
  helperText?: string;
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}) {
  const errorId = `${id}-err`;
  const helpId = `${id}-help`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label
          htmlFor={id}
          style={{ color: "var(--xbx-ink)" }}
          className="block text-[12.5px] font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          height: "var(--xbx-control-h)",
          backgroundColor: "var(--xbx-surface-inset)",
          borderColor: error ? "var(--xbx-danger)" : "var(--xbx-border-strong)",
          borderRadius: "var(--xbx-radius-sm)",
        }}
        className={`xbx-input-shell flex items-center gap-2 border px-3 ${
          error ? "xbx-input-error" : ""
        } ${disabled ? "opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--xbx-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={error ? errorId : helperText ? helpId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ color: "var(--xbx-ink)" }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--xbx-danger-ink)" }}
          className="flex items-center gap-1.5 text-[12px] font-medium"
        >
          <XbxIcon icon={AlertTriangle} size="xs" />
          <span>{error}</span>
        </div>
      ) : helperText ? (
        <div id={helpId} style={{ color: "var(--xbx-ink-muted)" }} className="text-[11.5px]">
          {helperText}
        </div>
      ) : null}
    </div>
  );
}

export function XbxSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1.5">
      <div className="min-w-0">
        <div style={{ color: "var(--xbx-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--xbx-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-[1.48]"
          >
            {description}
          </div>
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
          backgroundColor: checked ? "var(--xbx-primary)" : "var(--xbx-surface-elevated)",
          borderColor: checked ? "var(--xbx-primary)" : "var(--xbx-border-strong)",
          borderRadius: "var(--xbx-radius-pill)",
        }}
        className={`xbx-motion xbx-focus relative mt-0.5 inline-flex h-[24px] w-[44px] shrink-0 items-center border p-[2px] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--xbx-ink-on-primary)" : "var(--xbx-ink)",
            borderRadius: "var(--xbx-radius-pill)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="xbx-motion block h-[18px] w-[18px]"
        />
      </button>
    </div>
  );
}

export function XbxAlert({
  tone = "emerald",
  title,
  action,
  children,
}: {
  tone?: "emerald" | "gold" | "cloud" | "danger";
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  const cfg = {
    emerald: {
      bg: "var(--xbx-primary-soft)",
      border: "var(--xbx-border-focus)",
      ink: "var(--xbx-primary-ink)",
      icon: CheckCircle2,
    },
    gold: {
      bg: "var(--xbx-gold-soft)",
      border: "var(--xbx-gold)",
      ink: "var(--xbx-gold-ink)",
      icon: Trophy,
    },
    cloud: {
      bg: "var(--xbx-cloud-soft)",
      border: "var(--xbx-cloud)",
      ink: "var(--xbx-cloud-ink)",
      icon: Info,
    },
    danger: {
      bg: "var(--xbx-danger-soft)",
      border: "var(--xbx-danger)",
      ink: "var(--xbx-danger-ink)",
      icon: AlertTriangle,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--xbx-radius-md)",
      }}
      className="xbx-blade-in flex flex-wrap items-start justify-between gap-3 border px-3.5 py-3"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: cfg.ink }} className="mt-0.5 shrink-0">
          <XbxIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0">
          <div style={{ color: cfg.ink }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--xbx-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-[1.5]"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function XbxSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--xbx-radius-sm)" }}
      className={`xbx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default export: Interactive Fluent Console Primitives Lab.
 */
export default function XboxFluentPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [focusedTile, setFocusedTile] = React.useState<"starfall" | "apex" | "cinder">("starfall");
  const [resuming, setResuming] = React.useState(false);
  const [guideTab, setGuideTab] = React.useState<"home" | "party" | "achievements">("home");
  const [passkey, setPasskey] = React.useState("1234");
  const [vrrEnabled, setVrrEnabled] = React.useState(true);

  const passkeyError =
    passkey.trim().length > 0 && !/^\d{6}$/.test(passkey.trim())
      ? isZh
        ? "主机快捷密钥须为 6 位数字（例如 248610）。"
        : "Console passkey must be exactly 6 digits (e.g. 248610)."
      : null;

  const triggerResume = () => {
    setResuming(true);
    window.setTimeout(() => setResuming(false), 620);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--xbx-bg)",
        backgroundImage: "var(--xbx-hero-glow)",
        color: "var(--xbx-ink)",
        fontFamily: "var(--xbx-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-5">
        {/* Console Top Status Header */}
        <header className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <EmeraldNexusMark className="h-9 w-9" />
            <div className="min-w-0">
              <div
                style={{ color: "var(--xbx-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.08em] uppercase"
              >
                {isZh
                  ? "翠盒主机系统 · FLUENT 原语实验室"
                  : "EMERALDBOX OS · FLUENT PRIMITIVES LAB"}
              </div>
              <h1
                style={{ fontFamily: "var(--xbx-font-display)" }}
                className="text-[22px] leading-[1.1] font-extrabold sm:text-[26px]"
              >
                {isZh
                  ? "翠绿焦点发光框、成就 G 徽章与主机控件"
                  : "Glowing Focus Rims, Gamerscore (G) & Console UI"}
              </h1>
            </div>
          </div>

          <XbxGamerscorePill score={48720} delta="+100 G" />
        </header>

        {/* Glowing Focus Tile Showcase */}
        <XbxPanel
          title={
            isZh
              ? "可聚焦游戏磁贴（点击切换翠绿发光焦点环）"
              : "Focusable Game Tiles (Select to Move Glowing Rim)"
          }
          subtitle={
            isZh
              ? "采用 2px 内切隔离环 + 4px 翠绿发光边框（--xbx-shadow-focus），适配三米客厅视距。"
              : "2px cutout ring + 4px glowing Xbox Emerald rim (--xbx-shadow-focus) tuned for 10-foot viewing."
          }
          headerRight={
            <XbxButton
              variant="primary"
              size="sm"
              loading={resuming}
              leftIcon={<XbxIcon icon={Zap} size="xs" />}
              onClick={triggerResume}
            >
              {resuming
                ? isZh
                  ? "恢复状态中…"
                  : "Resuming…"
                : isZh
                  ? "Quick Resume"
                  : "Quick Resume"}
            </XbxButton>
          }
        >
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-3">
            {(
              [
                {
                  id: "starfall",
                  name: "Starfall Horizon 6",
                  meta: "X|S · 120Hz VRR · 4s",
                  badge: "pass" as const,
                  tag: "PASS",
                  score: "840 / 1,000 G",
                },
                {
                  id: "apex",
                  name: "Apex Tarmac Motorsport",
                  meta: "X|S · 60fps RT · 5s",
                  badge: "quick" as const,
                  tag: "QUICK RESUME",
                  score: "620 / 1,000 G",
                },
                {
                  id: "cinder",
                  name: "Cinderborn Chronicles",
                  meta: "Cloud · 1080p60 · Instant",
                  badge: "cloud" as const,
                  tag: "CLOUD PLAY",
                  score: "410 / 1,000 G",
                },
              ] as const
            ).map((tile) => {
              const active = focusedTile === tile.id;
              return (
                <button
                  key={tile.id}
                  type="button"
                  onClick={() => setFocusedTile(tile.id)}
                  style={{
                    backgroundColor: active ? "var(--xbx-surface-elevated)" : "var(--xbx-surface)",
                    borderColor: active ? "var(--xbx-border-focus)" : "var(--xbx-border)",
                    borderRadius: "var(--xbx-radius-md)",
                  }}
                  className={`xbx-motion xbx-focus cursor-pointer space-y-2.5 border p-3.5 text-left ${
                    active ? "xbx-tile-active" : ""
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <XbxBadge tone={tile.badge}>{tile.tag}</XbxBadge>
                    {active ? (
                      <span
                        style={{
                          color: "var(--xbx-primary-ink)",
                          fontFamily: "var(--xbx-font-mono)",
                        }}
                        className="text-[10.5px] font-bold"
                      >
                        {isZh ? "已聚焦" : "FOCUSED"}
                      </span>
                    ) : null}
                  </div>
                  <div
                    style={{
                      color: "var(--xbx-ink)",
                      fontFamily: "var(--xbx-font-display)",
                    }}
                    className="truncate text-[15px] font-bold"
                  >
                    {tile.name}
                  </div>
                  <div
                    style={{
                      color: "var(--xbx-ink-muted)",
                      fontFamily: "var(--xbx-font-mono)",
                    }}
                    className="xbx-tabular flex items-center justify-between text-[11px]"
                  >
                    <span>{tile.meta}</span>
                    <span style={{ color: "var(--xbx-gold-ink)" }} className="font-semibold">
                      {tile.score}
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </XbxPanel>

        {/* Fluent Buttons, Badges & Guide Tabs */}
        <XbxPanel
          title={isZh ? "Fluent 主机控件矩阵与指南页签" : "Fluent Console Controls & Guide Tabs"}
          blade
        >
          <div className="space-y-4">
            <XbxGuideTabs
              value={guideTab}
              onChange={setGuideTab}
              tabs={[
                { id: "home", label: isZh ? "主页快捷" : "Home", count: 4 },
                { id: "party", label: isZh ? "语音派对" : "Party", count: 3 },
                { id: "achievements", label: isZh ? "成就追踪" : "Achievements", count: 12 },
              ]}
            />

            <div className="flex flex-wrap items-center gap-2">
              <XbxButton variant="primary" leftIcon={<XbxIcon icon={Play} size="sm" />}>
                {isZh ? "立即游玩" : "Play Now"}
              </XbxButton>
              <XbxButton variant="emerald" leftIcon={<XbxIcon icon={Sparkles} size="sm" />}>
                {isZh ? "通行证安装" : "Install w/ Pass"}
              </XbxButton>
              <XbxButton variant="cloud" leftIcon={<XbxIcon icon={Cloud} size="sm" />}>
                {isZh ? "云端直玩" : "Cloud Play"}
              </XbxButton>
              <XbxButton variant="gold" leftIcon={<XbxIcon icon={Trophy} size="sm" />}>
                {isZh ? "查看成就" : "Achievements"}
              </XbxButton>
              <XbxButton variant="default" leftIcon={<XbxIcon icon={Download} size="sm" />}>
                {isZh ? "队列管理" : "Queue"}
              </XbxButton>
              <XbxButton variant="danger" size="sm">
                {isZh ? "卸载" : "Uninstall"}
              </XbxButton>
              <XbxButton variant="default" size="sm" disabled>
                {isZh ? "离线不可用" : "Offline"}
              </XbxButton>
            </div>

            <div className="grid grid-cols-1 gap-4 pt-1 md:grid-cols-2">
              <div className="min-w-0 space-y-2.5">
                <XbxInput
                  id="xbx-prim-passkey"
                  label={
                    isZh
                      ? "主机 6 位手柄密钥（实时校验）"
                      : "6-Digit Console Passkey (Live Validation)"
                  }
                  value={passkey}
                  onChange={setPasskey}
                  placeholder="248610"
                  error={passkeyError}
                  leftIcon={<XbxIcon icon={Search} size="sm" />}
                />
                <div className="flex flex-wrap gap-2">
                  <XbxButton variant="default" size="sm" onClick={() => setPasskey("248610")}>
                    {isZh ? "填入有效密钥" : "Valid Passkey"}
                  </XbxButton>
                  <XbxButton
                    variant="ghost"
                    size="sm"
                    leftIcon={<XbxIcon icon={RefreshCw} size="xs" />}
                    onClick={() => setPasskey("1234")}
                  >
                    {isZh ? "触发错误" : "Trigger Error"}
                  </XbxButton>
                </div>
              </div>

              <div className="min-w-0 space-y-3">
                <XbxSwitch
                  label={isZh ? "启用 120Hz VRR 可变刷新率" : "Enable 120Hz Variable Refresh Rate"}
                  description={
                    isZh
                      ? "同步 HDMI 2.1 显示刷新以消除客厅大屏画面撕裂。"
                      : "Sync HDMI 2.1 display refresh to eliminate living-room screen tearing."
                  }
                  checked={vrrEnabled}
                  onChange={setVrrEnabled}
                />
                <div className="grid grid-cols-3 gap-2">
                  <XbxSkeleton className="h-5" />
                  <XbxSkeleton className="h-5" />
                  <XbxSkeleton className="h-5" />
                </div>
              </div>
            </div>

            <XbxAlert
              tone="gold"
              title={
                isZh ? "稀有钻石成就已解锁：+100 G" : "Rare Diamond Achievement Unlocked: +100 G"
              }
              action={<XbxGamerscorePill score={48820} />}
            >
              {isZh
                ? "《Starfall Horizon 6》— 以零碰撞完成“暮光环道”大师赛（仅 0.8% 玩家达成）。"
                : "Starfall Horizon 6 — Clear the Twilight Circuit Master Run without a collision (0.8% of players)."}
            </XbxAlert>
          </div>
        </XbxPanel>

        <XbxPromptBar
          prompts={[
            {
              button: "A",
              label: isZh ? "确认 / 启动" : "Select / Launch",
              onClick: triggerResume,
            },
            { button: "B", label: isZh ? "返回" : "Back" },
            { button: "X", label: isZh ? "打开指南" : "Open Guide" },
            { button: "Y", label: isZh ? "搜索库" : "Search Pass" },
            { button: "MENU", label: isZh ? "管理游戏" : "Manage" },
          ]}
          rightMeta={
            <>
              <XbxIcon icon={Gamepad2} size="xs" />
              <span>{guideTab.toUpperCase()}</span>
              <XbxIcon icon={Wifi} size="xs" />
              <span>18 ms</span>
              <XbxIcon icon={HardDrive} size="xs" />
              <span>NVMe 64%</span>
            </>
          }
        />
      </div>
    </div>
  );
}
