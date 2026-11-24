import {
  AlertTriangle,
  Check,
  CheckCircle2,
  Code2,
  Copy,
  Info,
  Layers,
  Palette,
  ShieldAlert,
  Sparkles,
  Terminal,
  Wand2,
} from "lucide-react";
import * as React from "react";

export type DsyCoreRole = "primary" | "secondary" | "accent" | "neutral";
export type DsyRole = DsyCoreRole | "info" | "success" | "warning" | "error";

export interface DsyRoleTokens {
  solid: string;
  hover: string;
  soft: string;
  ink: string;
  border: string;
  on: string;
}

export const DSY_ROLE_TOKENS: Record<DsyRole, DsyRoleTokens> = {
  primary: {
    solid: "var(--dsy-primary)",
    hover: "var(--dsy-primary-hover)",
    soft: "var(--dsy-primary-soft)",
    ink: "var(--dsy-primary-ink)",
    border: "var(--dsy-primary-border)",
    on: "var(--dsy-ink-on-primary)",
  },
  secondary: {
    solid: "var(--dsy-secondary)",
    hover: "var(--dsy-secondary-hover)",
    soft: "var(--dsy-secondary-soft)",
    ink: "var(--dsy-secondary-ink)",
    border: "var(--dsy-secondary-border)",
    on: "var(--dsy-ink-on-secondary)",
  },
  accent: {
    solid: "var(--dsy-accent)",
    hover: "var(--dsy-accent-hover)",
    soft: "var(--dsy-accent-soft)",
    ink: "var(--dsy-accent-ink)",
    border: "var(--dsy-accent-border)",
    on: "var(--dsy-ink-on-accent)",
  },
  neutral: {
    solid: "var(--dsy-neutral)",
    hover: "var(--dsy-neutral-hover)",
    soft: "var(--dsy-neutral-soft)",
    ink: "var(--dsy-neutral-ink)",
    border: "var(--dsy-neutral-border)",
    on: "var(--dsy-ink-on-neutral)",
  },
  info: {
    solid: "var(--dsy-info)",
    hover: "var(--dsy-info-hover)",
    soft: "var(--dsy-info-soft)",
    ink: "var(--dsy-info-ink)",
    border: "var(--dsy-info-border)",
    on: "var(--dsy-ink-on-info)",
  },
  success: {
    solid: "var(--dsy-success)",
    hover: "var(--dsy-success-hover)",
    soft: "var(--dsy-success-soft)",
    ink: "var(--dsy-success-ink)",
    border: "var(--dsy-success-border)",
    on: "var(--dsy-ink-on-success)",
  },
  warning: {
    solid: "var(--dsy-warning)",
    hover: "var(--dsy-warning-hover)",
    soft: "var(--dsy-warning-soft)",
    ink: "var(--dsy-warning-ink)",
    border: "var(--dsy-warning-border)",
    on: "var(--dsy-ink-on-warning)",
  },
  error: {
    solid: "var(--dsy-error)",
    hover: "var(--dsy-error-hover)",
    soft: "var(--dsy-error-soft)",
    ink: "var(--dsy-error-ink)",
    border: "var(--dsy-error-border)",
    on: "var(--dsy-ink-on-error)",
  },
};

export const CORE_ROLE_LABELS: Record<DsyCoreRole, { zh: string; en: string; tokenName: string }> =
  {
    primary: { zh: "主色靛紫", en: "Primary", tokenName: "--dsy-primary" },
    secondary: { zh: "洋红珊瑚", en: "Secondary", tokenName: "--dsy-secondary" },
    accent: { zh: "薄荷青碧", en: "Accent", tokenName: "--dsy-accent" },
    neutral: { zh: "深炭中性", en: "Neutral", tokenName: "--dsy-neutral" },
  };

/**
 * Clean-room four-petal semantic role mark for PetalKit Studio (zero daisyUI logo).
 */
export function PetalMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect x="2" y="2" width="12.5" height="12.5" rx="4.5" fill="var(--dsy-primary)" />
      <rect x="17.5" y="2" width="12.5" height="12.5" rx="4.5" fill="var(--dsy-secondary)" />
      <rect x="2" y="17.5" width="12.5" height="12.5" rx="4.5" fill="var(--dsy-accent)" />
      <rect x="17.5" y="17.5" width="12.5" height="12.5" rx="4.5" fill="var(--dsy-neutral)" />
    </svg>
  );
}

export function DsyIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 14 : size === "sm" ? 16 : size === "md" ? 18 : 20;
  const stroke = size === "xs" ? 2 : size === "lg" ? 1.75 : 1.85;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function DsySpinner({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <span
      className={`dsy-spinner inline-block shrink-0 rounded-full border-2 border-current border-r-transparent ${className}`}
      aria-hidden="true"
    />
  );
}

export interface DsyButtonProps extends Omit<
  React.ButtonHTMLAttributes<HTMLButtonElement>,
  "role"
