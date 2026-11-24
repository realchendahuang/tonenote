import {
  AlertTriangle,
  Check,
  Play,
  Radio,
  RotateCcw,
  ShieldAlert,
  Sliders,
  Tv,
  Type,
} from "lucide-react";
import * as React from "react";

export type GelChannelId = "news" | "sport" | "world" | "science" | "culture";

export interface GelChannelMeta {
  id: GelChannelId;
  label: { zh: string; en: string };
  barVar: string;
  inkVar: string;
  softVar: string;
  badgeBgVar: string;
  badgeInkVar: string;
}

export const GEL_CHANNELS: Record<GelChannelId, GelChannelMeta> = {
  news: {
    id: "news",
    label: { zh: "新闻", en: "News" },
    barVar: "var(--gel-crimson)",
    inkVar: "var(--gel-crimson-ink)",
    softVar: "var(--gel-crimson-soft)",
    badgeBgVar: "var(--gel-crimson)",
    badgeInkVar: "var(--gel-ink-on-crimson)",
  },
  sport: {
    id: "sport",
    label: { zh: "体育", en: "Sport" },
    barVar: "var(--gel-sport)",
    inkVar: "var(--gel-sport-text)",
    softVar: "var(--gel-sport-soft)",
    badgeBgVar: "var(--gel-sport)",
    badgeInkVar: "var(--gel-sport-ink)",
  },
  world: {
    id: "world",
    label: { zh: "国际", en: "World" },
    barVar: "var(--gel-world)",
    inkVar: "var(--gel-world-ink)",
    softVar: "var(--gel-world-soft)",
    badgeBgVar: "var(--gel-world-soft)",
    badgeInkVar: "var(--gel-world-ink)",
  },
  science: {
    id: "science",
    label: { zh: "科学", en: "Science" },
    barVar: "var(--gel-science)",
    inkVar: "var(--gel-science-ink)",
    softVar: "var(--gel-science-soft)",
    badgeBgVar: "var(--gel-science-soft)",
    badgeInkVar: "var(--gel-science-ink)",
  },
  culture: {
    id: "culture",
    label: { zh: "文化", en: "Culture" },
    barVar: "var(--gel-culture)",
    inkVar: "var(--gel-culture-ink)",
    softVar: "var(--gel-culture-soft)",
    badgeBgVar: "var(--gel-culture-soft)",
    badgeInkVar: "var(--gel-culture-ink)",
  },
};

/**
 * Clean-room Meridian Public Broadcasting 3-block frequency monogram (zero BBC trademarks).
 */
export function MeridianMark({ inverted = false }: { inverted?: boolean }) {
  const blockBg = inverted ? "var(--gel-ink-on-masthead)" : "var(--gel-ink)";
  const blockInk = inverted ? "var(--gel-bg-masthead)" : "var(--gel-bg)";
  return (
    <span className="inline-flex shrink-0 items-center gap-1" aria-hidden="true">
      {["M", "P", "B"].map((letter) => (
        <span
          key={letter}
          style={{
            backgroundColor: blockBg,
            color: blockInk,
            fontFamily: "var(--gel-font-sans)",
          }}
          className="inline-flex h-6 w-6 items-center justify-center text-xs font-black tracking-tight"
        >
          {letter}
        </span>
      ))}
    </span>
  );
}

export function GelSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`gel-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function GelSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--gel-radius-none)" }}
      className={`gel-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export function GelLiveBadge({ label, timecode }: { label: string; timecode?: string }) {
  return (
    <span className="inline-flex items-center gap-2">
      <span
        style={{
          backgroundColor: "var(--gel-crimson)",
          color: "var(--gel-ink-on-crimson)",
          borderRadius: "var(--gel-radius-xs)",
          fontFamily: "var(--gel-font-sans)",
        }}
        className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-extrabold tracking-[0.06em] uppercase"
      >
        <span
          style={{ backgroundColor: "var(--gel-ink-on-crimson)" }}
          className="gel-live-dot h-1.5 w-1.5 rounded-full"
          aria-hidden="true"
        />
        <span>{label}</span>
      </span>
      {timecode ? (
        <span
          style={{
            color: "var(--gel-ink-muted)",
            fontFamily: "var(--gel-font-mono)",
          }}
          className="gel-tabular text-xs font-medium"
        >
          {timecode}
        </span>
      ) : null}
    </span>
  );
}

