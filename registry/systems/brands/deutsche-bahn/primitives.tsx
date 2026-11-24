import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  Coffee,
  Info,
  Play,
  RotateCcw,
  TrainFront,
  Users,
  VolumeX,
  Wifi,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room EuroRail Express twin-track civic mark.
 * Zero Deutsche Bahn corporate trademark logos.
 */
export function EuroRailMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--dbx-pulse-bar)" />
      <rect x="3.5" y="3.5" width="25" height="25" rx="2" stroke="#ffffff" strokeWidth="1.8" />
      <path
        d="M8.5 12H19.5L23.5 16L19.5 20H8.5"
        stroke="#ffffff"
        strokeWidth="2.1"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <line
        x1="8.5"
        y1="16"
        x2="18.5"
        y2="16"
        stroke="#ffffff"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Clean-room aerodynamic high-speed rail corridor illustration for hero banners.
 */
export function DbxCorridorHeroSvg({ className = "w-full h-auto" }: { className?: string }) {
  return (
    <svg viewBox="0 0 420 124" fill="none" className={className} aria-hidden="true">
      {/* Subtle architectural station roof grid */}
      <g stroke="rgba(255,255,255,0.12)" strokeWidth="1">
        <line x1="0" y1="26" x2="420" y2="26" />
        <line x1="0" y1="54" x2="420" y2="54" />
        <line x1="0" y1="82" x2="420" y2="82" />
        <line x1="60" y1="0" x2="60" y2="110" />
        <line x1="140" y1="0" x2="140" y2="110" />
        <line x1="220" y1="0" x2="220" y2="110" />
        <line x1="300" y1="0" x2="300" y2="110" />
        <line x1="380" y1="0" x2="380" y2="110" />
      </g>

      {/* Overhead catenary wire */}
      <line x1="0" y1="20" x2="420" y2="20" stroke="rgba(255,255,255,0.28)" strokeWidth="1" />
      <path d="M126 36 L142 20 L158 36" stroke="rgba(255,255,255,0.45)" strokeWidth="1.4" />

      {/* Clean-room high-speed train nose & coach body */}
      <path
        d="M16 40 H318 C346 40 374 52 396 74 C402 80 398 90 388 90 H16 Z"
        fill="#f0f3f5"
        stroke="#ffffff"
        strokeWidth="1.5"
      />
      {/* Signature Pulse Red aerodynamic stripe */}
      <path d="M16 74 H390 C394 74 396 77 394 80 H16 Z" fill="#ec0016" />
      {/* Flush cockpit & passenger window band */}
      <path d="M312 48 H344 C357 48 368 55 377 64 H312 Z" fill="#282d37" />
      <rect x="242" y="48" width="58" height="16" rx="2" fill="#282d37" />
      <rect x="172" y="48" width="58" height="16" rx="2" fill="#282d37" />
      <rect x="102" y="48" width="58" height="16" rx="2" fill="#282d37" />
      <rect x="32" y="48" width="58" height="16" rx="2" fill="#282d37" />

      {/* Platform ballast & steel rail line */}
      <rect x="0" y="96" width="420" height="3" fill="rgba(255,255,255,0.35)" />
      <rect x="0" y="103" width="420" height="2" fill="#ec0016" fillOpacity="0.65" />

      {/* Bogie wheels */}
      <circle cx="88" cy="92" r="5" fill="#282d37" stroke="#d7dce1" strokeWidth="1.5" />
      <circle cx="114" cy="92" r="5" fill="#282d37" stroke="#d7dce1" strokeWidth="1.5" />
      <circle cx="294" cy="92" r="5" fill="#282d37" stroke="#d7dce1" strokeWidth="1.5" />
      <circle cx="320" cy="92" r="5" fill="#282d37" stroke="#d7dce1" strokeWidth="1.5" />
    </svg>
  );
}

export type DbxTrainClass = "ICE" | "IC" | "RE" | "S";

