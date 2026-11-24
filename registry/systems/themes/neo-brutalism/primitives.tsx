import {
  AlertTriangle,
  ArrowUpRight,
  Bolt,
  Check,
  Copy,
  Flame,
  Hash,
  Layers,
  Megaphone,
  MessageSquare,
  Rocket,
  RotateCcw,
  Sparkles,
  Stamp,
  Tag,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

type BrtLocale = "zh" | "en";

export type BrtTone =
  | "paper"
  | "surface"
  | "yellow"
  | "cyan"
  | "coral"
  | "mint"
  | "violet"
  | "pink"
  | "ink";

const TONE_STYLE_MAP: Record<BrtTone, { bg: string; color: string }> = {
  paper: { bg: "var(--brt-bg)", color: "var(--brt-ink)" },
  surface: { bg: "var(--brt-surface)", color: "var(--brt-ink)" },
  yellow: { bg: "var(--brt-yellow)", color: "var(--brt-on-pop)" },
  cyan: { bg: "var(--brt-cyan)", color: "var(--brt-on-pop)" },
  coral: { bg: "var(--brt-coral)", color: "var(--brt-on-pop)" },
  mint: { bg: "var(--brt-mint)", color: "var(--brt-on-pop)" },
  violet: { bg: "var(--brt-violet)", color: "var(--brt-on-pop)" },
  pink: { bg: "var(--brt-pink)", color: "var(--brt-on-pop)" },
  ink: { bg: "var(--brt-inverse-bg)", color: "var(--brt-inverse-ink)" },
};

/**
 * Clean-room Neo-Brutalist offset stamp mark (zero proprietary brand logos).
 */
export function BrtMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="7" y="7" width="25" height="25" fill="var(--brt-border-ink)" />
      <rect
        x="3"
        y="3"
        width="25"
        height="25"
        fill="var(--brt-yellow)"
        stroke="var(--brt-border-ink)"
        strokeWidth="2.5"
      />
      <path
        d="M16.5 8.5L10.5 16.5H15.5L14 23L20.5 14.5H15.5L16.5 8.5Z"
        fill="var(--brt-on-pop)"
        stroke="var(--brt-on-pop)"
        strokeWidth="1.2"
        strokeLinejoin="miter"
      />
    </svg>
  );
}

export type BrtIconSize = "xs" | "sm" | "md" | "lg";

const BRT_ICON_SPECS: Record<BrtIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2.4 },
  sm: { px: 16, stroke: 2.25 },
  md: { px: 18, stroke: 2.25 },
  lg: { px: 22, stroke: 2.25 },
};

/**
 * Calibrated 2.25px chunky bold icon wrapper matching 2.5px ink frames.
 */
export function BrtIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BrtIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BRT_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * 6 Clean-Room Neo-Brutalist Print-Zine Stickers (2.5px solid ink + flat pop colors).
 */
export type BrtStickerKind = "starburst" | "bolt" | "megaphone" | "floppy" | "cursor" | "barcode";

export function BrtSticker({
  kind,
  className = "h-12 w-12",
}: {
  kind: BrtStickerKind;
  className?: string;
}) {
  const ink = "var(--brt-on-pop)";
  switch (kind) {
    case "starburst":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M24 4L29 14L40 10L36 21L45 27L34 31L37 42L26 37L20 45L17 34L6 36L12 26L4 19L15 16L13 6L24 4Z"
            fill="var(--brt-yellow)"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          <circle cx="24" cy="24" r="5" fill="var(--brt-coral)" stroke={ink} strokeWidth="2.5" />
        </svg>
      );
    case "bolt":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect x="8" y="8" width="34" height="34" fill={ink} />
          <rect
            x="4"
            y="4"
            width="34"
            height="34"
            fill="var(--brt-cyan)"
            stroke={ink}
            strokeWidth="2.5"
          />
          <path
            d="M23 9L13 23H20.5L18.5 33L29 19H21.5L23 9Z"
            fill="var(--brt-yellow)"
            stroke={ink}
            strokeWidth="2.2"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case "megaphone":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M10 20L34 10V34L10 26V20Z"
            fill="var(--brt-coral)"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          <rect
            x="12"
            y="26"
            width="6"
            height="12"
            fill="var(--brt-yellow)"
            stroke={ink}
            strokeWidth="2.5"
          />
          <path
            d="M38 16L43 13M38 22H44M38 28L43 31"
            stroke="var(--brt-border-ink)"
            strokeWidth="2.5"
            strokeLinecap="square"
          />
        </svg>
      );
    case "floppy":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M8 7H35L41 13V41H8V7Z"
            fill="var(--brt-violet)"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
          <rect
            x="14"
            y="7"
            width="16"
            height="12"
            fill="var(--brt-sticker-paper)"
            stroke={ink}
            strokeWidth="2.5"
          />
          <rect x="23" y="10" width="4" height="6" fill={ink} />
          <rect
            x="14"
            y="25"
            width="21"
            height="16"
            fill="var(--brt-yellow)"
            stroke={ink}
            strokeWidth="2.5"
          />
          <path d="M18 31H31M18 36H27" stroke={ink} strokeWidth="2.2" />
        </svg>
      );
    case "cursor":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <path
            d="M13 8L37 22L25 25L31 37L25 40L19 28L11 34L13 8Z"
            fill="var(--brt-mint)"
            stroke={ink}
            strokeWidth="2.5"
            strokeLinejoin="miter"
          />
        </svg>
      );
    case "barcode":
      return (
        <svg viewBox="0 0 48 48" fill="none" className={className} aria-hidden="true">
          <rect
            x="6"
            y="12"
            width="36"
            height="24"
            fill="var(--brt-sticker-paper)"
            stroke={ink}
            strokeWidth="2.5"
          />
          <path
            d="M11 16V32M15 16V32M18 16V32M23 16V32M26 16V32M31 16V32M34 16V32M37 16V32"
            stroke={ink}
            strokeWidth="2.2"
          />
          <rect x="19" y="15" width="3" height="18" fill="var(--brt-coral)" />
        </svg>
      );
  }
}