> {
  tone?: DsyRole;
  variant?: "solid" | "soft" | "outline" | "ghost";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  radiusOverride?: string;
}

export function DsyButton({
  tone = "primary",
  variant = "solid",
  size = "md",
  loading = false,
  disabled = false,
  radiusOverride,
  className = "",
  style,
  children,
  type = "button",
  onMouseEnter,
  onMouseLeave,
  ...rest
}: DsyButtonProps) {
  const [hovered, setHovered] = React.useState(false);
  const tokens = DSY_ROLE_TOKENS[tone];
  const isDisabled = disabled || loading;

  const height =
    size === "sm"
      ? "var(--dsy-control-h-sm)"
      : size === "lg"
        ? "var(--dsy-control-h-lg)"
        : "var(--dsy-control-h)";
  const padClass =
    size === "sm" ? "px-3 text-[12px]" : size === "lg" ? "px-5 text-[14px]" : "px-4 text-[13px]";

  let bg = tokens.solid;
  let color = tokens.on;
  let borderColor = "transparent";
  let shadow = "var(--dsy-shadow-btn)";

  if (variant === "solid") {
    bg = hovered && !isDisabled ? tokens.hover : tokens.solid;
    color = tokens.on;
  } else if (variant === "soft") {
    bg = tokens.soft;
    color = tokens.ink;
    borderColor = hovered && !isDisabled ? tokens.border : "transparent";
    shadow = "none";
  } else if (variant === "outline") {
    bg = hovered && !isDisabled ? tokens.soft : "transparent";
    color = tokens.ink;
    borderColor = tokens.border;
    shadow = "none";
  } else {
    bg = hovered && !isDisabled ? "var(--dsy-surface-hover)" : "transparent";
    color = "var(--dsy-ink)";
    borderColor = "transparent";
    shadow = "none";
  }

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      onMouseEnter={(e) => {
        setHovered(true);
        onMouseEnter?.(e);
      }}
      onMouseLeave={(e) => {
        setHovered(false);
        onMouseLeave?.(e);
      }}
      style={{
        height,
        borderRadius: radiusOverride ?? "var(--dsy-radius-field)",
        backgroundColor: bg,
        color,
        borderColor,
        boxShadow: shadow,
        ...style,
      }}
      className={`dsy-ctrl dsy-press dsy-focus inline-flex items-center justify-center gap-2 border font-semibold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
      {...rest}
    >
      {loading && <DsySpinner className="h-3.5 w-3.5" />}
      {children}
    </button>
  );
}

export function DsyBadge({
  tone = "primary",
  variant = "soft",
  mono = false,
  dot = false,
  className = "",
  children,
}: {
  tone?: DsyRole;
  variant?: "solid" | "soft" | "outline";
  mono?: boolean;
  dot?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const tokens = DSY_ROLE_TOKENS[tone];
  const bg = variant === "solid" ? tokens.solid : variant === "soft" ? tokens.soft : "transparent";
  const color = variant === "solid" ? tokens.on : tokens.ink;
  const borderColor = variant === "outline" ? tokens.border : "transparent";

  return (
    <span
      style={{
        backgroundColor: bg,
        color,
        borderColor,
        borderRadius: "var(--dsy-radius-pill)",
        fontFamily: mono ? "var(--dsy-font-mono)" : "var(--dsy-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] leading-[1.4] font-semibold whitespace-nowrap ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: variant === "solid" ? tokens.on : tokens.solid }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
          aria-hidden="true"
        />
      )}
      {children}
    </span>
  );
}

export function DsyToggle({
  checked,
  onChange,
  tone = "primary",
  label,
  description,
  statusText,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  tone?: DsyRole;
  label: string;
  description?: string;
  statusText?: string;
  disabled?: boolean;
}) {
  const tokens = DSY_ROLE_TOKENS[tone];

  return (
    <div className="flex items-start justify-between gap-3">
      <div className="min-w-0 space-y-0.5">
        <div className="flex flex-wrap items-center gap-2">
          <span style={{ color: "var(--dsy-ink)" }} className="text-[13px] font-semibold">
            {label}
          </span>
          {statusText && (
            <DsyBadge tone={checked ? tone : "neutral"} variant="soft" mono>
              {statusText}
            </DsyBadge>
          )}
        </div>
        {description && (
          <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12px] leading-[1.55]">
            {description}
          </p>
        )}
      </div>

      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          borderRadius: "var(--dsy-radius-selector)",
          backgroundColor: checked ? tokens.solid : "var(--dsy-base-300)",
          borderColor: checked ? tokens.solid : "var(--dsy-border-strong)",
        }}
        className={`dsy-ctrl dsy-focus relative inline-flex h-7 w-12 shrink-0 items-center border-2 p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? tokens.on : "var(--dsy-base-100)",
            borderColor: checked ? "transparent" : "var(--dsy-border-strong)",
            transitionDuration: "var(--dsy-dur-toggle)",
            transitionTimingFunction: "var(--dsy-ease-spring)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="inline-block h-5 w-5 rounded-full border transition-transform"
        />
      </button>
    </div>
  );
}