export function DbxTrainClassPill({
  trainClass,
  number,
}: {
  trainClass: DbxTrainClass;
  number?: string;
}) {
  const styles: Record<DbxTrainClass, { bg: string; fg: string; border: string }> = {
    ICE: { bg: "var(--dbx-pulse-bar)", fg: "#ffffff", border: "var(--dbx-pulse-bar)" },
    IC: { bg: "var(--dbx-bg-elevated)", fg: "var(--dbx-ink)", border: "var(--dbx-border-strong)" },
    RE: { bg: "var(--dbx-info-soft)", fg: "var(--dbx-info-ink)", border: "var(--dbx-info)" },
    S: { bg: "var(--dbx-ontime-soft)", fg: "var(--dbx-ontime-ink)", border: "var(--dbx-ontime)" },
  };
  const s = styles[trainClass];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-mono)",
      }}
      className="dbx-tabular inline-flex items-center gap-1 border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      <span>{trainClass}</span>
      {number ? <span>{number}</span> : null}
    </span>
  );
}

export function DbxPlatformBadge({
  platform,
  changed = false,
  previousPlatform,
}: {
  platform: string;
  changed?: boolean;
  previousPlatform?: string;
}) {
  return (
    <span className="inline-flex items-center gap-1.5 whitespace-nowrap">
      {changed && previousPlatform ? (
        <span
          style={{
            color: "var(--dbx-ink-muted)",
            fontFamily: "var(--dbx-font-mono)",
          }}
          className="dbx-tabular text-[11px] font-semibold line-through"
        >
          {previousPlatform}
        </span>
      ) : null}
      <span
        style={{
          backgroundColor: changed ? "var(--dbx-pulse-bar)" : "var(--dbx-platform-bg)",
          color: changed ? "#ffffff" : "var(--dbx-platform-fg)",
          borderRadius: "var(--dbx-radius-sm)",
          fontFamily: "var(--dbx-font-mono)",
        }}
        className="dbx-tabular inline-flex items-center px-2 py-0.5 text-[11px] font-bold"
      >
        {platform}
      </span>
    </span>
  );
}

export function DbxDelayBadge({
  delayMin,
  locale = "zh",
}: {
  delayMin: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const delayed = delayMin > 0;
  return (
    <span
      style={{
        backgroundColor: delayed ? "var(--dbx-delay-soft)" : "var(--dbx-ontime-soft)",
        color: delayed ? "var(--dbx-delay-ink)" : "var(--dbx-ontime-ink)",
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-mono)",
      }}
      className="dbx-tabular inline-flex items-center px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {delayed ? `+${delayMin} min` : isZh ? "准点" : "On time"}
    </span>
  );
}

export type DbxOccupancyLevel = "low" | "medium" | "high";

/**
 * Iconic German railway 3-bar passenger occupancy indicator.
 */
