import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Grid,
  Info,
  Layers,
  MousePointer2,
  Pause,
  Play,
  Plus,
  RefreshCw,
  RotateCcw,
  Search,
  Share2,
  Sparkles,
  StickyNote,
  ThumbsUp,
  Trash2,
  Users,
} from "lucide-react";
import * as React from "react";

export type MroLocale = "zh" | "en";
export type MroStickyTone = "sun" | "mint" | "coral" | "sky";
export type MroCursorTone = "violet" | "teal" | "coral";
export type MroButtonVariant = "default" | "primary" | "sun" | "ghost" | "danger";
export type MroBadgeTone = "cobalt" | "sun" | "success" | "warning" | "danger" | "neutral";

/**
 * Clean-room BoardSpark Canvas geometric folded-sticky emblem (zero Miro trademarks).
 */
export function BoardSparkMark({
  compact = false,
  locale = "zh",
  subtitle,
  className = "",
}: {
  compact?: boolean;
  locale?: MroLocale;
  subtitle?: string;
  className?: string;
}) {
  const isZh = locale === "zh";
  const badge = (
    <span
      style={{
        backgroundColor: "var(--mro-sun)",
        color: "var(--mro-ink-on-sun)",
        borderColor: "var(--mro-sun-border)",
        borderRadius: "var(--mro-radius-sm)",
      }}
      className="relative inline-flex h-8 w-8 shrink-0 items-center justify-center border font-extrabold select-none"
      aria-hidden="true"
    >
      <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
        <path
          d="M3.5 4.25C3.5 3.56 4.06 3 4.75 3H15.25C15.94 3 16.5 3.56 16.5 4.25V12.5L12.5 16.5H4.75C4.06 16.5 3.5 15.94 3.5 15.25V4.25Z"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinejoin="round"
        />
        <path
          d="M12.2 16.2V12.8C12.2 12.47 12.47 12.2 12.8 12.2H16.2"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
        />
        <path
          d="M6.8 7.6H12.8M6.8 10.6H10.4"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        />
      </svg>
    </span>
  );

  if (compact) {
    return (
      <div
        className={`inline-flex items-center ${className}`}
        aria-label={isZh ? "板火协作白板" : "BoardSpark Canvas"}
      >
        {badge}
      </div>
    );
  }

  return (
    <div className={`inline-flex min-w-0 items-center gap-2.5 ${className}`}>
      {badge}
      <div className="min-w-0">
        <div
          style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
          className="truncate text-[14.5px] leading-tight font-bold tracking-[-0.02em]"
        >
          {isZh ? "板火协作白板" : "BoardSpark Canvas"}
        </div>
        {subtitle ? (
          <div
            style={{ color: "var(--mro-ink-muted)" }}
            className="truncate text-[11px] font-medium"
          >
            {subtitle}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export function MroIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.85 : size === "sm" ? 1.8 : size === "lg" ? 1.65 : 1.75;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function MroSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="mro-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export function MroFloatingToolbar({
  children,
  orientation = "horizontal",
  className = "",
  ariaLabel,
}: {
  children: React.ReactNode;
  orientation?: "horizontal" | "vertical";
  className?: string;
  ariaLabel?: string;
}) {
  return (
    <div
      role="toolbar"
      aria-label={ariaLabel}
      aria-orientation={orientation}
      style={{
        backgroundColor: "var(--mro-surface)",
        borderColor: "var(--mro-border)",
        borderRadius: "var(--mro-radius-md)",
        boxShadow: "var(--mro-shadow-toolbar)",
      }}
      className={`border ${
        orientation === "vertical"
          ? "flex flex-col items-center gap-1.5 p-1.5"
          : "flex flex-wrap items-center gap-1.5 px-2.5 py-1.5"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function MroSectionHeader({
  eyebrow,
  title,
  description,
  action,
  className = "",
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  action?: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={`flex flex-wrap items-end justify-between gap-3 ${className}`}>
      <div className="min-w-0 space-y-1">
        {eyebrow ? (
          <div
            style={{ color: "var(--mro-primary-ink)" }}
            className="text-[11px] font-bold tracking-[0.07em] uppercase"
          >
            {eyebrow}
          </div>
        ) : null}
        <h2
          style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-display)" }}
          className="mro-display text-[20px] font-bold sm:text-[22px]"
        >
          {title}
        </h2>
        {description ? (
          <p
            style={{ color: "var(--mro-ink-secondary)" }}
            className="max-w-prose text-[13.5px] leading-relaxed"
          >
            {description}
          </p>
        ) : null}
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function MroButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  active = false,
  leftIcon,
  rightIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
  ariaPressed,
}: {
  variant?: MroButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  active?: boolean;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
  className?: string;
  children?: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
  ariaPressed?: boolean;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--mro-control-h-sm)"
      : size === "lg"
        ? "var(--mro-control-h-lg)"
        : "var(--mro-control-h)";

  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-4.5 text-[14px]"
        : "px-3.5 text-[13px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mro-primary-hover)" : "var(--mro-primary)",
        color: "var(--mro-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--mro-primary-hover)" : "var(--mro-primary)",
      };
    }
    if (variant === "sun") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mro-sun-hover)" : "var(--mro-sun)",
        color: "var(--mro-ink-on-sun)",
        borderColor: "var(--mro-sun-border)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mro-danger-hover)" : "var(--mro-danger)",
        color: "var(--mro-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--mro-danger-hover)" : "var(--mro-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: active
          ? "var(--mro-primary-soft)"
          : hovered && !isDisabled
            ? "var(--mro-surface-hover)"
            : "transparent",
        color: active ? "var(--mro-primary-ink)" : "var(--mro-ink)",
        borderColor: "transparent",
      };
    }
    if (active) {
      return {
        backgroundColor: "var(--mro-primary-soft)",
        color: "var(--mro-primary-ink)",
        borderColor: "var(--mro-primary)",
      };
    }
    return {
      backgroundColor:
        hovered && !isDisabled ? "var(--mro-surface-hover)" : "var(--mro-surface-elevated)",
      color: "var(--mro-ink)",
      borderColor: hovered && !isDisabled ? "var(--mro-border-strong)" : "var(--mro-border)",
    };
  })();

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-label={ariaLabel}
      aria-busy={loading || undefined}
      aria-pressed={ariaPressed}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        borderRadius: "var(--mro-radius-sm)",
        ...palette,
      }}
      className={`mro-ctrl mro-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      } ${className}`}
    >
      {loading ? <MroSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      {children}
      {!loading ? rightIcon : null}
    </button>
  );
}

export function MroBadge({
  tone = "neutral",
  children,
  className = "",
}: {
  tone?: MroBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<MroBadgeTone, React.CSSProperties> = {
    cobalt: {
      backgroundColor: "var(--mro-primary-soft)",
      color: "var(--mro-primary-ink)",
      borderColor: "transparent",
    },
    sun: {
      backgroundColor: "var(--mro-sun-soft)",
      color: "var(--mro-sun-ink)",
      borderColor: "transparent",
    },
    success: {
      backgroundColor: "var(--mro-success-soft)",
      color: "var(--mro-success-ink)",
      borderColor: "transparent",
    },
    warning: {
      backgroundColor: "var(--mro-warning-soft)",
      color: "var(--mro-warning-ink)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--mro-danger-soft)",
      color: "var(--mro-danger-ink)",
      borderColor: "transparent",
    },
    neutral: {
      backgroundColor: "var(--mro-surface-elevated)",
      color: "var(--mro-ink-secondary)",
      borderColor: "var(--mro-border)",
    },
  };

  return (
    <span
      style={{
        ...styles[tone],
        borderRadius: "var(--mro-radius-pill)",
      }}
      className={`inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] leading-tight font-semibold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export function MroCursorPill({
  name,
  roleLabel,
  tone = "violet",
  drift = false,
  className = "",
}: {
  name: string;
  roleLabel?: string;
  tone?: MroCursorTone;
  drift?: boolean;
  className?: string;
}) {
  const bgVar =
    tone === "teal"
      ? "var(--mro-cursor-teal)"
      : tone === "coral"
        ? "var(--mro-cursor-coral)"
        : "var(--mro-cursor-violet)";
  const fgVar =
    tone === "teal"
      ? "var(--mro-ink-on-cursor-teal)"
      : tone === "coral"
        ? "var(--mro-ink-on-cursor-coral)"
        : "var(--mro-ink-on-cursor-violet)";

  return (
    <div
      className={`inline-flex items-start gap-0.5 select-none ${drift ? "mro-cursor-drift" : ""} ${className}`}
    >
      <svg
        width="13"
        height="13"
        viewBox="0 0 14 14"
        style={{ color: bgVar }}
        className="shrink-0"
        aria-hidden="true"
      >
        <path
          d="M1.5 1.5L12.2 6.1L7.3 7.6L5.6 12.5L1.5 1.5Z"
          fill="currentColor"
          stroke="var(--mro-surface)"
          strokeWidth="1"
          strokeLinejoin="round"
        />
      </svg>
      <span
        style={{
          backgroundColor: bgVar,
          color: fgVar,
          borderRadius: "var(--mro-radius-pill)",
          boxShadow: "var(--mro-shadow-card)",
        }}
        className="mt-1 inline-flex items-center gap-1 px-2 py-0.5 text-[11px] leading-none font-semibold whitespace-nowrap"
      >
        <span>{name}</span>
        {roleLabel ? <span className="font-medium">· {roleLabel}</span> : null}
      </span>
    </div>
  );
}

export function MroStickyNote({
  tone = "sun",
  tag,
  body,
  author,
  votes = 0,
  voted = false,
  onVote,
  onRemove,
  isNew = false,
  locale = "zh",
  className = "",
}: {
  tone?: MroStickyTone;
  tag?: string;
  body: string;
  author: string;
  votes?: number;
  voted?: boolean;
  onVote?: () => void;
  onRemove?: () => void;
  isNew?: boolean;
  locale?: MroLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  const palette = {
    sun: {
      bg: "var(--mro-sticky-sun-bg)",
      border: "var(--mro-sticky-sun-border)",
      ink: "var(--mro-sticky-sun-ink)",
      meta: "var(--mro-sticky-sun-meta)",
    },
    mint: {
      bg: "var(--mro-sticky-mint-bg)",
      border: "var(--mro-sticky-mint-border)",
      ink: "var(--mro-sticky-mint-ink)",
      meta: "var(--mro-sticky-mint-meta)",
    },
    coral: {
      bg: "var(--mro-sticky-coral-bg)",
      border: "var(--mro-sticky-coral-border)",
      ink: "var(--mro-sticky-coral-ink)",
      meta: "var(--mro-sticky-coral-meta)",
    },
    sky: {
      bg: "var(--mro-sticky-sky-bg)",
      border: "var(--mro-sticky-sky-border)",
      ink: "var(--mro-sticky-sky-ink)",
      meta: "var(--mro-sticky-sky-meta)",
    },
  }[tone];

  return (
    <article
      style={{
        backgroundColor: palette.bg,
        borderColor: palette.border,
        color: palette.ink,
      }}
      className={`mro-sticky-card flex min-w-0 flex-col justify-between gap-3 border p-3.5 ${
        isNew ? "mro-sticky-pop" : ""
      } ${className}`}
    >
      <div className="min-w-0 space-y-1.5">
        {tag || onRemove ? (
          <div className="flex items-center justify-between gap-2">
            {tag ? (
              <span
                style={{ color: palette.meta }}
                className="truncate text-[10.5px] font-bold tracking-[0.06em] uppercase"
              >
                {tag}
              </span>
            ) : (
              <span />
            )}
            {onRemove ? (
              <button
                type="button"
                onClick={onRemove}
                aria-label={isZh ? "移除便签" : "Remove sticky note"}
                style={{ color: palette.meta }}
                className="mro-ctrl mro-focus inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-[6px]"
              >
                <MroIcon icon={Trash2} size="xs" />
              </button>
            ) : null}
          </div>
        ) : null}
        <p className="text-[13.5px] leading-[1.52] font-semibold break-words">{body}</p>
      </div>

      <div className="flex items-center justify-between gap-2 pt-1">
        <span
          style={{ color: palette.meta, fontFamily: "var(--mro-font-mono)" }}
          className="truncate text-[11px] font-semibold"
        >
          {author}
        </span>

        {onVote ? (
          <button
            type="button"
            onClick={onVote}
            aria-pressed={voted}
            aria-label={
              isZh
                ? `为该便签投票，当前 ${votes} 票`
                : `Dot vote sticky note, currently ${votes} votes`
            }
            style={
              voted
                ? {
                    backgroundColor: "var(--mro-primary)",
                    color: "var(--mro-ink-on-primary)",
                    borderColor: "var(--mro-primary)",
                    borderRadius: "var(--mro-radius-pill)",
                    fontFamily: "var(--mro-font-mono)",
                  }
                : {
                    backgroundColor: "var(--mro-surface)",
                    color: "var(--mro-ink)",
                    borderColor: "var(--mro-border)",
                    borderRadius: "var(--mro-radius-pill)",
                    fontFamily: "var(--mro-font-mono)",
                  }
            }
            className="mro-ctrl mro-focus mro-tabular inline-flex h-7 shrink-0 cursor-pointer items-center gap-1 border px-2 text-[11.5px] font-bold"
          >
            <MroIcon icon={ThumbsUp} size="xs" />
            <span>+{votes}</span>
          </button>
        ) : (
          <span
            style={{
              backgroundColor: "var(--mro-surface)",
              color: "var(--mro-ink)",
              borderColor: "var(--mro-border)",
              borderRadius: "var(--mro-radius-pill)",
              fontFamily: "var(--mro-font-mono)",
            }}
            className="mro-tabular inline-flex h-6 shrink-0 items-center gap-1 border px-2 text-[11px] font-bold"
          >
            +{votes}
          </span>
        )}
      </div>
    </article>
  );
}

export function MroVotingTimer({
  initialSeconds = 270,
  locale = "zh",
  compact = false,
  onComplete,
}: {
  initialSeconds?: number;
  locale?: MroLocale;
  compact?: boolean;
  onComplete?: () => void;
}) {
  const isZh = locale === "zh";
  const [secondsLeft, setSecondsLeft] = React.useState(initialSeconds);
  const [running, setRunning] = React.useState(false);

  React.useEffect(() => {
    if (!running) return;
    if (secondsLeft <= 0) {
      setRunning(false);
      onComplete?.();
      return;
    }
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          onComplete?.();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft, onComplete]);

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, "0");
  const secs = String(secondsLeft % 60).padStart(2, "0");
  const isLow = secondsLeft > 0 && secondsLeft <= 60;
  const isDone = secondsLeft === 0;

  return (
    <div
      style={{
        backgroundColor: "var(--mro-surface-elevated)",
        borderColor: isLow ? "var(--mro-warning)" : "var(--mro-border)",
        borderRadius: "var(--mro-radius-sm)",
      }}
      className="inline-flex flex-wrap items-center gap-1.5 border px-2 py-1"
    >
      <span className="inline-flex items-center gap-1.5 px-1">
        <span
          style={{
            backgroundColor: isDone
              ? "var(--mro-danger)"
              : isLow
                ? "var(--mro-warning)"
                : running
                  ? "var(--mro-success)"
                  : "var(--mro-ink-muted)",
          }}
          className={`inline-block h-2 w-2 rounded-full ${running ? "mro-timer-dot" : ""}`}
          aria-hidden="true"
        />
        <span
          style={{
            color: isDone
              ? "var(--mro-danger-ink)"
              : isLow
                ? "var(--mro-warning-ink)"
                : "var(--mro-ink)",
            fontFamily: "var(--mro-font-mono)",
          }}
          aria-live="polite"
          className="mro-tabular text-[13px] font-bold"
        >
          {mins}:{secs}
        </span>
      </span>

      <MroButton
        variant={running ? "sun" : "primary"}
        size="sm"
        ariaLabel={
          running ? (isZh ? "暂停计时" : "Pause timer") : isZh ? "开始投票计时" : "Start timer"
        }
        leftIcon={<MroIcon icon={running ? Pause : Play} size="xs" />}
        onClick={() => {
          if (secondsLeft === 0) setSecondsLeft(initialSeconds);
          setRunning((v) => !v);
        }}
      >
        {compact ? null : running ? (isZh ? "暂停" : "Pause") : isZh ? "开始" : "Start"}
      </MroButton>

      <MroButton
        variant="ghost"
        size="sm"
        ariaLabel={isZh ? "重置计时器" : "Reset timer"}
        leftIcon={<MroIcon icon={RotateCcw} size="xs" />}
        onClick={() => {
          setRunning(false);
          setSecondsLeft(initialSeconds);
        }}
      >
        {compact ? null : isZh ? "重置" : "Reset"}
      </MroButton>

      {!compact ? (
        <MroButton
          variant="ghost"
          size="sm"
          ariaLabel={isZh ? "增加 1 分钟" : "Add 1 minute"}
          onClick={() => setSecondsLeft((prev) => Math.min(prev + 60, 1800))}
        >
          +1m
        </MroButton>
      ) : null}
    </div>
  );
}

export function MroInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  leftIcon,
  hint,
  error,
  disabled = false,
  className = "",
}: {
  id: string;
  label?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  leftIcon?: React.ReactNode;
  hint?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
}) {
  const errId = error ? `${id}-error` : undefined;
  const hintId = hint && !error ? `${id}-hint` : undefined;

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={id}
          style={{ color: "var(--mro-ink)" }}
          className="block text-[12.5px] font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--mro-surface-inset)",
          borderColor: error ? "var(--mro-danger)" : "var(--mro-border)",
          borderRadius: "var(--mro-radius-sm)",
          height: "var(--mro-control-h)",
        }}
        className={`mro-input-shell flex items-center gap-2 border px-3 ${
          error ? "mro-input-error" : ""
        } ${disabled ? "opacity-45" : ""}`}
      >
        {leftIcon ? (
          <span style={{ color: "var(--mro-ink-muted)" }} className="shrink-0">
            {leftIcon}
          </span>
        ) : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={error ? "true" : undefined}
          aria-describedby={errId ?? hintId}
          style={{ color: "var(--mro-ink)" }}
          className="w-full min-w-0 bg-transparent text-[13px] outline-none placeholder:opacity-65"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--mro-danger-ink)" }}
          className="flex items-center gap-1.5 text-[12px] font-medium"
        >
          <MroIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--mro-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function MroSwitch({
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
    <div
      style={{
        backgroundColor: "var(--mro-surface)",
        borderColor: "var(--mro-border)",
        borderRadius: "var(--mro-radius-sm)",
      }}
      className="flex items-start justify-between gap-3 border p-3"
    >
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--mro-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--mro-ink-muted)" }} className="text-[12px] leading-relaxed">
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
          backgroundColor: checked ? "var(--mro-primary)" : "var(--mro-surface-elevated)",
          borderColor: checked ? "var(--mro-primary)" : "var(--mro-border-strong)",
          borderRadius: "var(--mro-radius-pill)",
        }}
        className={`mro-ctrl mro-focus relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--mro-ink-on-primary)" : "var(--mro-ink-muted)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="mro-ctrl inline-block h-4 w-4 rounded-full"
        />
      </button>
    </div>
  );
}

export function MroAlert({
  tone = "cobalt",
  title,
  children,
  action,
  className = "",
}: {
  tone?: "cobalt" | "sun" | "success" | "warning" | "danger";
  title: string;
  children?: React.ReactNode;
  action?: React.ReactNode;
  className?: string;
}) {
  const cfg = {
    cobalt: {
      bg: "var(--mro-primary-soft)",
      ink: "var(--mro-primary-ink)",
      border: "var(--mro-primary)",
      icon: Info,
    },
    sun: {
      bg: "var(--mro-sun-soft)",
      ink: "var(--mro-sun-ink)",
      border: "var(--mro-sun-border)",
      icon: Sparkles,
    },
    success: {
      bg: "var(--mro-success-soft)",
      ink: "var(--mro-success-ink)",
      border: "var(--mro-success)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--mro-warning-soft)",
      ink: "var(--mro-warning-ink)",
      border: "var(--mro-warning)",
      icon: Clock,
    },
    danger: {
      bg: "var(--mro-danger-soft)",
      ink: "var(--mro-danger-ink)",
      border: "var(--mro-danger)",
      icon: AlertCircle,
    },
  }[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        color: cfg.ink,
        borderRadius: "var(--mro-radius-md)",
      }}
      className={`flex flex-wrap items-center justify-between gap-3 border px-3.5 py-3 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <MroIcon icon={cfg.icon} size="md" className="mt-0.5" />
        <div className="min-w-0 space-y-0.5">
          <div className="text-[13px] font-bold">{title}</div>
          {children ? (
            <div
              style={{ color: "var(--mro-ink-secondary)" }}
              className="text-[12.5px] leading-relaxed"
            >
              {children}
            </div>
          ) : null}
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function MroSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--mro-radius-sm)" }}
      className={`mro-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Interactive Whiteboard & Sticky-Note Primitives Lab (default scene export).
 */
export default function MiroWhiteboardPrimitivesLab({ locale = "zh" }: { locale?: MroLocale }) {
  const isZh = locale === "zh";
  const [activeTool, setActiveTool] = React.useState<"select" | "sticky" | "frame" | "vote">(
    "sticky"
  );
  const [loadingSync, setLoadingSync] = React.useState(false);
  const [snapToDots, setSnapToDots] = React.useState(true);
  const [inviteCode, setInviteCode] = React.useState("BSK-2026-48");
  const [votes, setVotes] = React.useState<
    Record<MroStickyTone, { count: number; voted: boolean }>
  >({
    sun: { count: 7, voted: true },
    mint: { count: 5, voted: false },
    coral: { count: 4, voted: false },
    sky: { count: 3, voted: false },
  });

  const codeError =
    inviteCode.trim().length === 0
      ? isZh
        ? "请输入板火白板邀请码。"
        : "Enter a BoardSpark invite code."
      : !/^BSK-\d{4}-[A-Z0-9]{2}$/.test(inviteCode.trim())
        ? isZh
          ? "格式无效，请使用 BSK-2026-48 样式。"
          : "Invalid format. Expected pattern like BSK-2026-48."
        : undefined;

  const toggleVote = (tone: MroStickyTone) => {
    setVotes((prev) => {
      const cur = prev[tone];
      return {
        ...prev,
        [tone]: {
          count: cur.voted ? Math.max(0, cur.count - 1) : cur.count + 1,
          voted: !cur.voted,
        },
      };
    });
  };

  return (
    <div
      style={{ color: "var(--mro-ink)", fontFamily: "var(--mro-font-sans)" }}
      className="mro-dot-grid min-h-full w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Floating Header Island */}
        <MroFloatingToolbar
          ariaLabel={isZh ? "原语实验室顶部工具栏" : "Primitives lab top bar"}
          className="justify-between px-3.5 py-2.5"
        >
          <BoardSparkMark
            locale={locale}
            subtitle={isZh ? "原语实验室 · 点阵白板规范" : "Primitives Lab · Dot-Grid Spec"}
          />
          <div className="flex flex-wrap items-center gap-2">
            <MroVotingTimer initialSeconds={270} locale={locale} />
            <MroButton
              variant="primary"
              size="sm"
              loading={loadingSync}
              leftIcon={<MroIcon icon={Share2} size="xs" />}
              onClick={() => {
                setLoadingSync(true);
                window.setTimeout(() => setLoadingSync(false), 700);
              }}
            >
              {isZh ? "分享白板" : "Share Board"}
            </MroButton>
          </div>
        </MroFloatingToolbar>

        {/* Section 1: Floating Tools, Button Matrix & Collaborator Cursor Pills */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="space-y-5 border p-4 sm:p-5"
        >
          <MroSectionHeader
            eyebrow={isZh ? "核心交互原语" : "CORE INTERACTIVE PRIMITIVES"}
            title={
              isZh
                ? "悬浮工具栏、按钮七态矩阵与多人光标"
                : "Floating Tools, Button Matrix & Cursors"
            }
            description={
              isZh
                ? "工作坊钴蓝（--mro-primary）负责分享与焦点控制，便签阳光黄（--mro-sun 配 #111111 达 12.87:1 AAA）承担共创入口。"
                : "Workshop Cobalt (--mro-primary) handles sharing and focus while Signature Sun Yellow (--mro-sun with #111111 at 12.87:1 AAA) drives ideation."
            }
          />

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2">
                <MroButton variant="primary" leftIcon={<MroIcon icon={Share2} size="sm" />}>
                  {isZh ? "工作坊钴蓝主按钮" : "Workshop Cobalt"}
                </MroButton>
                <MroButton variant="sun" leftIcon={<MroIcon icon={Plus} size="sm" />}>
                  {isZh ? "新建阳光黄便签" : "New Sun Sticky"}
                </MroButton>
                <MroButton variant="default" leftIcon={<MroIcon icon={Layers} size="sm" />}>
                  {isZh ? "模板帧" : "Frame"}
                </MroButton>
                <MroButton variant="ghost" size="sm">
                  {isZh ? "幽灵操作" : "Ghost"}
                </MroButton>
                <MroButton variant="danger" size="sm">
                  {isZh ? "清空画布" : "Clear Board"}
                </MroButton>
                <MroButton variant="primary" size="sm" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </MroButton>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                <MroBadge tone="cobalt">{isZh ? "工作坊钴蓝" : "Workshop Cobalt"}</MroBadge>
                <MroBadge tone="sun">{isZh ? "阳光黄高赞" : "Top Voted"}</MroBadge>
                <MroBadge tone="success">{isZh ? "实时同步中" : "Synced"}</MroBadge>
                <MroBadge tone="warning">{isZh ? "剩 60 秒" : "1m Left"}</MroBadge>
                <MroBadge tone="danger">{isZh ? "需校验" : "Needs Review"}</MroBadge>
                <MroBadge tone="neutral">{isZh ? "42 位协作者" : "42 Guests"}</MroBadge>
              </div>

              {/* Swatch Row */}
              <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                {[
                  {
                    label: isZh ? "阳光黄" : "Sun Yellow",
                    token: "var(--mro-sun)",
                    hex: "#FFD02F",
                  },
                  {
                    label: isZh ? "工作坊钴蓝" : "Cobalt",
                    token: "var(--mro-primary)",
                    hex: "#2D4FE8",
                  },
                  {
                    label: isZh ? "薄荷便签" : "Mint Sage",
                    token: "var(--mro-sticky-mint-bg)",
                    hex: "#C6F3DC",
                  },
                  {
                    label: isZh ? "珊瑚便签" : "Coral Rose",
                    token: "var(--mro-sticky-coral-bg)",
                    hex: "#FFD4DC",
                  },
                ].map((sw) => (
                  <div
                    key={sw.hex}
                    style={{
                      backgroundColor: "var(--mro-surface-inset)",
                      borderColor: "var(--mro-border)",
                      borderRadius: "var(--mro-radius-sm)",
                    }}
                    className="border p-2"
                  >
                    <div
                      style={{
                        backgroundColor: sw.token,
                        borderRadius: "var(--mro-radius-sticky)",
                      }}
                      className="h-6 w-full"
                    />
                    <div className="mt-1.5 text-[11.5px] font-semibold">{sw.label}</div>
                    <div
                      style={{ color: "var(--mro-ink-muted)", fontFamily: "var(--mro-font-mono)" }}
                      className="mro-tabular text-[10.5px]"
                    >
                      {sw.hex}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Right: Tool Picker & Collaborator Cursor Pills */}
            <div className="min-w-0 space-y-4 lg:col-span-5">
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--mro-ink-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "悬浮画布工具切换" : "FLOATING CANVAS TOOLS"}
                </div>
                <MroFloatingToolbar ariaLabel={isZh ? "画布工具切换" : "Canvas tools"}>
                  {(
                    [
                      { id: "select", icon: MousePointer2, zh: "选择", en: "Select" },
                      { id: "sticky", icon: StickyNote, zh: "便签", en: "Sticky" },
                      { id: "frame", icon: Grid, zh: "框架", en: "Frame" },
                      { id: "vote", icon: ThumbsUp, zh: "投票", en: "Vote" },
                    ] as const
                  ).map((tool) => (
                    <MroButton
                      key={tool.id}
                      variant="ghost"
                      size="sm"
                      active={activeTool === tool.id}
                      ariaPressed={activeTool === tool.id}
                      leftIcon={<MroIcon icon={tool.icon} size="xs" />}
                      onClick={() => setActiveTool(tool.id)}
                    >
                      {isZh ? tool.zh : tool.en}
                    </MroButton>
                  ))}
                </MroFloatingToolbar>
              </div>

              <div className="space-y-2">
                <div
                  style={{ color: "var(--mro-ink-muted)" }}
                  className="text-[11px] font-bold uppercase"
                >
                  {isZh ? "多人实时光标胶囊" : "MULTIPLAYER CURSOR PILLS"}
                </div>
                <div
                  style={{
                    borderColor: "var(--mro-border)",
                    borderRadius: "var(--mro-radius-md)",
                  }}
                  className="mro-dot-grid flex flex-wrap items-center gap-3 border p-3.5"
                >
                  <MroCursorPill
                    name={isZh ? "林舒" : "Lin Shu"}
                    roleLabel={isZh ? "主持" : "Host"}
                    tone="violet"
                    drift
                  />
                  <MroCursorPill
                    name={isZh ? "健司" : "Kenji"}
                    roleLabel={isZh ? "研发" : "Eng"}
                    tone="teal"
                  />
                  <MroCursorPill
                    name={isZh ? "玛雅" : "Maya"}
                    roleLabel={isZh ? "设计" : "Design"}
                    tone="coral"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Section 2: Four Dual-Polarity AA/AAA Sticky-Note Tones */}
        <section className="space-y-3">
          <MroSectionHeader
            eyebrow={isZh ? "四色双极校准便签" : "4-TONE DUAL-POLARITY STICKY NOTES"}
            title={
              isZh ? "点击右下角圆点投票按钮体验实时计数" : "Interactive Dot-Voting Sticky Matrix"
            }
          />
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-4">
            <MroStickyNote
              tone="sun"
              tag={isZh ? "做得好 · 阳光黄" : "WENT WELL · SUN"}
              body={
                isZh
                  ? "结账漏斗灰度上线零回滚，跨时区团队通过点阵白板 18 分钟完成复盘。"
                  : "Checkout rollout shipped with zero rollbacks; distributed retro wrapped in 18 mins."
              }
              author="LIN SHU"
              votes={votes.sun.count}
              voted={votes.sun.voted}
              onVote={() => toggleVote("sun")}
              locale={locale}
            />
            <MroStickyNote
              tone="mint"
              tag={isZh ? "下个迭代 · 薄荷绿" : "NEXT SPRINT · MINT"}
              body={
                isZh
                  ? "自动将高票便签导出为结构化迭代清单，并关联对应负责人。"
                  : "Export top-voted retro stickies directly into structured sprint action checklists."
              }
              author="KENJI T."
              votes={votes.mint.count}
              voted={votes.mint.voted}
              onVote={() => toggleVote("mint")}
              locale={locale}
            />
            <MroStickyNote
              tone="coral"
              tag={isZh ? "阻碍摩擦 · 珊瑚粉" : "FRICTION · CORAL"}
              body={
                isZh
                  ? "预发环境测试账号频繁过期，导致移动端验收排队等待超 40 分钟。"
                  : "Staging test accounts expire too fast, delaying mobile QA sign-off by 40 minutes."
              }
              author="MAYA R."
              votes={votes.coral.count}
              voted={votes.coral.voted}
              onVote={() => toggleVote("coral")}
              locale={locale}
            />
            <MroStickyNote
              tone="sky"
              tag={isZh ? "待澄清 · 天空蓝" : "DISCOVERY · SKY"}
              body={
                isZh
                  ? "访客匿名投票开启后，是否需要在导出复盘纪要时隐藏作者缩写？"
                  : "When anonymous dot voting is enabled, should Markdown exports redact initials?"
              }
              author="SOFIA M."
              votes={votes.sky.count}
              voted={votes.sky.voted}
              onVote={() => toggleVote("sky")}
              locale={locale}
            />
          </div>
        </section>

        {/* Section 3: Validated Invite Input, Switch, Skeleton & Alert */}
        <section
          style={{
            backgroundColor: "var(--mro-surface)",
            borderColor: "var(--mro-border)",
            borderRadius: "var(--mro-radius-lg)",
            boxShadow: "var(--mro-shadow-card)",
          }}
          className="space-y-4 border p-4 sm:p-5"
        >
          <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <MroInput
                id="mro-prim-invite"
                label={isZh ? "工作坊白板邀请码实时校验" : "Workshop Invite Code Validation"}
                value={inviteCode}
                onChange={setInviteCode}
                placeholder="BSK-2026-48"
                leftIcon={<MroIcon icon={Search} size="sm" />}
                hint={isZh ? "标准格式示例：BSK-2026-48" : "Expected format: BSK-2026-48"}
                error={codeError}
              />
              <div className="flex flex-wrap gap-2">
                <MroButton
                  variant="default"
                  size="sm"
                  leftIcon={<MroIcon icon={Check} size="xs" />}
                  onClick={() => setInviteCode("BSK-2026-48")}
                >
                  {isZh ? "填入有效码" : "Fill Valid Code"}
                </MroButton>
                <MroButton
                  variant="ghost"
                  size="sm"
                  leftIcon={<MroIcon icon={RefreshCw} size="xs" />}
                  onClick={() => setInviteCode("BAD-CODE")}
                >
                  {isZh ? "触发校验错误" : "Trigger Error"}
                </MroButton>
              </div>
            </div>

            <div className="min-w-0 space-y-3">
              <MroSwitch
                label={isZh ? "点阵画布自动吸附（20px 网格）" : "Snap Stickies to 20px Dot Grid"}
                description={
                  isZh
                    ? "拖动便签与框架时自动贴齐点阵交点，保持敏捷复盘泳道整洁有序。"
                    : "Align sticky notes and retro frames automatically to dot-grid intersections."
                }
                checked={snapToDots}
                onChange={setSnapToDots}
              />
              <div className="space-y-1.5">
                <div
                  style={{ color: "var(--mro-ink-muted)" }}
                  className="text-[11px] font-semibold"
                >
                  {isZh ? "远程便签集群骨架加载态" : "Remote Sticky Cluster Skeleton"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <MroSkeleton className="h-6" />
                  <MroSkeleton className="h-6" />
                  <MroSkeleton className="h-6" />
                </div>
              </div>
            </div>
          </div>

          <MroAlert
            tone="success"
            title={
              isZh
                ? "板火协作白板双极对比度与无障碍规范已就绪"
                : "BoardSpark Canvas Dual-Polarity & WCAG 2.1 AA Ready"
            }
          >
            {isZh
              ? "全部点阵画布底板、阳光黄/工作坊钴蓝按钮、四色便签与多人光标胶囊均已通过亮暗双极 >= 4.5:1 对比度核验。"
              : "All dot-grid surfaces, Sun Yellow & Workshop Cobalt controls, 4 sticky-note tones, and cursor pills pass dual-polarity >= 4.5:1 AA."}
          </MroAlert>
        </section>

        <footer
          style={{ color: "var(--mro-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]"
        >
          <div className="flex items-center gap-1.5">
            <MroIcon icon={Users} size="xs" />
            <span>
              {isZh
                ? "BoardSpark Canvas《板火协作白板》· 洁净室多人白板设计系统"
                : "BoardSpark Canvas · Clean-Room Multiplayer Whiteboard Study"}
            </span>
          </div>
          <span style={{ fontFamily: "var(--mro-font-mono)" }} className="mro-tabular">
            TOOL: {activeTool.toUpperCase()} · SNAP: {snapToDots ? "ON" : "OFF"}
          </span>
        </footer>
      </div>
    </div>
  );
}
