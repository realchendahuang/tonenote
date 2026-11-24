import {
  AlertCircle,
  BarChart3,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  FileText,
  Globe,
  Info,
  Radio,
  RefreshCw,
  Search,
  SlidersHorizontal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Metropolitan Chronicle broadsheet masthead nameplate (zero NYT trademarks).
 */
export function ChronicleMasthead({
  compact = false,
  editionLabel,
  weatherLabel,
  className = "",
}: {
  compact?: boolean;
  editionLabel?: string;
  weatherLabel?: string;
  className?: string;
}) {
  if (compact) {
    return (
      <div
        style={{
          backgroundColor: "var(--nyt-ink)",
          color: "var(--nyt-bg)",
          fontFamily: "var(--nyt-font-serif)",
          borderRadius: "var(--nyt-radius-none)",
        }}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-[18px] leading-none font-bold select-none ${className}`}
        aria-label="The Metropolitan Chronicle"
      >
        M
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 text-[11px]">
        <div style={{ color: "var(--nyt-ink-muted)" }} className="font-medium">
          {editionLabel ?? "Monday, Nov. 23, 2026 · Late Edition"}
        </div>
        <div
          style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
          className="nyt-tabular text-[11px]"
        >
          {weatherLabel ?? "VOL. CLXXV · NO. 60,912 · 54°F CLEAR"}
        </div>
      </div>
      <div className="nyt-double-rule-top py-2.5 text-center">
        <div
          style={{
            fontFamily: "var(--nyt-font-serif)",
            color: "var(--nyt-ink)",
          }}
          className="text-[24px] leading-[1.06] font-bold tracking-[-0.025em] sm:text-[32px]"
        >
          The Metropolitan Chronicle
        </div>
      </div>
      <div style={{ borderTopColor: "var(--nyt-border)" }} className="border-t" />
    </div>
  );
}

/**
 * Canonical American broadsheet double horizontal rule (2px heavy ink + 3px gap + 1px hairline).
 */
export function NytDoubleRule({ className = "" }: { className?: string }) {
  return <div className={`nyt-double-rule-top w-full ${className}`} aria-hidden="true" />;
}

export function NytIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.75 : size === "sm" ? 1.6 : size === "lg" ? 1.5 : 1.55;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function NytSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="nyt-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type NytButtonVariant = "default" | "primary" | "ink" | "live" | "danger" | "ghost";

export function NytButton({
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
  variant?: NytButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--nyt-control-h-sm)"
      : size === "lg"
        ? "var(--nyt-control-h-lg)"
        : "var(--nyt-control-h)";

  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-5 text-[14px]"
        : "px-3.5 text-[13px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--nyt-primary-hover)" : "var(--nyt-primary)",
        color: "var(--nyt-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--nyt-primary-hover)" : "var(--nyt-primary)",
      };
    }
    if (variant === "ink") {
      return {
        backgroundColor:
          hovered && !isDisabled ? "var(--nyt-ink-btn-hover)" : "var(--nyt-ink-btn-bg)",
        color: "var(--nyt-ink-btn-fg)",
        borderColor: hovered && !isDisabled ? "var(--nyt-ink-btn-hover)" : "var(--nyt-ink-btn-bg)",
      };
    }
    if (variant === "live") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--nyt-live-hover)" : "var(--nyt-live)",
        color: "var(--nyt-ink-on-live)",
        borderColor: hovered && !isDisabled ? "var(--nyt-live-hover)" : "var(--nyt-live)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--nyt-danger-hover)" : "var(--nyt-danger)",
        color: "var(--nyt-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--nyt-danger-hover)" : "var(--nyt-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--nyt-surface-hover)" : "transparent",
        color: "var(--nyt-ink)",
        borderColor: "transparent",
      };
    }
    return {
      backgroundColor: hovered && !isDisabled ? "var(--nyt-surface-hover)" : "var(--nyt-surface)",
      color: "var(--nyt-ink)",
      borderColor: hovered && !isDisabled ? "var(--nyt-border-strong)" : "var(--nyt-border)",
    };
  })();

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        borderRadius: "var(--nyt-radius-xs)",
        fontFamily: "var(--nyt-font-sans)",
        ...palette,
      }}
      className={`nyt-ctrl nyt-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:translate-y-[0.5px]"
      } ${className}`}
    >
      {loading ? <NytSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export type NytBadgeTone = "slate" | "live" | "blue" | "red" | "tossup" | "verified" | "neutral";

export function NytBadge({
  tone = "neutral",
  solid = false,
  dot = false,
  children,
  className = "",
}: {
  tone?: NytBadgeTone;
  solid?: boolean;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const styleMap: Record<NytBadgeTone, React.CSSProperties> = {
    slate: solid
      ? { backgroundColor: "var(--nyt-primary)", color: "var(--nyt-ink-on-primary)" }
      : { backgroundColor: "var(--nyt-primary-soft)", color: "var(--nyt-primary-ink)" },
    live: solid
      ? { backgroundColor: "var(--nyt-live)", color: "var(--nyt-ink-on-live)" }
      : { backgroundColor: "var(--nyt-live-soft)", color: "var(--nyt-live-ink)" },
    blue: solid
      ? { backgroundColor: "var(--nyt-party-blue)", color: "var(--nyt-ink-on-party-blue)" }
      : { backgroundColor: "var(--nyt-party-blue-soft)", color: "var(--nyt-party-blue-ink)" },
    red: solid
      ? { backgroundColor: "var(--nyt-party-red)", color: "var(--nyt-ink-on-party-red)" }
      : { backgroundColor: "var(--nyt-party-red-soft)", color: "var(--nyt-party-red-ink)" },
    tossup: solid
      ? { backgroundColor: "var(--nyt-tossup)", color: "var(--nyt-ink-on-tossup)" }
      : { backgroundColor: "var(--nyt-tossup-soft)", color: "var(--nyt-tossup-ink)" },
    verified: solid
      ? { backgroundColor: "var(--nyt-verified)", color: "var(--nyt-ink-on-verified)" }
      : { backgroundColor: "var(--nyt-verified-soft)", color: "var(--nyt-verified-ink)" },
    neutral: {
      backgroundColor: "var(--nyt-surface-elevated)",
      color: "var(--nyt-ink-secondary)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--nyt-radius-pill)",
        fontFamily: "var(--nyt-font-sans)",
        ...styleMap[tone],
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] leading-[1.3] font-semibold tracking-[0.04em] ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: "currentColor" }}
          className={`inline-block h-1.5 w-1.5 rounded-full ${tone === "live" ? "nyt-live-dot" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function NytSectionHeader({
  kicker,
  title,
  liveLabel,
  action,
  withDoubleRule = true,
  className = "",
}: {
  kicker: string;
  title: string;
  liveLabel?: string;
  action?: React.ReactNode;
  withDoubleRule?: boolean;
  className?: string;
}) {
  return (
    <div className={className}>
      {withDoubleRule ? <NytDoubleRule className="mb-3" /> : null}
      <div className="flex flex-wrap items-end justify-between gap-2">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: "var(--nyt-primary-ink)", fontFamily: "var(--nyt-font-sans)" }}
              className="text-[11px] font-bold tracking-[0.09em] uppercase"
            >
              {kicker}
            </span>
            {liveLabel ? (
              <NytBadge tone="live" dot>
                {liveLabel}
              </NytBadge>
            ) : null}
          </div>
          <h2 className="nyt-headline mt-1 text-[20px] font-bold sm:text-[24px]">{title}</h2>
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}

export function NytDeskTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
}: {
  tabs: ReadonlyArray<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderBottomColor: "var(--nyt-border)" }}
      className="flex flex-wrap items-center gap-1 border-b"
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
              color: active ? "var(--nyt-ink)" : "var(--nyt-ink-secondary)",
              borderBottomColor: active ? "var(--nyt-rule-double)" : "transparent",
              fontFamily: "var(--nyt-font-sans)",
            }}
            className={`nyt-ctrl nyt-focus -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[12.5px] ${
              active ? "font-bold" : "font-medium hover:opacity-85"
            }`}
          >
            <span>{tab.label}</span>
            {typeof tab.count === "number" ? (
              <span
                style={{
                  color: active ? "var(--nyt-primary-ink)" : "var(--nyt-ink-muted)",
                  fontFamily: "var(--nyt-font-mono)",
                }}
                className="nyt-tabular text-[11px]"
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

/**
 * Clean-room SVG Semi-Circular Election Forecast Needle Gauge.
 * probabilityBlue: 0 (100% Civic Crimson) .. 50 (Toss-Up) .. 100 (100% Civic Blue).
 */
export function NytForecastNeedle({
  probabilityBlue,
  leftLabel,
  rightLabel,
  verdictLabel,
  subtitle,
}: {
  probabilityBlue: number;
  leftLabel: string;
  rightLabel: string;
  verdictLabel: string;
  subtitle?: string;
}) {
  const clamped = Math.max(2, Math.min(98, probabilityBlue));
  // 100% Blue => left (-78 deg from top vertical); 50% => 0 deg; 0% Blue => right (+78 deg)
  const angleDeg = ((50 - clamped) / 50) * 78;
  const rad = ((angleDeg - 90) * Math.PI) / 180;
  const cx = 160;
  const cy = 148;
  const rNeedle = 96;
  const tipX = cx + rNeedle * Math.cos(rad);
  const tipY = cy + rNeedle * Math.sin(rad);

  const verdictTone: NytBadgeTone = clamped >= 58 ? "blue" : clamped <= 42 ? "red" : "tossup";

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-surface)",
        borderColor: "var(--nyt-border)",
        borderRadius: "var(--nyt-radius-none)",
      }}
      className="flex flex-col items-center border p-4"
    >
      <svg
        viewBox="0 0 320 176"
        className="h-auto w-full max-w-[320px]"
        role="img"
        aria-label={`${verdictLabel} (${clamped}% ${leftLabel})`}
      >
        {/* Subtle background uncertainty arc */}
        <path
          d="M 38 148 A 122 122 0 0 1 282 148"
          fill="none"
          stroke="var(--nyt-surface-elevated)"
          strokeWidth="22"
        />
        {/* Civic Blue Zone (left) */}
        <path
          d="M 38 148 A 122 122 0 0 1 124 31"
          fill="none"
          stroke="var(--nyt-party-blue)"
          strokeWidth="16"
        />
        {/* Toss-Up Center Band */}
        <path
          d="M 124 31 A 122 122 0 0 1 196 31"
          fill="none"
          stroke="var(--nyt-tossup)"
          strokeWidth="16"
        />
        {/* Civic Crimson Zone (right) */}
        <path
          d="M 196 31 A 122 122 0 0 1 282 148"
          fill="none"
          stroke="var(--nyt-party-red)"
          strokeWidth="16"
        />
        {/* Center Toss-Up Tick */}
        <line
          x1="160"
          y1="16"
          x2="160"
          y2="38"
          stroke="var(--nyt-chart-axis)"
          strokeWidth="1.5"
          strokeDasharray="2 2"
        />
        {/* Probability Ticks */}
        <text
          x="26"
          y="166"
          fill="var(--nyt-party-blue-ink)"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--nyt-font-sans)"
        >
          {leftLabel}
        </text>
        <text
          x="294"
          y="166"
          textAnchor="end"
          fill="var(--nyt-party-red-ink)"
          fontSize="10.5"
          fontWeight="700"
          fontFamily="var(--nyt-font-sans)"
        >
          {rightLabel}
        </text>
        {/* Dynamic Needle */}
        <line
          x1={cx}
          y1={cy}
          x2={tipX.toFixed(1)}
          y2={tipY.toFixed(1)}
          stroke="var(--nyt-ink)"
          strokeWidth="3.5"
          strokeLinecap="round"
          style={{ transition: "all var(--nyt-dur-data) var(--nyt-ease-editorial)" }}
        />
        <circle cx={cx} cy={cy} r="7" fill="var(--nyt-ink)" />
        <circle cx={cx} cy={cy} r="3" fill="var(--nyt-bg)" />
      </svg>

      <div className="mt-1 flex flex-col items-center gap-1 text-center">
        <NytBadge tone={verdictTone}>{verdictLabel}</NytBadge>
        {subtitle ? (
          <p style={{ color: "var(--nyt-ink-muted)" }} className="mt-0.5 text-[12px]">
            {subtitle}
          </p>
        ) : null}
      </div>
    </div>
  );
}