export interface BrtButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BrtTone;
  size?: "sm" | "md" | "lg";
  shadowSize?: "sm" | "md" | "lg";
  pressed?: boolean;
  loading?: boolean;
}

export function BrtButton({
  variant = "yellow",
  size = "md",
  shadowSize = "md",
  pressed = false,
  loading = false,
  disabled = false,
  className = "",
  style,
  children,
  ...props
}: BrtButtonProps) {
  const palette = TONE_STYLE_MAP[variant];
  const sizeClass =
    size === "sm"
      ? "h-9 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-4 text-sm gap-2";

  const pressClass =
    shadowSize === "sm"
      ? "brt-pressable-sm"
      : shadowSize === "lg"
        ? "brt-pressable-lg"
        : "brt-pressable";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      data-pressed={pressed ? "true" : undefined}
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        fontFamily: "var(--brt-font-sans)",
        borderRadius: "var(--brt-radius-sm)",
        ...style,
      }}
      className={[
        "brt-focusable inline-flex cursor-pointer select-none items-center justify-center font-bold tracking-tight whitespace-nowrap",
        "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--brt-cyan)]",
        "disabled:cursor-not-allowed disabled:opacity-55",
        pressClass,
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="inline-flex items-center gap-0.5">
          <span className="brt-stamp-enter inline-block h-2.5 w-2 border-[1.5px] border-current bg-current" />
          <span className="inline-block h-2.5 w-2 border-[1.5px] border-current opacity-60" />
          <span className="inline-block h-2.5 w-2 border-[1.5px] border-current opacity-30" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Hard-bordered stepped Neo-Brutalist block loader with zero blur.
 */
export function BrtSpinner({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div
      role="status"
      aria-live="polite"
      style={{
        backgroundColor: "var(--brt-surface)",
        color: "var(--brt-ink)",
        borderRadius: "var(--brt-radius-sm)",
      }}
      className={`brt-box-sm inline-flex items-center gap-2.5 px-3.5 py-2 text-xs font-extrabold uppercase ${className}`}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        <span
          style={{ backgroundColor: "var(--brt-yellow)", borderColor: "var(--brt-border-ink)" }}
          className="brt-stamp-enter inline-block h-3 w-3 border-2"
        />
        <span
          style={{ backgroundColor: "var(--brt-cyan)", borderColor: "var(--brt-border-ink)" }}
          className="inline-block h-3 w-3 border-2"
        />
        <span
          style={{ backgroundColor: "var(--brt-coral)", borderColor: "var(--brt-border-ink)" }}
          className="inline-block h-3 w-3 border-2"
        />
      </span>
      {label ? <span style={{ fontFamily: "var(--brt-font-mono)" }}>{label}</span> : null}
    </div>
  );
}

export interface BrtCardProps extends React.HTMLAttributes<HTMLDivElement> {
  tone?: BrtTone;
  shadow?: "sm" | "md" | "lg";
  pressable?: boolean;
}

export function BrtCard({
  tone = "surface",
  shadow = "md",
  pressable = false,
  className = "",
  style,
  children,
  ...props
}: BrtCardProps) {
  const palette = TONE_STYLE_MAP[tone];
  const boxClass = pressable
    ? shadow === "lg"
      ? "brt-pressable-lg"
      : shadow === "sm"
        ? "brt-pressable-sm"
        : "brt-pressable"
    : shadow === "lg"
      ? "brt-box-lg"
      : shadow === "sm"
        ? "brt-box-sm"
        : "brt-box";

  return (
    <div
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        ...style,
      }}
      className={`rounded-[6px] ${boxClass} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

/**
 * Hard-bordered Zine Sticker Tag with optional subtle tilt.
 */
export function BrtStickerTag({
  tone = "yellow",
  tilt = "none",
  className = "",
  children,
}: {
  tone?: BrtTone;
  tilt?: "none" | "left" | "right";
  className?: string;
  children: React.ReactNode;
}) {
  const palette = TONE_STYLE_MAP[tone];
  const tiltClass = tilt === "left" ? "-rotate-2" : tilt === "right" ? "rotate-2" : "";

  return (
    <span
      style={{
        backgroundColor: palette.bg,
        color: palette.color,
        fontFamily: "var(--brt-font-mono)",
      }}
      className={`brt-box-sm inline-flex items-center gap-1.5 rounded-[3px] px-2.5 py-0.5 text-[11px] font-extrabold uppercase tracking-wider whitespace-nowrap ${tiltClass} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * High-contrast thick-bordered Neo-Brutalist input with yellow focus fill and coral error stamp.
 */
export interface BrtInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function BrtInput({ label, error, className = "", id, ...props }: BrtInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;
  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          style={{ fontFamily: "var(--brt-font-mono)" }}
          className="block text-xs font-extrabold uppercase tracking-wider text-[var(--brt-ink)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          fontFamily: "var(--brt-font-sans)",
          backgroundColor: error ? "var(--brt-coral)" : "var(--brt-surface)",
          color: error ? "var(--brt-on-pop)" : "var(--brt-ink)",
          borderRadius: "var(--brt-radius-sm)",
        }}
        className={[
          "brt-box-sm w-full min-w-0 px-3.5 py-2.5 text-sm font-semibold placeholder:text-[var(--brt-ink-muted)] transition-colors duration-75",
          "focus:bg-[var(--brt-yellow)] focus:text-[var(--brt-on-pop)] focus:placeholder:text-[var(--brt-on-pop-muted)] focus:outline-none",
          "focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--brt-cyan)]",
          "disabled:cursor-not-allowed disabled:opacity-55",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{
            backgroundColor: "var(--brt-coral)",
            color: "var(--brt-on-pop)",
            fontFamily: "var(--brt-font-mono)",
          }}
          className="brt-box-sm brt-stamp-enter flex items-start gap-1.5 rounded-[3px] px-2.5 py-1.5 text-[11px] font-extrabold"
        >
          <BrtIcon icon={AlertTriangle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

/**
 * Chunky rectangular mechanical toggle switch with zero blur.
 */
export function BrtSwitch({
  checked,
  onChange,
  ariaLabel,
  activeTone = "mint",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  activeTone?: "mint" | "yellow" | "cyan";
}) {
  const activeBg =
    activeTone === "yellow"
      ? "var(--brt-yellow)"
      : activeTone === "cyan"
        ? "var(--brt-cyan)"
        : "var(--brt-mint)";

  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? activeBg : "var(--brt-surface-alt)",
        borderRadius: "var(--brt-radius-sm)",
      }}
      className="brt-box-sm brt-focusable relative inline-flex h-7 w-13 shrink-0 cursor-pointer items-center p-0.5 transition-colors duration-75 focus-visible:outline-[3px] focus-visible:outline-offset-2 focus-visible:outline-[var(--brt-cyan)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--brt-on-pop)" : "var(--brt-ink)",
        }}
        className={`block h-5 w-5 rounded-[2px] transition-transform duration-75 ${
          checked ? "translate-x-6" : "translate-x-0"
        }`}
      />
    </button>
  );
}

