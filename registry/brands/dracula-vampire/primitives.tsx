import {
  AlertCircle,
  Check,
  Code2,
  Cpu,
  Layers,
  Moon,
  Palette,
  Play,
  RotateCcw,
  Shield,
  Sliders,
  Sparkles,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type DrcLocale = "zh" | "en";
export type DrcAccentId = "purple" | "pink" | "cyan" | "green";
export type DrcIconSize = "xs" | "sm" | "md" | "lg";

export type DrcSyntaxTone =
  | "plain"
  | "purple"
  | "pink"
  | "cyan"
  | "green"
  | "orange"
  | "yellow"
  | "red"
  | "muted"
  | "accent";

export interface DrcCodeToken {
  text: string;
  tone?: DrcSyntaxTone;
  italic?: boolean;
}

export interface DrcCodeLine {
  tokens: DrcCodeToken[];
  highlight?: boolean;
}

export function drcAccentClass(accent: DrcAccentId): string {
  return `drc-accent-${accent}`;
}

/**
 * Clean-room nocturnal crescent-prism emblem for Nocturne IDE (zero third-party mascots).
 */
export function DrcCrescentMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="31"
        height="31"
        rx="8"
        fill="var(--drc-bg-deep)"
        stroke="var(--drc-accent)"
        strokeWidth="1.6"
      />
      <path d="M21.5 9.5A9 9 0 1 0 26.5 23.2A7.2 7.2 0 1 1 21.5 9.5Z" fill="var(--drc-accent)" />
      <path
        d="M22.5 12.5L24.2 15.8L27.5 17.5L24.2 19.2L22.5 22.5L20.8 19.2L17.5 17.5L20.8 15.8L22.5 12.5Z"
        fill="var(--drc-pink)"
      />
    </svg>
  );
}

