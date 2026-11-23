import * as React from "react";
import {
  AlertCircle,
  ArrowUp,
  BookOpen,
  Check,
  ChevronDown,
  ChevronRight,
  Copy,
  FileText,
  GitBranch,
  Loader2,
  MessageSquare,
  Paperclip,
  Play,
  RotateCcw,
  Search,
  ShieldCheck,
  SlidersHorizontal,
  Terminal,
  X,
  type LucideIcon,
} from "lucide-react";

/**
 * Clean-room geometric emblem inspired by warm editorial rays.
 * Supports optional calm rotational breathing (`animated`) for active reasoning states.
 * Never copy proprietary brand SVG marks verbatim.
 */
export function WarmRayMark({
  className = "h-5 w-5",
  animated = false,
}: {
  className?: string;
  animated?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      className={`${className} ${animated ? "claude-ray-orbit" : ""}`.trim()}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
        <line x1="12" y1="2.5" x2="12" y2="7.5" />
        <line x1="12" y1="16.5" x2="12" y2="21.5" />
        <line x1="3.8" y1="7.2" x2="8.1" y2="9.7" />
        <line x1="15.9" y1="14.3" x2="20.2" y2="16.8" />
        <line x1="20.2" y1="7.2" x2="15.9" y2="9.7" />
        <line x1="8.1" y1="14.3" x2="3.8" y2="16.8" />
      </g>
    </svg>
  );
}

/**
 * Unified Claude Icon Wrapper
 * Enforces optical stroke discipline (1.5px default, 1.65px at 14px xs, 1.75px emphasis)
 * so Lucide outlines pair quietly with Newsreader 400/500 serifs and 1px stone borders.
 */
export type ClaudeIconSize = "xs" | "sm" | "md" | "lg";
export type ClaudeIconTone = "inherit" | "default" | "secondary" | "muted" | "clay" | "mineral" | "error";

const CLAUDE_ICON_PX: Record<ClaudeIconSize, number> = {
  xs: 14,
  sm: 16,
  md: 18,
  lg: 20,
};

const CLAUDE_ICON_TONE_COLOR: Record<Exclude<ClaudeIconTone, "inherit">, string> = {
  default: "var(--claude-ink)",
  secondary: "var(--claude-ink-secondary)",
  muted: "var(--claude-ink-muted)",
  clay: "var(--claude-clay)",
  mineral: "var(--claude-mineral)",
  error: "var(--claude-error)",
};

export interface ClaudeIconProps {
  icon: LucideIcon;
  size?: ClaudeIconSize;
  tone?: ClaudeIconTone;
  strokeWidth?: number;
  emphasis?: boolean;
  label?: string;
  className?: string;
}

export function ClaudeIcon({
  icon: Icon,
  size = "sm",
  tone = "inherit",
  strokeWidth,
  emphasis = false,
  label,
  className = "",
}: ClaudeIconProps) {
  const px = CLAUDE_ICON_PX[size];
  const resolvedStroke =
    strokeWidth ?? (emphasis ? 1.75 : size === "xs" ? 1.65 : 1.5);

  return (
    <Icon
      size={px}
      strokeWidth={resolvedStroke}
      style={tone === "inherit" ? undefined : { color: CLAUDE_ICON_TONE_COLOR[tone] }}
      className={`shrink-0 ${className}`.trim()}
      aria-hidden={label ? undefined : true}
      aria-label={label}
    />
  );
}

/**
 * Clean-room 1.35px single-stroke editorial spot glyphs.
 * Paired over flat solid pastel surfaces (Oat, Peach, Heather, Cactus, Periwinkle)
 * instead of generic glossy gradient icon tiles.
 */
export type ClaudeEditorialGlyphVariant =
  | "manuscript"
  | "alignment"
  | "terminal"
  | "collaborate"
  | "safeguard"
  | "cadence";

export function ClaudeEditorialGlyph({
  variant,
  className = "h-8 w-8",
}: {
  variant: ClaudeEditorialGlyphVariant;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {variant === "manuscript" ? (
          <>
            <rect x="7" y="4.5" width="18" height="23" rx="2.5" />
            <line x1="11" y1="10.5" x2="21" y2="10.5" />
            <line x1="11" y1="15" x2="21" y2="15" />
            <line x1="11" y1="19.5" x2="17" y2="19.5" />
            <circle cx="20.5" cy="22.5" r="1.2" fill="currentColor" stroke="none" />
          </>
        ) : null}
        {variant === "alignment" ? (
          <>
            <circle cx="16" cy="16" r="10.5" />
            <circle cx="16" cy="16" r="4.5" />
            <line x1="16" y1="3.5" x2="16" y2="8.5" />
            <line x1="16" y1="23.5" x2="16" y2="28.5" />
            <line x1="3.5" y1="16" x2="8.5" y2="16" />
            <line x1="23.5" y1="16" x2="28.5" y2="16" />
          </>
        ) : null}
        {variant === "terminal" ? (
          <>
            <rect x="4.5" y="6.5" width="23" height="19" rx="3" />
            <line x1="4.5" y1="11.5" x2="27.5" y2="11.5" />
            <path d="M9.5 16.5 L13 19 L9.5 21.5" />
            <line x1="15.5" y1="21.5" x2="22" y2="21.5" />
          </>
        ) : null}
        {variant === "collaborate" ? (
          <>
            <circle cx="12.5" cy="16" r="6.8" />
            <circle cx="19.5" cy="16" r="6.8" />
            <line x1="16" y1="12" x2="16" y2="20" />
          </>
        ) : null}
        {variant === "safeguard" ? (
          <>
            <path d="M16 4.8 L25.2 8.2 V15.4 C25.2 21.4 21.3 25.6 16 27.4 C10.7 25.6 6.8 21.4 6.8 15.4 V8.2 L16 4.8 Z" />
            <path d="M12.2 16.2 L14.9 18.8 L20.2 13.4" />
          </>
        ) : null}
        {variant === "cadence" ? (
          <>
            <path d="M9.5 6.5 H22.5" />
            <path d="M9.5 25.5 H22.5" />
            <path d="M11 6.5 C11 12.2 16 14 16 16 C16 18 11 19.8 11 25.5" />
            <path d="M21 6.5 C21 12.2 16 14 16 16 C16 18 21 19.8 21 25.5" />
            <line x1="13.5" y1="22.8" x2="18.5" y2="22.8" />
          </>
        ) : null}
      </g>
    </svg>
  );
}

/**
 * Progressive single-stroke botanical geometry for 4-tier pricing progression.
 * Clean-room original line art echoing claude.com/pricing visual storytelling.
 */
