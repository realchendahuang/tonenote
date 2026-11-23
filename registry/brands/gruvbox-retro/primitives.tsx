import {
  AlertCircle,
  Check,
  Code2,
  Disc,
  Flame,
  Layers,
  Play,
  Radio,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
  Wrench,
} from "lucide-react";
import * as React from "react";

export type GvxLocale = "zh" | "en";
export type GvxGrooveId = "orange" | "yellow" | "olive" | "aqua";
export type GvxIconSize = "xs" | "sm" | "md" | "lg";

export type GvxSyntaxTone =
  | "plain"
  | "orange"
  | "yellow"
  | "olive"
  | "aqua"
  | "blue"
  | "purple"
  | "red"
  | "muted"
  | "accent";

export interface GvxCodeToken {
  text: string;
  tone?: GvxSyntaxTone;
}

export interface GvxCodeLine {
  tokens: GvxCodeToken[];
}

export function gvxGrooveClass(groove: GvxGrooveId): string {
  return `gvx-accent-${groove}`;
}

/**
 * Clean-room dual-spool retro cassette emblem for GrooveTape Studio.
 */
export function GvxReelMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="5"
        width="32"
        height="26"
        rx="4"
        fill="var(--gvx-bg-surface)"
        stroke="var(--gvx-border-strong)"
        strokeWidth="1.7"
      />
      <rect x="4" y="7" width="28" height="3" rx="1" fill="var(--gvx-accent)" />
      <circle
        cx="12.5"
        cy="19"
        r="4.2"
        fill="var(--gvx-bg-recess)"
        stroke="var(--gvx-yellow)"
        strokeWidth="1.6"
      />
      <circle
        cx="23.5"
        cy="19"
        r="4.2"
        fill="var(--gvx-bg-recess)"
        stroke="var(--gvx-olive)"
        strokeWidth="1.6"
      />
      <circle cx="12.5" cy="19" r="1.4" fill="var(--gvx-ink)" />
      <circle cx="23.5" cy="19" r="1.4" fill="var(--gvx-ink)" />
      <path d="M11 27.5H25" stroke="var(--gvx-aqua)" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

/**
 * Iconic 1970s 4-color retro cassette stripe rule.
 */
