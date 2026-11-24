import {
  AlertCircle,
  Bookmark,
  BookOpen,
  Check,
  Code2,
  Compass,
  Feather,
  FileText,
  Flower2,
  LampDesk,
  Layers,
  Moon,
  Palette,
  PenTool,
  RotateCcw,
  ScrollText,
  Sparkles,
  Sun,
  Trees,
} from "lucide-react";
import * as React from "react";

export type RpnLocale = "zh" | "en";
export type RpnMoodId = "love" | "pine" | "foam" | "iris" | "gold";
export type RpnEditionId = "main" | "moon" | "dawn";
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

export interface RpnEditionSpec {
  id: RpnEditionId;
  label: { zh: string; en: string };
  monogram: string;
  atmosphere: { zh: string; en: string };
  base: string;
  surface: string;
  overlay: string;
  muted: string;
  subtle: string;
  text: string;
  love: string;
  gold: string;
  rose: string;
  pine: string;
  foam: string;
  iris: string;
}

export const RPN_EDITION_SPECS: Record<RpnEditionId, RpnEditionSpec> = {
  main: {
    id: "main",
    label: { zh: "Main 暮紫", en: "Main" },
    monogram: "MAIN",
    atmosphere: { zh: "丝绒暮紫 · 经典深色版", en: "Velvet Twilight · Signature Dark" },
    base: "#191724",
    surface: "#1f1d2e",
    overlay: "#26233a",
    muted: "#6e6a86",
    subtle: "#908caa",
    text: "#e0def4",
    love: "#eb6f92",
    gold: "#f6c177",
    rose: "#ebbcba",
    pine: "#31748f",
    foam: "#9ccfd8",
    iris: "#c4a7e7",
  },
  moon: {
    id: "moon",
    label: { zh: "Moon 靛夜", en: "Moon" },
    monogram: "MOON",
    atmosphere: { zh: "月影微靛 · 柔和夜读版", en: "Indigo Nocturne · Soft Dusk Dark" },
    base: "#232136",
    surface: "#2a273f",
    overlay: "#393552",
    muted: "#6e6a86",
    subtle: "#908caa",
    text: "#e0def4",
    love: "#eb6f92",
    gold: "#f6c177",
    rose: "#ea9a97",
    pine: "#3e8fb0",
    foam: "#9ccfd8",
    iris: "#c4a7e7",
  },
  dawn: {
    id: "dawn",
    label: { zh: "Dawn 晨纸", en: "Dawn" },
    monogram: "DAWN",
    atmosphere: { zh: "未漂羊皮 · 暖晨浅色版", en: "Warm Parchment · Sunlit Light" },
    base: "#faf4ed",
    surface: "#fffaf3",
    overlay: "#f2e9e1",
    muted: "#9893a5",
    subtle: "#797593",
    text: "#575279",
    love: "#b4637a",
    gold: "#ea9d34",
    rose: "#d7827e",
    pine: "#286983",
    foam: "#56949f",
    iris: "#907aa9",
  },
};

export interface RpnPigmentSpec {
  id: "love" | "pine" | "foam" | "gold" | "iris" | "rose";
  zh: string;
  en: string;
  poeticNote: { zh: string; en: string };
  mainHex: string;
  moonHex: string;
  dawnHex: string;
  mainVar: string;
  moonVar: string;
  dawnVar: string;
}

export const RPN_PIGMENT_SPECS: RpnPigmentSpec[] = [
  {
    id: "love",
    zh: "玫瑰 · Love",
    en: "Love",
    poeticNote: { zh: "诊断、红批与章节主丝带", en: "Diagnostics, rubric & crimson silk ribbon" },
    mainHex: "#eb6f92",
    moonHex: "#eb6f92",
    dawnHex: "#b4637a",
    mainVar: "--rpn-main-love",
    moonVar: "--rpn-moon-love",
    dawnVar: "--rpn-dawn-love",
  },
  {
    id: "pine",
    zh: "松青 · Pine",
    en: "Pine",
    poeticNote: {
      zh: "关键字、林木结构与静谧链接",
      en: "Keywords, evergreen structure & calm links",
    },
    mainHex: "#31748f",
    moonHex: "#3e8fb0",
    dawnHex: "#286983",
    mainVar: "--rpn-main-pine",
    moonVar: "--rpn-moon-pine",
    dawnVar: "--rpn-dawn-pine",
  },
  {
    id: "foam",
    zh: "海沫 · Foam",
    en: "Foam",
    poeticNote: {
      zh: "属性名、清泉高亮与校样通过",
      en: "Properties, mist highlights & proofed badges",
    },
    mainHex: "#9ccfd8",
    moonHex: "#9ccfd8",
    dawnHex: "#56949f",
    mainVar: "--rpn-main-foam",
    moonVar: "--rpn-moon-foam",
    dawnVar: "--rpn-dawn-foam",
  },
  {
    id: "gold",
    zh: "柔金 · Gold",
    en: "Gold",
    poeticNote: {
      zh: "字符串、烛光引文与手稿批注",
      en: "Strings, candlelit epigraphs & marginalia",
    },
    mainHex: "#f6c177",
    moonHex: "#f6c177",
    dawnHex: "#ea9d34",
    mainVar: "--rpn-main-gold",
    moonVar: "--rpn-moon-gold",
    dawnVar: "--rpn-dawn-gold",
  },
  {
    id: "iris",
    zh: "鸢尾 · Iris",
    en: "Iris",
    poeticNote: {
      zh: "选择器、诗集眉题与方法标识",
      en: "Selectors, stanza kickers & method glyphs",
    },
    mainHex: "#c4a7e7",
    moonHex: "#c4a7e7",
    dawnHex: "#907aa9",
    mainVar: "--rpn-main-iris",
    moonVar: "--rpn-moon-iris",
    dawnVar: "--rpn-dawn-iris",
  },
  {
    id: "rose",
    zh: "浅玫 · Rose",
    en: "Rose",
    poeticNote: {
      zh: "花瓣润饰、函数名与柔光卷首",
      en: "Petal accents, functions & soft epigraphs",
    },
    mainHex: "#ebbcba",
    moonHex: "#ea9a97",
    dawnHex: "#d7827e",
    mainVar: "--rpn-main-rose",
    moonVar: "--rpn-moon-rose",
    dawnVar: "--rpn-dawn-rose",
  },
];