export function GelServiceTag({
  channel,
  locale = "zh",
}: {
  channel: GelChannelId;
  locale?: "zh" | "en";
}) {
  const meta = GEL_CHANNELS[channel];
  return (
    <span
      style={{
        backgroundColor: meta.badgeBgVar,
        color: meta.badgeInkVar,
        borderRadius: "var(--gel-radius-xs)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="inline-flex items-center px-2 py-0.5 text-[11px] font-bold tracking-[0.04em] uppercase"
    >
      {meta.label[locale]}
    </span>
  );
}

export type GelButtonVariant = "crimson" | "solid" | "outline" | "sport" | "ghost";
export type GelButtonSize = "sm" | "md" | "lg";

export function GelButton({
  variant = "crimson",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: GelButtonVariant;
  size?: GelButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<GelButtonSize, string> = {
    sm: "h-8 px-3 text-xs gap-1.5",
    md: "h-10 px-4 text-sm gap-2",
    lg: "h-11 px-5 text-sm gap-2",
  };

  const styleMap: Record<GelButtonVariant, React.CSSProperties> = {
    crimson: {
      backgroundColor: "var(--gel-crimson)",
      color: "var(--gel-ink-on-crimson)",
      borderColor: "var(--gel-crimson)",
    },
    solid: {
      backgroundColor: "var(--gel-ink)",
      color: "var(--gel-bg)",
      borderColor: "var(--gel-ink)",
    },
    outline: {
      backgroundColor: "var(--gel-bg-surface)",
      color: "var(--gel-ink)",
      borderColor: "var(--gel-border-strong)",
    },
    sport: {
      backgroundColor: "var(--gel-sport)",
      color: "var(--gel-sport-ink)",
      borderColor: "var(--gel-sport)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--gel-ink)",
      borderColor: "transparent",
    },
  };

  return (
    <button
      type={rest.type ?? "button"}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...styleMap[variant],
        borderRadius: "var(--gel-radius-xs)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className={`gel-ctrl gel-focus inline-flex items-center justify-center border font-bold tracking-[0.01em] whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:opacity-90 active:opacity-80"} ${className}`}
      {...rest}
    >
      {loading ? <GelSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function GelCard({
  accent,
  className = "",
  children,
}: {
  accent?: GelChannelId;
  className?: string;
  children: React.ReactNode;
}) {
  const accentColor = accent ? GEL_CHANNELS[accent].barVar : undefined;
  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-surface)",
        borderColor: "var(--gel-border)",
        borderTopColor: accentColor ?? "var(--gel-border)",
        borderTopWidth: accentColor ? "var(--gel-rule-service)" : "var(--gel-rule-hairline)",
        borderRadius: "var(--gel-radius-none)",
        boxShadow: "var(--gel-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function GelTextField({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  type = "text",
  disabled = false,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  disabled?: boolean;
}) {
  const errorId = `${id}-err`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} style={{ color: "var(--gel-ink)" }} className="block text-sm font-bold">
        {label}
      </label>
      {hint ? (
        <p style={{ color: "var(--gel-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
      <input
        id={id}
        type={type}
        value={value}
        disabled={disabled}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        style={{
          backgroundColor: disabled ? "var(--gel-bg-subtle)" : "var(--gel-bg-surface)",
          color: "var(--gel-ink)",
          borderColor: error ? "var(--gel-error)" : "var(--gel-border-strong)",
          borderRadius: "var(--gel-radius-xs)",
          fontFamily: "var(--gel-font-sans)",
        }}
        className={`gel-ctrl gel-focus w-full border px-3 py-2 text-sm placeholder:text-[var(--gel-ink-muted)] ${
          error ? "gel-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-65" : ""}`}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          style={{ color: "var(--gel-error-ink)" }}
          className="flex items-center gap-1.5 text-xs font-bold"
        >
          <AlertTriangle size={13} strokeWidth={2.2} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : null}
    </div>
  );
}

export function GelSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-2">
      <div className="min-w-0">
        <div style={{ color: "var(--gel-ink)" }} className="text-sm font-bold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--gel-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {description}
          </div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--gel-crimson)" : "var(--gel-bg-subtle)",
          borderColor: checked ? "var(--gel-crimson)" : "var(--gel-border-strong)",
          borderRadius: "var(--gel-radius-sm)",
        }}
        className={`gel-ctrl gel-focus relative inline-flex h-6 w-11 shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-55" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--gel-ink-on-crimson)" : "var(--gel-ink)",
            borderRadius: "var(--gel-radius-xs)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
          }}
          className="gel-ctrl flex h-4 w-4 items-center justify-center"
        >
          {checked ? (
            <Check size={10} strokeWidth={3} style={{ color: "var(--gel-crimson)" }} />
          ) : null}
        </span>
      </button>
    </div>
  );
}