export function DbxOccupancyMeter({
  level,
  locale = "zh",
}: {
  level: DbxOccupancyLevel;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const activeBars = level === "high" ? 3 : level === "medium" ? 2 : 1;
  const activeColor =
    level === "high"
      ? "var(--dbx-delay-ink)"
      : level === "medium"
        ? "var(--dbx-warning-ink)"
        : "var(--dbx-ontime-ink)";
  const label =
    level === "high"
      ? isZh
        ? "高客流"
        : "High load"
      : level === "medium"
        ? isZh
          ? "中等客流"
          : "Moderate"
        : isZh
          ? "宽松客流"
          : "Low load";

  return (
    <span className="inline-flex items-center gap-1.5 text-[11px] font-semibold">
      <span className="inline-flex items-end gap-0.5" aria-hidden="true">
        {[1, 2, 3].map((step) => (
          <span
            key={step}
            style={{
              height: `${6 + step * 3}px`,
              backgroundColor: step <= activeBars ? activeColor : "var(--dbx-border)",
              borderRadius: "1px",
            }}
            className="w-1.5"
          />
        ))}
      </span>
      <span style={{ color: activeColor }}>{label}</span>
    </span>
  );
}

export type DbxSemanticTone = "info" | "success" | "warning" | "critical";

/**
 * Official DB UX DBInfotext inline guidance pattern.
 */
export function DbxInfotext({
  tone = "info",
  children,
}: {
  tone?: DbxSemanticTone;
  children: React.ReactNode;
}) {
  const toneMap: Record<DbxSemanticTone, { color: string; Icon: typeof Info }> = {
    info: { color: "var(--dbx-info-ink)", Icon: Info },
    success: { color: "var(--dbx-ontime-ink)", Icon: CheckCircle2 },
    warning: { color: "var(--dbx-warning-ink)", Icon: AlertTriangle },
    critical: { color: "var(--dbx-delay-ink)", Icon: AlertCircle },
  };
  const { color, Icon } = toneMap[tone];
  return (
    <div style={{ color }} className="inline-flex items-start gap-1.5 text-xs font-semibold">
      <Icon size={14} strokeWidth={1.9} className="mt-0.5 shrink-0" />
      <span>{children}</span>
    </div>
  );
}

/**
 * Official DB UX DBNotification left-accent callout banner.
 */
export function DbxNotification({
  tone = "info",
  headline,
  children,
}: {
  tone?: DbxSemanticTone;
  headline: string;
  children: React.ReactNode;
}) {
  const styles: Record<
    DbxSemanticTone,
    { bg: string; border: string; ink: string; Icon: typeof Info }
  > = {
    info: {
      bg: "var(--dbx-info-soft)",
      border: "var(--dbx-info)",
      ink: "var(--dbx-info-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--dbx-ontime-soft)",
      border: "var(--dbx-ontime)",
      ink: "var(--dbx-ontime-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--dbx-warning-soft)",
      border: "var(--dbx-warning)",
      ink: "var(--dbx-warning-ink)",
      Icon: AlertTriangle,
    },
    critical: {
      bg: "var(--dbx-delay-soft)",
      border: "var(--dbx-delay)",
      ink: "var(--dbx-delay-ink)",
      Icon: AlertCircle,
    },
  };
  const s = styles[tone];
  return (
    <div
      role={tone === "critical" ? "alert" : "status"}
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        borderRadius: "var(--dbx-radius-sm)",
      }}
      className="flex items-start gap-3 border border-l-4 px-3.5 py-3 text-xs"
    >
      <s.Icon size={16} strokeWidth={1.9} style={{ color: s.ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: s.ink }} className="font-bold">
          {headline}
        </div>
        <div style={{ color: "var(--dbx-ink-secondary)" }} className="leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export interface DbxCoachItem {
  sector: string;
  coachNo: string;
  cabinClass: "1." | "Bistro" | "2.";
  zone: { zh: string; en: string };
  occupancy: DbxOccupancyLevel;
  quiet?: boolean;
  bistro?: boolean;
  wifi?: boolean;
}

const DEFAULT_COACHES: DbxCoachItem[] = [
  {
    sector: "A",
    coachNo: "14",
    cabinClass: "1.",
    zone: { zh: "1 等座静音区", en: "1st Class Quiet" },
    occupancy: "low",
    quiet: true,
    wifi: true,
  },
  {
    sector: "B",
    coachNo: "12",
    cabinClass: "1.",
    zone: { zh: "1 等座商务席", en: "1st Class Lounge" },
    occupancy: "medium",
    wifi: true,
  },
  {
    sector: "C",
    coachNo: "10",
    cabinClass: "Bistro",
    zone: { zh: "Bordbistro 餐车", en: "Bordbistro Dining" },
    occupancy: "medium",
    bistro: true,
    wifi: true,
  },
  {
    sector: "D",
    coachNo: "9",
    cabinClass: "2.",
    zone: { zh: "2 等座家庭与无障碍", en: "2nd Class Family / Step-free" },
    occupancy: "medium",
    wifi: true,
  },
  {
    sector: "E",
    coachNo: "7",
    cabinClass: "2.",
    zone: { zh: "2 等座标准车厢", en: "2nd Class Standard" },
    occupancy: "high",
    wifi: true,
  },
  {
    sector: "F",
    coachNo: "5",
    cabinClass: "2.",
    zone: { zh: "2 等座静音区", en: "2nd Class Ruhebereich" },
    occupancy: "low",
    quiet: true,
    wifi: true,
  },
];

