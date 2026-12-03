import {
  AlertCircle,
  Calendar,
  Check,
  ChevronRight,
  Columns3,
  Database,
  FileText,
  Heading2,
  Inbox,
  Info,
  ListChecks,
  Loader2,
  Lock,
  MessageSquarePlus,
  Play,
  Plus,
  RotateCcw,
  Search,
  Share2,
  Slash,
  Sparkles,
  Table2,
  Wand2,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room geometric Tatami modular page mark (zero proprietary brand logos).
 * Represents Notion's modular block canvas inside a crisp 1.75px rounded frame.
 */
export function TatamiMark({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect
        x="3.25"
        y="3.25"
        width="17.5"
        height="17.5"
        rx="4"
        stroke="currentColor"
        strokeWidth="1.75"
      />
      <path
        d="M3.5 9.25H20.5M10.25 9.25V20.5"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
      <rect x="6" y="12.25" width="2" height="2" rx="0.6" fill="currentColor" />
      <path
        d="M13.25 13.25H17.5M13.25 16.5H16.25"
        stroke="currentColor"
        strokeWidth="1.65"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Calibrated Notion / Tatami functional icon wrapper.
 * Aligns open-source lucide-react icons to Notion's compact 20px-grid utilitarian stroke.
 */
export type NotionIconSize = "xs" | "sm" | "md" | "lg";

const ICON_SIZE_SPECS: Record<NotionIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function NotionIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NotionIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ICON_SIZE_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Clean-room Tatami Editorial Ink-and-Pastel Spot Stickers (1.9px charcoal ink + flat pastel).
 * Inspired by Notion's hand-inked stationery spot art without proprietary characters or faces.
 */
export type NotionStickerKind =
  | "page-stack"
  | "database-grid"
  | "slash-command"
  | "kanban-board"
  | "toggle-tree"
  | "calendar-pin";

export function NotionEditorialSticker({
  kind,
  className = "h-12 w-12",
}: {
  kind: NotionStickerKind;
  className?: string;
}) {
  const ink = "currentColor";
  const paper = "var(--notion-bg-card)";

  switch (kind) {
    case "page-stack":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="13"
            y="8"
            width="24"
            height="30"
            rx="4"
            fill="var(--notion-blue-200)"
            stroke={ink}
            strokeWidth="1.9"
          />
          <rect
            x="9"
            y="12"
            width="24"
            height="29"
            rx="4"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <rect x="14" y="18" width="14" height="4" rx="1.5" fill="var(--notion-blue-200)" />
          <path d="M14 27H28M14 32H24" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
    case "database-grid":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="7"
            y="10"
            width="34"
            height="28"
            rx="5"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <path d="M7 18H41M19 18V38" stroke={ink} strokeWidth="1.9" />
          <rect x="23" y="22" width="13" height="4.5" rx="2" fill="var(--notion-green-200)" />
          <circle cx="26" cy="24.25" r="1.4" fill="var(--notion-green-500)" />
          <rect x="23" y="29.5" width="10" height="4.5" rx="2" fill="var(--notion-yellow-200)" />
          <path
            d="M11 14H18M11 24H15M11 31.5H15"
            stroke={ink}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "slash-command":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="8"
            y="10"
            width="32"
            height="28"
            rx="5"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <rect
            x="13"
            y="15"
            width="10"
            height="10"
            rx="2.5"
            fill="var(--notion-lavender-200)"
            stroke={ink}
            strokeWidth="1.75"
          />
          <path d="M19.5 17.5L16.5 22.5" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
          <path
            d="M27 18H35M27 22.5H33M13 30.5H35"
            stroke={ink}
            strokeWidth="1.9"
            strokeLinecap="round"
          />
        </svg>
      );
    case "kanban-board":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="7"
            y="10"
            width="10"
            height="28"
            rx="3"
            fill="var(--notion-bg-recessed)"
            stroke={ink}
            strokeWidth="1.9"
          />
          <rect
            x="19"
            y="10"
            width="10"
            height="22"
            rx="3"
            fill="var(--notion-orange-200)"
            stroke={ink}
            strokeWidth="1.9"
          />
          <rect
            x="31"
            y="10"
            width="10"
            height="16"
            rx="3"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <path
            d="M10 15H14M22 15H26M34 15H38"
            stroke={ink}
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </svg>
      );
    case "toggle-tree":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="8"
            y="9"
            width="32"
            height="30"
            rx="5"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <path
            d="M14 16L18 19L14 22"
            stroke={ink}
            strokeWidth="1.9"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <rect x="21" y="16" width="13" height="6" rx="2" fill="var(--notion-teal-200)" />
          <path d="M19 27.5H34M19 33H29" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
          <circle cx="15" cy="27.5" r="1.4" fill={ink} />
          <circle cx="15" cy="33" r="1.4" fill={ink} />
        </svg>
      );
    case "calendar-pin":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="9"
            y="12"
            width="30"
            height="27"
            rx="5"
            fill={paper}
            stroke={ink}
            strokeWidth="1.9"
          />
          <path d="M9 20H39" stroke={ink} strokeWidth="1.9" />
          <path
            d="M9 17C9 14.2386 11.2386 12 14 12H34C36.7614 12 39 14.2386 39 17V20H9V17Z"
            fill="var(--notion-red-200)"
            stroke={ink}
            strokeWidth="1.9"
          />
          <path d="M16 8.5V14M32 8.5V14" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
          <rect
            x="14.5"
            y="24.5"
            width="6"
            height="6"
            rx="1.5"
            fill="var(--notion-yellow-200)"
            stroke={ink}
            strokeWidth="1.6"
          />
          <path d="M25 26H33M25 31H31" stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
        </svg>
      );
  }
}

export type NotionTagTone =
  | "gray"
  | "brown"
  | "orange"
  | "yellow"
  | "green"
  | "teal"
  | "blue"
  | "purple"
  | "pink"
  | "red";

const TAG_STYLE_MAP: Record<NotionTagTone, { bg: string; color: string; dot: string }> = {
  gray: {
    bg: "var(--notion-gray-tag-bg)",
    color: "var(--notion-gray-tag-ink)",
    dot: "var(--notion-gray-tag-ink)",
  },
  brown: {
    bg: "var(--notion-brown-bg)",
    color: "var(--notion-brown-ink)",
    dot: "var(--notion-brown-ink)",
  },
  orange: {
    bg: "var(--notion-orange-bg)",
    color: "var(--notion-orange-ink)",
    dot: "var(--notion-orange-ink)",
  },
  yellow: {
    bg: "var(--notion-yellow-bg)",
    color: "var(--notion-yellow-ink)",
    dot: "var(--notion-yellow-ink)",
  },
  green: {
    bg: "var(--notion-green-bg)",
    color: "var(--notion-green-ink)",
    dot: "var(--notion-green-ink)",
  },
  teal: {
    bg: "var(--notion-teal-bg)",
    color: "var(--notion-teal-ink)",
    dot: "var(--notion-teal-ink)",
  },
  blue: {
    bg: "var(--notion-blue-bg)",
    color: "var(--notion-blue-ink)",
    dot: "var(--notion-blue-ink)",
  },
  purple: {
    bg: "var(--notion-purple-bg)",
    color: "var(--notion-purple-ink)",
    dot: "var(--notion-purple-ink)",
  },
  pink: {
    bg: "var(--notion-pink-bg)",
    color: "var(--notion-pink-ink)",
    dot: "var(--notion-pink-ink)",
  },
  red: {
    bg: "var(--notion-red-bg)",
    color: "var(--notion-red-ink)",
    dot: "var(--notion-red-ink)",
  },
};

