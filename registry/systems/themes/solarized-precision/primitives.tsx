import {
  Activity,
  AlertCircle,
  BookOpen,
  Check,
  Compass,
  Cpu,
  FlaskConical,
  Layers,
  Microscope,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
} from "lucide-react";
import * as React from "react";

export type SolLocale = "zh" | "en";
export type SolChannelId = "cyan" | "blue" | "violet" | "orange";
export type SolIconSize = "xs" | "sm" | "md" | "lg";

export type SolSyntaxTone =
  | "plain"
  | "cyan"
  | "blue"
  | "violet"
  | "orange"
  | "green"
  | "yellow"
  | "magenta"
  | "red"
  | "muted"
  | "accent";

export interface SolCodeToken {
  text: string;
  tone?: SolSyntaxTone;
}

export interface SolCodeLine {
  tokens: SolCodeToken[];
}

export function solChannelClass(channel: SolChannelId): string {
  return `sol-accent-${channel}`;
}

/**
 * Clean-room HelioLab Scientific CIELAB meridian prism emblem.
 */
export function SolPrismMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="31"
        height="31"
        rx="6"
        fill="var(--sol-bg-highlight)"
        stroke="var(--sol-border-strong)"
        strokeWidth="1.5"
      />
      <circle
        cx="18"
        cy="18"
        r="10"
        stroke="var(--sol-accent)"
        strokeWidth="1.5"
        strokeDasharray="2 2"
      />
      <path
        d="M18 7.5L26.5 23.5H9.5L18 7.5Z"
        fill="var(--sol-bg-recess)"
        stroke="var(--sol-accent-text)"
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="12.5" y1="19.5" x2="23.5" y2="19.5" stroke="var(--sol-orange)" strokeWidth="1.5" />
      <circle cx="18" cy="14.5" r="2" fill="var(--sol-blue)" />
    </svg>
  );
}

const SOL_ICON_SPEC: Record<SolIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.7 },
  sm: { px: 16, stroke: 1.6 },
  md: { px: 18, stroke: 1.6 },
  lg: { px: 22, stroke: 1.5 },
};

