import {
  AlertCircle,
  ArrowRight,
  Bookmark,
  Check,
  Heart,
  Newspaper,
  Play,
  Radio,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Trash2,
} from "lucide-react";
import * as React from "react";

export type GdnPillarId = "news" | "opinion" | "sport" | "culture" | "lifestyle";

export interface GdnPillarMeta {
  id: GdnPillarId;
  label: { zh: string; en: string };
  kicker: { zh: string; en: string };
  barVar: string;
  inkVar: string;
  softVar: string;
  fillVar: string;
  onFillVar: string;
  barClass: string;
  lightHex: string;
  darkHex: string;
  inkContrast: string;
}

export const GDN_PILLAR_ORDER: GdnPillarId[] = ["news", "opinion", "sport", "culture", "lifestyle"];

export const GDN_PILLARS: Record<GdnPillarId, GdnPillarMeta> = {
  news: {
    id: "news",
    label: { zh: "新闻", en: "News" },
    kicker: { zh: "头条新闻", en: "Headline News" },
    barVar: "var(--gdn-pillar-news)",
    inkVar: "var(--gdn-pillar-news-ink)",
    softVar: "var(--gdn-pillar-news-soft)",
    fillVar: "var(--gdn-pillar-news-fill)",
    onFillVar: "var(--gdn-pillar-news-on-fill)",
    barClass: "gdn-pillar-bar-news",
    lightHex: "#c70000",
    darkHex: "#ff6b5b",
    inkContrast: "7.6:1 / 7.1:1",
  },
  opinion: {
    id: "opinion",
    label: { zh: "评论", en: "Opinion" },
    kicker: { zh: "专栏观点", en: "Editorial Opinion" },
    barVar: "var(--gdn-pillar-opinion)",
    inkVar: "var(--gdn-pillar-opinion-ink)",
    softVar: "var(--gdn-pillar-opinion-soft)",
    fillVar: "var(--gdn-pillar-opinion-fill)",
    onFillVar: "var(--gdn-pillar-opinion-on-fill)",
    barClass: "gdn-pillar-bar-opinion",
    lightHex: "#e05e00",
    darkHex: "#ff9436",
    inkContrast: "6.1:1 / 8.4:1",
  },
  sport: {
    id: "sport",
    label: { zh: "体育", en: "Sport" },
    kicker: { zh: "赛事直击", en: "Match Report" },
    barVar: "var(--gdn-pillar-sport)",
    inkVar: "var(--gdn-pillar-sport-ink)",
    softVar: "var(--gdn-pillar-sport-soft)",
    fillVar: "var(--gdn-pillar-sport-fill)",
    onFillVar: "var(--gdn-pillar-sport-on-fill)",
    barClass: "gdn-pillar-bar-sport",
    lightHex: "#0084c6",
    darkHex: "#4eb8f0",
    inkContrast: "7.8:1 / 8.2:1",
  },
  culture: {
    id: "culture",
    label: { zh: "文化", en: "Culture" },
    kicker: { zh: "艺评与书讯", en: "Arts & Books" },
    barVar: "var(--gdn-pillar-culture)",
    inkVar: "var(--gdn-pillar-culture-ink)",
    softVar: "var(--gdn-pillar-culture-soft)",
    fillVar: "var(--gdn-pillar-culture-fill)",
    onFillVar: "var(--gdn-pillar-culture-on-fill)",
    barClass: "gdn-pillar-bar-culture",
    lightHex: "#a1845c",
    darkHex: "#d4b88c",
    inkContrast: "6.8:1 / 9.4:1",
  },
  lifestyle: {
    id: "lifestyle",
    label: { zh: "生活", en: "Lifestyle" },
    kicker: { zh: "都市与风尚", en: "Life & Style" },
    barVar: "var(--gdn-pillar-lifestyle)",
    inkVar: "var(--gdn-pillar-lifestyle-ink)",
    softVar: "var(--gdn-pillar-lifestyle-soft)",
    fillVar: "var(--gdn-pillar-lifestyle-fill)",
    onFillVar: "var(--gdn-pillar-lifestyle-on-fill)",
    barClass: "gdn-pillar-bar-lifestyle",
    lightHex: "#bb3b80",
    darkHex: "#f080be",
    inkContrast: "7.1:1 / 7.6:1",
  },
};

/**
 * Clean-room CivicDispatchMark broadsheet column emblem (zero Guardian trademarks).
 */