export function rpnMoodClass(mood: RpnMoodId): string {
  return `rpn-mood-${mood}`;
}

export function rpnEditionClass(edition: RpnEditionId): string {
  return `rpn-edition-${edition}`;
}

/**
 * Clean-room Soho Pine Press botanical crescent, pine & rose-petal emblem.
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
      aria-label={isZh ? "诗意丝带主色切换" : "Silk-ribbon mood accent"}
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

const EDITION_RIBBON_META: Array<{
  id: RpnEditionId;
  bgVar: string;
  accentVar: string;
  zh: string;
  en: string;
  hex: string;
}> = [
  {
    id: "main",
    bgVar: "--rpn-main-base",
    accentVar: "--rpn-main-love",
    zh: "Main 暮紫",
    en: "Main",
    hex: "#191724",
  },
  {
    id: "moon",
    bgVar: "--rpn-moon-base",
    accentVar: "--rpn-moon-iris",
    zh: "Moon 靛夜",
    en: "Moon",
    hex: "#232136",
  },
  {
    id: "dawn",
    bgVar: "--rpn-dawn-base",
    accentVar: "--rpn-dawn-pine",
    zh: "Dawn 晨纸",
    en: "Dawn",
    hex: "#faf4ed",
  },
];

/**
 * Tactile 3-edition bookshop ribbon switcher for Main (#191724), Moon (#232136), and Dawn (#faf4ed).
 */
