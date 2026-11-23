import {
  AlertTriangle,
  BatteryCharging,
  CheckCircle2,
  Cpu,
  Gamepad2,
  Gauge,
  HardDrive,
  Info,
  Play,
  RefreshCw,
  Search,
  ShieldAlert,
  SlidersHorizontal,
  Wifi,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room DeckCore OS handheld aperture emblem (zero Valve/Steam trademarks).
 */
export function DeckCoreMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="7"
        fill="var(--stm-surface-elevated)"
        stroke="var(--stm-border-strong)"
        strokeWidth="1.2"
      />
      <circle
        cx="14"
        cy="14"
        r="7.5"
        stroke="var(--stm-brand-blue)"
        strokeWidth="2.1"
        strokeDasharray="28 19"
        strokeLinecap="round"
      />
      <circle cx="14" cy="14" r="3.4" fill="var(--stm-ink)" />
      <circle cx="14" cy="14" r="1.4" fill="var(--stm-brand-blue)" />
    </svg>
  );
}

export function StmIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.9 : size === "sm" ? 1.8 : size === "lg" ? 1.65 : 1.75;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function StmSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="stm-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type StmButtonVariant = "default" | "primary" | "verified" | "playable" | "danger" | "ghost";

export function StmButton({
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
  variant?: StmButtonVariant;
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
    StmButtonVariant,
    { bg: string; hoverBg: string; fg: string; border: string }
  > = {
    default: {
      bg: "var(--stm-surface-elevated)",
      hoverBg: "var(--stm-surface-hover)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
    },
    primary: {
      bg: "var(--stm-primary)",
      hoverBg: "var(--stm-primary-hover)",
      fg: "var(--stm-ink-on-primary)",
      border: "transparent",
    },
    verified: {
      bg: "var(--stm-verified)",
      hoverBg: "var(--stm-verified-hover)",
      fg: "var(--stm-ink-on-verified)",
      border: "transparent",
    },
    playable: {
      bg: "var(--stm-playable)",
      hoverBg: "var(--stm-playable-hover)",
      fg: "var(--stm-ink-on-playable)",
      border: "transparent",
    },
    danger: {
      bg: "var(--stm-danger)",
      hoverBg: "var(--stm-danger-hover)",
      fg: "var(--stm-ink-on-danger)",
      border: "transparent",
    },
    ghost: {
      bg: "transparent",
      hoverBg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink-secondary)",
      border: "transparent",
    },
  };

  const p = palette[variant];
  const heightVar =
    size === "sm"
      ? "var(--stm-control-h-sm)"
      : size === "lg"
        ? "var(--stm-control-h-lg)"
        : "var(--stm-control-h)";
  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-4 text-[14px]"
        : "px-3.5 text-[13px]";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={onClick}
      style={{
        height: heightVar,
        backgroundColor: hovered && !isDisabled ? p.hoverBg : p.bg,
        color: p.fg,
        borderColor: p.border,
        borderRadius: "var(--stm-radius-sm)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className={`stm-deck-motion stm-focus-ring inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap active:scale-[0.99] ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <StmSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type StmCompatStatus = "verified" | "playable" | "unsupported";

export function StmCompatBadge({
  status,
  locale = "zh",
  compact = false,
}: {
  status: StmCompatStatus;
  locale?: "zh" | "en";
  compact?: boolean;
}) {
  const isZh = locale === "zh";
  const cfg = {
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      icon: CheckCircle2,
      label: isZh ? "已认证" : "Verified",
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      icon: Info,
      label: isZh ? "可游玩" : "Playable",
    },
    unsupported: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      icon: AlertTriangle,
      label: isZh ? "不支持" : "Unsupported",
    },
  }[status];

  return (
    <span
      style={{
        backgroundColor: cfg.bg,
        color: cfg.fg,
        borderRadius: "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center gap-1 font-semibold whitespace-nowrap ${
        compact ? "px-1.5 py-0.5 text-[10px]" : "px-2 py-0.5 text-[11px]"
      }`}
    >
      <StmIcon icon={cfg.icon} size="xs" />
      <span>{cfg.label}</span>
    </span>
  );
}

export type StmTagTone = "neutral" | "primary" | "verified" | "playable" | "danger" | "telemetry";

export function StmTag({
  tone = "neutral",
  dot = false,
  active = false,
  onClick,
  children,
}: {
  tone?: StmTagTone;
  dot?: boolean;
  active?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
}) {
  const styles: Record<StmTagTone, { bg: string; fg: string; border: string }> = {
    neutral: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink-secondary)",
      border: "var(--stm-border)",
    },
    primary: {
      bg: "var(--stm-primary-soft)",
      fg: "var(--stm-primary-ink)",
      border: "transparent",
    },
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      border: "transparent",
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      border: "transparent",
    },
    danger: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      border: "transparent",
    },
    telemetry: {
      bg: "var(--stm-telemetry-soft)",
      fg: "var(--stm-telemetry-ink)",
      border: "transparent",
    },
  };
  const s = styles[tone];

  if (onClick) {
    return (
      <button
        type="button"
        aria-pressed={active}
        onClick={onClick}
        style={{
          backgroundColor: active ? "var(--stm-primary-soft)" : s.bg,
          color: active ? "var(--stm-primary-ink)" : s.fg,
          borderColor: active ? "var(--stm-border-focus)" : s.border,
          borderRadius: "var(--stm-radius-xs)",
          fontFamily: "var(--stm-font-mono)",
        }}
        className="stm-deck-motion stm-focus-ring stm-tabular inline-flex h-[26px] cursor-pointer items-center gap-1.5 border px-2 text-[11px] font-semibold whitespace-nowrap"
      >
        {dot && (
          <span
            style={{ backgroundColor: "currentColor" }}
            className="stm-hud-pulse h-1.5 w-1.5 rounded-full"
          />
        )}
        <span>{children}</span>
      </button>
    );
  }

  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className="stm-tabular inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot && (
        <span
          style={{ backgroundColor: "currentColor" }}
          className="stm-hud-pulse h-1.5 w-1.5 rounded-full"
        />
      )}
      <span>{children}</span>
    </span>
  );
}

export type StmGlyphKey = "A" | "B" | "X" | "Y" | "LB" | "RB" | "MENU";

export function StmGlyph({ button }: { button: StmGlyphKey }) {
  const isFace = button === "A" || button === "B" || button === "X" || button === "Y";
  const colorMap: Record<StmGlyphKey, { bg: string; fg: string; border: string; label: string }> = {
    A: {
      bg: "var(--stm-verified)",
      fg: "var(--stm-ink-on-verified)",
      border: "transparent",
      label: "A",
    },
    B: {
      bg: "var(--stm-danger)",
      fg: "var(--stm-ink-on-danger)",
      border: "transparent",
      label: "B",
    },
    X: {
      bg: "var(--stm-primary)",
      fg: "var(--stm-ink-on-primary)",
      border: "transparent",
      label: "X",
    },
    Y: {
      bg: "var(--stm-playable)",
      fg: "var(--stm-ink-on-playable)",
      border: "transparent",
      label: "Y",
    },
    LB: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "LB",
    },
    RB: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "RB",
    },
    MENU: {
      bg: "var(--stm-surface-elevated)",
      fg: "var(--stm-ink)",
      border: "var(--stm-border-strong)",
      label: "≡",
    },
  };
  const c = colorMap[button];

  return (
    <span
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        borderColor: c.border,
        borderRadius: isFace ? "var(--stm-radius-pill)" : "var(--stm-radius-xs)",
        fontFamily: "var(--stm-font-mono)",
      }}
      className={`inline-flex shrink-0 items-center justify-center border text-[10px] leading-none font-bold ${
        isFace ? "h-5 w-5" : "h-5 px-1.5"
      }`}
    >
      {c.label}
    </span>
  );
}

export function StmGlyphBar({
  prompts,
  rightMeta,
}: {
  prompts: { button: StmGlyphKey; label: string; onClick?: () => void }[];
  rightMeta?: React.ReactNode;
}) {
  return (
    <footer
      style={{
        backgroundColor: "var(--stm-surface)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-2.5 border px-3.5 py-2.5"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
        {prompts.map((item) =>
          item.onClick ? (
            <button
              key={`${item.button}-${item.label}`}
              type="button"
              onClick={item.onClick}
              style={{ color: "var(--stm-ink-secondary)" }}
              className="stm-focus-ring stm-deck-motion inline-flex cursor-pointer items-center gap-1.5 rounded-[4px] px-1 py-0.5 text-[12px] font-medium hover:opacity-90"
            >
              <StmGlyph button={item.button} />
              <span>{item.label}</span>
            </button>
          ) : (
            <span
              key={`${item.button}-${item.label}`}
              style={{ color: "var(--stm-ink-secondary)" }}
              className="inline-flex items-center gap-1.5 text-[12px] font-medium"
            >
              <StmGlyph button={item.button} />
              <span>{item.label}</span>
            </span>
          )
        )}
      </div>
      {rightMeta && (
        <div
          style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
          className="stm-tabular flex items-center gap-2 text-[11px]"
        >
          {rightMeta}
        </div>
      )}
    </footer>
  );
}

export function StmPanel({
  title,
  subtitle,
  headerRight,
  hud = false,
  accentTop = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  headerRight?: React.ReactNode;
  hud?: boolean;
  accentTop?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: hud ? "var(--stm-surface-hud)" : "var(--stm-surface)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-lg)",
        boxShadow: hud ? "var(--stm-shadow-hud)" : "var(--stm-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {accentTop && (
        <div style={{ backgroundColor: "var(--stm-brand-blue)" }} className="h-[2px] w-full" />
      )}
      {(title || headerRight) && (
        <div
          style={{ borderColor: "var(--stm-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3
                style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
                className="truncate text-[15px] font-bold tracking-[0.01em]"
              >
                {title}
              </h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--stm-ink-muted)" }} className="mt-0.5 text-[12px]">
                {subtitle}
              </p>
            )}
          </div>
          {headerRight && <div className="flex shrink-0 items-center gap-2">{headerRight}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function StmShoulderTabs<T extends string>({
  items,
  value,
  onChange,
  showShoulders = true,
}: {
  items: { id: T; label: string; count?: number }[];
  value: T;
  onChange: (next: T) => void;
  showShoulders?: boolean;
}) {
  const currentIdx = items.findIndex((item) => item.id === value);
  const step = (delta: number) => {
    if (items.length === 0) return;
    const nextIdx = (currentIdx + delta + items.length) % items.length;
    onChange(items[nextIdx].id);
  };

  return (
    <div className="flex flex-wrap items-center gap-1.5" role="tablist">
      {showShoulders && (
        <button
          type="button"
          onClick={() => step(-1)}
          aria-label="Previous tab"
          className="stm-focus-ring cursor-pointer rounded-[4px]"
        >
          <StmGlyph button="LB" />
        </button>
      )}
      <div
        style={{
          backgroundColor: "var(--stm-surface-inset)",
          borderColor: "var(--stm-border)",
          borderRadius: "var(--stm-radius-sm)",
        }}
        className="flex flex-wrap items-center gap-1 border p-1"
      >
        {items.map((item) => {
          const active = item.id === value;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => onChange(item.id)}
              style={{
                backgroundColor: active ? "var(--stm-surface-elevated)" : "transparent",
                color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-secondary)",
                borderColor: active ? "var(--stm-border-focus)" : "transparent",
                borderRadius: "var(--stm-radius-xs)",
              }}
              className="stm-deck-motion stm-focus-ring inline-flex h-[28px] cursor-pointer items-center gap-1.5 border px-2.5 text-[12px] font-semibold whitespace-nowrap"
            >
              <span>{item.label}</span>
              {item.count !== undefined && (
                <span
                  style={{
                    color: active ? "var(--stm-primary-ink)" : "var(--stm-ink-muted)",
                    fontFamily: "var(--stm-font-mono)",
                  }}
                  className="stm-tabular text-[11px]"
                >
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </div>
      {showShoulders && (
        <button
          type="button"
          onClick={() => step(1)}
          aria-label="Next tab"
          className="stm-focus-ring cursor-pointer rounded-[4px]"
        >
          <StmGlyph button="RB" />
        </button>
      )}
    </div>
  );
}

export function StmTelemetryStat({
  label,
  value,
  unit,
  tone = "neutral",
}: {
  label: string;
  value: string;
  unit?: string;
  tone?: "neutral" | "primary" | "verified" | "playable" | "telemetry";
}) {
  const accent = {
    neutral: "var(--stm-ink)",
    primary: "var(--stm-primary-ink)",
    verified: "var(--stm-verified-ink)",
    playable: "var(--stm-playable-ink)",
    telemetry: "var(--stm-telemetry-ink)",
  }[tone];

  return (
    <div
      style={{
        backgroundColor: "var(--stm-surface-inset)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-sm)",
      }}
      className="min-w-0 border px-3 py-2"
    >
      <div
        style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
        className="truncate text-[10px] font-semibold tracking-[0.08em] uppercase"
      >
        {label}
      </div>
      <div
        style={{ color: accent, fontFamily: "var(--stm-font-mono)" }}
        className="stm-tabular mt-0.5 flex items-baseline gap-1 text-[16px] font-bold"
      >
        <span>{value}</span>
        {unit && (
          <span style={{ color: "var(--stm-ink-muted)" }} className="text-[11px] font-medium">
            {unit}
          </span>
        )}
      </div>
    </div>
  );
}

export function StmAlert({
  tone = "primary",
  title,
  children,
  action,
}: {
  tone?: "primary" | "verified" | "playable" | "danger";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const cfg = {
    primary: {
      bg: "var(--stm-primary-soft)",
      fg: "var(--stm-primary-ink)",
      border: "var(--stm-border-focus)",
      icon: Info,
    },
    verified: {
      bg: "var(--stm-verified-soft)",
      fg: "var(--stm-verified-ink)",
      border: "var(--stm-verified)",
      icon: CheckCircle2,
    },
    playable: {
      bg: "var(--stm-playable-soft)",
      fg: "var(--stm-playable-ink)",
      border: "var(--stm-playable)",
      icon: AlertTriangle,
    },
    danger: {
      bg: "var(--stm-danger-soft)",
      fg: "var(--stm-danger-ink)",
      border: "var(--stm-border-danger)",
      icon: ShieldAlert,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-start justify-between gap-3 border px-3.5 py-2.5"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: cfg.fg }} className="mt-0.5">
          <StmIcon icon={cfg.icon} size="md" />
        </span>
        <div className="min-w-0 flex-1">
          <div style={{ color: cfg.fg }} className="text-[13px] font-semibold">
            {title}
          </div>
          <div
            style={{ color: "var(--stm-ink-secondary)" }}
            className="mt-0.5 text-[12px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export function StmInput({
  label,
  value,
  onChange,
  placeholder,
  helper,
  error,
  disabled = false,
  mono = false,
  type = "text",
  leftIcon,
  onClear,
}: {
  label?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  helper?: string;
  error?: string;
  disabled?: boolean;
  mono?: boolean;
  type?: "text" | "password";
  leftIcon?: React.ReactNode;
  onClear?: () => void;
}) {
  const inputId = React.useId();
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label && (
        <label
          htmlFor={inputId}
          style={{ color: "var(--stm-ink-secondary)" }}
          className="block text-[12px] font-semibold"
        >
          {label}
        </label>
      )}
      <div
        style={{
          backgroundColor: "var(--stm-surface-inset)",
          borderColor: error ? "var(--stm-danger)" : "var(--stm-border)",
          borderRadius: "var(--stm-radius-sm)",
          height: "var(--stm-control-h)",
        }}
        className={`stm-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "stm-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon && <span style={{ color: "var(--stm-ink-muted)" }}>{leftIcon}</span>}
        <input
          id={inputId}
          type={type}
          value={value}
          disabled={disabled}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          placeholder={placeholder}
          onChange={(e) => onChange(e.target.value)}
          style={{
            color: "var(--stm-ink)",
            fontFamily: mono ? "var(--stm-font-mono)" : "var(--stm-font-sans)",
          }}
          className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65"
        />
        {onClear && value.length > 0 && !disabled && (
          <button
            type="button"
            onClick={onClear}
            aria-label="Clear input"
            style={{ color: "var(--stm-ink-muted)" }}
            className="stm-focus-ring cursor-pointer rounded-[3px] p-0.5"
          >
            <StmIcon icon={X} size="sm" />
          </button>
        )}
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--stm-danger-ink)" }}
          className="text-[12px] font-medium"
        >
          {error}
        </p>
      ) : helper ? (
        <p style={{ color: "var(--stm-ink-muted)" }} className="text-[11px]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

export function StmSwitch({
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
    <div className="flex items-start justify-between gap-3 py-1">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--stm-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description && (
          <p style={{ color: "var(--stm-ink-muted)" }} className="mt-0.5 text-[12px] leading-snug">
            {description}
          </p>
        )}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--stm-primary)" : "var(--stm-surface-elevated)",
          borderColor: checked ? "var(--stm-primary)" : "var(--stm-border-strong)",
          borderRadius: "var(--stm-radius-pill)",
        }}
        className={`stm-deck-motion stm-focus-ring relative mt-0.5 inline-flex h-[22px] w-[40px] shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--stm-ink-on-primary)" : "var(--stm-ink)",
            transform: checked ? "translateX(18px)" : "translateX(0)",
          }}
          className="stm-deck-motion h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function StmSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--stm-radius-xs)" }}
      className={`stm-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export function StmStatusBar({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        backgroundColor: "var(--stm-surface-hud)",
        borderColor: "var(--stm-border)",
        borderRadius: "var(--stm-radius-md)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border px-3.5 py-2"
    >
      <div className="flex min-w-0 items-center gap-2">
        <DeckCoreMark className="h-5 w-5" />
        <span
          style={{ fontFamily: "var(--stm-font-display)", color: "var(--stm-ink)" }}
          className="truncate text-[13px] font-bold tracking-[0.02em]"
        >
          {isZh ? "掌核 OS 3.6 · 便携控制台" : "DeckCore OS 3.6 · Handheld Shell"}
        </span>
      </div>
      <div
        style={{ color: "var(--stm-ink-secondary)", fontFamily: "var(--stm-font-mono)" }}
        className="stm-tabular flex flex-wrap items-center gap-3 text-[11px] font-medium"
      >
        <span className="inline-flex items-center gap-1">
          <StmIcon icon={Wifi} size="xs" />
          <span>Wi-Fi 6E</span>
        </span>
        <span
          className="inline-flex items-center gap-1"
          style={{ color: "var(--stm-verified-ink)" }}
        >
          <StmIcon icon={BatteryCharging} size="xs" />
          <span>86% · 3h 40m</span>
        </span>
        <span style={{ color: "var(--stm-ink-muted)" }}>21:14</span>
      </div>
    </div>
  );
}

export default function SteamDeckPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [shelfTab, setShelfTab] = React.useState<"recent" | "verified" | "hud">("recent");
  const [loadingPlay, setLoadingPlay] = React.useState(false);
  const [searchVal, setSearchVal] = React.useState("Valkyrie");
  const [pinVal, setPinVal] = React.useState("12");
  const [perGameProfile, setPerGameProfile] = React.useState(true);
  const [allowTearing, setAllowTearing] = React.useState(false);
  const [lastAction, setLastAction] = React.useState<string | null>(null);

  const triggerLaunch = () => {
    setLoadingPlay(true);
    setLastAction(
      isZh ? "正在校验着色器缓存与 Proton 9.0..." : "Verifying shader cache & Proton 9.0..."
    );
    window.setTimeout(() => {
      setLoadingPlay(false);
      setLastAction(
        isZh
          ? "已就绪：60 FPS · 11W TDP 便携配置档已激活"
          : "Ready: 60 FPS · 11W TDP handheld profile active"
      );
    }, 650);
  };

  const pinError =
    pinVal.length > 0 && !/^\d{4}$/.test(pinVal)
      ? isZh
        ? "锁定 PIN 必须为 4 位纯数字。"
        : "Lock PIN must be exactly 4 numeric digits."
      : undefined;

  return (
    <div
      style={{
        backgroundColor: "var(--stm-bg)",
        backgroundImage: "var(--stm-hero-glow)",
        color: "var(--stm-ink)",
        fontFamily: "var(--stm-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-4">
        <StmStatusBar locale={locale} />

        {/* Header Showcase */}
        <StmPanel
          accentTop
          title={
            isZh
              ? "DeckCore OS 原语实验室 · 手柄与 HUD 组件"
              : "DeckCore OS Primitives Lab · Handheld & HUD"
          }
          subtitle={
            isZh
              ? "深邃岩蓝层级、电光蒸汽蓝焦点、三维兼容认证徽章与 7 态交互边界。"
              : "Atmospheric slate-navy depth, electric Steam Blue focus, compatibility pills, and 7-state boundaries."
          }
          headerRight={
            <StmShoulderTabs
              value={shelfTab}
              onChange={setShelfTab}
              items={[
                { id: "recent", label: isZh ? "核心按钮" : "Controls", count: 6 },
                { id: "verified", label: isZh ? "兼容认证" : "Compat", count: 3 },
                { id: "hud", label: isZh ? "性能浮层" : "HUD", count: 4 },
              ]}
            />
          }
        >
          <div className="space-y-4">
            {/* Button Matrix */}
            <div className="space-y-2">
              <div
                style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.08em] uppercase"
              >
                {isZh
                  ? "手柄动作按钮矩阵 (28px / 36px / 42px)"
                  : "Handheld Action Button Matrix (28px / 36px / 42px)"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <StmButton
                  variant="primary"
                  size="lg"
                  loading={loadingPlay}
                  leftIcon={<StmIcon icon={Play} size="sm" />}
                  onClick={triggerLaunch}
                >
                  {isZh ? "启动游戏" : "Launch Title"}
                </StmButton>
                <StmButton variant="verified" leftIcon={<StmIcon icon={CheckCircle2} size="sm" />}>
                  {isZh ? "已认证优先" : "Verified Only"}
                </StmButton>
                <StmButton
                  variant="playable"
                  leftIcon={<StmIcon icon={SlidersHorizontal} size="sm" />}
                >
                  {isZh ? "调整配置档" : "Tune Profile"}
                </StmButton>
                <StmButton variant="default" leftIcon={<StmIcon icon={HardDrive} size="sm" />}>
                  {isZh ? "移至 microSD" : "Move to SD"}
                </StmButton>
                <StmButton variant="danger" size="sm">
                  {isZh ? "卸载" : "Uninstall"}
                </StmButton>
                <StmButton variant="ghost" size="sm" disabled>
                  {isZh ? "云存档锁定" : "Cloud Locked"}
                </StmButton>
              </div>
              {lastAction && (
                <p
                  style={{ color: "var(--stm-primary-ink)", fontFamily: "var(--stm-font-mono)" }}
                  className="text-[12px]"
                >
                  {lastAction}
                </p>
              )}
            </div>

            {/* Compatibility Badges & Telemetry Tags */}
            <div
              style={{ borderColor: "var(--stm-divider)" }}
              className="grid gap-3 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-2">
                <div
                  style={{ color: "var(--stm-ink-muted)", fontFamily: "var(--stm-font-mono)" }}
                  className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                >
                  {isZh ? "三维兼容认证徽章与遥测标签" : "Compatibility Pills & Telemetry Tags"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <StmCompatBadge status="verified" locale={locale} />
                  <StmCompatBadge status="playable" locale={locale} />
                  <StmCompatBadge status="unsupported" locale={locale} />
                  <StmTag tone="primary" dot>
                    Proton 9.0-4
                  </StmTag>
                  <StmTag tone="telemetry">FSR 2.2 · 800p</StmTag>
                </div>
              </div>

              <div className="min-w-0 grid grid-cols-2 gap-2 sm:grid-cols-3">
                <StmTelemetryStat label="FPS" value="60" unit="Hz" tone="verified" />
                <StmTelemetryStat label="TDP" value="11.0" unit="W" tone="primary" />
                <StmTelemetryStat label="FRAME" value="16.6" unit="ms" tone="telemetry" />
              </div>
            </div>

            {/* Form Validation & Switches */}
            <div
              style={{ borderColor: "var(--stm-divider)" }}
              className="grid gap-4 border-t pt-4 md:grid-cols-2"
            >
              <div className="min-w-0 space-y-3">
                <StmInput
                  label={isZh ? "游戏库快速筛选" : "Quick Library Filter"}
                  value={searchVal}
                  onChange={setSearchVal}
                  onClear={() => setSearchVal("")}
                  leftIcon={<StmIcon icon={Search} size="sm" />}
                  placeholder={
                    isZh ? "搜索游戏名或 Proton 版本..." : "Filter title or Proton runtime..."
                  }
                />
                <StmInput
                  label={
                    isZh ? "4 位锁定 PIN (实时校验示例)" : "4-Digit Lock PIN (Live Validation)"
                  }
                  value={pinVal}
                  onChange={setPinVal}
                  mono
                  error={pinError}
                  helper={
                    isZh
                      ? "输入 4 位数字（如 4820）可清除错误提示。"
                      : "Enter 4 digits (e.g., 4820) to clear alert."
                  }
                />
              </div>

              <div className="min-w-0 space-y-3">
                <StmSwitch
                  label={isZh ? "启用逐游戏性能配置档" : "Use Per-Game Performance Profile"}
                  description={
                    isZh
                      ? "独立保存刷新率、TDP 功耗上限与 FSR 锐度参数。"
                      : "Save refresh rate, TDP wattage cap, and FSR sharpness per title."
                  }
                  checked={perGameProfile}
                  onChange={setPerGameProfile}
                />
                <StmSwitch
                  label={isZh ? "允许画面撕裂（低输入延迟）" : "Allow Screen Tearing (Low Latency)"}
                  description={
                    isZh
                      ? "在格斗与竞速游戏中绕过合成器垂直同步。"
                      : "Bypass compositor V-Sync for fighting and racing titles."
                  }
                  checked={allowTearing}
                  onChange={setAllowTearing}
                />
                <div className="space-y-1.5 pt-1">
                  <div
                    style={{ color: "var(--stm-ink-muted)" }}
                    className="text-[11px] font-medium"
                  >
                    {isZh ? "着色器骨架加载态" : "Shader Metadata Skeleton"}
                  </div>
                  <div className="grid grid-cols-3 gap-2">
                    <StmSkeleton className="h-6" />
                    <StmSkeleton className="h-6" />
                    <StmSkeleton className="h-6" />
                  </div>
                </div>
              </div>
            </div>

            <StmAlert
              tone="verified"
              title={isZh ? "云存档与着色器缓存已同步" : "Cloud Saves & Shader Pre-Cache Synced"}
              action={
                <StmButton
                  variant="default"
                  size="sm"
                  leftIcon={<StmIcon icon={RefreshCw} size="xs" />}
                >
                  {isZh ? "复核" : "Verify"}
                </StmButton>
              }
            >
              {isZh
                ? "已为 14 款已安装游戏预编译 Vulkan 管线缓存，首次启动零卡顿。"
                : "Vulkan pipeline caches pre-compiled across 14 installed titles for stutter-free launches."}
            </StmAlert>
          </div>
        </StmPanel>

        <StmGlyphBar
          prompts={[
            {
              button: "A",
              label: isZh ? "确认 / 启动" : "Select / Launch",
              onClick: triggerLaunch,
            },
            { button: "B", label: isZh ? "返回" : "Back" },
            { button: "X", label: isZh ? "性能浮层" : "Performance HUD" },
            { button: "Y", label: isZh ? "搜索库" : "Search Library" },
            { button: "MENU", label: isZh ? "快捷菜单" : "Quick Access" },
          ]}
          rightMeta={
            <>
              <StmIcon icon={Gamepad2} size="xs" />
              <span>DeckCore Input</span>
              <StmIcon icon={Cpu} size="xs" />
              <span>APU 62°C</span>
              <StmIcon icon={Gauge} size="xs" />
              <span>90Hz OLED</span>
            </>
          }
        />
      </div>
    </div>
  );
}