export function NytInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  type = "text",
  leftIcon,
  disabled = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  type?: "text" | "email" | "search";
  leftIcon?: React.ReactNode;
  disabled?: boolean;
}) {
  const hintId = `${id}-hint`;
  const errId = `${id}-err`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--nyt-ink)", fontFamily: "var(--nyt-font-sans)" }}
        className="block text-[12px] font-semibold"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--nyt-control-h)",
          backgroundColor: "var(--nyt-surface-inset)",
          borderColor: error ? "var(--nyt-danger)" : "var(--nyt-border)",
          borderRadius: "var(--nyt-radius-xs)",
        }}
        className={`nyt-input-shell flex items-center gap-2 border px-2.5 ${
          error ? "nyt-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--nyt-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : hint ? hintId : undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ color: "var(--nyt-ink)", fontFamily: "var(--nyt-font-sans)" }}
          className="h-full min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-65"
        />
      </div>
      {error ? (
        <div
          id={errId}
          role="alert"
          style={{ color: "var(--nyt-danger-ink)" }}
          className="flex items-start gap-1.5 text-[12px] font-medium"
        >
          <NytIcon icon={AlertCircle} size="sm" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <div id={hintId} style={{ color: "var(--nyt-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export function NytSwitch({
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
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0">
        <div style={{ color: "var(--nyt-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div
            style={{ color: "var(--nyt-ink-muted)" }}
            className="mt-0.5 text-[12px] leading-snug"
          >
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nyt-primary)" : "var(--nyt-surface-elevated)",
          borderColor: checked ? "var(--nyt-primary)" : "var(--nyt-border-strong)",
          borderRadius: "var(--nyt-radius-pill)",
        }}
        className={`nyt-ctrl nyt-focus relative inline-flex h-[22px] w-[40px] shrink-0 items-center border p-[2px] ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nyt-ink-on-primary)" : "var(--nyt-ink)",
            borderRadius: "var(--nyt-radius-pill)",
            transform: checked ? "translateX(18px)" : "translateX(0px)",
          }}
          className="nyt-ctrl inline-block h-[16px] w-[16px]"
        />
      </button>
    </div>
  );
}