/**
 * Bold Striped Progress Bar with thick ink border and tabular mono readout.
 */
export function BrtProgressBar({
  value,
  tone = "yellow",
  label,
}: {
  value: number;
  tone?: "yellow" | "cyan" | "mint" | "coral" | "violet";
  label?: string;
}) {
  const pct = Math.max(0, Math.min(100, Math.round(value)));
  const fillBg = TONE_STYLE_MAP[tone].bg;
  return (
    <div className="w-full space-y-1.5">
      {label ? (
        <div className="flex items-center justify-between gap-2 text-xs font-extrabold">
          <span className="uppercase tracking-wider">{label}</span>
          <span style={{ fontFamily: "var(--brt-font-mono)" }} className="tabular-nums">
            {pct}%
          </span>
        </div>
      ) : null}
      <div
        style={{ backgroundColor: "var(--brt-surface-alt)" }}
        className="brt-box-sm h-5 w-full overflow-hidden rounded-[4px]"
      >
        <div
          style={{ width: `${pct}%`, backgroundColor: fillBg }}
          className="brt-stripes h-full border-r-2 border-[var(--brt-border-ink)] transition-[width] duration-150"
        />
      </div>
    </div>
  );
}

/* ==========================================================================
 * Interactive Primitives Lab (Default Scene Export)
 * ========================================================================== */

