import {
  AlertCircle,
  BookMarked,
  Check,
  Code2,
  Coffee,
  Command,
  Cpu,
  FileCode2,
  FolderGit2,
  GitBranch,
  Layers,
  Palette,
  Play,
  RotateCcw,
  Settings2,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type CtpLocale = "zh" | "en";
export type CtpAccentId = "mauve" | "peach" | "sapphire" | "green";
export type CtpIconSize = "xs" | "sm" | "md" | "lg";

export type CtpSyntaxTone =
  | "plain"
  | "mauve"
  | "peach"
  | "sapphire"
  | "green"
  | "yellow"
  | "lavender"
  | "muted"
  | "accent";

export interface CtpCodeToken {
  text: string;
  tone?: CtpSyntaxTone;
}

export interface CtpCodeLine {
  tokens: CtpCodeToken[];
}

export function ctpAccentClass(accent: CtpAccentId): string {
  return `ctp-accent-${accent}`;
}

/**
 * Clean-room cozy LatteBox Dev steaming terminal-cup emblem (zero trademarked mascot logos).
 */
export function CtpLatteMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="3"
        y="3"
        width="30"
        height="30"
        rx="9"
        fill="var(--ctp-bg-surface1)"
        stroke="var(--ctp-accent)"
        strokeWidth="1.6"
      />
      {/* Gentle steam arcs */}
      <path
        d="M13 11.5C13 9.5 15 9.5 15 7.5"
        stroke="var(--ctp-peach)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <path
        d="M18 11.5C18 9.5 20 9.5 20 7.5"
        stroke="var(--ctp-sapphire)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Cozy rounded terminal cup */}
      <rect
        x="9"
        y="14"
        width="16"
        height="13"
        rx="3.5"
        fill="var(--ctp-bg-crust)"
        stroke="var(--ctp-accent)"
        strokeWidth="1.5"
      />
      <path
        d="M25 16.5H27C28.4 16.5 29.5 17.6 29.5 19V20.5C29.5 21.9 28.4 23 27 23H25"
        stroke="var(--ctp-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      {/* Prompt chevron inside cup */}
      <path
        d="M13 18.5L15.8 20.5L13 22.5"
        stroke="var(--ctp-green)"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="17.5"
        y1="22.5"
        x2="21.5"
        y2="22.5"
        stroke="var(--ctp-accent)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Calibrated 1.7px Soft-Rounded Developer Icon wrapper over lucide-react.
 */
const CTP_ICON_SPEC: Record<CtpIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.7 },
  md: { px: 18, stroke: 1.7 },
  lg: { px: 22, stroke: 1.6 },
};

export function CtpIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CtpIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CTP_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Velvety Pastel Ring Loading Indicator (honors prefers-reduced-motion).
 */
