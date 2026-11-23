import {
  AlertCircle,
  ArrowUpRight,
  Bell,
  Check,
  Flame,
  Play,
  RotateCcw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Timer,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room STRIDE LAB twin-track speed chevron mark (zero Nike Swoosh trademarks).
 */
export function StrideLabMark({
  className = "h-7 w-7",
  volt = false,
}: {
  className?: string;
  volt?: boolean;
}) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill={volt ? "var(--nke-volt)" : "var(--nke-cta-bg)"} />
      <path
        d="M7 19.5L13.5 9.5H18.5L12 19.5H7Z"
        fill={volt ? "var(--nke-ink-on-volt)" : "var(--nke-cta-ink)"}
      />
      <path
        d="M14.5 22.5L21 12.5H25.5L19 22.5H14.5Z"
        fill={volt ? "var(--nke-ink-on-volt)" : "var(--nke-volt)"}
      />
    </svg>
  );
}

export type NkeIconSize = "xs" | "sm" | "md" | "lg";

const NKE_ICON_SPECS: Record<NkeIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.85 },
};

export function NkeIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: NkeIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = NKE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function NkeSpinner({ size = 15 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      className="nke-spinner shrink-0"
      aria-hidden="true"
    >
      <circle
        cx="12"
        cy="12"
        r="9.5"
        stroke="currentColor"
        strokeOpacity="0.25"
        strokeWidth="2.6"
      />
      <path
        d="M21.5 12a9.5 9.5 0 0 0-9.5-9.5"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function NkeSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--nke-radius-sm)" }}
      className={`nke-skeleton ${className}`}
    />
  );
}

export interface NkeButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "solid" | "volt" | "outline" | "ghost" | "infrared";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Nike Bold Full-Pill CTA (9999px).
 * Volt variant ALWAYS enforces #111111 ink on #ceff00 fill (17.6:1 AAA).
 */
export function NkeButton({
  variant = "solid",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: NkeButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-4 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-6 text-[15px] gap-2"
        : "h-10 px-5 text-sm gap-1.5";

  const styleMap: Record<NonNullable<NkeButtonProps["variant"]>, React.CSSProperties> = {
    solid: {
      backgroundColor: "var(--nke-cta-bg)",
      color: "var(--nke-cta-ink)",
    },
    volt: {
      backgroundColor: "var(--nke-volt)",
      color: "var(--nke-ink-on-volt)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--nke-ink)",
      border: "1.5px solid var(--nke-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--nke-ink)",
    },
    infrared: {
      backgroundColor: "var(--nke-infrared)",
      color: "#ffffff",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--nke-font-sans)",
        ...styleMap[variant],
      }}
      className={[
        "nke-pill-motion inline-flex min-w-0 cursor-pointer items-center justify-center rounded-full font-bold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--nke-bg-hover)]" : "",
        "focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:ring-offset-1 focus-visible:outline-none",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <NkeSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface NkeTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function NkeTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: NkeTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ color: "var(--nke-ink)" }}
        className="block text-xs font-bold tracking-wide uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--nke-bg-plinth)",
          borderColor: error ? "var(--nke-negative)" : "var(--nke-border-strong)",
          borderRadius: "var(--nke-radius-sm)",
          color: "var(--nke-ink)",
        }}
        className={`nke-input-ring w-full border px-3.5 py-2.5 text-sm font-medium outline-none focus-visible:outline-none ${
          error ? "nke-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--nke-negative-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <NkeIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--nke-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type NkeBadgeTone = "volt" | "infrared" | "solid" | "plinth" | "positive" | "neutral";

const NKE_BADGE_MAP: Record<NkeBadgeTone, { bg: string; color: string; dot: string }> = {
  volt: {
    bg: "var(--nke-volt)",
    color: "var(--nke-ink-on-volt)",
    dot: "var(--nke-ink-on-volt)",
  },
  infrared: {
    bg: "var(--nke-infrared)",
    color: "#ffffff",
    dot: "#ffffff",
  },
  solid: {
    bg: "var(--nke-cta-bg)",
    color: "var(--nke-cta-ink)",
    dot: "var(--nke-volt)",
  },
  plinth: {
    bg: "var(--nke-bg-plinth)",
    color: "var(--nke-ink)",
    dot: "var(--nke-infrared)",
  },
  positive: {
    bg: "var(--nke-positive-soft)",
    color: "var(--nke-positive-ink)",
    dot: "var(--nke-positive)",
  },
  neutral: {
    bg: "var(--nke-bg-subtle)",
    color: "var(--nke-ink-secondary)",
    dot: "var(--nke-ink-muted)",
  },
};

export function NkeBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  children,
}: {
  tone?: NkeBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
}) {
  const t = NKE_BADGE_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        fontFamily: "var(--nke-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-extrabold tracking-wide whitespace-nowrap uppercase"
    >
      {dot ? (
        <span
          style={{ backgroundColor: t.dot }}
          className={`h-1.5 w-1.5 rounded-full ${pulse ? "nke-drop-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function NkePlinthCard({
  plinth = false,
  className = "",
  style,
  children,
}: {
  plinth?: boolean;
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: plinth ? "var(--nke-bg-plinth)" : "var(--nke-bg-card)",
        borderColor: "var(--nke-border)",
        borderRadius: "var(--nke-radius-md)",
        boxShadow: "var(--nke-shadow-card)",
        ...style,
      }}
      className={`border ${className}`}
    >
      {children}
    </div>
  );
}

