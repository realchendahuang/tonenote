import {
  AlertCircle,
  BookOpen,
  Check,
  Code2,
  Feather,
  Moon,
  Palette,
  RotateCcw,
  Sparkles,
  Trees,
} from "lucide-react";
import * as React from "react";

export type RpnLocale = "zh" | "en";
export type RpnMoodId = "love" | "pine" | "foam" | "iris" | "gold";
export type RpnIconSize = "xs" | "sm" | "md" | "lg";
export type RpnBadgeTone =
  | "accent"
  | "love"
  | "pine"
  | "foam"
  | "gold"
  | "iris"
  | "rose"
  | "neutral";
export type RpnCssTone =
  | "plain"
  | "love"
  | "pine"
  | "foam"
  | "gold"
  | "iris"
  | "rose"
  | "muted"
  | "accent";

export interface RpnCssToken {
  text: string;
  tone?: RpnCssTone;
}

export interface RpnCssLine {
  tokens: RpnCssToken[];
}

export function rpnMoodClass(mood: RpnMoodId): string {
  return `rpn-mood-${mood}`;
}

/**
 * Clean-room Soho Pine Atelier botanical crescent & petal emblem.
 */
export function RpnAtelierMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect
        x="2"
        y="2"
        width="32"
        height="32"
        rx="10"
        fill="var(--rpn-bg-deep)"
        stroke="var(--rpn-rule-strong)"
        strokeWidth="1.4"
      />
      <path
        d="M21.2 9.5A8.5 8.5 0 1 0 25 23.8A6.7 6.7 0 1 1 21.2 9.5Z"
        fill="var(--rpn-gold)"
        fillOpacity="0.9"
      />
      <path
        d="M15 24.5L19.5 14.5L24 24.5H15Z"
        fill="var(--rpn-foam-soft)"
        stroke="var(--rpn-foam)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <circle cx="22.8" cy="13.2" r="2.6" fill="var(--rpn-accent)" />
    </svg>
  );
}

const RPN_ICON_SPEC: Record<RpnIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.65 },
  sm: { px: 16, stroke: 1.55 },
  md: { px: 18, stroke: 1.55 },
  lg: { px: 22, stroke: 1.45 },
};