export function DsyRoleSwitcher({
  value,
  onChange,
  locale = "zh",
  className = "",
}: {
  value: DsyCoreRole;
  onChange: (role: DsyCoreRole) => void;
  locale?: "zh" | "en";
  className?: string;
}) {
  const isZh = locale === "zh";
  const roles: DsyCoreRole[] = ["primary", "secondary", "accent", "neutral"];

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-base-200)",
        borderColor: "var(--dsy-border)",
        borderRadius: "var(--dsy-radius-box)",
      }}
      className={`inline-flex flex-wrap items-center gap-1.5 border p-1.5 ${className}`}
      role="group"
      aria-label={isZh ? "语义角色切换器" : "Semantic role switcher"}
    >
      {roles.map((roleKey) => {
        const active = value === roleKey;
        const tokens = DSY_ROLE_TOKENS[roleKey];
        const meta = CORE_ROLE_LABELS[roleKey];
        return (
          <button
            key={roleKey}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(roleKey)}
            style={{
              borderRadius: "var(--dsy-radius-field)",
              backgroundColor: active ? tokens.solid : "transparent",
              color: active ? tokens.on : "var(--dsy-ink-secondary)",
            }}
            className="dsy-ctrl dsy-press dsy-focus inline-flex h-8 cursor-pointer items-center gap-1.5 px-3 text-[12px] font-semibold whitespace-nowrap"
          >
            <span
              style={{
                backgroundColor: active ? tokens.on : tokens.solid,
              }}
              className="h-2 w-2 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span>{isZh ? meta.zh : meta.en}</span>
          </button>
        );
      })}
    </div>
  );
}

export function DsyCard({
  tier = "base-100",
  eyebrow,
  title,
  action,
  radiusOverride,
  className = "",
  children,
}: {
  tier?: "base-100" | "base-200" | "elevated";
  eyebrow?: string;
  title?: string;
  action?: React.ReactNode;
  radiusOverride?: string;
  className?: string;
  children: React.ReactNode;
}) {
  const bg =
    tier === "base-200"
      ? "var(--dsy-base-200)"
      : tier === "elevated"
        ? "var(--dsy-surface-elevated)"
        : "var(--dsy-base-100)";

  return (
    <section
      style={{
        backgroundColor: bg,
        borderColor: "var(--dsy-border)",
        borderRadius: radiusOverride ?? "var(--dsy-radius-box)",
        boxShadow: tier === "base-100" ? "var(--dsy-shadow-card)" : "none",
      }}
      className={`min-w-0 border p-4 sm:p-5 ${className}`}
    >
      {(eyebrow || title || action) && (
        <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 space-y-1">
            {eyebrow && (
              <div
                style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                className="text-[11px] font-semibold tracking-[0.1em] uppercase"
              >
                {eyebrow}
              </div>
            )}
            {title && (
              <h2
                style={{ color: "var(--dsy-ink)" }}
                className="text-[16px] leading-[1.3] font-bold tracking-[-0.015em]"
              >
                {title}
              </h2>
            )}
          </div>
          {action && <div className="shrink-0">{action}</div>}
        </div>
      )}
      {children}
    </section>
  );
}

export function DsyStat({
  label,
  value,
  desc,
  tone = "primary",
  icon,
}: {
  label: string;
  value: string;
  desc: string;
  tone?: DsyRole;
  icon?: React.ReactNode;
}) {
  const tokens = DSY_ROLE_TOKENS[tone];
  return (
    <div
      style={{
        backgroundColor: "var(--dsy-base-100)",
        borderColor: "var(--dsy-border)",
        borderRadius: "var(--dsy-radius-box)",
      }}
      className="min-w-0 border p-4"
    >
      <div className="flex items-start justify-between gap-2">
        <div style={{ color: "var(--dsy-ink-muted)" }} className="text-[12px] font-semibold">
          {label}
        </div>
        {icon && (
          <span
            style={{ backgroundColor: tokens.soft, color: tokens.ink }}
            className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg"
          >
            {icon}
          </span>
        )}
      </div>
      <div
        style={{ color: tokens.ink }}
        className="dsy-tabular mt-1.5 text-[24px] leading-[1.12] font-extrabold tracking-[-0.025em]"
      >
        {value}
      </div>
      <div
        style={{ color: "var(--dsy-ink-secondary)" }}
        className="mt-1 text-[12px] leading-[1.45]"
      >
        {desc}
      </div>
    </div>
  );
}