export function NkeSwitch({
  checked,
  onCheckedChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex min-w-0 items-center justify-between gap-3 py-1">
      <div className="min-w-0">
        <div style={{ color: "var(--nke-ink)" }} className="text-sm font-bold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--nke-ink-muted)" }} className="text-xs">
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onCheckedChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--nke-cta-bg)" : "var(--nke-bg-hover)",
        }}
        className="nke-pill-motion relative inline-flex h-6.5 w-11.5 shrink-0 cursor-pointer items-center rounded-full p-0.5 focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-45"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--nke-volt)" : "#ffffff",
            transform: checked ? "translateX(20px)" : "translateX(0)",
          }}
          className="h-5.5 w-5.5 rounded-full shadow-sm transition-transform duration-150"
        />
      </button>
    </div>
  );
}

export interface NkeColorway {
  id: string;
  name: { zh: string; en: string };
  sku: string;
  swatch: string;
  upper: string;
  sole: string;
  plate: string;
  accent: string;
  priceUsd: number;
  tag: { zh: string; en: string };
}

export const NKE_COLORWAYS: NkeColorway[] = [
  {
    id: "volt-proto",
    name: { zh: "疾速荧光绿 Volt Proto", en: "Volt Proto" },
    sku: "SL-26-VLT",
    swatch: "#ceff00",
    upper: "#151517",
    sole: "#f2f2f2",
    plate: "#ceff00",
    accent: "#ceff00",
    priceUsd: 245,
    tag: { zh: "会员首发", en: "MEMBER DROP" },
  },
  {
    id: "infrared-track",
    name: { zh: "红外竞速 Infrared Track", en: "Infrared Track" },
    sku: "SL-26-INF",
    swatch: "#e11d48",
    upper: "#f8f8fa",
    sole: "#18181b",
    plate: "#e11d48",
    accent: "#e11d48",
    priceUsd: 255,
    tag: { zh: "限量抽签", en: "LIMITED DRAW" },
  },
  {
    id: "obsidian-carbon",
    name: { zh: "碳黑幽影 Obsidian Carbon", en: "Obsidian Carbon" },
    sku: "SL-26-OBS",
    swatch: "#111111",
    upper: "#1d1d21",
    sole: "#2e2e35",
    plate: "#ceff00",
    accent: "#ffffff",
    priceUsd: 245,
    tag: { zh: "常青竞速", en: "CORE RACE" },
  },
  {
    id: "glacier-chalk",
    name: { zh: "冰川白垩 Glacier Chalk", en: "Glacier Chalk" },
    sku: "SL-26-GLC",
    swatch: "#d4d8df",
    upper: "#eceff4",
    sole: "#ffffff",
    plate: "#111111",
    accent: "#e11d48",
    priceUsd: 235,
    tag: { zh: "轻量训练", en: "TEMPO" },
  },
];

export interface NkeSizeEntry {
  us: string;
  eu: string;
  stock: "in" | "low" | "out";
}