export function RpnIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: RpnIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = RPN_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function RpnLoader({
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
      className={`rpn-mono inline-flex items-center gap-2 text-xs text-[var(--rpn-accent-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`rpn-quill-spin shrink-0 ${dim}`}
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

export interface RpnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "accent" | "love" | "pine" | "foam" | "iris" | "gold" | "surface" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function RpnButton({
  variant = "accent",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: RpnButtonProps) {
  const sizeClass = size === "sm" ? "h-9 px-3.5 text-xs" : "h-10 px-4 text-xs";
  const variantClass: Record<NonNullable<RpnButtonProps["variant"]>, string> = {
    accent:
      "border border-[var(--rpn-accent-fill)] bg-[var(--rpn-accent-fill)] text-[var(--rpn-on-accent)] hover:opacity-90 active:scale-[0.99]",
    love: "border border-[var(--rpn-love-fill)] bg-[var(--rpn-love-fill)] text-[var(--rpn-on-love)] hover:opacity-90 active:scale-[0.99]",
    pine: "border border-[var(--rpn-pine-fill)] bg-[var(--rpn-pine-fill)] text-[var(--rpn-on-pine)] hover:opacity-90 active:scale-[0.99]",
    foam: "border border-[var(--rpn-foam-fill)] bg-[var(--rpn-foam-fill)] text-[var(--rpn-on-foam)] hover:opacity-90 active:scale-[0.99]",
    iris: "border border-[var(--rpn-iris-fill)] bg-[var(--rpn-iris-fill)] text-[var(--rpn-on-iris)] hover:opacity-90 active:scale-[0.99]",
    gold: "border border-[var(--rpn-gold-fill)] bg-[var(--rpn-gold-fill)] text-[var(--rpn-on-gold)] hover:opacity-90 active:scale-[0.99]",
    surface:
      "border border-[var(--rpn-rule-strong)] bg-[var(--rpn-bg-elevated)] text-[var(--rpn-ink)] hover:border-[var(--rpn-accent)] hover:text-[var(--rpn-accent-text)]",
    outline:
      "border border-[var(--rpn-rule-strong)] bg-transparent text-[var(--rpn-ink)] hover:border-[var(--rpn-accent)] hover:text-[var(--rpn-accent-text)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
      className={[
        "rpn-transition inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <RpnLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

export function RpnBadge({
  tone = "accent",
  children,
  className = "",
}: {
  tone?: RpnBadgeTone;
  children: React.ReactNode;
  className?: string;
}) {
  const toneClass: Record<RpnBadgeTone, string> = {
    accent:
      "border-[var(--rpn-accent)]/45 bg-[var(--rpn-accent-soft)] text-[var(--rpn-accent-text)]",
    love: "border-[var(--rpn-love)]/45 bg-[var(--rpn-love-soft)] text-[var(--rpn-love-text)]",
    pine: "border-[var(--rpn-pine)]/45 bg-[var(--rpn-pine-soft)] text-[var(--rpn-pine-text)]",
    foam: "border-[var(--rpn-foam)]/45 bg-[var(--rpn-foam-soft)] text-[var(--rpn-foam-text)]",
    gold: "border-[var(--rpn-gold)]/45 bg-[var(--rpn-gold-soft)] text-[var(--rpn-gold-text)]",
    iris: "border-[var(--rpn-iris)]/45 bg-[var(--rpn-iris-soft)] text-[var(--rpn-iris-text)]",
    rose: "border-[var(--rpn-rose)]/45 bg-[var(--rpn-rose-soft)] text-[var(--rpn-rose-text)]",
    neutral:
      "border-[var(--rpn-rule-strong)] bg-[var(--rpn-bg-elevated)] text-[var(--rpn-ink-sub)]",
  };

  return (
    <span
      style={{ borderRadius: "var(--rpn-radius-pill)" }}
      className={`rpn-mono inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[11px] font-medium whitespace-nowrap ${toneClass[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface RpnInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  hint?: string;
  error?: string;
}

export function RpnInput({ label, hint, error, id, className = "", ...props }: RpnInputProps) {
  const generatedId = React.useId();
  const inputId = id ?? generatedId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={inputId} className="block text-xs font-medium text-[var(--rpn-ink-sub)]">
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
        className={[
          "rpn-transition h-10 w-full border px-3 text-sm text-[var(--rpn-ink)] placeholder:text-[var(--rpn-ink-muted)]",
          error
            ? "border-[var(--rpn-love)] bg-[var(--rpn-love-soft)]"
            : "border-[var(--rpn-rule-strong)] bg-[var(--rpn-bg-deep)] hover:border-[var(--rpn-accent)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--rpn-love-text)]"
        >
          <RpnIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--rpn-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function RpnToggle({
  checked,
  onChange,
  label,
  description,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-4 py-1.5">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--rpn-ink)]">{label}</div>
        {description ? (
          <p className="text-xs leading-relaxed text-[var(--rpn-ink-muted)]">{description}</p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{ borderRadius: "var(--rpn-radius-pill)" }}
        className={[
          "rpn-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5",
          checked
            ? "border-[var(--rpn-accent-fill)] bg-[var(--rpn-accent-fill)]"
            : "border-[var(--rpn-rule-strong)] bg-[var(--rpn-bg-elevated)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
        ].join(" ")}
      >
        <span
          style={{ borderRadius: "var(--rpn-radius-pill)" }}
          className={[
            "rpn-transition block h-4 w-4",
            checked
              ? "translate-x-5 bg-[var(--rpn-on-accent)]"
              : "translate-x-0.5 bg-[var(--rpn-ink-muted)]",
          ].join(" ")}
        />
      </button>
    </div>
  );
}

export function RpnTabs<T extends string>({
  items,
  value,
  onChange,
}: {
  items: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-1"
    >
      {items.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(item.id)}
            style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
            className={[
              "rpn-transition inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)] ring-1 ring-[var(--rpn-accent)]/45"
                : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
            ].join(" ")}
          >
            <span>{item.label}</span>
            {typeof item.count === "number" ? (
              <span className="rpn-mono text-[11px] text-[var(--rpn-ink-muted)]">{item.count}</span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const MOOD_OPTIONS: Array<{ id: RpnMoodId; token: string; zh: string; en: string }> = [
  { id: "love", token: "--rpn-love", zh: "玫瑰", en: "Love" },
  { id: "pine", token: "--rpn-pine", zh: "松青", en: "Pine" },
  { id: "foam", token: "--rpn-foam", zh: "浪沫", en: "Foam" },
  { id: "iris", token: "--rpn-iris", zh: "鸢尾", en: "Iris" },
  { id: "gold", token: "--rpn-gold", zh: "暖金", en: "Gold" },
];

export function RpnMoodPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: RpnMoodId;
  onChange: (next: RpnMoodId) => void;
  locale?: RpnLocale;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="group"
      aria-label={isZh ? "诗意主色切换" : "Poetic mood accent"}
      className="inline-flex max-w-full flex-wrap items-center gap-1.5"
    >
      {MOOD_OPTIONS.map((opt) => {
        const active = opt.id === value;
        return (
          <button
            key={opt.id}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.id)}
            style={{ borderRadius: "var(--rpn-radius-pill)" }}
            className={[
              "rpn-transition inline-flex cursor-pointer items-center gap-1.5 border px-2.5 py-1 text-xs font-medium whitespace-nowrap",
              active
                ? "border-[var(--rpn-accent)] bg-[var(--rpn-accent-soft)] text-[var(--rpn-accent-text)]"
                : "border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] text-[var(--rpn-ink-sub)] hover:border-[var(--rpn-rule-strong)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
            ].join(" ")}
          >
            <span
              style={{ backgroundColor: `var(${opt.token})` }}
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

const RPN_CSS_TONE_CLASS: Record<RpnCssTone, string> = {
  plain: "text-[var(--rpn-ink)]",
  love: "text-[var(--rpn-love-text)]",
  pine: "text-[var(--rpn-pine-text)]",
  foam: "text-[var(--rpn-foam-text)]",
  gold: "text-[var(--rpn-gold-text)]",
  iris: "text-[var(--rpn-iris-text)]",
  rose: "text-[var(--rpn-rose-text)]",
  muted: "text-[var(--rpn-ink-muted)]",
  accent: "text-[var(--rpn-accent-text)]",
};

export function RpnCssWindow({
  filename,
  tag,
  lines,
}: {
  filename: string;
  tag?: string;
  lines: RpnCssLine[];
}) {
  return (
    <div className="rpn-panel-deep min-w-0 overflow-hidden">
      <div className="flex items-center justify-between gap-2 border-b border-[var(--rpn-rule)] bg-[var(--rpn-bg-elevated)] px-3.5 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <RpnIcon icon={Code2} size="xs" className="text-[var(--rpn-accent-text)]" />
          <span className="rpn-mono truncate text-xs font-medium text-[var(--rpn-ink)]">
            {filename}
          </span>
        </div>
        {tag ? (
          <span className="rpn-mono shrink-0 text-[10px] uppercase tracking-[0.12em] text-[var(--rpn-accent-text)]">
            {tag}
          </span>
        ) : null}
      </div>
      <div className="rpn-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span className="w-5 shrink-0 select-none text-right text-[var(--rpn-ink-muted)]">
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={RPN_CSS_TONE_CLASS[tok.tone ?? "plain"]}>
                    {tok.text}
                  </span>
                ))}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function RosePinePrimitives({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [tab, setTab] = React.useState<"palette" | "controls" | "motion">("palette");
  const [loading, setLoading] = React.useState(false);
  const [softSerif, setSoftSerif] = React.useState(true);
  const [slugInput, setSlugInput] = React.useState("soho-autumn-folio");
  const [slugError, setSlugError] = React.useState("");
  const [replayKey, setReplayKey] = React.useState(0);

  const checkSlug = (val: string) => {
    setSlugInput(val);
    if (!/^[a-z0-9-]+$/.test(val.trim())) {
      setSlugError(
        isZh
          ? "卷册代号仅允许小写字母、数字与连字符（如 soho-autumn-folio）。"
          : "Folio slug must use lowercase letters, digits, and hyphens only."
      );
    } else {
      setSlugError("");
    }
  };

  const handlePreviewBuild = () => {
    setLoading(true);
    window.setTimeout(() => setLoading(false), 650);
  };

  const CSS_PREVIEW: RpnCssLine[] = [
    { tokens: [{ text: "/* Rosé Pine Main & Dawn CSS variables */", tone: "muted" }] },
    {
      tokens: [
        { text: ".atelier-sheet", tone: "iris" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  --surface", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: "var(--rpn-bg-surface)", tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --accent", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: `var(--rpn-${mood})`, tone: "accent" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --radius", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: "12px", tone: "rose" },
        { text: ";", tone: "muted" },
      ],
    },
    { tokens: [{ text: "}", tone: "plain" }] },
  ];

  const SWATCHES = [
    { token: "--rpn-bg", name: "Base" },
    { token: "--rpn-bg-surface", name: "Surface" },
    { token: "--rpn-bg-elevated", name: "Overlay" },
    { token: "--rpn-love", name: "Love" },
    { token: "--rpn-pine", name: "Pine" },
    { token: "--rpn-foam", name: "Foam" },
    { token: "--rpn-gold", name: "Gold" },
    { token: "--rpn-iris", name: "Iris" },
    { token: "--rpn-rose", name: "Rose" },
  ];

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="rpn-card space-y-4 p-5">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <RpnAtelierMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="rpn-display text-xl font-semibold text-[var(--rpn-ink)]">
                    {isZh ? "玫瑰松木原语实验室" : "Rosé Pine Primitives Lab"}
                  </h1>
                  <RpnBadge tone="accent">TN-BRAND-118</RpnBadge>
                </div>
                <p className="mt-1 text-xs text-[var(--rpn-ink-sub)]">
                  {isZh
                    ? "Rosé Pine Main 深邃暮紫与 Dawn 暖晨羊皮纸双极性色阶、实时五色诗意换肤与七态控件。"
                    : "Main twilight & Dawn parchment tokens, live 5-accent poetic tinting, and 7-state accessible primitives."}
                </p>
              </div>
            </div>
            <RpnTabs
              value={tab}
              onChange={setTab}
              items={[
                { id: "palette", label: isZh ? "诗意色板" : "Palette" },
                { id: "controls", label: isZh ? "七态控件" : "Controls" },
                { id: "motion", label: isZh ? "图标与动效" : "Motion" },
              ]}
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[var(--rpn-rule)] pt-3">
            <span className="rpn-mono text-[11px] uppercase tracking-[0.1em] text-[var(--rpn-ink-muted)]">
              {isZh ? "实时主调切换" : "Live Poetic Accent"}
            </span>
            <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
          </div>
        </header>

        {tab === "palette" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="rpn-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "暮紫与晨纸九阶色板" : "Main & Dawn Swatch Ledger"}
              </h2>
              <div className="grid grid-cols-3 gap-2.5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                    className="min-w-0 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-2.5"
                  >
                    <div
                      style={{
                        backgroundColor: `var(${sw.token})`,
                        borderRadius: "var(--rpn-radius-ctrl)",
                      }}
                      className="h-9 w-full border border-[var(--rpn-rule-strong)]"
                    />
                    <div className="mt-2 truncate text-xs font-medium text-[var(--rpn-ink)]">
                      {sw.name}
                    </div>
                    <div className="rpn-mono truncate text-[10.5px] text-[var(--rpn-ink-muted)]">
                      {sw.token}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            <section className="min-w-0 space-y-4 lg:col-span-5">
              <RpnCssWindow filename="rose-pine-theme.css" tag="CSS VARS" lines={CSS_PREVIEW} />
              <div className="rpn-card space-y-2.5 p-4">
                <div className="rpn-mono text-[11px] uppercase tracking-[0.1em] text-[var(--rpn-ink-muted)]">
                  {isZh ? "低饱和诗意胶囊" : "Low-Saturation Semantic Badges"}
                </div>
                <div className="flex flex-wrap gap-2">
                  <RpnBadge tone="love">Love</RpnBadge>
                  <RpnBadge tone="pine">Pine</RpnBadge>
                  <RpnBadge tone="foam">Foam</RpnBadge>
                  <RpnBadge tone="gold">Gold</RpnBadge>
                  <RpnBadge tone="iris">Iris</RpnBadge>
                  <RpnBadge tone="rose">Rose</RpnBadge>
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rpn-card min-w-0 space-y-4 p-5">
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "实心主调与七态按钮" : "Mood Buttons & States"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <RpnButton variant="accent" loading={loading} onClick={handlePreviewBuild}>
                  <RpnIcon icon={Feather} size="xs" />
                  {isZh ? "排版预览" : "Typeset"}
                </RpnButton>
                <RpnButton variant="pine">{isZh ? "松青按钮" : "Pine"}</RpnButton>
                <RpnButton variant="foam">{isZh ? "浪沫按钮" : "Foam"}</RpnButton>
                <RpnButton variant="iris">{isZh ? "鸢尾按钮" : "Iris"}</RpnButton>
                <RpnButton variant="gold">{isZh ? "暖金按钮" : "Gold"}</RpnButton>
                <RpnButton variant="surface">{isZh ? "次级" : "Surface"}</RpnButton>
                <RpnButton variant="outline" disabled>
                  {isZh ? "禁用" : "Disabled"}
                </RpnButton>
              </div>
              <div className="border-t border-[var(--rpn-rule)] pt-4">
                <RpnToggle
                  checked={softSerif}
                  onChange={setSoftSerif}
                  label={
                    isZh ? "启用 Fraunces 光学衬线刊头" : "Enable Fraunces Optical Serif Headings"
                  }
                  description={
                    isZh
                      ? "中文保持清晰无衬线排印，西文刊头启用柔和斜体韵律。"
                      : "Keeps CJK in crisp sans weights while setting Latin display headers in Fraunces."
                  }
                />
              </div>
            </section>

            <section className="rpn-card min-w-0 space-y-4 p-5">
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "表单校验与报错边界" : "Input Validation & Error Boundary"}
              </h2>
              <RpnInput
                label={isZh ? "卷册路由代号（可编辑测试报错）" : "Folio Slug (Edit to Test Alert)"}
                value={slugInput}
                onChange={(e) => checkSlug(e.target.value)}
                error={slugError}
                hint={
                  isZh
                    ? "输入大写或空格即可预览 aria-invalid 与 Love 红警示。"
                    : "Type uppercase letters or spaces to preview accessible Love-toned validation."
                }
              />
              <div className="flex flex-wrap gap-2">
                <RpnButton size="sm" variant="surface" onClick={() => checkSlug("Bad Slug!")}>
                  {isZh ? "触发校验错误" : "Trigger Error"}
                </RpnButton>
                <RpnButton
                  size="sm"
                  variant="outline"
                  onClick={() => checkSlug("soho-autumn-folio")}
                >
                  <RpnIcon icon={RotateCcw} size="xs" />
                  {isZh ? "恢复有效值" : "Reset Valid"}
                </RpnButton>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rpn-card min-w-0 space-y-4 p-5">
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "1.55px 诗社图标体系" : "1.55px Literary Atelier Icons"}
              </h2>
              <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
                {[
                  { icon: Feather, label: "Quill" },
                  { icon: Trees, label: "Pine" },
                  { icon: Moon, label: "Twilight" },
                  { icon: BookOpen, label: "Folio" },
                  { icon: Palette, label: "Pigment" },
                  { icon: Check, label: "Proofed" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                    className="flex flex-col items-center gap-2 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-3"
                  >
                    <RpnIcon icon={item.icon} size="md" className="text-[var(--rpn-accent-text)]" />
                    <span className="rpn-mono text-[10.5px] text-[var(--rpn-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rpn-card min-w-0 space-y-4 p-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "丝绒暮色缓升动效" : "Soho Velvet Rise Lab"}
                </h2>
                <RpnButton size="sm" variant="surface" onClick={() => setReplayKey((k) => k + 1)}>
                  <RpnIcon icon={Sparkles} size="xs" />
                  {isZh ? "重播" : "Replay"}
                </RpnButton>
              </div>
              <div
                key={replayKey}
                className="rpn-velvet-rise rpn-panel-deep flex items-center justify-between gap-3 p-4"
              >
                <div className="min-w-0">
                  <div className="text-sm font-medium text-[var(--rpn-ink)]">
                    {isZh ? "400ms 柔绒缓升与呼吸指示" : "400ms Velvet Folio Settle"}
                  </div>
                  <p className="rpn-mono mt-1 text-xs text-[var(--rpn-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <RpnLoader size="sm" label={isZh ? "校对中" : "Proofing"} />
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
