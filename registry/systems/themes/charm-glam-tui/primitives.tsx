import {
  AlertCircle,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  Layers,
  Play,
  RotateCcw,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type ChmLocale = "zh" | "en";
export type ChmBorderStyle = "rounded" | "thick" | "double" | "normal";
export type ChmPadding = "compact" | "cozy" | "roomy";
export type ChmTone = "pink" | "orchid" | "rose" | "violet" | "mint" | "peach" | "coral";
export type ChmSpinnerVariant = "braille" | "dot" | "pulse";

/**
 * Clean-room rounded Lip Gloss monogram (╭V╮) for VelvetCLI Studio.
 */
export function ChmBadgeMark({ className = "" }: { className?: string }) {
  return (
    <span
      style={{
        backgroundColor: "var(--chm-violet)",
        color: "var(--chm-on-violet)",
      }}
      className={`inline-flex items-center rounded-[4px] px-1.5 py-0.5 text-xs font-bold leading-none ${className}`}
      aria-hidden="true"
    >
      ╭V╮
    </span>
  );
}

export type ChmIconSize = "xs" | "sm" | "md" | "lg";

const CHM_ICON_SPEC: Record<ChmIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.6 },
};

export function ChmIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ChmIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CHM_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Tactile Bubbletea Keycap Primitive (<kbd>).
 */
export function ChmKeycap({
  children,
  tone = "pink",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "pink" | "violet" | "mint" | "neutral";
  className?: string;
}) {
  const colorVar =
    tone === "violet"
      ? "var(--chm-violet-text)"
      : tone === "mint"
        ? "var(--chm-mint-text)"
        : tone === "neutral"
          ? "var(--chm-ink-secondary)"
          : "var(--chm-pink-text)";

  return (
    <kbd
      style={{ color: colorVar }}
      className={`chm-keycap inline-flex items-center px-1.5 py-0.5 text-[10.5px] font-bold leading-none ${className}`}
    >
      {children}
    </kbd>
  );
}

const SPINNER_SEQUENCES: Record<ChmSpinnerVariant, readonly string[]> = {
  braille: ["⠋", "⠙", "⠹", "⠸", "⠼", "⠴", "⠦", "⠧", "⠇", "⠏"],
  dot: ["⣾", "⣽", "⣻", "⢿", "⡿", "⣟", "⣯", "⣷"],
  pulse: ["█", "▓", "▒", "░", "▒", "▓"],
};

const SPINNER_INTERVALS: Record<ChmSpinnerVariant, number> = {
  braille: 90,
  dot: 110,
  pulse: 150,
};

/**
 * Bubbletea Multi-Variant Spinner (Braille / Dot / Pulse; honors prefers-reduced-motion).
 */