export const NKE_SIZES: NkeSizeEntry[] = [
  { us: "7", eu: "40", stock: "in" },
  { us: "7.5", eu: "40.5", stock: "in" },
  { us: "8", eu: "41", stock: "low" },
  { us: "8.5", eu: "42", stock: "in" },
  { us: "9", eu: "42.5", stock: "in" },
  { us: "9.5", eu: "43", stock: "low" },
  { us: "10", eu: "44", stock: "in" },
  { us: "10.5", eu: "44.5", stock: "in" },
  { us: "11", eu: "45", stock: "out" },
  { us: "11.5", eu: "45.5", stock: "low" },
  { us: "12", eu: "46", stock: "in" },
  { us: "13", eu: "47.5", stock: "out" },
];

/**
 * Clean-room dynamic carbon-plate marathon runner silhouette SVG (zero Swoosh logo).
 */
export function NkeSneakerIllustration({
  colorway,
  className = "h-40 w-full",
}: {
  colorway: NkeColorway;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 320 140" fill="none" className={className} aria-hidden="true">
      {/* Ground Plinth Shadow */}
      <ellipse cx="164" cy="122" rx="124" ry="8" fill="#000000" fillOpacity="0.14" />
      {/* Sculpted Nitrogen Foam Midsole */}
      <path
        d="M34 92 C78 96, 178 98, 286 84 C293 92, 290 105, 274 109 C214 117, 94 118, 36 108 C27 106, 27 95, 34 92 Z"
        fill={colorway.sole}
        stroke="#111111"
        strokeOpacity="0.14"
        strokeWidth="1.5"
      />
      {/* Exposed Carbon Propulsion Plate */}
      <path
        d="M46 102 C108 106, 198 104, 276 92 L272 99 C198 110, 108 112, 48 108 Z"
        fill={colorway.plate}
      />
      {/* Breathable Mesh Upper */}
      <path
        d="M40 92 C44 62, 62 34, 88 34 C106 34, 114 48, 134 50 C162 52, 190 50, 224 62 C256 72, 278 76, 286 86 C214 96, 104 97, 40 92 Z"
        fill={colorway.upper}
        stroke="#111111"
        strokeOpacity="0.15"
        strokeWidth="1.5"
      />
      {/* Clean-room Geometric Track Stripes (STRIDE LAB signature) */}
      <path d="M126 60 L194 74" stroke={colorway.accent} strokeWidth="5.5" strokeLinecap="round" />
      <path
        d="M118 71 L176 82"
        stroke={colorway.accent}
        strokeOpacity="0.72"
        strokeWidth="3.5"
        strokeLinecap="round"
      />
      {/* Dynamic Collar & Laces */}
      <path
        d="M136 47 L154 41 M152 51 L170 46 M168 55 L186 51"
        stroke={colorway.accent}
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      {/* Heel Pull Tab */}
      <path d="M58 40 L48 28 L57 26 L66 37 Z" fill={colorway.plate} />
    </svg>
  );
}

