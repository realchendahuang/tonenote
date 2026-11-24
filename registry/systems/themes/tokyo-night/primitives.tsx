import {
  Activity,
  AlertCircle,
  Check,
  Code2,
  Compass,
  Cpu,
  GitBranch,
  Layers,
  Play,
  RotateCcw,
  Sliders,
  Sparkles,
  Terminal,
  TrainFront,
} from "lucide-react";
import * as React from "react";

export type TknLocale = "zh" | "en";
export type TknSkylineId = "blue" | "violet" | "teal" | "amber";
export type TknIconSize = "xs" | "sm" | "md" | "lg";

export type TknSyntaxTone =
  | "plain"
  | "blue"
  | "violet"
  | "teal"
  | "amber"
  | "cyan"
  | "green"
  | "rose"
  | "muted"
  | "accent";

export interface TknCodeToken {
  text: string;
  tone?: TknSyntaxTone;
}

export interface TknCodeLine {
  tokens: TknCodeToken[];
  active?: boolean;
}

export function tknSkylineClass(skyline: TknSkylineId): string {
  return `tkn-accent-${skyline}`;
}

/**
 * Clean-room Tokyo skyline tower & rail signal emblem for YoruGrid.
 */
export function TknSkylineMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2.5"
        y="2.5"
        width="31"
        height="31"
        rx="7"
        fill="var(--tkn-bg-deep)"
        stroke="var(--tkn-border-strong)"
        strokeWidth="1.6"
      />
      <rect x="8" y="18" width="4" height="10" rx="1" fill="var(--tkn-blue)" />
      <rect x="13.5" y="11" width="4.5" height="17" rx="1" fill="var(--tkn-violet)" />
      <rect x="19.5" y="15" width="4" height="13" rx="1" fill="var(--tkn-teal)" />
      <rect x="25" y="20" width="3.5" height="8" rx="1" fill="var(--tkn-amber)" />
      <line
        x1="7"
        y1="28.5"
        x2="29"
        y2="28.5"
        stroke="var(--tkn-accent)"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

const TKN_ICON_SPEC: Record<TknIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.75 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.55 },
};