/**
 * Official Notion App Select (3px rounded chip) & Status (pill with dot) tags.
 */
export function NotionTag({
  tone = "gray",
  dot = false,
  children,
}: {
  tone?: NotionTagTone;
  dot?: boolean;
  children: React.ReactNode;
}) {
  const palette = TAG_STYLE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        fontFamily: "var(--notion-font-sans)",
      }}
      className={`inline-flex items-center gap-1.5 whitespace-nowrap px-1.5 py-0.5 text-xs font-medium leading-[1.3] ${
        dot ? "rounded-full px-2" : "rounded-[3px]"
      }`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: palette.dot }}
          className="h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      {children}
    </span>
  );
}

/**
 * Official notion.com Inline Hero Status Pill (e.g. lavender "#EADBFA" or mint "#D0F4D8").
 * Sized at ~0.78em of the 96px hero display to match the measured 72px/500 inline chip scale.
 */
export function NotionInlineStatusPill({
  label,
  tone = "lavender",
  onClick,
}: {
  label: string;
  tone?: "lavender" | "green" | "blue" | "amber";
  onClick?: () => void;
}) {
  const map = {
    lavender: { bg: "var(--notion-lavender-200)", dot: "var(--notion-lavender-500)" },
    green: { bg: "var(--notion-green-200)", dot: "var(--notion-green-500)" },
    blue: { bg: "var(--notion-blue-200)", dot: "var(--notion-blue-600)" },
    amber: { bg: "var(--notion-yellow-200)", dot: "var(--notion-yellow-500)" },
  }[tone];

  const Tag = onClick ? "button" : "span";
  return (
    <Tag
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        backgroundColor: map.bg,
        color: "var(--notion-ink-strong)",
      }}
      className={`inline-flex items-center gap-[0.2em] rounded-full px-[0.38em] py-[0.06em] align-middle text-[0.78em] leading-[1.15] font-medium tracking-[-0.028em] transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)] ${
        onClick ? "cursor-pointer" : ""
      }`}
    >
      <span
        style={{ backgroundColor: map.dot }}
        className="inline-block h-[0.36em] w-[0.36em] shrink-0 rounded-full"
      />
      <span>{label}</span>
    </Tag>
  );
}

export interface NotionButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  /**
   * Official notion.com & Notion App button grammar (zero pill CTAs, semantic hover fills):
   * - `blue`:      Primary CTA (#0075DE -> hover #005BAB, 8px radius)
   * - `soft-blue`: Tinted Secondary CTA (#E6F3FE / #005BAB -> hover lightens to #F2F9FF, 8px)
   * - `surface`:   Card/Band Secondary (#FFFFFF / #097FE8 -> hover #DFDCD9 / #000000, 8px)
   * - `outline`:   Workspace bordered button (1px hairline, 8px)
   * - `ghost`:     Header/Toolbar quiet button (transparent -> 5–6% ink wash, 4px radius)
   */
  variant?: "blue" | "soft-blue" | "surface" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function NotionButton({
  variant = "blue",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: NotionButtonProps) {
  const isDisabled = Boolean(disabled || loading);

  // Matches measured notion.com heights: 36px header primary, 38px content CTA, 30px ghost
  const sizeClass =
    variant === "ghost"
      ? size === "sm"
        ? "h-[30px] px-2.5 text-[14px] gap-1.5"
        : "h-9 px-3 text-[14px] gap-2"
      : size === "sm"
        ? "min-h-[34px] px-3.5 py-1 text-[14px] gap-1.5"
        : "min-h-[38px] px-[15px] py-1.5 text-[14px] gap-2";

  // Official radius discipline: 4px for ghost controls, 8px for all filled/tinted/bordered buttons
  const radiusClass = variant === "ghost" ? "rounded-[4px]" : "rounded-[8px]";

  const variantClass: Record<NonNullable<NotionButtonProps["variant"]>, string> = {
    blue: "notion-btn-primary",
    "soft-blue": "notion-btn-secondary",
    surface: "notion-btn-surface",
    outline: "notion-btn-outline",
    ghost: "notion-btn-ghost",
  };

  const hasHiddenClass = /\bhidden\b/.test(className);

  return (
    <button
      type="button"
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{ fontFamily: "var(--notion-font-sans)" }}
      className={[
        hasHiddenClass
          ? "select-none items-center justify-center font-medium whitespace-nowrap"
          : "inline-flex select-none items-center justify-center font-medium whitespace-nowrap",
        variantClass[variant],
        "cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        radiusClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <Loader2 className="h-3.5 w-3.5 animate-spin" strokeWidth={1.85} aria-hidden="true" />
      ) : null}
      {children}
    </button>
  );
}

export interface NotionInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string | null;
  hint?: string;
}

export function NotionInput({
  label,
  error,
  hint,
  id,
  className = "",
  style,
  ...props
}: NotionInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="block text-xs font-medium text-[var(--notion-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--notion-bg-card)",
          borderColor: error ? "var(--notion-red-ink)" : "var(--notion-border-hairline)",
          color: "var(--notion-ink)",
          fontFamily: "var(--notion-font-sans)",
          ...style,
        }}
        className={[
          "h-9 w-full rounded-[4px] border px-2.5 text-sm transition-colors",
          "placeholder:text-[var(--notion-ink-faint)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)]",
          "disabled:cursor-not-allowed disabled:opacity-50",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--notion-red-ink)" }}
          className="flex items-start gap-1.5 text-xs leading-snug"
        >
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" strokeWidth={1.75} />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--notion-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Calm Notion AI Shimmer Skeleton Placeholder (.notion-shimmer).
 */
export function NotionSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`notion-shimmer rounded-[4px] ${className}`} />;
}

/**
 * Sliding Segmented Pill Control (modeled on notion.com/pricing Pay monthly / Pay yearly toggle).
 * Uses DOM measurement + 200ms Tatami ease-in-out-cubic with zero spring overshoot.
 */
