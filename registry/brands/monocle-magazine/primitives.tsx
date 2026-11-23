import {
  AlertCircle,
  BookOpen,
  Bookmark,
  Check,
  CheckCircle2,
  Clock,
  Compass,
  FastForward,
  FileText,
  Globe,
  Headphones,
  Info,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Rewind,
  Search,
  SlidersHorizontal,
  Volume2,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Meridian Dispatch print-magazine masthead & issue colophon (zero Monocle trademarks).
 */
export function MeridianMasthead({
  compact = false,
  issueLabel,
  bureauSummary,
  className = "",
}: {
  compact?: boolean;
  issueLabel?: string;
  bureauSummary?: string;
  className?: string;
}) {
  if (compact) {
    return (
      <div
        style={{
          backgroundColor: "var(--mnc-ink)",
          color: "var(--mnc-bg)",
          fontFamily: "var(--mnc-font-serif)",
          borderRadius: "var(--mnc-radius-plate)",
        }}
        className={`inline-flex h-8 w-8 shrink-0 items-center justify-center text-[17px] leading-none font-bold select-none ${className}`}
        aria-label="Meridian Dispatch"
      >
        M
      </div>
    );
  }

  return (
    <div className={`w-full ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-2 pb-2 text-[11px]">
        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--mnc-primary)",
              color: "var(--mnc-ink-on-primary)",
              fontFamily: "var(--mnc-font-mono)",
              borderRadius: "var(--mnc-radius-plate)",
            }}
            className="mnc-tabular px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.1em] uppercase"
          >
            {issueLabel ?? "ISSUE 188 · VOL. XIX"}
          </span>
          <span style={{ color: "var(--mnc-ink-muted)" }} className="font-medium">
            {bureauSummary ?? "ZURICH · TOKYO · LISBON · SINGAPORE"}
          </span>
        </div>
        <div
          style={{ color: "var(--mnc-crimson-ink)", fontFamily: "var(--mnc-font-mono)" }}
          className="mnc-tabular flex items-center gap-1.5 text-[10.5px] font-semibold tracking-[0.08em] uppercase"
        >
          <span
            style={{ backgroundColor: "var(--mnc-crimson)" }}
            className="mnc-onair-dot inline-block h-1.5 w-1.5 rounded-full"
            aria-hidden="true"
          />
          <span>MERIDIAN RADIO 24 · ON AIR</span>
        </div>
      </div>

      <div className="mnc-folio-rule py-3">
        <div className="flex flex-wrap items-baseline justify-between gap-2">
          <div
            style={{
              fontFamily: "var(--mnc-font-serif)",
              color: "var(--mnc-ink)",
            }}
            className="text-[24px] leading-[1.06] font-bold tracking-[-0.015em] sm:text-[32px]"
          >
            MERIDIAN DISPATCH
          </div>
          <div
            style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-sans)" }}
            className="text-[11px] font-semibold tracking-[0.12em] uppercase"
          >
            GLOBAL AFFAIRS · BUSINESS · CULTURE · DESIGN
          </div>
        </div>
      </div>
      <div style={{ borderTopColor: "var(--mnc-border)" }} className="border-t" />
    </div>
  );
}

/**
 * Heavy 2px archival folio rule with optional right-aligned print colophon stamp.
 */
export function MncFolioRule({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div className={`w-full ${className}`}>
      <div className="mnc-folio-rule w-full" aria-hidden="true" />
      {label ? (
        <div
          style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
          className="mnc-tabular pt-1.5 text-right text-[10.5px] font-medium tracking-[0.08em] uppercase"
        >
          {label}
        </div>
      ) : null}
    </div>
  );
}

export type MncBadgeTone = "ochre" | "crimson" | "forest" | "navy" | "neutral";

/**
 * Crisp international bureau dateline stamp (e.g. ZURICH, TOKYO, LISBON, SINGAPORE).
 */
export function MncBureauStamp({
  bureau,
  beat,
  timestamp,
  tone = "navy",
  className = "",
}: {
  bureau: string;
  beat?: string;
  timestamp?: string;
  tone?: MncBadgeTone;
  className?: string;
}) {
  const dotColor: Record<MncBadgeTone, string> = {
    ochre: "var(--mnc-primary)",
    crimson: "var(--mnc-crimson)",
    forest: "var(--mnc-forest)",
    navy: "var(--mnc-navy)",
    neutral: "var(--mnc-ink-muted)",
  };
  const labelColor: Record<MncBadgeTone, string> = {
    ochre: "var(--mnc-primary-ink)",
    crimson: "var(--mnc-crimson-ink)",
    forest: "var(--mnc-forest-ink)",
    navy: "var(--mnc-navy-ink)",
    neutral: "var(--mnc-ink-muted)",
  };

  return (
    <div className={`flex flex-wrap items-center gap-1.5 text-[10.5px] leading-none ${className}`}>
      <span
        style={{ backgroundColor: dotColor[tone] }}
        className="inline-block h-1.5 w-1.5 shrink-0"
        aria-hidden="true"
      />
      <span
        style={{ color: labelColor[tone], fontFamily: "var(--mnc-font-sans)" }}
        className="font-bold tracking-[0.11em] uppercase"
      >
        {bureau}
      </span>
      {beat ? (
        <>
          <span style={{ color: "var(--mnc-border-strong)" }} aria-hidden="true">
            /
          </span>
          <span
            style={{ color: "var(--mnc-ink-secondary)" }}
            className="font-semibold tracking-[0.06em] uppercase"
          >
            {beat}
          </span>
        </>
      ) : null}
      {timestamp ? (
        <span
          style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
          className="mnc-tabular ml-auto text-[10.5px]"
        >
          {timestamp}
        </span>
      ) : null}
    </div>
  );
}

export function MncIcon({
  icon: Icon,
  size = "md",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: "xs" | "sm" | "md" | "lg";
  className?: string;
}) {
  const px = size === "xs" ? 12 : size === "sm" ? 14 : size === "lg" ? 20 : 16;
  const stroke = size === "xs" ? 1.75 : size === "sm" ? 1.6 : size === "lg" ? 1.5 : 1.55;
  return (
    <Icon size={px} strokeWidth={stroke} className={`shrink-0 ${className}`} aria-hidden="true" />
  );
}

export function MncSpinner({ size = 14 }: { size?: number }) {
  return (
    <span
      style={{
        width: size,
        height: size,
        borderColor: "currentColor",
        borderRightColor: "transparent",
      }}
      className="mnc-spinner inline-block shrink-0 rounded-full border-[1.75px]"
      aria-hidden="true"
    />
  );
}

export type MncButtonVariant = "default" | "primary" | "ink" | "crimson" | "danger" | "ghost";

export function MncButton({
  variant = "default",
  size = "md",
  loading = false,
  disabled = false,
  leftIcon,
  className = "",
  children,
  onClick,
  type = "button",
  ariaLabel,
}: {
  variant?: MncButtonVariant;
  size?: "sm" | "md" | "lg";
  loading?: boolean;
  disabled?: boolean;
  leftIcon?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  ariaLabel?: string;
}) {
  const [hovered, setHovered] = React.useState(false);
  const isDisabled = disabled || loading;

  const heightVar =
    size === "sm"
      ? "var(--mnc-control-h-sm)"
      : size === "lg"
        ? "var(--mnc-control-h-lg)"
        : "var(--mnc-control-h)";

  const padClass =
    size === "sm"
      ? "px-2.5 text-[12px]"
      : size === "lg"
        ? "px-5 text-[14px]"
        : "px-3.5 text-[13px]";

  const palette: React.CSSProperties = (() => {
    if (variant === "primary") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mnc-primary-hover)" : "var(--mnc-primary)",
        color: "var(--mnc-ink-on-primary)",
        borderColor: hovered && !isDisabled ? "var(--mnc-primary-hover)" : "var(--mnc-primary)",
      };
    }
    if (variant === "ink") {
      return {
        backgroundColor:
          hovered && !isDisabled ? "var(--mnc-ink-btn-hover)" : "var(--mnc-ink-btn-bg)",
        color: "var(--mnc-ink-btn-fg)",
        borderColor: hovered && !isDisabled ? "var(--mnc-ink-btn-hover)" : "var(--mnc-ink-btn-bg)",
      };
    }
    if (variant === "crimson") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mnc-crimson-hover)" : "var(--mnc-crimson)",
        color: "var(--mnc-ink-on-crimson)",
        borderColor: hovered && !isDisabled ? "var(--mnc-crimson-hover)" : "var(--mnc-crimson)",
      };
    }
    if (variant === "danger") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mnc-danger-hover)" : "var(--mnc-danger)",
        color: "var(--mnc-ink-on-danger)",
        borderColor: hovered && !isDisabled ? "var(--mnc-danger-hover)" : "var(--mnc-danger)",
      };
    }
    if (variant === "ghost") {
      return {
        backgroundColor: hovered && !isDisabled ? "var(--mnc-surface-hover)" : "transparent",
        color: "var(--mnc-ink)",
        borderColor: "transparent",
      };
    }
    return {
      backgroundColor: hovered && !isDisabled ? "var(--mnc-surface-hover)" : "var(--mnc-surface)",
      color: "var(--mnc-ink)",
      borderColor: hovered && !isDisabled ? "var(--mnc-border-strong)" : "var(--mnc-border)",
    };
  })();

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      aria-label={ariaLabel}
      onClick={onClick}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        height: heightVar,
        borderRadius: "var(--mnc-radius-xs)",
        fontFamily: "var(--mnc-font-sans)",
        ...palette,
      }}
      className={`mnc-ctrl mnc-focus inline-flex shrink-0 items-center justify-center gap-1.5 border font-semibold whitespace-nowrap select-none ${padClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer active:translate-y-[0.5px]"
      } ${className}`}
    >
      {loading ? <MncSpinner size={size === "sm" ? 12 : 14} /> : leftIcon}
      <span>{children}</span>
    </button>
  );
}

export function MncBadge({
  tone = "neutral",
  solid = false,
  dot = false,
  children,
  className = "",
}: {
  tone?: MncBadgeTone;
  solid?: boolean;
  dot?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const styleMap: Record<MncBadgeTone, React.CSSProperties> = {
    ochre: solid
      ? { backgroundColor: "var(--mnc-primary)", color: "var(--mnc-ink-on-primary)" }
      : { backgroundColor: "var(--mnc-primary-soft)", color: "var(--mnc-primary-ink)" },
    crimson: solid
      ? { backgroundColor: "var(--mnc-crimson)", color: "var(--mnc-ink-on-crimson)" }
      : { backgroundColor: "var(--mnc-crimson-soft)", color: "var(--mnc-crimson-ink)" },
    forest: solid
      ? { backgroundColor: "var(--mnc-forest)", color: "var(--mnc-ink-on-forest)" }
      : { backgroundColor: "var(--mnc-forest-soft)", color: "var(--mnc-forest-ink)" },
    navy: solid
      ? { backgroundColor: "var(--mnc-navy)", color: "var(--mnc-ink-on-navy)" }
      : { backgroundColor: "var(--mnc-navy-soft)", color: "var(--mnc-navy-ink)" },
    neutral: {
      backgroundColor: "var(--mnc-surface-elevated)",
      color: "var(--mnc-ink-secondary)",
    },
  };

  return (
    <span
      style={{
        borderRadius: "var(--mnc-radius-xs)",
        fontFamily: "var(--mnc-font-sans)",
        ...styleMap[tone],
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[10.5px] leading-tight font-bold tracking-[0.07em] uppercase ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: "currentColor", borderRadius: "var(--mnc-radius-pill)" }}
          className={`inline-block h-1.5 w-1.5 shrink-0 ${tone === "crimson" ? "mnc-onair-dot" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function MncSectionHeader({
  kicker,
  title,
  subtitle,
  onAirLabel,
  action,
  withFolioRule = true,
  className = "",
}: {
  kicker: string;
  title: string;
  subtitle?: string;
  onAirLabel?: string;
  action?: React.ReactNode;
  withFolioRule?: boolean;
  className?: string;
}) {
  return (
    <div className={`space-y-2 ${className}`}>
      {withFolioRule ? <MncFolioRule /> : null}
      <div className="flex flex-wrap items-end justify-between gap-3 pt-1">
        <div className="min-w-0 space-y-1">
          <div className="flex flex-wrap items-center gap-2">
            <span
              style={{ color: "var(--mnc-primary-ink)" }}
              className="text-[11px] font-bold tracking-[0.1em] uppercase"
            >
              {kicker}
            </span>
            {onAirLabel ? (
              <MncBadge tone="crimson" dot>
                {onAirLabel}
              </MncBadge>
            ) : null}
          </div>
          <h2 className="mnc-headline text-[21px] font-bold sm:text-[24px]">{title}</h2>
          {subtitle ? (
            <p
              style={{ color: "var(--mnc-ink-secondary)" }}
              className="max-w-prose text-[13.5px] leading-[1.6]"
            >
              {subtitle}
            </p>
          ) : null}
        </div>
        {action ? <div className="shrink-0">{action}</div> : null}
      </div>
    </div>
  );
}

export function MncBureauTabs<T extends string>({
  tabs,
  value,
  onChange,
  ariaLabel,
  className = "",
}: {
  tabs: Array<{ id: T; label: string; count?: number }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel: string;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      style={{ borderBottomColor: "var(--mnc-border)" }}
      className={`flex flex-wrap items-center gap-1 border-b ${className}`}
    >
      {tabs.map((tab) => {
        const active = tab.id === value;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(tab.id)}
            style={{
              color: active ? "var(--mnc-ink)" : "var(--mnc-ink-secondary)",
              borderBottomColor: active ? "var(--mnc-primary)" : "transparent",
              fontFamily: "var(--mnc-font-sans)",
            }}
            className="mnc-ctrl mnc-focus -mb-px inline-flex cursor-pointer items-center gap-1.5 border-b-2 px-3 py-2 text-[12.5px] font-semibold tracking-[0.04em] uppercase"
          >
            <span>{tab.label}</span>
            {tab.count !== undefined ? (
              <span
                style={{
                  color: active ? "var(--mnc-primary-ink)" : "var(--mnc-ink-muted)",
                  fontFamily: "var(--mnc-font-mono)",
                }}
                className="mnc-tabular text-[11px]"
              >
                {tab.count}
              </span>
            ) : null}
          </button>
        );
      })}
    </div>
  );
}

export interface MncRadioChapter {
  id: string;
  startSec: number;
  bureau: string;
  title: { zh: string; en: string };
}

export interface MncRadioShow {
  id: string;
  streamCode: string;
  studioCity: string;
  title: { zh: string; en: string };
  host: { zh: string; en: string };
  summary: { zh: string; en: string };
  durationSec: number;
  initialSec: number;
  chapters: MncRadioChapter[];
}

export const MERIDIAN_RADIO_SHOWS: MncRadioShow[] = [
  {
    id: "global-brief",
    streamCode: "MR24 · CH 01",
    studioCity: "ZURICH",
    title: { zh: "全球子午线早报", en: "The Global Brief" },
    host: { zh: "主播：安娜·林德奎斯特", en: "Hosted by Anna Lindqvist" },
    summary: {
      zh: "连线苏黎世、东京与里斯本驻外记者，速览跨阿尔卑斯夜间轨交、亚洲港务贸易与海洋能源峰会。",
      en: "Live bureau check-ins from Zurich, Tokyo, and Lisbon covering Alpine sleeper rail, Pacific shipping, and Atlantic energy.",
    },
    durationSec: 1720,
    initialSec: 445,
    chapters: [
      {
        id: "gb-1",
        startSec: 0,
        bureau: "ZURICH",
        title: { zh: "跨国夜间列车与货运提速协定", en: "Cross-border night rail & freight pact" },
      },
      {
        id: "gb-2",
        startSec: 410,
        bureau: "TOKYO",
        title: {
          zh: "神户港低碳冷链码头实地连线",
          en: "Kobe low-carbon cold-chain terminal report",
        },
      },
      {
        id: "gb-3",
        startSec: 920,
        bureau: "LISBON",
        title: {
          zh: "大西洋海上风电并网与港口更新",
          en: "Atlantic offshore wind grid & dock renewal",
        },
      },
      {
        id: "gb-4",
        startSec: 1340,
        bureau: "SINGAPORE",
        title: { zh: "东南亚区域航运保险市场前瞻", en: "ASEAN maritime underwriting outlook" },
      },
    ],
  },
  {
    id: "urbanist-hour",
    streamCode: "MR24 · CH 02",
    studioCity: "TOKYO",
    title: { zh: "城市主义与街区观察", en: "The Urbanist Hour" },
    host: { zh: "主播：高桥健司", en: "Hosted by Kenji Takahashi" },
    summary: {
      zh: "探讨百年木构公共礼堂、15 分钟步行商业廊道与历史有轨电车如何重塑中小城市的日常活力。",
      en: "How century-span timber civic halls, walkable arcades, and heritage trams revitalize mid-sized city neighborhoods.",
    },
    durationSec: 1560,
    initialSec: 310,
    chapters: [
      {
        id: "uh-1",
        startSec: 0,
        bureau: "TOKYO",
        title: {
          zh: "京都与金泽的新一代木构市民厅",
          en: "Next-generation timber civic halls in Kanazawa",
        },
      },
      {
        id: "uh-2",
        startSec: 480,
        bureau: "ZURICH",
        title: {
          zh: "低噪声有轨电车延伸线规划访谈",
          en: "Quiet tramway extension planning interview",
        },
      },
      {
        id: "uh-3",
        startSec: 1020,
        bureau: "LISBON",
        title: {
          zh: "老城区石阶步道与夜间微照明",
          en: "Old-quarter staircases & warm civic lighting",
        },
      },
    ],
  },
  {
    id: "design-desk",
    streamCode: "MR24 · CH 03",
    studioCity: "LISBON",
    title: { zh: "工业设计与印刷工艺周刊", en: "Design Desk Weekly" },
    host: { zh: "主播：索菲亚·门德斯", en: "Hosted by Sofia Mendes" },
    summary: {
      zh: "走进欧洲独立活字印厂、新加坡热带遮阳立面实验室与手工陶瓷器皿工坊，追踪耐用器物美学。",
      en: "Inside European independent print presses, Singapore tropical shading labs, and tactile ceramics studios.",
    },
    durationSec: 1440,
    initialSec: 215,
    chapters: [
      {
        id: "dd-1",
        startSec: 0,
        bureau: "LISBON",
        title: {
          zh: "无涂布档案馆纸张与慢印刷复兴",
          en: "Uncoated archival stock & slow print revival",
        },
      },
      {
        id: "dd-2",
        startSec: 520,
        bureau: "SINGAPORE",
        title: {
          zh: "赤道气候下的被动式百叶建筑外皮",
          en: "Passive louver facades for equatorial cities",
        },
      },
      {
        id: "dd-3",
        startSec: 980,
        bureau: "TOKYO",
        title: {
          zh: "可维修模块化桌灯与铝合金车床工艺",
          en: "Repairable desk lamps & milled aluminum craft",
        },
      },
    ],
  },
];

export function formatRadioTime(totalSec: number): string {
  const safe = Math.max(0, Math.floor(totalSec));
  const m = Math.floor(safe / 60);
  const s = safe % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

/**
 * Flagship Interactive 24/7 Radio Briefing Player (<MncRadioPlayer>):
 * - Show switcher across Meridian Radio 24 broadcast programs
 * - Play/Pause with live equalizer bars (.mnc-eq-bar) & ON AIR crimson beacon
 * - Interactive timeline scrubber (<input type="range">) & +-15s transport
 * - Clickable timestamped chapter directory
 */
export function MncRadioPlayer({
  locale = "zh",
  shows = MERIDIAN_RADIO_SHOWS,
  compact = false,
  initialShowId,
  onShowChange,
  className = "",
}: {
  locale?: "zh" | "en";
  shows?: MncRadioShow[];
  compact?: boolean;
  initialShowId?: string;
  onShowChange?: (show: MncRadioShow) => void;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [activeShowId, setActiveShowId] = React.useState(initialShowId ?? shows[0].id);
  const activeShow = shows.find((s) => s.id === activeShowId) ?? shows[0];

  const [isPlaying, setIsPlaying] = React.useState(false);
  const [positionSec, setPositionSec] = React.useState(activeShow.initialSec);
  const [muted, setMuted] = React.useState(false);

  React.useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setPositionSec((prev) => (prev + 1 >= activeShow.durationSec ? 0 : prev + 1));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isPlaying, activeShow.durationSec]);

  const handleSelectShow = (show: MncRadioShow) => {
    setActiveShowId(show.id);
    setPositionSec(show.initialSec);
    onShowChange?.(show);
  };

  const skipBy = (delta: number) => {
    setPositionSec((prev) => Math.max(0, Math.min(activeShow.durationSec, prev + delta)));
  };

  const progressPct =
    activeShow.durationSec > 0 ? Math.min(100, (positionSec / activeShow.durationSec) * 100) : 0;

  let currentChapterIndex = 0;
  for (let i = 0; i < activeShow.chapters.length; i++) {
    if (positionSec >= activeShow.chapters[i].startSec) {
      currentChapterIndex = i;
    }
  }
  const activeChapter = activeShow.chapters[currentChapterIndex] ?? activeShow.chapters[0];

  return (
    <section
      aria-label={isZh ? "Meridian Radio 24 广播简报播放器" : "Meridian Radio 24 Briefing Player"}
      style={{
        backgroundColor: "var(--mnc-surface-card)",
        borderColor: "var(--mnc-border)",
        borderTopColor: "var(--mnc-rule-heavy)",
        borderRadius: "var(--mnc-radius-plate)",
        boxShadow: "var(--mnc-shadow-plate)",
      }}
      className={`min-w-0 border border-t-2 ${className}`}
    >
      {/* Top Studio Header & Show Switcher */}
      <div
        style={{
          backgroundColor: "var(--mnc-surface)",
          borderBottomColor: "var(--mnc-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
      >
        <div className="flex min-w-0 items-center gap-2">
          <MncBadge tone="crimson" solid dot>
            {isPlaying
              ? isZh
                ? "直播连线中"
                : "ON AIR · LIVE"
              : isZh
                ? "24/7 电台待机"
                : "RADIO 24 · READY"}
          </MncBadge>
          <span
            style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
            className="mnc-tabular text-[11px] font-semibold"
          >
            {activeShow.streamCode} · {activeShow.studioCity}
          </span>
        </div>

        {/* Equalizer Studio Bars */}
        <div className="flex items-end gap-0.5" aria-hidden="true">
          {[0.45, 0.85, 0.6, 1, 0.5].map((h, idx) => (
            <span
              key={idx}
              style={{
                backgroundColor: isPlaying ? "var(--mnc-wave-bar)" : "var(--mnc-border-strong)",
                height: `${Math.round(h * 14)}px`,
                animationDelay: `${idx * 130}ms`,
              }}
              className={`inline-block w-[3px] ${isPlaying ? "mnc-eq-bar" : ""}`}
            />
          ))}
        </div>
      </div>

      {/* Show Switcher Rail */}
      <div
        style={{ borderBottomColor: "var(--mnc-border)" }}
        className="flex flex-wrap gap-1.5 border-b px-4 py-2.5"
        role="tablist"
        aria-label={isZh ? "切换广播节目" : "Select radio show"}
      >
        {shows.map((show) => {
          const selected = show.id === activeShow.id;
          return (
            <button
              key={show.id}
              type="button"
              role="tab"
              aria-selected={selected}
              onClick={() => handleSelectShow(show)}
              style={{
                backgroundColor: selected ? "var(--mnc-ink-btn-bg)" : "var(--mnc-surface)",
                color: selected ? "var(--mnc-ink-btn-fg)" : "var(--mnc-ink-secondary)",
                borderColor: selected ? "var(--mnc-ink-btn-bg)" : "var(--mnc-border)",
                borderRadius: "var(--mnc-radius-xs)",
              }}
              className="mnc-ctrl mnc-focus cursor-pointer border px-2.5 py-1 text-[11.5px] font-semibold"
            >
              <span
                style={{ fontFamily: "var(--mnc-font-mono)" }}
                className="mnc-tabular mr-1.5 text-[10px] font-medium"
              >
                {show.studioCity}
              </span>
              <span>{isZh ? show.title.zh : show.title.en}</span>
            </button>
          );
        })}
      </div>

      {/* Main Transport + Scrubber Body */}
      <div className="space-y-4 p-4">
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <MncBureauStamp
                bureau={activeShow.studioCity}
                beat={isZh ? "24/7 广播简报" : "24/7 BRIEFING"}
                tone="ochre"
              />
            </div>
            <h3 className="mnc-headline text-[20px] font-bold sm:text-[22px]">
              {isZh ? activeShow.title.zh : activeShow.title.en}
            </h3>
            <p style={{ color: "var(--mnc-ink-muted)" }} className="text-[12px] font-medium">
              {isZh ? activeShow.host.zh : activeShow.host.en}
            </p>
            {!compact ? (
              <p
                style={{ color: "var(--mnc-ink-secondary)" }}
                className="max-w-prose pt-0.5 text-[13px] leading-[1.6]"
              >
                {isZh ? activeShow.summary.zh : activeShow.summary.en}
              </p>
            ) : null}
          </div>

          <div className="flex shrink-0 items-center gap-1.5">
            <MncButton
              variant="default"
              size="sm"
              ariaLabel={isZh ? "快退 15 秒" : "Rewind 15 seconds"}
              onClick={() => skipBy(-15)}
              leftIcon={<MncIcon icon={Rewind} size="xs" />}
            >
              -15s
            </MncButton>
            <MncButton
              variant="primary"
              size="md"
              ariaLabel={isPlaying ? (isZh ? "暂停广播" : "Pause") : isZh ? "播放广播" : "Play"}
              onClick={() => setIsPlaying((prev) => !prev)}
              leftIcon={<MncIcon icon={isPlaying ? Pause : Play} size="sm" />}
            >
              {isPlaying ? (isZh ? "暂停" : "Pause") : isZh ? "收听" : "Listen"}
            </MncButton>
            <MncButton
              variant="default"
              size="sm"
              ariaLabel={isZh ? "快进 15 秒" : "Forward 15 seconds"}
              onClick={() => skipBy(15)}
              leftIcon={<MncIcon icon={FastForward} size="xs" />}
            >
              +15s
            </MncButton>
          </div>
        </div>

        {/* Accessible Interactive Timeline Scrubber */}
        <div
          style={{
            backgroundColor: "var(--mnc-surface-inset)",
            borderColor: "var(--mnc-border)",
          }}
          className="space-y-2 border p-3"
        >
          <div className="flex flex-wrap items-center justify-between gap-2 text-[11.5px]">
            <div className="min-w-0 truncate font-semibold">
              <span style={{ color: "var(--mnc-primary-ink)" }} className="mr-1.5 uppercase">
                {activeChapter.bureau}
              </span>
              <span style={{ color: "var(--mnc-ink)" }}>
                {isZh ? activeChapter.title.zh : activeChapter.title.en}
              </span>
            </div>
            <div className="flex shrink-0 items-center gap-2">
              <button
                type="button"
                onClick={() => setMuted((prev) => !prev)}
                aria-pressed={muted}
                style={{ color: muted ? "var(--mnc-crimson-ink)" : "var(--mnc-ink-muted)" }}
                className="mnc-ctrl mnc-focus inline-flex cursor-pointer items-center gap-1 text-[11px] font-semibold"
              >
                <MncIcon icon={Volume2} size="xs" />
                <span>{muted ? (isZh ? "已静音" : "Muted") : isZh ? "立体声" : "Stereo"}</span>
              </button>
              <span
                style={{ color: "var(--mnc-ink)", fontFamily: "var(--mnc-font-mono)" }}
                className="mnc-tabular text-[11.5px] font-semibold"
              >
                {formatRadioTime(positionSec)} / {formatRadioTime(activeShow.durationSec)}
              </span>
            </div>
          </div>

          <div className="relative flex h-5 items-center">
            <div
              style={{ backgroundColor: "var(--mnc-wave-track)" }}
              className="relative h-2 w-full overflow-hidden"
            >
              <div
                style={{
                  width: `${progressPct}%`,
                  backgroundColor: "var(--mnc-wave-bar)",
                  transition: "width var(--mnc-dur-studio) var(--mnc-ease-editorial)",
                }}
                className="h-full"
              />
            </div>
            <input
              type="range"
              min={0}
              max={activeShow.durationSec}
              value={positionSec}
              onChange={(e) => setPositionSec(Number(e.target.value))}
              aria-label={isZh ? "广播播放进度条" : "Radio briefing timeline scrubber"}
              className="mnc-focus absolute inset-0 h-full w-full cursor-pointer opacity-0"
            />
          </div>
        </div>

        {/* Jumpable Chapter List */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px]">
            <span
              style={{ color: "var(--mnc-ink-muted)" }}
              className="font-bold tracking-[0.09em] uppercase"
            >
              {isZh ? "节目分章提要（点击直达）" : "CHAPTER CUES (CLICK TO JUMP)"}
            </span>
            <span
              style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
              className="mnc-tabular"
            >
              {activeShow.chapters.length} {isZh ? "章节" : "CHAPTERS"}
            </span>
          </div>

          <div style={{ borderColor: "var(--mnc-border)" }} className="divide-y border" role="list">
            {activeShow.chapters.map((chapter, index) => {
              const isCurrent = index === currentChapterIndex;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  onClick={() => {
                    setPositionSec(chapter.startSec);
                    setIsPlaying(true);
                  }}
                  style={{
                    backgroundColor: isCurrent ? "var(--mnc-surface)" : "transparent",
                    borderColor: "var(--mnc-border)",
                    borderLeftColor: isCurrent ? "var(--mnc-primary)" : "transparent",
                  }}
                  className="mnc-ctrl mnc-focus flex w-full cursor-pointer items-center justify-between gap-3 border-l-[3px] px-3 py-2 text-left"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span
                      style={{
                        color: isCurrent ? "var(--mnc-primary-ink)" : "var(--mnc-ink-muted)",
                        fontFamily: "var(--mnc-font-mono)",
                      }}
                      className="mnc-tabular shrink-0 text-[11px] font-semibold"
                    >
                      {formatRadioTime(chapter.startSec)}
                    </span>
                    <span
                      style={{ color: "var(--mnc-ink)" }}
                      className={`min-w-0 truncate text-[12.5px] ${isCurrent ? "font-bold" : "font-medium"}`}
                    >
                      {isZh ? chapter.title.zh : chapter.title.en}
                    </span>
                  </div>
                  <span
                    style={{
                      color: isCurrent ? "var(--mnc-primary-ink)" : "var(--mnc-ink-muted)",
                      fontFamily: "var(--mnc-font-mono)",
                    }}
                    className="shrink-0 text-[10px] font-semibold tracking-[0.08em] uppercase"
                  >
                    {chapter.bureau}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

export function MncInput({
  id,
  label,
  value,
  onChange,
  placeholder,
  type = "text",
  leftIcon,
  hint,
  error,
  disabled = false,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (next: string) => void;
  placeholder?: string;
  type?: string;
  leftIcon?: React.ReactNode;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  className?: string;
}) {
  const hintId = `${id}-hint`;
  const errorId = `${id}-err`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        style={{ color: "var(--mnc-ink)" }}
        className="block text-[12px] font-bold tracking-[0.04em] uppercase"
      >
        {label}
      </label>
      <div
        style={{
          height: "var(--mnc-control-h)",
          backgroundColor: "var(--mnc-surface-inset)",
          borderColor: "var(--mnc-border)",
          borderRadius: "var(--mnc-radius-xs)",
        }}
        className={`mnc-input-shell flex items-center gap-2 border px-3 ${
          hasError ? "mnc-input-error" : ""
        } ${disabled ? "cursor-not-allowed opacity-45" : ""}`}
      >
        {leftIcon ? <span style={{ color: "var(--mnc-ink-muted)" }}>{leftIcon}</span> : null}
        <input
          id={id}
          type={type}
          value={value}
          disabled={disabled}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errorId : hint ? hintId : undefined}
          style={{
            color: "var(--mnc-ink)",
            fontFamily: "var(--mnc-font-sans)",
          }}
          className="min-w-0 flex-1 bg-transparent text-[13px] outline-none placeholder:opacity-60"
        />
      </div>
      {hasError ? (
        <div
          id={errorId}
          role="alert"
          style={{ color: "var(--mnc-danger-ink)" }}
          className="flex items-start gap-1.5 text-[12px] font-medium"
        >
          <MncIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </div>
      ) : hint ? (
        <div id={hintId} style={{ color: "var(--mnc-ink-muted)" }} className="text-[11.5px]">
          {hint}
        </div>
      ) : null}
    </div>
  );
}

export function MncSwitch({
  label,
  description,
  checked,
  onChange,
  disabled = false,
}: {
  label: string;
  description?: string;
  checked: boolean;
  onChange: (next: boolean) => void;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-3 py-1">
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: "var(--mnc-ink)" }} className="text-[13px] font-semibold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--mnc-ink-muted)" }} className="text-[12px] leading-[1.5]">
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
          backgroundColor: checked ? "var(--mnc-primary)" : "var(--mnc-surface-elevated)",
          borderColor: checked ? "var(--mnc-primary)" : "var(--mnc-border-strong)",
          borderRadius: "var(--mnc-radius-pill)",
        }}
        className={`mnc-ctrl mnc-focus relative inline-flex h-5 w-9 shrink-0 items-center border p-0.5 ${
          disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--mnc-ink-on-primary)" : "var(--mnc-ink)",
            borderRadius: "var(--mnc-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
            transition: "transform var(--mnc-dur-fast) var(--mnc-ease-editorial)",
          }}
          className="inline-block h-3.5 w-3.5"
        />
      </button>
    </div>
  );
}

export function MncAlert({
  tone = "ochre",
  title,
  action,
  children,
  className = "",
}: {
  tone?: "ochre" | "crimson" | "forest" | "navy";
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
  className?: string;
}) {
  const toneConfig = {
    ochre: {
      bg: "var(--mnc-primary-soft)",
      border: "var(--mnc-primary)",
      ink: "var(--mnc-primary-ink)",
      icon: Info,
    },
    crimson: {
      bg: "var(--mnc-crimson-soft)",
      border: "var(--mnc-crimson)",
      ink: "var(--mnc-crimson-ink)",
      icon: AlertCircle,
    },
    forest: {
      bg: "var(--mnc-forest-soft)",
      border: "var(--mnc-forest)",
      ink: "var(--mnc-forest-ink)",
      icon: CheckCircle2,
    },
    navy: {
      bg: "var(--mnc-navy-soft)",
      border: "var(--mnc-navy)",
      ink: "var(--mnc-navy-ink)",
      icon: Compass,
    },
  }[tone];

  return (
    <div
      role="status"
      style={{
        backgroundColor: toneConfig.bg,
        borderColor: "var(--mnc-border)",
        borderLeftColor: toneConfig.border,
        borderRadius: "var(--mnc-radius-plate)",
      }}
      className={`mnc-panel-in flex flex-wrap items-center justify-between gap-3 border border-l-[3px] px-4 py-3 ${className}`}
    >
      <div className="flex min-w-0 items-start gap-2.5">
        <span style={{ color: toneConfig.ink }} className="mt-0.5">
          <MncIcon icon={toneConfig.icon} size="md" />
        </span>
        <div className="min-w-0 space-y-0.5">
          <div style={{ color: toneConfig.ink }} className="text-[13px] font-bold">
            {title}
          </div>
          <div
            style={{ color: "var(--mnc-ink-secondary)" }}
            className="text-[12.5px] leading-[1.55]"
          >
            {children}
          </div>
        </div>
      </div>
      {action ? <div className="shrink-0">{action}</div> : null}
    </div>
  );
}

export function MncSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--mnc-radius-plate)" }}
      className={`mnc-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

/**
 * Interactive Print & Radio Primitives Lab (default export for `primitives` scene).
 */
export default function MonocleMagazinePrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeBureau, setActiveBureau] = React.useState<
    "zurich" | "tokyo" | "lisbon" | "singapore"
  >("zurich");
  const [voucherCode, setVoucherCode] = React.useState("MD-188-ZRH9");
  const [syncing, setSyncing] = React.useState(false);
  const [radioAlerts, setRadioAlerts] = React.useState(true);

  const voucherError =
    voucherCode.trim().length > 0 && !/^MD-\d{3}-[A-Z0-9]{4}$/.test(voucherCode.trim())
      ? isZh
        ? "纸刊核验码格式应为 MD-188-ZRH9（MD + 3位刊号 + 4位分社码）。"
        : "Print voucher must match MD-188-ZRH9 (MD + 3-digit issue + 4-char code)."
      : null;

  const triggerWirePull = () => {
    setSyncing(true);
    window.setTimeout(() => setSyncing(false), 580);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--mnc-bg)",
        color: "var(--mnc-ink)",
        fontFamily: "var(--mnc-font-sans)",
      }}
      className="min-h-screen w-full overflow-x-hidden p-4 sm:p-6"
    >
      <div className="mx-auto max-w-5xl space-y-6">
        <MeridianMasthead
          issueLabel={isZh ? "ISSUE 188 · 2026年11月号" : "ISSUE 188 · NOVEMBER 2026"}
          bureauSummary={
            isZh
              ? "苏黎世 · 东京 · 里斯本 · 新加坡 联合编印"
              : "ZURICH · TOKYO · LISBON · SINGAPORE BUREAUS"
          }
        />

        {/* Header + Wire Sync */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5">
            <MeridianMasthead compact />
            <div className="min-w-0">
              <div
                style={{ color: "var(--mnc-primary-ink)" }}
                className="text-[11px] font-bold tracking-[0.1em] uppercase"
              >
                {isZh
                  ? "子午线画报与 24/7 电台 · 原语实验室"
                  : "PRINT DISPATCH & RADIO 24 · PRIMITIVES LAB"}
              </div>
              <h1 className="mnc-headline text-[20px] font-bold sm:text-[24px]">
                {isZh
                  ? "档案馆印版、分社电头与交互式广播播放器"
                  : "Archival Print Plates, Bureau Stamps & Radio Console"}
              </h1>
            </div>
          </div>

          <MncButton
            variant="primary"
            size="sm"
            loading={syncing}
            leftIcon={<MncIcon icon={RefreshCw} size="xs" />}
            onClick={triggerWirePull}
          >
            {isZh ? "同步全球分社电讯" : "Sync Bureau Wire"}
          </MncButton>
        </div>

        <MncBureauTabs
          ariaLabel={isZh ? "国际驻外分社切换" : "International bureau switcher"}
          value={activeBureau}
          onChange={setActiveBureau}
          tabs={[
            { id: "zurich", label: isZh ? "苏黎世 ZURICH" : "ZURICH", count: 6 },
            { id: "tokyo", label: isZh ? "东京 TOKYO" : "TOKYO", count: 8 },
            { id: "lisbon", label: isZh ? "里斯本 LISBON" : "LISBON", count: 5 },
            { id: "singapore", label: isZh ? "新加坡 SINGAPORE" : "SINGAPORE", count: 4 },
          ]}
        />

        {/* Two-Column Matrix: Buttons/Badges/Swatches vs Flagship MncRadioPlayer */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
          <div className="min-w-0 space-y-5 lg:col-span-6">
            <MncSectionHeader
              withFolioRule={false}
              kicker={isZh ? "印刷按钮与分社徽章" : "CONTROL & BADGE MATRIX"}
              title={
                isZh
                  ? "芥末赭黄出版主色与通讯绯红旗标"
                  : "Mustard Ochre Actions & Dispatch Crimson Flags"
              }
              onAirLabel={isZh ? "24/7 直播" : "ON AIR"}
            />

            <div className="flex flex-wrap items-center gap-2">
              <MncButton variant="primary" leftIcon={<MncIcon icon={Bookmark} size="sm" />}>
                {isZh ? "订阅纸刊" : "Subscribe Print"}
              </MncButton>
              <MncButton variant="ink" leftIcon={<MncIcon icon={BookOpen} size="sm" />}>
                {isZh ? "翻阅第 188 期" : "Read Issue 188"}
              </MncButton>
              <MncButton variant="crimson" leftIcon={<MncIcon icon={Radio} size="sm" />}>
                {isZh ? "收听电台直播" : "Listen On Air"}
              </MncButton>
              <MncButton variant="default" leftIcon={<MncIcon icon={Headphones} size="sm" />}>
                {isZh ? "节目单" : "Schedule"}
              </MncButton>
              <MncButton variant="ghost">{isZh ? "分社索引" : "Bureaus"}</MncButton>
              <MncButton variant="danger" size="sm">
                {isZh ? "撤回样稿" : "Withdraw"}
              </MncButton>
              <MncButton variant="default" size="sm" disabled>
                {isZh ? "已封版" : "Locked"}
              </MncButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <MncBadge tone="ochre" solid>
                ISSUE 188
              </MncBadge>
              <MncBadge tone="crimson" dot>
                {isZh ? "演播室直播" : "ON AIR"}
              </MncBadge>
              <MncBadge tone="navy">{isZh ? "国际事务 · ZURICH" : "AFFAIRS · ZURICH"}</MncBadge>
              <MncBadge tone="forest">{isZh ? "城市设计 · TOKYO" : "DESIGN · TOKYO"}</MncBadge>
              <MncBadge tone="ochre">{isZh ? "特稿专递" : "PRINT DISPATCH"}</MncBadge>
              <MncBadge tone="neutral">{isZh ? "档案馆藏" : "ARCHIVE"}</MncBadge>
            </div>

            {/* Print Swatch Spec Strip */}
            <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4">
              {[
                {
                  label: isZh ? "档案米纸" : "Archival Cream",
                  token: "var(--mnc-bg)",
                  hex: "#F8F4EB",
                },
                {
                  label: isZh ? "芥末赭黄" : "Mustard Ochre",
                  token: "var(--mnc-primary)",
                  hex: "#966600",
                },
                {
                  label: isZh ? "通讯绯红" : "Dispatch Crimson",
                  token: "var(--mnc-crimson)",
                  hex: "#B5261E",
                },
                {
                  label: isZh ? "分社森绿" : "Bureau Forest",
                  token: "var(--mnc-forest)",
                  hex: "#1D5C45",
                },
              ].map((sw) => (
                <div
                  key={sw.hex}
                  style={{
                    backgroundColor: "var(--mnc-surface-card)",
                    borderColor: "var(--mnc-border)",
                  }}
                  className="border p-2"
                >
                  <div
                    style={{
                      backgroundColor: sw.token,
                      borderColor: "var(--mnc-border)",
                    }}
                    className="h-6 w-full border"
                  />
                  <div className="mt-1.5 text-[11.5px] font-semibold">{sw.label}</div>
                  <div
                    style={{ color: "var(--mnc-ink-muted)", fontFamily: "var(--mnc-font-mono)" }}
                    className="mnc-tabular text-[10.5px]"
                  >
                    {sw.hex}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Flagship Interactive MncRadioPlayer */}
          <div className="min-w-0 lg:col-span-6">
            <MncRadioPlayer locale={locale} compact />
          </div>
        </div>

        <MncFolioRule label={isZh ? "校验表单与印前骨架态" : "VALIDATION & LOADING BOUNDARIES"} />

        {/* Input, Switch, Skeleton Lab */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="min-w-0 space-y-3">
            <MncInput
              id="mnc-prim-voucher"
              label={isZh ? "纸刊订户核验编号" : "Print Edition Voucher Code"}
              value={voucherCode}
              onChange={setVoucherCode}
              placeholder="MD-188-ZRH9"
              leftIcon={<MncIcon icon={Search} size="sm" />}
              hint={isZh ? "示例格式：MD-188-ZRH9" : "Format example: MD-188-ZRH9"}
              error={voucherError}
            />
            <div className="flex flex-wrap gap-2">
              <MncButton
                variant="default"
                size="sm"
                leftIcon={<MncIcon icon={Check} size="xs" />}
                onClick={() => setVoucherCode("MD-188-ZRH9")}
              >
                {isZh ? "填入有效编号" : "Fill Valid Voucher"}
              </MncButton>
              <MncButton
                variant="ghost"
                size="sm"
                leftIcon={<MncIcon icon={RefreshCw} size="xs" />}
                onClick={() => setVoucherCode("BAD-CODE")}
              >
                {isZh ? "触发校验错误" : "Trigger Error"}
              </MncButton>
            </div>
          </div>

          <div className="min-w-0 space-y-3">
            <MncSwitch
              label={isZh ? "24/7 早间电台开播提醒" : "Morning Broadcast On-Air Alerts"}
              description={
                isZh
                  ? "当苏黎世或东京演播室切入深度连线专题时推送桌面简报。"
                  : "Notify when Zurich or Tokyo studios go live with special bureau roundtables."
              }
              checked={radioAlerts}
              onChange={setRadioAlerts}
            />
            <div className="space-y-1.5 pt-1">
              <div style={{ color: "var(--mnc-ink-muted)" }} className="text-[11px] font-semibold">
                {isZh ? "往期刊号索引骨架态" : "Issue Archive Skeleton State"}
              </div>
              <div className="grid grid-cols-3 gap-2">
                <MncSkeleton className="h-5" />
                <MncSkeleton className="h-5" />
                <MncSkeleton className="h-5" />
              </div>
            </div>
          </div>
        </div>

        <MncAlert
          tone="forest"
          title={
            isZh
              ? "档案馆米白与午夜炭黑双极核验通过"
              : "Archival Cream & Midnight Charcoal Audit Passed"
          }
          action={
            <MncButton variant="default" size="sm" leftIcon={<MncIcon icon={FileText} size="xs" />}>
              {isZh ? "查阅版式规范" : "Read Spec"}
            </MncButton>
          }
        >
          {isZh
            ? "全部印刷卡片底板、芥末赭黄出版主色、通讯绯红直播旗标与 24/7 广播播放器控件均满足双极 WCAG 2.1 AA 对比度标准。"
            : "All print-dispatch plates, Mustard Ochre primary controls, Dispatch Crimson flags, and 24/7 radio player controls meet dual-polarity WCAG 2.1 AA."}
        </MncAlert>

        <footer
          style={{ borderTopColor: "var(--mnc-border)", color: "var(--mnc-ink-muted)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-[11px]"
        >
          <div className="flex items-center gap-2">
            <MncIcon icon={Globe} size="xs" />
            <span>
              {isZh
                ? "《子午线画报》Meridian Dispatch · 国际印刷画报与电台洁净室研究"
                : "Meridian Dispatch · Clean-Room Print Magazine & Radio Study"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <MncIcon icon={Clock} size="xs" />
            <MncIcon icon={SlidersHorizontal} size="xs" />
            <span style={{ fontFamily: "var(--mnc-font-mono)" }} className="mnc-tabular">
              BUREAU: {activeBureau.toUpperCase()} · ISSUE 188
            </span>
          </div>
        </footer>
      </div>
    </div>
  );
}