export function DsyMockupWindow({
  url = "petalkit.dev/theme-lab",
  badgeText,
  tone = "primary",
  children,
}: {
  url?: string;
  badgeText?: string;
  tone?: DsyRole;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--dsy-base-100)",
        borderColor: "var(--dsy-border)",
        borderRadius: "var(--dsy-radius-box)",
        boxShadow: "var(--dsy-shadow-mockup)",
      }}
      className="min-w-0 overflow-hidden border"
    >
      <div
        style={{
          backgroundColor: "var(--dsy-base-200)",
          borderColor: "var(--dsy-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span
            style={{ backgroundColor: "var(--dsy-error)" }}
            className="h-2.5 w-2.5 rounded-full"
          />
          <span
            style={{ backgroundColor: "var(--dsy-warning)" }}
            className="h-2.5 w-2.5 rounded-full"
          />
          <span
            style={{ backgroundColor: "var(--dsy-success)" }}
            className="h-2.5 w-2.5 rounded-full"
          />
        </div>
        <div
          style={{
            backgroundColor: "var(--dsy-base-100)",
            borderColor: "var(--dsy-border)",
            color: "var(--dsy-ink-muted)",
            fontFamily: "var(--dsy-font-mono)",
          }}
          className="min-w-0 flex-1 truncate rounded-full border px-3 py-0.5 text-center text-[11px] font-medium"
        >
          {url}
        </div>
        {badgeText && (
          <DsyBadge tone={tone} variant="soft" mono>
            {badgeText}
          </DsyBadge>
        )}
      </div>
      <div className="p-4 sm:p-5">{children}</div>
    </div>
  );
}

export interface DsyCodeLine {
  prefix: string;
  code: string;
  highlight?: "accent" | "primary" | "warning";
}