export function GvxStripeRule({ className = "" }: { className?: string }) {
  return (
    <div
      className={`grid h-1.5 w-full grid-cols-4 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      <span style={{ backgroundColor: "var(--gvx-red)" }} />
      <span style={{ backgroundColor: "var(--gvx-orange)" }} />
      <span style={{ backgroundColor: "var(--gvx-yellow)" }} />
      <span style={{ backgroundColor: "var(--gvx-olive)" }} />
    </div>
  );
}

const GVX_ICON_SPEC: Record<GvxIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.9 },
  sm: { px: 16, stroke: 1.8 },
  md: { px: 18, stroke: 1.8 },
  lg: { px: 22, stroke: 1.7 },
};

export function GvxIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GvxIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GVX_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function GvxLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`gvx-mono inline-flex items-center gap-2 text-xs text-[var(--gvx-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`gvx-reel-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="2.4"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface GvxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "orange" | "yellow" | "olive" | "aqua" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function GvxButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: GvxButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<GvxButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--gvx-accent-fill)] bg-[var(--gvx-accent-fill)] text-[var(--gvx-on-accent)] hover:opacity-92",
    orange:
      "border border-[var(--gvx-orange-fill)] bg-[var(--gvx-orange-fill)] text-[var(--gvx-on-orange)] hover:opacity-92",
    yellow:
      "border border-[var(--gvx-yellow-fill)] bg-[var(--gvx-yellow-fill)] text-[var(--gvx-on-yellow)] hover:opacity-92",
    olive:
      "border border-[var(--gvx-olive-fill)] bg-[var(--gvx-olive-fill)] text-[var(--gvx-on-olive)] hover:opacity-92",
    aqua: "border border-[var(--gvx-aqua-fill)] bg-[var(--gvx-aqua-fill)] text-[var(--gvx-on-aqua)] hover:opacity-92",
    surface:
      "border border-[var(--gvx-border-strong)] bg-[var(--gvx-bg-surface)] text-[var(--gvx-ink)] hover:border-[var(--gvx-accent)] hover:text-[var(--gvx-accent-text)]",
    outline:
      "border border-[var(--gvx-border-strong)] bg-transparent text-[var(--gvx-ink)] hover:border-[var(--gvx-accent)] hover:text-[var(--gvx-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--gvx-radius-ctrl)",
        boxShadow: "var(--gvx-shadow-key)",
      }}
      className={[
        "gvx-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap active:translate-y-[1px]",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GvxLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function GvxBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "orange" | "yellow" | "olive" | "aqua" | "blue" | "red" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--gvx-accent)",
      backgroundColor: "var(--gvx-accent-soft)",
      color: "var(--gvx-accent-text)",
    },
    orange: {
      borderColor: "var(--gvx-orange)",
      backgroundColor: "var(--gvx-orange-soft)",
      color: "var(--gvx-orange-text)",
    },
    yellow: {
      borderColor: "var(--gvx-yellow)",
      backgroundColor: "var(--gvx-yellow-soft)",
      color: "var(--gvx-yellow-text)",
    },
    olive: {
      borderColor: "var(--gvx-olive)",
      backgroundColor: "var(--gvx-olive-soft)",
      color: "var(--gvx-olive-text)",
    },
    aqua: {
      borderColor: "var(--gvx-aqua)",
      backgroundColor: "var(--gvx-aqua-soft)",
      color: "var(--gvx-aqua-text)",
    },
    blue: {
      borderColor: "var(--gvx-blue)",
      backgroundColor: "var(--gvx-blue-soft)",
      color: "var(--gvx-blue-text)",
    },
    red: {
      borderColor: "var(--gvx-red)",
      backgroundColor: "var(--gvx-red-soft)",
      color: "var(--gvx-red-text)",
    },
    muted: {
      borderColor: "var(--gvx-border-strong)",
      backgroundColor: "var(--gvx-bg-surface)",
      color: "var(--gvx-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--gvx-radius-ctrl)", ...toneStyles[tone] }}
      className={`gvx-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-bold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface GvxInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function GvxInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: GvxInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="gvx-mono mb-1.5 block text-[10px] font-bold tracking-[0.08em] uppercase text-[var(--gvx-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--gvx-red)" : "var(--gvx-border-strong)",
          backgroundColor: "var(--gvx-bg-recess)",
          color: "var(--gvx-ink)",
          borderRadius: "var(--gvx-radius-ctrl)",
        }}
        className={[
          "gvx-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--gvx-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "gvx-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--gvx-red-text)]"
        >
          <GvxIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--gvx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function GvxToggle({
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
        borderColor: checked ? "var(--gvx-accent)" : "var(--gvx-border-strong)",
        backgroundColor: checked ? "var(--gvx-accent-soft)" : "var(--gvx-bg-recess)",
        borderRadius: "var(--gvx-radius-pill)",
      }}
      className="gvx-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--gvx-accent-fill)" : "var(--gvx-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--gvx-dur-click) var(--gvx-ease-tactile)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function GvxTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; count?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--gvx-border)",
        backgroundColor: "var(--gvx-bg-surface)",
        borderRadius: "var(--gvx-radius-card)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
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
              backgroundColor: active ? "var(--gvx-accent-fill)" : "transparent",
              color: active ? "var(--gvx-on-accent)" : "var(--gvx-ink-sub)",
              borderRadius: "var(--gvx-radius-ctrl)",
            }}
            className="gvx-transition gvx-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-bold whitespace-nowrap hover:text-[var(--gvx-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-80">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const GROOVE_OPTIONS: {
  id: GvxGrooveId;
  zh: string;
  en: string;
  dotVar: string;
}[] = [
  { id: "orange", zh: "焦橙", en: "Orange", dotVar: "var(--gvx-orange)" },
  { id: "yellow", zh: "芥末黄", en: "Mustard", dotVar: "var(--gvx-yellow)" },
  { id: "olive", zh: "橄榄绿", en: "Olive", dotVar: "var(--gvx-olive)" },
  { id: "aqua", zh: "苔原青", en: "Aqua", dotVar: "var(--gvx-aqua)" },
];

export function GvxGroovePicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: GvxGrooveId;
  onChange: (next: GvxGrooveId) => void;
  locale?: GvxLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 Gruvbox 复古槽带主色" : "Select Gruvbox retro accent"}
      style={{
        borderColor: "var(--gvx-border)",
        backgroundColor: "var(--gvx-bg-surface)",
        borderRadius: "var(--gvx-radius-card)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {GROOVE_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--gvx-bg-card)" : "transparent",
              borderColor: active ? opt.dotVar : "transparent",
              color: active ? "var(--gvx-ink)" : "var(--gvx-ink-muted)",
              borderRadius: "var(--gvx-radius-ctrl)",
            }}
            className="gvx-transition gvx-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-bold whitespace-nowrap hover:text-[var(--gvx-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--gvx-accent)]"
          >
            <span
              style={{ backgroundColor: opt.dotVar }}
              className="h-2.5 w-2.5 shrink-0 rounded-full"
              aria-hidden="true"
            />
            <span>{isZh ? opt.zh : opt.en}</span>
          </button>
        );
      })}
    </div>
  );
}

