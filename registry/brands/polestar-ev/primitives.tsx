import {
  AlertTriangle,
  ArrowUpRight,
  BatteryCharging,
  Check,
  CheckCircle2,
  Gauge,
  Info,
  Leaf,
  ShieldAlert,
  SlidersHorizontal,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Nordstjärna Mobility opposing surveyor brackets with Swedish Gold datum dot
 * (zero Polestar chevron or Volvo trademarks).
 */
export function NordAxisMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        x="0.75"
        y="0.75"
        width="30.5"
        height="30.5"
        fill="var(--pls-surface)"
        stroke="var(--pls-border-strong)"
        strokeWidth="1.2"
      />
      <path d="M7.5 14.5V7.5H14.5" stroke="var(--pls-ink)" strokeWidth="1.6" />
      <path d="M24.5 17.5V24.5H17.5" stroke="var(--pls-ink)" strokeWidth="1.6" />
      <rect x="14" y="14" width="4" height="4" fill="var(--pls-gold-brand)" />
    </svg>
  );
}

/**
 * Clean-room minimalist Scandinavian fastback EV elevation line drawing.
 */
export function FastbackSchematic({
  finishHex = "#d8dad6",
  goldCalipers = false,
  className = "w-full h-auto",
}: {
  finishHex?: string;
  goldCalipers?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 420 148" fill="none" className={className} aria-hidden="true">
      {/* Hairline studio datum grid */}
      <line x1="0" y1="122" x2="420" y2="122" stroke="var(--pls-border)" strokeWidth="1" />
      <line
        x1="28"
        y1="24"
        x2="28"
        y2="132"
        stroke="var(--pls-border)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />
      <line
        x1="392"
        y1="24"
        x2="392"
        y2="132"
        stroke="var(--pls-border)"
        strokeWidth="1"
        strokeDasharray="2 3"
      />

      {/* Clean-room sculptural fastback silhouette */}
      <path
        d="M42 104 L48 79 C58 70 96 63 132 58 L184 37 C224 31 278 34 318 52 L374 71 C384 76 388 86 388 104 Z"
        fill={finishHex}
        stroke="var(--pls-ink)"
        strokeWidth="1.5"
      />
      {/* Flush Scandinavian greenhouse */}
      <path
        d="M142 59 L188 42 C224 37 268 40 302 55 L142 59 Z"
        fill="var(--pls-bg)"
        stroke="var(--pls-ink)"
        strokeWidth="1.2"
      />
      {/* Frameless shoulder crease */}
      <line
        x1="68"
        y1="78"
        x2="364"
        y2="75"
        stroke="var(--pls-ink)"
        strokeWidth="1"
        opacity="0.45"
      />
      {/* Rear signature horizontal blade lamp */}
      <rect x="372" y="75" width="14" height="2.5" fill="var(--pls-danger)" />
      {/* Front daytime light signature */}
      <rect x="46" y="80" width="16" height="2.5" fill="var(--pls-ink)" />

      {/* Front wheel assembly */}
      <circle
        cx="116"
        cy="104"
        r="24"
        fill="var(--pls-bg)"
        stroke="var(--pls-ink)"
        strokeWidth="2"
      />
      <circle
        cx="116"
        cy="104"
        r="14"
        fill="var(--pls-surface)"
        stroke="var(--pls-border-strong)"
        strokeWidth="1.2"
      />
      <rect
        x="122"
        y="99"
        width="6"
        height="10"
        fill={goldCalipers ? "var(--pls-gold-brand)" : "var(--pls-ink-muted)"}
      />
      <circle cx="116" cy="104" r="3" fill="var(--pls-ink)" />

      {/* Rear wheel assembly */}
      <circle
        cx="314"
        cy="104"
        r="24"
        fill="var(--pls-bg)"
        stroke="var(--pls-ink)"
        strokeWidth="2"
      />
      <circle
        cx="314"
        cy="104"
        r="14"
        fill="var(--pls-surface)"
        stroke="var(--pls-border-strong)"
        strokeWidth="1.2"
      />
      <rect
        x="300"
        y="99"
        width="6"
        height="10"
        fill={goldCalipers ? "var(--pls-gold-brand)" : "var(--pls-ink-muted)"}
      />
      <circle cx="314" cy="104" r="3" fill="var(--pls-ink)" />

      {/* Wheelbase engineering datum line */}
      <line x1="116" y1="136" x2="314" y2="136" stroke="var(--pls-ink-muted)" strokeWidth="1" />
      <line x1="116" y1="132" x2="116" y2="140" stroke="var(--pls-ink-muted)" strokeWidth="1" />
      <line x1="314" y1="132" x2="314" y2="140" stroke="var(--pls-ink-muted)" strokeWidth="1" />
    </svg>
  );
}