export function CtpLoader({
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
      className={`ctp-mono inline-flex items-center gap-2 text-xs text-[var(--ctp-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`ctp-brew-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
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

/**
 * Soft 8px Rounded Developer Action Button with 7-state boundaries.
 */
export interface CtpButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "mauve" | "peach" | "sapphire" | "green" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function CtpButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: CtpButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<CtpButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--ctp-accent-fill)] bg-[var(--ctp-accent-fill)] text-[var(--ctp-on-accent)] hover:opacity-90",
    mauve:
      "border border-[var(--ctp-mauve-fill)] bg-[var(--ctp-mauve-fill)] text-[var(--ctp-on-mauve)] hover:opacity-90",
    peach:
      "border border-[var(--ctp-peach-fill)] bg-[var(--ctp-peach-fill)] text-[var(--ctp-on-peach)] hover:opacity-90",
    sapphire:
      "border border-[var(--ctp-sapphire-fill)] bg-[var(--ctp-sapphire-fill)] text-[var(--ctp-on-sapphire)] hover:opacity-90",
    green:
      "border border-[var(--ctp-green-fill)] bg-[var(--ctp-green-fill)] text-[var(--ctp-on-green)] hover:opacity-90",
    surface:
      "border border-[var(--ctp-rule-strong)] bg-[var(--ctp-bg-surface1)] text-[var(--ctp-ink)] hover:border-[var(--ctp-accent)] hover:text-[var(--ctp-accent-text)]",
    outline:
      "border border-[var(--ctp-rule-strong)] bg-transparent text-[var(--ctp-ink)] hover:border-[var(--ctp-accent)] hover:text-[var(--ctp-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--ctp-radius-ctrl)" }}
      className={[
        "ctp-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <CtpLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Velvety Pastel Status & Tag Pill Badge.
 */
export function CtpBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "mauve" | "peach" | "sapphire" | "green" | "red" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--ctp-accent)",
      backgroundColor: "var(--ctp-accent-soft)",
      color: "var(--ctp-accent-text)",
    },
    mauve: {
      borderColor: "var(--ctp-mauve)",
      backgroundColor: "var(--ctp-mauve-soft)",
      color: "var(--ctp-mauve-text)",
    },
    peach: {
      borderColor: "var(--ctp-peach)",
      backgroundColor: "var(--ctp-peach-soft)",
      color: "var(--ctp-peach-text)",
    },
    sapphire: {
      borderColor: "var(--ctp-sapphire)",
      backgroundColor: "var(--ctp-sapphire-soft)",
      color: "var(--ctp-sapphire-text)",
    },
    green: {
      borderColor: "var(--ctp-green)",
      backgroundColor: "var(--ctp-green-soft)",
      color: "var(--ctp-green-text)",
    },
    red: {
      borderColor: "var(--ctp-red)",
      backgroundColor: "var(--ctp-red-soft)",
      color: "var(--ctp-red-text)",
    },
    muted: {
      borderColor: "var(--ctp-rule-strong)",
      backgroundColor: "var(--ctp-bg-surface1)",
      color: "var(--ctp-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--ctp-radius-pill)", ...toneStyles[tone] }}
      className={`ctp-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Accessible Cozy Form Input with error boundary (aria-invalid + role="alert").
 */
export interface CtpInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function CtpInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: CtpInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="ctp-mono mb-1.5 block text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--ctp-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--ctp-red)" : "var(--ctp-rule-strong)",
          backgroundColor: "var(--ctp-bg-mantle)",
          color: "var(--ctp-ink)",
          borderRadius: "var(--ctp-radius-ctrl)",
        }}
        className={[
          "ctp-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--ctp-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "ctp-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--ctp-red-text)]"
        >
          <CtpIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--ctp-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Pill Toggle Switch (role="switch").
 */
export function CtpToggle({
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
        borderColor: checked ? "var(--ctp-accent)" : "var(--ctp-rule-strong)",
        backgroundColor: checked ? "var(--ctp-accent-soft)" : "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-pill)",
      }}
      className="ctp-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ctp-accent-fill)" : "var(--ctp-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--ctp-dur-tap) var(--ctp-ease-velvet)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

/**
 * Soft 8px Rounded Segmented Tabs (role="tablist").
 */
export function CtpTabs<T extends string>({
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
        borderColor: "var(--ctp-rule)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-card)",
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
              backgroundColor: active ? "var(--ctp-accent-fill)" : "transparent",
              color: active ? "var(--ctp-on-accent)" : "var(--ctp-ink-sub)",
              borderRadius: "7px",
            }}
            className="ctp-transition ctp-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-75">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Live 4-Flavor Pastel Accent Switcher (Mauve / Peach / Sapphire / Green).
 */
const FLAVOR_OPTIONS: {
  id: CtpAccentId;
  zh: string;
  en: string;
  swatchVar: string;
}[] = [
  { id: "mauve", zh: "锦葵紫", en: "Mauve", swatchVar: "var(--ctp-mauve)" },
  { id: "peach", zh: "蜜桃橙", en: "Peach", swatchVar: "var(--ctp-peach)" },
  { id: "sapphire", zh: "蓝宝石", en: "Sapphire", swatchVar: "var(--ctp-sapphire)" },
  { id: "green", zh: "薄荷绿", en: "Green", swatchVar: "var(--ctp-green)" },
];

export function CtpAccentPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: CtpAccentId;
  onChange: (next: CtpAccentId) => void;
  locale?: CtpLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换粉彩主题主色" : "Select pastel flavor accent"}
      style={{
        borderColor: "var(--ctp-rule)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-pill)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {FLAVOR_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--ctp-bg-surface1)" : "transparent",
              borderColor: active ? opt.swatchVar : "transparent",
              color: active ? "var(--ctp-ink)" : "var(--ctp-ink-muted)",
              borderRadius: "var(--ctp-radius-pill)",
            }}
            className="ctp-transition ctp-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--ctp-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ctp-accent)]"
          >
            <span
              style={{ backgroundColor: opt.swatchVar }}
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

/**
 * Cozy Syntax-Highlighted Code / Dotfile Window with Crust Chrome & Pastel Dots.
 */
const SYNTAX_COLOR: Record<CtpSyntaxTone, string> = {
  plain: "var(--ctp-ink)",
  mauve: "var(--ctp-mauve-text)",
  peach: "var(--ctp-peach-text)",
  sapphire: "var(--ctp-sapphire-text)",
  green: "var(--ctp-green-text)",
  yellow: "var(--ctp-yellow-text)",
  lavender: "var(--ctp-lavender-text)",
  muted: "var(--ctp-ink-muted)",
  accent: "var(--ctp-accent-text)",
};

export function CtpCodeWindow({
  filename,
  badge,
  lines,
  showLineNumbers = true,
  footer,
  className = "",
}: {
  filename: string;
  badge?: string;
  lines: CtpCodeLine[];
  showLineNumbers?: boolean;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--ctp-rule-strong)",
        backgroundColor: "var(--ctp-bg-mantle)",
        borderRadius: "var(--ctp-radius-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      {/* Window Crust Chrome */}
      <div
        style={{
          borderColor: "var(--ctp-rule)",
          backgroundColor: "var(--ctp-bg-crust)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span
              style={{ backgroundColor: "var(--ctp-red)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--ctp-yellow)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--ctp-green)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
          </div>
          <span className="ctp-mono truncate text-xs font-semibold text-[var(--ctp-ink)]">
            {filename}
          </span>
        </div>
        {badge ? (
          <span className="ctp-mono text-[10px] font-semibold uppercase text-[var(--ctp-accent-text)]">
            {badge}
          </span>
        ) : null}
      </div>

      {/* Scrollable Syntax Buffer */}
      <div className="overflow-x-auto px-4 py-3.5">
        <pre className="ctp-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="flex">
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--ctp-ink-muted)] opacity-70">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} style={{ color: SYNTAX_COLOR[tok.tone ?? "plain"] }}>
                    {tok.text}
                  </span>
                ))}
              </code>
            </div>
          ))}
        </pre>
      </div>

      {footer ? (
        <div
          style={{
            borderColor: "var(--ctp-rule)",
            backgroundColor: "var(--ctp-bg-crust)",
          }}
          className="border-t px-3.5 py-2"
        >
          {footer}
        </div>
      ) : null}
    </div>
  );
}

/**
 * Full 4-Section Interactive Primitives Lab for Catppuccin Pastel (TN-BRAND-084).
 */
export function CatppuccinPastelPrimitivesDemo({ locale = "zh" }: { locale?: CtpLocale } = {}) {
  const isZh = locale === "zh";

  const [accent, setAccent] = React.useState<CtpAccentId>("mauve");
  const [showLineNumbers, setShowLineNumbers] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SAMPLE_LINES: CtpCodeLine[] = [
    {
      tokens: [{ text: "-- LatteBox Dev · Soothing Mocha & Latte", tone: "muted" }],
    },
    {
      tokens: [
        { text: "local ", tone: "mauve" },
        { text: "theme", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: "require", tone: "sapphire" },
        { text: "(", tone: "plain" },
        { text: '"lattebox.palette"', tone: "green" },
        { text: ")", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "theme.", tone: "plain" },
        { text: "setup", tone: "sapphire" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  flavour", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: '"mocha"', tone: "green" },
        { text: ", ", tone: "muted" },
        { text: "-- light: latte", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  accent", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: `"${accent}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  card_radius", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: "10", tone: "peach" },
        { text: ", ", tone: "muted" },
        { text: "transparent", tone: "lavender" },
        { text: " = ", tone: "muted" },
        { text: "false", tone: "peach" },
      ],
    },
    {
      tokens: [{ text: "})", tone: "plain" }],
    },
  ];

  const SWATCHES = [
    {
      token: "--ctp-bg",
      label: isZh ? "Mocha 基座 / Latte 画布" : "Mocha Base / Latte Base",
      hex: "#1E1E2E / #EFF1F5",
      note: isZh ? "主工作台柔和底色" : "Primary Workbench Canvas",
    },
    {
      token: "--ctp-bg-mantle",
      label: isZh ? "Mantle 侧栏层" : "Mantle Recessed Layer",
      hex: "#181825 / #E6E9EF",
      note: isZh ? "代码行号槽与导航底板" : "Gutters & Input Wells",
    },
    {
      token: "--ctp-mauve-fill",
      label: isZh ? "锦葵紫 Mauve" : "Velvet Mauve",
      hex: "#CBA6F7 / #8839EF",
      note: isZh ? "语法关键字与默认主色" : "Keywords & Default Accent",
    },
    {
      token: "--ctp-peach-fill",
      label: isZh ? "蜜桃橙 Peach" : "Warm Peach",
      hex: "#FAB387 / #FE640B",
      note: isZh ? "常量、数字与暖调点缀" : "Constants & Warm Flavor",
    },
    {
      token: "--ctp-sapphire-fill",
      label: isZh ? "蓝宝石 Sapphire" : "Cool Sapphire",
      hex: "#74C7EC / #209FB5",
      note: isZh ? "函数调用与终端路径" : "Functions & Cool Flavor",
    },
    {
      token: "--ctp-green-fill",
      label: isZh ? "薄荷绿 Green" : "Soft Green",
      hex: "#A6E3A1 / #40A02B",
      note: isZh ? "字符串与配置同步成功" : "Strings & Synced Status",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "tap",
      code: "130MS",
      label: isZh ? "按键微压反馈 (130ms)" : "Keycap Tap Detent (130ms)",
      spec: "130ms · cubic-bezier(0.22, 1, 0.36, 1)",
      durationMs: 130 * slowFactor,
      accent: "var(--ctp-accent-fill)",
    },
    {
      id: "glide",
      code: "220MS",
      label: isZh ? "四色粉彩换肤过渡 (220ms)" : "Flavor Accent Cross-Fade (220ms)",
      spec: "220ms · --ctp-dur-glide · velvet ease",
      durationMs: 220 * slowFactor,
      accent: "var(--ctp-sapphire-fill)",
    },
    {
      id: "bloom",
      code: "340MS",
      label: isZh ? "同步提示柔滑浮现 (340ms)" : "Sync Toast Settle (340ms)",
      spec: "340ms · translateY(5px → 0) zero bounce",
      durationMs: 340 * slowFactor,
      accent: "var(--ctp-green-fill)",
    },
  ];

  return (
    <div className={`ctp-root ${ctpAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header with Live Flavor Accent Switcher */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <CtpBadge tone="accent">
                <CtpIcon icon={Coffee} size="xs" />
                <span>TN-BRAND-084</span>
              </CtpBadge>
              <CtpBadge tone="muted">
                <CtpIcon icon={Terminal} size="xs" />
                <span>MOCHA · LATTE · 10PX</span>
              </CtpBadge>
            </div>
            <CtpAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--ctp-rule)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="ctp-mono mb-2 text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "暖彩开发者规范 · 原语实验室" : "SOOTHING PASTEL SYSTEM · PRIMITIVES LAB"}
              </p>
              <h1 className="ctp-display text-[clamp(1.95rem,4.8vw,3.4rem)] leading-[1.08] font-bold text-[var(--ctp-ink)]">
                {isZh ? "猫布奇诺粉彩 · 原语工作台" : "Catppuccin Pastel — Cozy Dev Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="text-xs leading-relaxed text-[var(--ctp-ink-muted)]">
                {isZh
                  ? "官方 Mocha 深色与 Latte 浅色阶梯表面、四色柔绒实时切换器、10px 圆角代码窗与七态边界规范。"
                  : "Official Mocha & Latte surface ladders, live 4-flavor accent switching, 10px rounded code windows, and 7-state boundaries."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Live Flavor Accent Switcher & Cozy Code Window */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "01 · 实时粉彩换肤与代码窗原语" : "01 · LIVE FLAVOR SWITCHER & CODE WINDOW"}
              </span>
              <h2 className="ctp-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "切换四色柔绒主色并实时预览 Lua 配置窗"
                  : "Switch Pastel Accents & Inspect Live Lua Buffer"}
              </h2>
            </div>

            <div className="inline-flex items-center gap-2.5">
              <span className="ctp-mono text-[10px] uppercase text-[var(--ctp-ink-muted)]">
                {isZh ? "行号槽" : "LINE NUMBERS"}
              </span>
              <CtpToggle
                checked={showLineNumbers}
                onChange={setShowLineNumbers}
                ariaLabel={isZh ? "切换代码行号显示" : "Toggle code line numbers"}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <CtpCodeWindow
                filename="~/.config/nvim/lua/lattebox.lua"
                badge={`ACCENT · ${accent.toUpperCase()}`}
                lines={SAMPLE_LINES}
                showLineNumbers={showLineNumbers}
                footer={
                  <div className="ctp-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--ctp-ink-muted)]">
                    <span className="inline-flex items-center gap-1.5 text-[var(--ctp-green-text)]">
                      <CtpIcon icon={GitBranch} size="xs" />
                      <span>main · lua 5.1</span>
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--ctp-accent-text)]">
                      <span>UTF-8 · LF · 10PX CARD</span>
                      <span
                        style={{ backgroundColor: "var(--ctp-accent)" }}
                        className="ctp-cursor-blink inline-block h-3 w-1.5"
                      />
                    </span>
                  </div>
                }
              />
            </div>

            <div className="ctp-card flex min-w-0 flex-col justify-between gap-4 p-5 lg:col-span-5">
              <div>
                <div className="mb-3 flex items-center gap-2.5">
                  <CtpLatteMark className="h-9 w-9 shrink-0" />
                  <div className="min-w-0">
                    <div className="text-sm font-bold text-[var(--ctp-ink)]">
                      {isZh ? "暖彩工作台 · 实时主题态" : "LatteBox Dev · Live Accent State"}
                    </div>
                    <div className="ctp-mono text-[11px] text-[var(--ctp-accent-text)]">
                      .ctp-accent-{accent}
                    </div>
                  </div>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ctp-ink-sub)]">
                  {isZh
                    ? "通过单层 CSS 修饰类实时覆盖 --ctp-accent 与 --ctp-accent-fill，无需重复硬编码颜色即可让按钮、徽章、焦点轮廓与状态栏联动换色。"
                    : "A single CSS modifier re-tints primary buttons, badges, focus rings, and terminal pills cleanly across both Mocha dark and Latte light modes."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <CtpBadge tone="mauve">MAUVE</CtpBadge>
                <CtpBadge tone="peach">PEACH</CtpBadge>
                <CtpBadge tone="sapphire">SAPPHIRE</CtpBadge>
                <CtpBadge tone="green">GREEN</CtpBadge>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Mocha & Latte Swatch Ledger */}
        <section style={{ borderColor: "var(--ctp-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh
                  ? "02 · MOCHA 深色与 LATTE 浅色双轨色板"
                  : "02 · OFFICIAL MOCHA & LATTE PALETTE"}
              </span>
              <h2 className="ctp-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "低刺眼暗紫基座 × 柔光拿铁画布" : "Warm Mocha Slate × Soft Latte Daylight"}
              </h2>
            </div>
            <CtpBadge tone="green">
              <CtpIcon icon={Check} size="xs" />
              <span>WCAG AA &gt;= 4.8:1</span>
            </CtpBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div key={sw.token} className="ctp-card min-w-0 p-4">
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--ctp-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 rounded-[8px] border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--ctp-ink)]">{sw.label}</div>
                    <div className="ctp-mono mt-0.5 text-[11px] text-[var(--ctp-accent-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--ctp-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 7-State Boundaries & 1.7px Developer Icons */}
        <section style={{ borderColor: "var(--ctp-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6">
            <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
              {isZh
                ? "03 · 七态交互边界与 1.7PX 终端图标"
                : "03 · 7-STATE BOUNDARIES & 1.7PX DEV ICONS"}
            </span>
            <h2 className="ctp-display mt-1 text-2xl font-bold sm:text-3xl">
              {isZh
                ? "按钮全状态、表单报错校验与圆角图标矩阵"
                : "Loading, Disabled, Error Alert & Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="ctp-card min-w-0 space-y-5 p-5 lg:col-span-6">
              <div className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-ink-muted)]">
                {isZh
                  ? "工作台操作按钮（含 Loading / Disabled）"
                  : "WORKBENCH ACTIONS (LOADING & DISABLED)"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <CtpButton variant="accent">
                  <CtpIcon icon={Sparkles} size="xs" />
                  <span>{isZh ? "应用主色" : "Apply Accent"}</span>
                </CtpButton>
                <CtpButton variant="peach">
                  <CtpIcon icon={Coffee} size="xs" />
                  <span>{isZh ? "蜜桃预设" : "Peach"}</span>
                </CtpButton>
                <CtpButton variant="sapphire">
                  <CtpIcon icon={Terminal} size="xs" />
                  <span>{isZh ? "写入终端" : "Write Shell"}</span>
                </CtpButton>
                <CtpButton variant="surface">
                  <CtpIcon icon={FileCode2} size="xs" />
                  <span>{isZh ? "查看差异" : "View Diff"}</span>
                </CtpButton>
                <CtpButton variant="accent" loading>
                  <span>{isZh ? "同步点文件..." : "Syncing..."}</span>
                </CtpButton>
                <CtpButton variant="outline" disabled>
                  <span>{isZh ? "只读分支" : "Read-Only"}</span>
                </CtpButton>
              </div>

              <div style={{ borderColor: "var(--ctp-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CtpLoader
                    size="sm"
                    label={
                      isZh
                        ? "正在编译 Ghostty 与 Neovim 配色..."
                        : "Building Ghostty & Neovim themes..."
                    }
                  />
                  <CtpBadge tone="green">SYNC OK</CtpBadge>
                </div>

                <CtpInput
                  label={isZh ? "同步令牌校验（Error 态示例）" : "SYNC TOKEN HANDLE (ERROR STATE)"}
                  value="LTX-??"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "同步标识格式有误：请以 LTX- 开头并包含至少 4 位编号。"
                      : "Invalid sync handle: start with LTX- followed by at least 4 characters."
                  }
                />
              </div>
            </div>

            <div className="ctp-card min-w-0 p-5 lg:col-span-6">
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="ctp-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-ink-muted)]">
                  {isZh ? "1.7PX 柔润圆角开发者图标矩阵" : "1.7PX COZY DEVELOPER ICON SPECIMEN"}
                </span>
                <span className="ctp-mono text-[11px] font-semibold text-[var(--ctp-accent-text)]">
                  STROKE 1.70PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {[
                  { icon: Terminal, label: "SHELL" },
                  { icon: Code2, label: "NVIM" },
                  { icon: FileCode2, label: "DOTFILE" },
                  { icon: GitBranch, label: "DELTA" },
                  { icon: FolderGit2, label: "REPO" },
                  { icon: Palette, label: "FLAVOR" },
                  { icon: Coffee, label: "MOCHA" },
                  { icon: Command, label: "KEYMAP" },
                  { icon: Cpu, label: "BTOP" },
                  { icon: Layers, label: "TMUX" },
                  { icon: BookMarked, label: "DOCS" },
                  { icon: Settings2, label: "PREFS" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 rounded-[8px] border py-3"
                  >
                    <CtpIcon icon={item.icon} size="md" className="text-[var(--ctp-accent-text)]" />
                    <span className="ctp-mono text-[9px] text-[var(--ctp-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Velvet Motion Lab & Do / Don't */}
        <section style={{ borderColor: "var(--ctp-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="ctp-mono text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--ctp-accent-text)]">
                {isZh ? "04 · 丝绒过渡动效与护眼红线" : "04 · VELVET MOTION & COZY REDLINE"}
              </span>
              <h2 className="ctp-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "温柔换肤过渡 × 零刺眼闪烁" : "Gentle Pastel Cross-Fade × Zero Glare"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <CtpButton
                size="sm"
                variant={slowFactor === 2 ? "peach" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <span>{slowFactor === 2 ? "2× SLOW" : "1× COZY"}</span>
              </CtpButton>
              <CtpButton
                size="sm"
                variant="accent"
                onClick={() => {
                  setMotionOpen((v) => !v);
                  setMotionRun((r) => r + 1);
                }}
              >
                <CtpIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "播放动效曲线" : "Replay Curve"}</span>
              </CtpButton>
            </div>
          </div>

          <div className="ctp-card mb-6 divide-y overflow-hidden">
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${motionRun}`}
                style={{ borderColor: "var(--ctp-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="ctp-mono text-xs font-semibold text-[var(--ctp-accent-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--ctp-ink)]">{track.label}</span>
                  </div>
                  <div className="ctp-mono mt-0.5 text-[11px] text-[var(--ctp-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--ctp-rule)",
                      backgroundColor: "var(--ctp-bg-mantle)",
                    }}
                    className="relative h-6 w-full overflow-hidden rounded-[8px] border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: motionOpen ? "84%" : "14%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
                      }}
                      className="h-full rounded-[6px]"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{ borderTopColor: "var(--ctp-green)" }}
              className="ctp-card min-w-0 border-t-2 p-5"
            >
              <div className="ctp-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ctp-green-text)]">
                <CtpIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "暖彩准绳 · DO" : "COZY CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ctp-ink-sub)]">
                {isZh
                  ? "严守 Crust → Mantle → Base → Surface0 四阶护眼层级，搭配 10px 柔润圆角卡片与四色粉彩实时切换，确保暗调不闷、浅调不刺眼。"
                  : "Layer Crust, Mantle, Base, and Surface0 surfaces consistently with 10px rounded dev cards and AA-calibrated Mauve, Peach, Sapphire, and Green accents."}
              </p>
            </div>
            <div
              style={{ borderTopColor: "var(--ctp-red)" }}
              className="ctp-card min-w-0 border-t-2 p-5"
            >
              <div className="ctp-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--ctp-red-text)]">
                <CtpIcon icon={AlertCircle} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "AVOID · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ctp-ink-sub)]">
                {isZh
                  ? "禁止混用纯黑 #000000 刺眼对比或赛博霓虹强光阴影，禁止在 Latte 浅色画布上裸用未经校准的亮橙色小字。"
                  : "Never drop harsh #000000 pure-black panels or aggressive neon outer glows into Mocha, and never place raw light peach copy directly on Latte light surfaces."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default CatppuccinPastelPrimitivesDemo;