const DRC_ICON_SPEC: Record<DrcIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function DrcIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: DrcIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = DRC_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function DrcLoader({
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
      className={`drc-mono inline-flex items-center gap-2 text-xs text-[var(--drc-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`drc-moon-spin shrink-0 ${dim}`}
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

export interface DrcButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "purple" | "pink" | "cyan" | "green" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function DrcButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: DrcButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<DrcButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--drc-accent-fill)] bg-[var(--drc-accent-fill)] text-[var(--drc-on-accent)] hover:opacity-92",
    purple:
      "border border-[var(--drc-purple-fill)] bg-[var(--drc-purple-fill)] text-[var(--drc-on-purple)] hover:opacity-92",
    pink: "border border-[var(--drc-pink-fill)] bg-[var(--drc-pink-fill)] text-[var(--drc-on-pink)] hover:opacity-92",
    cyan: "border border-[var(--drc-cyan-fill)] bg-[var(--drc-cyan-fill)] text-[var(--drc-on-cyan)] hover:opacity-92",
    green:
      "border border-[var(--drc-green-fill)] bg-[var(--drc-green-fill)] text-[var(--drc-on-green)] hover:opacity-92",
    surface:
      "border border-[var(--drc-border-strong)] bg-[var(--drc-bg-surface)] text-[var(--drc-ink)] hover:border-[var(--drc-accent)] hover:text-[var(--drc-accent-text)]",
    outline:
      "border border-[var(--drc-border-strong)] bg-transparent text-[var(--drc-ink)] hover:border-[var(--drc-accent)] hover:text-[var(--drc-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--drc-radius-ctrl)" }}
      className={[
        "drc-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DrcLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function DrcBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "purple" | "pink" | "cyan" | "green" | "orange" | "yellow" | "red" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--drc-accent)",
      backgroundColor: "var(--drc-accent-soft)",
      color: "var(--drc-accent-text)",
    },
    purple: {
      borderColor: "var(--drc-purple)",
      backgroundColor: "var(--drc-purple-soft)",
      color: "var(--drc-purple-text)",
    },
    pink: {
      borderColor: "var(--drc-pink)",
      backgroundColor: "var(--drc-pink-soft)",
      color: "var(--drc-pink-text)",
    },
    cyan: {
      borderColor: "var(--drc-cyan)",
      backgroundColor: "var(--drc-cyan-soft)",
      color: "var(--drc-cyan-text)",
    },
    green: {
      borderColor: "var(--drc-green)",
      backgroundColor: "var(--drc-green-soft)",
      color: "var(--drc-green-text)",
    },
    orange: {
      borderColor: "var(--drc-orange)",
      backgroundColor: "var(--drc-orange-soft)",
      color: "var(--drc-orange-text)",
    },
    yellow: {
      borderColor: "var(--drc-yellow)",
      backgroundColor: "var(--drc-yellow-soft)",
      color: "var(--drc-yellow-text)",
    },
    red: {
      borderColor: "var(--drc-red)",
      backgroundColor: "var(--drc-red-soft)",
      color: "var(--drc-red-text)",
    },
    muted: {
      borderColor: "var(--drc-border-strong)",
      backgroundColor: "var(--drc-bg-surface)",
      color: "var(--drc-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--drc-radius-pill)", ...toneStyles[tone] }}
      className={`drc-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10px] font-semibold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface DrcInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function DrcInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: DrcInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="drc-mono mb-1.5 block text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--drc-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--drc-red)" : "var(--drc-border-strong)",
          backgroundColor: "var(--drc-bg-deep)",
          color: "var(--drc-ink)",
          borderRadius: "var(--drc-radius-ctrl)",
        }}
        className={[
          "drc-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--drc-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "drc-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--drc-red-text)]"
        >
          <DrcIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--drc-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DrcToggle({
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
        borderColor: checked ? "var(--drc-accent)" : "var(--drc-border-strong)",
        backgroundColor: checked ? "var(--drc-accent-soft)" : "var(--drc-bg-deep)",
        borderRadius: "var(--drc-radius-pill)",
      }}
      className="drc-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--drc-accent-fill)" : "var(--drc-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--drc-dur-bite) var(--drc-ease-synth)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function DrcTabs<T extends string>({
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
        borderColor: "var(--drc-border)",
        backgroundColor: "var(--drc-bg-surface)",
        borderRadius: "var(--drc-radius-card)",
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
              backgroundColor: active ? "var(--drc-accent-fill)" : "transparent",
              color: active ? "var(--drc-on-accent)" : "var(--drc-ink-sub)",
              borderRadius: "var(--drc-radius-ctrl)",
            }}
            className="drc-transition drc-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--drc-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-80">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const VAMPIRE_OPTIONS: {
  id: DrcAccentId;
  zh: string;
  en: string;
  dotVar: string;
}[] = [
  { id: "purple", zh: "吸血鬼紫", en: "Purple", dotVar: "var(--drc-purple)" },
  { id: "pink", zh: "电光粉", en: "Pink", dotVar: "var(--drc-pink)" },
  { id: "cyan", zh: "幽灵青", en: "Cyan", dotVar: "var(--drc-cyan)" },
  { id: "green", zh: "荧光绿", en: "Green", dotVar: "var(--drc-green)" },
];

export function DrcAccentPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: DrcAccentId;
  onChange: (next: DrcAccentId) => void;
  locale?: DrcLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 Dracula 合成强调色" : "Select Dracula synth accent"}
      style={{
        borderColor: "var(--drc-border)",
        backgroundColor: "var(--drc-bg-surface)",
        borderRadius: "var(--drc-radius-pill)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {VAMPIRE_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--drc-bg-card)" : "transparent",
              borderColor: active ? opt.dotVar : "transparent",
              color: active ? "var(--drc-ink)" : "var(--drc-ink-muted)",
              borderRadius: "var(--drc-radius-pill)",
            }}
            className="drc-transition drc-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--drc-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--drc-accent)]"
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

const DRC_SYNTAX_COLOR: Record<DrcSyntaxTone, string> = {
  plain: "var(--drc-ink)",
  purple: "var(--drc-purple-text)",
  pink: "var(--drc-pink-text)",
  cyan: "var(--drc-cyan-text)",
  green: "var(--drc-green-text)",
  orange: "var(--drc-orange-text)",
  yellow: "var(--drc-yellow-text)",
  red: "var(--drc-red-text)",
  muted: "var(--drc-ink-muted)",
  accent: "var(--drc-accent-text)",
};