const GVX_SYNTAX_COLOR: Record<GvxSyntaxTone, string> = {
  plain: "var(--gvx-ink)",
  orange: "var(--gvx-orange-text)",
  yellow: "var(--gvx-yellow-text)",
  olive: "var(--gvx-olive-text)",
  aqua: "var(--gvx-aqua-text)",
  blue: "var(--gvx-blue-text)",
  purple: "var(--gvx-purple-text)",
  red: "var(--gvx-red-text)",
  muted: "var(--gvx-ink-muted)",
  accent: "var(--gvx-accent-text)",
};

export function GvxTapeBuffer({
  filename,
  vimMode = "NORMAL",
  badge,
  lines,
  showLineNumbers = true,
  footerText,
  className = "",
}: {
  filename: string;
  vimMode?: "NORMAL" | "INSERT" | "VISUAL" | "COMMAND";
  badge?: string;
  lines: GvxCodeLine[];
  showLineNumbers?: boolean;
  footerText?: string;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--gvx-border-strong)",
        backgroundColor: "var(--gvx-bg-card)",
        borderRadius: "var(--gvx-radius-card)",
        boxShadow: "var(--gvx-shadow-key)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <GvxStripeRule />
      <div
        style={{
          borderColor: "var(--gvx-border)",
          backgroundColor: "var(--gvx-bg-hard)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2"
      >
        <span className="gvx-mono truncate text-xs font-bold text-[var(--gvx-ink)]">
          {filename}
        </span>
        {badge ? (
          <span className="gvx-mono text-[10px] font-bold uppercase text-[var(--gvx-accent-text)]">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="overflow-x-auto px-4 py-3.5">
        <pre className="gvx-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="flex">
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--gvx-ink-muted)]">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} style={{ color: GVX_SYNTAX_COLOR[tok.tone ?? "plain"] }}>
                    {tok.text}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
      </div>

      {/* Authentic Vim Statusline Footer */}
      <div
        style={{
          borderColor: "var(--gvx-border)",
          backgroundColor: "var(--gvx-bg-hard)",
        }}
        className="gvx-mono flex flex-wrap items-center justify-between gap-2 border-t text-[10px]"
      >
        <div className="flex items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--gvx-accent-fill)",
              color: "var(--gvx-on-accent)",
            }}
            className="px-2.5 py-1 font-bold tracking-[0.08em]"
          >
            {vimMode}
          </span>
          <span className="text-[var(--gvx-ink-sub)]">{footerText ?? "utf-8 · unix"}</span>
        </div>
        <div className="flex items-center gap-2 pr-3 text-[var(--gvx-ink-muted)]">
          <span>LN {lines.length}:1</span>
          <span className="gvx-cursor-block inline-block h-2.5 w-1.5 bg-[var(--gvx-accent-fill)]" />
        </div>
      </div>
    </div>
  );
}

/**
 * Interactive Primitives Lab for Gruvbox Retro (TN-BRAND-122).
 */