/**
 * Interactive German Railway Wagenreihung (Platform Sector A-F Coach Formation).
 */
export function DbxCoachSequence({
  trainLabel = "ICE 594",
  platform = "Gl. 7",
  coaches = DEFAULT_COACHES,
  locale = "zh",
}: {
  trainLabel?: string;
  platform?: string;
  coaches?: DbxCoachItem[];
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const [selectedCoachNo, setSelectedCoachNo] = React.useState(coaches[0]?.coachNo ?? "14");
  const active = coaches.find((c) => c.coachNo === selectedCoachNo) ?? coaches[0];

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-elevated)",
        borderColor: "var(--dbx-border)",
        borderRadius: "var(--dbx-radius-md)",
      }}
      className="space-y-3 border p-3.5"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <span
            style={{ fontFamily: "var(--dbx-font-mono)", color: "var(--dbx-ink)" }}
            className="text-[11px] font-bold tracking-[0.06em] uppercase"
          >
            {isZh ? `车厢编组 Wagenreihung · ${trainLabel}` : `WAGENREIHUNG · ${trainLabel}`}
          </span>
          <DbxPlatformBadge platform={platform} />
        </div>
        <span
          style={{ fontFamily: "var(--dbx-font-mono)", color: "var(--dbx-pulse-ink)" }}
          className="text-[10.5px] font-bold"
        >
          {isZh ? "行驶方向 →" : "DIRECTION →"}
        </span>
      </div>

      {/* Platform Sector A-F Rail Bar & Clickable Coaches */}
      <div className="grid grid-cols-3 gap-1.5 sm:grid-cols-6">
        {coaches.map((coach, idx) => {
          const isSel = coach.coachNo === active.coachNo;
          const stripeColor =
            coach.cabinClass === "1."
              ? "var(--dbx-first-class)"
              : coach.cabinClass === "Bistro"
                ? "var(--dbx-bistro)"
                : "var(--dbx-platform-bg)";
          return (
            <button
              key={coach.coachNo}
              type="button"
              onClick={() => setSelectedCoachNo(coach.coachNo)}
              aria-pressed={isSel}
              style={{
                backgroundColor: isSel ? "var(--dbx-pulse-soft)" : "var(--dbx-bg-surface)",
                borderColor: isSel ? "var(--dbx-pulse-bar)" : "var(--dbx-border)",
                borderTopColor: stripeColor,
                borderRadius: idx === coaches.length - 1 ? "4px 12px 4px 4px" : "4px",
              }}
              className="dbx-motion cursor-pointer border border-t-[4px] px-2 py-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
            >
              <div className="flex items-center justify-between font-mono text-[10px]">
                <span className="font-extrabold text-[var(--dbx-ink-muted)]">
                  {isZh ? `${coach.sector}区` : `Sec ${coach.sector}`}
                </span>
                <span className="font-bold text-[var(--dbx-ink)]">{coach.cabinClass}</span>
              </div>
              <div className="dbx-tabular mt-1 font-mono text-sm font-extrabold text-[var(--dbx-ink)]">
                Wg. {coach.coachNo}
              </div>
              <div className="mt-1 flex items-center gap-1 text-[var(--dbx-ink-muted)]">
                {coach.quiet ? <VolumeX size={11} /> : null}
                {coach.bistro ? <Coffee size={11} /> : null}
                {coach.wifi ? <Wifi size={11} /> : null}
                <Users size={11} />
              </div>
            </button>
          );
        })}
      </div>

      {/* Selected Coach Detail Strip */}
      <div
        style={{
          backgroundColor: "var(--dbx-bg-surface)",
          borderColor: "var(--dbx-border)",
          borderRadius: "var(--dbx-radius-sm)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 border px-3 py-2 text-xs"
      >
        <div className="flex flex-wrap items-center gap-2">
          <span
            style={{ fontFamily: "var(--dbx-font-mono)" }}
            className="font-bold text-[var(--dbx-ink)]"
          >
            {isZh
              ? `站台 ${active.sector} 区 · ${active.coachNo} 号车厢`
              : `Sector ${active.sector} · Coach ${active.coachNo}`}
          </span>
          <span className="text-[var(--dbx-ink-secondary)]">
            {isZh ? active.zone.zh : active.zone.en}
          </span>
        </div>
        <DbxOccupancyMeter level={active.occupancy} locale={locale} />
      </div>
    </div>
  );
}