export type PlsIconSize = "xs" | "sm" | "md" | "lg";

const PLS_ICON_SPECS: Record<PlsIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.35 },
};

export function PlsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: PlsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = PLS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function PlsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`pls-spinner inline-block shrink-0 rounded-full border-[1.75px] border-current border-t-transparent ${className}`}
    />
  );
}

export function PlsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--pls-radius-none)" }}
      className={`pls-skeleton ${className}`}
    />
  );
}

export type PlsTone = "neutral" | "gold" | "success" | "info" | "danger";

export interface PlsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "gold" | "secondary" | "ghost" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  fullWidth?: boolean;
}

export function PlsButton({
  variant = "primary",
  size = "md",
  loading = false,
  fullWidth = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: PlsButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = Boolean(disabled || loading);

  const heightVar =
    size === "sm"
      ? "var(--pls-control-h-sm)"
      : size === "lg"
        ? "var(--pls-control-h-lg)"
        : "var(--pls-control-h)";

  const paddingClass =
    size === "sm" ? "px-3 text-[12px]" : size === "lg" ? "px-5 text-[13.5px]" : "px-4 text-[13px]";

  const palette = (() => {
    switch (variant) {
      case "gold":
        return {
          bg: hovered && !isDisabled ? "var(--pls-gold-hover)" : "var(--pls-gold)",
          color: "var(--pls-ink-on-gold)",
          border: "1px solid transparent",
        };
      case "secondary":
        return {
          bg: hovered && !isDisabled ? "var(--pls-surface-hover)" : "var(--pls-surface)",
          color: "var(--pls-ink)",
          border: "1px solid var(--pls-border-strong)",
        };
      case "ghost":
        return {
          bg: hovered && !isDisabled ? "var(--pls-surface-hover)" : "transparent",
          color: "var(--pls-ink)",
          border: "1px solid transparent",
        };
      case "danger":
        return {
          bg: hovered && !isDisabled ? "var(--pls-danger-hover)" : "var(--pls-danger)",
          color: "var(--pls-ink-on-danger)",
          border: "1px solid transparent",
        };
      case "primary":
      default:
        return {
          bg: hovered && !isDisabled ? "var(--pls-primary-hover)" : "var(--pls-primary)",
          color: "var(--pls-ink-on-primary)",
          border: "1px solid transparent",
        };
    }
  })();

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        backgroundColor: palette.bg,
        color: palette.color,
        border: palette.border,
        borderRadius: "var(--pls-radius-none)",
        fontFamily: "var(--pls-font-sans)",
        boxShadow: "var(--pls-shadow-none)",
        ...style,
      }}
      className={`pls-btn-motion pls-focus-ring inline-flex shrink-0 items-center justify-center gap-2 font-medium tracking-[-0.01em] whitespace-nowrap ${paddingClass} ${
        fullWidth ? "w-full" : ""
      } ${isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"} ${className}`}
      {...props}
    >
      {loading && <PlsSpinner size={size === "sm" ? 12 : 14} />}
      {children}
    </button>
  );
}