export function TierGrowthMark({
  stage,
  className = "h-10 w-10",
}: {
  stage: 1 | 2 | 3 | 4;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 40 40"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round">
        {/* Central stem */}
        <line x1="20" y1="34" x2="20" y2={stage === 1 ? "16" : "14"} />
        {stage === 1 ? (
          <>
            <circle cx="20" cy="12" r="3" />
            <path d="M20 22 C16 22 14 19 14 16" />
            <path d="M20 22 C24 22 26 19 26 16" />
            <circle cx="14" cy="14.5" r="2" />
            <circle cx="26" cy="14.5" r="2" />
          </>
        ) : null}
        {stage === 2 ? (
          <>
            <circle cx="20" cy="10.5" r="2.6" />
            <path d="M20 24 C14.5 24 12 20.5 12 16" />
            <path d="M20 24 C25.5 24 28 20.5 28 16" />
            <path d="M20 18 C16.5 18 15 15.5 15 13" />
            <path d="M20 18 C23.5 18 25 15.5 25 13" />
            <circle cx="12" cy="14" r="2.2" />
            <circle cx="28" cy="14" r="2.2" />
            <circle cx="15" cy="11" r="1.8" />
            <circle cx="25" cy="11" r="1.8" />
          </>
        ) : null}
        {stage === 3 ? (
          <>
            <circle cx="20" cy="10" r="2.6" />
            <path d="M20 27 C13 27 10 23 10 18" />
            <path d="M20 27 C27 27 30 23 30 18" />
            <path d="M20 21 C15 21 13 18 13 14" />
            <path d="M20 21 C25 21 27 18 27 14" />
            <path d="M20 16 C17 16 16 14 16 11.5" />
            <path d="M20 16 C23 16 24 14 24 11.5" />
            <circle cx="10" cy="16" r="2.1" />
            <circle cx="30" cy="16" r="2.1" />
            <circle cx="13" cy="12" r="2" />
            <circle cx="27" cy="12" r="2" />
            <circle cx="16" cy="9.5" r="1.6" />
            <circle cx="24" cy="9.5" r="1.6" />
          </>
        ) : null}
        {stage === 4 ? (
          <>
            <circle cx="20" cy="17" r="10.5" />
            <circle cx="20" cy="17" r="5" />
            <circle cx="20" cy="17" r="1.6" fill="currentColor" />
            <line x1="20" y1="6.5" x2="20" y2="12" />
            <line x1="20" y1="22" x2="20" y2="27.5" />
            <line x1="9.5" y1="17" x2="15" y2="17" />
            <line x1="25" y1="17" x2="30.5" y2="17" />
            <line x1="12.6" y1="9.6" x2="16.5" y2="13.5" />
            <line x1="23.5" y1="20.5" x2="27.4" y2="24.4" />
            <line x1="27.4" y1="9.6" x2="23.5" y2="13.5" />
            <line x1="16.5" y1="20.5" x2="12.6" y2="24.4" />
          </>
        ) : null}
      </g>
    </svg>
  );
}

/**
 * Restrained single-line organic loop motif used across solid pastel showcase cards.
 */
export function OrganicScribbleArt({ className = "h-full w-full" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 420 280"
      fill="none"
      preserveAspectRatio="xMidYMid slice"
      className={className}
      aria-hidden="true"
    >
      <g stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" opacity="0.22">
        <path d="M-20 88 C65 62, 130 140, 210 96 C290 52, 355 110, 440 72" />
        <path d="M128 -10 C110 70, 185 110, 146 196 C125 242, 72 252, 32 292" />
        <path d="M292 -12 C335 72, 240 132, 290 215 C312 252, 365 256, 435 232" />
        <path d="M18 214 C96 184, 174 228, 254 190 C318 160, 362 184, 430 156" />
      </g>
    </svg>
  );
}

export interface ClaudeButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Design Intent (Measured from claude.com):
   * - `primary` uses high-contrast ink/paper (#141413 light / #faf9f5 dark), weight 480/500.
   * - `stone` matches Anthropic's muted #e8e6dc secondary card CTAs with deepening hover ink.
   * - `clay` uses WCAG-calibrated #b04e2d (--claude-btn-clay-bg), reserved for active send actions.
   * - `outline` matches claude.com 8px bordered header controls ("Contact sales").
   */
  variant?: "primary" | "secondary" | "stone" | "outline" | "clay" | "ghost";
  size?: "sm" | "md" | "lg";
  pill?: boolean;
  loading?: boolean;
}

export function ClaudeButton({
  variant = "primary",
  size = "md",
  pill = false,
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: ClaudeButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-[13px] gap-1.5"
      : size === "lg"
        ? "h-11 px-5 text-[15px] gap-2"
        : "h-9.5 px-4 text-[14px] gap-1.5";

  const radiusClass = pill ? "rounded-full" : "rounded-[8px]";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--claude-btn-primary-bg)",
          color: "var(--claude-btn-primary-fg)",
          fontWeight: "var(--claude-btn-primary-weight)" as unknown as number,
        }
      : variant === "stone"
        ? {
            backgroundColor: "var(--claude-btn-secondary-bg)",
            color: "var(--claude-btn-secondary-fg)",
            border: "1px solid var(--claude-btn-secondary-border)",
            fontWeight: 500,
          }
        : variant === "secondary"
          ? {
              backgroundColor: "var(--claude-btn-tertiary-bg)",
              color: "var(--claude-btn-tertiary-fg)",
              border: "1px solid var(--claude-btn-tertiary-border)",
              fontWeight: 500,
            }
          : variant === "outline"
            ? {
                backgroundColor: "transparent",
                color: "var(--claude-ink)",
                border: "1px solid var(--claude-border-strong)",
                fontWeight: 500,
              }
            : variant === "clay"
              ? {
                  backgroundColor: "var(--claude-btn-clay-bg)",
                  color: "var(--claude-btn-clay-fg)",
                  fontWeight: 500,
                }
              : {
                  backgroundColor: "transparent",
                  color: "var(--claude-ink-muted)",
                  fontWeight: 400,
                };

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--claude-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={[
        "claude-spring-press inline-flex select-none items-center justify-center whitespace-nowrap",
        "hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]",
        "disabled:pointer-events-none disabled:opacity-45",
        sizeClass,
        radiusClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.75} aria-hidden="true" /> : null}
      {children}
    </button>
  );
}

export interface ClaudeInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  hint?: string;
}

export function ClaudeInput({
  label,
  error,
  hint,
  id,
  className = "",
  style,
  ...props
}: ClaudeInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          style={{ color: "var(--claude-ink-secondary)" }}
          className="block text-xs font-medium"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--claude-input-bg)",
          borderColor: error ? "var(--claude-error)" : "var(--claude-border-strong)",
          color: "var(--claude-ink)",
          fontFamily: "var(--claude-font-sans)",
          ...style,
        }}
        className={[
          "h-10 w-full rounded-[8px] border px-3 text-[13.5px] transition-colors",
          "placeholder:text-[var(--claude-ink-faint)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--claude-error)" }}
          className="flex items-start gap-1.5 text-xs leading-snug"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.65} />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function ClaudeSkeleton({
  className = "h-4 w-full",
}: {
  className?: string;
}) {
  return <div aria-hidden="true" className={`claude-skeleton rounded-[6px] ${className}`} />;
}

export interface ClaudeSegmentedPillProps<T extends string> {
  value: T;
  onChange: (value: T) => void;
  options: Array<{ value: T; label: string }>;
}

/**
 * Segmented control with a damped CSS sliding thumb (.claude-tab-indicator)
 * that smoothly tracks width and offset changes across tabs and locales.
 */