export function RpnEditionRibbon({
  value,
  onChange,
  locale = "zh",
  showHex = true,
}: {
  value: RpnEditionId;
  onChange: (next: RpnEditionId) => void;
  locale?: RpnLocale;
  showHex?: boolean;
}) {
  const isZh = locale === "zh";
  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "切换 Rosé Pine 三版本校样" : "Switch Rosé Pine edition proof"}
      style={{ borderRadius: "var(--rpn-radius-pill)" }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--rpn-rule-strong)] bg-[var(--rpn-bg-deep)] p-1"
    >
      {EDITION_RIBBON_META.map((item) => {
        const active = item.id === value;
        return (
          <button
            key={item.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(item.id)}
            style={{ borderRadius: "var(--rpn-radius-pill)" }}
            className={[
              "rpn-transition inline-flex cursor-pointer items-center gap-2 px-3 py-1 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--rpn-bg-surface)] text-[var(--rpn-accent-text)] ring-1 ring-[var(--rpn-accent)]/55"
                : "text-[var(--rpn-ink-sub)] hover:text-[var(--rpn-ink)]",
              "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
            ].join(" ")}
          >
            <span
              className="inline-flex h-3.5 w-3.5 shrink-0 items-center justify-center rounded-full border border-[var(--rpn-rule-strong)]"
              style={{ backgroundColor: `var(${item.bgVar})` }}
              aria-hidden="true"
            >
              <span
                className="h-1.5 w-1.5 rounded-full"
                style={{ backgroundColor: `var(${item.accentVar})` }}
              />
            </span>
            <span>{isZh ? item.zh : item.en}</span>
            {showHex ? (
              <span className="rpn-mono hidden text-[10px] text-[var(--rpn-ink-muted)] sm:inline">
                {item.hex}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

const SILK_BOOKMARK_VAR: Record<RpnMoodId, { fill: string; edFill: string }> = {
  love: { fill: "var(--rpn-love)", edFill: "var(--rpn-ed-love)" },
  pine: { fill: "var(--rpn-pine)", edFill: "var(--rpn-ed-pine)" },
  foam: { fill: "var(--rpn-foam)", edFill: "var(--rpn-ed-foam)" },
  gold: { fill: "var(--rpn-gold)", edFill: "var(--rpn-ed-gold)" },
  iris: { fill: "var(--rpn-iris)", edFill: "var(--rpn-ed-iris)" },
};

/**
 * Clickable notched silk-ribbon bookmark for literary stanzas & folio sections.
 */
export function RpnSilkBookmark({
  mood,
  label,
  roman,
  active = false,
  inEditionCanvas = false,
  onClick,
}: {
  mood: RpnMoodId;
  label: string;
  roman?: string;
  active?: boolean;
  inEditionCanvas?: boolean;
  onClick?: () => void;
}) {
  const palette = SILK_BOOKMARK_VAR[mood];
  const color = inEditionCanvas ? palette.edFill : palette.fill;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      style={{
        borderRadius: "var(--rpn-radius-ctrl)",
        borderColor: active ? color : inEditionCanvas ? "var(--rpn-ed-rule)" : "var(--rpn-rule)",
        backgroundColor: inEditionCanvas ? "var(--rpn-ed-surface)" : "var(--rpn-bg-surface)",
        color: inEditionCanvas ? "var(--rpn-ed-ink)" : "var(--rpn-ink)",
      }}
      className={[
        "rpn-transition group inline-flex cursor-pointer items-center gap-2 border px-2.5 py-1.5 text-xs font-medium whitespace-nowrap",
        active ? "translate-y-0.5 shadow-sm" : "opacity-85 hover:opacity-100",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--rpn-accent)]",
      ].join(" ")}
    >
      <span
        aria-hidden="true"
        style={{ backgroundColor: color }}
        className={[
          "rpn-silk-ribbon rpn-transition inline-block w-2.5 shrink-0",
          active ? "h-4.5" : "h-3.5 opacity-80 group-hover:h-4",
        ].join(" ")}
      />
      {roman ? (
        <span
          style={{
            color: inEditionCanvas ? "var(--rpn-ed-ink-muted)" : "var(--rpn-ink-muted)",
          }}
          className="rpn-mono text-[10px]"
        >
          {roman}
        </span>
      ) : null}
      <span>{label}</span>
    </button>
  );
}

/**
 * Soho bookbinder double-hairline folio container.
 * Pass `edition` ("main" | "moon" | "dawn") to render inside a live tri-edition proof canvas.
 */
export function RpnFolioFrame({
  edition,
  folioStamp,
  colophon,
  ribbonMood,
  className = "",
  children,
}: {
  edition?: RpnEditionId;
  folioStamp?: string;
  colophon?: string;
  ribbonMood?: RpnMoodId;
  className?: string;
  children: React.ReactNode;
}) {
  const isLiveEdition = Boolean(edition);
  const ribbonColor = ribbonMood
    ? isLiveEdition
      ? SILK_BOOKMARK_VAR[ribbonMood].edFill
      : SILK_BOOKMARK_VAR[ribbonMood].fill
    : undefined;

  return (
    <div
      className={[
        "relative min-w-0 overflow-hidden",
        edition ? `rpn-edition-canvas ${rpnEditionClass(edition)}` : "rpn-card rpn-folio-frame",
        className,
      ].join(" ")}
    >
      {ribbonColor ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: ribbonColor }}
          className="rpn-silk-ribbon rpn-ribbon-sway pointer-events-none absolute top-0 right-5 z-10 h-7 w-4 opacity-95"
        />
      ) : null}

      {folioStamp || colophon ? (
        <div
          style={{
            borderColor: isLiveEdition ? "var(--rpn-ed-rule)" : "var(--rpn-rule)",
            backgroundColor: isLiveEdition ? "var(--rpn-ed-surface)" : "var(--rpn-bg-elevated)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2 pr-12"
        >
          {folioStamp ? (
            <span
              style={{
                color: isLiveEdition ? "var(--rpn-ed-ink-muted)" : "var(--rpn-ink-muted)",
              }}
              className="rpn-mono text-[10.5px] font-medium tracking-[0.14em] uppercase"
            >
              {folioStamp}
            </span>
          ) : (
            <span />
          )}
          {colophon ? (
            <span
              style={{
                color: isLiveEdition ? "var(--rpn-ed-ink-sub)" : "var(--rpn-ink-sub)",
              }}
              className="rpn-mono text-[10.5px]"
            >
              {colophon}
            </span>
          ) : null}
        </div>
      ) : null}

      <div className="min-w-0 p-4 sm:p-5">{children}</div>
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

const RPN_ED_CSS_TONE_CLASS: Record<RpnCssTone, string> = {
  plain: "text-[var(--rpn-ed-ink)]",
  love: "text-[var(--rpn-ed-love-text)]",
  pine: "text-[var(--rpn-ed-pine-text)]",
  foam: "text-[var(--rpn-ed-foam-text)]",
  gold: "text-[var(--rpn-ed-gold-text)]",
  iris: "text-[var(--rpn-ed-iris-text)]",
  rose: "text-[var(--rpn-ed-rose-text)]",
  muted: "text-[var(--rpn-ed-ink-muted)]",
  accent: "text-[var(--rpn-ed-love-text)]",
};

export function RpnCssWindow({
  filename,
  tag,
  lines,
  edition,
  moodForEdition,
}: {
  filename: string;
  tag?: string;
  lines: RpnCssLine[];
  edition?: RpnEditionId;
  moodForEdition?: RpnMoodId;
}) {
  const isLive = Boolean(edition);
  const edAccentMap: Record<RpnMoodId, string> = {
    love: "text-[var(--rpn-ed-love-text)]",
    pine: "text-[var(--rpn-ed-pine-text)]",
    foam: "text-[var(--rpn-ed-foam-text)]",
    gold: "text-[var(--rpn-ed-gold-text)]",
    iris: "text-[var(--rpn-ed-iris-text)]",
  };

  const resolveToneClass = (tone: RpnCssTone = "plain") => {
    if (!isLive) return RPN_CSS_TONE_CLASS[tone];
    if (tone === "accent" && moodForEdition) return edAccentMap[moodForEdition];
    return RPN_ED_CSS_TONE_CLASS[tone];
  };

  return (
    <div
      style={
        isLive
          ? {
              backgroundColor: "var(--rpn-ed-surface)",
              borderColor: "var(--rpn-ed-rule)",
              borderRadius: "var(--rpn-radius-card)",
            }
          : undefined
      }
      className={[
        "min-w-0 overflow-hidden",
        edition ? `border ${rpnEditionClass(edition)}` : "rpn-panel-deep",
      ].join(" ")}
    >
      <div
        style={
          isLive
            ? {
                backgroundColor: "var(--rpn-ed-overlay)",
                borderColor: "var(--rpn-ed-rule)",
              }
            : undefined
        }
        className={[
          "flex items-center justify-between gap-2 border-b px-3.5 py-2",
          isLive ? "" : "border-[var(--rpn-rule)] bg-[var(--rpn-bg-elevated)]",
        ].join(" ")}
      >
        <div className="flex min-w-0 items-center gap-2">
          <RpnIcon
            icon={Code2}
            size="xs"
            className={
              isLive
                ? moodForEdition
                  ? edAccentMap[moodForEdition]
                  : "text-[var(--rpn-ed-love-text)]"
                : "text-[var(--rpn-accent-text)]"
            }
          />
          <span
            style={isLive ? { color: "var(--rpn-ed-ink)" } : undefined}
            className={`rpn-mono truncate text-xs font-medium ${isLive ? "" : "text-[var(--rpn-ink)]"}`}
          >
            {filename}
          </span>
        </div>
        {tag ? (
          <span
            className={`rpn-mono shrink-0 text-[10px] tracking-[0.12em] uppercase ${
              isLive
                ? moodForEdition
                  ? edAccentMap[moodForEdition]
                  : "text-[var(--rpn-ed-foam-text)]"
                : "text-[var(--rpn-accent-text)]"
            }`}
          >
            {tag}
          </span>
        ) : null}
      </div>
      <div className="rpn-mono overflow-x-auto p-3.5 text-xs leading-relaxed">
        <div className="min-w-max space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="flex gap-3">
              <span
                style={isLive ? { color: "var(--rpn-ed-ink-muted)" } : undefined}
                className={`w-5 shrink-0 text-right select-none ${isLive ? "" : "text-[var(--rpn-ink-muted)]"}`}
              >
                {i + 1}
              </span>
              <span className="whitespace-pre">
                {line.tokens.map((tok, j) => (
                  <span key={j} className={resolveToneClass(tok.tone)}>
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

const EDITION_SURFACE_ROWS: Array<{
  role: { zh: string; en: string };
  mainVar: string;
  mainHex: string;
  moonVar: string;
  moonHex: string;
  dawnVar: string;
  dawnHex: string;
}> = [
  {
    role: { zh: "画布 Base", en: "Base" },
    mainVar: "--rpn-main-base",
    mainHex: "#191724",
    moonVar: "--rpn-moon-base",
    moonHex: "#232136",
    dawnVar: "--rpn-dawn-base",
    dawnHex: "#faf4ed",
  },
  {
    role: { zh: "纸面 Surface", en: "Surface" },
    mainVar: "--rpn-main-surface",
    mainHex: "#1f1d2e",
    moonVar: "--rpn-moon-surface",
    moonHex: "#2a273f",
    dawnVar: "--rpn-dawn-surface",
    dawnHex: "#fffaf3",
  },
  {
    role: { zh: "浮层 Overlay", en: "Overlay" },
    mainVar: "--rpn-main-overlay",
    mainHex: "#26233a",
    moonVar: "--rpn-moon-overlay",
    moonHex: "#393552",
    dawnVar: "--rpn-dawn-overlay",
    dawnHex: "#f2e9e1",
  },
  {
    role: { zh: "浅注 Muted", en: "Muted" },
    mainVar: "--rpn-main-muted-raw",
    mainHex: "#6e6a86",
    moonVar: "--rpn-moon-muted-raw",
    moonHex: "#6e6a86",
    dawnVar: "--rpn-dawn-muted-raw",
    dawnHex: "#9893a5",
  },
  {
    role: { zh: "副墨 Subtle", en: "Subtle" },
    mainVar: "--rpn-main-subtle-raw",
    mainHex: "#908caa",
    moonVar: "--rpn-moon-subtle-raw",
    moonHex: "#908caa",
    dawnVar: "--rpn-dawn-subtle-raw",
    dawnHex: "#797593",
  },
  {
    role: { zh: "主墨 Text", en: "Text" },
    mainVar: "--rpn-main-text",
    mainHex: "#e0def4",
    moonVar: "--rpn-moon-text",
    moonHex: "#e0def4",
    dawnVar: "--rpn-dawn-text-raw",
    dawnHex: "#575279",
  },
];

export default function RosePinePrimitives({ locale = "zh" }: { locale?: RpnLocale }) {
  const isZh = locale === "zh";
  const [mood, setMood] = React.useState<RpnMoodId>("love");
  const [edition, setEdition] = React.useState<RpnEditionId>("main");
  const [tab, setTab] = React.useState<"palette" | "editions" | "controls" | "motion">("palette");
  const [loading, setLoading] = React.useState(false);
  const [softSerif, setSoftSerif] = React.useState(true);
  const [italicComments, setItalicComments] = React.useState(true);
  const [ribbonFrame, setRibbonFrame] = React.useState(true);
  const [slugInput, setSlugInput] = React.useState("soho-autumn-folio");
  const [slugError, setSlugError] = React.useState("");
  const [replayKey, setReplayKey] = React.useState(0);

  const edSpec = RPN_EDITION_SPECS[edition];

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
    {
      tokens: [
        {
          text: `/* Rosé Pine ${edSpec.monogram} · silk mood: ${mood} */`,
          tone: "muted",
        },
      ],
    },
    {
      tokens: [
        { text: `.rpn-edition-${edition}`, tone: "iris" },
        { text: " {", tone: "plain" },
      ],
    },
    {
      tokens: [
        { text: "  --base", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.base, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --surface", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.surface, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --overlay", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec.overlay, tone: "gold" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --silk-ribbon", tone: "foam" },
        { text: ": ", tone: "muted" },
        { text: edSpec[mood], tone: "accent" },
        { text: ";", tone: "muted" },
      ],
    },
    {
      tokens: [
        { text: "  --radius-card", tone: "foam" },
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

  const LITERARY_ICONS = [
    { icon: Feather, label: "Quill", role: { zh: "撰写", en: "Write" } },
    { icon: Trees, label: "Pine", role: { zh: "松韵", en: "Pine" } },
    { icon: Moon, label: "Nocturne", role: { zh: "暮色", en: "Dusk" } },
    { icon: Sun, label: "Dawn", role: { zh: "晨纸", en: "Dawn" } },
    { icon: BookOpen, label: "Folio", role: { zh: "卷册", en: "Folio" } },
    { icon: Bookmark, label: "Ribbon", role: { zh: "书带", en: "Silk" } },
    { icon: Palette, label: "Pigment", role: { zh: "色票", en: "Tint" } },
    { icon: Flower2, label: "Petal", role: { zh: "玫瑰", en: "Rose" } },
    { icon: ScrollText, label: "Galley", role: { zh: "校样", en: "Proof" } },
    { icon: LampDesk, label: "Atelier", role: { zh: "书桌", en: "Desk" } },
    { icon: PenTool, label: "Typeset", role: { zh: "排印", en: "Lead" } },
    { icon: Compass, label: "Colophon", role: { zh: "版权", en: "Mark" } },
  ];

  return (
    <div className={`rpn-root ${rpnMoodClass(mood)} min-h-full w-full overflow-x-hidden`}>
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
        <header className="rpn-card space-y-4 p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex min-w-0 items-center gap-3.5">
              <RpnAtelierMark className="h-10 w-10 shrink-0" />
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2">
                  <h1 className="rpn-display text-xl font-semibold text-[var(--rpn-ink)] italic">
                    {isZh ? "玫瑰松木原语实验室" : "Rosé Pine Primitives Lab"}
                  </h1>
                  <RpnBadge tone="accent">TN-THEME-052</RpnBadge>
                  <RpnBadge tone="iris">MAIN · MOON · DAWN</RpnBadge>
                </div>
                <p className="mt-1 text-xs text-[var(--rpn-ink-sub)]">
                  {isZh
                    ? "官方 Main 暮紫、Moon 靛夜与 Dawn 晨纸三版本色阶、书脊装帧原语、五色丝带换肤与七态无障碍控件。"
                    : "Official Main twilight, Moon indigo & Dawn parchment tokens, bookbinder folio frames, silk-ribbon mood tinting, and 7-state primitives."}
                </p>
              </div>
            </div>
            <RpnTabs
              value={tab}
              onChange={setTab}
              items={[
                { id: "palette", label: isZh ? "三版色板" : "Tri-Palette" },
                { id: "editions", label: isZh ? "装帧与书带" : "Folio & Silk" },
                { id: "controls", label: isZh ? "七态控件" : "Controls" },
                { id: "motion", label: isZh ? "图标与动效" : "Icons & Motion" },
              ]}
            />
          </div>

          <div className="flex flex-col gap-3 border-t border-[var(--rpn-rule)] pt-3.5 md:flex-row md:items-center md:justify-between">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rpn-mono text-[11px] tracking-[0.1em] text-[var(--rpn-ink-muted)] uppercase">
                {isZh ? "校样版本" : "Edition"}
              </span>
              <RpnEditionRibbon value={edition} onChange={setEdition} locale={locale} />
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rpn-mono text-[11px] tracking-[0.1em] text-[var(--rpn-ink-muted)] uppercase">
                {isZh ? "丝带主色" : "Silk Mood"}
              </span>
              <RpnMoodPicker value={mood} onChange={setMood} locale={locale} />
            </div>
          </div>
        </header>

        {tab === "palette" ? (
          <div className="space-y-5">
            {/* Main / Moon / Dawn 3-Edition Canonical Comparator */}
            <section className="rpn-card min-w-0 space-y-4 p-5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                    {isZh
                      ? "Main · Moon · Dawn 官方三版本色阶对照表"
                      : "Canonical Main · Moon · Dawn Token Comparator"}
                  </h2>
                  <p className="mt-0.5 text-xs text-[var(--rpn-ink-muted)]">
                    {isZh
                      ? "完整呈现六阶背景与墨色及六色诗意颜料在三个官方版本中的准确色值。"
                      : "Side-by-side canonical hex values across all six surface/ink tiers and six poetic pigments."}
                  </p>
                </div>
                <RpnBadge tone="foam">12 TOKENS × 3 EDITIONS</RpnBadge>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-[600px] border-collapse text-left text-xs">
                  <thead>
                    <tr className="border-b border-[var(--rpn-rule)] bg-[var(--rpn-bg-elevated)] text-[11px] tracking-[0.08em] text-[var(--rpn-ink-muted)] uppercase">
                      <th className="px-3.5 py-2.5 font-semibold">{isZh ? "语义角色" : "Role"}</th>
                      <th className="rpn-mono px-3.5 py-2.5 font-semibold">Main (#191724)</th>
                      <th className="rpn-mono px-3.5 py-2.5 font-semibold">Moon (#232136)</th>
                      <th className="rpn-mono px-3.5 py-2.5 font-semibold">Dawn (#faf4ed)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--rpn-rule-faint)]">
                    {EDITION_SURFACE_ROWS.map((row) => (
                      <tr key={row.mainVar} className="hover:bg-[var(--rpn-bg-elevated)]/55">
                        <td className="px-3.5 py-2 font-medium text-[var(--rpn-ink)]">
                          {isZh ? row.role.zh : row.role.en}
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${row.mainVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-[4px] border border-[var(--rpn-rule-strong)]"
                            />
                            {row.mainHex}
                          </span>
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${row.moonVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-[4px] border border-[var(--rpn-rule-strong)]"
                            />
                            {row.moonHex}
                          </span>
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${row.dawnVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-[4px] border border-[var(--rpn-rule-strong)]"
                            />
                            {row.dawnHex}
                          </span>
                        </td>
                      </tr>
                    ))}
                    {RPN_PIGMENT_SPECS.map((pig) => (
                      <tr key={pig.id} className="hover:bg-[var(--rpn-bg-elevated)]/55">
                        <td className="px-3.5 py-2 font-medium text-[var(--rpn-ink)]">
                          {isZh ? pig.zh : pig.en}
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${pig.mainVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--rpn-rule-strong)]"
                            />
                            {pig.mainHex}
                          </span>
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${pig.moonVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--rpn-rule-strong)]"
                            />
                            {pig.moonHex}
                          </span>
                        </td>
                        <td className="rpn-mono px-3.5 py-2 text-[var(--rpn-ink-sub)]">
                          <span className="inline-flex items-center gap-2">
                            <span
                              style={{ backgroundColor: `var(${pig.dawnVar})` }}
                              className="h-3.5 w-3.5 shrink-0 rounded-full border border-[var(--rpn-rule-strong)]"
                            />
                            {pig.dawnHex}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <section className="rpn-card min-w-0 space-y-4 p-5 lg:col-span-7">
                <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "当前极性九阶活动色板" : "Active Polarity Swatch Ledger"}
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
                <RpnCssWindow
                  filename={`rose-pine-${edition}.css`}
                  tag={edSpec.monogram}
                  lines={CSS_PREVIEW}
                  edition={edition}
                  moodForEdition={mood}
                />
                <div className="rpn-card space-y-2.5 p-4">
                  <div className="rpn-mono text-[11px] tracking-[0.1em] text-[var(--rpn-ink-muted)] uppercase">
                    {isZh ? "低饱和诗意胶囊" : "Low-Saturation Semantic Badges"}
                  </div>
                  <div className="flex flex-wrap gap-2">
                    <RpnBadge tone="love">Love</RpnBadge>
                    <RpnBadge tone="pine">Pine</RpnBadge>
                    <RpnBadge tone="foam">Foam</RpnBadge>
                    <RpnBadge tone="gold">Gold</RpnBadge>
                    <RpnBadge tone="iris">Iris</RpnBadge>
                    <RpnBadge tone="rose">Rose</RpnBadge>
                    <RpnBadge tone="neutral">Colophon</RpnBadge>
                  </div>
                </div>
              </section>
            </div>
          </div>
        ) : null}

        {tab === "editions" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="min-w-0 space-y-4 lg:col-span-7">
              <RpnFolioFrame
                edition={edition}
                folioStamp={`GALLEY PROOF · ${edSpec.monogram}`}
                colophon={`BASE ${edSpec.base.toUpperCase()}`}
                ribbonMood={ribbonFrame ? mood : undefined}
              >
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {(["love", "pine", "foam", "gold", "iris"] as RpnMoodId[]).map((m, idx) => (
                      <RpnSilkBookmark
                        key={m}
                        mood={m}
                        roman={["I", "II", "III", "IV", "V"][idx]}
                        label={m.toUpperCase()}
                        active={mood === m}
                        inEditionCanvas
                        onClick={() => setMood(m)}
                      />
                    ))}
                  </div>

                  <div
                    style={{
                      backgroundColor: "var(--rpn-ed-surface)",
                      borderColor: "var(--rpn-ed-rule)",
                      borderRadius: "var(--rpn-radius-ctrl)",
                    }}
                    className="space-y-3 border p-4"
                  >
                    <div
                      style={{ color: "var(--rpn-ed-ink-muted)" }}
                      className="rpn-mono text-[10.5px] tracking-[0.14em] uppercase"
                    >
                      {isZh ? edSpec.atmosphere.zh : edSpec.atmosphere.en}
                    </div>
                    <h3
                      style={{ color: "var(--rpn-ed-ink)" }}
                      className="rpn-display text-xl leading-snug font-medium italic"
                    >
                      {isZh
                        ? "“松针落于暮紫与晨纸之间，丝绒书带轻锁一行行诗与样式。”"
                        : "“Between twilight velvet and morning parchment, a silk ribbon keeps the verse.”"}
                    </h3>
                    <p
                      style={{ color: "var(--rpn-ed-ink-sub)" }}
                      className="text-xs leading-relaxed"
                    >
                      {isZh
                        ? "此画布由 .rpn-edition-main / .rpn-edition-moon / .rpn-edition-dawn 实时驱动，点击顶部三版色带即可在不打断宿主明暗模式的情况下校对三个官方版本。"
                        : "Driven live by .rpn-edition-main / .rpn-edition-moon / .rpn-edition-dawn — flip the edition ribbon above to proof all three palettes inside one folio."}
                    </p>
                    <div className="flex flex-wrap gap-2 pt-1">
                      <span
                        style={{
                          backgroundColor: "var(--rpn-ed-overlay)",
                          color: "var(--rpn-ed-love-text)",
                          borderRadius: "var(--rpn-radius-pill)",
                        }}
                        className="rpn-mono px-2.5 py-0.5 text-[11px]"
                      >
                        Love {edSpec.love}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--rpn-ed-overlay)",
                          color: "var(--rpn-ed-pine-text)",
                          borderRadius: "var(--rpn-radius-pill)",
                        }}
                        className="rpn-mono px-2.5 py-0.5 text-[11px]"
                      >
                        Pine {edSpec.pine}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--rpn-ed-overlay)",
                          color: "var(--rpn-ed-foam-text)",
                          borderRadius: "var(--rpn-radius-pill)",
                        }}
                        className="rpn-mono px-2.5 py-0.5 text-[11px]"
                      >
                        Foam {edSpec.foam}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--rpn-ed-overlay)",
                          color: "var(--rpn-ed-gold-text)",
                          borderRadius: "var(--rpn-radius-pill)",
                        }}
                        className="rpn-mono px-2.5 py-0.5 text-[11px]"
                      >
                        Gold {edSpec.gold}
                      </span>
                      <span
                        style={{
                          backgroundColor: "var(--rpn-ed-overlay)",
                          color: "var(--rpn-ed-iris-text)",
                          borderRadius: "var(--rpn-radius-pill)",
                        }}
                        className="rpn-mono px-2.5 py-0.5 text-[11px]"
                      >
                        Iris {edSpec.iris}
                      </span>
                    </div>
                  </div>
                </div>
              </RpnFolioFrame>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-5">
              <RpnFolioFrame
                folioStamp={isZh ? "精装双细线框" : "BOOKBINDER FRAME"}
                colophon="RpnFolioFrame"
                ribbonMood={ribbonFrame ? mood : undefined}
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-2">
                    <RpnIcon icon={Layers} size="sm" className="text-[var(--rpn-accent-text)]" />
                    <h3 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                      {isZh ? "精装书脊原语配置" : "Bookbinder Primitive Options"}
                    </h3>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--rpn-ink-sub)]">
                    {isZh
                      ? "RpnFolioFrame 使用 4px 内衬纸边与 1px 双细线刻画独立书坊质感，可选配右上角丝绒书签带（RpnSilkBookmark）。"
                      : "RpnFolioFrame pairs a 4px inner paper margin with double hairlines and an optional top-right notched silk bookmark."}
                  </p>
                  <div className="border-t border-[var(--rpn-rule)] pt-2">
                    <RpnToggle
                      checked={ribbonFrame}
                      onChange={setRibbonFrame}
                      label={isZh ? "悬垂丝绒书签带" : "Pinned Corner Silk Ribbon"}
                      description={
                        isZh
                          ? "随当前诗意主色同步变色并附带柔缓微摆。"
                          : "Tracks the active mood pigment with a subtle velvet sway."
                      }
                    />
                  </div>
                </div>
              </RpnFolioFrame>

              <RpnCssWindow
                filename={`edition-${edition}.css`}
                tag="LIVE EDITION"
                lines={CSS_PREVIEW}
                edition={edition}
                moodForEdition={mood}
              />
            </div>
          </div>
        ) : null}

        {tab === "controls" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-2">
            <section className="rpn-card min-w-0 space-y-4 p-5">
              <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                {isZh ? "实心主调与七态按钮" : "Mood Buttons & 7-State Controls"}
              </h2>
              <div className="flex flex-wrap gap-2.5">
                <RpnButton variant="accent" loading={loading} onClick={handlePreviewBuild}>
                  <RpnIcon icon={Feather} size="xs" />
                  {isZh ? "排版预览" : "Typeset"}
                </RpnButton>
                <RpnButton variant="love">{isZh ? "玫瑰按钮" : "Love"}</RpnButton>
                <RpnButton variant="pine">{isZh ? "松青按钮" : "Pine"}</RpnButton>
                <RpnButton variant="foam">{isZh ? "浪沫按钮" : "Foam"}</RpnButton>
                <RpnButton variant="iris">{isZh ? "鸢尾按钮" : "Iris"}</RpnButton>
                <RpnButton variant="gold">{isZh ? "暖金按钮" : "Gold"}</RpnButton>
                <RpnButton variant="surface">{isZh ? "次级" : "Surface"}</RpnButton>
                <RpnButton variant="outline" disabled>
                  {isZh ? "禁用" : "Disabled"}
                </RpnButton>
              </div>
              <div className="divide-y divide-[var(--rpn-rule-faint)] border-t border-[var(--rpn-rule)] pt-3">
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
                <RpnToggle
                  checked={italicComments}
                  onChange={setItalicComments}
                  label={isZh ? "代码注释与引言斜体排印" : "Italic Syntax Comments & Epigraphs"}
                  description={
                    isZh
                      ? "在终端与书稿代码块中以柔和斜体区分批注与源码。"
                      : "Softens commentary cleanly across code buffers and essays."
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

              <div className="border-t border-[var(--rpn-rule)] pt-4">
                <div className="rpn-mono mb-2 text-[11px] tracking-[0.1em] text-[var(--rpn-ink-muted)] uppercase">
                  {isZh ? "可交互丝带书签组" : "Interactive Silk Bookmarks"}
                </div>
                <div className="flex flex-wrap gap-2">
                  {(["love", "pine", "foam", "gold", "iris"] as RpnMoodId[]).map((m, idx) => (
                    <RpnSilkBookmark
                      key={m}
                      mood={m}
                      roman={["I", "II", "III", "IV", "V"][idx]}
                      label={m}
                      active={mood === m}
                      onClick={() => setMood(m)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        ) : null}

        {tab === "motion" ? (
          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <section className="rpn-card min-w-0 space-y-4 p-5 lg:col-span-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "1.55px 诗社书坊图标体系" : "1.55px Literary Atelier Icon Set"}
                </h2>
                <RpnBadge tone="pine">strokeWidth: 1.55</RpnBadge>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4">
                {LITERARY_ICONS.map((item) => (
                  <div
                    key={item.label}
                    style={{ borderRadius: "var(--rpn-radius-ctrl)" }}
                    className="flex flex-col items-center gap-1.5 border border-[var(--rpn-rule)] bg-[var(--rpn-bg-deep)] p-3 text-center"
                  >
                    <RpnIcon icon={item.icon} size="md" className="text-[var(--rpn-accent-text)]" />
                    <span className="rpn-mono text-[10.5px] font-medium text-[var(--rpn-ink)]">
                      {item.label}
                    </span>
                    <span className="text-[10px] text-[var(--rpn-ink-muted)]">
                      {isZh ? item.role.zh : item.role.en}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rpn-card min-w-0 space-y-4 p-5 lg:col-span-5">
              <div className="flex items-center justify-between gap-2">
                <h2 className="rpn-display text-base font-semibold text-[var(--rpn-ink)]">
                  {isZh ? "丝绒暮色缓升动效" : "Soho Velvet Motion Lab"}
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
                    {isZh ? "400ms 柔绒缓升与鹅毛加载" : "400ms Velvet Folio Settle"}
                  </div>
                  <p className="rpn-mono mt-1 text-xs text-[var(--rpn-ink-muted)]">
                    cubic-bezier(0.22, 1, 0.36, 1)
                  </p>
                </div>
                <RpnLoader size="sm" label={isZh ? "校对中" : "Proofing"} />
              </div>

              <div className="space-y-2 border-t border-[var(--rpn-rule)] pt-3 text-xs">
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[var(--rpn-ink-sub)]">
                    <span className="rpn-ink-breathe h-2 w-2 rounded-full bg-[var(--rpn-accent)]" />
                    {isZh ? "静谧墨色呼吸" : "Ink Breathe Pulse"}
                  </span>
                  <span className="rpn-mono text-[var(--rpn-ink-muted)]">2.6s ease-in-out</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[var(--rpn-ink-sub)]">
                    <span className="rpn-silk-ribbon rpn-ribbon-sway inline-block h-3.5 w-2 bg-[var(--rpn-gold)]" />
                    {isZh ? "书带轻拂微摆" : "Silk Ribbon Sway"}
                  </span>
                  <span className="rpn-mono text-[var(--rpn-ink-muted)]">3.2s ease-in-out</span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[var(--rpn-ink-sub)]">
                    <RpnIcon icon={FileText} size="xs" className="text-[var(--rpn-foam-text)]" />
                    {isZh ? "三版画布交叉淡入" : "Edition Cross-Fade"}
                  </span>
                  <span className="rpn-mono text-[var(--rpn-ink-muted)]">
                    240ms --rpn-ease-soho
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="flex items-center gap-2 text-[var(--rpn-ink-sub)]">
                    <RpnIcon icon={Check} size="xs" className="text-[var(--rpn-pine-text)]" />
                    {isZh ? "减弱动态无障碍保护" : "Reduced Motion Safety"}
                  </span>
                  <span className="rpn-mono text-[var(--rpn-ink-muted)]">0.01ms collapse</span>
                </div>
              </div>
            </section>
          </div>
        ) : null}
      </div>
    </div>
  );
}
