import {
  AlertCircle,
  Check,
  Compass,
  Eye,
  Flame,
  Gem,
  KeyRound,
  Layers,
  Palette,
  RotateCcw,
  ShieldCheck,
  Sliders,
  Sparkles,
  Sun,
} from "lucide-react";
import * as React from "react";

export type StgLocale = "zh" | "en";
export type StgJewelId = "sapphire" | "emerald" | "amber" | "ruby";
export type StgIconSize = "xs" | "sm" | "md" | "lg";
export type StgBadgeTone = "jewel" | StgJewelId | "muted";

export function stgJewelClass(jewel: StgJewelId): string {
  return `stg-jewel-${jewel}`;
}

const ICON_SCALE: Record<StgIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.7 },
  sm: { size: 16, strokeWidth: 1.65 },
  md: { size: 18, strokeWidth: 1.6 },
  lg: { size: 22, strokeWidth: 1.55 },
};

const JEWEL_STYLE_TOKENS: Record<
  StgJewelId,
  {
    stroke: string;
    text: string;
    fill: string;
    hover: string;
    on: string;
    soft: string;
  }
> = {
  sapphire: {
    stroke: "var(--stg-sapphire)",
    text: "var(--stg-sapphire-text)",
    fill: "var(--stg-sapphire-fill)",
    hover: "var(--stg-sapphire-hover)",
    on: "var(--stg-on-sapphire)",
    soft: "var(--stg-sapphire-soft)",
  },
  emerald: {
    stroke: "var(--stg-emerald)",
    text: "var(--stg-emerald-text)",
    fill: "var(--stg-emerald-fill)",
    hover: "var(--stg-emerald-hover)",
    on: "var(--stg-on-emerald)",
    soft: "var(--stg-emerald-soft)",
  },
  amber: {
    stroke: "var(--stg-amber)",
    text: "var(--stg-amber-text)",
    fill: "var(--stg-amber-fill)",
    hover: "var(--stg-amber-hover)",
    on: "var(--stg-on-amber)",
    soft: "var(--stg-amber-soft)",
  },
  ruby: {
    stroke: "var(--stg-ruby)",
    text: "var(--stg-ruby-text)",
    fill: "var(--stg-ruby-fill)",
    hover: "var(--stg-ruby-hover)",
    on: "var(--stg-on-ruby)",
    soft: "var(--stg-ruby-soft)",
  },
};

/**
 * Clean-room pure-SVG architectural rose window emblem for Atelier Verrière Lumière.
 */
export function StgRosetteMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      role="img"
      aria-label="Atelier Verrière Lumière Rosette Emblem"
    >
      <circle
        cx="20"
        cy="20"
        r="18"
        fill="var(--stg-bg-card)"
        stroke="var(--stg-came)"
        strokeWidth="2.2"
      />
      {/* Four Cardinal Stained-Glass Jewel Petals */}
      <path
        d="M20 20 L13.5 5.2 A16 16 0 0 1 26.5 5.2 Z"
        fill="var(--stg-sapphire-fill)"
        stroke="var(--stg-came)"
        strokeWidth="1.5"
      />
      <path
        d="M20 20 L34.8 13.5 A16 16 0 0 1 34.8 26.5 Z"
        fill="var(--stg-amber-fill)"
        stroke="var(--stg-came)"
        strokeWidth="1.5"
      />
      <path
        d="M20 20 L26.5 34.8 A16 16 0 0 1 13.5 34.8 Z"
        fill="var(--stg-ruby-fill)"
        stroke="var(--stg-came)"
        strokeWidth="1.5"
      />
      <path
        d="M20 20 L5.2 26.5 A16 16 0 0 1 5.2 13.5 Z"
        fill="var(--stg-emerald-fill)"
        stroke="var(--stg-came)"
        strokeWidth="1.5"
      />
      {/* Diagonal Lead Came Mullions */}
      <line x1="8" y1="8" x2="32" y2="32" stroke="var(--stg-came)" strokeWidth="1.4" />
      <line x1="32" y1="8" x2="8" y2="32" stroke="var(--stg-came)" strokeWidth="1.4" />
      <circle cx="20" cy="20" r="11.5" stroke="var(--stg-came)" strokeWidth="1.4" />
      <circle
        cx="20"
        cy="20"
        r="5.6"
        fill="var(--stg-bg-card)"
        stroke="var(--stg-came)"
        strokeWidth="1.8"
      />
      <circle cx="20" cy="20" r="2.4" fill="var(--stg-jewel)" />
    </svg>
  );
}