export function TknIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TknIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TKN_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function TknLoader({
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
      className={`tkn-mono inline-flex items-center gap-2 text-xs text-[var(--tkn-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`tkn-orbit-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.24"
          strokeWidth="2.3"
        />
        <path
          d="M12 3a9 9 0 0 1 8.5 6"
          stroke="currentColor"
          strokeWidth="2.3"
          strokeLinecap="round"
        />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface TknButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "blue" | "violet" | "teal" | "amber" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function TknButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TknButtonProps) {
  const sizeClass = size === "sm" ? "h-8 px-3 text-xs" : "h-10 px-4 text-xs";

  const variantClass: Record<NonNullable<TknButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--tkn-accent-fill)] bg-[var(--tkn-accent-fill)] text-[var(--tkn-on-accent)] hover:opacity-92",
    blue: "border border-[var(--tkn-blue-fill)] bg-[var(--tkn-blue-fill)] text-[var(--tkn-on-blue)] hover:opacity-92",
    violet:
      "border border-[var(--tkn-violet-fill)] bg-[var(--tkn-violet-fill)] text-[var(--tkn-on-violet)] hover:opacity-92",
    teal: "border border-[var(--tkn-teal-fill)] bg-[var(--tkn-teal-fill)] text-[var(--tkn-on-teal)] hover:opacity-92",
    amber:
      "border border-[var(--tkn-amber-fill)] bg-[var(--tkn-amber-fill)] text-[var(--tkn-on-amber)] hover:opacity-92",
    surface:
      "border border-[var(--tkn-border-strong)] bg-[var(--tkn-bg-surface)] text-[var(--tkn-ink)] hover:border-[var(--tkn-accent)] hover:text-[var(--tkn-accent-text)]",
    outline:
      "border border-[var(--tkn-border-strong)] bg-transparent text-[var(--tkn-ink)] hover:border-[var(--tkn-accent)] hover:text-[var(--tkn-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--tkn-radius-ctrl)" }}
      className={[
        "tkn-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TknLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function TknBadge({
  children,
  tone = "accent",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "accent" | "blue" | "violet" | "teal" | "amber" | "cyan" | "green" | "rose" | "muted";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    accent: {
      borderColor: "var(--tkn-accent)",
      backgroundColor: "var(--tkn-accent-soft)",
      color: "var(--tkn-accent-text)",
    },
    blue: {
      borderColor: "var(--tkn-blue)",
      backgroundColor: "var(--tkn-blue-soft)",
      color: "var(--tkn-blue-text)",
    },
    violet: {
      borderColor: "var(--tkn-violet)",
      backgroundColor: "var(--tkn-violet-soft)",
      color: "var(--tkn-violet-text)",
    },
    teal: {
      borderColor: "var(--tkn-teal)",
      backgroundColor: "var(--tkn-teal-soft)",
      color: "var(--tkn-teal-text)",
    },
    amber: {
      borderColor: "var(--tkn-amber)",
      backgroundColor: "var(--tkn-amber-soft)",
      color: "var(--tkn-amber-text)",
    },
    cyan: {
      borderColor: "var(--tkn-cyan)",
      backgroundColor: "var(--tkn-cyan-soft)",
      color: "var(--tkn-cyan-text)",
    },
    green: {
      borderColor: "var(--tkn-green)",
      backgroundColor: "var(--tkn-green-soft)",
      color: "var(--tkn-green-text)",
    },
    rose: {
      borderColor: "var(--tkn-rose)",
      backgroundColor: "var(--tkn-rose-soft)",
      color: "var(--tkn-rose-text)",
    },
    muted: {
      borderColor: "var(--tkn-border-strong)",
      backgroundColor: "var(--tkn-bg-surface)",
      color: "var(--tkn-ink-sub)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--tkn-radius-ctrl)", ...toneStyles[tone] }}
      className={`tkn-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-semibold tracking-[0.06em] whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

export interface TknInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function TknInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: TknInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="tkn-mono mb-1.5 block text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--tkn-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--tkn-rose)" : "var(--tkn-border-strong)",
          backgroundColor: "var(--tkn-bg-deep)",
          color: "var(--tkn-ink)",
          borderRadius: "var(--tkn-radius-ctrl)",
        }}
        className={[
          "tkn-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--tkn-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "tkn-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--tkn-rose-text)]"
        >
          <TknIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--tkn-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TknToggle({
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
        borderColor: checked ? "var(--tkn-accent)" : "var(--tkn-border-strong)",
        backgroundColor: checked ? "var(--tkn-accent-soft)" : "var(--tkn-bg-deep)",
        borderRadius: "var(--tkn-radius-pill)",
      }}
      className="tkn-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--tkn-accent-fill)" : "var(--tkn-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--tkn-dur-rail) var(--tkn-ease-rail)",
        }}
        className="block h-4 w-4 rounded-full"
      />
    </button>
  );
}

export function TknTabs<T extends string>({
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
        borderColor: "var(--tkn-border)",
        backgroundColor: "var(--tkn-bg-surface)",
        borderRadius: "var(--tkn-radius-card)",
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
              backgroundColor: active ? "var(--tkn-accent-fill)" : "transparent",
              color: active ? "var(--tkn-on-accent)" : "var(--tkn-ink-sub)",
              borderRadius: "var(--tkn-radius-ctrl)",
            }}
            className="tkn-transition tkn-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--tkn-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]"
          >
            <span>{opt.label}</span>
            {opt.count ? <span className="opacity-80">{opt.count}</span> : null}
          </button>
        );
      })}
    </div>
  );
}

const SKYLINE_OPTIONS: {
  id: TknSkylineId;
  zh: string;
  en: string;
  dotVar: string;
}[] = [
  { id: "blue", zh: "电光蓝", en: "Blue", dotVar: "var(--tkn-blue)" },
  { id: "violet", zh: "紫罗兰", en: "Violet", dotVar: "var(--tkn-violet)" },
  { id: "teal", zh: "港湾青", en: "Teal", dotVar: "var(--tkn-teal)" },
  { id: "amber", zh: "琥珀金", en: "Amber", dotVar: "var(--tkn-amber)" },
];

export function TknSkylinePicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: TknSkylineId;
  onChange: (next: TknSkylineId) => void;
  locale?: TknLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换东京午夜天际线强调色" : "Select Tokyo Night skyline accent"}
      style={{
        borderColor: "var(--tkn-border)",
        backgroundColor: "var(--tkn-bg-surface)",
        borderRadius: "var(--tkn-radius-card)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {SKYLINE_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            style={{
              backgroundColor: active ? "var(--tkn-bg-card)" : "transparent",
              borderColor: active ? opt.dotVar : "transparent",
              color: active ? "var(--tkn-ink)" : "var(--tkn-ink-muted)",
              borderRadius: "var(--tkn-radius-ctrl)",
            }}
            className="tkn-transition tkn-mono inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-[11px] font-semibold whitespace-nowrap hover:text-[var(--tkn-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--tkn-accent)]"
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

const TKN_SYNTAX_COLOR: Record<TknSyntaxTone, string> = {
  plain: "var(--tkn-ink)",
  blue: "var(--tkn-blue-text)",
  violet: "var(--tkn-violet-text)",
  teal: "var(--tkn-teal-text)",
  amber: "var(--tkn-amber-text)",
  cyan: "var(--tkn-cyan-text)",
  green: "var(--tkn-green-text)",
  rose: "var(--tkn-rose-text)",
  muted: "var(--tkn-ink-muted)",
  accent: "var(--tkn-accent-text)",
};

export function TknLspWindow({
  filename,
  badge,
  lines,
  showLineNumbers = true,
  footer,
  className = "",
}: {
  filename: string;
  badge?: string;
  lines: TknCodeLine[];
  showLineNumbers?: boolean;
  footer?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--tkn-border-strong)",
        backgroundColor: "var(--tkn-bg-card)",
        borderRadius: "var(--tkn-radius-card)",
      }}
      className={`min-w-0 overflow-hidden border ${className}`}
    >
      <div
        style={{
          borderColor: "var(--tkn-border)",
          backgroundColor: "var(--tkn-bg-deep)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-3.5 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2.5">
          <span
            style={{ backgroundColor: "var(--tkn-accent)" }}
            className="h-3 w-1 shrink-0 rounded-full"
            aria-hidden="true"
          />
          <span className="tkn-mono truncate text-xs font-semibold text-[var(--tkn-ink)]">
            {filename}
          </span>
        </div>
        {badge ? (
          <span className="tkn-mono text-[10px] font-semibold uppercase text-[var(--tkn-accent-text)]">
            {badge}
          </span>
        ) : null}
      </div>

      <div className="overflow-x-auto py-3">
        <pre className="tkn-mono m-0 text-xs leading-[1.75]">
          {lines.map((line, lineIdx) => (
            <div
              key={lineIdx}
              style={{
                backgroundColor: line.active ? "var(--tkn-bg-storm)" : "transparent",
              }}
              className="flex px-4"
            >
              {showLineNumbers ? (
                <span className="mr-4 inline-block w-5 shrink-0 select-none text-right text-[var(--tkn-ink-muted)]">
                  {lineIdx + 1}
                </span>
              ) : null}
              <code className="whitespace-pre">
                {line.tokens.map((tok, tokIdx) => (
                  <span key={tokIdx} style={{ color: TKN_SYNTAX_COLOR[tok.tone ?? "plain"] }}>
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
            borderColor: "var(--tkn-border)",
            backgroundColor: "var(--tkn-bg-deep)",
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
 * Interactive Primitives Lab for Tokyo Night (TN-THEME-058).
 */
export function TokyoNightPrimitivesDemo({ locale = "zh" }: { locale?: TknLocale } = {}) {
  const isZh = locale === "zh";
  const [skyline, setSkyline] = React.useState<TknSkylineId>("blue");
  const [showLines, setShowLines] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [motionStep, setMotionStep] = React.useState(0);
  const [serverId, setServerId] = React.useState("TKN-LSP-LUA");
  const [serverErr, setServerErr] = React.useState("");

  const SAMPLE_LUA: TknCodeLine[] = [
    { tokens: [{ text: "-- YoruGrid · tokyonight.nvim Night / Storm / Day", tone: "muted" }] },
    {
      tokens: [
        { text: "require", tone: "violet" },
        { text: "(", tone: "plain" },
        { text: '"tokyonight"', tone: "green" },
        { text: ").", tone: "plain" },
        { text: "setup", tone: "blue" },
        { text: "({", tone: "plain" },
      ],
    },
    {
      active: true,
      tokens: [
        { text: "  style", tone: "teal" },
        { text: " = ", tone: "muted" },
        { text: '"night"', tone: "amber" },
        { text: ",  -- night | storm | day", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  skyline_accent", tone: "teal" },
        { text: " = ", tone: "muted" },
        { text: `"${skyline}"`, tone: "accent" },
        { text: ",", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  dim_inactive", tone: "teal" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "amber" },
        { text: ", ", tone: "muted" },
        { text: "lualine_bold", tone: "teal" },
        { text: " = ", tone: "muted" },
        { text: "true", tone: "amber" },
      ],
    },
    { tokens: [{ text: "})", tone: "plain" }] },
  ];

  const SWATCHES = [
    {
      token: "--tkn-bg",
      label: isZh ? "午夜靛蓝 / 东京白昼" : "Tokyo Night / Tokyo Day",
      hex: "#1A1B26 / #E1E2E7",
      ratio: "10.59:1 / 9.80:1",
    },
    {
      token: "--tkn-bg-surface",
      label: isZh ? "Storm 浮层面板" : "Storm Elevated Pane",
      hex: "#24283B / #F0F1F5",
      ratio: "9.02:1 / 11.23:1",
    },
    {
      token: "--tkn-blue-fill",
      label: isZh ? "电光蓝 Electric Blue" : "Electric Blue",
      hex: "#7AA2F7 / #2450AD",
      ratio: "7.14:1 / 7.43:1",
    },
    {
      token: "--tkn-violet-fill",
      label: isZh ? "紫罗兰 Skyline Violet" : "Skyline Violet",
      hex: "#BB9AF7 / #63389C",
      ratio: "7.77:1 / 8.15:1",
    },
    {
      token: "--tkn-teal-fill",
      label: isZh ? "港湾青 Harbor Teal" : "Harbor Teal",
      hex: "#73DACA / #0E665F",
      ratio: "10.80:1 / 6.81:1",
    },
    {
      token: "--tkn-amber-fill",
      label: isZh ? "琥珀金 Shinjuku Amber" : "Shinjuku Amber",
      hex: "#E0AF68 / #7D4F06",
      ratio: "8.99:1 / 7.02:1",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "rail",
      label: isZh ? "轨道切换微吸 (120ms)" : "Rail Switch Detent (120ms)",
      spec: "120ms · --tkn-dur-rail · rail ease",
      durationMs: 120 * slowFactor,
      color: "var(--tkn-accent-fill)",
    },
    {
      id: "skyline",
      label: isZh ? "天际线四色过渡 (210ms)" : "Skyline Accent Cross-Fade (210ms)",
      spec: "210ms · --tkn-dur-skyline · zero bounce",
      durationMs: 210 * slowFactor,
      color: "var(--tkn-violet-fill)",
    },
    {
      id: "signal",
      label: isZh ? "同步信号栏滑入 (320ms)" : "Sync Signal Banner (320ms)",
      spec: "320ms · translateY(5px -> 0)",
      durationMs: 320 * slowFactor,
      color: "var(--tkn-teal-fill)",
    },
  ];

  const validateServer = () => {
    if (!serverId.trim().startsWith("TKN-")) {
      setServerErr(
        isZh ? "LSP 节点编号须以 TKN- 开头（例如 TKN-LSP-LUA）。" : "LSP ID must start with TKN-."
      );
    } else {
      setServerErr("");
    }
  };

  return (
    <div className={`tkn-root ${tknSkylineClass(skyline)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-[1200px] px-4 py-10 sm:px-8 sm:py-14">
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <TknBadge tone="accent">
                <TknIcon icon={TrainFront} size="xs" />
                <span>TN-THEME-058</span>
              </TknBadge>
              <TknBadge tone="muted">
                <TknIcon icon={Terminal} size="xs" />
                <span>NIGHT · STORM · DAY</span>
              </TknBadge>
            </div>
            <TknSkylinePicker value={skyline} onChange={setSkyline} locale={locale} />
          </div>

          <div
            style={{ borderColor: "var(--tkn-border)" }}
            className="grid grid-cols-1 gap-6 border-y py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <h1 className="tkn-display text-[clamp(2rem,4.5vw,3.3rem)] leading-[1.08] font-bold text-[var(--tkn-ink)]">
                {isZh ? "东京午夜霓虹 · 原语实验室" : "Tokyo Night · Primitives Lab"}
              </h1>
              <p className="mt-3 max-w-2xl text-sm leading-[1.75] text-[var(--tkn-ink-sub)]">
                {isZh
                  ? "以 #1A1B26 午夜靛蓝与 #24283B Storm 建筑浮层为核心，结合 #E1E2E7 东京白昼模式与电光蓝、紫罗兰、港湾青、琥珀金四色天际线语义体系。"
                  : "Engineered on #1A1B26 midnight indigo and #24283B Storm elevation layers paired with Tokyo Night Day light mode and AA-verified skyline accents."}
              </p>
            </div>
            <div className="flex min-w-0 items-center gap-3 md:col-span-4 md:justify-end">
              <TknSkylineMark className="h-10 w-10" />
              <div className="tkn-mono text-[11px] text-[var(--tkn-ink-muted)]">
                <div>{isZh ? "夜轨研发台 · YoruGrid" : "YoruGrid Workspace"}</div>
                <div className="font-semibold text-[var(--tkn-accent-text)]">
                  SKYLINE: {skyline.toUpperCase()}
                </div>
              </div>
            </div>
          </div>
        </header>

        {/* Section 1: Swatch Ledger */}
        <section className="mb-12">
          <div className="mb-5 flex flex-wrap items-end justify-between gap-2">
            <div>
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                01 · NIGHT, STORM & DAY PALETTE
              </div>
              <h2 className="tkn-display mt-1 text-2xl font-bold text-[var(--tkn-ink)]">
                {isZh ? "午夜与白昼双极色板账本" : "Night & Day Dual-Mode Swatch Ledger"}
              </h2>
            </div>
            <TknBadge tone="green">
              <TknIcon icon={Check} size="xs" />
              <span>WCAG 2.1 AA ≥ 5.21:1</span>
            </TknBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div key={sw.token} className="tkn-card flex min-w-0 items-center gap-3.5 p-4">
                <span
                  style={{
                    backgroundColor: `var(${sw.token})`,
                    borderColor: "var(--tkn-border-strong)",
                    borderRadius: "var(--tkn-radius-ctrl)",
                  }}
                  className="h-11 w-11 shrink-0 border"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-semibold text-[var(--tkn-ink)]">
                    {sw.label}
                  </div>
                  <div className="tkn-mono mt-0.5 truncate text-[11px] text-[var(--tkn-accent-text)]">
                    {sw.token}
                  </div>
                  <div className="tkn-mono mt-0.5 flex flex-wrap justify-between gap-1 text-[10px] text-[var(--tkn-ink-muted)]">
                    <span>{sw.hex}</span>
                    <span>{sw.ratio}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Section 2: LSP Buffer & Controls */}
        <section className="mb-12 grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-7">
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                02 · NEOVIM LSP BUFFER
              </div>
              <label className="tkn-mono inline-flex items-center gap-2 text-[11px] text-[var(--tkn-ink-sub)]">
                <span>{isZh ? "行号显示" : "Line Numbers"}</span>
                <TknToggle
                  checked={showLines}
                  onChange={setShowLines}
                  ariaLabel={isZh ? "切换行号显示" : "Toggle line numbers"}
                />
              </label>
            </div>
            <TknLspWindow
              filename="~/.config/nvim/lua/plugins/tokyonight.lua"
              badge={`LSP · ${skyline.toUpperCase()}`}
              lines={SAMPLE_LUA}
              showLineNumbers={showLines}
              footer={
                <div className="tkn-mono flex flex-wrap items-center justify-between gap-2 text-[10px] text-[var(--tkn-ink-muted)]">
                  <span className="text-[var(--tkn-teal-text)]">
                    ● lua_ls attached · 0 errors · 0 warnings
                  </span>
                  <span>
                    <span className="tkn-signal-blink inline-block h-2.5 w-1.5 bg-[var(--tkn-accent-fill)] align-middle" />{" "}
                    NVIM 0.11
                  </span>
                </div>
              }
            />
          </div>

          <div className="tkn-card flex min-w-0 flex-col justify-between gap-5 p-5 lg:col-span-5">
            <div>
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                03 · 7-STATE ARCHITECTURAL CONTROLS
              </div>
              <h3 className="tkn-display mt-1 text-xl font-bold text-[var(--tkn-ink)]">
                {isZh ? "按钮、诊断徽章与输入校验" : "Buttons, Diagnostics & Inputs"}
              </h3>

              <div className="mt-4 flex flex-wrap gap-2">
                <TknButton variant="accent" size="sm">
                  <TknIcon icon={Activity} size="xs" />
                  <span>{isZh ? "同步插件" : "Lazy Sync"}</span>
                </TknButton>
                <TknButton variant="surface" size="sm">
                  {isZh ? "Storm 层" : "Storm"}
                </TknButton>
                <TknButton variant="outline" size="sm">
                  {isZh ? "线框" : "Outline"}
                </TknButton>
                <TknButton variant="accent" size="sm" loading>
                  {isZh ? "索引中" : "Indexing"}
                </TknButton>
                <TknButton variant="surface" size="sm" disabled>
                  {isZh ? "离线" : "Offline"}
                </TknButton>
              </div>

              <div className="mt-4 flex flex-wrap gap-1.5">
                <TknBadge tone="blue">BLUE</TknBadge>
                <TknBadge tone="violet">VIOLET</TknBadge>
                <TknBadge tone="teal">TEAL</TknBadge>
                <TknBadge tone="amber">WARN</TknBadge>
                <TknBadge tone="cyan">HINT</TknBadge>
                <TknBadge tone="green">OK</TknBadge>
                <TknBadge tone="rose">ERROR</TknBadge>
              </div>
            </div>

            <div className="space-y-3 border-t border-[var(--tkn-border)] pt-4">
              <TknInput
                label={isZh ? "LSP 服务节点 ID (校验演示)" : "LSP Server ID (Validation)"}
                value={serverId}
                onChange={(e) => {
                  setServerId(e.target.value);
                  if (serverErr) setServerErr("");
                }}
                error={serverErr}
                hint={
                  isZh
                    ? "需以 TKN- 开头；可触发错误态检查 Rose 警示色"
                    : "Must begin with TKN-; trigger error to inspect Rose alert state"
                }
                mono
              />
              <div className="flex flex-wrap gap-2">
                <TknButton size="sm" variant="teal" onClick={validateServer}>
                  <TknIcon icon={Check} size="xs" />
                  <span>{isZh ? "校验节点" : "Validate"}</span>
                </TknButton>
                <TknButton
                  size="sm"
                  variant="outline"
                  onClick={() => {
                    setServerId("ERR-LSP");
                    setServerErr(
                      isZh
                        ? "LSP 节点编号须以 TKN- 开头（例如 TKN-LSP-LUA）。"
                        : "LSP ID must start with TKN-."
                    );
                  }}
                >
                  {isZh ? "触发错误态" : "Trigger Error"}
                </TknButton>
              </div>
            </div>
          </div>
        </section>

        {/* Section 3: Motion & Icons */}
        <section className="tkn-card p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="tkn-mono text-[10px] font-semibold tracking-[0.12em] uppercase text-[var(--tkn-accent-text)]">
                04 · COMMUTER-RAIL MOTION & 1.65PX ICONS
              </div>
              <h2 className="tkn-display mt-1 text-2xl font-bold text-[var(--tkn-ink)]">
                {isZh ? "轨道滑行动效与建筑图标" : "Rail-Glide Motion & Architectural Icons"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <TknButton
                size="sm"
                variant="surface"
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <TknIcon icon={Sliders} size="xs" />
                <span>{slowFactor === 1 ? "1×" : "0.5× SLOW"}</span>
              </TknButton>
              <TknButton size="sm" variant="accent" onClick={() => setMotionStep((n) => n + 1)}>
                <TknIcon icon={motionStep % 2 === 0 ? Play : RotateCcw} size="xs" />
                <span>{isZh ? "触发轨道滑行" : "Run Glide"}</span>
              </TknButton>
            </div>
          </div>

          <div className="mb-6 space-y-3">
            {MOTION_TRACKS.map((track) => {
              const moved = motionStep % 2 === 1;
              return (
                <div key={track.id} className="tkn-storm p-3.5">
                  <div className="mb-2 flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--tkn-ink)]">{track.label}</span>
                    <span className="tkn-mono text-[11px] text-[var(--tkn-ink-muted)]">
                      {track.spec}
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--tkn-bg-deep)",
                      borderRadius: "var(--tkn-radius-ctrl)",
                    }}
                    className="h-3 w-full overflow-hidden border border-[var(--tkn-border)]"
                  >
                    <div
                      style={{
                        width: moved ? "88%" : "18%",
                        backgroundColor: track.color,
                        transition: `width ${track.durationMs}ms var(--tkn-ease-rail)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="grid grid-cols-1 gap-4 border-t border-[var(--tkn-border)] pt-5 sm:grid-cols-2">
            <div className="tkn-storm min-w-0 p-4">
              <div className="tkn-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold text-[var(--tkn-green-text)]">
                <TknIcon icon={Sparkles} size="xs" />
                <span>{isZh ? "靛蓝秩序 · DO" : "SKYLINE DISCIPLINE · DO"}</span>
              </div>
              <p className="text-xs leading-relaxed text-[var(--tkn-ink-sub)]">
                {isZh
                  ? "严守 #1A1B26 Night 与 #24283B Storm 深靛蓝分层，白昼模式自动落位 #E1E2E7 柔和雾灰，严禁杂乱赛博扫描线与低对比注释。"
                  : "Maintain crisp #1A1B26 Night and #24283B Storm indigo elevation with serene #E1E2E7 Day light mode and zero tacky neon clutter."}
              </p>
            </div>
            <div className="tkn-storm min-w-0 p-4">
              <div className="tkn-mono mb-2 flex items-center justify-between text-[11px] font-semibold text-[var(--tkn-ink)]">
                <span>{isZh ? "1.65PX 建筑轨线图标" : "1.65PX RAIL ICONS"}</span>
                <span className="text-[var(--tkn-ink-muted)]">lucide-react</span>
              </div>
              <div className="mt-2 flex flex-wrap gap-2.5 text-[var(--tkn-accent-text)]">
                {[TrainFront, Code2, Terminal, GitBranch, Layers, Cpu, Activity, Compass].map(
                  (Ic, i) => (
                    <span
                      key={i}
                      style={{
                        backgroundColor: "var(--tkn-bg-card)",
                        borderColor: "var(--tkn-border-strong)",
                        borderRadius: "var(--tkn-radius-ctrl)",
                      }}
                      className="inline-flex h-8 w-8 items-center justify-center border"
                    >
                      <TknIcon icon={Ic} size="sm" />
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

export default TokyoNightPrimitivesDemo;