export function NytAlert({
  tone = "slate",
  title,
  children,
  action,
}: {
  tone?: "slate" | "live" | "verified" | "tossup";
  title: string;
  children: React.ReactNode;
  action?: React.ReactNode;
}) {
  const map = {
    slate: {
      bg: "var(--nyt-primary-soft)",
      border: "var(--nyt-primary)",
      ink: "var(--nyt-primary-ink)",
      icon: Info,
    },
    live: {
      bg: "var(--nyt-live-soft)",
      border: "var(--nyt-live)",
      ink: "var(--nyt-live-ink)",
      icon: Radio,
    },
    verified: {
      bg: "var(--nyt-verified-soft)",
      border: "var(--nyt-verified)",
      ink: "var(--nyt-verified-ink)",
      icon: CheckCircle2,
    },
    tossup: {
      bg: "var(--nyt-tossup-soft)",
      border: "var(--nyt-tossup)",
      ink: "var(--nyt-tossup-ink)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      style={{
        backgroundColor: map.bg,
        borderLeftColor: map.border,
        borderRadius: "var(--nyt-radius-none)",
      }}
      className="nyt-panel-in flex flex-wrap items-start justify-between gap-3 border-l-[3px] px-3.5 py-3"
    >
      <div className="flex min-w-0 flex-1 items-start gap-2.5">
        <span style={{ color: map.ink }} className="mt-0.5 shrink-0">
          <NytIcon icon={map.icon} size="md" />
        </span>
        <div className="min-w-0">
          <div style={{ color: map.ink }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--nyt-ink-secondary)" }}
            className="mt-0.5 text-[12.5px] leading-relaxed"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function NytSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--nyt-radius-none)" }}
      className={`nyt-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Default export: Interactive Broadsheet & Data-Desk Primitives Lab.
 */
export default function NytEditorialPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeDesk, setActiveDesk] = React.useState<"front" | "elections" | "opinion">(
    "elections"
  );
  const [needleProb, setNeedleProb] = React.useState<number>(68);
  const [refreshing, setRefreshing] = React.useState(false);
  const [giftCode, setGiftCode] = React.useState("MC-2026");
  const [breakingAlerts, setBreakingAlerts] = React.useState(true);

  const giftError =
    giftCode.trim().length > 0 && !/^MC-\d{4}-[A-Z0-9]{4}$/.test(giftCode.trim())
      ? isZh
        ? "请按 MC-2026-48K9 格式输入 12 位订户赠阅凭证码。"
        : "Use 12-character subscriber gift-pass format MC-2026-48K9."
      : null;

  const triggerSync = () => {
    setRefreshing(true);
    window.setTimeout(() => setRefreshing(false), 620);
  };

  const verdictLabel =
    needleProb >= 58
      ? isZh
        ? `民盟蓝色领先 · ${needleProb}%`
        : `Civic Blue Likely · ${needleProb}%`
      : needleProb <= 42
        ? isZh
          ? `联盟红方领先 · ${100 - needleProb}%`
          : `Civic Crimson Likely · ${100 - needleProb}%`
        : isZh
          ? `势均力敌 · ${needleProb}%`
          : `Toss-Up · ${needleProb}%`;

  return (
    <div
      style={{
        backgroundColor: "var(--nyt-bg)",
        color: "var(--nyt-ink)",
        fontFamily: "var(--nyt-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <ChronicleMasthead
          editionLabel={
            isZh ? "2026年11月23日 星期一 · 大都会晚版" : "Monday, Nov. 23, 2026 · Late Edition"
          }
          weatherLabel={
            isZh ? "第 175 卷 · 第 60,912 期 · 晴 12°C" : "VOL. CLXXV · NO. 60,912 · 54°F CLEAR"
          }
        />

        {/* Desk Tabs + Compact Mark */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <ChronicleMasthead compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--nyt-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.09em] uppercase"
              >
                {isZh
                  ? "美式大报与数据新闻台 · 原语实验室"
                  : "BROADSHEET & DATA DESK · PRIMITIVES LAB"}
              </div>
              <h1 className="nyt-headline text-[20px] font-bold sm:text-[24px]">
                {isZh
                  ? "双线报头、纵向栏规与选举指针组件"
                  : "Double Rules, Column Hairlines & Needle Gauge"}
              </h1>
            </div>
          </div>
          <NytButton
            variant="primary"
            size="sm"
            loading={refreshing}
            leftIcon={<NytIcon icon={RefreshCw} size="xs" />}
            onClick={triggerSync}
          >
            {isZh ? "拉取最新选区" : "Pull Precinct Feed"}
          </NytButton>
        </div>

        <NytDeskTabs
          ariaLabel={isZh ? "版块原语切换" : "Desk primitives switcher"}
          value={activeDesk}
          onChange={setActiveDesk}
          tabs={[
            { id: "front", label: isZh ? "头版要闻" : "Front Page", count: 8 },
            { id: "elections", label: isZh ? "数据新闻台" : "Data Desk", count: 14 },
            { id: "opinion", label: isZh ? "社评与专栏" : "Opinion", count: 5 },
          ]}
        />

        {/* Vertical Hairline 2-Column Showcase: Buttons/Badges vs Interactive Forecast Needle */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div
            style={{ borderColor: "var(--nyt-rule-column)" }}
            className="min-w-0 space-y-5 lg:col-span-7 lg:border-r lg:pr-6"
          >
            <NytSectionHeader
              withDoubleRule={false}
              kicker={isZh ? "按钮与状态矩阵" : "BUTTON & BADGE MATRIX"}
              title={
                isZh
                  ? "石板蓝订户按钮与实时语义徽章"
                  : "Slate-Blue Subscriber CTAs & Semantic Badges"
              }
              liveLabel={isZh ? "实时连线" : "LIVE"}
            />

            <div className="flex flex-wrap items-center gap-2">
              <NytButton variant="primary" leftIcon={<NytIcon icon={Bookmark} size="sm" />}>
                {isZh ? "订阅全站" : "Subscribe"}
              </NytButton>
              <NytButton variant="ink" leftIcon={<NytIcon icon={BookOpen} size="sm" />}>
                {isZh ? "今日纸媒版" : "Today's Paper"}
              </NytButton>
              <NytButton variant="live" leftIcon={<NytIcon icon={Radio} size="sm" />}>
                {isZh ? "突发直播" : "Live Briefing"}
              </NytButton>
              <NytButton variant="default">{isZh ? "保存稍后读" : "Save Story"}</NytButton>
              <NytButton variant="ghost">{isZh ? "分享链接" : "Share Gift"}</NytButton>
              <NytButton variant="danger" size="sm">
                {isZh ? "撤回快讯" : "Retract"}
              </NytButton>
              <NytButton variant="default" size="sm" disabled>
                {isZh ? "已锁定" : "Locked"}
              </NytButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <NytBadge tone="live" dot>
                {isZh ? "突发更新" : "LIVE UPDATES"}
              </NytBadge>
              <NytBadge tone="slate">{isZh ? "订户专享" : "SUBSCRIBER ONLY"}</NytBadge>
              <NytBadge tone="blue">{isZh ? "民盟蓝色 +4.2" : "CIVIC BLUE +4.2"}</NytBadge>
              <NytBadge tone="red">{isZh ? "联盟红方 +1.8" : "CRIMSON +1.8"}</NytBadge>
              <NytBadge tone="tossup">{isZh ? "胶着选区" : "TOSS-UP"}</NytBadge>
              <NytBadge tone="verified" dot>
                {isZh ? "已确认胜选" : "RACE CALLED"}
              </NytBadge>
              <NytBadge tone="neutral">{isZh ? "深度分析" : "ANALYSIS"}</NytBadge>
            </div>

            {/* Broadsheet Color Swatch Spec Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "纯墨黑" : "Broadsheet Ink",
                  token: "var(--nyt-ink)",
                  hex: "#121212",
                },
                {
                  label: isZh ? "石板蓝" : "Slate Primary",
                  token: "var(--nyt-primary)",
                  hex: "#326891",
                },
                {
                  label: isZh ? "突发绯红" : "Live Crimson",
                  token: "var(--nyt-live)",
                  hex: "#B91C1C",
                },
                {
                  label: isZh ? "已核实绿" : "Called Emerald",
                  token: "var(--nyt-verified)",
                  hex: "#146C43",
                },
              ].map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    backgroundColor: "var(--nyt-surface)",
                    borderColor: "var(--nyt-border)",
                  }}
                  className="border p-2"
                >
                  <div style={{ backgroundColor: sw.token }} className="h-6 w-full" />
                  <div className="mt-1.5 text-[11.5px] font-semibold">{sw.label}</div>
                  <div
                    style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                    className="nyt-tabular text-[10.5px]"
                  >
                    {sw.hex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Interactive Election Forecast Needle */}
          <div className="min-w-0 space-y-3 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <div
                style={{ color: "var(--nyt-primary-ink)" }}
                className="flex items-center gap-1.5 text-[11px] font-bold tracking-[0.09em] uppercase"
              >
                <NytIcon icon={BarChart3} size="xs" />
                <span>{isZh ? "实时预测指针仪" : "LIVE FORECAST NEEDLE"}</span>
              </div>
              <span
                style={{ color: "var(--nyt-ink-muted)", fontFamily: "var(--nyt-font-mono)" }}
                className="nyt-tabular text-[11px]"
              >
                84% IN
              </span>
            </div>

            <NytForecastNeedle
              probabilityBlue={needleProb}
              leftLabel={isZh ? "民盟蓝" : "CIVIC BLUE"}
              rightLabel={isZh ? "联盟红" : "CRIMSON"}
              verdictLabel={verdictLabel}
              subtitle={
                isZh
                  ? "点击下方情景按钮实时模拟指针偏转"
                  : "Toggle precinct scenarios below to swing forecast needle"
              }
            />

            <div className="flex flex-wrap gap-1.5">
              {[
                { label: isZh ? "郊区邮寄票 (+76%)" : "Suburban Mail (76%)", val: 76 },
                { label: isZh ? "当前开票 (68%)" : "Live Model (68%)", val: 68 },
                { label: isZh ? "胶着摇摆 (51%)" : "Toss-Up (51%)", val: 51 },
                { label: isZh ? "乡县反超 (31%)" : "Rural Surge (31%)", val: 31 },
              ].map((sc) => (
                <NytButton
                  key={sc.val}
                  variant={needleProb === sc.val ? "ink" : "default"}
                  size="sm"
                  onClick={() => setNeedleProb(sc.val)}
                >
                  {sc.label}
                </NytButton>
              ))}
            </div>
          </div>
        </div>

        <NytDoubleRule />

        {/* Validated Input, Switch, Alert & Skeleton Lab */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0 space-y-3">
            <NytInput
              id="nyt-prim-gift"
              label={isZh ? "订户赠阅凭证码实时校验" : "Subscriber Gift-Pass Validation"}
              value={giftCode}
              onChange={setGiftCode}
              placeholder="MC-2026-48K9"
              leftIcon={<NytIcon icon={Search} size="sm" />}
              hint={isZh ? "标准 12 位格式示例：MC-2026-48K9" : "Format example: MC-2026-48K9"}
              error={giftError}
            />
            <div className="flex flex-wrap gap-2">
              <NytButton
                variant="default"
                size="sm"
                leftIcon={<NytIcon icon={Check} size="xs" />}
                onClick={() => setGiftCode("MC-2026-48K9")}
              >
                {isZh ? "填入有效码" : "Fill Valid Pass"}
              </NytButton>
              <NytButton
                variant="ghost"
                size="sm"
                leftIcon={<NytIcon icon={RefreshCw} size="xs" />}
                onClick={() => setGiftCode("MC-ERR")}
              >
                {isZh ? "触发校验错误" : "Trigger Error"}
              </NytButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <NytSwitch
              label={isZh ? "突发选举快讯桌面提醒" : "Breaking Election Desk Alerts"}
              description={
                isZh
                  ? "仅在关键摇摆选区开票过半或官方确认胜选时推送。"
                  : "Notify only when key battleground precincts cross 50% or races are called."
              }
              checked={breakingAlerts}
              onChange={setBreakingAlerts}
            />
            <div className="space-y-1.5 pt-1">
              <div style={{ color: "var(--nyt-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "选区回报骨架加载态" : "Precinct Return Skeleton"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <NytSkeleton className="h-5" />
                <NytSkeleton className="h-5" />
                <NytSkeleton className="h-5" />
              </div>
            </div>
          </div>
        </div>

        <NytAlert
          tone="verified"
          title={
            isZh ? "大报双极与数据新闻台规范就绪" : "Broadsheet Polarity & Data Desk Audit Ready"
          }
          action={
            <NytButton variant="default" size="sm" leftIcon={<NytIcon icon={FileText} size="xs" />}>
              {isZh ? "查看版式规范" : "Read Spec"}
            </NytButton>
          }
        >
          {isZh
            ? "全部新闻纸底板、石板蓝订户主色与选举预测指针均已通过亮暗双极 WCAG 2.1 AA 对比度核验。"
            : "All newsprint surfaces, slate-blue subscriber accents, and forecast needle palettes verified for dual-polarity WCAG 2.1 AA."}
        </NytAlert>

        <footer
          style={{ borderTopColor: "var(--nyt-border)", color: "var(--nyt-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]"
        >
          <div className="flex items-center gap-2">
            <NytIcon icon={Globe} size="xs" />
            <span>
              {isZh
                ? "《大都会纪事报》· 美式大报洁净室设计系统研究"
                : "The Metropolitan Chronicle · Clean-Room Broadsheet Study"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <NytIcon icon={Clock} size="xs" />
            <NytIcon icon={SlidersHorizontal} size="xs" />
            <span style={{ fontFamily: "var(--nyt-font-mono)" }} className="nyt-tabular">
              DESK: {activeDesk.toUpperCase()} · {needleProb}%
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