export function ChmSpinner({
  active = true,
  variant = "braille",
  label,
  className = "",
}: {
  active?: boolean;
  variant?: ChmSpinnerVariant;
  label?: string;
  className?: string;
}) {
  const frames = SPINNER_SEQUENCES[variant];
  const [frame, setFrame] = React.useState(0);

  React.useEffect(() => {
    setFrame(0);
  }, [variant]);

  React.useEffect(() => {
    if (!active) return;
    if (
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % frames.length);
    }, SPINNER_INTERVALS[variant]);
    return () => window.clearInterval(id);
  }, [active, variant, frames.length]);

  return (
    <span
      role="status"
      aria-live="polite"
      className={`inline-flex items-center gap-1.5 text-xs font-bold text-[var(--chm-pink-text)] ${className}`}
    >
      <span aria-hidden="true" className="inline-block w-3 text-center">
        {active ? frames[frame % frames.length] : "•"}
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

const BORDER_SPECS: Record<
  ChmBorderStyle,
  {
    tl: string;
    tr: string;
    bl: string;
    br: string;
    bw: string;
    bStyle: "solid" | "double";
    radius: string;
    goName: string;
  }
> = {
  rounded: {
    tl: "╭─",
    tr: "─╮",
    bl: "╰",
    br: "╯",
    bw: "1.5px",
    bStyle: "solid",
    radius: "8px",
    goName: "lipgloss.RoundedBorder()",
  },
  thick: {
    tl: "┏━",
    tr: "━┓",
    bl: "┗",
    br: "┛",
    bw: "2.5px",
    bStyle: "solid",
    radius: "2px",
    goName: "lipgloss.ThickBorder()",
  },
  double: {
    tl: "╔═",
    tr: "═╗",
    bl: "╚",
    br: "╝",
    bw: "3px",
    bStyle: "double",
    radius: "2px",
    goName: "lipgloss.DoubleBorder()",
  },
  normal: {
    tl: "┌─",
    tr: "─┐",
    bl: "└",
    br: "┘",
    bw: "1.5px",
    bStyle: "solid",
    radius: "0px",
    goName: "lipgloss.NormalBorder()",
  },
};

const PADDING_CLASS: Record<ChmPadding, string> = {
  compact: "p-3",
  cozy: "p-4 sm:p-5",
  roomy: "p-5 sm:p-7",
};

/**
 * Lip Gloss Multi-Style Unicode Box Frame (╭╮ rounded / ┏┓ thick / ╔╗ double / ┌┐ normal).
 */
export function ChmBox({
  title,
  badge,
  footer,
  borderStyle = "rounded",
  padding = "cozy",
  accent = "violet",
  elevated = false,
  children,
  className = "",
}: {
  title?: string;
  badge?: React.ReactNode;
  footer?: React.ReactNode;
  borderStyle?: ChmBorderStyle;
  padding?: ChmPadding;
  accent?: "violet" | "pink" | "rose" | "mint";
  elevated?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const glyphs = BORDER_SPECS[borderStyle];
  const borderVar =
    accent === "pink"
      ? "var(--chm-pink)"
      : accent === "rose"
        ? "var(--chm-rose)"
        : accent === "mint"
          ? "var(--chm-mint)"
          : "var(--chm-border)";

  const titleVar =
    accent === "mint"
      ? "var(--chm-mint-text)"
      : accent === "rose"
        ? "var(--chm-rose-text)"
        : "var(--chm-pink-text)";

  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--chm-bg-elevated)" : "var(--chm-bg-surface)",
        borderColor: borderVar,
        borderWidth: glyphs.bw,
        borderStyle: glyphs.bStyle,
        borderRadius: glyphs.radius,
      }}
      className={`chm-panel-in min-w-0 overflow-hidden ${className}`}
    >
      {title || badge ? (
        <div
          style={{
            borderColor: "var(--chm-border-subtle)",
            backgroundColor: "var(--chm-bg-chrome)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2 text-xs"
        >
          <div style={{ color: titleVar }} className="flex min-w-0 items-center gap-1.5 font-bold">
            <span className="shrink-0 text-[var(--chm-violet-text)]">{glyphs.tl}</span>
            <span className="truncate">{title}</span>
            <span className="shrink-0 text-[var(--chm-violet-text)]">{glyphs.tr}</span>
          </div>
          {badge ? <div className="shrink-0">{badge}</div> : null}
        </div>
      ) : null}

      <div className={`min-w-0 ${PADDING_CLASS[padding]}`}>{children}</div>

      {footer ? (
        <div
          style={{
            borderColor: "var(--chm-border-subtle)",
            backgroundColor: "var(--chm-bg-chrome)",
          }}
          className="border-t px-3.5 py-2 text-[11px] text-[var(--chm-ink-muted)]"
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Glamorous CLI Command Button (Charm Pink / Violet / Mint / Outline / Ghost).
 */
export interface ChmButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "orchid" | "pink" | "violet" | "mint" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function ChmButton({
  variant = "outline",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ChmButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs" : "h-9 px-4 text-xs sm:text-[13px]";
  const variantCls =
    variant === "orchid" || variant === "pink"
      ? "chm-btn-orchid font-bold"
      : variant === "violet"
        ? "chm-btn-violet font-bold"
        : variant === "mint"
          ? "chm-btn-mint font-bold"
          : variant === "ghost"
            ? "rounded-[4px] border border-transparent bg-transparent text-[var(--chm-ink-secondary)] hover:bg-[var(--chm-violet-soft)] hover:text-[var(--chm-violet-text)]"
            : "chm-btn font-semibold";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls,
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <ChmSpinner active /> : null}
      {children}
    </button>
  );
}

/**
 * Huh? Style Prompt Input with 7-State Support (Default / Focus / Valid / Error / Disabled / Loading).
 */
export interface ChmInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  validMessage?: string;
  promptSymbol?: string;
}

export function ChmInput({
  id,
  label,
  error,
  hint,
  validMessage,
  promptSymbol = ">",
  className = "",
  ...props
}: ChmInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  const borderColor = error
    ? "var(--chm-coral)"
    : validMessage
      ? "var(--chm-mint)"
      : "var(--chm-border-subtle)";

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="mb-1 flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]"
        >
          <span
            aria-hidden="true"
            style={{
              color: error
                ? "var(--chm-coral-text)"
                : validMessage
                  ? "var(--chm-mint-text)"
                  : "var(--chm-pink-text)",
            }}
          >
            ┃
          </span>
          <span>{label}</span>
        </label>
      ) : null}
      <div className="relative">
        <span
          aria-hidden="true"
          style={{
            color: error
              ? "var(--chm-coral-text)"
              : validMessage
                ? "var(--chm-mint-text)"
                : "var(--chm-pink-text)",
          }}
          className="pointer-events-none absolute top-2 left-2.5 text-xs font-bold"
        >
          {promptSymbol}
        </span>
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint || validMessage ? hintId : undefined}
          style={{
            borderColor,
            backgroundColor: "var(--chm-bg-sunken)",
            color: "var(--chm-ink)",
          }}
          className={[
            "h-9 w-full rounded-[4px] border-[1.5px] pr-3 pl-7 text-xs sm:text-sm",
            "placeholder:text-[var(--chm-ink-muted)]",
            "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--chm-focus)]",
            "disabled:cursor-not-allowed disabled:opacity-45",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--chm-coral-text)]"
        >
          <ChmIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : validMessage ? (
        <p
          id={hintId}
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--chm-mint-text)]"
        >
          <ChmIcon icon={CheckCircle2} size="xs" className="mt-0.5" />
          <span>{validMessage}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--chm-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Lip Gloss AdaptiveColor Status Pill.
 */