export function DsyMockupCode({
  lines,
  title,
  copyText,
  locale = "zh",
}: {
  lines: DsyCodeLine[];
  title?: string;
  copyText?: string;
  locale?: "zh" | "en";
}) {
  const [copied, setCopied] = React.useState(false);
  const isZh = locale === "zh";

  const handleCopy = () => {
    const payload = copyText ?? lines.map((line) => line.code).join("\n");
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(payload);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1400);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-surface-code)",
        color: "var(--dsy-ink-code)",
        borderColor: "var(--dsy-border-strong)",
        borderRadius: "var(--dsy-radius-box)",
        boxShadow: "var(--dsy-shadow-mockup)",
      }}
      className="min-w-0 overflow-hidden border"
    >
      <div
        style={{ borderColor: "var(--dsy-divider)" }}
        className="flex items-center justify-between gap-2 border-b px-4 py-2.5"
      >
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-1.5" aria-hidden="true">
            <span
              style={{ backgroundColor: "var(--dsy-error)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--dsy-warning)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--dsy-accent-brand)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
          </div>
          {title && (
            <span
              style={{ color: "var(--dsy-ink-code-muted)", fontFamily: "var(--dsy-font-mono)" }}
              className="text-[11px] font-medium"
            >
              {title}
            </span>
          )}
        </div>
        <button
          type="button"
          onClick={handleCopy}
          style={{
            color: "var(--dsy-ink-code)",
            backgroundColor: "var(--dsy-neutral-hover)",
            borderRadius: "var(--dsy-radius-field)",
            fontFamily: "var(--dsy-font-mono)",
          }}
          className="dsy-ctrl dsy-focus inline-flex h-7 cursor-pointer items-center gap-1.5 px-2.5 text-[11px] font-semibold"
        >
          <DsyIcon icon={copied ? Check : Copy} size="xs" />
          <span>{copied ? (isZh ? "已复制" : "Copied") : isZh ? "复制" : "Copy"}</span>
        </button>
      </div>

      <div
        style={{ fontFamily: "var(--dsy-font-mono)" }}
        className="overflow-x-auto py-3 text-[12px] leading-[1.7]"
      >
        {lines.map((line) => {
          const isHighlight = Boolean(line.highlight);
          const hlBg =
            line.highlight === "accent"
              ? "var(--dsy-accent)"
              : line.highlight === "warning"
                ? "var(--dsy-warning)"
                : line.highlight === "primary"
                  ? "var(--dsy-primary)"
                  : "transparent";
          const hlInk =
            line.highlight === "accent"
              ? "var(--dsy-ink-on-accent)"
              : line.highlight === "warning"
                ? "var(--dsy-ink-on-warning)"
                : line.highlight === "primary"
                  ? "var(--dsy-ink-on-primary)"
                  : "var(--dsy-ink-code)";
          return (
            <div
              key={`${line.prefix}-${line.code}`}
              style={{
                backgroundColor: hlBg,
                color: hlInk,
              }}
              className="flex items-baseline gap-3 px-4 py-0.5 whitespace-pre"
            >
              <span
                style={{ color: isHighlight ? hlInk : "var(--dsy-ink-code-muted)" }}
                className="dsy-tabular w-4 shrink-0 text-right select-none"
              >
                {line.prefix}
              </span>
              <span>{line.code}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export function DsyChatBubble({
  align = "start",
  tone = "primary",
  author,
  time,
  footer,
  message,
}: {
  align?: "start" | "end";
  tone?: DsyCoreRole;
  author: string;
  time: string;
  footer?: string;
  message: string;
}) {
  const tokens = DSY_ROLE_TOKENS[tone];
  const isEnd = align === "end";

  return (
    <div className={`dsy-pop-in flex flex-col ${isEnd ? "items-end" : "items-start"}`}>
      <div className="mb-1 flex items-center gap-2 text-[11px]">
        <span style={{ color: "var(--dsy-ink)" }} className="font-semibold">
          {author}
        </span>
        <span
          style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
          className="dsy-tabular"
        >
          {time}
        </span>
      </div>
      <div
        style={{
          backgroundColor: tokens.solid,
          color: tokens.on,
          borderRadius: "var(--dsy-radius-box)",
          borderBottomLeftRadius: isEnd ? "var(--dsy-radius-box)" : "4px",
          borderBottomRightRadius: isEnd ? "4px" : "var(--dsy-radius-box)",
        }}
        className="max-w-[88%] px-3.5 py-2.5 text-[13px] leading-[1.55] font-medium sm:max-w-[78%]"
      >
        {message}
      </div>
      {footer && (
        <span style={{ color: "var(--dsy-ink-muted)" }} className="mt-1 text-[11px]">
          {footer}
        </span>
      )}
    </div>
  );
}

export function DsyAlert({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "success" | "warning" | "error";
  title: string;
  children: React.ReactNode;
}) {
  const tokens = DSY_ROLE_TOKENS[tone];
  const IconComp =
    tone === "success"
      ? CheckCircle2
      : tone === "warning"
        ? AlertTriangle
        : tone === "error"
          ? ShieldAlert
          : Info;

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: tokens.soft,
        borderColor: tokens.border,
        borderRadius: "var(--dsy-radius-box)",
      }}
      className="flex items-start gap-3 border p-3.5"
    >
      <span style={{ color: tokens.ink }} className="mt-0.5 shrink-0">
        <DsyIcon icon={IconComp} size="md" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: tokens.ink }} className="text-[13px] font-bold">
          {title}
        </div>
        <div style={{ color: "var(--dsy-ink-secondary)" }} className="text-[12.5px] leading-[1.55]">
          {children}
        </div>
      </div>
    </div>
  );
}

export function DsyInput({
  label,
  value,
  onChange,
  placeholder,
  error,
  helperText,
  mono = false,
  id,
  type = "text",
}: {
  label: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  error?: string;
  helperText?: string;
  mono?: boolean;
  id?: string;
  type?: string;
}) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="space-y-1.5">
      <label
        htmlFor={inputId}
        style={{ color: "var(--dsy-ink)" }}
        className="block text-[12.5px] font-semibold"
      >
        {label}
      </label>
      <input
        id={inputId}
        type={type}
        value={value}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errId : undefined}
        onChange={(e) => onChange(e.target.value)}
        style={{
          height: "var(--dsy-control-h)",
          backgroundColor: "var(--dsy-base-100)",
          color: "var(--dsy-ink)",
          borderColor: error ? "var(--dsy-error)" : "var(--dsy-border-strong)",
          borderRadius: "var(--dsy-radius-field)",
          fontFamily: mono ? "var(--dsy-font-mono)" : "var(--dsy-font-sans)",
        }}
        className={`dsy-ctrl dsy-focus w-full border px-3 text-[13px] outline-none ${
          error ? "dsy-input-error" : ""
        }`}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--dsy-error-ink)" }}
          className="text-[12px] font-semibold"
        >
          {error}
        </p>
      ) : (
        helperText && (
          <p style={{ color: "var(--dsy-ink-muted)" }} className="text-[12px]">
            {helperText}
          </p>
        )
      )}
    </div>
  );
}