export default function NikePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [cwIdx, setCwIdx] = React.useState(0);
  const [unit, setUnit] = React.useState<"US" | "EU">("US");
  const [selectedSize, setSelectedSize] = React.useState("10");
  const [simLoading, setSimLoading] = React.useState(false);
  const [dropCode, setDropCode] = React.useState("STRIDE-99");
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const activeCw = NKE_COLORWAYS[cwIdx] ?? NKE_COLORWAYS[0];
  const codeInvalid = !/^STRIDE-\d{4}$/.test(dropCode.trim().toUpperCase());

  const replayRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  const motionTracks = [
    {
      name: isZh ? "胶囊按键爆发 (140ms)" : "Pill & Tile Snap (140ms)",
      curve: "cubic-bezier(0.2, 0, 0, 1)",
      ms: 140,
      accent: "var(--nke-cta-bg)",
    },
    {
      name: isZh ? "展台配色切换 (260ms)" : "Plinth Colorway Shift (260ms)",
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      ms: 260,
      accent: "var(--nke-volt)",
    },
    {
      name: isZh ? "编辑大字入场 (380ms)" : "Editorial Reveal (380ms)",
      curve: "cubic-bezier(0.16, 1, 0.3, 1)",
      ms: 380,
      accent: "var(--nke-infrared)",
    },
  ];

  return (
    <div
      style={{
        backgroundColor: "var(--nke-bg-canvas)",
        color: "var(--nke-ink)",
        fontFamily: "var(--nke-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Hero Monumental Condensed Banner */}
        <NkePlinthCard plinth className="p-5 sm:p-8">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 max-w-2xl space-y-3">
              <div className="flex flex-wrap items-center gap-2">
                <StrideLabMark className="h-7 w-7" />
                <NkeBadge tone="volt" dot>
                  {isZh
                    ? "STRIDE LAB 原语实验室 · 17.6:1 AAA"
                    : "STRIDE LAB PRIMITIVES · 17.6:1 AAA"}
                </NkeBadge>
              </div>
              <h1 className="nke-display-shout text-4xl font-black sm:text-6xl">
                {isZh ? "运动大字 × 画廊展台原语" : "GALLERY STARK · CONDENSED FORCE"}
              </h1>
              <p style={{ color: "var(--nke-ink-secondary)" }} className="text-sm leading-relaxed">
                {isZh
                  ? "纯白 #ffffff 与 #f5f5f5 浅灰展台底座（暗色 #111111 / #1d1d1f），全胶囊实心黑主按钮，严守 #ceff00 荧光绿配 #111111 纯黑墨对比法则。"
                  : "Stark #ffffff / #f5f5f5 product plinths (#111111 / #1d1d1f dark), solid 9999px pill CTAs, and strict #111111 ink on #ceff00 Volt Lime."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NkeBadge tone="infrared" dot pulse>
                {isZh ? "限量发售 #E11D48" : "DROP #E11D48"}
              </NkeBadge>
              <NkeBadge tone="solid">#111111</NkeBadge>
            </div>
          </div>
        </NkePlinthCard>

        {/* Row 1: Pill CTAs & Badges + Interactive Colorway/Size Mini Probe */}
        <section className="grid gap-5 lg:grid-cols-12">
          <NkePlinthCard className="min-w-0 space-y-5 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-lg font-bold tracking-tight uppercase"
              >
                {isZh ? "1. 全胶囊按钮与高能发售徽标" : "1. Full-Pill CTAs & Drop Badges"}
              </h2>
              <NkeBadge tone="volt">{isZh ? "严禁白字落荧光绿" : "NEVER WHITE ON VOLT"}</NkeBadge>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <NkeButton variant="solid">
                <NkeIcon icon={ShoppingBag} size="xs" />
                <span>{isZh ? "加入购物袋" : "Add to Bag"}</span>
              </NkeButton>
              <NkeButton variant="volt">
                <NkeIcon icon={Zap} size="xs" />
                <span>{isZh ? "立即参与抽签" : "Enter Drop"}</span>
              </NkeButton>
              <NkeButton variant="outline">
                <NkeIcon icon={Bell} size="xs" />
                <span>{isZh ? "开售提醒" : "Notify Me"}</span>
              </NkeButton>
              <NkeButton variant="infrared" size="sm">
                <NkeIcon icon={Flame} size="xs" />
                <span>{isZh ? "最后 3 双" : "3 Pairs Left"}</span>
              </NkeButton>
              <NkeButton variant="ghost" size="sm">
                <span>{isZh ? "尺码对照" : "Size Guide"}</span>
                <NkeIcon icon={ArrowUpRight} size="xs" />
              </NkeButton>
            </div>

            <div
              style={{ borderColor: "var(--nke-border)" }}
              className="flex flex-wrap items-center gap-2 border-t pt-4"
            >
              <NkeBadge tone="volt" dot>
                {isZh ? "VOLT 17.6:1 合格" : "VOLT 17.6:1 PASS"}
              </NkeBadge>
              <NkeBadge tone="infrared" dot pulse>
                {isZh ? "会员限量抽签" : "SNKR DROP LIVE"}
              </NkeBadge>
              <NkeBadge tone="positive" dot>
                {isZh ? "现货速发" : "IN STOCK"}
              </NkeBadge>
              <NkeBadge tone="plinth">CARBON PLATE</NkeBadge>
            </div>
          </NkePlinthCard>

          <NkePlinthCard plinth className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="min-w-0">
                <h2
                  style={{ fontFamily: "var(--nke-font-condensed)" }}
                  className="text-lg font-bold tracking-tight uppercase"
                >
                  {isZh ? "2. 展台配色与 US/EU 尺码原语" : "2. Plinth Colorway & US/EU Probe"}
                </h2>
                <div style={{ color: "var(--nke-ink-muted)" }} className="font-mono text-[11px]">
                  {activeCw.sku} · {activeCw.name[locale]}
                </div>
              </div>
              <div className="flex items-center gap-1 rounded-full border border-[var(--nke-border-strong)] p-0.5">
                {(["US", "EU"] as const).map((u) => (
                  <button
                    key={u}
                    type="button"
                    onClick={() => setUnit(u)}
                    style={{
                      backgroundColor: unit === u ? "var(--nke-cta-bg)" : "transparent",
                      color: unit === u ? "var(--nke-cta-ink)" : "var(--nke-ink-secondary)",
                    }}
                    className="nke-pill-motion cursor-pointer rounded-full px-2.5 py-0.5 font-mono text-[11px] font-bold"
                  >
                    {u}
                  </button>
                ))}
              </div>
            </div>

            <NkeSneakerIllustration colorway={activeCw} className="h-32 w-full" />

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                {NKE_COLORWAYS.map((cw, i) => (
                  <button
                    key={cw.id}
                    type="button"
                    aria-label={cw.name[locale]}
                    onClick={() => setCwIdx(i)}
                    style={{
                      backgroundColor: cw.swatch,
                      borderColor: i === cwIdx ? "var(--nke-ink)" : "var(--nke-border-strong)",
                    }}
                    className={`nke-pill-motion h-7 w-7 cursor-pointer rounded-full border-2 focus-visible:ring-2 focus-visible:ring-[var(--nke-border-focus)] focus-visible:outline-none ${
                      i === cwIdx ? "scale-110 ring-2 ring-[var(--nke-ink)] ring-offset-2" : ""
                    }`}
                  />
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5">
                {NKE_SIZES.slice(3, 8).map((s) => {
                  const active = selectedSize === s.us;
                  return (
                    <button
                      key={s.us}
                      type="button"
                      onClick={() => setSelectedSize(s.us)}
                      style={{
                        backgroundColor: active ? "var(--nke-cta-bg)" : "var(--nke-bg-card)",
                        color: active ? "var(--nke-cta-ink)" : "var(--nke-ink)",
                        borderColor: active ? "var(--nke-cta-bg)" : "var(--nke-border-strong)",
                        borderRadius: "var(--nke-radius-sm)",
                      }}
                      className="nke-tabular nke-pill-motion cursor-pointer border px-2.5 py-1 font-mono text-xs font-bold"
                    >
                      {unit === "US" ? `US ${s.us}` : `EU ${s.eu}`}
                    </button>
                  );
                })}
              </div>
            </div>
          </NkePlinthCard>
        </section>

        {/* Row 2: 7-State Boundaries (Loading, Disabled, Error + aria-invalid + role="alert") */}
        <NkePlinthCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2
              style={{ fontFamily: "var(--nke-font-condensed)" }}
              className="text-lg font-bold tracking-tight uppercase"
            >
              {isZh
                ? "3. 七态交互边界（排队加载、售罄禁用、校验报错）"
                : "3. 7-State Retail Boundaries"}
            </h2>
            <NkeButton
              variant={simLoading ? "volt" : "outline"}
              size="sm"
              onClick={() => setSimLoading((v) => !v)}
            >
              <NkeIcon icon={Timer} size="xs" />
              <span>
                {simLoading
                  ? isZh
                    ? "停止队列模拟"
                    : "Stop queue sim"
                  : isZh
                    ? "模拟发售排队加载"
                    : "Simulate drop queue"}
              </span>
            </NkeButton>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex flex-wrap items-center gap-2.5">
                <NkeButton variant="solid" loading={simLoading}>
                  <span>
                    {simLoading
                      ? isZh
                        ? "锁定尺码库存中…"
                        : "Locking inventory…"
                      : isZh
                        ? "提交会员抽签"
                        : "Submit drop entry"}
                  </span>
                </NkeButton>
                <NkeButton variant="outline" disabled>
                  <span>{isZh ? "尺码已售罄 (Disabled)" : "Sold Out (Disabled)"}</span>
                </NkeButton>
              </div>
              <div
                style={{
                  backgroundColor: "var(--nke-bg-plinth)",
                  borderRadius: "var(--nke-radius-sm)",
                }}
                className="space-y-2 p-3.5"
              >
                {simLoading ? (
                  <>
                    <NkeSkeleton className="h-4 w-3/4" />
                    <NkeSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div className="nke-tabular flex items-center justify-between text-xs font-bold">
                    <span style={{ color: "var(--nke-ink-secondary)" }}>
                      {isZh ? "AERO-CARBON 01 · 实时库存状态" : "AERO-CARBON 01 · Live allocation"}
                    </span>
                    <span style={{ color: "var(--nke-positive-ink)" }}>
                      {isZh ? "US 10 剩余 14 双" : "US 10 · 14 pairs ready"}
                    </span>
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0">
              <NkeTextField
                id="nke-prim-code"
                label={isZh ? "会员优先购邀请码校验" : "Member Early-Access Code"}
                value={dropCode}
                onChange={(e) => setDropCode(e.target.value.toUpperCase())}
                placeholder="STRIDE-2026"
                error={
                  codeInvalid
                    ? isZh
                      ? "邀请码格式需为 STRIDE- 加 4 位数字（例如 STRIDE-2026）。"
                      : "Enter a valid code formatted as STRIDE- followed by 4 digits (e.g. STRIDE-2026)."
                    : null
                }
                hint={
                  isZh
                    ? "输入 STRIDE-2026 即可清除无障碍报错提示"
                    : "Enter STRIDE-2026 to clear validation error"
                }
              />
            </div>
          </div>
        </NkePlinthCard>

        {/* Row 3: Kinetic Sprint Motion Lab */}
        <NkePlinthCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--nke-font-condensed)" }}
                className="text-lg font-bold tracking-tight uppercase"
              >
                {isZh ? "4. 起跑级动效曲线赛道" : "4. Sprint-Block Motion Lab"}
              </h2>
              <p style={{ color: "var(--nke-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "爆发式加速与干脆落位：140ms 胶囊触发 vs 260ms/380ms cubic-bezier(0.16, 1, 0.3, 1)"
                  : "Explosive launch into gallery stillness: 140ms snap vs 260ms/380ms kinetic curve"}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <NkeButton
                variant={slowMo ? "volt" : "outline"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <NkeIcon icon={Sparkles} size="xs" />
                <span>
                  {slowMo ? (isZh ? "0.3x 慢放" : "0.3x Slow") : isZh ? "1x 实时" : "1x Live"}
                </span>
              </NkeButton>
              <NkeButton variant="solid" size="sm" onClick={replayRace}>
                <NkeIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重新起跑" : "Replay"}</span>
              </NkeButton>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {motionTracks.map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--nke-bg-plinth)",
                  borderRadius: "var(--nke-radius-sm)",
                }}
                className="min-w-0 space-y-2 p-3.5"
              >
                <div className="truncate text-xs font-bold">{track.name}</div>
                <div
                  style={{
                    backgroundColor: "var(--nke-bg-card)",
                    borderColor: "var(--nke-border)",
                  }}
                  className="h-2.5 w-full overflow-hidden rounded-full border"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.accent,
                      transitionProperty: "width",
                      transitionDuration: `${slowMo ? track.ms * 3.4 : track.ms}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
                <div
                  style={{ fontFamily: "var(--nke-font-mono)", color: "var(--nke-ink-muted)" }}
                  className="truncate text-[10px]"
                >
                  {track.curve}
                </div>
              </div>
            ))}
          </div>

          <div
            style={{ color: "var(--nke-ink-muted)" }}
            className="flex flex-wrap items-center gap-2 text-[11px]"
          >
            <NkeIcon icon={ShieldCheck} size="xs" className="text-[var(--nke-positive-ink)]" />
            <span>
              {isZh
                ? "所有发售倒计时与 US/EU 尺码网格均锁定 tabular-nums，并支持 prefers-reduced-motion。"
                : "Drop countdowns and US/EU size grids lock tabular-nums and respect prefers-reduced-motion."}
            </span>
            <NkeIcon icon={Check} size="xs" />
          </div>
        </NkePlinthCard>
      </div>
    </div>
  );
}