export function SolIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SolIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SOL_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SolLoader({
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
      className={`sol-mono inline-flex items-center gap-2 text-xs text-[var(--sol-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`sol-spectrum-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.2"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface SolButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "cyan" | "blue" | "violet" | "orange" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function SolButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SolButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<SolButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--sol-accent-fill)] bg-[var(--sol-accent-fill)] text-[var(--sol-on-accent)] hover:opacity-90",
    cyan: "border border-[var(--sol-cyan-fill)] bg-[var(--sol-cyan-fill)] text-[var(--sol-on-cyan)] hover:opacity-90",
    blue: "border border-[var(--sol-blue-fill)] bg-[var(--sol-blue-fill)] text-[var(--sol-on-blue)] hover:opacity-90",
    violet:
      "border border-[var(--sol-violet-fill)] bg-[var(--sol-violet-fill)] text-[var(--sol-on-violet)] hover:opacity-90",
    orange:
      "border border-[var(--sol-orange-fill)] bg-[var(--sol-orange-fill)] text-[var(--sol-on-orange)] hover:opacity-90",
    surface:
      "border border-[var(--sol-border-strong)] bg-[var(--sol-bg-highlight)] text-[var(--sol-ink)] hover:border-[var(--sol-accent)] hover:text-[var(--sol-accent-text)]",
    outline:
      "border border-[var(--sol-border-strong)] bg-transparent text-[var(--sol-ink)] hover:border-[var(--sol-accent)] hover:text-[var(--sol-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--sol-radius-ctrl)" }}
      className={[
        "sol-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SolLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function SolBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "cyan" | "blue" | "violet" | "orange" | "green" | "yellow" | "red" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--sol-accent)",
      backgroundColor: "var(--sol-accent-soft)",
      color: "var(--sol-accent-text)",
    },
    cyan: {
      borderColor: "var(--sol-cyan)",
      backgroundColor: "var(--sol-cyan-soft)",
      color: "var(--sol-cyan-text)",
    },
    blue: {
      borderColor: "var(--sol-blue)",
      backgroundColor: "var(--sol-blue-soft)",
      color: "var(--sol-blue-text)",
    },
    violet: {
      borderColor: "var(--sol-violet)",
      backgroundColor: "var(--sol-violet-soft)",
      color: "var(--sol-violet-text)",
    },
    orange: {
      borderColor: "var(--sol-orange)",
      backgroundColor: "var(--sol-orange-soft)",
      color: "var(--sol-orange-text)",
    },
    green: {
      borderColor: "var(--sol-green)",
      backgroundColor: "var(--sol-green-soft)",
      color: "var(--sol-green-text)",
    },
    yellow: {
      borderColor: "var(--sol-yellow)",
      backgroundColor: "var(--sol-yellow-soft)",
      color: "var(--sol-yellow-text)",
    },
    red: {
      borderColor: "var(--sol-red)",
      backgroundColor: "var(--sol-red-soft)",
      color: "var(--sol-red-text)",
    },
    muted: {
      borderColor: "var(--sol-border-strong)",
      backgroundColor: "var(--sol-bg-highlight)",
      color: "var(--sol-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--sol-radius-ctrl)", ...toneStyles[tone] }}
      className={`sol-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface SolInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function SolInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: SolInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="sol-mono mb-1.5 block text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--sol-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--sol-red)" : "var(--sol-border-strong)",
          backgroundColor: "var(--sol-bg-recess)",
          color: "var(--sol-ink)",
          borderRadius: "var(--sol-radius-ctrl)",
        }}
        className={[
          "sol-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--sol-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "sol-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--sol-red-text)]"
        >
          <SolIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--sol-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function SolToggle({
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
        borderColor: checked ? "var(--sol-accent)" : "var(--sol-border-strong)",
        backgroundColor: checked ? "var(--sol-accent-soft)" : "var(--sol-bg-recess)",
        borderRadius: "var(--sol-radius-pill)",
      }}
      className="sol-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--sol-accent-fill)" : "var(--sol-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--sol-dur-snap) var(--sol-ease-optical)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function SolTabs<T extends string>({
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
        borderColor: "var(--sol-border)",
        backgroundColor: "var(--sol-bg-highlight)",
        borderRadius: "var(--sol-radius-card)",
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
              backgroundColor: active ? "var(--sol-accent-fill)" : "transparent",
              color: active ? "var(--sol-on-accent)" : "var(--sol-ink-sub)",
              borderRadius: "var(--sol-radius-ctrl)",
            }}
            className="sol-transition sol-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--sol-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-80">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const CHANNEL_OPTIONS: {
  id: SolChannelId;
  zh: string;
  en: string;
  dotVar: string;
}[] = [
  { id: "cyan", zh: "光学青", en: "Cyan", dotVar: "var(--sol-cyan)" },
  { id: "blue", zh: "光谱蓝", en: "Blue", dotVar: "var(--sol-blue)" },
  { id: "violet", zh: "靛紫", en: "Violet", dotVar: "var(--sol-violet)" },
  { id: "orange", zh: "赤橙", en: "Orange", dotVar: "var(--sol-orange)" },
];

export function SolChannelPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: SolChannelId;
  onChange: (next: SolChannelId) => void;
  locale?: SolLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 Solarized 光学通道主色" : "Select Solarized optical channel"}
      style={{
        borderColor: "var(--sol-border)",
        backgroundColor: "var(--sol-bg-highlight)",
        borderRadius: "var(--sol-radius-card)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {CHANNEL_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--sol-bg-card)" : "transparent",
              borderColor: active ? opt.dotVar : "transparent",
              color: active ? "var(--sol-ink)" : "var(--sol-ink-muted)",
              borderRadius: "var(--sol-radius-ctrl)",
            }}
            className="sol-transition sol-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--sol-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sol-accent)]"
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

const SOL_SYNTAX_COLOR: Record<SolSyntaxTone, string> = {
  plain: "var(--sol-ink)",
  cyan: "var(--sol-cyan-text)",
  blue: "var(--sol-blue-text)",
  violet: "var(--sol-violet-text)",
  orange: "var(--sol-orange-text)",
  green: "var(--sol-green-text)",
  yellow: "var(--sol-yellow-text)",
  magenta: "var(--sol-magenta-text)",
  red: "var(--sol-red-text)",
  muted: "var(--sol-ink-muted)",
  accent: "var(--sol-accent-text)",
};

export function SolNotebookCell({
  cellTag,
  filename,
  statusLabel,
  lines,
  showLineNumbers = true,
  footer,
  className = "",
}: {
  cellTag: string;
  filename: string;
  statusLabel?: string;
  lines: SolCodeLine[];
  showLineNumbers?: boolean;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--sol-border-strong)",
        backgroundColor: "var(--sol-bg-card)",
        borderRadius: "var(--sol-radius-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <div
        style={{
          borderColor: "var(--sol-border)",
          backgroundColor: "var(--sol-bg-recess)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            style={{
              backgroundColor: "var(--sol-accent-soft)",
              color: "var(--sol-accent-text)",
              borderColor: "var(--sol-accent)",
              borderRadius: "var(--sol-radius-ctrl)",
            }}
            className="sol-mono shrink-0 border px-1.5 py-0.5 text-[10px] font-semibold"
          >
            {cellTag}
          </span>
          <span className="sol-mono truncate text-xs font-semibold text-[var(--sol-ink)]">
            {filename}
          </span>
        </div>
        {statusLabel ? (
          <span className="sol-mono text-[10px] font-semibold uppercase text-[var(--sol-accent-text)]">
            {statusLabel}
          </span>
        ) : null}
      </div>

      <div className="overflow-x-auto px-4 py-3.5">
        <pre className="sol-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div key={lineIdx} className="flex">
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--sol-ink-muted)]">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} style={{ color: SOL_SYNTAX_COLOR[tok.tone ?? "plain"] }}>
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
            borderColor: "var(--sol-border)",
            backgroundColor: "var(--sol-bg-highlight)",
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
 * Interactive 4-Section Primitives Lab for Solarized Precision (TN-THEME-055).
 */
export function SolarizedPrecisionPrimitivesDemo({ locale = "zh" }: { locale?: SolLocale } = {}) {
  const isZh = locale === "zh";
  const [channel, setChannel] = React.useState<SolChannelId>("cyan");
  const [showLines, setShowLines] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionStep, setMotionStep] = React.useState(0);
  const [sampleInput, setSampleInput] = React.useState("HLB-CIELAB-97");
  const [inputErr, setInputErr] = React.useState("");

  const SAMPLE_CELL: SolCodeLine[] = [
    {
      tokens: [{ text: "# HelioLab · CIELAB Perceptual Symmetry Kernel", tone: "muted" }],
    },
    {
      tokens: [
        { text: "function ", tone: "green" },
        { text: "calibrate_channel", tone: "blue" },
        { text: "(L_star::", tone: "plain" },
        { text: "Float64", tone: "yellow" },
        { text: ", hue::", tone: "plain" },
        { text: "Symbol", tone: "yellow" },
        { text: ")", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  active", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: `:${channel}`, tone: "accent" },
        { text: "   # AA-calibrated >= 4.5:1", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  delta_e", tone: "plain" },
        { text: " = ", tone: "muted" },
        { text: "abs", tone: "cyan" },
        { text: "(", tone: "plain" },
        { text: "97.0", tone: "orange" },
        { text: " - L_star) / ", tone: "plain" },
        { text: "82.0", tone: "violet" },
      ],
    },
    {
      tokens: [
        { text: "  return ", tone: "green" },
        { text: "(channel=active, symmetry=delta_e)", tone: "plain" },
      ],
    },
    {
      tokens: [{ text: "end", tone: "green" }],
    },
  ];

  const SWATCH_LEDGER = [
    {
      token: "--sol-bg",
      label: isZh ? "Base3 暖羊皮 / Base03 深青石" : "Base3 Parchment / Base03 Slate",
      hex: "#FDF6E3 / #002B36",
      ratio: "L* 97 ↔ L* 15",
    },
    {
      token: "--sol-bg-highlight",
      label: isZh ? "Base2 沙色层 / Base02 浮青层" : "Base2 Sand / Base02 Highlight",
      hex: "#EEE8D5 / #073642",
      ratio: "L* 92 ↔ L* 20",
    },
    {
      token: "--sol-cyan-fill",
      label: isZh ? "光学青 Cyan (AA)" : "Optical Cyan (AA)",
      hex: "#146E67 / #3BC4B9",
      ratio: "5.63:1 / 6.99:1",
    },
    {
      token: "--sol-blue-fill",
      label: isZh ? "光谱蓝 Blue (AA)" : "Spectral Blue (AA)",
      hex: "#15639C / #5CB3EB",
      ratio: "5.91:1 / 6.55:1",
    },
    {
      token: "--sol-violet-fill",
      label: isZh ? "靛紫 Violet (AA)" : "Meridian Violet (AA)",
      hex: "#4E52A3 / #A3A7EF",
      ratio: "6.36:1 / 6.74:1",
    },
    {
      token: "--sol-orange-fill",
      label: isZh ? "赤橙 Orange (AA)" : "Solar Orange (AA)",
      hex: "#A83C0F / #F28455",
      ratio: "5.87:1 / 5.95:1",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "snap",
      label: isZh ? "游标刻度瞬吸 (120ms)" : "Vernier Detent Snap (120ms)",
      spec: "120ms · --sol-dur-snap · optical ease",
      durationMs: 120 * slowFactor,
      color: "var(--sol-accent-fill)",
    },
    {
      id: "calibrate",
      label: isZh ? "双极与通道校准过渡 (200ms)" : "Polarity & Channel Calibrate (200ms)",
      spec: "200ms · --sol-dur-calibrate · zero bounce",
      durationMs: 200 * slowFactor,
      color: "var(--sol-blue-fill)",
    },
    {
      id: "settle",
      label: isZh ? "实验状态浮层落位 (320ms)" : "Status Banner Settle (320ms)",
      spec: "320ms · translateY(4px -> 0)",
      durationMs: 320 * slowFactor,
      color: "var(--sol-orange-fill)",
    },
  ];

  const validateSample = () => {
    if (!sampleInput.trim().startsWith("HLB-")) {
      setInputErr(
        isZh
          ? "实验编号必须以 HLB- 开头（例如 HLB-CIELAB-97）。"
          : "Run ID must begin with HLB- (e.g. HLB-CIELAB-97)."
      );
    } else {
      setInputErr("");
    }
  };

  return (
    <div className={`sol-root ${solChannelClass(channel)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <SolBadge tone="accent">
                <SolIcon icon={Compass} size="xs" />
                <span>TN-THEME-055</span>
              </SolBadge>
              <SolBadge tone="muted">
                <SolIcon icon={Microscope} size="xs" />
                <span>CIELAB · BASE3 ↔ BASE03</span>
              </SolBadge>
            </div>
            <SolChannelPicker value={channel} onChange={setChannel} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--sol-border)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <h1 className="sol-serif text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.1] font-semibold text-[var(--sol-ink)]">
                {isZh ? "日光精确双极 · 原语实验室" : "Solarized Precision · Primitives Lab"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[var(--sol-ink-sub)]">
                {isZh
                  ? "以 CIELAB 感知亮度对称为基石，统一暖羊皮日读与深青石夜读两套极性，并确保所有 16 色阶、代码单元与表单控件严格满足 WCAG 2.1 AA（>= 4.5:1）。"
                  : "Engineered on CIELAB perceptual L* symmetry across warm solar parchment and nocturnal teal-slate, calibrating every token, code buffer, and control above 4.5:1 WCAG 2.1 AA."}
              </p>
            </div>
            <div className="flex min-w-0 flex-wrap items-center gap-2 md:col-span-4 md:justify-end">
              <SolPrismMark className="h-10 w-10" />
              <div className="sol-mono text-[11px] text-[var(--sol-ink-muted)]">
                <div>{isZh ? "曦尺科研工作台" : "HelioLab Scientific"}</div>
                <div className="font-semibold text-[var(--sol-accent-text)]">
                  CHANNEL: {channel.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Swatch Ledger */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                01 · CIELAB PALETTE LEDGER
              </div>
              <h2 className="sol-serif mt-1 text-2xl font-semibold text-[var(--sol-ink)]">
                {isZh ? "双极色阶与 AA 对比度标定" : "Dual-Polarity Swatch & AA Ledger"}
              </h2>
            </div>
            <SolBadge tone="green">
              <SolIcon icon={Check} size="xs" />
              <span>WCAG 2.1 AA ≥ 4.5:1</span>
            </SolBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCH_LEDGER.map((sw) => (
              <div key={sw.token} className="sol-card flex min-w-0 items-center gap-3.5 p-4">
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--sol-border-strong)",
                    borderRadius: "var(--sol-radius-ctrl)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[var(--sol-ink)]">
                    {sw.label}
                  </div>
                  <div className="sol-mono mt-0.5 truncate text-[11px] text-[var(--sol-accent-text)]">
                    {sw.token}
                  </div>
                  <div className="sol-mono mt-0.5 flex flex-wrap items-center justify-between gap-1 text-[10px] text-[var(--sol-ink-muted)]">
                    <span>{sw.hex}</span>
                    <span>{sw.ratio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Interactive Notebook Cell & Controls */}
        <section className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                02 · SCIENTIFIC NOTEBOOK BUFFER
              </div>
              <label className="sol-mono inline-flex items-center gap-2 text-[11px] text-[var(--sol-ink-sub)]">
                <span>{isZh ? "显示行号" : "Line Numbers"}</span>
                <SolToggle
                  checked={showLines}
                  onChange={setShowLines}
                  ariaLabel={isZh ? "切换代码行号显示" : "Toggle line numbers"}
                />
              </label>
            </div>
            <SolNotebookCell
              cellTag="IN [04]"
              filename="cielab_calibration.jl"
              statusLabel={`JULIA · ${channel.toUpperCase()}`}
              lines={SAMPLE_CELL}
              showLineNumbers={showLines}
              footer={
                <div className="sol-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--sol-ink-muted)]">
                  <span className="text-[var(--sol-green-text)]">
                    OUT [04] ⇒ (channel=:{channel}, symmetry=1.000)
                  </span>
                  <span>
                    <span className="sol-cursor-pulse inline-block h-2.5 w-1.5 bg-[var(--sol-accent-fill)] align-middle" />{" "}
                    KERNEL IDLE
                  </span>
                </div>
              }
            />
          </div>

          <div className="sol-card flex min-w-0 flex-col justify-between gap-5 p-5 lg:col-span-5">
            <div>
              <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                03 · 7-STATE CONTROL MATRIX
              </div>
              <h3 className="sol-serif mt-1 text-xl font-semibold text-[var(--sol-ink)]">
                {isZh ? "按钮、徽章与校验输入" : "Buttons, Badges & Validated Inputs"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <SolButton variant="accent" size="sm">
                  <SolIcon icon={FlaskConical} size="xs" />
                  <span>{isZh ? "主通道执行" : "Run Channel"}</span>
                </SolButton>
                <SolButton variant="surface" size="sm">
                  {isZh ? "次级面板" : "Surface"}
                </SolButton>
                <SolButton variant="outline" size="sm">
                  {isZh ? "描边线框" : "Outline"}
                </SolButton>
                <SolButton variant="accent" size="sm" loading>
                  {isZh ? "校准中" : "Calibrating"}
                </SolButton>
                <SolButton variant="surface" size="sm" disabled>
                  {isZh ? "已锁定" : "Locked"}
                </SolButton>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <SolBadge tone="cyan">CYAN</SolBadge>
                <SolBadge tone="blue">BLUE</SolBadge>
                <SolBadge tone="violet">VIOLET</SolBadge>
                <SolBadge tone="orange">ORANGE</SolBadge>
                <SolBadge tone="green">CONVERGED</SolBadge>
                <SolBadge tone="yellow">PENDING</SolBadge>
                <SolBadge tone="red">DIVERGED</SolBadge>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--sol-border)] pt-4">
              <SolInput
                label={isZh ? "实验序列编号 (校验演示)" : "Experiment Sequence ID (Validation)"}
                value={sampleInput}
                onChange={(e) => {
                  setSampleInput(e.target.value);
                  if (inputErr) setInputErr("");
                }}
                error={inputErr}
                hint={
                  isZh
                    ? "清空前缀 HLB- 并点击验证可触发无障碍错误态"
                    : "Remove HLB- prefix and validate to inspect accessible alert state"
                }
                mono
              />
              <div className="flex flex-wrap gap-2">
                <SolButton size="sm" variant="blue" onClick={validateSample}>
                  <SolIcon icon={Activity} size="xs" />
                  <span>{isZh ? "校验编号" : "Validate ID"}</span>
                </SolButton>
                <SolButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setSampleInput("INVALID-09");
                    setInputErr(
                      isZh
                        ? "实验编号必须以 HLB- 开头（例如 HLB-CIELAB-97）。"
                        : "Run ID must begin with HLB- (e.g. HLB-CIELAB-97)."
                    );
                  }}
                >
                  {isZh ? "触发错误态" : "Trigger Error"}
                </SolButton>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Motion Lab & Iconography */}
        <section className="sol-card p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="sol-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--sol-accent-text)]">
                04 · CRITICALLY DAMPED OPTICAL MOTION & 1.6PX ICONS
              </div>
              <h2 className="sol-serif mt-1 text-2xl font-semibold text-[var(--sol-ink)]">
                {isZh ? "零回弹光学阻尼测试台" : "Zero-Overshoot Optical Damping Lab"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SolButton
                size="sm"
                variant="surface"
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <SolIcon icon={Sliders} size="xs" />
                <span>{slowFactor === 1 ? "1×" : "0.5× SLOW"}</span>
              </SolButton>
              <SolButton size="sm" variant="accent" onClick={() => setMotionStep((n) => n + 1)}>
                <SolIcon icon={motionStep % 2 === 0 ? Play : RotateCcw} size="xs" />
                <span>{isZh ? "触发光学落位" : "Trigger Settle"}</span>
              </SolButton>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            {MOTION_TRACKS.map((track) => {
              const moved = motionStep % 2 === 1;
              return (
                <div key={track.id} className="sol-panel p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--sol-ink)]">{track.label}</span>
                    <span className="sol-mono text-[11px] text-[var(--sol-ink-muted)]">
                      {track.spec}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--sol-bg-recess)",
                      borderRadius: "var(--sol-radius-ctrl)",
                    }}
                    className="relative h-3 w-full overflow-hidden border border-[var(--sol-border)]"
                  >
                    <div
                      style={{
                        width: moved ? "88%" : "22%",
                        backgroundColor: track.color,
                        transition: `width ${track.durationMs}ms var(--sol-ease-optical)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--sol-border)] pt-5 sm:grid-cols-2">
            <div className="sol-panel min-w-0 p-4">
              <div className="sol-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--sol-green-text)]">
                <SolIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "光学校准 · DO" : "OPTICAL PRECISION · DO"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--sol-ink-sub)]">
                {isZh
                  ? "严守 #FDF6E3 暖羊皮与 #002B36 深青石对称画布，所有小号文字与标签一律使用经 AA 校准的 -text 令牌，配合 6px 卡片圆角与等宽数据列。"
                  : "Anchor layouts on #FDF6E3 solar parchment and #002B36 deep teal-slate, routing all small text through AA-calibrated -text tokens inside crisp 6px optical cards."}
              </p>
            </div>
            <div className="sol-panel min-w-0 p-4">
              <div className="sol-mono mb-2 flex flex-wrap items-center justify-between gap-2 text-[11px] font-semibold text-[var(--sol-ink)]">
                <span>{isZh ? "1.6PX 仪器图标族" : "1.6PX INSTRUMENT ICONS"}</span>
                <span className="text-[var(--sol-ink-muted)]">lucide-react</span>
              </div>
              <div className="mt-2 flex flex-wrap items-center gap-3 text-[var(--sol-accent-text)]">
                {[Compass, Microscope, FlaskConical, BookOpen, Cpu, Layers, Terminal, Activity].map(
                  (Ic, i) => (
                    <span
                      key={i}
                      style={{
                        backgroundColor: "var(--sol-bg-card)",
                        borderColor: "var(--sol-border)",
                        borderRadius: "var(--sol-radius-ctrl)",
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center border"
                    >
                      <SolIcon icon={Ic} size="sm" />
                    </span>
                  )
                )}
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SolarizedPrecisionPrimitivesDemo;