export function PlsBadge({
  tone = "neutral",
  mono = false,
  className = "",
  children,
}: {
  tone?: PlsTone;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const styles: Record<PlsTone, { bg: string; color: string; bar: string }> = {
    neutral: {
      bg: "var(--pls-surface-elevated)",
      color: "var(--pls-ink-secondary)",
      bar: "var(--pls-border-strong)",
    },
    gold: {
      bg: "var(--pls-gold-soft)",
      color: "var(--pls-gold-ink)",
      bar: "var(--pls-gold-brand)",
    },
    success: {
      bg: "var(--pls-success-soft)",
      color: "var(--pls-success-ink)",
      bar: "var(--pls-success)",
    },
    info: {
      bg: "var(--pls-info-soft)",
      color: "var(--pls-info-ink)",
      bar: "var(--pls-info)",
    },
    danger: {
      bg: "var(--pls-danger-soft)",
      color: "var(--pls-danger-ink)",
      bar: "var(--pls-danger)",
    },
  };

  const t = styles[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderLeft: `3px solid ${t.bar}`,
        borderRadius: "var(--pls-radius-none)",
        fontFamily: mono ? "var(--pls-font-mono)" : "var(--pls-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-medium tracking-[0.04em] ${className}`}
    >
      {children}
    </span>
  );
}

export function PlsPanel({
  title,
  eyebrow,
  goldAccent = false,
  action,
  className = "",
  bodyClassName = "p-4 sm:p-5",
  children,
}: {
  title?: React.ReactNode;
  eyebrow?: React.ReactNode;
  goldAccent?: boolean;
  action?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--pls-surface)",
        borderColor: "var(--pls-border)",
        borderRadius: "var(--pls-radius-none)",
        boxShadow: "var(--pls-shadow-none)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {(title || eyebrow || action) && (
        <div
          style={{ borderColor: "var(--pls-border)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
        >
          <div className="min-w-0">
            {eyebrow && (
              <div className="mb-0.5 flex items-center gap-2">
                {goldAccent && (
                  <span
                    style={{ backgroundColor: "var(--pls-gold-brand)" }}
                    className="inline-block h-[2px] w-4 shrink-0"
                    aria-hidden="true"
                  />
                )}
                <span
                  style={{
                    color: goldAccent ? "var(--pls-gold-ink)" : "var(--pls-ink-muted)",
                    fontFamily: "var(--pls-font-mono)",
                  }}
                  className="text-[10px] font-medium tracking-[0.14em] uppercase"
                >
                  {eyebrow}
                </span>
              </div>
            )}
            {title && (
              <h3
                style={{ color: "var(--pls-ink)" }}
                className="text-[15px] font-semibold tracking-[-0.02em]"
              >
                {title}
              </h3>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      <div className={`min-w-0 ${bodyClassName}`}>{children}</div>
    </section>
  );
}

export function PlsSpecCell({
  label,
  value,
  unit,
  delta,
  deltaTone = "neutral",
}: {
  label: string;
  value: string;
  unit?: string;
  delta?: string;
  deltaTone?: "neutral" | "gold" | "success";
}) {
  const deltaColor =
    deltaTone === "gold"
      ? "var(--pls-gold-ink)"
      : deltaTone === "success"
        ? "var(--pls-success-ink)"
        : "var(--pls-ink-muted)";

  return (
    <div className="min-w-0 p-3.5 sm:p-4">
      <div
        style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
        className="text-[10px] font-medium tracking-[0.12em] uppercase"
      >
        {label}
      </div>
      <div className="mt-1.5 flex items-baseline gap-1.5">
        <span
          style={{ color: "var(--pls-ink)", fontFamily: "var(--pls-font-mono)" }}
          className="pls-tabular text-[22px] leading-none font-medium tracking-[-0.03em] sm:text-[24px]"
        >
          {value}
        </span>
        {unit && (
          <span
            style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
            className="text-[11px]"
          >
            {unit}
          </span>
        )}
      </div>
      {delta && (
        <div
          style={{ color: deltaColor, fontFamily: "var(--pls-font-mono)" }}
          className="pls-tabular mt-1 text-[11px] font-medium"
        >
          {delta}
        </div>
      )}
    </div>
  );
}

export function PlsSegmented<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
  className = "",
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--pls-surface-elevated)",
        borderColor: "var(--pls-border)",
        borderRadius: "var(--pls-radius-none)",
      }}
      className={`inline-flex flex-wrap border p-0.5 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            style={{
              height: "var(--pls-control-h-sm)",
              backgroundColor: active ? "var(--pls-primary)" : "transparent",
              color: active ? "var(--pls-ink-on-primary)" : "var(--pls-ink-secondary)",
              borderRadius: "var(--pls-radius-none)",
            }}
            className="pls-btn-motion pls-focus-ring cursor-pointer px-3 text-[12px] font-medium whitespace-nowrap"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

export function PlsSwitch({
  checked,
  onChange,
  label,
  description,
  goldWhenActive = false,
  statusText,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  goldWhenActive?: boolean;
  statusText?: string;
}) {
  const id = React.useId();
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0 flex-1">
        <label
          htmlFor={id}
          style={{ color: "var(--pls-ink)" }}
          className="block cursor-pointer text-[13.5px] font-medium"
        >
          {label}
        </label>
        {description && (
          <p
            style={{ color: "var(--pls-ink-muted)" }}
            className="mt-1 text-[12.5px] leading-[1.55]"
          >
            {description}
          </p>
        )}
      </div>

      <div className="flex shrink-0 items-center gap-2.5 pt-0.5">
        {statusText && (
          <span
            style={{
              color: checked && goldWhenActive ? "var(--pls-gold-ink)" : "var(--pls-ink-muted)",
              fontFamily: "var(--pls-font-mono)",
            }}
            className="text-[11px] font-medium uppercase"
          >
            {statusText}
          </span>
        )}
        <button
          id={id}
          type="button"
          role="switch"
          aria-checked={checked}
          onClick={() => onChange(!checked)}
          style={{
            backgroundColor: checked
              ? goldWhenActive
                ? "var(--pls-gold)"
                : "var(--pls-primary)"
              : "var(--pls-surface-elevated)",
            borderColor: checked ? "transparent" : "var(--pls-border-strong)",
            borderRadius: "var(--pls-radius-none)",
          }}
          className="pls-btn-motion pls-focus-ring relative inline-flex h-[24px] w-[44px] shrink-0 cursor-pointer items-center border p-[3px]"
        >
          <span
            style={{
              backgroundColor: checked
                ? goldWhenActive
                  ? "var(--pls-ink-on-gold)"
                  : "var(--pls-ink-on-primary)"
                : "var(--pls-ink)",
              borderRadius: "var(--pls-radius-none)",
              transform: checked ? "translateX(20px)" : "translateX(0px)",
              transition: "transform var(--pls-dur-fast) var(--pls-ease-nordic)",
            }}
            className="block h-[16px] w-[16px]"
          />
        </button>
      </div>
    </div>
  );
}

export function PlsInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
  disabled = false,
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
  disabled?: boolean;
}) {
  const id = React.useId();
  const errId = `${id}-err`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--pls-ink-secondary)", fontFamily: "var(--pls-font-mono)" }}
        className="block text-[11px] font-medium tracking-[0.08em] uppercase"
      >
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--pls-surface-inset)",
          borderColor: error ? "var(--pls-danger)" : "var(--pls-border)",
          borderRadius: "var(--pls-radius-none)",
        }}
        className={`pls-input-shell flex items-center border ${error ? "pls-input-error" : ""} ${
          disabled ? "opacity-50" : ""
        }`}
      >
        <input
          id={id}
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{
            height: "var(--pls-control-h-lg)",
            color: "var(--pls-ink)",
            fontFamily: mono ? "var(--pls-font-mono)" : "var(--pls-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent px-3.5 text-[13.5px] outline-none placeholder:opacity-55"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--pls-danger-ink)" }}
          className="flex items-center gap-1.5 text-[12px] font-medium"
        >
          <PlsIcon icon={ShieldAlert} size="xs" />
          <span>{error}</span>
        </p>
      ) : (
        helperText && (
          <p style={{ color: "var(--pls-ink-muted)" }} className="text-[12px] leading-[1.5]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export function PlsAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "gold" | "success" | "info" | "danger";
  title: string;
  children: React.ReactNode;
}) {
  const toneConfig = {
    gold: {
      bg: "var(--pls-gold-soft)",
      bar: "var(--pls-gold-brand)",
      ink: "var(--pls-gold-ink)",
      icon: Zap,
    },
    success: {
      bg: "var(--pls-success-soft)",
      bar: "var(--pls-success)",
      ink: "var(--pls-success-ink)",
      icon: CheckCircle2,
    },
    info: {
      bg: "var(--pls-info-soft)",
      bar: "var(--pls-info)",
      ink: "var(--pls-info-ink)",
      icon: Info,
    },
    danger: {
      bg: "var(--pls-danger-soft)",
      bar: "var(--pls-danger)",
      ink: "var(--pls-danger-ink)",
      icon: AlertTriangle,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: toneConfig.bg,
        borderLeft: `3px solid ${toneConfig.bar}`,
        borderRadius: "var(--pls-radius-none)",
      }}
      className="flex items-start gap-3 p-3.5"
    >
      <span style={{ color: toneConfig.ink }} className="mt-0.5 shrink-0">
        <PlsIcon icon={toneConfig.icon} size="sm" />
      </span>
      <div className="min-w-0 space-y-1">
        <div style={{ color: toneConfig.ink }} className="text-[13px] font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--pls-ink-secondary)" }} className="text-[12.5px] leading-[1.55]">
          {children}
        </div>
      </div>
    </div>
  );
}

export default function PolestarPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [driveMode, setDriveMode] = React.useState<"range" | "standard" | "performance">(
    "performance"
  );
  const [goldPack, setGoldPack] = React.useState(true);
  const [vinValue, setVinValue] = React.useState("NS4-GBG-2026-0842");
  const [vinError, setVinError] = React.useState("");
  const [syncing, setSyncing] = React.useState(false);

  const handleVinChange = (next: string) => {
    setVinValue(next);
    if (!/^NS[234]-[A-Z]{3}-\d{4}-\d{4}$/.test(next.trim())) {
      setVinError(
        isZh
          ? "VIN 编码须符合 NS4-GBG-2026-0842 架构格式（以 NS2/NS3/NS4 开头）。"
          : "VIN must follow NS4-GBG-2026-0842 architecture format (prefix NS2/NS3/NS4)."
      );
    } else {
      setVinError("");
    }
  };

  const triggerSync = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 850);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--pls-bg)",
        color: "var(--pls-ink)",
        fontFamily: "var(--pls-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        {/* Top Architectural Plinth Header */}
        <header
          style={{
            backgroundColor: "var(--pls-surface)",
            borderColor: "var(--pls-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-4 border p-4 sm:p-5"
        >
          <div className="flex items-center gap-3.5">
            <NordAxisMark className="h-9 w-9" />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span
                  style={{ backgroundColor: "var(--pls-gold-brand)" }}
                  className="inline-block h-[2px] w-4 shrink-0"
                />
                <span
                  style={{ color: "var(--pls-gold-ink)", fontFamily: "var(--pls-font-mono)" }}
                  className="text-[10px] font-medium tracking-[0.14em] uppercase"
                >
                  {isZh ? "哥德堡建筑极简原语库 · 0PX" : "GOTHENBURG MINIMAL PRIMITIVES · 0PX"}
                </span>
              </div>
              <h1 className="mt-0.5 text-[20px] font-semibold tracking-[-0.03em] sm:text-[22px]">
                {isZh ? "Nordstjärna EV 设计原语实验室" : "Nordstjärna EV Primitives Lab"}
              </h1>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <PlsBadge tone="gold" mono>
              SWEDISH GOLD · AA
            </PlsBadge>
            <PlsBadge tone="neutral" mono>
              RADIUS 0PX
            </PlsBadge>
          </div>
        </header>

        <div className="grid gap-5 lg:grid-cols-12">
          {/* 1. 0px Button Matrix */}
          <PlsPanel
            className="lg:col-span-7"
            eyebrow={isZh ? "01 · 建筑按钮矩阵" : "01 · ARCHITECTURAL ACTION MATRIX"}
            title={
              isZh
                ? "零圆角石墨主按钮、瑞典金性能按钮与机械加载态"
                : "Zero-Radius Graphite, Swedish Gold & Loading Detents"
            }
            goldAccent
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <PlsButton variant="primary" size="md">
                  {isZh ? "锁定配置" : "Lock Build"}
                  <PlsIcon icon={ArrowUpRight} size="sm" />
                </PlsButton>
                <PlsButton variant="gold" size="md">
                  <PlsIcon icon={Zap} size="sm" />
                  {isZh ? "瑞典金性能套件" : "Performance Pack"}
                </PlsButton>
                <PlsButton variant="secondary" size="md">
                  {isZh ? "参数明细" : "Spec Sheet"}
                </PlsButton>
                <PlsButton variant="ghost" size="md">
                  {isZh ? "对比车型" : "Compare"}
                </PlsButton>
                <PlsButton variant="danger" size="md">
                  {isZh ? "取消预订" : "Release Slot"}
                </PlsButton>
              </div>

              <div
                style={{ borderColor: "var(--pls-divider)" }}
                className="flex flex-wrap items-center gap-2.5 border-t pt-4"
              >
                <PlsButton variant="primary" size="sm">
                  {isZh ? "32px 紧凑" : "32px Compact"}
                </PlsButton>
                <PlsButton variant="secondary" size="lg">
                  {isZh ? "48px 座舱大目标" : "48px Cockpit Target"}
                </PlsButton>
                <PlsButton variant="primary" loading={syncing} onClick={triggerSync}>
                  {syncing
                    ? isZh
                      ? "同步座舱遥测..."
                      : "Syncing HMI..."
                    : isZh
                      ? "测试加载状态"
                      : "Test Loading"}
                </PlsButton>
                <PlsButton variant="secondary" disabled>
                  {isZh ? "不可选组合" : "Unavailable Spec"}
                </PlsButton>
              </div>

              {/* Hairline 3-Cell Spec Matrix */}
              <div
                style={{ borderColor: "var(--pls-border)" }}
                className="grid grid-cols-1 divide-y border sm:grid-cols-3 sm:divide-x sm:divide-y-0"
              >
                <PlsSpecCell
                  label={isZh ? "WLTP 综合续航" : "WLTP COMBINED"}
                  value={driveMode === "range" ? "650" : driveMode === "standard" ? "610" : "582"}
                  unit="km"
                  delta={driveMode === "performance" ? '-28 km · 21" Forged' : "+0 km · Base"}
                  deltaTone={driveMode === "performance" ? "gold" : "success"}
                />
                <PlsSpecCell
                  label={isZh ? "0–100 加速" : "0–100 KM/H"}
                  value={
                    driveMode === "performance" ? "3.8" : driveMode === "standard" ? "4.5" : "6.2"
                  }
                  unit="s"
                  delta={driveMode === "performance" ? "400 kW Dual" : "220–310 kW"}
                  deltaTone={driveMode === "performance" ? "gold" : "neutral"}
                />
                <PlsSpecCell
                  label={isZh ? "生命周期碳足迹" : "CRADLE-TO-GATE"}
                  value="19.4"
                  unit="tCO2e"
                  delta={isZh ? "已链上审计" : "Audited LCA"}
                  deltaTone="success"
                />
              </div>
            </div>
          </PlsPanel>

          {/* 2. HMI Segmented Selector, Rocker Switch & Validated VIN */}
          <PlsPanel
            className="lg:col-span-5"
            eyebrow={isZh ? "02 · 座舱控件与无障碍校验" : "02 · COCKPIT CONTROLS & VALIDATION"}
            title={
              isZh
                ? "分段驱动模式、方角拨动开关与 VIN 校验"
                : "Segmented Modes, 0px Switch & VIN Input"
            }
          >
            <div className="space-y-4">
              <div className="space-y-2">
                <div
                  style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                  className="text-[10px] font-medium tracking-[0.12em] uppercase"
                >
                  {isZh ? "动力调校模式" : "POWERTRAIN CALIBRATION"}
                </div>
                <PlsSegmented
                  ariaLabel={isZh ? "动力调校模式" : "Powertrain calibration"}
                  value={driveMode}
                  onChange={setDriveMode}
                  options={[
                    { value: "range", label: isZh ? "长续航" : "Range" },
                    { value: "standard", label: isZh ? "标准双电机" : "Dual Motor" },
                    { value: "performance", label: isZh ? "瑞典金性能" : "Performance" },
                  ]}
                />
              </div>

              <div style={{ borderColor: "var(--pls-divider)" }} className="border-t pt-4">
                <PlsSwitch
                  checked={goldPack}
                  onChange={setGoldPack}
                  goldWhenActive
                  label={isZh ? "启用瑞典金卡钳与阻尼套件" : "Enable Swedish Gold Caliper Pack"}
                  statusText={goldPack ? (isZh ? "已选配" : "ACTIVE") : isZh ? "标准" : "STD"}
                  description={
                    isZh
                      ? "配备 4 活塞锻造卡钳、金色安全带与 22 段手动可调双流阀减振器。"
                      : "Adds 4-piston forged calipers, Swedish Gold safety belts, and dual-flow valve dampers."
                  }
                />
              </div>

              <div style={{ borderColor: "var(--pls-divider)" }} className="border-t pt-4">
                <PlsInput
                  label={isZh ? "车辆识别代码 (VIN)" : "VEHICLE IDENTIFICATION (VIN)"}
                  value={vinValue}
                  onChange={handleVinChange}
                  mono
                  error={vinError}
                  helperText={
                    isZh
                      ? "修改连字符或前缀以检验 0px 错误态与瑞典金焦点双环。"
                      : "Alter a hyphen or prefix to verify 0px error state and double-offset focus ring."
                  }
                />
              </div>

              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--pls-ink-muted)", fontFamily: "var(--pls-font-mono)" }}
                  className="text-[10px] font-medium tracking-[0.12em] uppercase"
                >
                  {isZh ? "遥测数据加载骨架" : "TELEMETRY HYDRATION SKELETON"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <PlsSkeleton className="h-5" />
                  <PlsSkeleton className="h-5" />
                  <PlsSkeleton className="h-5" />
                </div>
              </div>
            </div>
          </PlsPanel>

          {/* 3. Badges & Four-Tone Architectural Callouts */}
          <PlsPanel
            className="lg:col-span-12"
            eyebrow={isZh ? "03 · 状态徽章与工程声明条" : "03 · TELEMETRY BADGES & CALLOUTS"}
            title={
              isZh
                ? "极简左边框工程徽章与四态车辆诊断横幅"
                : "Left-Datum Architectural Badges & Four-Tone Alerts"
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <PlsBadge tone="neutral">
                  <PlsIcon icon={SlidersHorizontal} size="xs" />
                  {isZh ? "哥德堡研发中心" : "Gothenburg Engineering"}
                </PlsBadge>
                <PlsBadge tone="gold" mono>
                  <PlsIcon icon={Gauge} size="xs" />
                  {isZh ? "SWEDISH GOLD · ÖHLINS" : "SWEDISH GOLD · ÖHLINS"}
                </PlsBadge>
                <PlsBadge tone="success">
                  <PlsIcon icon={Leaf} size="xs" />
                  {isZh ? "100% 绿电总装" : "100% Renewable Assembly"}
                </PlsBadge>
                <PlsBadge tone="info" mono>
                  <PlsIcon icon={BatteryCharging} size="xs" />
                  200 kW DC PEAK
                </PlsBadge>
                <PlsBadge tone="danger">
                  <PlsIcon icon={Check} size="xs" />
                  {isZh ? "高压互锁校验" : "HV Interlock Check"}
                </PlsBadge>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                <PlsAlert
                  tone="gold"
                  title={isZh ? "瑞典金性能套件已激活" : "Swedish Gold Performance Pack Active"}
                >
                  {isZh
                    ? "底盘已切换至 21 英寸锻造轮毂与双流阀阻尼标定，WLTP 续航相应调整为 582 km。"
                    : "Chassis calibrated for 21-inch forged wheels and dual-flow valve dampers; WLTP range adjusts to 582 km."}
                </PlsAlert>
                <PlsAlert
                  tone="success"
                  title={isZh ? "电池材料链上溯源已核验" : "Battery Provenance Verified"}
                >
                  {isZh
                    ? "批次 SE-GBG-4418 锂电芯与再生铝车身框架已完成全生命周期 tCO2e 审计。"
                    : "Batch SE-GBG-4418 lithium cells and low-carbon aluminum frame passed cradle-to-gate tCO2e audit."}
                </PlsAlert>
                <PlsAlert
                  tone="info"
                  title={isZh ? "低温热泵电池预加热就绪" : "Cold-Weather Battery Pre-Conditioning"}
                >
                  {isZh
                    ? "驶向 200 kW 直流快充站前 25 分钟自动将电芯升温至最佳充电区间。"
                    : "Automatically warms pack cells 25 minutes before arriving at a 200 kW DC fast charger."}
                </PlsAlert>
                <PlsAlert
                  tone="danger"
                  title={isZh ? "交付订单编码未通过校验" : "Reservation Reference Mismatch"}
                >
                  {isZh
                    ? "请输入完整的 17 位或建筑短码格式车辆编号，以完成车主数字钥匙配对。"
                    : "Provide a complete chassis reference code before binding digital cockpit keys."}
                </PlsAlert>
              </div>
            </div>
          </PlsPanel>
        </div>
      </div>
    </div>
  );
}