/**
 * Pure-SVG architectural geometric rosette divider linking leaded gallery sections.
 */
export function StgRosetteDivider({
  label,
  className = "",
}: {
  label?: string;
  className?: string;
}) {
  return (
    <div className={`flex items-center gap-3 py-1 ${className}`} role="separator">
      <div className="h-[2px] flex-1 bg-[var(--stg-border)]" aria-hidden="true" />
      <svg viewBox="0 0 120 24" fill="none" className="h-6 w-[120px] shrink-0" aria-hidden="true">
        <line x1="2" y1="12" x2="44" y2="12" stroke="var(--stg-rosette-line)" strokeWidth="1.4" />
        <line x1="76" y1="12" x2="118" y2="12" stroke="var(--stg-rosette-line)" strokeWidth="1.4" />
        <polygon
          points="36,12 42,8 48,12 42,16"
          fill="var(--stg-sapphire-fill)"
          stroke="var(--stg-came)"
          strokeWidth="1.2"
        />
        <polygon
          points="72,12 78,8 84,12 78,16"
          fill="var(--stg-ruby-fill)"
          stroke="var(--stg-came)"
          strokeWidth="1.2"
        />
        <circle
          cx="60"
          cy="12"
          r="9.5"
          fill="var(--stg-bg-card)"
          stroke="var(--stg-came)"
          strokeWidth="1.8"
        />
        <polygon
          points="60,4 64,12 60,20 56,12"
          fill="var(--stg-amber-fill)"
          stroke="var(--stg-came)"
          strokeWidth="1"
        />
        <polygon
          points="52,12 60,8 68,12 60,16"
          fill="var(--stg-emerald-fill)"
          stroke="var(--stg-came)"
          strokeWidth="1"
        />
        <circle
          cx="60"
          cy="12"
          r="2.6"
          fill="var(--stg-jewel)"
          stroke="var(--stg-came)"
          strokeWidth="1"
        />
      </svg>
      {label ? (
        <span className="stg-mono shrink-0 text-[11px] font-semibold tracking-[0.12em] text-[var(--stg-ink-muted)] uppercase">
          {label}
        </span>
      ) : null}
      <div className="h-[2px] flex-1 bg-[var(--stg-border)]" aria-hidden="true" />
    </div>
  );
}

/**
 * Calibrated lucide icon wrapper locked to 1.65px architectural leaded-tracery stroke.
 */
export function StgIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: StgIconSize;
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
 * Geometric rose-window orbital spinner for loading buttons and restoration sync actions.
 */
export function StgSpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`stg-rosette-spin ${className}`}
      aria-hidden="true"
    >
      <circle cx="12" cy="12" r="9" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2.2" />
      <path
        d="M12 3 A9 9 0 0 1 21 12"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Architectural leaded stained glass pane container framed in 2px #16161A lead came mullions.
 */