export function NotionSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  shape = "pill",
  size = "sm",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (val: T) => void;
  shape?: "pill" | "rounded";
  size?: "sm" | "md";
}) {
  const containerRef = React.useRef<HTMLDivElement | null>(null);
  const btnRefs = React.useRef<Record<string, HTMLButtonElement | null>>({});
  const [thumb, setThumb] = React.useState<{ left: number; width: number }>({
    left: 0,
    width: 0,
  });

  const labelsKey = options.map((o) => `${o.value}:${o.label}`).join("|");

  const measure = React.useCallback(() => {
    const container = containerRef.current;
    const activeBtn = btnRefs.current[value];
    if (!container || !activeBtn) return;
    const cRect = container.getBoundingClientRect();
    const bRect = activeBtn.getBoundingClientRect();
    setThumb({
      left: bRect.left - cRect.left,
      width: bRect.width,
    });
  }, [value]);

  React.useLayoutEffect(() => {
    measure();
    const ro = typeof ResizeObserver !== "undefined" ? new ResizeObserver(() => measure()) : null;
    if (ro && containerRef.current) ro.observe(containerRef.current);
    window.addEventListener("resize", measure);
    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, [measure, labelsKey]);

  const outerRadius = shape === "pill" ? "rounded-full" : "rounded-[8px]";
  const innerRadius = shape === "pill" ? "rounded-full" : "rounded-[4px]";
  const padClass = size === "sm" ? "px-2.5 py-1 text-xs" : "px-3.5 py-1.5 text-[13px]";

  return (
    <div
      ref={containerRef}
      role="tablist"
      style={{
        backgroundColor: "var(--notion-bg-recessed)",
        borderColor: "var(--notion-border)",
      }}
      className={`relative inline-flex max-w-full items-center border p-0.5 ${outerRadius}`}
    >
      {thumb.width > 0 ? (
        <span
          aria-hidden="true"
          style={{
            width: `${thumb.width}px`,
            transform: `translateX(${thumb.left - 2}px)`,
            backgroundColor: "var(--notion-bg-card)",
            boxShadow: "var(--notion-shadow-100)",
          }}
          className={`notion-segmented-indicator pointer-events-none absolute top-0.5 bottom-0.5 left-0.5 ${innerRadius}`}
        />
      ) : null}

      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            ref={(el) => {
              btnRefs.current[opt.value] = el;
            }}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-muted)",
            }}
            className={`relative z-10 cursor-pointer whitespace-nowrap font-medium transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)] ${padClass} ${innerRadius}`}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Zero-Bounce Utilitarian Workspace Switch (--notion-app-blue #2383e2).
 */
export function NotionSwitch({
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
        backgroundColor: checked ? "var(--notion-app-blue)" : "var(--notion-bg-active)",
      }}
      className="inline-flex h-5 w-9 shrink-0 cursor-pointer items-center rounded-full p-0.5 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--notion-blue-600)]"
    >
      <span
        style={{ boxShadow: "var(--notion-shadow-100)" }}
        className={`notion-switch-thumb block h-4 w-4 rounded-full bg-[var(--notion-white)] ${
          checked ? "translate-x-4" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/**
 * Official Notion App Callout Block:
 * - Tinted tones: borderless flat matte paper fill, 4px radius
 * - "default" tone: white paper with 1px light hairline outline
 */
export function NotionCallout({
  tone = "gray",
  icon,
  title,
  children,
}: {
  tone?: NotionTagTone | "default";
  icon?: React.ReactNode;
  title?: string;
  children: React.ReactNode;
}) {
  const isDefault = tone === "default";
  const palette = isDefault ? null : TAG_STYLE_MAP[tone];
  return (
    <div
      style={{
        backgroundColor: isDefault ? "var(--notion-bg-card)" : palette!.bg,
        borderColor: isDefault ? "var(--notion-border)" : "transparent",
      }}
      className={`flex items-start gap-3 rounded-[4px] px-4 py-3.5 text-[14.5px] leading-relaxed ${
        isDefault ? "border" : ""
      }`}
    >
      <span
        style={{ color: isDefault ? "var(--notion-ink-muted)" : palette!.color }}
        className="mt-0.5 shrink-0"
      >
        {icon ?? <NotionIcon icon={Info} size="sm" />}
      </span>
      <div className="min-w-0 space-y-0.5">
        {title ? (
          <div className="font-semibold text-[var(--notion-ink-strong)]">{title}</div>
        ) : null}
        <div className="text-[var(--notion-ink)]">{children}</div>
      </div>
    </div>
  );
}

/**
 * Smooth 0fr -> 1fr CSS Grid Toggle Block (Zero layout jump, 150ms Tatami Cubic).
 */
export function NotionToggleBlock({
  label,
  defaultOpen = false,
  children,
}: {
  label: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="notion-whisper flex w-full cursor-pointer items-center gap-1.5 rounded-[4px] px-1.5 py-1 text-left text-[15px] font-medium hover:bg-[var(--notion-bg-hover)]"
      >
        <ChevronRight
          size={15}
          strokeWidth={1.85}
          className={`shrink-0 text-[var(--notion-ink-muted)] transition-transform duration-150 ${
            open ? "rotate-90" : ""
          }`}
        />
        <span>{label}</span>
      </button>
      <div className="notion-toggle-panel" data-open={open}>
        <div className="overflow-hidden">
          <div className="pt-1 pl-6 text-[14.5px] leading-relaxed text-[var(--notion-ink-secondary)]">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export function NotionTodoItem({
  checked,
  onToggle,
  label,
}: {
  checked: boolean;
  onToggle: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="notion-whisper flex w-full cursor-pointer items-center gap-2.5 rounded-[4px] px-1.5 py-1 text-left text-[15px] hover:bg-[var(--notion-bg-hover)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--notion-app-blue)" : "transparent",
          borderColor: checked ? "var(--notion-app-blue)" : "var(--notion-ink-faint)",
        }}
        className="flex h-4 w-4 shrink-0 items-center justify-center rounded-[3px] border transition-colors duration-150"
      >
        {checked ? <Check size={11} strokeWidth={2.8} className="text-white" /> : null}
      </span>
      <span
        style={{
          color: checked ? "var(--notion-ink-muted)" : "var(--notion-ink)",
        }}
        className={`transition-opacity duration-150 ${checked ? "line-through opacity-75" : ""}`}
      >
        {label}
      </span>
    </button>
  );
}

type DemoLocale = "zh" | "en";
type DocFontStyle = "sans" | "serif" | "mono";

export function NotionPrimitivesDemo({ locale = "en" }: { locale?: DemoLocale } = {}) {
  const isZh = locale === "zh";

  // 3-font page switcher
  const [fontStyle, setFontStyle] = React.useState<DocFontStyle>("sans");

  // Controls state
  const [billing, setBilling] = React.useState<"monthly" | "yearly">("yearly");
  const [publicLink, setPublicLink] = React.useState(true);
  const [autoSave, setAutoSave] = React.useState(true);
  const [todos, setTodos] = React.useState<{ id: "t1" | "t2" | "t3"; done: boolean }[]>([
    { id: "t1", done: true },
    { id: "t2", done: true },
    { id: "t3", done: false },
  ]);

  // 10-hue interactive callout tone
  const [calloutTone, setCalloutTone] = React.useState<NotionTagTone | "default">("yellow");

  // Iconography spec state
  const [strokeCompare, setStrokeCompare] = React.useState<"tatami" | "default">("tatami");
  const [selectedIconId, setSelectedIconId] = React.useState<string>("database");

  // Motion Lab state
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceActive, setRaceActive] = React.useState(true);
  const [raceRunId, setRaceRunId] = React.useState(0);
  const [popoverOpen, setPopoverOpen] = React.useState(true);
  const [popoverKey, setPopoverKey] = React.useState(0);
  const [shimmerPhase, setShimmerPhase] = React.useState<"ready" | "loading">("ready");

  const shimmerTimerRef = React.useRef<number | null>(null);

  React.useEffect(() => {
    return () => {
      if (shimmerTimerRef.current) window.clearTimeout(shimmerTimerRef.current);
    };
  }, []);

  const replayRacetrack = React.useCallback(() => {
    setRaceActive(false);
    setRaceRunId((n) => n + 1);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setRaceActive(true);
      });
    });
  }, []);

  const triggerShimmer = React.useCallback(() => {
    if (shimmerTimerRef.current) window.clearTimeout(shimmerTimerRef.current);
    setShimmerPhase("loading");
    shimmerTimerRef.current = window.setTimeout(
      () => setShimmerPhase("ready"),
      slowMo ? 2100 : 1050
    );
  }, [slowMo]);

  const activeFontFamily =
    fontStyle === "serif"
      ? "var(--notion-font-serif)"
      : fontStyle === "mono"
        ? "var(--notion-font-mono)"
        : "var(--notion-font-sans)";

  const tones: { id: NotionTagTone; zh: string; en: string }[] = [
    { id: "gray", zh: "纸灰 Gray", en: "Gray" },
    { id: "brown", zh: "陶褐 Brown", en: "Brown" },
    { id: "orange", zh: "暖橙 Orange", en: "Orange" },
    { id: "yellow", zh: "米黄 Yellow", en: "Yellow" },
    { id: "green", zh: "苔绿 Green", en: "Green" },
    { id: "teal", zh: "青石 Teal", en: "Teal" },
    { id: "blue", zh: "石板蓝 Blue", en: "Blue" },
    { id: "purple", zh: "淡紫 Purple", en: "Purple" },
    { id: "pink", zh: "浅玫 Pink", en: "Pink" },
    { id: "red", zh: "砖红 Red", en: "Red" },
  ];

  const workspaceIcons = [
    {
      id: "page",
      label: isZh ? "文档页" : "Page",
      role: "xs/sm · Tree & Breadcrumb",
      icon: FileText,
    },
    {
      id: "database",
      label: isZh ? "数据库" : "Database",
      role: "sm · Inline Collection",
      icon: Database,
    },
    {
      id: "table",
      label: isZh ? "表格视图" : "Table View",
      role: "xs · View Switcher",
      icon: Table2,
    },
    {
      id: "board",
      label: isZh ? "看板视图" : "Board View",
      role: "xs · Kanban Columns",
      icon: Columns3,
    },
    {
      id: "todo",
      label: isZh ? "待办区块" : "To-do Block",
      role: "sm · Slash Menu",
      icon: ListChecks,
    },
    {
      id: "slash",
      label: isZh ? "斜杠命令" : "Slash Trigger",
      role: "sm · Block Inserter",
      icon: Slash,
    },
    {
      id: "search",
      label: isZh ? "快速搜索" : "Quick Find ⌘K",
      role: "xs · Sidebar Action",
      icon: Search,
    },
    {
      id: "inbox",
      label: isZh ? "收件箱" : "Updates Inbox",
      role: "xs · Sidebar Nav",
      icon: Inbox,
    },
    {
      id: "calendar",
      label: isZh ? "日期属性" : "Date Property",
      role: "xs · Page Meta",
      icon: Calendar,
    },
    { id: "ai", label: isZh ? "行内改写" : "Inline AI", role: "sm · AI Command Bar", icon: Wand2 },
    {
      id: "share",
      label: isZh ? "页面共享" : "Share Popover",
      role: "xs · Top Toolbar",
      icon: Share2,
    },
    {
      id: "lock",
      label: isZh ? "页面锁定" : "Page Lock",
      role: "xs · Permission Guard",
      icon: Lock,
    },
  ];

  const stickers: {
    kind: NotionStickerKind;
    zh: string;
    en: string;
    descZh: string;
    descEn: string;
  }[] = [
    {
      kind: "page-stack",
      zh: "叠纸文档",
      en: "Page Stack",
      descZh: "模板库 / 知识库入口",
      descEn: "Wiki & docs starter",
    },
    {
      kind: "database-grid",
      zh: "行内数据库",
      en: "Database Grid",
      descZh: "表格与状态属性",
      descEn: "Table & status chips",
    },
    {
      kind: "slash-command",
      zh: "斜杠指令卡",
      en: "Slash Menu",
      descZh: "键盘优先块插入",
      descEn: "Keyboard block insert",
    },
    {
      kind: "kanban-board",
      zh: "三列看板",
      en: "Kanban Lanes",
      descZh: "迭代与状态流转",
      descEn: "Sprint & status flow",
    },
    {
      kind: "toggle-tree",
      zh: "折叠大纲树",
      en: "Toggle Tree",
      descZh: "层级展开与收起",
      descEn: "Nested disclosure tree",
    },
    {
      kind: "calendar-pin",
      zh: "日程时间块",
      en: "Calendar Pin",
      descZh: "路线图与截止日",
      descEn: "Milestones & timelines",
    },
  ];

  const motionTracks = [
    {
      id: "whisper",
      name: isZh ? "低语悬停洗色 (Whisper)" : "Whisper Hover Wash",
      token: "--notion-dur-whisper · linear",
      durationMs: 75,
      easing: "cubic-bezier(0, 0, 1, 1)",
      accent: "var(--notion-ink-strong)",
      note: isZh ? "侧栏页树 / 表格行 6% 暖墨填充" : "Sidebar tree & table rows (6% ink)",
    },
    {
      id: "popover",
      name: isZh ? "浮层与 / 菜单弹出" : "Popover & Slash Pop-In",
      token: "150ms · cubic-bezier(0.16, 1, 0.3, 1)",
      durationMs: 150,
      easing: "cubic-bezier(0.16, 1, 0.3, 1)",
      accent: "var(--notion-blue-600)",
      note: isZh ? "Expo Out 零过冲，scale 0.98→1" : "Expo Out zero overshoot, scale 0.98→1",
    },
    {
      id: "cubic",
      name: isZh ? "滑块与按钮切色" : "Segmented Pill & CTA Fill",
      token: "200ms · cubic-bezier(0.645, 0.045, 0.355, 1)",
      durationMs: 200,
      easing: "cubic-bezier(0.645, 0.045, 0.355, 1)",
      accent: "var(--notion-teal-ink)",
      note: isZh
        ? "月付/年付滑块、语义按钮切色与导航底线"
        : "Billing pill slide, semantic CTA hover & nav rule",
    },
    {
      id: "quart",
      name: isZh ? "抽屉与设置面板展开" : "Drawer & Panel Stage",
      token: "250ms · cubic-bezier(0.76, 0, 0.24, 1)",
      durationMs: 250,
      easing: "cubic-bezier(0.76, 0, 0.24, 1)",
      accent: "var(--notion-purple-ink)",
      note: isZh ? "侧边栏抽屉与弹窗过渡" : "Mobile sidebar drawer & modal reveal",
    },
  ];

  const activeIconMeta = workspaceIcons.find((i) => i.id === selectedIconId) ?? workspaceIcons[1];
  const speedMultiplier = slowMo ? 3 : 1;

  return (
    <div
      style={{
        backgroundColor: "var(--notion-bg)",
        color: "var(--notion-ink)",
        fontFamily: "var(--notion-font-sans)",
      }}
      className="min-h-full p-5 sm:p-10"
    >
      <div className="mx-auto max-w-4xl space-y-12">
        {/* ====================================================================
         * 1. Official Type Scale & 3-Font Document Switcher + Lyon Text Voice
         * ==================================================================== */}
        <section
          style={{ borderColor: "var(--notion-border)" }}
          className="space-y-5 border-b pb-9"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="text-xs font-medium text-[var(--notion-ink-muted)]">
              {isZh
                ? "01 · 官网紧致排印与文档三字体切换"
                : "01 · Official Display Scale & 3-Font Document Switcher"}
            </span>
            <NotionSegmentedControl
              value={fontStyle}
              onChange={setFontStyle}
              shape="rounded"
              options={[
                { value: "sans", label: isZh ? "默认 Sans" : "Default" },
                { value: "serif", label: isZh ? "衬线 Serif" : "Serif" },
                { value: "mono", label: isZh ? "等宽 Mono" : "Mono" },
              ]}
            />
          </div>

          <div style={{ fontFamily: activeFontFamily }} className="space-y-4">
            <h2 className="max-w-[20ch] text-3xl font-semibold leading-[1.06] tracking-[-0.04em] text-[var(--notion-ink-strong)] sm:text-5xl">
              {isZh ? (
                <>
                  团队与智能体一起 <NotionInlineStatusPill label="高效交付" tone="lavender" />{" "}
                  的安静结构。
                </>
              ) : (
                <>
                  Where teams and agents <NotionInlineStatusPill label="Ship" tone="lavender" />{" "}
                  together.
                </>
              )}
            </h2>
            <p className="max-w-[60ch] text-[16px] leading-[1.55] text-[var(--notion-ink-secondary)]">
              {isZh ? (
                <>
                  Notion 官网使用纯黑墨色（<code className="notion-inline-code">#000000</code>）与
                  1.04–1.05 紧致行高标题；进入文档工作区后，正文回落到温润炭黑（
                  <code className="notion-inline-code">#37352f</code>）与{" "}
                  <code className="notion-inline-code">4px</code>{" "}
                  克制圆角。衬线模式使用接近 Lyon Text 的 Source Serif 4，同时让中文保持现代无衬线。
                </>
              ) : (
                <>
                  Notion&apos;s marketing site pairs pure{" "}
                  <code className="notion-inline-code">#000000</code> 1.05-leading display headings
                  with <code className="notion-inline-code">Lyon Text</code> editorial quotes, while
                  the workspace settles into warm{" "}
                  <code className="notion-inline-code">#37352f</code> ink and{" "}
                  <code className="notion-inline-code">4px</code> quiet controls.
                </>
              )}
            </p>

            {/* Official Lyon Text / Source Serif 4 editorial quote sample */}
            <blockquote
              style={{
                fontFamily: "var(--notion-font-serif)",
                borderColor: "var(--notion-border-strong)",
              }}
              className="border-l-2 pl-4 text-[18px] leading-[1.55] text-[var(--notion-ink-strong)]"
            >
              {isZh
                ? "「文档、知识库与项目进度共享同一套安静的秩序，团队不再把时间耗在找上下文上。」"
                : "“Our specs, roadmaps, and meeting notes finally live in one calm system instead of five disconnected tools.”"}
            </blockquote>
          </div>
        </section>

        {/* ====================================================================
         * 2. Official 4-Variant Buttons (Zero Pill CTAs) & Interactive Blocks
         * ==================================================================== */}
        <section className="grid gap-6 md:grid-cols-2">
          <div
            style={{
              backgroundColor: "var(--notion-bg-recessed)",
              borderColor: "var(--notion-border)",
            }}
            className="min-w-0 space-y-4 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                {isZh ? "02 · 官方按钮语义切色（非药丸）" : "02 · Official Semantic Buttons"}
              </div>
              <span
                style={{ fontFamily: "var(--notion-font-mono)" }}
                className="text-[11px] text-[var(--notion-ink-muted)]"
              >
                8px CTA · 4px ghost
              </span>
            </div>

            {/* Primary & Secondary CTAs (measured notion.com) */}
            <div className="flex flex-wrap items-center gap-2">
              <NotionButton variant="blue">
                {isZh ? "免费获取 Workspace" : "Get Notion free"}
              </NotionButton>
              <NotionButton variant="soft-blue">
                {isZh ? "预约演示" : "Request a demo"}
              </NotionButton>
            </div>

            {/* Surface, Outline & 4px Ghost controls */}
            <div className="flex flex-wrap items-center gap-2">
              <NotionButton variant="surface" size="sm">
                {isZh ? "了解更多" : "Learn more"}
              </NotionButton>
              <NotionButton variant="outline" size="sm">
                <NotionIcon icon={Plus} size="xs" />
                {isZh ? "新建页面" : "New page"}
              </NotionButton>
              <NotionButton variant="ghost" size="sm">
                {isZh ? "共享" : "Share"}
              </NotionButton>
            </div>

            {/* Sliding segmented billing toggle + switches */}
            <div
              style={{ borderColor: "var(--notion-border)" }}
              className="flex flex-wrap items-center justify-between gap-3 border-t pt-3.5"
            >
              <NotionSegmentedControl
                value={billing}
                onChange={setBilling}
                shape="pill"
                options={[
                  { value: "monthly", label: isZh ? "按月付费" : "Pay monthly" },
                  { value: "yearly", label: isZh ? "按年付费" : "Pay yearly" },
                ]}
              />
              <div className="flex items-center gap-3 text-xs text-[var(--notion-ink-secondary)]">
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <NotionSwitch
                    checked={publicLink}
                    onChange={setPublicLink}
                    ariaLabel="Public link"
                  />
                  <span>{isZh ? "公开" : "Web"}</span>
                </label>
                <label className="inline-flex cursor-pointer items-center gap-1.5">
                  <NotionSwitch checked={autoSave} onChange={setAutoSave} ariaLabel="Auto sync" />
                  <span>{isZh ? "同步" : "Sync"}</span>
                </label>
              </div>
            </div>
          </div>

          {/* Interactive Blocks (0fr -> 1fr toggle + todos) */}
          <div
            style={{
              backgroundColor: "var(--notion-bg-card)",
              borderColor: "var(--notion-border-hairline)",
            }}
            className="min-w-0 space-y-3 rounded-[12px] border p-5"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                {isZh ? "可交互块原语（0fr → 1fr）" : "Interactive Blocks (0fr → 1fr)"}
              </div>
              <span
                style={{ fontFamily: "var(--notion-font-mono)" }}
                className="text-[11px] text-[var(--notion-ink-muted)]"
              >
                75ms whisper
              </span>
            </div>

            <div className="space-y-0.5">
              {todos.map((item) => {
                const labels = isZh
                  ? {
                      t1: "主蓝按钮 #0075DE 悬停切至 #005BAB，零缩放",
                      t2: "冰蓝次按钮 #E6F3FE 悬停提亮至 #F2F9FF",
                      t3: "彩色 Callout 无边框、4px 圆角，仅默认白底描细边",
                    }
                  : {
                      t1: "Primary #0075DE shifts to #005BAB on hover (zero scale)",
                      t2: "Tinted #E6F3FE lightens to #F2F9FF on hover",
                      t3: "Tinted Callouts are borderless 4px; default white uses 1px hairline",
                    };
                return (
                  <NotionTodoItem
                    key={item.id}
                    checked={item.done}
                    label={labels[item.id]}
                    onToggle={() =>
                      setTodos((prev) =>
                        prev.map((t) => (t.id === item.id ? { ...t, done: !t.done } : t))
                      )
                    }
                  />
                );
              })}
            </div>

            <div style={{ borderColor: "var(--notion-border)" }} className="border-t pt-2">
              <NotionToggleBlock
                label={isZh ? "为什么 Notion App 的圆角只有 4px？" : "Why Notion App uses 4px radii"}
                defaultOpen
              >
                {isZh ? (
                  <>
                    工作区高频出现嵌套页树、数据库单元格与行内标签，{" "}
                    <code className="notion-inline-code">3px–4px</code>{" "}
                    微圆角让高密度信息保持纸面利落，只在官网 CTA（8px）与卡片（12px）上放宽几何。
                  </>
                ) : (
                  <>
                    Dense page trees, database cells, and select chips stay crisp at{" "}
                    <code className="notion-inline-code">3px–4px</code>, reserving 8px for filled
                    CTAs and 12px for marketing cards.
                  </>
                )}
              </NotionToggleBlock>
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 3. Official 10-Hue Paper Callout & Select/Status Tag Spectrum
         * ==================================================================== */}
        <section className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="text-xs font-medium text-[var(--notion-ink-muted)]">
              {isZh
                ? "03 · 官方 10 色低饱和纸感色盘（点击标签实时切换无边框 Callout）"
                : "03 · Official 10-Hue Low-Saturation Paper Palette (Click Any Chip)"}
            </span>
            <span className="text-xs text-[var(--notion-ink-muted)]">
              {isZh ? "浅色纸面实色 · 暗色哑光深底" : "Matte Paper Light · Solid Deep Dark"}
            </span>
          </div>

          <NotionCallout
            tone={calloutTone}
            icon={<NotionIcon icon={Info} size="sm" />}
            title={
              calloutTone === "default"
                ? isZh
                  ? "Default · 白纸 + 1px 细边"
                  : "Default · White Paper + 1px Hairline"
                : isZh
                  ? `官方纸感色板 · 当前：${tones.find((t) => t.id === calloutTone)?.zh}`
                  : `Official Paper Palette · Active: ${tones.find((t) => t.id === calloutTone)?.en}`
            }
          >
            {isZh
              ? "Notion App 的 10 色体系刻意压低饱和度（如绿 #EEF3ED/#548164、蓝 #E9F3F7/#487CA5、黄 #FAF3DD/#C29343），暗色模式采用不刺眼的哑光实心深底（如 #242B26、#1F282D），彩色 Callout 自身不加边框。"
              : "Notion App keeps all 10 semantic hues low-saturation (e.g. Green #EEF3ED/#548164, Blue #E9F3F7/#487CA5, Yellow #FAF3DD/#C29343) and uses matte solid dark fills (#242B26, #1F282D) in dark mode, with borderless tinted callouts."}
          </NotionCallout>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setCalloutTone("default")}
              style={{
                backgroundColor: "var(--notion-bg-card)",
                borderColor:
                  calloutTone === "default"
                    ? "var(--notion-blue-600)"
                    : "var(--notion-border-hairline)",
                color: "var(--notion-ink)",
              }}
              className="cursor-pointer rounded-[3px] border px-2 py-0.5 text-xs font-medium"
            >
              {isZh ? "默认白底" : "Default"}
            </button>
            {tones.map((t) => {
              const selected = calloutTone === t.id;
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setCalloutTone(t.id)}
                  style={{
                    outline: selected ? "1.5px solid var(--notion-blue-600)" : "none",
                    outlineOffset: "2px",
                  }}
                  className="cursor-pointer rounded-[3px]"
                >
                  <NotionTag
                    tone={t.id}
                    dot={t.id === "green" || t.id === "blue" || t.id === "orange"}
                  >
                    {isZh ? t.zh : t.en}
                  </NotionTag>
                </button>
              );
            })}
          </div>
        </section>

        {/* ====================================================================
         * 4. Iconography Spec (1.75px Compact Grid) & Clean-Room Ink Stickers
         * ==================================================================== */}
        <section
          style={{ borderColor: "var(--notion-border)" }}
          className="space-y-6 border-t pt-9"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-[var(--notion-ink-muted)]">
                {isZh
                  ? "04 · 图标体系（1.75px 紧凑网格）与手绘钢笔贴纸"
                  : "04 · Iconography Spec (1.75px Grid) & Workspace Ink Stickers"}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--notion-ink-strong)]">
                {isZh
                  ? "清晰但不喧宾夺主的 20px 工具图标规范"
                  : "Crisp 20px-Grid Utilitarian Outlines"}
              </h3>
            </div>

            <NotionSegmentedControl
              value={strokeCompare}
              onChange={setStrokeCompare}
              shape="rounded"
              options={[
                { value: "tatami", label: "Tatami 1.75px" },
                { value: "default", label: isZh ? "默认 2.0px" : "Default 2.0px" },
              ]}
            />
          </div>

          <div className="grid gap-5 lg:grid-cols-[240px_1fr]">
            <div
              style={{
                backgroundColor: "var(--notion-bg-recessed)",
                borderColor: "var(--notion-border)",
              }}
              className="space-y-3 rounded-[12px] border p-4"
            >
              <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                {isZh ? "光学字号标尺" : "Optical Size Ladder"}
              </div>
              <div className="space-y-2">
                {(
                  [
                    {
                      key: "xs",
                      px: "14px",
                      sw: 1.85,
                      desc: isZh ? "侧栏树 / 属性" : "Tree / Props",
                    },
                    {
                      key: "sm",
                      px: "16px",
                      sw: 1.75,
                      desc: isZh ? "工具栏 / 斜杠" : "Toolbar / Slash",
                    },
                    { key: "md", px: "18px", sw: 1.75, desc: isZh ? "卡片标题" : "Card Header" },
                    { key: "lg", px: "20px", sw: 1.65, desc: isZh ? "页面空态" : "Page Header" },
                  ] as const
                ).map((step) => {
                  const appliedStroke = strokeCompare === "tatami" ? step.sw : 2.0;
                  return (
                    <div
                      key={step.key}
                      style={{
                        backgroundColor: "var(--notion-bg-card)",
                        borderColor: "var(--notion-border)",
                      }}
                      className="flex items-center justify-between rounded-[8px] border px-3 py-2"
                    >
                      <div className="flex items-center gap-2.5">
                        <span className="flex h-6 w-6 items-center justify-center rounded-[4px] bg-[var(--notion-bg-recessed)] text-[var(--notion-ink-strong)]">
                          <NotionIcon
                            icon={activeIconMeta.icon}
                            size={step.key}
                            strokeWidth={appliedStroke}
                          />
                        </span>
                        <div>
                          <div className="text-xs font-medium text-[var(--notion-ink-strong)]">
                            {step.key.toUpperCase()} · {step.px}
                          </div>
                          <div className="text-[11px] text-[var(--notion-ink-muted)]">
                            {step.desc}
                          </div>
                        </div>
                      </div>
                      <span
                        style={{ fontFamily: "var(--notion-font-mono)" }}
                        className="text-[11px] text-[var(--notion-ink-secondary)]"
                      >
                        {appliedStroke}px
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--notion-bg-card)",
                borderColor: "var(--notion-border-hairline)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[12px] border p-4"
            >
              <div className="grid grid-cols-3 gap-2 sm:grid-cols-4">
                {workspaceIcons.map((item) => {
                  const active = item.id === selectedIconId;
                  const sw = strokeCompare === "tatami" ? 1.75 : 2.0;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setSelectedIconId(item.id)}
                      style={{
                        backgroundColor: active ? "var(--notion-bg-active)" : "transparent",
                        borderColor: active
                          ? "var(--notion-border-strong)"
                          : "var(--notion-border)",
                        color: active ? "var(--notion-ink-strong)" : "var(--notion-ink-muted)",
                      }}
                      className="notion-whisper flex cursor-pointer flex-col items-center gap-1.5 rounded-[4px] border px-2 py-2.5 text-center hover:bg-[var(--notion-bg-hover)] hover:text-[var(--notion-ink-strong)]"
                    >
                      <NotionIcon icon={item.icon} size="md" strokeWidth={sw} />
                      <span className="truncate text-[11px] font-medium">{item.label}</span>
                    </button>
                  );
                })}
              </div>

              <div
                style={{
                  backgroundColor: "var(--notion-bg-recessed)",
                  borderColor: "var(--notion-border)",
                }}
                className="flex flex-wrap items-center justify-between gap-2 rounded-[8px] border px-3 py-2 text-xs"
              >
                <div className="flex items-center gap-2 text-[var(--notion-ink-strong)]">
                  <NotionIcon
                    icon={activeIconMeta.icon}
                    size="sm"
                    strokeWidth={strokeCompare === "tatami" ? 1.75 : 2.0}
                  />
                  <span className="font-medium">{activeIconMeta.label}</span>
                  <span className="text-[var(--notion-ink-muted)]">· {activeIconMeta.role}</span>
                </div>
                <span
                  style={{ fontFamily: "var(--notion-font-mono)" }}
                  className="text-[11px] text-[var(--notion-blue-ink)]"
                >
                  strokeWidth={strokeCompare === "tatami" ? "1.75" : "2.0"} · hover 75ms
                </span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
              {isZh
                ? "洁净室钢笔贴纸（1.9px 炭黑描边 + 扁平粉彩，零 Notion 版权角色）"
                : "Clean-Room Ink Stickers (1.9px Charcoal Ink + Flat Pastel)"}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {stickers.map((s) => (
                <div
                  key={s.kind}
                  style={{
                    backgroundColor: "var(--notion-bg-recessed)",
                    borderColor: "var(--notion-border)",
                  }}
                  className="flex flex-col items-center gap-2 rounded-[12px] border p-3.5 text-center"
                >
                  <NotionEditorialSticker
                    kind={s.kind}
                    className="h-12 w-12 text-[var(--notion-ink-strong)]"
                  />
                  <div className="space-y-0.5">
                    <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                      {isZh ? s.zh : s.en}
                    </div>
                    <div className="text-[10.5px] leading-tight text-[var(--notion-ink-muted)]">
                      {isZh ? s.descZh : s.descEn}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ====================================================================
         * 5. Zero-Bounce Motion Lab
         * ==================================================================== */}
        <section
          style={{ borderColor: "var(--notion-border)" }}
          className="space-y-6 border-t pt-9"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div className="space-y-1">
              <span className="text-xs font-medium text-[var(--notion-ink-muted)]">
                {isZh ? "05 · 零回弹工具动效实验室" : "05 · Zero-Bounce Utilitarian Motion Lab"}
              </span>
              <h3 className="text-xl font-semibold tracking-tight text-[var(--notion-ink-strong)]">
                {isZh
                  ? "毫秒级工具效率：不晃、不弹、不抢戏"
                  : "Utilitarian Speed: Zero Overshoot, Zero Scroll Gimmicks"}
              </h3>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <NotionSegmentedControl
                value={slowMo ? "3x" : "1x"}
                onChange={(v) => setSlowMo(v === "3x")}
                shape="rounded"
                options={[
                  { value: "1x", label: isZh ? "1× 实速" : "1× Real" },
                  { value: "3x", label: isZh ? "3× 慢放" : "3× Slow-Mo" },
                ]}
              />
              <NotionButton variant="outline" size="sm" onClick={replayRacetrack}>
                <NotionIcon icon={Play} size="xs" />
                {isZh ? "重播赛道" : "Replay"}
              </NotionButton>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--notion-bg-card)",
              borderColor: "var(--notion-border-hairline)",
            }}
            className="space-y-4 rounded-[12px] border p-5"
          >
            {motionTracks.map((track) => {
              const effMs = track.durationMs * speedMultiplier;
              return (
                <div key={`${track.id}-${raceRunId}`} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-[var(--notion-ink-strong)]">
                        {track.name}
                      </span>
                      <span className="hidden text-[var(--notion-ink-muted)] sm:inline">
                        · {track.note}
                      </span>
                    </div>
                    <span
                      style={{ fontFamily: "var(--notion-font-mono)" }}
                      className="text-[11px] text-[var(--notion-ink-muted)]"
                    >
                      {effMs}ms · {track.token.split("·")[1]?.trim() ?? track.token}
                    </span>
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--notion-bg-recessed)",
                      borderColor: "var(--notion-border)",
                    }}
                    className="h-8 rounded-[8px] border px-1.5 py-1.5"
                  >
                    <div
                      style={{ containerType: "inline-size" }}
                      className="relative flex h-full w-full items-center"
                    >
                      <span
                        aria-hidden="true"
                        style={{
                          left: "88%",
                          backgroundColor: "var(--notion-border-strong)",
                        }}
                        className="pointer-events-none absolute top-0 bottom-0 w-px -translate-x-px"
                      />
                      <span
                        style={{
                          backgroundColor: track.accent,
                          transform: raceActive
                            ? "translateX(calc(88cqi - 16px))"
                            : "translateX(0px)",
                          transition: raceActive ? `transform ${effMs}ms ${track.easing}` : "none",
                        }}
                        className="block h-4 w-4 rounded-full"
                      />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--notion-bg-recessed)",
                borderColor: "var(--notion-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[12px] border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                    {isZh ? "斜杠菜单 Pop-in（150ms Expo Out）" : "Slash Popover Pop-In (150ms)"}
                  </div>
                  <div className="text-[11px] text-[var(--notion-ink-muted)]">
                    {isZh ? "仅浮层带 --notion-shadow-popover" : "Only floating menus cast shadows"}
                  </div>
                </div>
                <NotionButton
                  variant="outline"
                  size="sm"
                  onClick={() => {
                    setPopoverOpen(true);
                    setPopoverKey((k) => k + 1);
                  }}
                >
                  <NotionIcon icon={RotateCcw} size="xs" />
                  {isZh ? "触发弹出" : "Trigger"}
                </NotionButton>
              </div>

              <div className="min-h-[144px]">
                {popoverOpen ? (
                  <div
                    key={popoverKey}
                    style={{
                      backgroundColor: "var(--notion-bg-popover)",
                      boxShadow: "var(--notion-shadow-popover)",
                      animationDuration: `${150 * speedMultiplier}ms`,
                    }}
                    className="notion-popover-enter w-full max-w-[270px] rounded-[8px] p-1.5 text-xs"
                  >
                    <div className="px-2 py-1 text-[10.5px] font-medium text-[var(--notion-ink-muted)]">
                      {isZh ? "基础区块 · / 命令" : "Basic Blocks · / Menu"}
                    </div>
                    {[
                      { icon: Heading2, label: isZh ? "标题 2" : "Heading 2", hint: "##" },
                      { icon: ListChecks, label: isZh ? "待办清单" : "To-do list", hint: "[]" },
                      {
                        icon: MessageSquarePlus,
                        label: isZh ? "标注 Callout" : "Callout",
                        hint: "/ca",
                      },
                    ].map((row) => (
                      <button
                        key={row.hint}
                        type="button"
                        onClick={() => setPopoverKey((k) => k + 1)}
                        className="notion-whisper flex w-full cursor-pointer items-center justify-between rounded-[4px] px-2 py-1.5 hover:bg-[var(--notion-bg-hover)]"
                      >
                        <span className="inline-flex items-center gap-2 text-[var(--notion-ink-strong)]">
                          <NotionIcon
                            icon={row.icon}
                            size="xs"
                            className="text-[var(--notion-ink-muted)]"
                          />
                          <span>{row.label}</span>
                        </span>
                        <kbd
                          style={{ fontFamily: "var(--notion-font-mono)" }}
                          className="text-[10px] text-[var(--notion-ink-faint)]"
                        >
                          {row.hint}
                        </kbd>
                      </button>
                    ))}
                  </div>
                ) : null}
              </div>
            </div>

            <div
              style={{
                backgroundColor: "var(--notion-bg-recessed)",
                borderColor: "var(--notion-border)",
              }}
              className="flex min-w-0 flex-col justify-between gap-4 rounded-[12px] border p-5"
            >
              <div className="flex items-center justify-between gap-2">
                <div>
                  <div className="text-xs font-semibold text-[var(--notion-ink-strong)]">
                    {isZh ? "Notion AI Shimmer 扫光与落位" : "Notion AI Shimmer & Block Settle"}
                  </div>
                  <div className="text-[11px] text-[var(--notion-ink-muted)]">
                    {isZh ? "1400ms linear 轻量骨架扫光" : "1400ms linear subtle skeleton sweep"}
                  </div>
                </div>
                <NotionButton variant="soft-blue" size="sm" onClick={triggerShimmer}>
                  <NotionIcon icon={Sparkles} size="xs" />
                  {isZh ? "模拟起草" : "Simulate"}
                </NotionButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--notion-bg-card)",
                  borderColor: "var(--notion-border-hairline)",
                }}
                className="min-h-[144px] space-y-2.5 rounded-[8px] border p-3.5"
              >
                <div className="flex items-center gap-2 text-xs font-medium text-[var(--notion-purple-ink)]">
                  <NotionIcon icon={Wand2} size="xs" />
                  <span>
                    {shimmerPhase === "loading"
                      ? isZh
                        ? "正在汇总本页 4 项关键决策…"
                        : "Drafting structured summary…"
                      : isZh
                        ? "已生成结构化会议摘要"
                        : "Structured summary ready"}
                  </span>
                </div>

                {shimmerPhase === "loading" ? (
                  <div className="space-y-2 pt-1">
                    <div
                      style={{ animationDuration: `${1400 * (slowMo ? 1.5 : 1)}ms` }}
                      className="notion-shimmer h-3.5 w-[92%] rounded-[4px]"
                    />
                    <div
                      style={{ animationDuration: `${1400 * (slowMo ? 1.5 : 1)}ms` }}
                      className="notion-shimmer h-3.5 w-[78%] rounded-[4px]"
                    />
                    <div
                      style={{ animationDuration: `${1400 * (slowMo ? 1.5 : 1)}ms` }}
                      className="notion-shimmer h-3.5 w-[64%] rounded-[4px]"
                    />
                  </div>
                ) : (
                  <div className="notion-row-enter space-y-1.5 text-xs leading-relaxed text-[var(--notion-ink-secondary)]">
                    <p>
                      {isZh
                        ? "• 官网主 CTA 固定 #0075DE（8px）配 #005BAB 悬停，绝不用药丸按钮。"
                        : "• Primary CTAs stay #0075DE (8px) -> #005BAB hover; never pill-shaped."}
                    </p>
                    <p>
                      {isZh
                        ? "• 工作区统一 4px 微圆角、75ms 线性低语悬停与低饱和 10 色纸感色板。"
                        : "• Workspace uses 4px quiet radii, 75ms linear hover, and matte 10-hue paper fills."}
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default NotionPrimitivesDemo;