export function CivicDispatchMark({
  className = "h-8 w-8",
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="36"
        height="36"
        rx="2"
        fill={inverted ? "var(--gdn-yellow)" : "var(--gdn-navy)"}
      />
      {/* Top 5-pillar micro spectrum */}
      <rect x="0" y="0" width="7.2" height="3" fill="#c70000" />
      <rect x="7.2" y="0" width="7.2" height="3" fill="#e05e00" />
      <rect x="14.4" y="0" width="7.2" height="3" fill="#0084c6" />
      <rect x="21.6" y="0" width="7.2" height="3" fill="#a1845c" />
      <rect x="28.8" y="0" width="7.2" height="3" fill="#bb3b80" />
      {/* Clean-room broadsheet column glyph */}
      <rect
        x="6"
        y="9"
        width="10"
        height="3"
        fill={inverted ? "var(--gdn-navy)" : "var(--gdn-yellow)"}
      />
      <rect x="6" y="15" width="10" height="14" fill={inverted ? "var(--gdn-navy)" : "#ffffff"} />
      <rect
        x="19.5"
        y="9"
        width="10.5"
        height="2.5"
        fill={inverted ? "var(--gdn-navy)" : "#ffffff"}
      />
      <rect
        x="19.5"
        y="14.5"
        width="10.5"
        height="2.5"
        fill={inverted ? "var(--gdn-navy)" : "#ffffff"}
        opacity="0.85"
      />
      <rect
        x="19.5"
        y="20"
        width="10.5"
        height="2.5"
        fill={inverted ? "var(--gdn-navy)" : "#ffffff"}
        opacity="0.7"
      />
      <rect
        x="19.5"
        y="25.5"
        width="7"
        height="3.5"
        fill={inverted ? "var(--gdn-navy)" : "var(--gdn-yellow)"}
      />
    </svg>
  );
}

export type GdnIconSize = "xs" | "sm" | "md" | "lg";

const GDN_ICON_SPECS: Record<GdnIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 2 },
  sm: { px: 14, stroke: 1.85 },
  md: { px: 16, stroke: 1.85 },
  lg: { px: 20, stroke: 1.75 },
};