export function StgLeadedPane({
  children,
  active = false,
  jewel,
  filled = false,
  showTransom = true,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  jewel?: StgJewelId;
  filled?: boolean;
  showTransom?: boolean;
  className?: string;
}) {
  if (filled && jewel) {
    const jt = JEWEL_STYLE_TOKENS[jewel];
    return (
      <div
        style={{
          backgroundColor: jt.fill,
          color: jt.on,
          borderColor: "var(--stg-came)",
          boxShadow: "var(--stg-shadow-pane)",
        }}
        className={`min-w-0 overflow-hidden rounded-[var(--stg-radius-pane)] border-2 p-4 sm:p-5 ${className}`}
      >
        {children}
      </div>
    );
  }

  const jewelScope = jewel ? stgJewelClass(jewel) : "";

  return (
    <div
      className={`${active ? "stg-pane-active" : "stg-pane"} ${jewelScope} min-w-0 ${className}`}
    >
      {showTransom ? (
        <div
          aria-hidden="true"
          style={{
            backgroundColor: "var(--stg-came)",
            borderBottomColor: "var(--stg-came)",
          }}
          className="grid h-[6px] w-full grid-cols-4 gap-[2px] border-b-2"
        >
          <span
            style={{
              backgroundColor: active ? "var(--stg-sapphire-fill)" : "var(--stg-border)",
            }}
          />
          <span
            style={{
              backgroundColor: active ? "var(--stg-emerald-fill)" : "var(--stg-border-faint)",
            }}
          />
          <span
            style={{
              backgroundColor: active ? "var(--stg-amber-fill)" : "var(--stg-border)",
            }}
          />
          <span
            style={{
              backgroundColor: active ? "var(--stg-ruby-fill)" : "var(--stg-border-faint)",
            }}
          />
        </div>
      ) : null}
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

/**
 * Interactive four-jewel stained glass spotlight / filter bar framed in dark lead came mullions.
 */
export function StgJewelFilterBar<T extends StgJewelId | "all" = StgJewelId>({
  value,
  onChange,
  includeAll = false,
  counts,
  locale = "zh",
}: {
  value: T;
  onChange: (next: T) => void;
  includeAll?: boolean;
  counts?: Partial<Record<StgJewelId | "all", number>>;
  locale?: StgLocale;
}) {
  const isZh = locale === "zh";
  const jewelOptions: Array<{
    id: StgJewelId;
    label: string;
    fill: string;
    on: string;
  }> = [
    {
      id: "sapphire",
      label: isZh ? "宝石蓝" : "Sapphire",
      fill: "var(--stg-sapphire-fill)",
      on: "var(--stg-on-sapphire)",
    },
    {
      id: "emerald",
      label: isZh ? "祖母绿" : "Emerald",
      fill: "var(--stg-emerald-fill)",
      on: "var(--stg-on-emerald)",
    },
    {
      id: "amber",
      label: isZh ? "琥珀金" : "Amber",
      fill: "var(--stg-amber-fill)",
      on: "var(--stg-on-amber)",
    },
    {
      id: "ruby",
      label: isZh ? "红宝石" : "Ruby",
      fill: "var(--stg-ruby-fill)",
      on: "var(--stg-on-ruby)",
    },
  ];

  return (
    <div
      role="group"
      aria-label={isZh ? "宝石彩光玻璃切换栏" : "Jewel glass pigment filter bar"}
      className="stg-tray inline-flex max-w-full flex-wrap items-center gap-1.5 p-1"
    >
      {includeAll ? (
        <button
          type="button"
          aria-pressed={value === "all"}
          onClick={() => onChange("all" as T)}
          style={
            value === "all"
              ? {
                  backgroundColor: "var(--stg-jewel-fill)",
                  color: "var(--stg-on-jewel)",
                  borderColor: "var(--stg-came)",
                }
              : {
                  backgroundColor: "var(--stg-bg-card)",
                  color: "var(--stg-ink-sub)",
                  borderColor: "var(--stg-border)",
                }
          }
          className="stg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]"
        >
          <span>{isZh ? "全部光格" : "All Panes"}</span>
          {counts?.all !== undefined ? (
            <span className="stg-mono text-[11px]">{counts.all}</span>
          ) : null}
        </button>
      ) : null}

      {jewelOptions.map((opt) => {
        const isSelected = value === opt.id;
        const countVal = counts?.[opt.id];
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={isSelected}
            onClick={() => onChange(opt.id as T)}
            style={
              isSelected
                ? {
                    backgroundColor: opt.fill,
                    color: opt.on,
                    borderColor: "var(--stg-came)",
                  }
                : {
                    backgroundColor: "var(--stg-bg-card)",
                    color: "var(--stg-ink-sub)",
                    borderColor: "var(--stg-border)",
                  }
            }
            className="stg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border px-2.5 py-1.5 text-[12px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]"
          >
            <span
              aria-hidden="true"
              className="h-2.5 w-2.5 shrink-0 rounded-[3px] border"
              style={{
                backgroundColor: isSelected ? opt.on : opt.fill,
                borderColor: "var(--stg-came)",
              }}
            />
            <span>{opt.label}</span>
            {countVal !== undefined ? (
              <span className="stg-mono text-[11px]">{countVal}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export interface StgButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "sapphire" | "emerald" | "amber" | "ruby" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
  selected?: boolean;
}

/**
 * 7-state architectural leaded stained glass button (default, hover, focus-visible, active, selected, loading, disabled).
 */
export function StgButton({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  selected = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: StgButtonProps) {
  const isDisabled = disabled || loading;
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-[12px]" : "px-4 py-2 text-[13px]";

  let variantClass: string;
  if (variant === "primary") {
    variantClass =
      "border-2 border-[var(--stg-came)] bg-[var(--stg-jewel-fill)] text-[var(--stg-on-jewel)] hover:bg-[var(--stg-jewel-hover)]";
  } else if (variant === "sapphire") {
    variantClass =
      "border-2 border-[var(--stg-came)] bg-[var(--stg-sapphire-fill)] text-[var(--stg-on-sapphire)] hover:bg-[var(--stg-sapphire-hover)]";
  } else if (variant === "emerald") {
    variantClass =
      "border-2 border-[var(--stg-came)] bg-[var(--stg-emerald-fill)] text-[var(--stg-on-emerald)] hover:bg-[var(--stg-emerald-hover)]";
  } else if (variant === "amber") {
    variantClass =
      "border-2 border-[var(--stg-came)] bg-[var(--stg-amber-fill)] text-[var(--stg-on-amber)] hover:bg-[var(--stg-amber-hover)]";
  } else if (variant === "ruby") {
    variantClass =
      "border-2 border-[var(--stg-came)] bg-[var(--stg-ruby-fill)] text-[var(--stg-on-ruby)] hover:bg-[var(--stg-ruby-hover)]";
  } else if (variant === "outline") {
    variantClass = selected
      ? "border-2 border-[var(--stg-came)] bg-[var(--stg-jewel-soft)] text-[var(--stg-jewel-text)] hover:bg-[var(--stg-bg-surface)]"
      : "border border-[var(--stg-border-strong)] bg-[var(--stg-bg-card)] text-[var(--stg-ink)] hover:border-[var(--stg-jewel)] hover:bg-[var(--stg-bg-surface)]";
  } else {
    variantClass = selected
      ? "border border-[var(--stg-border)] bg-[var(--stg-jewel-soft)] text-[var(--stg-jewel-text)] hover:bg-[var(--stg-bg-surface)]"
      : "border border-transparent bg-transparent text-[var(--stg-ink-sub)] hover:bg-[var(--stg-bg-surface)] hover:text-[var(--stg-ink)]";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      className={`stg-transition inline-flex items-center justify-center gap-2 rounded-[var(--stg-radius-ctrl)] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)] active:scale-[0.985] ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${sizeClass} ${variantClass} ${className}`}
      {...rest}
    >
      {loading ? <StgSpinner className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

/**
 * AA-verified stained-glass badge supporting soft-tinted jewel glass or solid leaded jewel fills.
 */
export function StgBadge({
  children,
  tone = "jewel",
  filled = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: StgBadgeTone;
  filled?: boolean;
  className?: string;
}) {
  const palette: Record<
    StgBadgeTone,
    { bg: string; fg: string; border: string; filledBg: string; filledFg: string }
  > = {
    jewel: {
      bg: "var(--stg-jewel-soft)",
      fg: "var(--stg-jewel-text)",
      border: "var(--stg-jewel)",
      filledBg: "var(--stg-jewel-fill)",
      filledFg: "var(--stg-on-jewel)",
    },
    sapphire: {
      bg: "var(--stg-sapphire-soft)",
      fg: "var(--stg-sapphire-text)",
      border: "var(--stg-sapphire)",
      filledBg: "var(--stg-sapphire-fill)",
      filledFg: "var(--stg-on-sapphire)",
    },
    emerald: {
      bg: "var(--stg-emerald-soft)",
      fg: "var(--stg-emerald-text)",
      border: "var(--stg-emerald)",
      filledBg: "var(--stg-emerald-fill)",
      filledFg: "var(--stg-on-emerald)",
    },
    amber: {
      bg: "var(--stg-amber-soft)",
      fg: "var(--stg-amber-text)",
      border: "var(--stg-amber)",
      filledBg: "var(--stg-amber-fill)",
      filledFg: "var(--stg-on-amber)",
    },
    ruby: {
      bg: "var(--stg-ruby-soft)",
      fg: "var(--stg-ruby-text)",
      border: "var(--stg-ruby)",
      filledBg: "var(--stg-ruby-fill)",
      filledFg: "var(--stg-on-ruby)",
    },
    muted: {
      bg: "var(--stg-bg-surface)",
      fg: "var(--stg-ink-sub)",
      border: "var(--stg-border-strong)",
      filledBg: "var(--stg-bg-active)",
      filledFg: "var(--stg-ink)",
    },
  };
  const colors = palette[tone];

  return (
    <span
      style={{
        backgroundColor: filled ? colors.filledBg : colors.bg,
        color: filled ? colors.filledFg : colors.fg,
        borderColor: filled ? "var(--stg-came)" : colors.border,
      }}
      className={`stg-mono inline-flex items-center gap-1.5 rounded-[var(--stg-radius-pill)] border px-2.5 py-0.5 text-[11px] leading-tight font-semibold ${className}`}
    >
      {children}
    </span>
  );
}

export interface StgInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  helper?: string;
  error?: string;
}

/**
 * Recessed leaded glazier input with WCAG AA ruby alert validation.
 */
export function StgInput({ id, label, helper, error, className = "", ...rest }: StgInputProps) {
  const helperId = helper ? `${id}-helper` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [errorId, helperId].filter(Boolean).join(" ") || undefined;

  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-[12.5px] font-semibold text-[var(--stg-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={describedBy}
        style={{
          backgroundColor: "var(--stg-bg-deep)",
          color: "var(--stg-ink)",
          borderColor: error ? "var(--stg-ruby)" : "var(--stg-border-strong)",
        }}
        className={`stg-transition w-full rounded-[var(--stg-radius-ctrl)] border px-3 py-2 text-[13.5px] placeholder:text-[var(--stg-ink-muted)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)] disabled:cursor-not-allowed disabled:opacity-45 ${className}`}
        {...rest}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--stg-ruby-text)]"
        >
          <StgIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p id={helperId} className="text-[12px] text-[var(--stg-ink-muted)]">
          {helper}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tactile leaded-switch control with high-contrast jewel fill thumb.
 */
export function StgToggle({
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
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div className="text-[13px] font-semibold text-[var(--stg-ink)]">{label}</div>
        {description ? (
          <p className="mt-0.5 text-[12px] leading-relaxed text-[var(--stg-ink-muted)]">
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
          backgroundColor: checked ? "var(--stg-jewel-fill)" : "var(--stg-bg-surface)",
          borderColor: checked ? "var(--stg-came)" : "var(--stg-border-strong)",
        }}
        className={`stg-transition relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center rounded-full border-2 p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          aria-hidden="true"
          style={{
            backgroundColor: checked ? "var(--stg-on-jewel)" : "var(--stg-ink-muted)",
            transform: checked ? "translateX(19px)" : "translateX(0px)",
          }}
          className="stg-transition block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

/**
 * Responsive leaded tab strip (zero opacity attenuation on tab counts or labels).
 */
export function StgTabs<T extends string>({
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
      className="stg-tray inline-flex max-w-full flex-wrap items-center gap-1.5 p-1"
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
                    backgroundColor: "var(--stg-jewel-fill)",
                    color: "var(--stg-on-jewel)",
                    borderColor: "var(--stg-came)",
                  }
                : {
                    backgroundColor: "transparent",
                    color: "var(--stg-ink-sub)",
                    borderColor: "transparent",
                  }
            }
            className="stg-transition inline-flex cursor-pointer items-center gap-1.5 rounded-[6px] border px-3 py-1.5 text-[12.5px] font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--stg-jewel)]"
          >
            <span>{item.label}</span>
            {item.count !== undefined ? (
              <span
                style={{ color: active ? "var(--stg-on-jewel)" : "var(--stg-ink-muted)" }}
                className="stg-mono text-[11px] font-semibold"
              >
                {item.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Stained Glass Tiffany Primitives Lab showcase.
 */
export default function StainedGlassTiffanyPrimitives({ locale = "zh" }: { locale?: StgLocale }) {
  const isZh = locale === "zh";
  const [jewel, setJewel] = React.useState<StgJewelId>("sapphire");
  const [activeTab, setActiveTab] = React.useState<"panes" | "controls" | "icons">("panes");
  const [backlightOn, setBacklightOn] = React.useState(true);
  const [simLoading, setSimLoading] = React.useState(false);
  const [vaultKey, setVaultKey] = React.useState("VRR-1895-CAME");

  const keyInvalid = !vaultKey.trim().startsWith("VRR-");

  const jewelPanes: Array<{
    id: StgJewelId;
    title: { zh: string; en: string };
    oxide: string;
    tokenFill: string;
    tokenText: string;
    contrastNote: string;
  }> = [
    {
      id: "sapphire",
      title: { zh: "沙特尔宝石蓝", en: "Chartres Sapphire" },
      oxide: "CoO · Cobalt Oxide",
      tokenFill: "--stg-sapphire-fill",
      tokenText: "--stg-sapphire-text",
      contrastNote: "AA >= 7.44:1",
    },
    {
      id: "emerald",
      title: { zh: "蒂芙尼祖母绿", en: "Favrile Emerald" },
      oxide: "FeO + CuO · Iron-Copper",
      tokenFill: "--stg-emerald-fill",
      tokenText: "--stg-emerald-text",
      contrastNote: "AA >= 6.42:1",
    },
    {
      id: "amber",
      title: { zh: "蜂蜜琥珀金", en: "Tiffany Honey Amber" },
      oxide: "AgNO₃ · Silver Stain",
      tokenFill: "--stg-amber-fill",
      tokenText: "--stg-amber-text",
      contrastNote: "AA >= 8.25:1",
    },
    {
      id: "ruby",
      title: { zh: "教堂红宝石", en: "Clerestory Ruby" },
      oxide: "AuCl₃ · Gold Ruby",
      tokenFill: "--stg-ruby-fill",
      tokenText: "--stg-ruby-text",
      contrastNote: "AA >= 7.27:1",
    },
  ];

  const iconSuite = [
    { icon: Gem, name: "Gem" },
    { icon: Sun, name: "Sun" },
    { icon: Sparkles, name: "Sparkles" },
    { icon: Palette, name: "Palette" },
    { icon: Layers, name: "Layers" },
    { icon: Compass, name: "Compass" },
    { icon: Flame, name: "Flame" },
    { icon: Eye, name: "Eye" },
    { icon: KeyRound, name: "KeyRound" },
    { icon: ShieldCheck, name: "ShieldCheck" },
    { icon: Sliders, name: "Sliders" },
    { icon: Check, name: "Check" },
  ];

  return (
    <div className={`stg-root ${stgJewelClass(jewel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-9">
        {/* Studio Header Frame */}
        <StgLeadedPane active={backlightOn}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <StgRosetteMark className="h-11 w-11 shrink-0" />
              <div className="min-w-0">
                <div className="stg-mono text-[11px] font-semibold tracking-[0.14em] text-[var(--stg-jewel-text)] uppercase">
                  ATELIER VERRIÈRE LUMIÈRE · TN-THEME-086 · --STG-*
                </div>
                <h1 className="stg-display mt-0.5 text-[22px] leading-tight font-bold text-[var(--stg-ink)] sm:text-[27px]">
                  {isZh ? "蒂芙尼彩绘铅窗 · 原语工坊" : "Stained Glass Tiffany · Primitives Lab"}
                </h1>
              </div>
            </div>
            <StgJewelFilterBar value={jewel} onChange={setJewel} locale={locale} />
          </div>
        </StgLeadedPane>

        <StgRosetteDivider label={isZh ? "四色宝石铅框验证矩阵" : "FOUR-JEWEL LEADED MATRIX"} />

        {/* Four Filled Jewel Glass Panes Framed in 2px #16161A Lead Came Mullions */}
        <div className="stg-came-grid grid grid-cols-1 gap-[2px] overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
          {jewelPanes.map((pane) => {
            const jt = JEWEL_STYLE_TOKENS[pane.id];
            const isActive = jewel === pane.id;
            return (
              <button
                key={pane.id}
                type="button"
                aria-pressed={isActive}
                onClick={() => setJewel(pane.id)}
                style={{
                  backgroundColor: jt.fill,
                  color: jt.on,
                }}
                className="stg-transition flex min-w-0 cursor-pointer flex-col justify-between gap-4 p-4 text-left focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-[var(--stg-ink)]"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="stg-mono text-[10.5px] font-semibold tracking-[0.1em] uppercase">
                    {pane.contrastNote}
                  </span>
                  <span className="stg-mono text-[10.5px] font-semibold">
                    {isActive ? (isZh ? "● 聚光" : "● ACTIVE") : pane.id.toUpperCase()}
                  </span>
                </div>
                <div>
                  <div className="stg-display text-[17px] font-bold">
                    {isZh ? pane.title.zh : pane.title.en}
                  </div>
                  <div className="stg-mono mt-1 text-[11px] font-medium">{pane.oxide}</div>
                </div>
                <div className="stg-mono border-t border-current/25 pt-2 text-[10.5px]">
                  {pane.tokenFill}
                </div>
              </button>
            );
          })}
        </div>

        {/* Interactive Primitives Workbench Tabs */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-7">
            <StgTabs
              ariaLabel={isZh ? "彩窗原语分页" : "Stained glass primitives tabs"}
              value={activeTab}
              onChange={setActiveTab}
              items={[
                {
                  value: "panes",
                  label: isZh ? "柔光与双极阶梯" : "Soft Panes & Polarity",
                  count: 4,
                },
                { value: "controls", label: isZh ? "七态铅框控件" : "7-State Controls", count: 5 },
                { value: "icons", label: isZh ? "1.65px 铅工图标" : "1.65px Icons", count: 12 },
              ]}
            />

            {activeTab === "panes" ? (
              <StgLeadedPane active={backlightOn}>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                      {isZh
                        ? "柔光宝石格与暗铅条语义"
                        : "Soft-Tinted Jewel Panes & Lead Came Tokens"}
                    </h2>
                    <StgBadge tone="emerald">WCAG 2.1 AA 5.1+</StgBadge>
                  </div>
                  <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {jewelPanes.map((pane) => {
                      const jt = JEWEL_STYLE_TOKENS[pane.id];
                      return (
                        <div
                          key={pane.id}
                          style={{
                            backgroundColor: jt.soft,
                            borderColor: "var(--stg-came)",
                          }}
                          className="min-w-0 rounded-[var(--stg-radius-ctrl)] border-2 p-3.5"
                        >
                          <div className="flex items-center justify-between gap-2">
                            <span
                              style={{ color: jt.text }}
                              className="stg-display text-[14.5px] font-bold"
                            >
                              {isZh ? pane.title.zh : pane.title.en}
                            </span>
                            <StgBadge tone={pane.id} filled>
                              {pane.id.toUpperCase()}
                            </StgBadge>
                          </div>
                          <p className="mt-1.5 text-[12px] leading-relaxed text-[var(--stg-ink-sub)]">
                            {isZh
                              ? `柔光背透与铅条边框保持高可读文本（${pane.tokenText}）。`
                              : `Soft jewel tint paired with high-contrast AA text (${pane.tokenText}).`}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </StgLeadedPane>
            ) : null}

            {activeTab === "controls" ? (
              <StgLeadedPane active={backlightOn}>
                <div className="space-y-4">
                  <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                    {isZh ? "七态交互按钮与宝石徽章" : "7-State Jewel Buttons & Badges"}
                  </h2>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <StgButton variant="sapphire">{isZh ? "宝石蓝" : "Sapphire"}</StgButton>
                    <StgButton variant="emerald">{isZh ? "祖母绿" : "Emerald"}</StgButton>
                    <StgButton variant="amber">{isZh ? "琥珀金" : "Amber"}</StgButton>
                    <StgButton variant="ruby">{isZh ? "红宝石" : "Ruby"}</StgButton>
                    <StgButton variant="outline" selected>
                      {isZh ? "选中柔光" : "Selected"}
                    </StgButton>
                    <StgButton
                      variant="primary"
                      loading={simLoading}
                      onClick={() => {
                        setSimLoading(true);
                        window.setTimeout(() => setSimLoading(false), 900);
                      }}
                    >
                      {isZh ? "加载花窗" : "Sync Glass"}
                    </StgButton>
                    <StgButton variant="outline" disabled>
                      {isZh ? "禁用态" : "Disabled"}
                    </StgButton>
                  </div>
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    <StgBadge tone="sapphire">CHARTRES · 1215</StgBadge>
                    <StgBadge tone="emerald">FAVRILE · 1895</StgBadge>
                    <StgBadge tone="amber">SILVER STAIN</StgBadge>
                    <StgBadge tone="ruby">GOLD RUBY</StgBadge>
                    <StgBadge tone="muted">H-CAME 6.0MM</StgBadge>
                  </div>
                </div>
              </StgLeadedPane>
            ) : null}

            {activeTab === "icons" ? (
              <StgLeadedPane active={backlightOn}>
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                      {isZh ? "1.65px 铅条几何图标族" : "1.65px Architectural Glazier Icons"}
                    </h2>
                    <span className="stg-mono text-[11px] font-semibold text-[var(--stg-ink-muted)]">
                      --stg-icon-stroke: 1.65
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                    {iconSuite.map((entry) => (
                      <div
                        key={entry.name}
                        className="stg-tray flex flex-col items-center gap-1.5 px-2 py-3 text-[var(--stg-ink)]"
                      >
                        <StgIcon
                          icon={entry.icon}
                          size="md"
                          className="text-[var(--stg-jewel-text)]"
                        />
                        <span className="stg-mono text-[10.5px] text-[var(--stg-ink-sub)]">
                          {entry.name}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </StgLeadedPane>
            ) : null}
          </div>

          {/* Right Column: Live Backlight Calibration & Vault Key Input Validation */}
          <div className="min-w-0 space-y-5 lg:col-span-5">
            <StgLeadedPane active={backlightOn}>
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-2">
                  <h2 className="stg-display text-[17px] font-bold text-[var(--stg-ink)]">
                    {isZh ? "输入校验与画廊背光开关" : "Validation & Backlight Switch"}
                  </h2>
                  <StgBadge tone={keyInvalid ? "ruby" : "emerald"}>
                    {keyInvalid ? (isZh ? "格式告警" : "ALERT") : isZh ? "校验通过" : "VALID"}
                  </StgBadge>
                </div>

                <StgInput
                  id="stg-prim-vault-key"
                  label={isZh ? "工坊档案编号（需以 VRR- 开头）" : "Atelier Archive Key (VRR-*)"}
                  value={vaultKey}
                  onChange={(e) => setVaultKey(e.target.value)}
                  error={
                    keyInvalid
                      ? isZh
                        ? "档案编号须以 VRR- 开头（例如 VRR-1895-CAME）"
                        : "Archive key must begin with VRR- (e.g. VRR-1895-CAME)"
                      : undefined
                  }
                  helper={
                    isZh
                      ? "清除前缀可立即测试高对比红宝石告警。"
                      : "Modify the prefix to test WCAG AA ruby inline alerts."
                  }
                />

                <div className="flex flex-wrap gap-2">
                  <StgButton size="sm" variant="outline" onClick={() => setVaultKey("BAD-GLASS")}>
                    {isZh ? "测试告警态" : "Test Error"}
                  </StgButton>
                  <StgButton
                    size="sm"
                    variant="primary"
                    onClick={() => setVaultKey("VRR-1895-CAME")}
                  >
                    <StgIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复示范编号" : "Restore VRR Key"}</span>
                  </StgButton>
                </div>

                <div className="border-t border-[var(--stg-border-faint)] pt-2">
                  <StgToggle
                    checked={backlightOn}
                    onChange={setBacklightOn}
                    label={
                      isZh
                        ? "画廊背光隔离层（z-index: -1）"
                        : "Gallery Backlight Glow (z-index: -1)"
                    }
                    description={
                      isZh
                        ? "在铅框内部后层透射当前宝石色温，永不遮挡或降低文本对比度。"
                        : "Projects active jewel luminescence strictly behind interior text via isolation: isolate."
                    }
                  />
                </div>
              </div>
            </StgLeadedPane>
          </div>
        </div>
      </div>
    </div>
  );
}