export function DrcSyntaxWindow({
  filename,
  badge,
  lines,
  showLineNumbers = true,
  footer,
  className = "",
}: {
  filename: string;
  badge?: string;
  lines: DrcCodeLine[];
  showLineNumbers?: boolean;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--drc-border-strong)",
        backgroundColor: "var(--drc-bg-card)",
        borderRadius: "var(--drc-radius-card)",
        boxShadow: "var(--drc-glow-accent)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <div
        style={{
          borderColor: "var(--drc-border)",
          backgroundColor: "var(--drc-bg-deep)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
            <span
              style={{ backgroundColor: "var(--drc-red)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--drc-yellow)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
            <span
              style={{ backgroundColor: "var(--drc-green)" }}
              className="h-2.5 w-2.5 rounded-full"
            />
          </div>
          <span className="drc-mono truncate text-xs font-semibold text-[var(--drc-ink)]">
            {filename}
          </span>
        </div>
        {badge ? (
          <span className="drc-mono text-[10px] font-semibold uppercase text-[var(--drc-accent-text)]">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="overflow-x-auto py-3">
        <pre className="drc-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                backgroundColor: line.highlight ? "var(--drc-bg-sel)" : "transparent",
              }}
              className="flex px-4"
            >
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--drc-ink-muted)]">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span
                    key={tokIdx}
                    style={{
                      color: DRC_SYNTAX_COLOR[tok.tone ?? "plain"],
                      fontStyle: tok.italic ? "italic" : "normal",
                    }}
                  >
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
            borderColor: "var(--drc-border)",
            backgroundColor: "var(--drc-bg-deep)",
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
 * Interactive Primitives Lab for Dracula Gothic Synth (TN-BRAND-123).
 */
export function DraculaVampirePrimitivesDemo({ locale = "zh" }: { locale?: DrcLocale } = {}) {
  const isZh = locale === "zh";
  const [accent, setAccent] = React.useState<DrcAccentId>("purple");
  const [showLines, setShowLines] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionStep, setMotionStep] = React.useState(0);
  const [portKey, setPortKey] = React.useState("DRC-400-VSCODE");
  const [portErr, setPortErr] = React.useState("");

  const SAMPLE_TS: DrcCodeLine[] = [
    { tokens: [{ text: "// Nocturne IDE · Dracula & Alucard Spec", tone: "muted", italic: true }] },
    {
      tokens: [
        { text: "export function ", tone: "pink" },
        { text: "createNocturne", tone: "green" },
        { text: "(", tone: "plain" },
        { text: "accent", tone: "orange", italic: true },
        { text: ": ", tone: "pink" },
        { text: "SynthAccent", tone: "cyan", italic: true },
        { text: ") {", tone: "plain" },
      ],
    },
    {
      highlight: true,
      tokens: [
        { text: "  const ", tone: "pink" },
        { text: "active ", tone: "plain" },
        { text: "= ", tone: "pink" },
        { text: `"${accent}"`, tone: "yellow" },
        { text: "; // current line #44475a", tone: "muted", italic: true },
      ],
    },
    {
      tokens: [
        { text: "  return ", tone: "pink" },
        { text: "{ dark: ", tone: "plain" },
        { text: '"#282a36"', tone: "yellow" },
        { text: ", alucard: ", tone: "plain" },
        { text: "true", tone: "purple" },
        { text: ", active };", tone: "plain" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  const SWATCHES = [
    {
      token: "--drc-bg",
      label: isZh ? "Dracula 暮灰 / Alucard 暖象牙" : "Dracula BG / Alucard Ivory",
      hex: "#282A36 / #FFFBEB",
      ratio: "13.78:1 / 15.86:1",
    },
    {
      token: "--drc-bg-sel",
      label: isZh ? "选区高亮层 Current Line" : "Current Line Selection",
      hex: "#44475A / #E7E2D3",
      ratio: "8.86:1 / 12.6:1",
    },
    {
      token: "--drc-purple-fill",
      label: isZh ? "吸血鬼紫 Purple" : "Vampire Purple",
      hex: "#BD93F9 / #6132C2",
      ratio: "7.19:1 / 7.79:1",
    },
    {
      token: "--drc-pink-fill",
      label: isZh ? "电光粉 Synth Pink" : "Synth Pink",
      hex: "#FF79C6 / #A81866",
      ratio: "7.27:1 / 7.17:1",
    },
    {
      token: "--drc-cyan-fill",
      label: isZh ? "幽灵青 Spectral Cyan" : "Spectral Cyan",
      hex: "#8BE9FD / #0C6A80",
      ratio: "12.53:1 / 6.12:1",
    },
    {
      token: "--drc-green-fill",
      label: isZh ? "荧光绿 Neon Green" : "Neon Green",
      hex: "#50FA7B / #147239",
      ratio: "12.63:1 / 5.97:1",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "bite",
      label: isZh ? "控件瞬切响应 (110ms)" : "Control Bite Snap (110ms)",
      spec: "110ms · --drc-dur-bite · synth ease",
      durationMs: 110 * slowFactor,
      color: "var(--drc-accent-fill)",
    },
    {
      id: "synth",
      label: isZh ? "紫粉青绿切肤过渡 (200ms)" : "Vampire Accent Shift (200ms)",
      spec: "200ms · --drc-dur-synth · zero bounce",
      durationMs: 200 * slowFactor,
      color: "var(--drc-pink-fill)",
    },
    {
      id: "veil",
      label: isZh ? "夜帷横幅滑入 (320ms)" : "Nocturne Toast Reveal (320ms)",
      spec: "320ms · translateY(5px -> 0)",
      durationMs: 320 * slowFactor,
      color: "var(--drc-cyan-fill)",
    },
  ];

  const validatePort = () => {
    if (!portKey.trim().startsWith("DRC-")) {
      setPortErr(
        isZh
          ? "移植包编号必须以 DRC- 开头（例如 DRC-400-VSCODE）。"
          : "Port ID must start with DRC-."
      );
    } else {
      setPortErr("");
    }
  };

  return (
    <div className={`drc-root ${drcAccentClass(accent)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <DrcBadge tone="accent">
                <DrcIcon icon={Moon} size="xs" />
                <span>TN-BRAND-123</span>
              </DrcBadge>
              <DrcBadge tone="muted">
                <DrcIcon icon={Terminal} size="xs" />
                <span>DRACULA · ALUCARD · 8PX</span>
              </DrcBadge>
            </div>
            <DrcAccentPicker value={accent} onChange={setAccent} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--drc-border)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <h1 className="drc-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.08] font-bold text-[var(--drc-ink)]">
                {isZh ? "德古拉哥特合成 · 原语实验室" : "Dracula Gothic Synth · Primitives Lab"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[var(--drc-ink-sub)]">
                {isZh
                  ? "以 #282A36 暮灰暗夜与 #FFFBEB Alucard 高对比暖纸为双极画布，完整校核吸血鬼紫、电光粉、幽青与荧光绿在选区层上的 AA 对比度。"
                  : "Uniting #282A36 twilight dark mode and #FFFBEB Alucard light mode with AA-verified vampire purple, synth pink, spectral cyan, and neon green accents."}
              </p>
            </div>
            <div className="flex min-w-0 items-center gap-3 md:col-span-4 md:justify-end">
              <DrcCrescentMark className="h-10 w-10" />
              <div className="drc-mono text-[11px] text-[var(--drc-ink-muted)]">
                <div>{isZh ? "夜帷代码殿堂 · Nocturne" : "Nocturne IDE"}</div>
                <div className="font-semibold text-[var(--drc-accent-text)]">
                  SYNTH: {accent.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Swatch Ledger */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                01 · DRACULA & ALUCARD PALETTE
              </div>
              <h2 className="drc-display mt-1 text-2xl font-bold text-[var(--drc-ink)]">
                {isZh ? "暗夜与 Alucard 双模色阶账本" : "Dark & Alucard Token Ledger"}
              </h2>
            </div>
            <DrcBadge tone="green">
              <DrcIcon icon={Check} size="xs" />
              <span>WCAG 2.1 AA ≥ 4.64:1</span>
            </DrcBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div key={sw.token} className="drc-card flex min-w-0 items-center gap-3.5 p-4">
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--drc-border-strong)",
                    borderRadius: "var(--drc-radius-ctrl)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[var(--drc-ink)]">
                    {sw.label}
                  </div>
                  <div className="drc-mono mt-0.5 truncate text-[11px] text-[var(--drc-accent-text)]">
                    {sw.token}
                  </div>
                  <div className="drc-mono mt-0.5 flex flex-wrap justify-between gap-1 text-[10px] text-[var(--drc-ink-muted)]">
                    <span>{sw.hex}</span>
                    <span>{sw.ratio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: Syntax Window & Controls */}
        <section className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                02 · GOTHIC SYNTAX BUFFER
              </div>
              <label className="drc-mono inline-flex items-center gap-2 text-[11px] text-[var(--drc-ink-sub)]">
                <span>{isZh ? "行号显示" : "Line Numbers"}</span>
                <DrcToggle
                  checked={showLines}
                  onChange={setShowLines}
                  ariaLabel={isZh ? "切换行号显示" : "Toggle line numbers"}
                />
              </label>
            </div>
            <DrcSyntaxWindow
              filename="packages/nocturne/theme.ts"
              badge={`LIVE · ${accent.toUpperCase()}`}
              lines={SAMPLE_TS}
              showLineNumbers={showLines}
              footer={
                <div className="drc-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--drc-ink-muted)]">
                  <span className="text-[var(--drc-green-text)]">
                    ✓ Current Line #44475A Contrast Verified
                  </span>
                  <span>
                    <span className="drc-fang-pulse inline-block h-2.5 w-1.5 bg-[var(--drc-accent-fill)] align-middle" />{" "}
                    TS 5.8
                  </span>
                </div>
              }
            />
          </div>

          <div className="drc-card flex min-w-0 flex-col justify-between gap-5 p-5 lg:col-span-5">
            <div>
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                03 · 7-STATE SYNTH CONTROLS
              </div>
              <h3 className="drc-display mt-1 text-xl font-bold text-[var(--drc-ink)]">
                {isZh ? "交互按钮、徽章与校验态" : "Buttons, Badges & Form Validation"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <DrcButton variant="accent" size="sm">
                  <DrcIcon icon={Zap} size="xs" />
                  <span>{isZh ? "应用主题" : "Apply Theme"}</span>
                </DrcButton>
                <DrcButton variant="surface" size="sm">
                  {isZh ? "次级" : "Surface"}
                </DrcButton>
                <DrcButton variant="outline" size="sm">
                  {isZh ? "描边" : "Outline"}
                </DrcButton>
                <DrcButton variant="accent" size="sm" loading>
                  {isZh ? "编译中" : "Building"}
                </DrcButton>
                <DrcButton variant="surface" size="sm" disabled>
                  {isZh ? "禁用" : "Disabled"}
                </DrcButton>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <DrcBadge tone="purple">PURPLE</DrcBadge>
                <DrcBadge tone="pink">PINK</DrcBadge>
                <DrcBadge tone="cyan">CYAN</DrcBadge>
                <DrcBadge tone="green">GREEN</DrcBadge>
                <DrcBadge tone="orange">ORANGE</DrcBadge>
                <DrcBadge tone="yellow">STRING</DrcBadge>
                <DrcBadge tone="red">ERROR</DrcBadge>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--drc-border)] pt-4">
              <DrcInput
                label={isZh ? "主题移植包 ID (校验演示)" : "Theme Port ID (Validation)"}
                value={portKey}
                onChange={(e) => {
                  setPortKey(e.target.value);
                  if (portErr) setPortErr("");
                }}
                error={portErr}
                hint={
                  isZh
                    ? "需以 DRC- 开头；可触发错误态查看无障碍红字"
                    : "Must begin with DRC-; click Trigger Error to test role=alert"
                }
                mono
              />
              <div className="flex flex-wrap gap-2">
                <DrcButton size="sm" variant="green" onClick={validatePort}>
                  <DrcIcon icon={Check} size="xs" />
                  <span>{isZh ? "校验编号" : "Validate"}</span>
                </DrcButton>
                <DrcButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setPortKey("ERR-PORT");
                    setPortErr(
                      isZh
                        ? "移植包编号必须以 DRC- 开头（例如 DRC-400-VSCODE）。"
                        : "Port ID must start with DRC-."
                    );
                  }}
                >
                  {isZh ? "触发错误态" : "Trigger Error"}
                </DrcButton>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Motion & Icons */}
        <section className="drc-card p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="drc-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--drc-accent-text)]">
                04 · SYNTH-SNAP MOTION & 1.75PX ICONS
              </div>
              <h2 className="drc-display mt-1 text-2xl font-bold text-[var(--drc-ink)]">
                {isZh ? "夜幕合成动效与图标系统" : "Synth-Snap Motion & Icon System"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DrcButton
                size="sm"
                variant="surface"
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <DrcIcon icon={Sliders} size="xs" />
                <span>{slowFactor === 1 ? "1×" : "0.5× SLOW"}</span>
              </DrcButton>
              <DrcButton size="sm" variant="accent" onClick={() => setMotionStep((n) => n + 1)}>
                <DrcIcon icon={motionStep % 2 === 0 ? Play : RotateCcw} size="xs" />
                <span>{isZh ? "播放切肤" : "Run Motion"}</span>
              </DrcButton>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            {MOTION_TRACKS.map((track) => {
              const moved = motionStep % 2 === 1;
              return (
                <div key={track.id} className="drc-surface p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--drc-ink)]">{track.label}</span>
                    <span className="drc-mono text-[11px] text-[var(--drc-ink-muted)]">
                      {track.spec}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--drc-bg-deep)",
                      borderRadius: "var(--drc-radius-ctrl)",
                    }}
                    className="h-3 w-full overflow-hidden border border-[var(--drc-border)]"
                  >
                    <div
                      style={{
                        width: moved ? "88%" : "18%",
                        backgroundColor: track.color,
                        transition: `width ${track.durationMs}ms var(--drc-ease-synth)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--drc-border)] pt-5 sm:grid-cols-2">
            <div className="drc-surface min-w-0 p-4">
              <div className="drc-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--drc-green-text)]">
                <DrcIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "暗夜美学 · DO" : "NOCTURNE CRAFT · DO"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--drc-ink-sub)]">
                {isZh
                  ? "以 #282A36 与 #44475A 锚定暗色层次，在 Alucard 浅色模式自动切换深紫/深品红/深翡翠墨色，严禁低对比灰蓝注释。"
                  : "Ground dark panels on #282A36 and #44475A while switching Alucard light surfaces to rich jewel-toned AA inks."}
              </p>
            </div>
            <div className="drc-surface min-w-0 p-4">
              <div className="drc-mono mb-2 flex items-center justify-between text-[11px] font-semibold text-[var(--drc-ink)]">
                <span>{isZh ? "1.75PX 哥特合成图标" : "1.75PX SYNTH ICONS"}</span>
                <span className="text-[var(--drc-ink-muted)]">lucide-react</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5 text-[var(--drc-accent-text)]">
                {[Moon, Zap, Code2, Terminal, Layers, Cpu, Palette, Shield].map((Ic, i) => (
                  <span
                    key={i}
                    style={{
                      backgroundColor: "var(--drc-bg-card)",
                      borderColor: "var(--drc-border-strong)",
                      borderRadius: "var(--drc-radius-ctrl)",
                    }}
                    className="inline-flex h-8 w-8 items-center justify-center border"
                  >
                    <DrcIcon icon={Ic} size="sm" />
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

export default DraculaVampirePrimitivesDemo;