/**
 * Official DB UX Top Navigation Header (DBHeader pattern with 4px Pulse Red beam).
 */
export function DbxHeader({
  locale = "zh",
  activeNav = "search",
  onNavChange,
}: {
  locale?: "zh" | "en";
  activeNav?: string;
  onNavChange?: (id: string) => void;
}) {
  const isZh = locale === "zh";
  const items = [
    { id: "search", zh: "行程检索", en: "Connections" },
    { id: "departures", zh: "站台大屏", en: "Departures" },
    { id: "sparpreis", zh: "特惠票价", en: "Sparpreis" },
    { id: "bahncard", zh: "BahnCard 通票", en: "BahnCard" },
  ];
  return (
    <header
      style={{
        backgroundColor: "var(--dbx-bg-surface)",
        borderColor: "var(--dbx-border)",
      }}
      className="dbx-pulse-bar border-b px-4 py-3 sm:px-6"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <EuroRailMark className="h-8 w-8" />
          <div>
            <div
              style={{ fontFamily: "var(--dbx-font-display)" }}
              className="text-sm font-extrabold tracking-[-0.015em] text-[var(--dbx-ink)]"
            >
              {isZh ? "欧陆高速铁路 EuroRail Express" : "EuroRail Express"}
            </div>
            <div className="text-[11px] font-medium text-[var(--dbx-ink-muted)]">
              {isZh ? "德系铁路枢纽导视与跨城联程系统" : "German Civic Rail Wayfinding & Timetable"}
            </div>
          </div>
        </div>

        <nav aria-label={isZh ? "主导航" : "Primary"} className="flex flex-wrap items-center gap-1">
          {items.map((item) => {
            const active = item.id === activeNav;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavChange?.(item.id)}
                style={{
                  color: active ? "var(--dbx-pulse-ink)" : "var(--dbx-ink-secondary)",
                  borderBottomColor: active ? "var(--dbx-pulse-bar)" : "transparent",
                }}
                className="dbx-motion cursor-pointer border-b-2 px-2.5 py-1.5 text-xs font-bold hover:text-[var(--dbx-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)]"
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-2">
          <DbxTrainClassPill trainClass="ICE" number="300 km/h" />
          <span
            style={{ fontFamily: "var(--dbx-font-mono)", color: "var(--dbx-ink-muted)" }}
            className="dbx-tabular hidden text-xs font-bold sm:inline"
          >
            14:24 CET
          </span>
        </div>
      </div>
    </header>
  );
}

export function DbxSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="dbx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function DbxSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--dbx-radius-sm)" }}
      className={`dbx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type DbxButtonVariant = "primary" | "secondary" | "outline" | "ghost";

export interface DbxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: DbxButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function DbxButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: DbxButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--dbx-cta-bg)",
          color: "var(--dbx-cta-fg)",
          borderColor: "var(--dbx-cta-bg)",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--dbx-platform-bg)",
            color: "var(--dbx-platform-fg)",
            borderColor: "var(--dbx-platform-bg)",
          }
        : variant === "outline"
          ? {
              backgroundColor: "var(--dbx-bg-surface)",
              color: "var(--dbx-ink)",
              borderColor: "var(--dbx-border-strong)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--dbx-ink)",
              borderColor: "transparent",
            };

  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs gap-1.5" : "px-4 py-2 text-sm gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--dbx-radius-sm)",
        fontFamily: "var(--dbx-font-sans)",
        ...style,
      }}
      className={[
        "dbx-motion inline-flex min-w-0 cursor-pointer items-center justify-center border font-bold whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--dbx-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dbx-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <DbxSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface DbxTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function DbxTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: DbxTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-bold text-[var(--dbx-ink)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--dbx-bg-surface)",
          borderColor: error ? "var(--dbx-border-error)" : "var(--dbx-border-strong)",
          borderRadius: "var(--dbx-radius-sm)",
          color: "var(--dbx-ink)",
        }}
        className={`dbx-input-ring dbx-motion w-full border px-3 py-2 text-sm font-medium outline-none ${
          error ? "dbx-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--dbx-pulse-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-bold"
        >
          <AlertCircle size={14} strokeWidth={1.85} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--dbx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function DbxCard({
  pulseBar = false,
  className = "",
  children,
}: {
  pulseBar?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-surface)",
        borderColor: "var(--dbx-border)",
        borderRadius: "var(--dbx-radius-md)",
        boxShadow: "var(--dbx-shadow-card)",
      }}
      className={`min-w-0 overflow-hidden border ${pulseBar ? "dbx-pulse-bar" : ""} ${className}`}
    >
      {children}
    </div>
  );
}