export function ChmPill({
  children,
  tone = "pink",
  className = "",
}: {
  children: React.ReactNode;
  tone?: ChmTone;
  className?: string;
}) {
  const styles: Record<ChmTone, React.CSSProperties> = {
    pink: {
      borderColor: "var(--chm-pink)",
      backgroundColor: "var(--chm-pink-soft)",
      color: "var(--chm-pink-text)",
    },
    orchid: {
      borderColor: "var(--chm-orchid)",
      backgroundColor: "var(--chm-orchid-soft)",
      color: "var(--chm-orchid-text)",
    },
    rose: {
      borderColor: "var(--chm-rose)",
      backgroundColor: "var(--chm-rose-soft)",
      color: "var(--chm-rose-text)",
    },
    violet: {
      borderColor: "var(--chm-violet)",
      backgroundColor: "var(--chm-violet-soft)",
      color: "var(--chm-violet-text)",
    },
    mint: {
      borderColor: "var(--chm-mint)",
      backgroundColor: "var(--chm-mint-soft)",
      color: "var(--chm-mint-text)",
    },
    peach: {
      borderColor: "var(--chm-peach)",
      backgroundColor: "var(--chm-peach-soft)",
      color: "var(--chm-peach-text)",
    },
    coral: {
      borderColor: "var(--chm-coral)",
      backgroundColor: "var(--chm-coral-soft)",
      color: "var(--chm-coral-text)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`inline-flex items-center gap-1 rounded-[4px] border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Canonical Charm Pink (#FF75B5) -> Charm Violet (#7D56F4) -> Charm Mint (#04B575) Progress Bar.
 */
export function ChmGradientBar({
  value = 74,
  label,
  animated = true,
  showBlocks = false,
  customGradient,
  className = "",
}: {
  value?: number;
  label?: string;
  animated?: boolean;
  showBlocks?: boolean;
  customGradient?: string;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const filledCells = Math.round(clamped / 10);
  const blockMeter = `${"█".repeat(filledCells)}${"░".repeat(10 - filledCells)}`;

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex flex-wrap items-center justify-between gap-2 text-xs">
          <span className="truncate font-semibold text-[var(--chm-ink-secondary)]">{label}</span>
          <span className="inline-flex items-center gap-2 font-bold text-[var(--chm-mint-text)]">
            {showBlocks ? (
              <span className="hidden text-[10.5px] tracking-tight text-[var(--chm-violet-text)] sm:inline">
                [{blockMeter}]
              </span>
            ) : null}
            <span>{clamped}%</span>
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: "var(--chm-border-subtle)",
          backgroundColor: "var(--chm-bg-sunken)",
        }}
        className="h-3.5 w-full overflow-hidden rounded-[4px] border p-[2px]"
      >
        <div
          style={{
            width: `${clamped}%`,
            ...(customGradient ? { backgroundImage: customGradient } : {}),
            transition: "width var(--chm-dur-bar) var(--chm-ease-tea)",
          }}
          className={`chm-grad-fill h-full rounded-[2px] ${animated ? "chm-grad-animated" : ""}`}
        />
      </div>
    </div>
  );
}

/**
 * Lip Gloss Inline Tab Switcher.
 */
export function ChmTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--chm-border-subtle)" }}
      className={`flex max-w-full flex-wrap items-center gap-1.5 border-b pb-2 ${className}`}
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              borderColor: active ? "var(--chm-pink)" : "var(--chm-border-subtle)",
              backgroundColor: active ? "var(--chm-pink-soft)" : "var(--chm-bg-elevated)",
              color: active ? "var(--chm-pink-text)" : "var(--chm-ink-secondary)",
            }}
            className="cursor-pointer rounded-[4px] border px-3 py-1 text-xs font-bold whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]"
          >
            {active ? `▸ ${opt.label}` : opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Interactive Terminal Toggle Switch.
 */
export function ChmToggle({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="inline-flex cursor-pointer items-center gap-2 text-left text-xs font-semibold text-[var(--chm-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]"
    >
      <span
        style={{
          borderColor: checked ? "var(--chm-pink)" : "var(--chm-border-subtle)",
          backgroundColor: checked ? "var(--chm-pink)" : "var(--chm-bg-sunken)",
          color: checked ? "var(--chm-on-pink)" : "var(--chm-ink-muted)",
        }}
        className="inline-flex h-5 w-8 items-center justify-center rounded-[4px] border text-[10px] font-bold"
      >
        {checked ? "ON" : "OFF"}
      </span>
      <span>{label}</span>
    </button>
  );
}

/**
 * Interactive Bubbletea Keycap Help Footer (↑/↓ navigate • enter select • / filter • ? help).
 */
export function ChmHelpFooter({
  items,
  className = "",
}: {
  items: { keycap: string; label: string; onClick?: () => void }[];
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--chm-border-subtle)",
        backgroundColor: "var(--chm-bg-chrome)",
      }}
      className={`flex flex-wrap items-center gap-x-3 gap-y-1.5 rounded-[5px] border px-3 py-2 text-[11px] ${className}`}
    >
      {items.map((item, idx) => (
        <React.Fragment key={`${item.keycap}-${item.label}`}>
          {idx > 0 ? (
            <span aria-hidden="true" className="text-[var(--chm-ink-muted)]">
              •
            </span>
          ) : null}
          {item.onClick ? (
            <button
              type="button"
              onClick={item.onClick}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--chm-focus)]"
            >
              <ChmKeycap tone="pink">{item.keycap}</ChmKeycap>
              <span className="text-[var(--chm-ink-secondary)] hover:text-[var(--chm-ink)]">
                {item.label}
              </span>
            </button>
          ) : (
            <span className="inline-flex items-center gap-1.5">
              <ChmKeycap tone="violet">{item.keycap}</ChmKeycap>
              <span className="text-[var(--chm-ink-muted)]">{item.label}</span>
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
}

/**
 * Full Interactive Lip Gloss / Bubbletea / Huh Primitives Lab (TN-THEME-062).
 */
export function CharmGlamTuiPrimitivesDemo({ locale = "zh" }: { locale?: ChmLocale } = {}) {
  const isZh = locale === "zh";
  const [borderStyle, setBorderStyle] = React.useState<ChmBorderStyle>("rounded");
  const [paddingMode, setPaddingMode] = React.useState<ChmPadding>("cozy");
  const [boxAccent, setBoxAccent] = React.useState<"violet" | "pink" | "mint" | "rose">("violet");
  const [tab, setTab] = React.useState<"glam" | "inputs" | "motion" | "list">("glam");
  const [barVal, setBarVal] = React.useState(82);
  const [showBlocks, setShowBlocks] = React.useState(true);
  const [spinning, setSpinning] = React.useState(true);
  const [spinnerKind, setSpinnerKind] = React.useState<ChmSpinnerVariant>("braille");
  const [cliToken, setCliToken] = React.useState("VELVET-2026-CHARM");
  const [activeListIdx, setActiveListIdx] = React.useState(0);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [copiedGo, setCopiedGo] = React.useState(false);

  const ADAPTIVE_SWATCHES = [
    {
      token: "--chm-violet",
      name: isZh ? "Charm 丝绒紫" : "Charm Violet",
      darkHex: "#7D56F4",
      lightHex: "#5A32C9",
      role: isZh ? "主边框 · 主令牌" : "Primary Frame",
      aa: "AA+ 7.2:1",
    },
    {
      token: "--chm-pink",
      name: isZh ? "Charm 丝绒粉" : "Charm Pink",
      darkHex: "#FF75B5",
      lightHex: "#B31D6B",
      role: isZh ? "┃▸ 光标 · 主按钮" : "Cursor & CTA",
      aa: "AA+ 6.9:1",
    },
    {
      token: "--chm-rose",
      name: isZh ? "Gum 玫瑰红" : "Gum Rose",
      darkHex: "#F25D94",
      lightHex: "#B8205B",
      role: isZh ? "提示符 · 高亮徽章" : "Prompt & Badge",
      aa: "AA+ 5.6:1",
    },
    {
      token: "--chm-mint",
      name: isZh ? "Charm 薄荷青" : "Charm Mint",
      darkHex: "#04B575",
      lightHex: "#046C49",
      role: isZh ? "构建通过 · 渐变尾" : "Success & Tail",
      aa: "AA+ 6.4:1",
    },
    {
      token: "--chm-cream",
      name: isZh ? "Warm 暖奶油" : "Warm Cream",
      darkHex: "#FFFDF5",
      lightHex: "#1D1829",
      role: isZh ? "暗态墨色 · 亮态画布" : "Dark Ink / Light BG",
      aa: "AAA 17.6:1",
    },
    {
      token: "--chm-coral",
      name: isZh ? "Huh 校验珊瑚" : "Huh Coral Alert",
      darkHex: "#FF6E84",
      lightHex: "#B31D3C",
      role: isZh ? "表单报错边界" : "Error Boundary",
      aa: "AA+ 7.6:1",
    },
  ];

  const BORDER_MODES: { id: ChmBorderStyle; glyph: string }[] = [
    { id: "rounded", glyph: "╭╮ rounded" },
    { id: "thick", glyph: "┏┓ thick" },
    { id: "double", glyph: "╔╗ double" },
    { id: "normal", glyph: "┌┐ normal" },
  ];

  const SAMPLE_LIST = [
    {
      cmd: "lipgloss.RoundedBorder()",
      desc: isZh ? "2020s 丝绒终端默认圆角框" : "Signature rounded truecolor CLI frame",
      tag: "#7D56F4",
      tone: "violet" as ChmTone,
    },
    {
      cmd: "tea.NewProgram(model)",
      desc: isZh ? "Elm 架构事件循环与键鼠双模响应" : "Elm-architecture loop with keycap footers",
      tag: "#FF75B5",
      tone: "pink" as ChmTone,
    },
    {
      cmd: "gum filter --indicator='┃ ▸'",
      desc: isZh ? "高对比度实时模糊检索光标轨" : "High-contrast fuzzy filter cursor rail",
      tag: "#F25D94",
      tone: "rose" as ChmTone,
    },
    {
      cmd: "huh.NewForm(group).WithTheme()",
      desc: isZh ? "支持 AdaptiveColor 的交互校验表单" : "Validated AdaptiveColor CLI forms",
      tag: "#04B575",
      tone: "mint" as ChmTone,
    },
  ];

  const paddingNumbers =
    paddingMode === "compact" ? "0, 1" : paddingMode === "roomy" ? "2, 3" : "1, 2";
  const accentLightHex =
    boxAccent === "pink"
      ? "#B31D6B"
      : boxAccent === "rose"
        ? "#B8205B"
        : boxAccent === "mint"
          ? "#046C49"
          : "#5A32C9";
  const accentDarkHex =
    boxAccent === "pink"
      ? "#FF75B5"
      : boxAccent === "rose"
        ? "#F25D94"
        : boxAccent === "mint"
          ? "#04B575"
          : "#7D56F4";

  const generatedGoCode = `boxStyle := lipgloss.NewStyle().
  Border(${BORDER_SPECS[borderStyle].goName}).
  BorderForeground(lipgloss.AdaptiveColor{
    Light: "${accentLightHex}",
    Dark:  "${accentDarkHex}",
  }).
  Padding(${paddingNumbers})`;

  function handleCopyGo() {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      void navigator.clipboard.writeText(generatedGoCode).catch(() => {});
    }
    setCopiedGo(true);
    window.setTimeout(() => setCopiedGo(false), 1600);
  }

  return (
    <div className="chm-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-5 px-4 py-6 sm:px-8 sm:py-8">
        <ChmBox
          borderStyle={borderStyle}
          accent={boxAccent}
          title={
            isZh
              ? "丝绒终端 — Lip Gloss / Bubbletea / Huh 原语实验室 (TN-THEME-062)"
              : "VelvetCLI — Lip Gloss / Bubbletea / Huh Primitives Lab (TN-THEME-062)"
          }
          badge={
            <ChmSpinner
              active={spinning}
              variant={spinnerKind}
              label={spinning ? `${spinnerKind} · live` : "paused"}
            />
          }
        >
          <div className="space-y-6">
            {/* 01 · Canonical Charm AdaptiveColor Swatch Matrix */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--chm-violet-text)]">
                  {isZh
                    ? "01 · Charmbracelet 经典 AdaptiveColor 双极色阶矩阵"
                    : "01 · CANONICAL CHARM ADAPTIVECOLOR MATRIX"}
                </span>
                <ChmPill tone="mint">WCAG 2.1 AA · LIGHT &amp; DARK</ChmPill>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {ADAPTIVE_SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="min-w-0 rounded-[5px] border p-3"
                  >
                    <div className="mb-2 flex items-center gap-2">
                      <div
                        style={{ backgroundColor: `var(${sw.token})` }}
                        className="h-8 flex-1 rounded-[3px] border border-[var(--chm-border-subtle)]"
                      />
                      <span
                        style={{ backgroundColor: sw.darkHex }}
                        title={`Dark: ${sw.darkHex}`}
                        className="h-8 w-8 shrink-0 rounded-[3px] border border-[var(--chm-border-subtle)]"
                      />
                      <span
                        style={{ backgroundColor: sw.lightHex }}
                        title={`Light: ${sw.lightHex}`}
                        className="h-8 w-8 shrink-0 rounded-[3px] border border-[var(--chm-border-subtle)]"
                      />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-xs font-bold text-[var(--chm-ink)]">
                        {sw.name}
                      </span>
                      <span className="shrink-0 text-[10px] font-bold text-[var(--chm-mint-text)]">
                        {sw.aa}
                      </span>
                    </div>
                    <div className="mt-1 flex items-center justify-between gap-2 text-[10.5px] text-[var(--chm-ink-muted)]">
                      <span className="truncate">{sw.role}</span>
                      <span className="shrink-0 font-semibold text-[var(--chm-violet-text)]">
                        D:{sw.darkHex} · L:{sw.lightHex}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 · Live Lip Gloss Border & Padding Inspector */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[var(--chm-violet-text)]">
                  <ChmIcon icon={Layers} size="xs" />
                  <span>
                    {isZh
                      ? "02 · Lip Gloss 实时边框与内边距检查器"
                      : "02 · LIVE LIP GLOSS BORDER & PADDING INSPECTOR"}
                  </span>
                </span>
                <span className="text-[11px] text-[var(--chm-ink-muted)]">
                  {BORDER_SPECS[borderStyle].goName}
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
                <div
                  style={{
                    borderColor: "var(--chm-border-subtle)",
                    backgroundColor: "var(--chm-bg-elevated)",
                  }}
                  className="min-w-0 space-y-3 rounded-[6px] border p-4 lg:col-span-6"
                >
                  <div>
                    <div className="mb-1.5 text-[11px] font-bold text-[var(--chm-ink-secondary)]">
                      {isZh ? "边框字符集 (Border Style)" : "Border Geometry"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {BORDER_MODES.map((m) => (
                        <ChmButton
                          key={m.id}
                          size="sm"
                          variant={borderStyle === m.id ? "pink" : "outline"}
                          onClick={() => setBorderStyle(m.id)}
                        >
                          {m.glyph}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[11px] font-bold text-[var(--chm-ink-secondary)]">
                      {isZh ? "盒内边距 (Padding)" : "Box Padding"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(["compact", "cozy", "roomy"] as ChmPadding[]).map((pad) => (
                        <ChmButton
                          key={pad}
                          size="sm"
                          variant={paddingMode === pad ? "violet" : "outline"}
                          onClick={() => setPaddingMode(pad)}
                        >
                          {pad}
                        </ChmButton>
                      ))}
                    </div>
                  </div>

                  <div>
                    <div className="mb-1.5 text-[11px] font-bold text-[var(--chm-ink-secondary)]">
                      {isZh ? "边框真彩通道 (BorderForeground)" : "Border Accent Channel"}
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {(["violet", "pink", "rose", "mint"] as const).map((acc) => (
                        <ChmButton
                          key={acc}
                          size="sm"
                          variant={boxAccent === acc ? "mint" : "outline"}
                          onClick={() => setBoxAccent(acc)}
                        >
                          {acc}
                        </ChmButton>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="min-w-0 lg:col-span-6">
                  <ChmBox
                    borderStyle={borderStyle}
                    padding={paddingMode}
                    accent={boxAccent}
                    title={`preview · ${borderStyle} · ${paddingMode}`}
                    badge={
                      <ChmButton size="sm" variant="ghost" onClick={handleCopyGo}>
                        <ChmIcon icon={copiedGo ? Check : Copy} size="xs" />
                        <span>
                          {copiedGo ? (isZh ? "已复制" : "Copied") : isZh ? "复制 Go" : "Copy Go"}
                        </span>
                      </ChmButton>
                    }
                    elevated
                  >
                    <pre
                      style={{
                        borderColor: "var(--chm-border-subtle)",
                        backgroundColor: "var(--chm-bg-sunken)",
                      }}
                      className="m-0 overflow-x-auto rounded-[4px] border p-3 text-[11px] leading-relaxed text-[var(--chm-ink)]"
                    >
                      {generatedGoCode}
                    </pre>
                  </ChmBox>
                </div>
              </div>
            </section>

            {/* 03 · Interactive Primitives Tabs */}
            <section className="space-y-4">
              <ChmTabs
                value={tab}
                onChange={setTab}
                options={[
                  { value: "glam", label: isZh ? "渐变进度与旋转器" : "Gradient & Spinners" },
                  { value: "inputs", label: isZh ? "Huh 七态输入" : "7-State Huh Inputs" },
                  { value: "list", label: isZh ? "光标列表与键帽" : "Cursor & Keycaps" },
                  { value: "motion", label: isZh ? "事件循环动效" : "Bubbletea Motion" },
                ]}
              />

              {tab === "glam" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <div className="min-w-0 space-y-3">
                    <ChmGradientBar
                      value={barVal}
                      animated={spinning}
                      showBlocks={showBlocks}
                      label={
                        isZh
                          ? "Charm Pink (#FF75B5) → Violet (#7D56F4) → Mint (#04B575)"
                          : "Charm Pink (#FF75B5) → Violet (#7D56F4) → Mint (#04B575)"
                      }
                    />
                    <div className="flex flex-wrap gap-2">
                      <ChmButton
                        size="sm"
                        variant="pink"
                        onClick={() => setBarVal((v) => (v >= 100 ? 32 : Math.min(100, v + 14)))}
                      >
                        <ChmIcon icon={Sparkles} size="xs" />
                        <span>{isZh ? "推进 +14%" : "Step +14%"}</span>
                      </ChmButton>
                      <ChmButton
                        size="sm"
                        variant="violet"
                        onClick={() =>
                          setSpinnerKind((k) =>
                            k === "braille" ? "dot" : k === "dot" ? "pulse" : "braille"
                          )
                        }
                      >
                        <span>{isZh ? `旋转器: ${spinnerKind}` : `Spinner: ${spinnerKind}`}</span>
                      </ChmButton>
                      <ChmButton size="sm" onClick={() => setSpinning((v) => !v)}>
                        <span>
                          {spinning ? (isZh ? "暂停" : "Pause") : isZh ? "恢复" : "Resume"}
                        </span>
                      </ChmButton>
                    </div>
                    <ChmToggle
                      checked={showBlocks}
                      onChange={setShowBlocks}
                      label={isZh ? "显示 Unicode 块状刻度 [████████░░]" : "Show ANSI block meter"}
                    />
                  </div>

                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="min-w-0 space-y-3 rounded-[5px] border p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-bold text-[var(--chm-ink)]">
                      <span className="inline-flex items-center gap-1.5">
                        <ChmIcon
                          icon={Terminal}
                          size="xs"
                          className="text-[var(--chm-pink-text)]"
                        />
                        <span>{isZh ? "三态旋转器与语义胶囊" : "Spinners, Pills & Buttons"}</span>
                      </span>
                    </div>
                    <div className="flex flex-wrap items-center gap-3 text-xs">
                      <ChmSpinner active={spinning} variant="braille" label="braille" />
                      <ChmSpinner active={spinning} variant="dot" label="dot" />
                      <ChmSpinner active={spinning} variant="pulse" label="pulse" />
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      <ChmPill tone="pink">▸ CHARM PINK</ChmPill>
                      <ChmPill tone="violet">LIP GLOSS</ChmPill>
                      <ChmPill tone="rose">GUM ROSE</ChmPill>
                      <ChmPill tone="mint">✓ MINT PASS</ChmPill>
                      <ChmPill tone="peach">QUEUED</ChmPill>
                      <ChmPill tone="coral">✗ FAILED</ChmPill>
                    </div>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <ChmButton size="sm" variant="pink">
                        Pink CTA
                      </ChmButton>
                      <ChmButton size="sm" variant="violet">
                        Violet
                      </ChmButton>
                      <ChmButton size="sm" variant="mint">
                        Mint
                      </ChmButton>
                      <ChmButton size="sm" loading>
                        Loading
                      </ChmButton>
                      <ChmButton size="sm" disabled>
                        Disabled
                      </ChmButton>
                    </div>
                  </div>
                </div>
              ) : null}

              {tab === "inputs" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ChmInput
                    label={isZh ? "1. 默认交互态 (Editable Prompt)" : "1. Default Interactive"}
                    value={cliToken}
                    onChange={(e) => setCliToken(e.target.value)}
                    hint={
                      isZh
                        ? "支持 > 命令提示符、┃ 左竖线与键盘焦点圈"
                        : "Styled with > prompt, ┃ vertical rail & keyboard focus ring"
                    }
                  />
                  <ChmInput
                    label={isZh ? "2. 校验通过态 (Verified Mint)" : "2. Validated Verified"}
                    defaultValue="charm@velvet.sh"
                    validMessage={
                      isZh
                        ? "已通过 Ed25519 SSH 密钥指纹校验。"
                        : "Verified Ed25519 SSH identity fingerprint."
                    }
                  />
                  <ChmInput
                    label={isZh ? "3. 无障碍报错边界 (Alert State)" : "3. Error Boundary"}
                    defaultValue="BAD_KEY"
                    error={
                      isZh
                        ? "格式错误：令牌必须以 VELVET- 开头且 >= 12 位。"
                        : "Invalid token: must begin with VELVET- (>= 12 chars)."
                    }
                  />
                  <ChmInput
                    label={isZh ? "4. 只读禁用态 (Disabled Locked)" : "4. Disabled Locked"}
                    defaultValue="prod-edge-cluster-ap-east-1"
                    disabled
                    hint={isZh ? "由环境变量 VELVET_CLUSTER 锁定" : "Locked by VELVET_CLUSTER env"}
                  />
                </div>
              ) : null}

              {tab === "list" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-12">
                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="divide-y divide-[var(--chm-border-subtle)] rounded-[5px] border md:col-span-8"
                  >
                    {SAMPLE_LIST.map((row, idx) => {
                      const active = idx === activeListIdx;
                      return (
                        <button
                          key={row.cmd}
                          type="button"
                          onClick={() => setActiveListIdx(idx)}
                          style={{
                            borderLeftColor: active ? "var(--chm-pink)" : "transparent",
                            backgroundColor: active ? "var(--chm-pink-soft)" : "transparent",
                          }}
                          className="flex w-full cursor-pointer items-center justify-between gap-2 border-l-[3px] px-3 py-2.5 text-left text-xs focus-visible:outline-2 focus-visible:outline-[var(--chm-focus)]"
                        >
                          <div className="min-w-0">
                            <div
                              className={`truncate font-bold ${
                                active ? "text-[var(--chm-pink-text)]" : "text-[var(--chm-ink)]"
                              }`}
                            >
                              {active ? "┃ ▸ " : "    "}
                              {row.cmd}
                            </div>
                            <div className="mt-0.5 truncate pl-5 text-[11px] text-[var(--chm-ink-muted)]">
                              {row.desc}
                            </div>
                          </div>
                          <ChmPill tone={row.tone}>{row.tag}</ChmPill>
                        </button>
                      );
                    })}
                  </div>
                  <div
                    style={{
                      borderColor: "var(--chm-border-subtle)",
                      backgroundColor: "var(--chm-bg-elevated)",
                    }}
                    className="space-y-3 rounded-[5px] border p-3.5 text-xs md:col-span-4"
                  >
                    <div className="font-bold text-[var(--chm-violet-text)]">
                      {isZh ? "ChmKeycap 键帽簇" : "ChmKeycap Cluster"}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <ChmKeycap tone="pink">↑/↓</ChmKeycap>
                      <ChmKeycap tone="violet">enter</ChmKeycap>
                      <ChmKeycap tone="mint">/</ChmKeycap>
                      <ChmKeycap tone="pink">tab</ChmKeycap>
                      <ChmKeycap tone="neutral">esc</ChmKeycap>
                      <ChmKeycap tone="violet">?</ChmKeycap>
                    </div>
                    <p className="text-[11px] leading-relaxed text-[var(--chm-ink-muted)]">
                      {isZh
                        ? "每个键帽内置 2px 底部实体厚度，与 ┃ ▸ 列表光标联动构成 Bubbletea 标志交互语法。"
                        : "2px tactile bottom bevel keycaps pair with the ┃ ▸ cursor rail for Bubbletea ergonomics."}
                    </p>
                  </div>
                </div>
              ) : null}

              {tab === "motion" ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="inline-flex items-center gap-1.5 text-[var(--chm-ink-secondary)]">
                      <ChmIcon icon={Clock} size="xs" />
                      <span>cubic-bezier(0.22, 1, 0.36, 1) · prefers-reduced-motion safe</span>
                    </span>
                    <ChmButton
                      size="sm"
                      variant="pink"
                      onClick={() => {
                        setMotionOpen((v) => !v);
                        setMotionKey((k) => k + 1);
                      }}
                    >
                      <ChmIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                      <span>{isZh ? "重播动效" : "Replay"}</span>
                    </ChmButton>
                  </div>
                  {[
                    { id: "hop", label: "CURSOR HOP · 100ms", ms: 100, color: "var(--chm-pink)" },
                    {
                      id: "reveal",
                      label: "BOX REVEAL · 180ms",
                      ms: 180,
                      color: "var(--chm-violet)",
                    },
                    {
                      id: "bar",
                      label: "GRADIENT FILL · 240ms",
                      ms: 240,
                      color: "var(--chm-mint)",
                    },
                  ].map((tr) => (
                    <div key={`${tr.id}-${motionKey}`} className="min-w-0">
                      <div className="mb-1 flex justify-between text-[11px] text-[var(--chm-ink-secondary)]">
                        <span>{tr.label}</span>
                        <span>{motionOpen ? "86%" : "18%"}</span>
                      </div>
                      <div
                        style={{
                          borderColor: "var(--chm-border-subtle)",
                          backgroundColor: "var(--chm-bg-sunken)",
                        }}
                        className="h-3.5 rounded-[3px] border p-[2px]"
                      >
                        <div
                          style={{
                            width: motionOpen ? "86%" : "18%",
                            backgroundColor: tr.color,
                            transitionProperty: "width",
                            transitionDuration: `${tr.ms}ms`,
                            transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                          }}
                          className="h-full rounded-[2px]"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>

            {/* Bottom Keycap Help Footer */}
            <ChmHelpFooter
              items={[
                {
                  keycap: "b",
                  label: isZh ? "切边框形态" : "cycle border",
                  onClick: () =>
                    setBorderStyle((b) =>
                      b === "rounded"
                        ? "thick"
                        : b === "thick"
                          ? "double"
                          : b === "double"
                            ? "normal"
                            : "rounded"
                    ),
                },
                {
                  keycap: "tab",
                  label: isZh ? "切实验页签" : "switch tab",
                  onClick: () =>
                    setTab((t) =>
                      t === "glam"
                        ? "inputs"
                        : t === "inputs"
                          ? "list"
                          : t === "list"
                            ? "motion"
                            : "glam"
                    ),
                },
                {
                  keycap: "space",
                  label: isZh ? "进度 +14%" : "step bar",
                  onClick: () => setBarVal((v) => (v >= 100 ? 32 : Math.min(100, v + 14))),
                },
                {
                  keycap: "s",
                  label: isZh ? "切旋转器" : "spinner",
                  onClick: () =>
                    setSpinnerKind((k) =>
                      k === "braille" ? "dot" : k === "dot" ? "pulse" : "braille"
                    ),
                },
              ]}
            />
          </div>
        </ChmBox>
      </div>
    </div>
  );
}

export default CharmGlamTuiPrimitivesDemo;