export function NeoBrutalismPrimitivesDemo({ locale = "zh" }: { locale?: BrtLocale } = {}) {
  const isZh = locale === "zh";

  // 1. Shadow-Offset & Mechanical Press Tester State
  const [offsetPx, setOffsetPx] = React.useState<2 | 4 | 6 | 8>(4);
  const [borderW, setBorderW] = React.useState<2 | 3>(3);
  const [testTone, setTestTone] = React.useState<BrtTone>("yellow");
  const [radiusMode, setRadiusMode] = React.useState<"0px" | "6px" | "999px">("6px");
  const [pressSim, setPressSim] = React.useState<"rest" | "hover" | "active">("rest");
  const [livePressed, setLivePressed] = React.useState(false);
  const [copiedCss, setCopiedCss] = React.useState(false);

  // 2. Controls Kit State
  const [progress, setProgress] = React.useState(68);
  const [rawMode, setRawMode] = React.useState(true);
  const [hardBorders, setHardBorders] = React.useState(true);
  const [handleInput, setHandleInput] = React.useState("zine-club");

  // 3. Iconography Spec State
  const [strokeMode, setStrokeMode] = React.useState<"brutal" | "thin">("brutal");
  const [selectedIcon, setSelectedIcon] = React.useState("bolt");

  // 4. Mechanical Motion Lab State
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);
  const [stampIdx, setStampIdx] = React.useState(0);
  const [stampKey, setStampKey] = React.useState(0);

  const effectiveShift =
    livePressed || pressSim === "active"
      ? offsetPx
      : pressSim === "hover"
        ? Math.round(offsetPx / 2)
        : 0;
  const effectiveShadow = Math.max(0, offsetPx - effectiveShift);

  const cssSnippet = `border: ${borderW}px solid var(--brt-border-ink); box-shadow: ${effectiveShadow}px ${effectiveShadow}px 0 var(--brt-border-ink); transform: translate(${effectiveShift}px, ${effectiveShift}px);`;

  const handleCopy = () => {
    if (typeof navigator !== "undefined" && navigator.clipboard) {
      navigator.clipboard.writeText(cssSnippet).catch(() => {});
    }
    setCopiedCss(true);
    window.setTimeout(() => setCopiedCss(false), 1500);
  };

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const stamps = isZh
    ? [
        { label: "已批准 · SHIP IT!", tone: "mint" as BrtTone },
        { label: "零模糊 · 0px BLUR", tone: "yellow" as BrtTone },
        { label: "高对比 · RAW INK", tone: "cyan" as BrtTone },
        { label: "硬核加急 · P0!", tone: "coral" as BrtTone },
      ]
    : [
        { label: "APPROVED · SHIP IT!", tone: "mint" as BrtTone },
        { label: "ZERO BLUR · 4PX HARD", tone: "yellow" as BrtTone },
        { label: "RAW INK · AAA PASS", tone: "cyan" as BrtTone },
        { label: "URGENT · P0 DROP!", tone: "coral" as BrtTone },
      ];

  const currentStamp = stamps[stampIdx % stamps.length];

  const paletteSwatches: { name: string; hex: string; tone: BrtTone; role: string }[] = [
    {
      name: isZh ? "酸性黄" : "Acid Yellow",
      hex: "#ffde00",
      tone: "yellow",
      role: isZh ? "主 CTA / 焦点高亮" : "Primary CTA",
    },
    {
      name: isZh ? "电光青" : "Electric Cyan",
      hex: "#00d9ff",
      tone: "cyan",
      role: isZh ? "次操作 / 焦点框" : "Secondary / Focus",
    },
    {
      name: isZh ? "热珊瑚" : "Hot Coral",
      hex: "#ff5c5c",
      tone: "coral",
      role: isZh ? "阻断项 / 宣言" : "Blocker / Alert",
    },
    {
      name: isZh ? "薄荷绿" : "Mint Lime",
      hex: "#7bf1a8",
      tone: "mint",
      role: isZh ? "已交付 / 已付款" : "Shipped / Paid",
    },
    {
      name: isZh ? "皇家紫" : "Royal Violet",
      hex: "#a78bfa",
      tone: "violet",
      role: isZh ? "社区徽章 / 创意" : "Zine / Creator",
    },
  ];

  const specIcons = [
    { id: "bolt", label: isZh ? "闪发" : "Launch", icon: Zap, tone: "yellow" as BrtTone },
    { id: "rocket", label: isZh ? "火箭" : "Ship", icon: Rocket, tone: "cyan" as BrtTone },
    { id: "flame", label: isZh ? "热帖" : "Hot", icon: Flame, tone: "coral" as BrtTone },
    { id: "stamp", label: isZh ? "印章" : "Stamp", icon: Stamp, tone: "mint" as BrtTone },
    { id: "mega", label: isZh ? "宣言" : "Shout", icon: Megaphone, tone: "violet" as BrtTone },
    { id: "tag", label: isZh ? "定价" : "Price", icon: Tag, tone: "yellow" as BrtTone },
    { id: "term", label: isZh ? "源码" : "Code", icon: Terminal, tone: "cyan" as BrtTone },
    { id: "chat", label: isZh ? "热评" : "Reply", icon: MessageSquare, tone: "mint" as BrtTone },
  ];

  const stickerList: { kind: BrtStickerKind; label: string }[] = [
    { kind: "starburst", label: isZh ? "星爆印章" : "Starburst" },
    { kind: "bolt", label: isZh ? "硬核闪电" : "Power Bolt" },
    { kind: "megaphone", label: isZh ? "独立宣言" : "Manifesto" },
    { kind: "floppy", label: isZh ? "复古软盘" : "Raw Floppy" },
    { kind: "cursor", label: isZh ? "硬边指针" : "Snap Cursor" },
    { kind: "barcode", label: isZh ? "刊号条码" : "Issue Code" },
  ];

  return (
    <div className="brt-canvas brt-dot-grid min-h-screen w-full min-w-0 overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-6xl space-y-10">
        {/* Header */}
        <header className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div className="space-y-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <BrtStickerTag tone="yellow" tilt="left">
                TN-THEME-002 · NEO-BRUTALISM
              </BrtStickerTag>
              <BrtStickerTag tone="cyan">0px BLUR · RAW INK</BrtStickerTag>
            </div>
            <h1
              style={{ fontFamily: "var(--brt-font-display)" }}
              className="text-3xl leading-[1.08] font-extrabold tracking-tight sm:text-5xl"
            >
              {isZh ? "新粗野主义硬核原语实验室" : "Neo-Brutalism Primitives & Press Lab"}
            </h1>
            <p className="max-w-2xl text-sm font-medium leading-relaxed text-[var(--brt-ink-secondary)]">
              {isZh
                ? "2–3px 实心墨边、零模糊硬偏移阴影与机械按键物理——悬停与按下时控件沿对角线压入阴影，带来毫不妥协的平面杂志张力。"
                : "2–3px solid ink borders, zero-blur offset shadows, vivid pop stickers with #111111 ink legibility, and real press-into-shadow snap mechanics."}
            </p>
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <BrtMark className="h-10 w-10" />
          </div>
        </header>

        {/* SECTION 1: Interactive Shadow-Offset Tester (2px / 4px / 6px / 8px) */}
        <BrtCard tone="surface" shadow="lg" className="p-5 sm:p-7">
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b-2 border-[var(--brt-border-ink)] pb-4">
            <div>
              <h2
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-xl font-extrabold"
              >
                {isZh
                  ? "1. 硬阴影偏移与物理按压测试仪"
                  : "1. Shadow-Offset & Mechanical Press Tester"}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--brt-ink-secondary)]">
                {isZh
                  ? "切换 2px / 4px / 6px / 8px 偏移量并按住测试块，观察元素如何沿对角线压平阴影。"
                  : "Switch 2px / 4px / 6px / 8px offsets and physically press the specimen to see shadow collapse to 0px."}
              </p>
            </div>
            <BrtStickerTag tone="mint" tilt="right">
              {isZh ? "点击或按住右侧方块" : "PRESS THE SPECIMEN"}
            </BrtStickerTag>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Controls Column */}
            <div className="space-y-5 lg:col-span-6">
              {/* Offset Selector */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase tracking-wider"
                >
                  {isZh ? "硬阴影偏移 (Shadow Offset · 0px Blur)" : "Hard Shadow Offset (0px Blur)"}
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {([2, 4, 6, 8] as const).map((px) => (
                    <BrtButton
                      key={px}
                      size="sm"
                      shadowSize="sm"
                      variant={offsetPx === px ? "yellow" : "paper"}
                      pressed={offsetPx === px}
                      onClick={() => setOffsetPx(px)}
                    >
                      {px}px
                    </BrtButton>
                  ))}
                </div>
              </div>

              {/* Border & Radius */}
              <div className="grid gap-4 sm:grid-cols-2">
                <div className="space-y-2">
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="text-xs font-extrabold uppercase"
                  >
                    {isZh ? "墨边粗细 (Border)" : "Ink Border"}
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {([2, 3] as const).map((w) => (
                      <BrtButton
                        key={w}
                        size="sm"
                        shadowSize="sm"
                        variant={borderW === w ? "cyan" : "paper"}
                        pressed={borderW === w}
                        onClick={() => setBorderW(w)}
                      >
                        {w}px solid
                      </BrtButton>
                    ))}
                  </div>
                </div>
                <div className="space-y-2">
                  <div
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="text-xs font-extrabold uppercase"
                  >
                    {isZh ? "圆角几何 (Radius)" : "Corner Cut"}
                  </div>
                  <div className="grid grid-cols-3 gap-1.5">
                    {(["0px", "6px", "999px"] as const).map((r) => (
                      <BrtButton
                        key={r}
                        size="sm"
                        shadowSize="sm"
                        variant={radiusMode === r ? "mint" : "paper"}
                        pressed={radiusMode === r}
                        onClick={() => setRadiusMode(r)}
                      >
                        {r === "999px" ? "Pill" : r}
                      </BrtButton>
                    ))}
                  </div>
                </div>
              </div>

              {/* Pop Fill Picker */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase"
                >
                  {isZh ? "平涂色块 (Flat Pop Fill)" : "Flat Pop Fill"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["yellow", "cyan", "coral", "mint", "violet", "surface"] as BrtTone[]).map(
                    (t) => (
                      <BrtButton
                        key={t}
                        size="sm"
                        shadowSize="sm"
                        variant={t}
                        pressed={testTone === t}
                        onClick={() => setTestTone(t)}
                      >
                        {t.toUpperCase()}
                      </BrtButton>
                    )
                  )}
                </div>
              </div>

              {/* Press State Simulator */}
              <div className="space-y-2">
                <div
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="text-xs font-extrabold uppercase"
                >
                  {isZh ? "机械按压态锁定检查" : "Inspect Press Physics State"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: "rest", zh: "静置 Rest", en: "Rest" },
                      { id: "hover", zh: "悬停 Half-In", en: "Hover" },
                      { id: "active", zh: "按下 Bottom-Out", en: "Active" },
                    ] as const
                  ).map((st) => (
                    <BrtButton
                      key={st.id}
                      size="sm"
                      shadowSize="sm"
                      variant={pressSim === st.id ? "ink" : "paper"}
                      pressed={pressSim === st.id}
                      onClick={() => setPressSim(st.id)}
                    >
                      {isZh ? st.zh : st.en}
                    </BrtButton>
                  ))}
                </div>
              </div>
            </div>

            {/* Live Stage */}
            <div className="flex flex-col justify-between gap-4 rounded-[6px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-6 lg:col-span-6">
              <div className="flex min-h-[210px] items-center justify-center">
                <button
                  type="button"
                  onPointerDown={() => setLivePressed(true)}
                  onPointerUp={() => setLivePressed(false)}
                  onPointerLeave={() => setLivePressed(false)}
                  style={{
                    backgroundColor: TONE_STYLE_MAP[testTone].bg,
                    color: TONE_STYLE_MAP[testTone].color,
                    border: `${borderW}px solid var(--brt-border-ink)`,
                    borderRadius: radiusMode,
                    boxShadow: `${effectiveShadow}px ${effectiveShadow}px 0 var(--brt-border-ink)`,
                    transform: `translate(${effectiveShift}px, ${effectiveShift}px)`,
                    transition:
                      "transform 75ms cubic-bezier(0.2, 0, 0, 1), box-shadow 75ms cubic-bezier(0.2, 0, 0, 1)",
                  }}
                  className="brt-focusable flex max-w-full cursor-pointer flex-col items-center justify-center gap-1.5 px-5 py-5 text-center sm:px-8 sm:py-6"
                >
                  <div className="flex items-center gap-2">
                    <BrtIcon icon={Bolt} size="md" />
                    <span
                      style={{ fontFamily: "var(--brt-font-display)" }}
                      className="text-lg font-extrabold uppercase tracking-tight"
                    >
                      {livePressed || pressSim === "active"
                        ? isZh
                          ? "触底归零 · SNAP!"
                          : "BOTTOMED OUT!"
                        : isZh
                          ? "按住我压入阴影"
                          : "PRESS ME DOWN"}
                    </span>
                  </div>
                  <span
                    style={{ fontFamily: "var(--brt-font-mono)" }}
                    className="text-xs font-bold"
                  >
                    translate({effectiveShift}px, {effectiveShift}px) · shadow {effectiveShadow}px
                  </span>
                </button>
              </div>

              {/* Copyable CSS Strip */}
              <div className="flex min-w-0 items-center justify-between gap-2 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-surface)] px-3 py-2">
                <code
                  style={{ fontFamily: "var(--brt-font-mono)" }}
                  className="min-w-0 flex-1 truncate text-[11px] font-bold"
                >
                  {cssSnippet}
                </code>
                <BrtButton size="sm" shadowSize="sm" variant="yellow" onClick={handleCopy}>
                  <BrtIcon icon={copiedCss ? Check : Copy} size="xs" />
                  {copiedCss ? (isZh ? "已复制" : "COPIED") : isZh ? "复制" : "COPY"}
                </BrtButton>
              </div>
            </div>
          </div>
        </BrtCard>

        {/* SECTION 2: Pop-Art Sticker Palette & Interactive Controls */}
        <section className="grid gap-6 lg:grid-cols-12">
          {/* Palette Matrix */}
          <BrtCard tone="surface" className="space-y-4 p-5 sm:p-6 lg:col-span-6">
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-lg font-extrabold"
              >
                {isZh ? "2. 高饱和撞色贴纸令牌" : "2. Hard-Color Sticker Tokens"}
              </h2>
              <BrtStickerTag tone="ink">#111111 ON POP</BrtStickerTag>
            </div>
            <p className="text-xs font-medium text-[var(--brt-ink-secondary)]">
              {isZh
                ? "无论浅色还是暗色模式，高饱和色块上的文字一律锁定 #111111 黑墨，保证极高可读性。"
                : "In BOTH light and dark mode, text on vivid flat fills locks strictly to #111111 black ink."}
            </p>
            <div className="space-y-2.5">
              {paletteSwatches.map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    backgroundColor: TONE_STYLE_MAP[sw.tone].bg,
                    color: "var(--brt-on-pop)",
                  }}
                  className="brt-box-sm flex flex-wrap items-center justify-between gap-2 rounded-[4px] px-3.5 py-2.5"
                >
                  <div className="flex items-center gap-2.5">
                    <span
                      style={{
                        fontFamily: "var(--brt-font-mono)",
                        borderColor: "var(--brt-on-pop)",
                        backgroundColor: "var(--brt-chip-paper)",
                        color: "var(--brt-on-pop)",
                      }}
                      className="rounded-[2px] border-2 px-1.5 py-0.5 text-[11px] font-extrabold"
                    >
                      {sw.hex}
                    </span>
                    <span className="text-sm font-extrabold">{sw.name}</span>
                  </div>
                  <span className="text-xs font-bold">{sw.role}</span>
                </div>
              ))}
            </div>
          </BrtCard>

          {/* Controls Kit */}
          <BrtCard
            tone="surface"
            className="flex flex-col justify-between space-y-5 p-5 sm:p-6 lg:col-span-6"
          >
            <div className="flex items-center justify-between">
              <h3
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-lg font-extrabold"
              >
                {isZh ? "硬核交互控件套件" : "Tactile Brutal Controls"}
              </h3>
              <BrtStickerTag tone="coral" tilt="right">
                ZERO GRADIENT
              </BrtStickerTag>
            </div>

            <div className="flex flex-wrap gap-2.5">
              <BrtButton variant="yellow">
                <BrtIcon icon={Zap} size="xs" />
                {isZh ? "立即发布" : "Ship Now"}
              </BrtButton>
              <BrtButton variant="cyan">
                {isZh ? "查看源码" : "Inspect"}
                <BrtIcon icon={ArrowUpRight} size="xs" />
              </BrtButton>
              <BrtButton variant="coral">{isZh ? "紧急阻断" : "P0 Alert"}</BrtButton>
              <BrtButton variant="ink">{isZh ? "实心墨黑" : "Ink Action"}</BrtButton>
            </div>

            <div className="space-y-3 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-3.5">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-bold">
                  {isZh ? "强制 0px 硬阴影模式" : "Enforce 0px Blur Shadows"}
                </span>
                <BrtSwitch
                  checked={rawMode}
                  onChange={setRawMode}
                  ariaLabel="Raw mode"
                  activeTone="mint"
                />
              </div>
              <div className="flex items-center justify-between gap-3 border-t-2 border-[var(--brt-border-ink)] pt-3">
                <span className="text-sm font-bold">
                  {isZh ? "高对比粗墨描边" : "Thick 2.5px Ink Frames"}
                </span>
                <BrtSwitch
                  checked={hardBorders}
                  onChange={setHardBorders}
                  ariaLabel="Hard borders"
                  activeTone="yellow"
                />
              </div>
            </div>

            <div className="space-y-2.5">
              <BrtProgressBar
                value={progress}
                tone="mint"
                label={isZh ? "独立发行准备度" : "Launch Readiness"}
              />
              <div className="flex items-center gap-2">
                <BrtButton
                  size="sm"
                  shadowSize="sm"
                  variant="paper"
                  onClick={() => setProgress((p) => Math.max(0, p - 15))}
                >
                  -15%
                </BrtButton>
                <BrtButton
                  size="sm"
                  shadowSize="sm"
                  variant="mint"
                  onClick={() => setProgress((p) => Math.min(100, p + 15))}
                >
                  +15%
                </BrtButton>
              </div>
            </div>

            <BrtInput
              label={isZh ? "创作者短链（聚焦切换酸性黄）" : "Creator Handle (Acid Yellow Focus)"}
              value={handleInput}
              onChange={(e) => setHandleInput(e.target.value)}
              placeholder="zine-club"
            />
          </BrtCard>
        </section>

        {/* SECTION 3: 2.25px Chunky Icon Spec & 6 Zine Stickers */}
        <BrtCard tone="surface" className="space-y-5 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-xl font-extrabold"
              >
                {isZh
                  ? "3. 2.25px 粗犷图标规范与 6 枚印刷贴纸"
                  : "3. Chunky 2.25px Icons & Zine Spot Stickers"}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--brt-ink-secondary)]">
                {isZh
                  ? "与 2.5px 边框匹配的 2.25px 粗描边图标，拒绝纤细发丝线在厚框内失重。"
                  : "Calibrated 2.25px strokes lock visual weight with thick 2.5px ink frames."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <BrtButton
                size="sm"
                shadowSize="sm"
                variant={strokeMode === "brutal" ? "yellow" : "paper"}
                pressed={strokeMode === "brutal"}
                onClick={() => setStrokeMode("brutal")}
              >
                2.25px {isZh ? "标准粗野" : "Brutal Bold"}
              </BrtButton>
              <BrtButton
                size="sm"
                shadowSize="sm"
                variant={strokeMode === "thin" ? "coral" : "paper"}
                pressed={strokeMode === "thin"}
                onClick={() => setStrokeMode("thin")}
              >
                1.25px {isZh ? "过细对比" : "Too Thin"}
              </BrtButton>
            </div>
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 lg:col-span-7">
              {specIcons.map((item) => {
                const active = selectedIcon === item.id;
                const pal = active ? TONE_STYLE_MAP[item.tone] : TONE_STYLE_MAP.paper;
                return (
                  <button
                    key={item.id}
                    type="button"
                    data-pressed={active ? "true" : undefined}
                    onClick={() => setSelectedIcon(item.id)}
                    style={{ backgroundColor: pal.bg, color: pal.color }}
                    className="brt-pressable-sm brt-focusable flex cursor-pointer flex-col items-center gap-2 rounded-[4px] p-3.5"
                  >
                    <BrtIcon
                      icon={item.icon}
                      size="lg"
                      strokeWidth={strokeMode === "brutal" ? 2.25 : 1.25}
                    />
                    <span className="text-xs font-extrabold uppercase">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="rounded-[6px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-4 lg:col-span-5">
              <div
                style={{ fontFamily: "var(--brt-font-mono)" }}
                className="mb-3 flex items-center gap-1.5 text-xs font-extrabold uppercase"
              >
                <BrtIcon icon={Hash} size="xs" />
                {isZh ? "6 枚 Clean-Room 杂志贴纸" : "6 Clean-Room Zine Stickers"}
              </div>
              <div className="grid grid-cols-3 gap-3">
                {stickerList.map((st) => (
                  <div
                    key={st.kind}
                    className="flex flex-col items-center gap-1.5 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-surface)] p-2.5 text-center"
                  >
                    <BrtSticker kind={st.kind} className="h-11 w-11" />
                    <span className="text-[11px] font-extrabold">{st.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </BrtCard>

        {/* SECTION 4: Zero-Ease Mechanical Step/Snap Motion Lab */}
        <BrtCard tone="surface" className="space-y-5 p-5 sm:p-7">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--brt-font-display)" }}
                className="text-xl font-extrabold"
              >
                {isZh
                  ? "4. 机械压印与阶跃动效赛道"
                  : "4. Zero-Ease Mechanical Step & Snap Motion Lab"}
              </h2>
              <p className="mt-1 text-xs font-medium text-[var(--brt-ink-secondary)]">
                {isZh
                  ? "杜绝绵软 600ms 缓动与果冻回弹——像机械键盘轴体和橡皮图章一样瞬间落位。"
                  : "Banish floaty 600ms fades—snap like mechanical switches and stepped rubber stamps."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <BrtButton
                size="sm"
                shadowSize="sm"
                variant={slowMo ? "cyan" : "paper"}
                pressed={slowMo}
                onClick={() => setSlowMo((s) => !s)}
              >
                {slowMo ? "0.35× SLOW-MO ON" : "0.35× SLOW-MO"}
              </BrtButton>
              <BrtButton size="sm" shadowSize="sm" variant="yellow" onClick={replayRace}>
                <BrtIcon icon={RotateCcw} size="xs" />
                {isZh ? "重播赛道" : "REPLAY"}
              </BrtButton>
            </div>
          </div>

          <div className="grid gap-5 lg:grid-cols-12">
            {/* Motion Tracks */}
            <div key={raceRun} className="space-y-3 lg:col-span-7">
              {[
                {
                  name: isZh
                    ? "机械按键落位 (--brt-ease-snap)"
                    : "Mechanical Press Snap (--brt-ease-snap)",
                  meta: "75ms · cubic-bezier(0.2, 0, 0, 1)",
                  dur: 75,
                  ease: "cubic-bezier(0.2, 0, 0, 1)",
                  bg: "var(--brt-yellow)",
                },
                {
                  name: isZh
                    ? "印章三阶步进 (--brt-ease-step)"
                    : "Rubber Stamp Step (--brt-ease-step)",
                  meta: "220ms · steps(4, end)",
                  dur: 220,
                  ease: "steps(4, end)",
                  bg: "var(--brt-cyan)",
                },
                {
                  name: isZh ? "海报横幅匀速 (Linear Ticker)" : "Manifesto Marquee (Linear)",
                  meta: "420ms · linear",
                  dur: 420,
                  ease: "linear",
                  bg: "var(--brt-mint)",
                },
              ].map((tr) => (
                <div
                  key={tr.name}
                  className="space-y-1.5 rounded-[4px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-extrabold">{tr.name}</span>
                    <span
                      style={{ fontFamily: "var(--brt-font-mono)" }}
                      className="text-[11px] font-bold text-[var(--brt-ink-muted)]"
                    >
                      {tr.meta}
                    </span>
                  </div>
                  <div className="relative h-8 w-full overflow-hidden rounded-[3px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-surface)] p-0.5">
                    <div
                      style={{
                        transitionProperty: "transform",
                        transitionDuration: `${tr.dur * (slowMo ? 3.2 : 1)}ms`,
                        transitionTimingFunction: tr.ease,
                        transform: raceOn ? "translateX(calc(100% - 34px))" : "translateX(0%)",
                      }}
                      className="h-full w-full"
                    >
                      <span
                        style={{ backgroundColor: tr.bg, borderColor: "var(--brt-on-pop)" }}
                        className="block h-full w-8 rounded-[2px] border-2"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive Stamp Slammer */}
            <div className="flex flex-col items-center justify-center gap-4 rounded-[6px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-6 text-center lg:col-span-5">
              <div
                key={stampKey}
                style={{
                  backgroundColor: TONE_STYLE_MAP[currentStamp.tone].bg,
                  color: "var(--brt-on-pop)",
                  fontFamily: "var(--brt-font-mono)",
                }}
                className="brt-box brt-stamp-enter rounded-[4px] px-4 py-2.5 text-sm font-extrabold uppercase tracking-wider"
              >
                {currentStamp.label}
              </div>
              <BrtButton
                variant="coral"
                size="md"
                onClick={() => {
                  setStampIdx((i) => i + 1);
                  setStampKey((k) => k + 1);
                }}
              >
                <BrtIcon icon={Sparkles} size="sm" />
                {isZh ? "敲击盖章 (steps 步进)" : "SLAM INK STAMP"}
              </BrtButton>
              <span className="text-xs font-bold text-[var(--brt-ink-muted)]">
                {isZh ? "无回弹 · 140ms 阶跃定格" : "Zero overshoot · 140ms stepped settle"}
              </span>
            </div>
          </div>

          {/* Boundary States: Loading, Coral Validation & Disabled */}
          <div className="grid gap-4 rounded-[6px] border-2 border-[var(--brt-border-ink)] bg-[var(--brt-bg)] p-4 sm:grid-cols-2 sm:p-5">
            <div className="min-w-0 space-y-3">
              <div
                style={{ fontFamily: "var(--brt-font-mono)" }}
                className="text-xs font-extrabold uppercase text-[var(--brt-ink)]"
              >
                {isZh ? "机械加载块、禁用态与焦点环" : "STEPPED LOADING, DISABLED & FOCUS RING"}
              </div>
              <div className="flex flex-wrap items-center gap-2.5">
                <BrtButton variant="yellow" size="sm" shadowSize="sm" loading>
                  {isZh ? "盖章结算中..." : "SETTLING..."}
                </BrtButton>
                <BrtButton variant="paper" size="sm" shadowSize="sm" disabled>
                  {isZh ? "已冻结" : "FROZEN"}
                </BrtButton>
              </div>
              <BrtSpinner label={isZh ? "正在校对分账单据..." : "VERIFYING PAYOUT LEDGER..."} />
            </div>
            <div className="min-w-0">
              <BrtInput
                label={isZh ? "热珊瑚表单报错示例" : "HOT CORAL VALIDATION SPECIMEN"}
                defaultValue="broken-email"
                error={
                  isZh
                    ? "请输入有效创作者邮箱（含 @ 与域名）。"
                    : "ENTER A VALID CREATOR EMAIL WITH @ AND DOMAIN."
                }
              />
            </div>
          </div>

          {/* Do / Don't Guardrails */}
          <div className="grid gap-4 text-xs sm:grid-cols-2">
            <div
              style={{ backgroundColor: "var(--brt-mint)", color: "var(--brt-on-pop)" }}
              className="brt-box-sm space-y-1 rounded-[4px] p-4"
            >
              <div className="flex items-center gap-1.5 font-extrabold uppercase">
                <BrtIcon icon={Layers} size="xs" />
                {isZh ? "✓ 新粗野主义铁律 (DO)" : "✓ NEO-BRUTALIST LAW (DO)"}
              </div>
              <p className="font-semibold leading-relaxed">
                {isZh
                  ? "使用 2–3px 实线粗墨框 + 0px 模糊硬偏移阴影；按压时位移直接压入阴影；65% 以上留给暖米白或漫画炭黑基底，高饱和色块统一配 --brt-on-pop 黑墨字。"
                  : "Use 2–3px solid ink borders + 0px blur shadows, translate press states directly into the shadow, anchor 65%+ on cream/charcoal, and lock --brt-on-pop ink on vivid fills."}
              </p>
            </div>
            <div
              style={{ backgroundColor: "var(--brt-coral)", color: "var(--brt-on-pop)" }}
              className="brt-box-sm space-y-1 rounded-[4px] p-4"
            >
              <div className="font-extrabold uppercase">
                {isZh ? "✕ 严禁视觉退化 (DON'T)" : "✕ BANNED SLOP (DON'T)"}
              </div>
              <p className="font-semibold leading-relaxed">
                {isZh
                  ? "严禁添加高斯模糊投影或毛玻璃，严禁在黄色/薄荷绿上写白字，严禁让斜角贴纸或跑马灯撑出 390px 移动端水平滚动条。"
                  : "Never add blurred drop shadows or frosted glass, never put white text on Acid Yellow or Mint, and never let tilted stickers overflow 390px mobile width."}
              </p>
            </div>
          </div>
        </BrtCard>
      </div>
    </div>
  );
}

export default NeoBrutalismPrimitivesDemo;