export function DbxSwitch({
  checked,
  onChange,
  label,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--dbx-cta-bg)" : "var(--dbx-bg-subtle)",
        borderColor: checked ? "var(--dbx-cta-bg)" : "var(--dbx-border-strong)",
        borderRadius: "var(--dbx-radius-pill)",
      }}
      className="dbx-motion relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--dbx-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--dbx-bg-canvas)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--dbx-cta-fg)" : "var(--dbx-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "var(--dbx-radius-pill)",
        }}
        className="dbx-motion block h-4 w-4"
      />
    </button>
  );
}

export default function DeutscheBahnPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [delayPush, setDelayPush] = React.useState(true);
  const [bookingRef, setBookingRef] = React.useState("ER-884210");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const refInvalid = !/^ER-\d{6}$/.test(bookingRef.trim());

  const runTransitMotion = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--dbx-bg-canvas)",
        color: "var(--dbx-ink)",
        fontFamily: "var(--dbx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Header with Signature 4px DB Red Pulse Bar */}
        <DbxCard pulseBar className="p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-3">
              <EuroRailMark className="h-8 w-8" />
              <div>
                <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--dbx-pulse-ink)] uppercase">
                  {isZh
                    ? "DB UX 轨道导视体系 · 原语实验室"
                    : "DB UX RAIL WAYFINDING · PRIMITIVES LAB"}
                </div>
                <h1
                  style={{ fontFamily: "var(--dbx-font-display)" }}
                  className="text-lg font-extrabold tracking-[-0.02em] text-[var(--dbx-ink)] sm:text-xl"
                >
                  {isZh
                    ? "脉搏红顶条、Wagenreihung 编组图、DBNotification 与 7 态校验"
                    : "Pulse Red Beam, Wagenreihung Coach Formation, DBNotification & 7-State Lab"}
                </h1>
              </div>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <DbxTrainClassPill trainClass="ICE" number="594" />
              <DbxPlatformBadge platform="Gl. 7" />
              <DbxDelayBadge delayMin={4} locale={locale} />
            </div>
          </div>
        </DbxCard>

        {/* 1. Wayfinding Badges, Reassigned Platforms & Occupancy */}
        <DbxCard className="space-y-4 p-5">
          <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
            {isZh
              ? "1. 车种等级、Gl. 站台变更删除线、晚点标注与三档客流指示"
              : "1. Train Classes, Reassigned Platform Strike-Throughs, Delay & Occupancy"}
          </h2>
          <div className="flex flex-wrap items-center gap-2.5">
            <DbxTrainClassPill trainClass="ICE" number="594" />
            <DbxTrainClassPill trainClass="IC" number="2024" />
            <DbxTrainClassPill trainClass="RE" number="4112" />
            <DbxTrainClassPill trainClass="S" number="8" />
            <DbxPlatformBadge platform="Gl. 7" />
            <DbxPlatformBadge platform="Gl. 14" previousPlatform="Gl. 9" changed />
            <DbxDelayBadge delayMin={0} locale={locale} />
            <DbxDelayBadge delayMin={4} locale={locale} />
            <DbxDelayBadge delayMin={18} locale={locale} />
          </div>
          <div className="flex flex-wrap items-center gap-5 border-t border-[var(--dbx-border)] pt-3.5">
            <DbxOccupancyMeter level="low" locale={locale} />
            <DbxOccupancyMeter level="medium" locale={locale} />
            <DbxOccupancyMeter level="high" locale={locale} />
            <DbxInfotext tone="info">
              {isZh
                ? "DBInfotext：建议提前 8 分钟到达站台对应区段"
                : "DBInfotext: Reach your platform sector 8 min prior"}
            </DbxInfotext>
          </div>
        </DbxCard>

        {/* 2. Interactive Wagenreihung A-F Coach Formation */}
        <DbxCard className="space-y-3 p-5">
          <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
            {isZh
              ? "2. 标志性站台车厢编组图（Wagenreihung A–F · 点击切换车厢）"
              : "2. Signature Platform Coach Formation (Wagenreihung A-F · Click Coaches)"}
          </h2>
          <DbxCoachSequence trainLabel="ICE 594" platform="Gl. 7" locale={locale} />
        </DbxCard>

        {/* 3. DBNotification Semantic Callouts */}
        <DbxCard className="space-y-3 p-5">
          <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
            {isZh ? "3. DB UX 语义通知条（DBNotification）" : "3. DB UX Semantic Notifications"}
          </h2>
          <div className="grid gap-3 md:grid-cols-2">
            <DbxNotification tone="info" headline={isZh ? "路网运行信息" : "Corridor Information"}>
              {isZh
                ? "法兰克福至曼海姆高速段今日启用双编组 ICE 4 列车。"
                : "Double-traction ICE 4 trainset operating Frankfurt-Mannheim today."}
            </DbxNotification>
            <DbxNotification
              tone="warning"
              headline={isZh ? "站台股道变更提醒" : "Platform Reassignment"}
            >
              {isZh
                ? "IC 2024 临时改由 Gl. 14 站台发车（原 Gl. 9）。"
                : "IC 2024 departs from Gl. 14 today instead of Gl. 9."}
            </DbxNotification>
          </div>
        </DbxCard>

        {/* 4. Buttons, Loading & Validated Booking Input */}
        <div className="grid gap-5 lg:grid-cols-2">
          <DbxCard className="space-y-4 p-5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
                {isZh
                  ? "4. 4px 导视按钮与实时时刻表加载态"
                  : "4. 4px Wayfinding Buttons & Live Refresh"}
              </h2>
              <DbxButton variant="outline" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <TrainFront size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止刷新"
                      : "Stop Refresh"
                    : isZh
                      ? "模拟查票加载"
                      : "Simulate Search"}
                </span>
              </DbxButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <DbxButton variant="primary" loading={simLoading}>
                <span>
                  {simLoading
                    ? isZh
                      ? "查询实时余票…"
                      : "Searching Trains…"
                    : isZh
                      ? "搜索联程车次"
                      : "Search Connections"}
                </span>
              </DbxButton>
              <DbxButton variant="secondary">
                <span>{isZh ? "站台大屏" : "Departure Board"}</span>
              </DbxButton>
              <DbxButton variant="outline">
                <span>{isZh ? "电子车票" : "My Tickets"}</span>
              </DbxButton>
              <DbxButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </DbxButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--dbx-bg-elevated)",
                borderColor: "var(--dbx-border)",
                borderRadius: "var(--dbx-radius-sm)",
              }}
              className="space-y-2 border p-3.5"
            >
              {simLoading ? (
                <>
                  <DbxSkeleton className="h-4 w-2/3" />
                  <DbxSkeleton className="h-3 w-1/2" />
                </>
              ) : (
                <div className="dbx-tabular flex flex-wrap items-center justify-between gap-2 font-mono text-xs">
                  <span className="font-bold text-[var(--dbx-ink)]">
                    14:28 Frankfurt Hbf → 17:42 München Hbf
                  </span>
                  <DbxDelayBadge delayMin={0} locale={locale} />
                </div>
              )}
            </div>
          </DbxCard>

          <DbxCard className="space-y-4 p-5">
            <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
              {isZh ? "5. 电子票号校验与推送开关" : "5. Booking Reference Validation & Toggle"}
            </h2>
            <DbxTextField
              id="dbx-prim-ref"
              label={isZh ? "欧陆铁路订单号" : "EuroRail Booking Code"}
              value={bookingRef}
              onChange={(e) => setBookingRef(e.target.value.toUpperCase())}
              placeholder="ER-884210"
              error={
                refInvalid
                  ? isZh
                    ? "订单号格式错误：请输入 ER- 加六位数字（如 ER-884210）。"
                    : "Invalid booking code: enter ER- followed by 6 digits (e.g. ER-884210)."
                  : null
              }
              hint={
                isZh
                  ? '编辑订单号格式即可实时验证 aria-invalid 与 role="alert"'
                  : 'Modify format to trigger aria-invalid and role="alert"'
              }
            />

            <div
              style={{
                backgroundColor: "var(--dbx-bg-elevated)",
                borderColor: "var(--dbx-border)",
                borderRadius: "var(--dbx-radius-sm)",
              }}
              className="flex items-center justify-between gap-3 border p-3.5"
            >
              <div className="min-w-0">
                <div className="text-xs font-bold text-[var(--dbx-ink)]">
                  {isZh ? "站台变更与晚点即时推送" : "Instant Platform & Delay Alerts"}
                </div>
                <div className="text-xs text-[var(--dbx-ink-muted)]">
                  {delayPush
                    ? isZh
                      ? "已启用 · 变更股道 Gl. 时立即提醒"
                      : "Active · Immediate push on platform reassignment"
                    : isZh
                      ? "已静默 · 仅在应用内查看"
                      : "Muted · In-app status updates only"}
                </div>
              </div>
              <DbxSwitch
                checked={delayPush}
                onChange={setDelayPush}
                label={isZh ? "站台变更与晚点即时推送" : "Instant Platform & Delay Alerts"}
              />
            </div>
          </DbxCard>
        </div>

        {/* 6. Civic Motion Scale */}
        <DbxCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm font-bold text-[var(--dbx-ink)]">
              {isZh
                ? "6. 导视动效节拍 (150ms / 280ms)"
                : "6. Civic Wayfinding Motion (150ms / 280ms)"}
            </h2>
            <div className="flex items-center gap-2">
              <DbxButton variant="primary" size="sm" onClick={runTransitMotion}>
                <Play size={12} />
                <span>{isZh ? "运行测试" : "Run Track"}</span>
              </DbxButton>
              <DbxButton variant="outline" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </DbxButton>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-2">
            {[
              { name: "Fast Snap (--dbx-dur-fast · 150ms)", ms: 150, fill: "var(--dbx-pulse-bar)" },
              {
                name: "Journey Reveal (--dbx-dur-slide · 280ms)",
                ms: 280,
                fill: "var(--dbx-platform-bg)",
              },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--dbx-bg-elevated)",
                  borderColor: "var(--dbx-border)",
                  borderRadius: "var(--dbx-radius-sm)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-bold text-[var(--dbx-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--dbx-ink-muted)]">{track.ms}ms</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--dbx-bg-subtle)",
                    borderRadius: "var(--dbx-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.fill,
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 3}ms`,
                      transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--dbx-ink-muted)]">
            <Check size={14} className="text-[var(--dbx-ontime-ink)]" />
            <span>
              {isZh
                ? "所有发车时刻、+min 晚点数字、Gl. 站台编号与车厢区段 A–F 保持严格等宽静止。"
                : "Departure clocks, +min deltas, Gl. platform badges, and A-F sectors stay strictly stationary."}
            </span>
          </div>
        </DbxCard>
      </div>
    </div>
  );
}