export function GdnIcon({
  icon: Icon,
  size = "md",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: GdnIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = GDN_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function GdnSpinner({ size = 15, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`gdn-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function GdnSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--gdn-radius-none)" }}
      className={`gdn-skeleton ${className}`}
    />
  );
}

export interface GdnButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "navy" | "pillar" | "outline" | "ghost" | "danger";
  pillar?: GdnPillarId;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Guardian Source Full-Pill Button (9999px).
 * Yellow supporter CTAs ALWAYS enforce #052962 Deep Navy ink (11.8:1 AAA) — never white on yellow.
 */
export function GdnButton({
  variant = "yellow",
  pillar = "news",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: GdnButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8.5 px-3.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-11.5 px-6 text-[15px] gap-2"
        : "h-10 px-4.5 text-sm gap-1.5";

  const pillarMeta = GDN_PILLARS[pillar];

  const variantStyle: Record<NonNullable<GdnButtonProps["variant"]>, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--gdn-yellow)",
      color: "var(--gdn-ink-on-yellow)",
      border: "1px solid transparent",
    },
    navy: {
      backgroundColor: "var(--gdn-navy)",
      color: "var(--gdn-ink-on-navy)",
      border: "1px solid var(--gdn-navy-light)",
    },
    pillar: {
      backgroundColor: pillarMeta.fillVar,
      color: pillarMeta.onFillVar,
      border: "1px solid transparent",
    },
    outline: {
      backgroundColor: "var(--gdn-bg-card)",
      color: "var(--gdn-ink)",
      border: "1px solid var(--gdn-border-strong)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--gdn-navy-ink)",
      border: "1px solid transparent",
    },
    danger: {
      backgroundColor: "var(--gdn-error-soft)",
      color: "var(--gdn-error-ink)",
      border: "1px solid var(--gdn-border-error)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--gdn-font-sans)",
        borderRadius: "var(--gdn-radius-pill)",
        ...variantStyle[variant],
        ...style,
      }}
      className={[
        "gdn-control-motion inline-flex min-w-0 cursor-pointer select-none items-center justify-center font-bold whitespace-nowrap",
        variant === "yellow" ? "hover:brightness-95" : "",
        variant === "navy" ? "hover:bg-[var(--gdn-navy-hover)]" : "",
        variant === "outline" || variant === "ghost" ? "hover:bg-[var(--gdn-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--gdn-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--gdn-bg)]",
        "disabled:cursor-not-allowed disabled:opacity-52",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <GdnSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface GdnTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function GdnTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: GdnTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        style={{ fontFamily: "var(--gdn-font-sans)", color: "var(--gdn-ink)" }}
        className="block text-xs font-bold"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--gdn-bg)",
          borderColor: error ? "var(--gdn-border-error)" : "var(--gdn-border-strong)",
          borderRadius: "var(--gdn-radius-sm)",
          color: "var(--gdn-ink)",
          fontFamily: "var(--gdn-font-sans)",
        }}
        className={`gdn-input-field w-full border px-3 py-2.5 text-sm font-medium ${
          error ? "gdn-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--gdn-error-ink)" }}
          className="inline-flex items-start gap-1.5 text-xs leading-snug font-bold"
        >
          <GdnIcon icon={AlertCircle} size="sm" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p
          id={hintId}
          style={{ color: "var(--gdn-ink-muted)" }}
          className="text-[11px] leading-snug"
        >
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function GdnPillarBadge({
  pillar = "news",
  tone = "pillar",
  solid = false,
  live = false,
  children,
}: {
  pillar?: GdnPillarId;
  tone?: "pillar" | "live" | "yellow" | "navy" | "positive" | "neutral";
  solid?: boolean;
  live?: boolean;
  children: React.ReactNode;
}) {
  const meta = GDN_PILLARS[pillar];

  let bg = meta.softVar;
  let color = meta.inkVar;
  let dotColor = meta.barVar;

  if (tone === "pillar" && solid) {
    bg = meta.fillVar;
    color = meta.onFillVar;
    dotColor = meta.onFillVar;
  } else if (tone === "live") {
    bg = solid ? "var(--gdn-pillar-news-fill)" : "var(--gdn-live-soft)";
    color = solid ? "var(--gdn-pillar-news-on-fill)" : "var(--gdn-live-ink)";
    dotColor = solid ? "var(--gdn-pillar-news-on-fill)" : "var(--gdn-live)";
  } else if (tone === "yellow") {
    bg = "var(--gdn-yellow)";
    color = "var(--gdn-ink-on-yellow)";
    dotColor = "var(--gdn-ink-on-yellow)";
  } else if (tone === "navy") {
    bg = "var(--gdn-navy)";
    color = "var(--gdn-ink-on-navy)";
    dotColor = "var(--gdn-yellow)";
  } else if (tone === "positive") {
    bg = "var(--gdn-positive-soft)";
    color = "var(--gdn-positive-ink)";
    dotColor = "var(--gdn-positive)";
  } else if (tone === "neutral") {
    bg = "var(--gdn-bg-subtle)";
    color = "var(--gdn-ink-secondary)";
    dotColor = "var(--gdn-ink-muted)";
  }

  return (
    <span
      style={{
        backgroundColor: bg,
        color,
        fontFamily: "var(--gdn-font-sans)",
        borderRadius: "var(--gdn-radius-none)",
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-bold tracking-[0.03em] whitespace-nowrap uppercase"
    >
      {live ? (
        <span
          aria-hidden="true"
          style={{ backgroundColor: dotColor }}
          className="gdn-live-pulse h-2 w-2 shrink-0 rounded-full"
        />
      ) : null}
      {children}
    </span>
  );
}

export function GdnPillarCard({
  pillar = "news",
  subtle = false,
  className = "",
  children,
}: {
  pillar?: GdnPillarId;
  subtle?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const meta = GDN_PILLARS[pillar];
  return (
    <article
      style={{
        backgroundColor: subtle ? "var(--gdn-bg-subtle)" : "var(--gdn-bg-card)",
        borderColor: "var(--gdn-border)",
        borderTopColor: meta.barVar,
        borderRadius: "var(--gdn-radius-none)",
        boxShadow: "var(--gdn-shadow-card)",
      }}
      className={`min-w-0 border border-t-4 ${className}`}
    >
      {children}
    </article>
  );
}

export function GdnSwitch({
  checked,
  onChange,
  ariaLabel,
  pillar = "news",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  pillar?: GdnPillarId;
}) {
  const meta = GDN_PILLARS[pillar];
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? meta.fillVar : "var(--gdn-bg-subtle)",
        borderColor: checked ? meta.fillVar : "var(--gdn-border-strong)",
      }}
      className="gdn-control-motion inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border p-0.5 focus-visible:ring-2 focus-visible:ring-[var(--gdn-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--gdn-bg)] focus-visible:outline-none"
    >
      <span
        style={{
          backgroundColor: checked ? meta.onFillVar : "var(--gdn-ink-muted)",
        }}
        className={`block h-4.5 w-4.5 rounded-full transition-transform duration-150 ${
          checked ? "translate-x-5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export default function GuardianPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activePillar, setActivePillar] = React.useState<GdnPillarId>("news");
  const [simLoading, setSimLoading] = React.useState(false);
  const [sampleEmail, setSampleEmail] = React.useState("reader-invalid-address");
  const [alertsOn, setAlertsOn] = React.useState(true);
  const [digestOn, setDigestOn] = React.useState(false);
  const [savedItems, setSavedItems] = React.useState<string[]>(["brief-1", "brief-2"]);
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const pillarMeta = GDN_PILLARS[activePillar];
  const emailInvalid =
    sampleEmail.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(sampleEmail.trim());

  const pillarSampleCopy: Record<
    GdnPillarId,
    { zhTitle: string; enTitle: string; zhDeck: string; enDeck: string; byline: string }
  > = {
    news: {
      zhTitle: "沿海电网互联协议正式签署，公共能源账单预计明年回落",
      enTitle: "North Sea grid pact signed as ministers pledge lower household energy bills",
      zhDeck: "突发报道采用绯红 4px 顶条与深绯红墨色，在白纸与深夜印刷面均保持 7:1+ 可读性。",
      enDeck:
        "Breaking reporting pairs a 4px crimson bar with high-contrast ink across light and night editions.",
      byline: "Eleanor Vance",
    },
    opinion: {
      zhTitle: "为何公共图书馆仍是衡量城市韧性的最佳标尺",
      enTitle: "Why public libraries remain the truest measure of civic resilience",
      zhDeck: "评论版以暖橙色 4px 顶条标记署名立场，正文短标使用 6.1:1 深琥珀墨色而非浅橙色。",
      enDeck:
        "Opinion decks pair warm orange top bars with deep amber ink (6.1:1) to keep small kickers AA-compliant.",
      byline: "Marcus Osei",
    },
    sport: {
      zhTitle: "雨战加时逆转：青训防线如何守住决赛最后十二分钟",
      enTitle: "Rain-soaked comeback: how academy defenders held the final twelve minutes",
      zhDeck: "体育版块以钴蓝支柱色条锚定战报与实时比分卡，配合等宽数字列呈现技术统计。",
      enDeck:
        "Sport coverage anchors match reports and live score strips with cobalt pillar rules and tabular numbers.",
      byline: "Tomás Herrera",
    },
    culture: {
      zhTitle: "旧船厂变身声学音乐厅：重访战后工业建筑的声场遗产",
      enTitle: "Dockyard to symphony hall: revisiting the acoustic heritage of postwar industry",
      zhDeck: "文化板块选用典雅暖褐金顶条与深棕褐文字色阶，烘托长文影评、书评与建筑评论。",
      enDeck:
        "Culture essays pair warm ochre rules with deep umber ink tailored for long-form books and architecture criticism.",
      byline: "Hannah Lindqvist",
    },
    lifestyle: {
      zhTitle: "冬末市集食谱：用四道根茎蔬果炖菜度过阴雨周末",
      enTitle: "Late-winter market table: four root-vegetable stews for a rainy weekend",
      zhDeck:
        "生活版以玫红支柱色条区分饮食、旅行与居家指南，在深夜模式下切换柔和亮粉以达 AA 对比度。",
      enDeck:
        "Lifestyle guides distinguish food and travel columns with rose-magenta bars and accessible dark tints.",
      byline: "Priya Nair",
    },
  };

  const sampleStory = pillarSampleCopy[activePillar];

  const motionTracks = [
    {
      name: isZh ? "胶囊按钮响应 · 120ms" : "Pill Control Hover · 120ms",
      token: "--gdn-dur-fast",
      ms: 120,
      color: "var(--gdn-yellow)",
    },
    {
      name: isZh ? "五支柱色阶切换 · 200ms" : "Pillar Accent Switch · 200ms",
      token: "--gdn-dur-base",
      ms: 200,
      color: pillarMeta.barVar,
    },
    {
      name: isZh ? "突发快讯入轨 · 280ms" : "Live Dispatch Reveal · 280ms",
      token: "--gdn-dur-reveal",
      ms: 280,
      color: "var(--gdn-navy)",
    },
  ];

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 60);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--gdn-bg-canvas)",
        color: "var(--gdn-ink)",
        fontFamily: "var(--gdn-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Signature Deep Guardian Navy Masthead */}
      <header className="gdn-masthead border-b border-[var(--gdn-border-on-navy)] px-4 py-6 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3">
              <CivicDispatchMark className="h-9 w-9" inverted />
              <div className="min-w-0">
                <div
                  style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink-on-navy)" }}
                  className="text-xl font-bold tracking-[-0.02em] sm:text-2xl"
                >
                  {isZh ? "公民邮报 · 原语实验室" : "The Civic Dispatch · Primitives Lab"}
                </div>
                <p
                  style={{ color: "var(--gdn-ink-on-navy-muted)" }}
                  className="text-xs font-medium"
                >
                  {isZh
                    ? "深海军蓝 #052962 报头 × 明黄 #ffe500 读者支持 × 五色新闻支柱系统"
                    : "Deep Guardian Navy #052962 masthead × Support Yellow #ffe500 × 5-Pillar Editorial Architecture"}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <GdnPillarBadge tone="yellow">WCAG AAA · 11.8:1</GdnPillarBadge>
              <GdnButton variant="yellow" size="sm">
                <GdnIcon icon={Heart} size="xs" />
                <span>{isZh ? "支持独立新闻" : "Support journalism"}</span>
                <GdnIcon icon={ArrowRight} size="xs" />
              </GdnButton>
            </div>
          </div>

          {/* 5-Pillar Masthead Spectrum Bar */}
          <div className="grid grid-cols-5 gap-0 border-t border-[var(--gdn-border-on-navy)] pt-3">
            {GDN_PILLAR_ORDER.map((id) => {
              const p = GDN_PILLARS[id];
              const isSelected = activePillar === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => setActivePillar(id)}
                  style={{
                    borderTop: `4px solid ${p.barVar}`,
                    backgroundColor: isSelected ? "rgba(255, 255, 255, 0.12)" : "transparent",
                    color: "var(--gdn-ink-on-navy)",
                  }}
                  className="gdn-control-motion min-w-0 cursor-pointer px-2 py-2 text-left text-xs font-bold tracking-[0.02em] hover:bg-white/10 focus-visible:ring-2 focus-visible:ring-[var(--gdn-yellow)] focus-visible:outline-none sm:px-3 sm:text-sm"
                >
                  <span className="block truncate">{p.label[locale]}</span>
                </button>
              );
            })}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        {/* 1. Interactive 5-Pillar Studio & 4px Bar Cards */}
        <section className="grid gap-5 lg:grid-cols-12">
          <GdnPillarCard pillar={activePillar} className="space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <GdnPillarBadge pillar={activePillar} solid>
                  {pillarMeta.label[locale]}
                </GdnPillarBadge>
                <span
                  style={{ color: pillarMeta.inkVar }}
                  className="text-xs font-bold tracking-[0.04em] uppercase"
                >
                  {pillarMeta.kicker[locale]}
                </span>
              </div>
              <span
                style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                className="gdn-tabular text-[11px] font-semibold"
              >
                AA/AAA {pillarMeta.inkContrast}
              </span>
            </div>

            <h2
              style={{ color: "var(--gdn-ink)" }}
              className="gdn-headline text-2xl font-bold sm:text-[26px]"
            >
              {isZh ? sampleStory.zhTitle : sampleStory.enTitle}
            </h2>

            <p style={{ color: "var(--gdn-ink-secondary)" }} className="text-sm leading-relaxed">
              {isZh ? sampleStory.zhDeck : sampleStory.enDeck}
            </p>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--gdn-border)] pt-3.5">
              <span style={{ color: "var(--gdn-ink-muted)" }} className="text-xs font-semibold">
                {isZh ? `署名记者：${sampleStory.byline}` : `By ${sampleStory.byline}`}
              </span>
              <GdnButton variant="pillar" pillar={activePillar} size="sm">
                <GdnIcon icon={Newspaper} size="xs" />
                <span>
                  {isZh ? `浏览${pillarMeta.label.zh}版` : `Explore ${pillarMeta.label.en}`}
                </span>
              </GdnButton>
            </div>
          </GdnPillarCard>

          {/* 5-Pillar Swatch Matrix */}
          <div
            style={{
              backgroundColor: "var(--gdn-bg-card)",
              borderColor: "var(--gdn-border)",
            }}
            className="min-w-0 space-y-3 border p-5 lg:col-span-5"
          >
            <div className="flex items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                className="text-base font-bold"
              >
                {isZh ? "1. 五色新闻支柱双模式色阶" : "1. 5-Pillar Dual-Mode Spectrum"}
              </h2>
              <GdnPillarBadge tone="neutral">4px Bar</GdnPillarBadge>
            </div>

            <div className="divide-y divide-[var(--gdn-border)] border border-[var(--gdn-border)]">
              {GDN_PILLAR_ORDER.map((id) => {
                const p = GDN_PILLARS[id];
                const active = activePillar === id;
                return (
                  <button
                    key={id}
                    type="button"
                    onClick={() => setActivePillar(id)}
                    style={{
                      backgroundColor: active ? p.softVar : "var(--gdn-bg-card)",
                    }}
                    className="gdn-control-motion flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 px-3 py-2.5 text-left hover:bg-[var(--gdn-bg-subtle)]"
                  >
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span
                        aria-hidden="true"
                        style={{ backgroundColor: p.barVar }}
                        className="h-5 w-1.5 shrink-0"
                      />
                      <span
                        style={{ color: p.inkVar }}
                        className="truncate text-xs font-extrabold tracking-[0.03em] uppercase"
                      >
                        {p.label[locale]}
                      </span>
                    </div>
                    <span
                      style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                      className="gdn-tabular shrink-0 text-[10px]"
                    >
                      {p.lightHex} / {p.darkHex}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2. Support Yellow Contrast Law & Button / Badge Matrix */}
        <section
          style={{
            backgroundColor: "var(--gdn-bg-card)",
            borderColor: "var(--gdn-border)",
          }}
          className="space-y-5 border p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                className="text-lg font-bold"
              >
                {isZh
                  ? "2. 明黄支持按钮对比铁律与按钮矩阵"
                  : "2. Support Yellow Contrast Law & Full-Pill Buttons"}
              </h2>
              <p style={{ color: "var(--gdn-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "明黄 #ffe500 永远搭配深海军蓝 #052962 (11.8:1) 或近黑 #121212 (15.2:1) 墨色；严禁使用白色文字。"
                  : "Support Yellow #ffe500 strictly pairs with #052962 Navy (11.8:1) or #121212 ink (15.2:1) — never white text."}
              </p>
            </div>
            <GdnPillarBadge tone="live" solid live>
              {isZh ? "LIVE 突发直击" : "LIVE BREAKING"}
            </GdnPillarBadge>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <GdnButton variant="yellow">
              <GdnIcon icon={Heart} size="sm" />
              <span>{isZh ? "按月资助我们" : "Support monthly"}</span>
            </GdnButton>
            <GdnButton variant="navy">
              <GdnIcon icon={ShieldCheck} size="sm" />
              <span>{isZh ? "订阅每日早报" : "Subscribe briefing"}</span>
            </GdnButton>
            <GdnButton variant="pillar" pillar={activePillar}>
              <GdnIcon icon={Radio} size="sm" />
              <span>{isZh ? `${pillarMeta.label.zh}突发线` : `${pillarMeta.label.en} wire`}</span>
            </GdnButton>
            <GdnButton variant="outline">
              <GdnIcon icon={Bookmark} size="sm" />
              <span>{isZh ? "加入阅读队列" : "Save for later"}</span>
            </GdnButton>
            <GdnButton variant="ghost">
              <span>{isZh ? "查看全部专栏" : "Browse sections"}</span>
            </GdnButton>
            <GdnButton variant="danger" size="sm">
              <GdnIcon icon={Trash2} size="xs" />
              <span>{isZh ? "清空队列" : "Clear queue"}</span>
            </GdnButton>
          </div>

          {/* Contrast Proof Strip */}
          <div className="grid gap-3 border-t border-[var(--gdn-border)] pt-4 sm:grid-cols-2">
            <div
              style={{
                backgroundColor: "var(--gdn-yellow)",
                color: "var(--gdn-ink-on-yellow)",
              }}
              className="flex min-w-0 items-center justify-between gap-2 px-4 py-3 text-xs font-extrabold"
            >
              <span className="inline-flex items-center gap-1.5">
                <GdnIcon icon={Check} size="sm" />
                <span>
                  {isZh ? "正确：#052962 深蓝墨色落 #ffe500" : "DO: #052962 Navy ink on #ffe500"}
                </span>
              </span>
              <span style={{ fontFamily: "var(--gdn-font-mono)" }} className="gdn-tabular shrink-0">
                11.8:1 AAA
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--gdn-bg-subtle)",
                borderColor: "var(--gdn-border-error)",
                color: "var(--gdn-error-ink)",
              }}
              className="flex min-w-0 items-center justify-between gap-2 border border-dashed px-4 py-3 text-xs font-bold"
            >
              <span className="inline-flex items-center gap-1.5">
                <GdnIcon icon={AlertCircle} size="sm" />
                <span>
                  {isZh
                    ? "禁止：#ffffff 白字落 #ffe500（不可读）"
                    : "DON'T: #ffffff white ink on #ffe500"}
                </span>
              </span>
              <span style={{ fontFamily: "var(--gdn-font-mono)" }} className="gdn-tabular shrink-0">
                1.23:1 FAIL
              </span>
            </div>
          </div>
        </section>

        {/* 3. 7-State Interactive Boundary Lab */}
        <section className="grid gap-5 lg:grid-cols-12">
          <div
            style={{
              backgroundColor: "var(--gdn-bg-card)",
              borderColor: "var(--gdn-border)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                className="text-base font-bold"
              >
                {isZh ? "3. 加载态、禁用态与电传骨架屏" : "3. Loading, Disabled & Wire Skeleton"}
              </h2>
              <GdnButton
                variant={simLoading ? "navy" : "outline"}
                size="sm"
                onClick={() => setSimLoading((v) => !v)}
              >
                <span>
                  {simLoading
                    ? isZh
                      ? "停止刷新"
                      : "Stop loading"
                    : isZh
                      ? "模拟电传加载"
                      : "Simulate load"}
                </span>
              </GdnButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <GdnButton variant="yellow" loading={simLoading}>
                <span>
                  {simLoading
                    ? isZh
                      ? "正在同步最新稿件…"
                      : "Syncing wire…"
                    : isZh
                      ? "发布即时快讯"
                      : "Publish dispatch"}
                </span>
              </GdnButton>
              <GdnButton variant="outline" disabled>
                <span>{isZh ? "已锁定禁用态" : "Disabled state"}</span>
              </GdnButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--gdn-bg-subtle)",
                borderColor: "var(--gdn-border)",
              }}
              className="space-y-2.5 border p-3.5"
            >
              {simLoading ? (
                <>
                  <GdnSkeleton className="h-3 w-20" />
                  <GdnSkeleton className="h-5 w-4/5" />
                  <GdnSkeleton className="h-3.5 w-2/3" />
                </>
              ) : (
                <div className="space-y-1">
                  <div className="flex items-center justify-between gap-2">
                    <GdnPillarBadge pillar={activePillar}>
                      {pillarMeta.label[locale]}
                    </GdnPillarBadge>
                    <span
                      style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                      className="gdn-tabular text-[11px]"
                    >
                      14:28 GMT
                    </span>
                  </div>
                  <p
                    style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                    className="text-sm font-bold"
                  >
                    {isZh
                      ? "议会能源委员会将于下午三时公开电网审计听证纪要"
                      : "Parliamentary energy committee releases grid audit transcript at 15:00"}
                  </p>
                </div>
              )}
            </div>

            {/* Empty-State Recovery Boundary Proof */}
            <div className="space-y-2 border-t border-[var(--gdn-border)] pt-3.5">
              <div className="flex items-center justify-between gap-2 text-xs">
                <span className="font-bold text-[var(--gdn-ink)]">
                  {isZh
                    ? `稍后阅读测试列表 (${savedItems.length})`
                    : `Reading queue check (${savedItems.length})`}
                </span>
                {savedItems.length > 0 ? (
                  <button
                    type="button"
                    onClick={() => setSavedItems([])}
                    style={{ color: "var(--gdn-error-ink)" }}
                    className="cursor-pointer text-xs font-bold underline underline-offset-2"
                  >
                    {isZh ? "清空以验证空态" : "Empty list"}
                  </button>
                ) : null}
              </div>
              {savedItems.length === 0 ? (
                <div
                  style={{
                    backgroundColor: "var(--gdn-bg-subtle)",
                    borderColor: "var(--gdn-border)",
                  }}
                  className="flex flex-wrap items-center justify-between gap-2 border border-dashed p-3 text-xs"
                >
                  <span style={{ color: "var(--gdn-ink-secondary)" }}>
                    {isZh ? "当前队列暂无保存稿件。" : "No saved stories in queue."}
                  </span>
                  <GdnButton
                    variant="navy"
                    size="sm"
                    onClick={() => setSavedItems(["brief-1", "brief-2"])}
                  >
                    <GdnIcon icon={RotateCcw} size="xs" />
                    <span>{isZh ? "恢复示例稿件" : "Restore stories"}</span>
                  </GdnButton>
                </div>
              ) : (
                <div className="flex flex-wrap gap-2">
                  {savedItems.map((id, i) => (
                    <span
                      key={id}
                      style={{
                        backgroundColor: "var(--gdn-bg-subtle)",
                        borderColor: "var(--gdn-border)",
                        color: "var(--gdn-ink-secondary)",
                      }}
                      className="border px-2.5 py-1 text-xs font-semibold"
                    >
                      {isZh ? `已存稿件 #0${i + 1}` : `Saved dispatch #0${i + 1}`}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Validated Field & Pillar Switches */}
          <div
            style={{
              backgroundColor: "var(--gdn-bg-card)",
              borderColor: "var(--gdn-border)",
            }}
            className="min-w-0 space-y-4 border p-5 lg:col-span-6"
          >
            <h2
              style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
              className="text-base font-bold"
            >
              {isZh ? "4. 表单错误校验与支柱简报开关" : "4. Form Error Validation & Switches"}
            </h2>

            <GdnTextField
              id="gdn-prim-email"
              label={isZh ? "读者资助回执邮箱（实时校验）" : "Supporter receipt email (live check)"}
              type="email"
              value={sampleEmail}
              onChange={(e) => setSampleEmail(e.target.value)}
              placeholder="reader@civicdispatch.org"
              error={
                emailInvalid
                  ? isZh
                    ? "请输入有效电子邮箱地址（例如 reader@civicdispatch.org）以接收资助收据。"
                    : "Enter a valid email address (e.g. reader@civicdispatch.org) for your receipt."
                  : null
              }
              hint={
                isZh
                  ? "包含 @ 与有效域名后错误提示自动解除"
                  : 'Enter a valid email to clear the inline role="alert" error'
              }
            />

            <div className="divide-y divide-[var(--gdn-border)] border-t border-[var(--gdn-border)] pt-2">
              <div className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--gdn-ink)]">
                    {isZh ? "突发新闻电传提醒" : "Breaking wire alerts"}
                  </div>
                  <div className="text-[11px] text-[var(--gdn-ink-muted)]">
                    {isZh
                      ? "重大议会表决与全球头条即时推送"
                      : "Instant dispatch alerts on major votes"}
                  </div>
                </div>
                <GdnSwitch
                  checked={alertsOn}
                  onChange={setAlertsOn}
                  pillar="news"
                  ariaLabel={isZh ? "开启突发新闻提醒" : "Toggle breaking wire alerts"}
                />
              </div>

              <div className="flex items-center justify-between gap-3 py-3">
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--gdn-ink)]">
                    {isZh ? "周末评论与长文精选" : "Weekend Opinion & Long Read"}
                  </div>
                  <div className="text-[11px] text-[var(--gdn-ink-muted)]">
                    {isZh
                      ? "每周六晨间发送深度书评与专栏合辑"
                      : "Saturday morning essays and book criticism"}
                  </div>
                </div>
                <GdnSwitch
                  checked={digestOn}
                  onChange={setDigestOn}
                  pillar={activePillar}
                  ariaLabel={isZh ? "开启周末长文精选" : "Toggle weekend opinion digest"}
                />
              </div>
            </div>
          </div>
        </section>

        {/* 4. Newsroom Wire Motion Lab */}
        <section
          style={{
            backgroundColor: "var(--gdn-bg-card)",
            borderColor: "var(--gdn-border)",
          }}
          className="space-y-4 border p-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2
                style={{ fontFamily: "var(--gdn-font-serif)", color: "var(--gdn-ink)" }}
                className="text-base font-bold"
              >
                {isZh ? "5. 新闻电传克制动效轨道" : "5. Composed Newsroom Wire Motion Lab"}
              </h2>
              <p style={{ color: "var(--gdn-ink-secondary)" }} className="text-xs">
                {isZh
                  ? "使用 cubic-bezier(0.2, 0.8, 0.2, 1) 稳重减速曲线，拒绝花哨弹簧；正文与多栏头条始终保持静止。"
                  : "Steady cubic-bezier(0.2, 0.8, 0.2, 1) editorial easing with zero bounce; headlines stay stationary."}
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <GdnButton
                variant={slowMo ? "navy" : "outline"}
                size="sm"
                onClick={() => setSlowMo((s) => !s)}
              >
                <GdnIcon icon={Sparkles} size="xs" />
                <span>
                  {slowMo ? (isZh ? "0.3x 慢放" : "0.3x Slow") : isZh ? "1x 实时" : "1x Live"}
                </span>
              </GdnButton>
              <GdnButton variant="yellow" size="sm" onClick={triggerRace}>
                <GdnIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重播轨道" : "Replay"}</span>
              </GdnButton>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            {motionTracks.map((track) => (
              <div
                key={`${track.token}-${raceRun}`}
                style={{
                  backgroundColor: "var(--gdn-bg-subtle)",
                  borderColor: "var(--gdn-border)",
                }}
                className="min-w-0 space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="truncate font-bold text-[var(--gdn-ink)]">{track.name}</span>
                  <span
                    style={{ fontFamily: "var(--gdn-font-mono)", color: "var(--gdn-ink-muted)" }}
                    className="shrink-0 text-[10px]"
                  >
                    {track.token}
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--gdn-bg-card)",
                    borderColor: "var(--gdn-border)",
                  }}
                  className="h-2.5 w-full overflow-hidden border"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "14%",
                      backgroundColor: track.color,
                      transitionProperty: "width",
                      transitionDuration: `${slowMo ? track.ms * 3.5 : track.ms}ms`,
                      transitionTimingFunction: "var(--gdn-ease-editorial)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