export function DsySkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--dsy-radius-field)" }}
      className={`dsy-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export default function DaisyUiPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeRole, setActiveRole] = React.useState<DsyCoreRole>("primary");
  const [toggles, setToggles] = React.useState({
    semanticTokens: true,
    tactileScale: true,
    strictContrast: true,
    mockupChrome: false,
  });
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [themeSlug, setThemeSlug] = React.useState("petalkit-vivid");
  const [slugError, setSlugError] = React.useState("");

  const handleSlugChange = (next: string) => {
    setThemeSlug(next);
    if (!/^[a-z0-9-]+$/.test(next)) {
      setSlugError(
        isZh
          ? "主题标识仅允许小写字母、数字和连字符（例如 petalkit-vivid）。"
          : "Theme slug accepts lowercase letters, digits, and hyphens only (e.g. petalkit-vivid)."
      );
    } else {
      setSlugError("");
    }
  };

  const triggerLoading = () => {
    setLoadingDemo(true);
    window.setTimeout(() => setLoadingDemo(false), 900);
  };

  const roleMeta = CORE_ROLE_LABELS[activeRole];

  return (
    <div
      style={{
        backgroundColor: "var(--dsy-bg)",
        color: "var(--dsy-ink)",
        fontFamily: "var(--dsy-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header with Live Semantic Role Switcher */}
        <header
          style={{
            backgroundColor: "var(--dsy-base-100)",
            borderColor: "var(--dsy-border)",
            borderRadius: "var(--dsy-radius-box)",
            boxShadow: "var(--dsy-shadow-card)",
          }}
          className="flex flex-col gap-4 border p-5 lg:flex-row lg:items-center lg:justify-between"
        >
          <div className="flex min-w-0 items-center gap-3.5">
            <PetalMark className="h-9 w-9" />
            <div className="min-w-0 space-y-0.5">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  style={{ color: "var(--dsy-ink)" }}
                  className="text-[18px] font-extrabold tracking-[-0.02em]"
                >
                  {isZh ? "PetalKit · daisyUI 语义原语实验室" : "PetalKit · daisyUI Primitives Lab"}
                </span>
                <DsyBadge tone={activeRole} variant="solid" mono>
                  {roleMeta.tokenName}
                </DsyBadge>
              </div>
              <p style={{ color: "var(--dsy-ink-secondary)" }} className="text-[13px]">
                {isZh
                  ? "切换下方四种语义角色，实时驱动按钮、开关、徽章与浏览器样机——零硬编码色值，双极 AA >= 4.5:1。"
                  : "Switch between the 4 semantic roles below to re-theme buttons, toggles, badges, and mockups live — 100% WCAG 2.1 AA."}
              </p>
            </div>
          </div>

          <DsyRoleSwitcher value={activeRole} onChange={setActiveRole} locale={locale} />
        </header>

        {/* Main Grid */}
        <div className="grid gap-6 lg:grid-cols-12">
          {/* 1. Semantic Button Matrix */}
          <DsyCard
            className="lg:col-span-7"
            eyebrow={isZh ? "01 · 语义按钮矩阵" : "01 · SEMANTIC BUTTON MATRIX"}
            title={
              isZh
                ? "四核心角色 × 四态工艺（Solid / Soft / Outline / Ghost）"
                : "4 Core Semantic Roles × 4 Tactile Treatments"
            }
            action={
              <DsyButton
                tone={activeRole}
                variant="solid"
                size="sm"
                loading={loadingDemo}
                onClick={triggerLoading}
              >
                <DsyIcon icon={Wand2} size="xs" />
                <span>{isZh ? "测试加载态" : "Test Loading"}</span>
              </DsyButton>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                <DsyButton tone="primary" variant="solid">
                  {isZh ? "Primary 主色" : "Primary"}
                </DsyButton>
                <DsyButton tone="secondary" variant="solid">
                  {isZh ? "Secondary 次色" : "Secondary"}
                </DsyButton>
                <DsyButton tone="accent" variant="solid">
                  {isZh ? "Accent 点缀" : "Accent"}
                </DsyButton>
                <DsyButton tone="neutral" variant="solid">
                  {isZh ? "Neutral 中性" : "Neutral"}
                </DsyButton>
                <DsyButton tone="error" variant="solid">
                  {isZh ? "Error 危险" : "Error"}
                </DsyButton>
              </div>

              <div className="flex flex-wrap gap-2">
                <DsyButton tone="primary" variant="soft">
                  {isZh ? "Soft 主色" : "Soft Primary"}
                </DsyButton>
                <DsyButton tone="secondary" variant="soft">
                  {isZh ? "Soft 次色" : "Soft Secondary"}
                </DsyButton>
                <DsyButton tone="accent" variant="soft">
                  {isZh ? "Soft 点缀" : "Soft Accent"}
                </DsyButton>
                <DsyButton tone="primary" variant="outline">
                  {isZh ? "Outline 描边" : "Outline"}
                </DsyButton>
                <DsyButton tone="neutral" variant="ghost">
                  {isZh ? "Ghost 幽灵" : "Ghost"}
                </DsyButton>
                <DsyButton tone={activeRole} variant="solid" disabled>
                  {isZh ? "Disabled 禁用" : "Disabled"}
                </DsyButton>
              </div>

              {/* Base-100 / Base-200 / Base-300 Surface Ladder */}
              <div className="space-y-2 pt-2">
                <div
                  style={{ color: "var(--dsy-ink-muted)", fontFamily: "var(--dsy-font-mono)" }}
                  className="text-[11px] font-semibold tracking-[0.08em] uppercase"
                >
                  {isZh
                    ? "三阶基础表面梯队 (base-100 / base-200 / base-300)"
                    : "TIERED BASE LADDER (base-100 / base-200 / base-300)"}
                </div>
                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  {(
                    [
                      {
                        label: "base-100",
                        varName: "--dsy-base-100",
                        note: isZh ? "卡片与主内容面" : "Card & Primary Stage",
                      },
                      {
                        label: "base-200",
                        varName: "--dsy-base-200",
                        note: isZh ? "画布与侧栏底槽" : "Canvas & Sidebar Well",
                      },
                      {
                        label: "base-300",
                        varName: "--dsy-base-300",
                        note: isZh ? "轨槽、骨架与分隔" : "Tracks & Skeletons",
                      },
                    ] as const
                  ).map((tier) => (
                    <div
                      key={tier.label}
                      style={{
                        backgroundColor: `var(${tier.varName})`,
                        borderColor: "var(--dsy-border)",
                        borderRadius: "var(--dsy-radius-field)",
                      }}
                      className="border p-3"
                    >
                      <div
                        style={{ color: "var(--dsy-ink)", fontFamily: "var(--dsy-font-mono)" }}
                        className="text-[12px] font-bold"
                      >
                        {tier.label}
                      </div>
                      <div
                        style={{ color: "var(--dsy-ink-muted)" }}
                        className="mt-0.5 text-[11.5px]"
                      >
                        {tier.note}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </DsyCard>

          {/* 2. Chunky Tactile Toggles & Input Validation */}
          <DsyCard
            className="lg:col-span-5"
            eyebrow={isZh ? "02 · 实体开关与校验" : "02 · TACTILE TOGGLES & VALIDATION"}
            title={isZh ? "语义色切换开关与 7 态输入框" : "Role-Colored Toggles & 7-State Input"}
          >
            <div className="space-y-4">
              <DsyToggle
                checked={toggles.semanticTokens}
                onChange={(v) => setToggles((s) => ({ ...s, semanticTokens: v }))}
                tone="primary"
                label={isZh ? "启用语义角色令牌" : "Semantic Color Roles"}
                statusText={toggles.semanticTokens ? "ON" : "OFF"}
                description={
                  isZh
                    ? "组件自动跟随 active role 与亮暗极性同步更新。"
                    : "Automatically flips surfaces and contrast inks across polarities."
                }
              />
              <DsyToggle
                checked={toggles.tactileScale}
                onChange={(v) => setToggles((s) => ({ ...s, tactileScale: v }))}
                tone="secondary"
                label={isZh ? "按钮按压缩放手感" : "Tactile Button Press"}
                statusText={toggles.tactileScale ? "0.97×" : "FLAT"}
              />
              <DsyToggle
                checked={toggles.strictContrast}
                onChange={(v) => setToggles((s) => ({ ...s, strictContrast: v }))}
                tone="accent"
                label={isZh ? "WCAG AA 对比度锁" : "Strict WCAG AA Lock"}
                statusText={toggles.strictContrast ? ">= 4.5:1" : "WARN"}
              />

              <div style={{ borderColor: "var(--dsy-divider)" }} className="border-t pt-4">
                <DsyInput
                  label={isZh ? "自定义主题标识 (kebab-case)" : "Custom Theme Slug (kebab-case)"}
                  value={themeSlug}
                  onChange={handleSlugChange}
                  mono
                  error={slugError}
                  helperText={
                    isZh
                      ? "输入空格或大写字母可即时触发 --dsy-error 错误环。"
                      : "Type uppercase letters or spaces to verify inline validation alert."
                  }
                />
              </div>

              <div className="grid grid-cols-3 gap-2 pt-1">
                <DsySkeleton className="h-4" />
                <DsySkeleton className="h-4" />
                <DsySkeleton className="h-4" />
              </div>
            </div>
          </DsyCard>

          {/* 3. Signature Mockups + Live Role Preview */}
          <div className="grid gap-6 lg:col-span-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <DsyMockupWindow
                url={`petalkit.dev/roles/${activeRole}`}
                badgeText={activeRole.toUpperCase()}
                tone={activeRole}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    <DsyBadge tone={activeRole} variant="solid" dot>
                      {isZh ? `当前角色：${roleMeta.zh}` : `Active: ${roleMeta.en}`}
                    </DsyBadge>
                    <DsyBadge tone="info" variant="soft">
                      <DsyIcon icon={Layers} size="xs" />
                      Tailwind v4
                    </DsyBadge>
                    <DsyBadge tone="success" variant="outline" mono>
                      0 kB JS
                    </DsyBadge>
                  </div>
                  <p
                    style={{ color: "var(--dsy-ink-secondary)" }}
                    className="text-[13px] leading-[1.6]"
                  >
                    {isZh
                      ? "点击页面右上角的四色语义切换栏，即可看到此浏览器样机内的按钮、徽章和边框无需手写暗色覆盖类便自动保持 AA 级可读性。"
                      : "Click the semantic role switcher in the header to re-theme every button, badge, and accent border inside this browser mockup while maintaining AA contrast."}
                  </p>
                  <div className="flex flex-wrap items-center gap-2.5">
                    <DsyButton tone={activeRole} variant="solid" size="sm">
                      <DsyIcon icon={Sparkles} size="xs" />
                      <span>{isZh ? "应用语义主按钮" : "Primary Action"}</span>
                    </DsyButton>
                    <DsyButton tone={activeRole} variant="soft" size="sm">
                      <DsyIcon icon={Palette} size="xs" />
                      <span>{isZh ? "柔底次按钮" : "Soft Variant"}</span>
                    </DsyButton>
                    <DsyButton tone={activeRole} variant="outline" size="sm">
                      <DsyIcon icon={Code2} size="xs" />
                      <span>{isZh ? "描边变体" : "Outline"}</span>
                    </DsyButton>
                  </div>
                </div>
              </DsyMockupWindow>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <DsyMockupCode
                title="app.css · Tailwind v4 Semantic Theme"
                locale={locale}
                lines={[
                  { prefix: "$", code: "pnpm add -D petalkit-ui" },
                  {
                    prefix: ">",
                    code: `@plugin "petalkit" { active-role: ${activeRole}; }`,
                    highlight: activeRole === "accent" ? "accent" : "primary",
                  },
                  { prefix: ">", code: `<button class="btn btn-${activeRole}">Ship</button>` },
                  { prefix: "✓", code: "WCAG 2.1 AA verified (>= 4.69:1 across light & dark)" },
                ]}
              />
            </div>
          </div>

          {/* 4. Four Feedback Alerts */}
          <DsyCard
            className="lg:col-span-12"
            eyebrow={isZh ? "03 · 四态语义反馈与徽章墙" : "03 · FEEDBACK ALERTS & BADGE WALL"}
            title={
              isZh
                ? "Info / Success / Warning / Error 高可读语义条"
                : "High-Contrast Semantic Feedback Banners"
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {(
                  [
                    "primary",
                    "secondary",
                    "accent",
                    "neutral",
                    "info",
                    "success",
                    "warning",
                    "error",
                  ] as const
                ).map((role) => (
                  <DsyBadge key={role} tone={role} variant="soft" dot mono>
                    {role}
                  </DsyBadge>
                ))}
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <DsyAlert
                  tone="info"
                  title={isZh ? "语义类名大幅缩减 HTML 体积" : "Semantic Classes Cut Markup Bloat"}
                >
                  {isZh
                    ? "用单个角色类名替代 12 个明暗前缀原子类，组件更易读且支持零成本多主题切换。"
                    : "Replace verbose light/dark utility chains with compact semantic role tokens that invert automatically."}
                </DsyAlert>
                <DsyAlert
                  tone="success"
                  title={isZh ? "亮暗双极对比度全部通过 AA" : "Dual-Polarity AA Contrast Verified"}
                >
                  {isZh
                    ? "所有 8 组语义角色在亮色 base-300 与暗色 elevated 表面下均超过 4.69:1 对比度。"
                    : "All 8 semantic roles clear >= 4.69:1 over worst-case light base-300 and dark elevated surfaces."}
                </DsyAlert>
                <DsyAlert
                  tone="warning"
                  title={
                    isZh
                      ? "切勿在明亮薄荷青底上使用纯白字"
                      : "Guard Light Accent Foreground Polarity"
                  }
                >
                  {isZh
                    ? "暗色模式下 --dsy-accent 自动配对深墨绿 --dsy-ink-on-accent 达到 8.92:1 对比度。"
                    : "In dark mode, luminous --dsy-accent pairs automatically with deep --dsy-ink-on-accent for 8.92:1 contrast."}
                </DsyAlert>
                <DsyAlert
                  tone="error"
                  title={isZh ? "检测到非法主题命名格式" : "Invalid Theme Token Identifier"}
                >
                  {isZh
                    ? "发布到主题注册表前请使用小写连字符命名，并确保同时声明亮暗两组表面变量。"
                    : "Use lowercase kebab-case slugs and declare both light and dark surface ladders before publishing."}
                </DsyAlert>
              </div>
            </div>
          </DsyCard>
        </div>

        {/* Footer */}
        <footer
          style={{ borderColor: "var(--dsy-divider)", color: "var(--dsy-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-4 text-[12px]"
        >
          <span className="inline-flex items-center gap-1.5">
            <DsyIcon icon={Terminal} size="xs" />
            <span>
              {isZh
                ? "PetalKit Studio · 100% 洁净室语义组件示范"
                : "PetalKit Studio · 100% Clean-Room Semantic Study"}
            </span>
          </span>
          <span style={{ fontFamily: "var(--dsy-font-mono)" }}>
            --dsy-base-100 / 200 / 300 · WCAG AA
          </span>
        </footer>
      </div>
    </div>
  );
}