export function ClaudeSegmentedPill<T extends string>({
  value,
  onChange,
  options,
}: ClaudeSegmentedPillProps<T>) {
  const trackRef = React.useRef<HTMLDivElement>(null);
  const buttonRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = React.useState<{ left: number; width: number; ready: boolean }>({
    left: 0,
    width: 0,
    ready: false,
  });

  const labelsKey = options.map((o) => `${o.value}:${o.label}`).join("|");

  const measure = React.useCallback(() => {
    const activeBtn = buttonRefs.current[value];
    if (!activeBtn) return;
    setThumb((prev) => ({
      left: activeBtn.offsetLeft,
      width: activeBtn.offsetWidth,
      ready: prev.width > 0 || activeBtn.offsetWidth > 0,
    }));
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
  }, [measure, labelsKey]);

  React.useEffect(() => {
    const track = trackRef.current;
    if (!track || typeof ResizeObserver === "undefined") return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(track);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <div
      ref={trackRef}
      style={{
        backgroundColor: "var(--claude-tab-track-bg)",
        border: "1px solid var(--claude-border)",
      }}
      className="relative inline-flex max-w-full items-center gap-0.5 overflow-x-auto rounded-[12px] p-1"
      role="tablist"
    >
      {thumb.width > 0 ? (
        <span
          aria-hidden="true"
          style={{
            backgroundColor: "var(--claude-tab-active-bg)",
            boxShadow: "var(--claude-shadow-sm)",
            width: `${thumb.width}px`,
            transform: `translateX(${thumb.left - 4}px)`,
          }}
          className={`pointer-events-none absolute top-1 bottom-1 left-1 rounded-[8px] ${
            thumb.ready ? "claude-tab-indicator" : ""
          }`}
        />
      ) : null}

      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              buttonRefs.current[opt.value] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor:
                thumb.width === 0 && active ? "var(--claude-tab-active-bg)" : "transparent",
              color: active ? "var(--claude-tab-active-fg)" : "var(--claude-ink-muted)",
            }}
            className="claude-spring-press relative z-10 shrink-0 whitespace-nowrap rounded-[8px] px-2.5 py-1.5 text-[12.5px] font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)] sm:px-3.5 sm:text-[13px]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Official Claude Toggle Switch supporting both measured tracks:
 * - `primary`: high-contrast charcoal ink (--claude-switch-primary-on)
 * - `secondary`: official functional blue (--claude-switch-secondary-on: #2c84db)
 * Thumb settles using the 15-point CSS linear() micro-spring (.claude-switch-thumb).
 */
export function ClaudeSwitch({
  checked,
  onChange,
  tone = "primary",
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  tone?: "primary" | "secondary";
  label: string;
}) {
  const onColor =
    tone === "secondary"
      ? "var(--claude-switch-secondary-on)"
      : "var(--claude-switch-primary-on)";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? onColor : "var(--claude-switch-bg)",
      }}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]"
    >
      <span
        style={{ backgroundColor: "var(--claude-switch-thumb)" }}
        className={`claude-switch-thumb block h-5 w-5 rounded-full shadow-xs ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function ClaudeThinkingAccordion({
  durationSeconds = 2.4,
  steps,
  defaultOpen = false,
  thinking = false,
  title = "Thought process",
}: {
  durationSeconds?: number;
  steps: string[];
  defaultOpen?: boolean;
  thinking?: boolean;
  title?: string;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="my-2">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{ color: "var(--claude-ink-muted)" }}
        className="inline-flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-[13px] font-medium transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]"
      >
        <WarmRayMark
          animated={thinking}
          className="h-3.5 w-3.5 text-[var(--claude-clay)]"
        />
        <span>{title}</span>
        <span
          style={{ fontFamily: "var(--claude-font-mono)", fontVariantNumeric: "tabular-nums" }}
          className="text-[11px] opacity-75"
        >
          {durationSeconds.toFixed(1)}s
        </span>
        <ChevronDown
          strokeWidth={1.65}
          className={`h-3.5 w-3.5 transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>

      <div className="claude-accordion-panel" data-open={open}>
        <div className="overflow-hidden">
          <div
            style={{
              borderColor: "var(--claude-border-strong)",
              color: "var(--claude-ink-muted)",
            }}
            className="mt-1.5 ml-2 space-y-1.5 border-l pl-3.5 text-[13px] leading-relaxed"
          >
            {steps.map((s, idx) => (
              <p key={idx}>{s}</p>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

/**
 * 2026 Claude Code / Agentic Tool Call Disclosure Row
 * Mirrors the calm expandable tool-execution rows seen on claude.com/product/claude-code.
 */
export function ClaudeToolCallTrace({
  summary,
  detailLines,
  status = "done",
  defaultOpen = false,
}: {
  summary: string;
  detailLines: string[];
  status?: "done" | "running";
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div className="my-1.5">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        style={{ color: "var(--claude-ink-muted)" }}
        className="group inline-flex items-center gap-2 rounded-[8px] px-2 py-1 text-[13px] transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--claude-focus)]"
      >
        <span
          style={{
            backgroundColor:
              status === "running" ? "var(--claude-clay)" : "var(--claude-mineral)",
          }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${
            status === "running" ? "claude-thinking-pulse" : ""
          }`}
        />
        <span>{summary}</span>
        <ChevronRight
          strokeWidth={1.65}
          className={`h-3.5 w-3.5 opacity-60 transition-transform duration-150 ${
            open ? "rotate-90" : ""
          }`}
        />
      </button>

      <div className="claude-accordion-panel" data-open={open}>
        <div className="overflow-hidden">
          <div
            style={{
              backgroundColor: "var(--claude-code-bg)",
              borderColor: "var(--claude-border)",
              color: "var(--claude-ink-secondary)",
              fontFamily: "var(--claude-font-mono)",
            }}
            className="mt-1.5 ml-3.5 space-y-1 rounded-[10px] border px-3 py-2.5 text-[11.5px] leading-relaxed"
          >
            {detailLines.map((line, i) => (
              <div key={i} className="flex items-start gap-2">
                <Terminal strokeWidth={1.6} className="mt-0.5 h-3 w-3 shrink-0 opacity-55" />
                <span className="break-all">{line}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ClaudeComposerShell({
  value,
  onChange,
  onSubmit,
  placeholder = "How can I help you today?",
  modelLabel = "Sonnet 4.6",
  effortLabel,
  mode = "chat",
  extendedThinking = true,
  onToggleThinking,
  thinkingLabel = "Extended thinking",
  permissionLabel = "Auto permissions",
}: {
  value: string;
  onChange: (val: string) => void;
  onSubmit: () => void;
  placeholder?: string;
  modelLabel?: string;
  effortLabel?: string;
  mode?: "chat" | "agent";
  extendedThinking?: boolean;
  onToggleThinking?: () => void;
  thinkingLabel?: string;
  permissionLabel?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--claude-input-bg)",
        border: "1px solid var(--claude-border-strong)",
        boxShadow: "var(--claude-shadow-md)",
      }}
      className="rounded-[18px] p-3 transition-colors focus-within:border-[var(--claude-focus)]"
    >
      <textarea
        rows={mode === "agent" ? 1 : 2}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && !e.shiftKey) {
            e.preventDefault();
            onSubmit();
          }
        }}
        placeholder={placeholder}
        style={{
          color: "var(--claude-ink)",
          fontFamily: "var(--claude-font-sans)",
        }}
        className="w-full resize-none bg-transparent px-1.5 py-1 text-[14.5px] leading-relaxed placeholder:text-[var(--claude-ink-faint)] focus:outline-none"
      />

      <div className="mt-2 flex flex-wrap items-center justify-between gap-2 pt-0.5">
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            title="Attach context"
            style={{
              color: "var(--claude-ink-muted)",
              borderColor: "var(--claude-border)",
            }}
            className="inline-flex h-7 w-7 items-center justify-center rounded-[8px] border transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
          >
            <Paperclip strokeWidth={1.6} className="h-3.5 w-3.5" />
          </button>

          {onToggleThinking ? (
            <button
              type="button"
              onClick={onToggleThinking}
              style={{
                backgroundColor: extendedThinking
                  ? "color-mix(in srgb, var(--claude-clay) 13%, transparent)"
                  : "transparent",
                color: extendedThinking ? "var(--claude-clay-ink)" : "var(--claude-ink-muted)",
                borderColor: extendedThinking
                  ? "color-mix(in srgb, var(--claude-clay) 36%, transparent)"
                  : "var(--claude-border)",
              }}
              className="claude-spring-press inline-flex h-7 items-center gap-1.5 rounded-[8px] border px-2.5 text-xs font-medium transition-colors"
            >
              <WarmRayMark className="h-3 w-3" />
              <span>{thinkingLabel}</span>
            </button>
          ) : null}

          {mode === "agent" ? (
            <span
              style={{ color: "var(--claude-ink-muted)" }}
              className="px-1.5 text-xs"
            >
              {permissionLabel}
            </span>
          ) : null}
        </div>

        <div className="flex items-center gap-2">
          <span
            style={{ color: "var(--claude-ink-muted)" }}
            className="inline-flex items-center gap-1.5 rounded-[8px] px-2 py-1 text-xs font-medium"
          >
            <span>{modelLabel}</span>
            {effortLabel ? (
              <span style={{ color: "var(--claude-ink-faint)" }}>{effortLabel}</span>
            ) : null}
            <ChevronDown strokeWidth={1.65} className="h-3 w-3 opacity-70" />
          </span>

          <button
            type="button"
            onClick={onSubmit}
            disabled={!value.trim()}
            aria-label="Send message"
            style={{
              backgroundColor: value.trim()
                ? "var(--claude-btn-clay-bg)"
                : "var(--claude-bg-subtle)",
              color: value.trim() ? "var(--claude-btn-clay-fg)" : "var(--claude-ink-faint)",
            }}
            className="claude-spring-press inline-flex h-8 w-8 items-center justify-center rounded-[10px] transition-colors disabled:cursor-not-allowed"
          >
            <ArrowUp strokeWidth={1.75} className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/**
 * Floating announcement toast modeled on claude.com/product/overview bottom-right card.
 * Enters with a subtle 8px exponential settle (.claude-toast-enter).
 */
export function ClaudeAnnouncementToast({
  eyebrow = "Latest release",
  title,
  description,
  ctaLabel,
  onAction,
  onDismiss,
}: {
  eyebrow?: string;
  title: string;
  description: string;
  ctaLabel: string;
  onAction?: () => void;
  onDismiss?: () => void;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg-elevated)",
        borderColor: "var(--claude-border-strong)",
        boxShadow: "var(--claude-shadow-lg)",
      }}
      className="claude-toast-enter flex items-stretch gap-4 rounded-[16px] border p-4"
    >
      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3">
        <div className="space-y-1.5">
          <div className="flex items-center justify-between gap-2">
            <span style={{ color: "var(--claude-ink-muted)" }} className="text-[11px] font-medium">
              {eyebrow}
            </span>
            {onDismiss ? (
              <button
                type="button"
                onClick={onDismiss}
                aria-label="Dismiss announcement"
                style={{ color: "var(--claude-ink-muted)" }}
                className="rounded-[6px] p-0.5 transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
              >
                <X strokeWidth={1.65} className="h-3.5 w-3.5" />
              </button>
            ) : null}
          </div>
          <h4
            style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
            className="text-[17px] leading-snug"
          >
            {title}
          </h4>
          <p style={{ color: "var(--claude-ink-muted)" }} className="text-xs leading-relaxed">
            {description}
          </p>
        </div>
        <div>
          <ClaudeButton variant="primary" size="sm" onClick={onAction}>
            {ctaLabel}
          </ClaudeButton>
        </div>
      </div>

      {/* Solid Heather Pastel Tile (Zero gradients) */}
      <div
        style={{
          backgroundColor: "var(--claude-heather)",
          color: "var(--claude-gray-950)",
        }}
        className="hidden w-24 shrink-0 items-center justify-center rounded-[12px] sm:flex"
      >
        <div
          style={{ backgroundColor: "var(--claude-gray-050)" }}
          className="flex h-12 w-12 items-center justify-center rounded-[12px] shadow-xs"
        >
          <span
            style={{
              backgroundColor: "var(--claude-btn-clay-bg)",
              color: "var(--claude-btn-clay-fg)",
            }}
            className="flex h-8 w-8 items-center justify-center rounded-full"
          >
            <WarmRayMark className="h-4 w-4" />
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Specimen Lab (Rendered as the "Primitives" tab in ToneNote)
 * Includes Tri-Register Type, Controls, Iconography Spec, Motion Lab, Composer, and Swatches.
 */
export function ClaudePrimitivesDemo({ locale = "en" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [tier, setTier] = React.useState<"individual" | "team" | "api">("individual");
  const [primaryToggle, setPrimaryToggle] = React.useState(true);
  const [secondaryToggle, setSecondaryToggle] = React.useState(true);
  const [draft, setDraft] = React.useState(
    isZh
      ? "请按暖米石表面阶梯与 500 字重衬线标题，重构这张账单汇总卡片。"
      : "Refactor the billing summary card using warm stone steps and 500-weight headings."
  );
  const [thinkingOn, setThinkingOn] = React.useState(true);
  const [sentCount, setSentCount] = React.useState(0);

  // Iconography Spec state
  const [iconStrokeMode, setIconStrokeMode] = React.useState<"claude" | "default">("claude");
  const [activeIconId, setActiveIconId] = React.useState<string>("terminal");

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [simPhase, setSimPhase] = React.useState<"idle" | "thinking" | "streamed">("streamed");
  const [simKey, setSimKey] = React.useState(0);
  const [toastOpen, setToastOpen] = React.useState(true);
  const [toastKey, setToastKey] = React.useState(0);

  React.useEffect(() => {
    setDraft(
      isZh
        ? "请按暖米石表面阶梯与 500 字重衬线标题，重构这张账单汇总卡片。"
        : "Refactor the billing summary card using warm stone steps and 500-weight headings."
    );
  }, [isZh]);

  const replayRacetrack = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const simTimerRef = React.useRef<number | null>(null);
  const triggerStreamSimulation = React.useCallback(() => {
    if (simTimerRef.current) window.clearTimeout(simTimerRef.current);
    setSimPhase("thinking");
    setSimKey((k) => k + 1);
    simTimerRef.current = window.setTimeout(
      () => {
        setSimPhase("streamed");
      },
      slowMo ? 1900 : 1050
    );
  }, [slowMo]);

  React.useEffect(() => {
    return () => {
      if (simTimerRef.current) window.clearTimeout(simTimerRef.current);
    };
  }, []);

  const graySteps = [
    { step: "050", hex: "#faf9f5", dark: false },
    { step: "100", hex: "#f5f4ed", dark: false },
    { step: "150", hex: "#f0eee6", dark: false },
    { step: "200", hex: "#e8e6dc", dark: false },
    { step: "300", hex: "#d1cfc5", dark: false },
    { step: "500", hex: "#87867f", dark: true },
    { step: "750", hex: "#30302e", dark: true },
    { step: "850", hex: "#1f1e1d", dark: true },
    { step: "950", hex: "#141413", dark: true },
  ];

  const pastelPairs = [
    { name: isZh ? "陶桃 / 陶土" : "Peach / Clay", light: "#ebc9b7", dark: "#d97757" },
    { name: isZh ? "灰紫 / 梅李" : "Heather / Plum", light: "#cbcadb", dark: "#827dbd" },
    { name: isZh ? "仙人掌 / 矿绿" : "Cactus / Mineral", light: "#bcd1ca", dark: "#629987" },
    { name: isZh ? "长春花 / 天蓝" : "Periwinkle / Sky", light: "#cde2fb", dark: "#6a9bcc" },
    { name: isZh ? "暖燕麦 / 橄榄" : "Oat / Olive", light: "#e3dacc", dark: "#788c5d" },
    { name: isZh ? "浅珊瑚 / 无花果" : "Coral / Fig", light: "#ebcece", dark: "#c46686" },
  ];

  const iconSizeSteps: Array<{
    size: ClaudeIconSize;
    px: string;
    stroke: string;
    usage: string;
  }> = [
    {
      size: "xs",
      px: "14px",
      stroke: "1.65px",
      usage: isZh ? "内联元数据 / 折叠箭头" : "Inline meta / chevrons",
    },
    {
      size: "sm",
      px: "16px",
      stroke: "1.5px",
      usage: isZh ? "按钮 / 侧栏 / 工具栏" : "Buttons / sidebar / bar",
    },
    {
      size: "md",
      px: "18px",
      stroke: "1.5px",
      usage: isZh ? "独立图标键 / 导航" : "Icon buttons / nav",
    },
    {
      size: "lg",
      px: "20px",
      stroke: "1.5px",
      usage: isZh ? "弹窗锚点 / 空状态" : "Headers / empty states",
    },
  ];

  const functionalIcons: Array<{ id: string; label: string; icon: LucideIcon }> = [
    { id: "search", label: isZh ? "检索" : "Search", icon: Search },
    { id: "chat", label: isZh ? "对话" : "Chat", icon: MessageSquare },
    { id: "terminal", label: isZh ? "终端" : "Terminal", icon: Terminal },
    { id: "branch", label: isZh ? "分支" : "Branch", icon: GitBranch },
    { id: "attach", label: isZh ? "附件" : "Attach", icon: Paperclip },
    { id: "doc", label: isZh ? "文稿" : "Document", icon: FileText },
    { id: "copy", label: isZh ? "复制" : "Copy", icon: Copy },
    { id: "verify", label: isZh ? "核验" : "Verify", icon: ShieldCheck },
    { id: "prefs", label: isZh ? "偏好" : "Controls", icon: SlidersHorizontal },
    { id: "reading", label: isZh ? "阅读" : "Reading", icon: BookOpen },
    { id: "check", label: isZh ? "确认" : "Confirm", icon: Check },
    { id: "send", label: isZh ? "发送" : "Send", icon: ArrowUp },
  ];

  const editorialGlyphs: Array<{
    variant: ClaudeEditorialGlyphVariant;
    label: string;
    bg: string;
  }> = [
    { variant: "manuscript", label: isZh ? "文稿" : "Manuscript", bg: "var(--claude-oat)" },
    { variant: "alignment", label: isZh ? "对齐" : "Alignment", bg: "var(--claude-peach)" },
    { variant: "terminal", label: isZh ? "终端" : "Terminal", bg: "var(--claude-heather)" },
    { variant: "collaborate", label: isZh ? "协作" : "Collaborate", bg: "var(--claude-cactus)" },
    { variant: "safeguard", label: isZh ? "护栏" : "Safeguard", bg: "var(--claude-periwinkle)" },
    { variant: "cadence", label: isZh ? "节律" : "Cadence", bg: "var(--claude-coral)" },
  ];

  const speedFactor = slowMo ? 3 : 1;
  const motionTracks = [
    {
      id: "fast",
      name: isZh ? "色阶与焦点响应" : "Color & focus shift",
      token: "--claude-dur-fast",
      baseMs: 60,
      easingLabel: "ease-out-quart",
      easing: "var(--claude-ease-out-quart)",
      accent: false,
    },
    {
      id: "spring",
      name: isZh ? "15 点微弹簧按压 / 开关" : "15-pt linear() press spring",
      token: "--claude-btn-spring",
      baseMs: 180,
      easingLabel: "linear(...) overshoot",
      easing: "var(--claude-btn-spring)",
      accent: true,
    },
    {
      id: "disclosure",
      name: isZh ? "折叠披露与滑块跟随" : "Disclosure & sliding tab",
      token: "--claude-dur-disclosure",
      baseMs: 220,
      easingLabel: "ease-out-quart",
      easing: "var(--claude-ease-out-quart)",
      accent: false,
    },
    {
      id: "stage",
      name: isZh ? "舞台切换与浮卡落定" : "Stage & toast settle",
      token: "--claude-dur-slow",
      baseMs: 450,
      easingLabel: "ease-out-expo",
      easing: "var(--claude-ease-out-expo)",
      accent: false,
    },
  ];

  const streamedLines = isZh
    ? [
        "已完成暖米石色阶与 1.5px 单线图标核对。",
        "动效仅作用于用户主动触发的状态切换，避免整页滚动渐入干扰阅读。",
        "所有过渡与呼吸帧均已挂载 prefers-reduced-motion 无障碍降级。",
      ]
    : [
        "Verified warm stone stepping and 1.5px icon stroke discipline.",
        "Motion is reserved strictly for user-triggered state transitions, never scroll gimmicks.",
        "All transitions and calm pulse frames degrade cleanly under prefers-reduced-motion.",
      ];

  return (
    <div
      style={{
        backgroundColor: "var(--claude-bg)",
        color: "var(--claude-ink)",
        fontFamily: "var(--claude-font-sans)",
      }}
      className="min-h-full flex-1 p-4 sm:p-10"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* 1. Tri-Register Typography Specimen — upright serifs, zero fake italic emphasis */}
        <section
          style={{ borderColor: "var(--claude-border)" }}
          className="space-y-6 border-b pb-10"
        >
          <p style={{ color: "var(--claude-ink-muted)" }} className="text-sm">
            {isZh ? "三态官方排版字阶" : "Tri-register typography scale"}
          </p>

          <div className="space-y-5">
            <div>
              <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                {isZh
                  ? "产品展示级 — 500 字重，1.1 行高（claude.com）"
                  : "Product display — 500 weight, 1.1 line-height (claude.com)"}
              </span>
              <h2
                style={{
                  fontFamily: "var(--claude-font-serif)",
                  fontWeight: 500,
                  lineHeight: isZh ? 1.22 : 1.1,
                }}
                className="mt-1 text-3xl sm:text-5xl"
              >
                {isZh ? "让真正重要的思考，拥有呼吸的留白" : "Give your best work room to breathe"}
              </h2>
            </div>

            <div className="grid gap-5 pt-2 sm:grid-cols-2">
              <div
                style={{
                  backgroundColor: "var(--claude-bg-card)",
                  borderColor: "var(--claude-border)",
                }}
                className="rounded-[12px] border p-4"
              >
                <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                  {isZh
                    ? "机构刊物宣言 — 400 字重（anthropic.com）"
                    : "Editorial statement — 400 weight (anthropic.com)"}
                </span>
                <p
                  style={{
                    fontFamily: "var(--claude-font-serif)",
                    fontWeight: 400,
                    lineHeight: isZh ? 1.45 : 1.28,
                  }}
                  className="mt-2 text-xl sm:text-2xl"
                >
                  {isZh
                    ? "以清晰的判断力与沉静的专注度，打磨可靠的研究工具。"
                    : "Research and tools shaped for clear judgment and calm focus."}
                </p>
              </div>

              <div
                style={{
                  backgroundColor: "var(--claude-bg-card)",
                  borderColor: "var(--claude-border)",
                }}
                className="rounded-[12px] border p-4"
              >
                <span style={{ color: "var(--claude-ink-faint)" }} className="text-xs">
                  {isZh
                    ? "开发者文档首屏 — 300 字重（platform.claude.com）"
                    : "Developer docs display — 300 weight (platform.claude.com)"}
                </span>
                <p
                  style={{
                    fontFamily: "var(--claude-font-serif)",
                    fontWeight: 300,
                    lineHeight: isZh ? 1.3 : 1.15,
                  }}
                  className="mt-2 text-2xl sm:text-3xl"
                >
                  {isZh ? "使用 Solstice 开始构建" : "Start building with Solstice"}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 2. Controls: Action Hierarchy, Sliding Segmented Track & Official Dual Switches */}
        <section className="grid gap-6 md:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--claude-bg-card)",
              borderColor: "var(--claude-border)",
            }}
            className="min-w-0 space-y-5 rounded-[14px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <span className="text-[13px] font-medium">
                {isZh ? "操作按钮层级" : "Action hierarchy"}
              </span>
              <span style={{ color: "var(--claude-ink-muted)" }} className="text-xs">
                {isZh ? "墨纸主色 / #c6613f 陶土" : "Ink primary, #c6613f clay"}
              </span>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <ClaudeButton variant="primary">
                {isZh ? "体验 Solstice" : "Try Solstice"}
              </ClaudeButton>
              <ClaudeButton variant="stone">
                {isZh ? "阅读公告" : "Read announcement"}
              </ClaudeButton>
              <ClaudeButton variant="outline">
                {isZh ? "联系销售" : "Contact sales"}
              </ClaudeButton>
              <ClaudeButton variant="clay">
                <ClaudeIcon icon={Check} size="xs" emphasis />
                {isZh ? "发送" : "Send"}
              </ClaudeButton>
              <ClaudeButton variant="primary" loading>
                {isZh ? "同步中" : "Syncing"}
              </ClaudeButton>
            </div>
            <div className="grid gap-3 sm:grid-cols-2">
              <ClaudeInput
                label={isZh ? "工作区邮箱（错误校验态）" : "Workspace email (error state)"}
                defaultValue="team@invalid"
                error={
                  isZh
                    ? "请输入完整的邮箱地址（如 name@company.com）。"
                    : "Enter a full email address such as name@company.com."
                }
              />
              <div
                style={{
                  backgroundColor: "var(--claude-bg-recessed)",
                  borderColor: "var(--claude-border)",
                }}
                className="space-y-2 rounded-[10px] border p-3"
              >
                <div style={{ color: "var(--claude-ink-muted)" }} className="text-[11px] font-medium">
                  {isZh ? "静默骨架加载态 (.claude-skeleton)" : "Calm loading skeleton"}
                </div>
                <ClaudeSkeleton className="h-3.5 w-3/4" />
                <ClaudeSkeleton className="h-3 w-full" />
                <ClaudeSkeleton className="h-3 w-2/3" />
              </div>
            </div>
            <div>
              <ClaudeSegmentedPill
                value={tier}
                onChange={setTier}
                options={
                  isZh
                    ? [
                        { value: "individual", label: "个人版" },
                        { value: "team", label: "团队与企业" },
                        { value: "api", label: "API" },
                      ]
                    : [
                        { value: "individual", label: "Individual" },
                        { value: "team", label: "Team & Enterprise" },
                        { value: "api", label: "API" },
                      ]
                }
              />
            </div>
            <div
              style={{ borderColor: "var(--claude-border)" }}
              className="flex flex-wrap items-center gap-6 border-t pt-4 text-xs"
            >
              <label className="inline-flex items-center gap-2.5">
                <ClaudeSwitch
                  checked={primaryToggle}
                  onChange={setPrimaryToggle}
                  tone="primary"
                  label={isZh ? "主墨色开关" : "Primary ink switch"}
                />
                <span style={{ color: "var(--claude-ink-secondary)" }}>
                  {isZh ? "主墨色开关" : "Primary switch"}
                </span>
              </label>
              <label className="inline-flex items-center gap-2.5">
                <ClaudeSwitch
                  checked={secondaryToggle}
                  onChange={setSecondaryToggle}
                  tone="secondary"
                  label={isZh ? "功能蓝开关" : "Secondary blue switch"}
                />
                <span style={{ color: "var(--claude-ink-secondary)" }}>
                  {isZh ? "激活蓝 (#2c84db)" : "Active blue (#2c84db)"}
                </span>
              </label>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--claude-bg-card)",
              borderColor: "var(--claude-border)",
            }}
            className="min-w-0 space-y-2 rounded-[14px] border p-5"
          >
            <div className="flex items-center justify-between gap-2 pb-1">
              <span className="text-[13px] font-medium">
                {isZh ? "Agent 折叠披露原语" : "Agentic disclosure primitives"}
              </span>
              <span style={{ color: "var(--claude-ink-muted)" }} className="text-xs">
                0fr → 1fr grid
              </span>
            </div>
            <ClaudeThinkingAccordion
              defaultOpen
              durationSeconds={1.8}
              title={isZh ? "思考过程" : "Thought process"}
              steps={
                isZh
                  ? [
                      "已核对暖米纸表面阶梯（#faf9f5 递进至 #f5f4ed）。",
                      "已确认主按钮采用高反差墨纸对比，避免整屏泛滥橙色。",
                    ]
                  : [
                      "Checked warm parchment surface steps (#faf9f5 to #f5f4ed).",
                      "Verified primary CTA uses ink/paper contrast instead of flooded orange.",
                    ]
              }
            />
            <ClaudeToolCallTrace
              defaultOpen
              summary={
                isZh
                  ? "已读取 3 个文件，完成对比度核验"
                  : "Read 3 files, verified color contrast"
              }
              detailLines={[
                "read registry/brands/claude/tokens.css",
                "check contrast --claude-btn-clay-bg (#b04e2d) vs #ffffff -> 5.28:1 AA",
              ]}
            />
          </div>
        </section>

        {/* 3. Iconography Spec & 1.35px Editorial Line Art */}
        <section
          style={{ borderColor: "var(--claude-border)" }}
          className="space-y-6 border-t pt-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h3
                style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                className="text-2xl sm:text-3xl"
              >
                {isZh ? "图标体系与单线刊物符号" : "Iconography & editorial line art"}
              </h3>
              <p style={{ color: "var(--claude-ink-muted)" }} className="text-sm">
                {isZh
                  ? "功能图标严格收细至 1.5px 圆角单线以匹配衬线字骨；氛围插画采用实色粉彩块配 1.35px 极简几何线稿。"
                  : "Functional icons stay at a quiet 1.5px round stroke to balance serif typography; spot art pairs flat pastels with 1.35px single-stroke geometry."}
              </p>
            </div>

            <ClaudeSegmentedPill
              value={iconStrokeMode}
              onChange={setIconStrokeMode}
              options={
                isZh
                  ? [
                      { value: "claude", label: "Claude 1.5px 规范" },
                      { value: "default", label: "默认 2.0px 对比" },
                    ]
                  : [
                      { value: "claude", label: "Claude 1.5px spec" },
                      { value: "default", label: "Generic 2.0px" },
                    ]
              }
            />
          </div>

          {/* Optical Scale + Interactive 12-Icon Matrix */}
          <div className="grid gap-5 md:grid-cols-[240px_1fr]">
            <div
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="min-w-0 space-y-3 rounded-[14px] border p-4"
            >
              <div className="text-xs font-medium">
                {isZh ? "四档光学尺寸标尺" : "Optical size ladder"}
              </div>
              <div className="space-y-2.5">
                {iconSizeSteps.map((step) => (
                  <div
                    key={step.size}
                    style={{ borderColor: "var(--claude-border)" }}
                    className="flex items-center gap-3 border-b pb-2.5 last:border-b-0 last:pb-0"
                  >
                    <div
                      style={{ backgroundColor: "var(--claude-bg-subtle)" }}
                      className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px]"
                    >
                      <ClaudeIcon
                        icon={BookOpen}
                        size={step.size}
                        strokeWidth={iconStrokeMode === "default" ? 2 : undefined}
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-baseline justify-between gap-2">
                        <span
                          style={{ fontFamily: "var(--claude-font-mono)" }}
                          className="text-xs font-medium"
                        >
                          {step.size} · {step.px}
                        </span>
                        <span
                          style={{
                            color: "var(--claude-ink-faint)",
                            fontFamily: "var(--claude-font-mono)",
                          }}
                          className="text-[11px]"
                        >
                          {iconStrokeMode === "default" ? "2.0px" : step.stroke}
                        </span>
                      </div>
                      <p style={{ color: "var(--claude-ink-muted)" }} className="truncate text-[11px]">
                        {step.usage}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="min-w-0 space-y-3.5 rounded-[14px] border p-4"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-medium">
                  {isZh
                    ? "高频功能图标（点击测试克制激活态）"
                    : "Functional icon set (click to test active tint)"}
                </span>
                <span
                  style={{
                    color: "var(--claude-ink-muted)",
                    fontFamily: "var(--claude-font-mono)",
                  }}
                  className="text-[11px]"
                >
                  lucide-react · strokeWidth={iconStrokeMode === "default" ? "2.0" : "1.5"}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
                {functionalIcons.map((item) => {
                  const selected = item.id === activeIconId;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setActiveIconId(item.id)}
                      style={{
                        backgroundColor: selected
                          ? "var(--claude-bg-elevated)"
                          : "transparent",
                        borderColor: selected
                          ? "color-mix(in srgb, var(--claude-clay) 42%, var(--claude-border))"
                          : "var(--claude-border)",
                        color: selected ? "var(--claude-clay-ink)" : "var(--claude-ink-secondary)",
                      }}
                      className="claude-spring-press flex flex-col items-center justify-center gap-1.5 rounded-[10px] border px-2 py-3 text-center transition-colors hover:bg-[var(--claude-bg-subtle)] hover:text-[var(--claude-ink)]"
                    >
                      <ClaudeIcon
                        icon={item.icon}
                        size="md"
                        strokeWidth={iconStrokeMode === "default" ? 2 : 1.5}
                      />
                      <span
                        style={{
                          color: selected ? "var(--claude-ink)" : "var(--claude-ink-muted)",
                        }}
                        className="text-[11px]"
                      >
                        {item.label}
                      </span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  borderColor: "var(--claude-border)",
                  color: "var(--claude-ink-muted)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11.5px]"
              >
                <span>
                  {isZh
                    ? "激活规则：仅通过 --claude-ink / --claude-clay 细微变色提示状态，绝不切换厚重实心块或渐变底框。"
                    : "Active rule: signal focus via quiet ink or clay tinting—never heavy solid swaps or gradient badges."}
                </span>
              </div>
            </div>
          </div>

          {/* 1.35px Editorial Spot Glyphs & Tier Growth Marks on Flat Pastels */}
          <div className="space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <span className="font-medium">
                {isZh
                  ? "刊物级 1.35px 单线氛围插画（实色粉彩底 · 零渐变）"
                  : "1.35px editorial spot glyphs & tier progression (flat pastel · zero gradients)"}
              </span>
              <span style={{ color: "var(--claude-ink-muted)" }}>
                ClaudeEditorialGlyph · TierGrowthMark
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {editorialGlyphs.map((glyph) => (
                <div
                  key={glyph.variant}
                  style={{
                    backgroundColor: "var(--claude-bg-card)",
                    borderColor: "var(--claude-border)",
                  }}
                  className="overflow-hidden rounded-[12px] border"
                >
                  <div
                    style={{ backgroundColor: glyph.bg, color: "var(--claude-gray-950)" }}
                    className="flex h-20 items-center justify-center"
                  >
                    <ClaudeEditorialGlyph variant={glyph.variant} className="h-8 w-8" />
                  </div>
                  <div className="flex items-center justify-between px-2.5 py-2 text-[11.5px]">
                    <span className="font-medium">{glyph.label}</span>
                    <span
                      style={{
                        color: "var(--claude-ink-faint)",
                        fontFamily: "var(--claude-font-mono)",
                      }}
                      className="text-[10px]"
                    >
                      1.35px
                    </span>
                  </div>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="grid grid-cols-2 gap-3 rounded-[12px] border p-4 sm:grid-cols-4"
            >
              {([1, 2, 3, 4] as const).map((stage) => (
                <div key={stage} className="flex items-center gap-3">
                  <div
                    style={{
                      backgroundColor: "var(--claude-bg-subtle)",
                      color: "var(--claude-ink)",
                    }}
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px]"
                  >
                    <TierGrowthMark stage={stage} className="h-8 w-8" />
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs font-medium">
                      {isZh ? `成长阶梯 ${stage}` : `Tier stage ${stage}`}
                    </div>
                    <div style={{ color: "var(--claude-ink-muted)" }} className="text-[11px]">
                      {stage === 1
                        ? isZh
                          ? "免费版"
                          : "Free"
                        : stage === 2
                          ? isZh
                            ? "专业版"
                            : "Pro"
                          : stage === 3
                            ? isZh
                              ? "Max 进阶"
                              : "Max"
                            : isZh
                              ? "企业旗舰"
                              : "Enterprise"}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Motion Lab: Interactive Easing Racetrack & Signature Micro-Interactions */}
        <section
          style={{ borderColor: "var(--claude-border)" }}
          className="space-y-6 border-t pt-10"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <h3
                style={{ fontFamily: "var(--claude-font-serif)", fontWeight: 500 }}
                className="text-2xl sm:text-3xl"
              >
                {isZh ? "动效物理实验室" : "Motion physics lab"}
              </h3>
              <p style={{ color: "var(--claude-ink-muted)" }} className="text-sm">
                {isZh
                  ? "沉静阻尼、15 点按压微弹簧与 0fr→1fr 披露节奏。开启 3× 慢放可清晰观察 linear() 微过冲回弹。"
                  : "Damped paper feel, 15-point tactile press spring, and calm disclosures. Enable 3× slow-mo to inspect the linear() overshoot settle."}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <label className="inline-flex cursor-pointer items-center gap-2 text-xs">
                <ClaudeSwitch
                  checked={slowMo}
                  onChange={setSlowMo}
                  tone="secondary"
                  label={isZh ? "3 倍慢放" : "3x slow motion"}
                />
                <span style={{ color: "var(--claude-ink-secondary)" }}>
                  {isZh ? "3× 慢放" : "Slow-mo 3×"}
                </span>
              </label>
              <ClaudeButton variant="primary" size="sm" onClick={replayRacetrack}>
                <ClaudeIcon icon={RotateCcw} size="xs" />
                {isZh ? "重播赛道" : "Replay curves"}
              </ClaudeButton>
            </div>
          </div>

          {/* Interactive Easing & Duration Racetrack */}
          <div
            style={{
              backgroundColor: "var(--claude-bg-card)",
              borderColor: "var(--claude-border)",
            }}
            className="space-y-4 rounded-[14px] border p-5"
          >
            {motionTracks.map((track) => {
              const effectiveMs = track.baseMs * speedFactor;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-baseline justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-medium">{track.name}</span>
                      <span
                        style={{
                          color: "var(--claude-ink-faint)",
                          fontFamily: "var(--claude-font-mono)",
                        }}
                        className="text-[11px]"
                      >
                        {track.easingLabel}
                      </span>
                    </div>
                    <span
                      style={{
                        color: track.accent ? "var(--claude-clay-ink)" : "var(--claude-ink-muted)",
                        fontFamily: "var(--claude-font-mono)",
                        fontVariantNumeric: "tabular-nums",
                      }}
                      className="text-[11px]"
                    >
                      {effectiveMs}ms {slowMo ? `(${track.baseMs}ms × 3)` : ""}
                    </span>
                  </div>

                  {/* Container-query track with 88% target finish line so linear() spring overshoot is clearly visible */}
                  <div
                    style={{
                      backgroundColor: "var(--claude-bg-subtle)",
                      borderColor: "var(--claude-border)",
                      containerType: "inline-size",
                    }}
                    className="relative h-7 w-full overflow-hidden rounded-full border px-1.5"
                  >
                    <div className="relative flex h-full w-full items-center">
                      <span
                        aria-hidden="true"
                        style={{
                          left: "88%",
                          backgroundColor: "var(--claude-border-strong)",
                        }}
                        className="pointer-events-none absolute top-1 bottom-1 w-px -translate-x-px opacity-80"
                      />
                      <span
                        style={{
                          backgroundColor: track.accent
                            ? "var(--claude-clay)"
                            : "var(--claude-ink)",
                          transform: raceActive
                            ? "translateX(calc(88cqi - 16px))"
                            : "translateX(0px)",
                          transition: raceActive
                            ? `transform ${effectiveMs}ms ${track.easing}`
                            : "none",
                        }}
                        className="relative z-10 block h-4 w-4 rounded-full shadow-xs"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Signature Micro-Interactions: Thinking/Stream + Toast + Motion Do/Don't */}
          <div className="grid gap-5 md:grid-cols-2">
            {/* Thinking Pulse + Streaming Prose Reveal */}
            <div
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[14px] border p-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-medium">
                    {isZh ? "思考呼吸与流式显现" : "Calm reasoning & stream reveal"}
                  </span>
                  <ClaudeButton variant="stone" size="sm" onClick={triggerStreamSimulation}>
                    <ClaudeIcon icon={Play} size="xs" />
                    {isZh ? "模拟生成" : "Simulate"}
                  </ClaudeButton>
                </div>

                <div
                  style={{
                    backgroundColor: "var(--claude-bg)",
                    borderColor: "var(--claude-border)",
                  }}
                  className="min-h-[146px] space-y-2.5 rounded-[12px] border p-4"
                >
                  <div className="flex items-center gap-2 text-xs">
                    <WarmRayMark
                      animated={simPhase === "thinking"}
                      className="h-4 w-4 text-[var(--claude-clay)]"
                    />
                    <span
                      style={{
                        color:
                          simPhase === "thinking"
                            ? "var(--claude-ink)"
                            : "var(--claude-ink-muted)",
                      }}
                      className="font-medium"
                    >
                      {simPhase === "thinking"
                        ? isZh
                          ? "正在核验对比度与排版节律…"
                          : "Checking contrast and reading cadence…"
                        : isZh
                          ? "推理完成 · 1.1s"
                          : "Reasoning complete · 1.1s"}
                    </span>
                    <span
                      style={{
                        backgroundColor:
                          simPhase === "thinking"
                            ? "var(--claude-clay)"
                            : "var(--claude-mineral)",
                      }}
                      className={`ml-auto h-1.5 w-1.5 rounded-full ${
                        simPhase === "thinking" ? "claude-thinking-pulse" : ""
                      }`}
                    />
                  </div>

                  {simPhase === "streamed" ? (
                    <div
                      key={simKey}
                      style={{
                        fontFamily: "var(--claude-font-serif)",
                        color: "var(--claude-ink)",
                      }}
                      className="space-y-1.5 pt-1 text-[14.5px] leading-relaxed"
                    >
                      {streamedLines.map((line, index) => (
                        <p
                          key={index}
                          style={
                            {
                              "--claude-stagger": index,
                            } as React.CSSProperties
                          }
                          className="claude-stream-line"
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  ) : (
                    <div className="space-y-2 pt-2">
                      <div
                        style={{ backgroundColor: "var(--claude-bg-subtle)" }}
                        className="claude-thinking-pulse h-2.5 w-4/5 rounded-full"
                      />
                      <div
                        style={{ backgroundColor: "var(--claude-bg-subtle)" }}
                        className="claude-thinking-pulse h-2.5 w-3/5 rounded-full"
                      />
                    </div>
                  )}
                </div>
              </div>

              <div
                style={{
                  color: "var(--claude-ink-muted)",
                  fontFamily: "var(--claude-font-mono)",
                }}
                className="text-[11px]"
              >
                .claude-ray-orbit · .claude-thinking-pulse · .claude-stream-line (4px)
              </div>
            </div>

            {/* Announcement Toast Entrance + Motion Guardrails */}
            <div
              style={{
                backgroundColor: "var(--claude-bg-card)",
                borderColor: "var(--claude-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[14px] border p-5"
            >
              <div className="space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-[13px] font-medium">
                    {isZh ? "浮卡指数落定入场" : "Toast exponential settle"}
                  </span>
                  <ClaudeButton
                    variant="stone"
                    size="sm"
                    onClick={() => {
                      setToastOpen(true);
                      setToastKey((k) => k + 1);
                    }}
                  >
                    <ClaudeIcon icon={RotateCcw} size="xs" />
                    {isZh ? "触发浮卡" : "Replay toast"}
                  </ClaudeButton>
                </div>

                {toastOpen ? (
                  <ClaudeAnnouncementToast
                    key={toastKey}
                    eyebrow={isZh ? "动效样张 · 280ms" : "Motion sample · 280ms"}
                    title={isZh ? "仅在意图明确时轻轻浮出" : "Settle gently on clear intent"}
                    description={
                      isZh
                        ? "8px 轻微上移配合 ease-out-expo 减速落位，无弹跳、无闪屏。"
                        : "8px rise with ease-out-expo damping—zero bounce, zero glare."
                    }
                    ctaLabel={isZh ? "了解详情" : "Inspect spec"}
                    onAction={() => setToastKey((k) => k + 1)}
                    onDismiss={() => setToastOpen(false)}
                  />
                ) : (
                  <div
                    style={{
                      borderColor: "var(--claude-border)",
                      color: "var(--claude-ink-muted)",
                    }}
                    className="flex h-[132px] items-center justify-center rounded-[12px] border border-dashed text-xs"
                  >
                    {isZh ? "已收起，点击右上角「触发浮卡」重播" : "Dismissed. Click Replay toast to preview."}
                  </div>
                )}
              </div>

              {/* Compact Do / Don't Guardrail */}
              <div
                style={{ borderColor: "var(--claude-border)" }}
                className="grid grid-cols-2 gap-3 border-t pt-3 text-[11.5px]"
              >
                <div className="space-y-1">
                  <div style={{ color: "var(--claude-mineral)" }} className="font-medium">
                    {isZh ? "允许动效" : "Animate"}
                  </div>
                  <p style={{ color: "var(--claude-ink-muted)" }} className="leading-relaxed">
                    {isZh
                      ? "按压微弹簧、标签滑块、0fr→1fr 展开、流式文本与浮卡。"
                      : "Press spring, tab slide, 0fr→1fr disclosures, stream reveal."}
                  </p>
                </div>
                <div className="space-y-1">
                  <div style={{ color: "var(--claude-error)" }} className="font-medium">
                    {isZh ? "严禁花活" : "Never animate"}
                  </div>
                  <p style={{ color: "var(--claude-ink-muted)" }} className="leading-relaxed">
                    {isZh
                      ? "整屏滚动渐入、卡片悬停弹跳、高频 ping 闪烁与霓虹旋转框。"
                      : "Scroll fade-in-ups, hover card bounces, frantic ping or neon rings."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. Interactive Floating Composer */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between text-[13px]">
            <span className="font-medium">
              {isZh ? "可交互悬浮输入舱" : "Interactive floating composer"}
            </span>
            {sentCount > 0 ? (
              <span style={{ color: "var(--claude-mineral)" }} className="text-xs font-medium">
                {isZh
                  ? `已发送 ${sentCount} 条消息`
                  : `Sent ${sentCount} message${sentCount > 1 ? "s" : ""}`}
              </span>
            ) : null}
          </div>
          <ClaudeComposerShell
            value={draft}
            onChange={setDraft}
            effortLabel={isZh ? "高推理" : "High"}
            thinkingLabel={isZh ? "深度思考" : "Extended thinking"}
            placeholder={isZh ? "今天想一起推进什么？" : "How can I help you today?"}
            extendedThinking={thinkingOn}
            onToggleThinking={() => setThinkingOn((v) => !v)}
            onSubmit={() => {
              if (!draft.trim()) return;
              setSentCount((c) => c + 1);
              setDraft("");
            }}
          />
        </section>

        {/* 6. Warm Neutral Scale & Polarity-Paired Pastels */}
        <section className="space-y-6">
          <div className="space-y-3">
            <div className="text-[13px] font-medium">
              {isZh
                ? "暖中性灰阶标本（统一暖黄灰底色）"
                : "Warm neutral ladder (yellow-taupe undertone)"}
            </div>
            <div className="grid grid-cols-3 gap-2 sm:grid-cols-9">
              {graySteps.map((item) => (
                <div
                  key={item.step}
                  style={{
                    backgroundColor: `var(--claude-gray-${item.step})`,
                    color: item.dark ? "var(--claude-gray-050)" : "var(--claude-gray-950)",
                    borderColor: "var(--claude-border)",
                  }}
                  className="flex flex-col justify-between rounded-[10px] border p-2.5"
                >
                  <span style={{ fontFamily: "var(--claude-font-mono)" }} className="text-[10px]">
                    {item.step}
                  </span>
                  <span
                    style={{ fontFamily: "var(--claude-font-mono)" }}
                    className="mt-4 text-[10px] opacity-80"
                  >
                    {item.hex}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-[13px] font-medium">
              {isZh
                ? "明暗极性配对粉彩（浅色表面 / 暗色反相）"
                : "Polarity-paired editorial pastels (Light surface / Dark inverse)"}
            </div>
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-6">
              {pastelPairs.map((pair) => (
                <div
                  key={pair.name}
                  style={{
                    backgroundColor: "var(--claude-bg-card)",
                    borderColor: "var(--claude-border)",
                  }}
                  className="overflow-hidden rounded-[10px] border"
                >
                  <div className="grid h-12 grid-cols-2">
                    <div style={{ backgroundColor: pair.light }} />
                    <div style={{ backgroundColor: pair.dark }} />
                  </div>
                  <div className="p-2.5">
                    <div className="text-xs font-medium">{pair.name}</div>
                    <div
                      style={{
                        color: "var(--claude-ink-muted)",
                        fontFamily: "var(--claude-font-mono)",
                      }}
                      className="mt-0.5 text-[10px]"
                    >
                      {pair.light} / {pair.dark}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default ClaudePrimitivesDemo;