export function GruvboxRetroPrimitivesDemo({ locale = "zh" }: { locale?: GvxLocale } = {}) {
  const isZh = locale === "zh";
  const [groove, setGroove] = React.useState<GvxGrooveId>("orange");
  const [showLines, setShowLines] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionStep, setMotionStep] = React.useState(0);
  const [tapeCode, setTapeCode] = React.useState("GVX-C90-HARD");
  const [tapeErr, setTapeErr] = React.useState("");

  const SAMPLE_VIM: GvxCodeLine[] = [
    { tokens: [{ text: "-- GrooveTape Studio · gruvbox.nvim config", tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "aqua" },
        { text: "(", tone: "plain" },
        { text: '"gruvbox"', tone: "olive" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "yellow" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  contrast", tone: "blue" },
        { text: " = ", tone: "muted" },
        { text: '"medium"', tone: "olive" },
        { text: ",  -- #282828 / #fbf1c7", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  accent", tone: "blue" },
        { text: "   = ", tone: "muted" },
        { text: `"${groove}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  bold", tone: "blue" },
        { text: "     = ", tone: "muted" },
        { text: "true", tone: "purple" },
        { text: ", ", tone: "muted" },
        { text: "italic", tone: "blue" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "purple" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const SWATCHES = [
    {
      token: "--gvx-bg",
      label: isZh ? "炭土暗底 / 新闻纸浅底" : "Charcoal BG0 / Newsprint BG0",
      hex: "#282828 / #FBF1C7",
      ratio: "10.67:1 / 12.99:1",
    },
    {
      token: "--gvx-bg-surface",
      label: isZh ? "BG1 机壳槽面" : "BG1 Hardware Surface",
      hex: "#3C3836 / #F2E5BC",
      ratio: "8.15:1 / 11.73:1",
    },
    {
      token: "--gvx-orange-fill",
      label: isZh ? "焦橙 Burnt Orange" : "Burnt Orange",
      hex: "#FE8019 / #A33603",
      ratio: "7.22:1 / 6.00:1",
    },
    {
      token: "--gvx-yellow-fill",
      label: isZh ? "芥末黄 Mustard" : "Retro Mustard",
      hex: "#FABD2F / #805200",
      ratio: "10.42:1 / 5.92:1",
    },
    {
      token: "--gvx-olive-fill",
      label: isZh ? "橄榄绿 Olive" : "Groove Olive",
      hex: "#B8BB26 / #545B07",
      ratio: "8.90:1 / 6.45:1",
    },
    {
      token: "--gvx-aqua-fill",
      label: isZh ? "苔原青 Aqua" : "Tundra Aqua",
      hex: "#8EC07C / #2C6648",
      ratio: "8.56:1 / 5.99:1",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "click",
      label: isZh ? "机械键帽按压 (100ms)" : "Mechanical Keycap Snap (100ms)",
      spec: "100ms · --gvx-dur-click · tactile ease",
      durationMs: 100 * slowFactor,
      color: "var(--gvx-accent-fill)",
    },
    {
      id: "groove",
      label: isZh ? "四色槽带切色 (180ms)" : "Groove Accent Re-Tint (180ms)",
      spec: "180ms · --gvx-dur-groove · zero bounce",
      durationMs: 180 * slowFactor,
      color: "var(--gvx-yellow-fill)",
    },
    {
      id: "reel",
      label: isZh ? "磁带库提示浮现 (300ms)" : "Vault Banner Settle (300ms)",
      spec: "300ms · translateY(4px -> 0)",
      durationMs: 300 * slowFactor,
      color: "var(--gvx-olive-fill)",
    },
  ];

  const validateTape = () => {
    if (!tapeCode.trim().startsWith("GVX-")) {
      setTapeErr(
        isZh ? "磁带编号必须以 GVX- 开头（如 GVX-C90-HARD）。" : "Tape ID must start with GVX-."
      );
    } else {
      setTapeErr("");
    }
  };

  return (
    <div className={`gvx-root ${gvxGrooveClass(groove)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <GvxBadge tone="accent">
                <GvxIcon icon={Disc} size="xs" />
                <span>TN-BRAND-122</span>
              </GvxBadge>
              <GvxBadge tone="muted">
                <GvxIcon icon={Terminal} size="xs" />
                <span>70S GROOVE · 4PX BEVEL</span>
              </GvxBadge>
            </div>
            <GvxGroovePicker value={groove} onChange={setGroove} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--gvx-border)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <h1 className="gvx-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.08] font-bold text-[var(--gvx-ink)]">
                {isZh ? "复古槽带暖调 · 原语实验室" : "Gruvbox Retro · Primitives Lab"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[var(--gvx-ink-sub)]">
                {isZh
                  ? "以 1970 年代模拟音箱与复古磁带机为灵感，融合 #282828 炭土暗底、#FBF1C7 暖新闻纸、四色复古条纹与 2px 机械键帽按压立体感。"
                  : "Channeling 1970s hi-fi studio warmth through #282828 charcoal earth, #FBF1C7 warm newsprint, 4-stripe cassette motifs, and 2px beveled mechanical controls."}
              </p>
            </div>
            <div className="flex min-w-0 items-center gap-3 md:col-span-4 md:justify-end">
              <GvxReelMark className="h-10 w-10" />
              <div className="gvx-mono text-[11px] text-[var(--gvx-ink-muted)]">
                <div>{isZh ? "胶盘工坊 · GrooveTape" : "GrooveTape Studio"}</div>
                <div className="font-bold text-[var(--gvx-accent-text)]">
                  GROOVE: {groove.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Swatch Ledger */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                01 · EARTH & NEWSPRINT PALETTE
              </div>
              <h2 className="gvx-display mt-1 text-2xl font-bold text-[var(--gvx-ink)]">
                {isZh ? "炭土与新闻纸双模式色板" : "Charcoal & Newsprint Swatch Ledger"}
              </h2>
            </div>
            <GvxBadge tone="olive">
              <GvxIcon icon={Check} size="xs" />
              <span>WCAG 2.1 AA ≥ 4.5:1</span>
            </GvxBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div key={sw.token} className="gvx-card flex min-w-0 items-center gap-3.5 p-4">
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--gvx-border-strong)",
                    borderRadius: "var(--gvx-radius-ctrl)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-bold text-[var(--gvx-ink)]">{sw.label}</div>
                  <div className="gvx-mono mt-0.5 truncate text-[11px] text-[var(--gvx-accent-text)]">
                    {sw.token}
                  </div>
                  <div className="gvx-mono mt-0.5 flex flex-wrap justify-between gap-1 text-[10px] text-[var(--gvx-ink-muted)]">
                    <span>{sw.hex}</span>
                    <span>{sw.ratio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Buffer & Controls */}
        <section className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                02 · VIM TAPE BUFFER
              </div>
              <label className="gvx-mono inline-flex items-center gap-2 text-[11px] text-[var(--gvx-ink-sub)]">
                <span>{isZh ? "行号槽" : "Line Numbers"}</span>
                <GvxToggle
                  checked={showLines}
                  onChange={setShowLines}
                  ariaLabel={isZh ? "切换行号显示" : "Toggle line numbers"}
                />
              </label>
            </div>
            <GvxTapeBuffer
              filename="~/.config/nvim/lua/groovetape.lua"
              vimMode="NORMAL"
              badge={`GROOVE · ${groove.toUpperCase()}`}
              lines={SAMPLE_VIM}
              showLineNumbers={showLines}
              footerText="lua · fira-code · aa-verified"
            />
          </div>

          <div className="gvx-card flex min-w-0 flex-col justify-between gap-5 p-5 lg:col-span-5">
            <div>
              <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                03 · 7-STATE HARDWARE CONTROLS
              </div>
              <h3 className="gvx-display mt-1 text-xl font-bold text-[var(--gvx-ink)]">
                {isZh ? "键帽按钮与表单校验" : "Keycap Buttons & Validation"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <GvxButton variant="accent" size="sm">
                  <GvxIcon icon={Flame} size="xs" />
                  <span>{isZh ? "写入磁带" : "Write Tape"}</span>
                </GvxButton>
                <GvxButton variant="surface" size="sm">
                  {isZh ? "机壳键" : "Surface"}
                </GvxButton>
                <GvxButton variant="outline" size="sm">
                  {isZh ? "线框键" : "Outline"}
                </GvxButton>
                <GvxButton variant="accent" size="sm" loading>
                  {isZh ? "卷带中" : "Reeling"}
                </GvxButton>
                <GvxButton variant="surface" size="sm" disabled>
                  {isZh ? "锁定" : "Locked"}
                </GvxButton>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <GvxBadge tone="orange">ORANGE</GvxBadge>
                <GvxBadge tone="yellow">MUSTARD</GvxBadge>
                <GvxBadge tone="olive">OLIVE</GvxBadge>
                <GvxBadge tone="aqua">AQUA</GvxBadge>
                <GvxBadge tone="blue">BLUE</GvxBadge>
                <GvxBadge tone="red">ALERT</GvxBadge>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--gvx-border)] pt-4">
              <GvxInput
                label={isZh ? "磁带预设编号 (校验演示)" : "Tape Preset Serial (Validation)"}
                value={tapeCode}
                onChange={(e) => {
                  setTapeCode(e.target.value);
                  if (tapeErr) setTapeErr("");
                }}
                error={tapeErr}
                hint={
                  isZh
                    ? "需以 GVX- 开头；可点击下方按钮预览错误态"
                    : "Must begin with GVX-; trigger error below to inspect alert role"
                }
                mono
              />
              <div className="flex flex-wrap gap-2">
                <GvxButton size="sm" variant="olive" onClick={validateTape}>
                  <GvxIcon icon={Check} size="xs" />
                  <span>{isZh ? "校验编号" : "Verify ID"}</span>
                </GvxButton>
                <GvxButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setTapeCode("BAD-TAPE");
                    setTapeErr(
                      isZh
                        ? "磁带编号必须以 GVX- 开头（如 GVX-C90-HARD）。"
                        : "Tape ID must start with GVX-."
                    );
                  }}
                >
                  {isZh ? "模拟报错" : "Trigger Error"}
                </GvxButton>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Motion & Icons */}
        <section className="gvx-card p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="gvx-mono text-[10px] font-bold tracking-[0.12em] uppercase text-[var(--gvx-accent-text)]">
                04 · TACTILE DETENT MOTION & 1.8PX HARDWARE ICONS
              </div>
              <h2 className="gvx-display mt-1 text-2xl font-bold text-[var(--gvx-ink)]">
                {isZh ? "机械触感阻尼与图标标尺" : "Mechanical Detent Motion & Icon Scale"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <GvxButton
                size="sm"
                variant="surface"
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <GvxIcon icon={Sliders} size="xs" />
                <span>{slowFactor === 1 ? "1×" : "0.5× SLOW"}</span>
              </GvxButton>
              <GvxButton size="sm" variant="accent" onClick={() => setMotionStep((n) => n + 1)}>
                <GvxIcon icon={motionStep % 2 === 0 ? Play : RotateCcw} size="xs" />
                <span>{isZh ? "触发回弹" : "Run Detent"}</span>
              </GvxButton>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            {MOTION_TRACKS.map((track) => {
              const moved = motionStep % 2 === 1;
              return (
                <div key={track.id} className="gvx-deck p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-bold text-[var(--gvx-ink)]">{track.label}</span>
                    <span className="gvx-mono text-[11px] text-[var(--gvx-ink-muted)]">
                      {track.spec}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--gvx-bg-recess)",
                      borderRadius: "var(--gvx-radius-ctrl)",
                    }}
                    className="h-3 w-full overflow-hidden border border-[var(--gvx-border)]"
                  >
                    <div
                      style={{
                        width: moved ? "86%" : "20%",
                        backgroundColor: track.color,
                        transition: `width ${track.durationMs}ms var(--gvx-ease-tactile)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--gvx-border)] pt-5 sm:grid-cols-2">
            <div className="gvx-deck min-w-0 p-4">
              <div className="gvx-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-bold text-[var(--gvx-olive-text)]">
                <GvxIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "暖调纪律 · DO" : "RETRO GROOVE · DO"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--gvx-ink-sub)]">
                {isZh
                  ? "严守炭土与暖新闻纸底板、4px 硬件倒角与 2px 底部按压阴影；在浅色新闻纸上统一通过 --gvx-*-text 输出 AA 校核焦橙与深橄榄墨。"
                  : "Keep every surface inside the charcoal-earth and warm-newsprint spectrum with 4px hardware bevels and AA-calibrated -text tokens."}
              </p>
            </div>
            <div className="gvx-deck min-w-0 p-4">
              <div className="gvx-mono mb-2 flex items-center justify-between text-[11px] font-bold text-[var(--gvx-ink)]">
                <span>{isZh ? "1.8PX 模拟图标" : "1.8PX ANALOG ICONS"}</span>
                <span className="text-[var(--gvx-ink-muted)]">lucide-react</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5 text-[var(--gvx-accent-text)]">
                {[Disc, Radio, Flame, Code2, Terminal, Layers, Wrench, Sliders].map((Ic, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: "var(--gvx-bg-card)",
                      borderColor: "var(--gvx-border-strong)",
                      borderRadius: "var(--gvx-radius-ctrl)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center border"
                  >
                    <GvxIcon icon={Ic} size="sm" />
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default GruvboxRetroPrimitivesDemo;