export function GelErrorSummary({ title, items }: { title: string; items: string[] }) {
  if (items.length === 0) return null;
  return (
    <div
      role="alert"
      style={{
        backgroundColor: "var(--gel-error-soft)",
        borderColor: "var(--gel-error)",
        borderRadius: "var(--gel-radius-none)",
      }}
      className="border-l-4 border p-4"
    >
      <div
        style={{ color: "var(--gel-error-ink)" }}
        className="flex items-center gap-2 text-sm font-extrabold"
      >
        <ShieldAlert size={16} strokeWidth={2.2} className="shrink-0" />
        <span>{title}</span>
      </div>
      <ul className="mt-2 list-disc space-y-1 pl-5 text-xs font-semibold text-[var(--gel-ink)]">
        {items.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
    </div>
  );
}

export default function GelPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [selectedChannel, setSelectedChannel] = React.useState<GelChannelId>("news");
  const [simLoading, setSimLoading] = React.useState(false);
  const [captionsEnabled, setCaptionsEnabled] = React.useState(true);
  const [sampleField, setSampleField] = React.useState("desk-04");
  const [forceError, setForceError] = React.useState(true);
  const [motionStep, setMotionStep] = React.useState(false);
  const [motionKey, setMotionKey] = React.useState(0);

  const triggerSync = () => {
    setSimLoading(true);
    window.setTimeout(() => setSimLoading(false), 900);
  };

  const replayMotion = () => {
    setMotionStep(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionStep(true), 40);
  };

  const typeScale = [
    {
      name: "Canon",
      token: "--gel-size-canon",
      size: "36px",
      sample: isZh ? "公共广播突发头条标尺" : "Breaking Headline Scale",
      serif: true,
    },
    {
      name: "Trafalgar",
      token: "--gel-size-trafalgar",
      size: "28px",
      sample: isZh ? "频道主版与直播专题标题" : "Section Front & Live Title",
      serif: true,
    },
    {
      name: "Great Primer",
      token: "--gel-size-great-primer",
      size: "20px",
      sample: isZh ? "多栏头版卡片与编排抽屉标题" : "Primary Newsfront Promo Card",
      serif: true,
    },
    {
      name: "Pica",
      token: "--gel-size-pica",
      size: "16px",
      sample: isZh ? "新闻导语、按钮标签与常规正文" : "Standfirst deck and primary UI copy",
      serif: false,
    },
    {
      name: "Long Primer",
      token: "--gel-size-long-primer",
      size: "15px",
      sample: isZh ? "记者电传实时快讯正文排版段落" : "Correspondent live wire body paragraph",
      serif: false,
    },
    {
      name: "Brevier",
      token: "--gel-size-brevier",
      size: "13px",
      sample: isZh
        ? "14:32 GMT · 子午国际记者站 · 3 分钟阅读"
        : "14:32 GMT · Meridian World Desk · 3 min read",
      serif: false,
    },
  ];

  const activeMeta = GEL_CHANNELS[selectedChannel];

  return (
    <div
      style={{
        backgroundColor: "var(--gel-bg-canvas)",
        color: "var(--gel-ink)",
        fontFamily: "var(--gel-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      {/* Dual-Band Broadcast Masthead */}
      <header style={{ backgroundColor: "var(--gel-bg-masthead)" }} className="px-4 py-2.5 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <MeridianMark inverted />
            <span
              style={{ color: "var(--gel-ink-on-masthead)" }}
              className="text-sm font-extrabold tracking-tight"
            >
              {isZh ? "子午公共广播 · GEL 原语实验室" : "Meridian Public Broadcasting · GEL Lab"}
            </span>
          </div>
          <span
            style={{
              color: "var(--gel-ink-on-masthead-muted)",
              fontFamily: "var(--gel-font-mono)",
            }}
            className="text-xs font-semibold"
          >
            TN-BRAND-063 · 0PX GRID · WCAG AA+
          </span>
        </div>
      </header>
      <div style={{ backgroundColor: "var(--gel-crimson)" }} className="px-4 py-3 sm:px-6">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <Tv size={18} strokeWidth={2.2} style={{ color: "var(--gel-ink-on-crimson)" }} />
            <h1
              style={{ color: "var(--gel-ink-on-crimson)" }}
              className="text-lg font-extrabold tracking-tight sm:text-xl"
            >
              {isZh ? "GEL 公共广播设计原语与排印标尺" : "GEL Broadcast Primitives & Type Scale"}
            </h1>
          </div>
          <GelLiveBadge label={isZh ? "实时检验" : "LIVE SPEC"} timecode="14:30 GMT" />
        </div>
      </div>

      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        {/* 1. Named GEL Typographic Scale */}
        <GelCard accent="news" className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--gel-border)] pb-3">
            <h2 className="inline-flex items-center gap-2 text-base font-extrabold">
              <Type size={16} strokeWidth={2} style={{ color: "var(--gel-crimson-ink)" }} />
              <span>
                {isZh
                  ? "1. GEL 命名跨屏排印标尺（Canon → Brevier）"
                  : "1. Named GEL Broadcast Type Scale"}
              </span>
            </h2>
            <span
              style={{
                color: "var(--gel-ink-muted)",
                fontFamily: "var(--gel-font-mono)",
              }}
              className="text-xs"
            >
              Source Serif 4 + Public Sans + Noto Sans SC
            </span>
          </div>
          <div className="divide-y divide-[var(--gel-border)]">
            {typeScale.map((row) => (
              <div
                key={row.name}
                className="grid grid-cols-1 gap-2 py-3 sm:grid-cols-12 sm:items-baseline"
              >
                <div className="sm:col-span-3">
                  <span className="text-sm font-extrabold text-[var(--gel-ink)]">{row.name}</span>
                  <span
                    style={{ fontFamily: "var(--gel-font-mono)" }}
                    className="gel-tabular ml-2 text-xs text-[var(--gel-ink-muted)]"
                  >
                    {row.size}
                  </span>
                </div>
                <div
                  style={{
                    fontSize: `var(${row.token})`,
                    fontFamily: row.serif ? "var(--gel-font-serif)" : "var(--gel-font-sans)",
                  }}
                  className="min-w-0 leading-tight font-bold text-[var(--gel-ink)] sm:col-span-9"
                >
                  {row.sample}
                </div>
              </div>
            ))}
          </div>
        </GelCard>

        {/* 2. Channel Service Accents & Polarity Proof */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <GelCard accent={selectedChannel} className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-base font-extrabold">
                <Radio size={16} strokeWidth={2} style={{ color: activeMeta.inkVar }} />
                <span>
                  {isZh ? "2. 五频道服务色带与对比度校验" : "2. Five Service Accents & Polarity"}
                </span>
              </h2>
              <GelServiceTag channel={selectedChannel} locale={locale} />
            </div>

            <div className="flex flex-wrap gap-2">
              {(Object.keys(GEL_CHANNELS) as GelChannelId[]).map((ch) => {
                const isSelected = ch === selectedChannel;
                const meta = GEL_CHANNELS[ch];
                return (
                  <button
                    key={ch}
                    type="button"
                    onClick={() => setSelectedChannel(ch)}
                    style={{
                      backgroundColor: isSelected ? meta.softVar : "var(--gel-bg-surface)",
                      borderColor: isSelected ? meta.barVar : "var(--gel-border)",
                      color: isSelected ? meta.inkVar : "var(--gel-ink)",
                      borderBottomWidth: isSelected ? "4px" : "1px",
                    }}
                    className="gel-ctrl gel-focus cursor-pointer border px-3 py-1.5 text-xs font-extrabold uppercase"
                  >
                    {meta.label[locale]}
                  </button>
                );
              })}
            </div>

            <div
              style={{
                backgroundColor: activeMeta.softVar,
                borderColor: activeMeta.barVar,
              }}
              className="border-l-4 p-3.5"
            >
              <div
                style={{ color: activeMeta.inkVar }}
                className="text-xs font-extrabold uppercase"
              >
                {isZh
                  ? `${activeMeta.label.zh}频道 · 4px 顶条与 AA+ 墨色配对`
                  : `${activeMeta.label.en} Service · 4px Rule & AA+ Ink Pair`}
              </div>
              <p className="mt-1 text-sm text-[var(--gel-ink-secondary)]">
                {isZh
                  ? "体育亮黄 (--gel-sport) 严格配 #141414 深墨 (12.73:1 AAA)；新闻深红在暗色正文自动切换至 --gel-crimson-ink (6.52:1)。"
                  : "Sport Yellow (--gel-sport) strictly locks to #141414 ink (12.73:1 AAA); inline News Crimson steps to --gel-crimson-ink (6.52:1) in Studio Dark."}
              </p>
            </div>

            {/* Button Variants & States */}
            <div className="space-y-2 border-t border-[var(--gel-border)] pt-3">
              <div className="text-xs font-bold text-[var(--gel-ink-muted)] uppercase">
                {isZh ? "播控按钮家族与异步态" : "Broadcast Buttons & Async States"}
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <GelButton variant="crimson" size="sm" loading={simLoading} onClick={triggerSync}>
                  {simLoading
                    ? isZh
                      ? "同步电传中…"
                      : "Syncing Wire..."
                    : isZh
                      ? "发布突发快讯"
                      : "Publish Alert"}
                </GelButton>
                <GelButton variant="solid" size="sm">
                  {isZh ? "播控主按钮" : "Studio Solid"}
                </GelButton>
                <GelButton variant="sport" size="sm">
                  {isZh ? "体育直播 (AAA)" : "Sport Live (AAA)"}
                </GelButton>
                <GelButton variant="outline" size="sm">
                  {isZh ? "次要描边" : "Outline"}
                </GelButton>
                <GelButton variant="outline" size="sm" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </GelButton>
              </div>
            </div>
          </GelCard>

          {/* 3. Accessible Form Validation, Skeletons & Motion */}
          <GelCard accent="science" className="space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-2 text-base font-extrabold">
                <Sliders size={16} strokeWidth={2} style={{ color: "var(--gel-science-ink)" }} />
                <span>
                  {isZh
                    ? "3. 无障碍表单边界、骨架屏与播控动效"
                    : "3. Form Boundaries, Skeletons & Motion"}
                </span>
              </h2>
              <GelButton variant="outline" size="sm" onClick={() => setForceError((v) => !v)}>
                {forceError
                  ? isZh
                    ? "切换有效态"
                    : "Show Valid"
                  : isZh
                    ? "模拟错误态"
                    : "Trigger Error"}
              </GelButton>
            </div>

            <GelTextField
              id="gel-lab-desk"
              label={isZh ? "播控席位编号" : "Broadcast Desk Code"}
              hint={isZh ? "格式：DESK-001 至 DESK-999" : "Format: DESK-001 through DESK-999"}
              value={sampleField}
              onChange={setSampleField}
              error={
                forceError
                  ? isZh
                    ? "编号必须以大写 DESK- 开头并包含三位数字。"
                    : "Desk code must start with uppercase DESK- followed by 3 digits."
                  : undefined
              }
            />

            <GelSwitch
              checked={captionsEnabled}
              onChange={setCaptionsEnabled}
              label={isZh ? "默认开启直播隐藏字幕 (CC)" : "Enable Live Closed Captions (CC)"}
              description={
                isZh
                  ? "所有音视频插播自动叠加高对比实时字幕轨。"
                  : "Overlay high-contrast live subtitles on all studio streams."
              }
            />

            {/* Loading Skeleton Preview */}
            <div className="space-y-2 border-t border-[var(--gel-border)] pt-3">
              <div className="flex items-center justify-between text-xs font-bold text-[var(--gel-ink-muted)]">
                <span>
                  {isZh ? "头版卡片骨架占位 (0px 直角)" : "Newsfront Promo Skeleton (0px)"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--gel-crimson-ink)]">
                  <GelSpinner size={11} />
                  <span>{isZh ? "等待电传" : "Hydrating"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <GelSkeleton className="col-span-5 h-3.5" />
                <GelSkeleton className="col-span-7 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <GelSkeleton className="col-span-8 h-3" />
                <GelSkeleton className="col-span-4 h-3" />
              </div>
            </div>

            {/* Motion Cadence Track */}
            <div className="space-y-2 border-t border-[var(--gel-border)] pt-3">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-bold text-[var(--gel-ink-muted)] uppercase">
                  {isZh ? "无弹跳播控切画曲线" : "Zero-Bounce Broadcast Cadence"}
                </span>
                <GelButton variant="ghost" size="sm" onClick={replayMotion}>
                  {motionStep ? <RotateCcw size={13} /> : <Play size={13} />}
                  <span>{isZh ? "重放" : "Replay"}</span>
                </GelButton>
              </div>
              {[
                { label: isZh ? "标签切换 · 120ms" : "Tab cut · 120ms", ms: 120 },
                { label: isZh ? "焦点与开关 · 200ms" : "Focus & switch · 200ms", ms: 200 },
                { label: isZh ? "电传快讯进场 · 240ms" : "Wire dispatch · 240ms", ms: 240 },
              ].map((t) => (
                <div key={`${t.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex justify-between text-xs text-[var(--gel-ink-secondary)]">
                    <span>{t.label}</span>
                    <span style={{ fontFamily: "var(--gel-font-mono)" }} className="gel-tabular">
                      {t.ms}ms
                    </span>
                  </div>
                  <div
                    style={{ backgroundColor: "var(--gel-bg-subtle)" }}
                    className="h-2 w-full overflow-hidden"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--gel-crimson)",
                        width: motionStep ? "100%" : "14%",
                        transition: `width ${t.ms * 2}ms cubic-bezier(0.2, 0.8, 0.2, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </GelCard>
        </div>
      </div>
    </div>
  );
}
