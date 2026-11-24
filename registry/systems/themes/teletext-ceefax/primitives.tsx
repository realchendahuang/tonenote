import {
  AlertCircle,
  Antenna,
  ChevronLeft,
  ChevronRight,
  Clock,
  CloudSun,
  Hash,
  Pause,
  Play,
  Radio,
  RefreshCw,
  Search,
  Subtitles,
  Tv,
  Zap,
} from "lucide-react";
import * as React from "react";

export type TtxLocale = "zh" | "en";
export type TtxIconSize = "xs" | "sm" | "md" | "lg";

export interface TtxFastextKey {
  label: string;
  page?: string;
  onClick: () => void;
}

export interface TtxRegionWeather {
  code: string;
  name: { zh: string; en: string };
  temp: string;
  sky: { zh: string; en: string };
  wind: string;
  x: number;
  y: number;
}

export const TELEFAX_WEATHER_REGIONS: TtxRegionWeather[] = [
  {
    code: "EDI",
    name: { zh: "爱丁堡 / 北区", en: "EDINBURGH / NORTH" },
    temp: "09C",
    sky: { zh: "阵雨转多云", en: "BRIGHT SPELLS & SHOWERS" },
    wind: "NW 18KT",
    x: 108,
    y: 36,
  },
  {
    code: "BEL",
    name: { zh: "贝尔法斯特 / 西区", en: "BELFAST / WEST" },
    temp: "11C",
    sky: { zh: "西风多云", en: "BREEZY OVERCAST" },
    wind: "W 21KT",
    x: 68,
    y: 68,
  },
  {
    code: "MAN",
    name: { zh: "曼彻斯特 / 中区", en: "MANCHESTER / MIDLANDS" },
    temp: "12C",
    sky: { zh: "间歇阳光", en: "SCATTERED CLOUD" },
    wind: "SW 14KT",
    x: 112,
    y: 84,
  },
  {
    code: "LDN",
    name: { zh: "伦敦 / 东南区", en: "LONDON / SOUTH EAST" },
    temp: "15C",
    sky: { zh: "晴朗微风", en: "FAIR & DRY" },
    wind: "SW 10KT",
    x: 138,
    y: 120,
  },
  {
    code: "PLY",
    name: { zh: "普利茅斯 / 海岸", en: "PLYMOUTH / COAST" },
    temp: "14C",
    sky: { zh: "海雾渐散", en: "COASTAL MIST CLEARING" },
    wind: "S 16KT",
    x: 92,
    y: 132,
  },
];

/**
 * Clean-room 2x3 Block-Mosaic TELEFAX 800 Broadcast Emblem.
 */
export function TelefaxLogoMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={className} aria-hidden="true">
      <rect width="28" height="28" fill="var(--ttx-blue-fill)" />
      <rect x="3" y="3" width="6" height="6" fill="var(--ttx-yellow-fill)" />
      <rect x="11" y="3" width="6" height="6" fill="var(--ttx-yellow-fill)" />
      <rect x="19" y="3" width="6" height="6" fill="var(--ttx-cyan-fill)" />
      <rect x="3" y="11" width="6" height="6" fill="var(--ttx-cyan-fill)" />
      <rect x="11" y="11" width="6" height="6" fill="var(--ttx-yellow-fill)" />
      <rect x="19" y="11" width="6" height="6" fill="var(--ttx-green-fill)" />
      <rect x="3" y="19" width="6" height="6" fill="var(--ttx-red-fill)" />
      <rect x="11" y="19" width="6" height="6" fill="var(--ttx-green-fill)" />
      <rect x="19" y="19" width="6" height="6" fill="var(--ttx-yellow-fill)" />
    </svg>
  );
}

const TTX_ICON_SPEC: Record<TtxIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 2 },
};

export function TtxIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: TtxIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = TTX_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Stepped 8-Bit Block Seek Loader (honors prefers-reduced-motion).
 */
export function TtxLoader({
  size = "sm",
  pageCode = "P---",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  pageCode?: string;
  label?: string;
  className?: string;
}) {
  const trackW = size === "xs" ? "w-10" : size === "md" ? "w-24" : "w-16";
  const trackH = size === "xs" ? "h-2" : "h-2.5";

  return (
    <span
      role="status"
      aria-live="polite"
      className={`ttx-mono inline-flex items-center gap-2 text-xs font-bold uppercase text-[var(--ttx-green)] ${className}`}
    >
      <span className="ttx-pixel text-[10px] text-[var(--ttx-yellow)]">{pageCode}</span>
      <span
        style={{
          borderColor: "var(--ttx-rule-strong)",
          backgroundColor: "var(--ttx-bg)",
        }}
        className={`relative inline-block overflow-hidden border ${trackW} ${trackH}`}
        aria-hidden="true"
      >
        <span
          style={{ backgroundColor: "var(--ttx-green-fill)" }}
          className="ttx-block-seek absolute inset-y-0 left-0 w-2/5"
        />
      </span>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

export interface TtxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "yellow" | "cyan" | "green" | "magenta" | "red" | "blue" | "outline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function TtxButton({
  variant = "yellow",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: TtxButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-2.5 text-[11px] tracking-[0.06em]"
      : "h-9 px-3.5 text-xs tracking-[0.06em]";

  const variantStyles: Record<NonNullable<TtxButtonProps["variant"]>, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--ttx-yellow-fill)",
      borderColor: "var(--ttx-yellow-fill)",
      color: "var(--ttx-on-yellow)",
    },
    cyan: {
      backgroundColor: "var(--ttx-cyan-fill)",
      borderColor: "var(--ttx-cyan-fill)",
      color: "var(--ttx-on-cyan)",
    },
    green: {
      backgroundColor: "var(--ttx-green-fill)",
      borderColor: "var(--ttx-green-fill)",
      color: "var(--ttx-on-green)",
    },
    magenta: {
      backgroundColor: "var(--ttx-magenta-fill)",
      borderColor: "var(--ttx-magenta-fill)",
      color: "var(--ttx-on-magenta)",
    },
    red: {
      backgroundColor: "var(--ttx-red-fill)",
      borderColor: "var(--ttx-red-fill)",
      color: "var(--ttx-on-red)",
    },
    blue: {
      backgroundColor: "var(--ttx-blue-fill)",
      borderColor: "var(--ttx-blue-fill)",
      color: "var(--ttx-on-blue)",
    },
    outline: {
      backgroundColor: "transparent",
      borderColor: "var(--ttx-rule-strong)",
      color: "var(--ttx-ink)",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ ...variantStyles[variant], borderRadius: "var(--ttx-radius)" }}
      className={[
        "ttx-step ttx-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 border font-bold uppercase whitespace-nowrap",
        "hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttx-yellow)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <TtxLoader size="xs" pageCode="SEEK" /> : null}
      {children}
    </button>
  );
}

export interface TtxInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  prefixCode?: string;
}

export function TtxInput({
  id,
  label,
  error,
  hint,
  prefixCode,
  className = "",
  ...props
}: TtxInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="ttx-mono mb-1 block text-[11px] font-bold tracking-[0.08em] uppercase text-[var(--ttx-cyan)]"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          borderColor: error ? "var(--ttx-red)" : "var(--ttx-rule-strong)",
          backgroundColor: "var(--ttx-bg-elevated)",
          borderRadius: "var(--ttx-radius)",
        }}
        className="flex items-center border-2 focus-within:border-[var(--ttx-yellow)]"
      >
        {prefixCode ? (
          <span
            style={{
              backgroundColor: "var(--ttx-blue-fill)",
              color: "var(--ttx-on-blue)",
            }}
            className="ttx-pixel shrink-0 px-2.5 py-2 text-[11px] font-bold uppercase"
          >
            {prefixCode}
          </span>
        ) : null}
        <input
          id={inputId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errorId : hint ? hintId : undefined}
          style={{
            backgroundColor: "transparent",
            color: "var(--ttx-ink)",
            borderRadius: "var(--ttx-radius)",
          }}
          className={[
            "ttx-mono h-9 w-full min-w-0 px-2.5 text-xs font-medium placeholder:text-[var(--ttx-ink-muted)]",
            "focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[var(--ttx-yellow)]",
            "disabled:cursor-not-allowed disabled:opacity-45",
            className,
          ].join(" ")}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="ttx-mono mt-1 inline-flex items-start gap-1.5 text-[11px] font-bold text-[var(--ttx-red)]"
        >
          <TtxIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="ttx-mono mt-1 text-[10px] text-[var(--ttx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function TtxBadge({
  children,
  tone = "yellow",
  flash = false,
  className = "",
}: {
  children: React.ReactNode;
  tone?: "yellow" | "cyan" | "green" | "magenta" | "red" | "blue" | "muted";
  flash?: boolean;
  className?: string;
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    yellow: {
      backgroundColor: "var(--ttx-yellow-fill)",
      color: "var(--ttx-on-yellow)",
      borderColor: "var(--ttx-yellow-fill)",
    },
    cyan: {
      backgroundColor: "var(--ttx-cyan-fill)",
      color: "var(--ttx-on-cyan)",
      borderColor: "var(--ttx-cyan-fill)",
    },
    green: {
      backgroundColor: "var(--ttx-green-fill)",
      color: "var(--ttx-on-green)",
      borderColor: "var(--ttx-green-fill)",
    },
    magenta: {
      backgroundColor: "var(--ttx-magenta-fill)",
      color: "var(--ttx-on-magenta)",
      borderColor: "var(--ttx-magenta-fill)",
    },
    red: {
      backgroundColor: "var(--ttx-red-fill)",
      color: "var(--ttx-on-red)",
      borderColor: "var(--ttx-red-fill)",
    },
    blue: {
      backgroundColor: "var(--ttx-blue-fill)",
      color: "var(--ttx-on-blue)",
      borderColor: "var(--ttx-blue-fill)",
    },
    muted: {
      backgroundColor: "var(--ttx-bg-surface)",
      color: "var(--ttx-ink-secondary)",
      borderColor: "var(--ttx-rule-strong)",
    },
  };

  return (
    <span
      style={{ ...styles[tone], borderRadius: "var(--ttx-radius)" }}
      className={[
        "ttx-mono inline-flex items-center gap-1 border px-1.5 py-0.5 text-[10px] font-bold tracking-[0.06em] uppercase",
        flash ? "ttx-flash-code" : "",
        className,
      ].join(" ")}
    >
      {children}
    </span>
  );
}

export function TtxToggle({
  checked,
  onChange,
  label,
  description,
  disabled = false,
  className = "",
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
  className?: string;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--ttx-bg-surface)",
        borderColor: "var(--ttx-rule)",
      }}
      className={`flex items-center justify-between gap-3 border-2 px-3 py-2 ${className}`}
    >
      <div className="min-w-0">
        <div className="ttx-mono text-xs font-bold text-[var(--ttx-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-[11px] text-[var(--ttx-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--ttx-green-fill)" : "var(--ttx-bg-elevated)",
          borderColor: checked ? "var(--ttx-green-fill)" : "var(--ttx-rule-strong)",
          color: checked ? "var(--ttx-on-green)" : "var(--ttx-ink-muted)",
        }}
        className="ttx-step ttx-pixel inline-flex h-8 w-16 shrink-0 cursor-pointer items-center justify-center border-2 text-[10px] font-bold uppercase focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttx-yellow)] disabled:cursor-not-allowed disabled:opacity-45"
      >
        {checked ? "ON" : "OFF"}
      </button>
    </div>
  );
}

/**
 * Iconic 1980s Teletext P100 Top Broadcast Header with Interactive 3-Digit Page Jump.
 */
export function TtxHeaderBar({
  pageNumber = "100",
  sectionLabel = "TELEFAX 800",
  clockText = "MON 23 NOV 16:42:08",
  onJumpPage,
  locale = "zh",
  className = "",
}: {
  pageNumber?: string;
  sectionLabel?: string;
  clockText?: string;
  onJumpPage?: (page: string) => void;
  locale?: TtxLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  const [jumpInput, setJumpInput] = React.useState(pageNumber);
  const inputId = React.useId();

  React.useEffect(() => {
    setJumpInput(pageNumber);
  }, [pageNumber]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = jumpInput.replace(/\D/g, "").slice(0, 3);
    if (digits.length === 3 && onJumpPage) {
      onJumpPage(digits);
    }
  };

  return (
    <header
      style={{
        backgroundColor: "var(--ttx-bg-surface)",
        borderColor: "var(--ttx-rule-strong)",
      }}
      className={`border-b-2 px-3 py-2 ${className}`}
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2">
          <TelefaxLogoMark className="h-6 w-6 shrink-0" />
          <span
            style={{
              backgroundColor: "var(--ttx-yellow-fill)",
              color: "var(--ttx-on-yellow)",
            }}
            className="ttx-pixel px-2 py-0.5 text-xs font-bold"
          >
            P{pageNumber}
          </span>
          <span className="ttx-pixel truncate text-xs font-bold text-[var(--ttx-ink)]">
            {sectionLabel}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {onJumpPage ? (
            <form onSubmit={handleSubmit} className="flex items-center gap-1">
              <label htmlFor={inputId} className="sr-only">
                {isZh ? "输入三位电文页码" : "Enter 3-digit Teletext page"}
              </label>
              <span className="ttx-mono text-[11px] font-bold text-[var(--ttx-cyan)]">P</span>
              <input
                id={inputId}
                value={jumpInput}
                maxLength={3}
                inputMode="numeric"
                onChange={(e) => setJumpInput(e.target.value.replace(/\D/g, "").slice(0, 3))}
                style={{
                  backgroundColor: "var(--ttx-bg-elevated)",
                  borderColor: "var(--ttx-rule-strong)",
                  color: "var(--ttx-yellow)",
                }}
                className="ttx-pixel h-7 w-14 border-2 px-1.5 text-center text-xs font-bold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttx-yellow)]"
              />
              <TtxButton type="submit" variant="cyan" size="sm" className="h-7 px-2 text-[10px]">
                {isZh ? "跳页" : "GO"}
              </TtxButton>
            </form>
          ) : null}
          <span className="ttx-mono inline-flex items-center gap-1 text-[11px] font-bold text-[var(--ttx-green)]">
            <TtxIcon icon={Clock} size="xs" />
            <span>{clockText}</span>
          </span>
        </div>
      </div>
    </header>
  );
}

/**
 * Classic Double-Height Block-Mosaic Teletext Header Banner.
 */
export function TtxMosaicBanner({
  title,
  subtitle,
  pageCode,
  tone = "blue",
  className = "",
}: {
  title: string;
  subtitle?: string;
  pageCode?: string;
  tone?: "blue" | "red" | "green" | "magenta";
  className?: string;
}) {
  const bgMap = {
    blue: { bg: "var(--ttx-blue-fill)", fg: "var(--ttx-on-blue)" },
    red: { bg: "var(--ttx-red-fill)", fg: "var(--ttx-on-red)" },
    green: { bg: "var(--ttx-green-fill)", fg: "var(--ttx-on-green)" },
    magenta: { bg: "var(--ttx-magenta-fill)", fg: "var(--ttx-on-magenta)" },
  }[tone];

  return (
    <div
      style={{
        backgroundColor: bgMap.bg,
        borderColor: bgMap.bg,
        color: bgMap.fg,
      }}
      className={`flex items-stretch border-2 ${className}`}
    >
      <div className="ttx-mosaic-strip hidden w-5 shrink-0 sm:block" aria-hidden="true" />
      <div className="flex min-w-0 flex-1 flex-wrap items-center justify-between gap-2 px-3 py-2.5 sm:px-4">
        <div className="min-w-0">
          <h2 className="ttx-pixel text-lg leading-tight font-bold tracking-[0.06em] uppercase sm:text-xl">
            {title}
          </h2>
          {subtitle ? (
            <p className="ttx-mono mt-1 text-[11px] font-bold tracking-[0.06em] uppercase opacity-95">
              {subtitle}
            </p>
          ) : null}
        </div>
        {pageCode ? (
          <span
            style={{
              backgroundColor: "var(--ttx-yellow-fill)",
              color: "var(--ttx-on-yellow)",
            }}
            className="ttx-pixel shrink-0 px-2.5 py-1 text-xs font-bold"
          >
            {pageCode}
          </span>
        ) : null}
      </div>
      <div className="ttx-mosaic-strip hidden w-5 shrink-0 sm:block" aria-hidden="true" />
    </div>
  );
}

/**
 * Iconic 4-Color Fastext Remote-Control Footer Bar (RED / GREEN / YELLOW / BLUE).
 */
export function TtxFastextBar({
  red,
  green,
  yellow,
  blue,
  className = "",
}: {
  red: TtxFastextKey;
  green: TtxFastextKey;
  yellow: TtxFastextKey;
  blue: TtxFastextKey;
  className?: string;
}) {
  const keys = [
    { key: "red", item: red, bg: "var(--ttx-red-fill)", fg: "var(--ttx-on-red)" },
    { key: "green", item: green, bg: "var(--ttx-green-fill)", fg: "var(--ttx-on-green)" },
    { key: "yellow", item: yellow, bg: "var(--ttx-yellow-fill)", fg: "var(--ttx-on-yellow)" },
    { key: "blue", item: blue, bg: "var(--ttx-blue-fill)", fg: "var(--ttx-on-blue)" },
  ];

  return (
    <nav
      aria-label="Fastext navigation"
      style={{
        backgroundColor: "var(--ttx-bg-surface)",
        borderColor: "var(--ttx-rule-strong)",
      }}
      className={`grid grid-cols-2 gap-1.5 border-2 p-1.5 sm:grid-cols-4 ${className}`}
    >
      {keys.map(({ key, item, bg, fg }) => (
        <button
          key={key}
          type="button"
          onClick={item.onClick}
          style={{ backgroundColor: bg, color: fg }}
          className="ttx-step ttx-pixel flex min-w-0 cursor-pointer items-center justify-between gap-1 px-2.5 py-2 text-[10px] font-bold tracking-[0.04em] uppercase hover:brightness-95 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ttx-yellow)]"
        >
          <span className="truncate">{item.label}</span>
          {item.page ? <span className="shrink-0 opacity-90">{item.page}</span> : null}
        </button>
      ))}
    </nav>
  );
}

/**
 * Classic Multi-Subpage Carousel Bar (e.g. 1/3 + HOLD switch).
 */
export function TtxCarouselSubpage({
  current,
  total,
  onPrev,
  onNext,
  held = false,
  onToggleHold,
  locale = "zh",
  className = "",
}: {
  current: number;
  total: number;
  onPrev: () => void;
  onNext: () => void;
  held?: boolean;
  onToggleHold?: () => void;
  locale?: TtxLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        backgroundColor: "var(--ttx-bg-surface)",
        borderColor: "var(--ttx-rule)",
      }}
      className={`ttx-mono flex flex-wrap items-center justify-between gap-2 border-2 px-3 py-1.5 text-xs ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="font-bold text-[var(--ttx-cyan)]">
          {isZh ? "子页轮播" : "SUBPAGE"} {current}/{total}
        </span>
        {onToggleHold ? (
          <TtxButton
            variant={held ? "magenta" : "outline"}
            size="sm"
            onClick={onToggleHold}
            className="h-7 px-2 text-[10px]"
          >
            <TtxIcon icon={held ? Play : Pause} size="xs" />
            <span>{held ? (isZh ? "已锁定 HOLD" : "HELD") : isZh ? "定格 HOLD" : "HOLD"}</span>
          </TtxButton>
        ) : null}
      </div>
      <div className="flex items-center gap-1.5">
        <TtxButton variant="outline" size="sm" onClick={onPrev} className="h-7 px-2">
          <TtxIcon icon={ChevronLeft} size="xs" />
          <span>{isZh ? "上一页" : "PREV"}</span>
        </TtxButton>
        <TtxButton variant="yellow" size="sm" onClick={onNext} className="h-7 px-2">
          <span>{isZh ? "下一页" : "NEXT"}</span>
          <TtxIcon icon={ChevronRight} size="xs" />
        </TtxButton>
      </div>
    </div>
  );
}

/**
 * Clean-room 1980s Block-Mosaic SVG Regional Weather & Signal Coverage Map.
 */
export function TtxPixelWeatherMap({
  selectedCode = "LDN",
  onSelectRegion,
  locale = "zh",
  className = "",
}: {
  selectedCode?: string;
  onSelectRegion?: (region: TtxRegionWeather) => void;
  locale?: TtxLocale;
  className?: string;
}) {
  const isZh = locale === "zh";
  const active =
    TELEFAX_WEATHER_REGIONS.find((r) => r.code === selectedCode) ?? TELEFAX_WEATHER_REGIONS[3];

  // Block-mosaic landmass grid rects (12x12 pixel cells — strictly orthogonal!)
  const landBlocks: Array<[number, number, number, number]> = [
    [96, 16, 36, 24],
    [84, 40, 48, 24],
    [52, 56, 28, 24],
    [96, 64, 44, 36],
    [88, 100, 68, 24],
    [76, 124, 72, 18],
  ];

  return (
    <div className={`min-w-0 space-y-2.5 ${className}`}>
      <div
        style={{
          backgroundColor: "var(--ttx-bg)",
          borderColor: "var(--ttx-rule-strong)",
        }}
        className="border-2 p-2.5"
      >
        <svg viewBox="0 0 220 160" fill="none" className="block h-auto w-full">
          {/* Ocean Raster Field */}
          <rect x="0" y="0" width="220" height="160" fill="var(--ttx-blue-soft)" />

          {/* Block-Mosaic Landmass */}
          {landBlocks.map(([x, y, w, h], idx) => (
            <rect
              key={idx}
              x={x}
              y={y}
              width={w}
              height={h}
              fill="var(--ttx-green-fill)"
              opacity="0.88"
            />
          ))}

          {/* Clickable Regional Broadcast Weather Stations */}
          {TELEFAX_WEATHER_REGIONS.map((reg) => {
            const isSel = reg.code === active.code;
            return (
              <g key={reg.code} onClick={() => onSelectRegion?.(reg)} className="cursor-pointer">
                <rect
                  x={reg.x - 16}
                  y={reg.y - 10}
                  width="38"
                  height="18"
                  fill={isSel ? "var(--ttx-yellow-fill)" : "var(--ttx-bg)"}
                  stroke={isSel ? "var(--ttx-red-fill)" : "var(--ttx-cyan-fill)"}
                  strokeWidth="2"
                />
                <text
                  x={reg.x + 3}
                  y={reg.y + 2}
                  textAnchor="middle"
                  fill={isSel ? "var(--ttx-on-yellow)" : "var(--ttx-yellow)"}
                  fontSize="8.5"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  {reg.code} {reg.temp}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <div
        style={{
          backgroundColor: "var(--ttx-bg-surface)",
          borderColor: "var(--ttx-rule-strong)",
        }}
        className="ttx-mono grid grid-cols-1 gap-2 border-2 p-2.5 text-xs sm:grid-cols-3"
      >
        <div>
          <span className="block text-[10px] text-[var(--ttx-cyan)]">
            {isZh ? "发射区 STATION" : "STATION"}
          </span>
          <strong className="text-[var(--ttx-yellow)]">
            {isZh ? active.name.zh : active.name.en}
          </strong>
        </div>
        <div>
          <span className="block text-[10px] text-[var(--ttx-cyan)]">
            {isZh ? "气温与天气" : "TEMP / OUTLOOK"}
          </span>
          <strong className="text-[var(--ttx-ink)]">
            {active.temp} · {isZh ? active.sky.zh : active.sky.en}
          </strong>
        </div>
        <div>
          <span className="block text-[10px] text-[var(--ttx-cyan)]">
            {isZh ? "风向风速 WIND" : "WIND"}
          </span>
          <strong className="text-[var(--ttx-green)]">{active.wind}</strong>
        </div>
      </div>
    </div>
  );
}

/**
 * Default Export: Bilingual 7-State 1980s Teletext Primitives Lab.
 */
export default function TeletextCeefaxPrimitivesDemo({ locale = "zh" }: { locale?: TtxLocale }) {
  const isZh = locale === "zh";
  const [page, setPage] = React.useState("100");
  const [scanlines, setScanlines] = React.useState(true);
  const [subpage, setSubpage] = React.useState(1);
  const [held, setHeld] = React.useState(false);
  const [regionCode, setRegionCode] = React.useState("LDN");
  const [callsign, setCallsign] = React.useState("TX-800");
  const [pageQuery, setPageQuery] = React.useState("999");
  const [pageError, setPageError] = React.useState<string | undefined>(
    isZh
      ? "错误态演示：页码必须在 P100 至 P899 广播区间内"
      : "ERROR STATE: PAGE MUST BE BETWEEN P100 AND P899"
  );

  const eightColors = [
    {
      name: "YELLOW",
      token: "--ttx-yellow-fill",
      fg: "--ttx-on-yellow",
      role: isZh ? "头条/页码" : "HEADLINES",
    },
    {
      name: "CYAN",
      token: "--ttx-cyan-fill",
      fg: "--ttx-on-cyan",
      role: isZh ? "目录/副题" : "SUBHEADS",
    },
    {
      name: "GREEN",
      token: "--ttx-green-fill",
      fg: "--ttx-on-green",
      role: isZh ? "报时/行情" : "CLOCK/CITY",
    },
    {
      name: "MAGENTA",
      token: "--ttx-magenta-fill",
      fg: "--ttx-on-magenta",
      role: isZh ? "特别快报" : "ALERTS",
    },
    {
      name: "RED",
      token: "--ttx-red-fill",
      fg: "--ttx-on-red",
      role: isZh ? "突发/报错" : "BREAKING",
    },
    {
      name: "BLUE",
      token: "--ttx-blue-fill",
      fg: "--ttx-on-blue",
      role: isZh ? "标题横幅" : "HEADER BAND",
    },
  ];

  const iconsList = [
    { icon: Tv, name: "Broadcast" },
    { icon: Antenna, name: "Signal" },
    { icon: Radio, name: "Carousel" },
    { icon: Hash, name: "PageNo" },
    { icon: CloudSun, name: "Weather" },
    { icon: Subtitles, name: "P888 Subs" },
    { icon: Zap, name: "Flash" },
    { icon: Clock, name: "PAL Clock" },
  ];

  return (
    <div
      className={`ttx-root min-h-full w-full overflow-x-hidden ${scanlines ? "ttx-scanlines" : ""}`}
    >
      <TtxHeaderBar
        pageNumber={page}
        sectionLabel={isZh ? "电文广播 800 · 原语实验室" : "TELEFAX 800 · PRIMITIVES LAB"}
        onJumpPage={(p) => setPage(p)}
        locale={locale}
      />

      <div className="mx-auto max-w-6xl space-y-4 p-3 sm:p-5">
        <TtxMosaicBanner
          title={isZh ? "TELEFAX 800 原语实验室" : "TELEFAX 800 PRIMITIVES LAB"}
          subtitle={
            isZh
              ? "8 色电文广播调色板 · P100 跳页报头 · 块状马赛克 · 四色 Fastext 遥控键"
              : "8-COLOR BROADCAST PALETTE · P100 JUMP HEADER · BLOCK MOSAICS · FASTEXT KEYS"
          }
          pageCode={`P${page}`}
          tone="blue"
        />

        {/* 8-Color Teletext Palette Swatches */}
        <section className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {eightColors.map((sw) => (
            <div
              key={sw.name}
              style={{
                backgroundColor: `var(${sw.token})`,
                color: `var(${sw.fg})`,
              }}
              className="ttx-mono min-w-0 p-2.5 font-bold"
            >
              <div className="ttx-pixel text-xs">{sw.name}</div>
              <div className="mt-1 text-[10px] opacity-90">{sw.role}</div>
            </div>
          ))}
        </section>

        {/* 7-State Interactive Boundary Lab */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-3 border-2 p-3.5"
          >
            <div className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
              {isZh ? "01 / 七态按键与寻址加载" : "01 / 7-STATE KEYS & PAGE SEEK"}
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <TtxButton variant="yellow" onClick={() => setPage("100")}>
                P100 INDEX
              </TtxButton>
              <TtxButton variant="cyan" onClick={() => setPage("200")}>
                P200 CITY
              </TtxButton>
              <TtxButton variant="green" onClick={() => setPage("300")}>
                P300 SPORT
              </TtxButton>
              <TtxButton variant="red" onClick={() => setPage("101")}>
                P101 FLASH
              </TtxButton>
              <TtxButton variant="blue" loading>
                {isZh ? "寻页中" : "SEEKING"}
              </TtxButton>
              <TtxButton variant="outline" disabled>
                {isZh ? "频道停播" : "OFF-AIR"}
              </TtxButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <TtxBadge tone="red" flash>
                FLASH · LIVE
              </TtxBadge>
              <TtxBadge tone="yellow">P100</TtxBadge>
              <TtxBadge tone="cyan">40X24</TtxBadge>
              <TtxBadge tone="green">PAL 50HZ</TtxBadge>
              <TtxBadge tone="magenta">P888 SUBS</TtxBadge>
            </div>

            <TtxLoader
              size="md"
              pageCode={`P${page}`}
              label={isZh ? "正在扫描场消隐电文数据包..." : "SCANNING VBI TELETEXT CAROUSEL..."}
            />

            <TtxCarouselSubpage
              current={subpage}
              total={3}
              held={held}
              onToggleHold={() => setHeld((h) => !h)}
              onPrev={() => setSubpage((s) => (s === 1 ? 3 : s - 1))}
              onNext={() => setSubpage((s) => (s === 3 ? 1 : s + 1))}
              locale={locale}
            />
          </section>

          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-3 border-2 p-3.5"
          >
            <div className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
              {isZh ? "02 / 表单校验、开关与空态复位" : "02 / VALIDATION, SWITCH & EMPTY RECOVERY"}
            </div>

            <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
              <TtxInput
                label={isZh ? "播控台呼号" : "TX CALLSIGN"}
                prefixCode="TX"
                value={callsign}
                onChange={(e) => setCallsign(e.target.value)}
                hint="TELEFAX 800 UPLINK"
              />
              <TtxInput
                label={isZh ? "禁用备份发射机" : "LOCKED BACKUP TX"}
                prefixCode="BK"
                value="TX-BACKUP-02"
                disabled
                readOnly
              />
            </div>

            <TtxInput
              label={isZh ? "电文页码校验 (P100-P899)" : "PAGE RANGE CHECK (P100-P899)"}
              prefixCode="P"
              value={pageQuery}
              error={pageError}
              onChange={(e) => {
                const v = e.target.value;
                setPageQuery(v);
                const num = Number(v);
                if (!/^\d{3}$/.test(v) || num < 100 || num > 899) {
                  setPageError(
                    isZh
                      ? "请输入 100–899 之间的三位有效广播页码"
                      : "ENTER A VALID 3-DIGIT PAGE BETWEEN 100 AND 899"
                  );
                } else {
                  setPageError(undefined);
                }
              }}
            />

            <TtxToggle
              checked={scanlines}
              onChange={setScanlines}
              label={isZh ? "CRT 水平扫描线纹理" : "CRT Horizontal Scanlines"}
              description={
                isZh
                  ? "模拟 1980 年代 PAL 隔行显像管光栅质感"
                  : "Subtle 1980s PAL CRT raster texture"
              }
            />
          </section>
        </div>

        {/* Pixel Weather Map + 2px Icon Matrix & Empty Recovery */}
        <div className="grid grid-cols-1 gap-4 lg:grid-cols-12">
          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-2.5 border-2 p-3.5 lg:col-span-7"
          >
            <div className="ttx-pixel flex items-center justify-between gap-2 text-xs font-bold text-[var(--ttx-yellow)]">
              <span>
                {isZh ? "03 / P400 块状像素气象图" : "03 / P400 BLOCK-MOSAIC WEATHER MAP"}
              </span>
              <span className="text-[var(--ttx-cyan)]">{regionCode}</span>
            </div>
            <TtxPixelWeatherMap
              selectedCode={regionCode}
              onSelectRegion={(r) => setRegionCode(r.code)}
              locale={locale}
            />
          </section>

          <section
            style={{
              backgroundColor: "var(--ttx-bg-surface)",
              borderColor: "var(--ttx-rule-strong)",
            }}
            className="min-w-0 space-y-3 border-2 p-3.5 lg:col-span-5"
          >
            <div className="ttx-pixel text-xs font-bold text-[var(--ttx-yellow)]">
              {isZh ? "04 / 2.0px 广播图标与 P404 空态" : "04 / 2.0PX ICONS & P404 EMPTY"}
            </div>
            <div className="grid grid-cols-2 gap-2">
              {iconsList.map((ic) => (
                <div
                  key={ic.name}
                  style={{
                    backgroundColor: "var(--ttx-bg-elevated)",
                    borderColor: "var(--ttx-rule)",
                  }}
                  className="ttx-mono flex items-center gap-2 border px-2 py-1.5 text-[11px] font-bold text-[var(--ttx-cyan)]"
                >
                  <TtxIcon icon={ic.icon} size="sm" />
                  <span className="truncate">{ic.name}</span>
                </div>
              ))}
            </div>

            <div
              style={{
                backgroundColor: "var(--ttx-bg)",
                borderColor: "var(--ttx-red)",
              }}
              className="space-y-2 border-2 border-dashed p-3"
            >
              <div className="ttx-pixel flex items-center gap-1.5 text-xs font-bold text-[var(--ttx-red)]">
                <TtxIcon icon={Search} size="xs" />
                <span>P404 {isZh ? "轮播中无此页码" : "PAGE NOT IN CAROUSEL"}</span>
              </div>
              <p className="ttx-mono text-[11px] text-[var(--ttx-ink-muted)]">
                {isZh
                  ? "按黄色键或点击下方按钮立即返回 P100 主索引。"
                  : "Press Yellow or reset below to return immediately to P100 Main Index."}
              </p>
              <TtxButton variant="yellow" size="sm" onClick={() => setPage("100")}>
                <TtxIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "返回 P100 首页" : "RETURN TO P100"}</span>
              </TtxButton>
            </div>
          </section>
        </div>

        {/* Classic 4-Color Fastext Remote Bar */}
        <TtxFastextBar
          red={{
            label: isZh ? "突发 101" : "NEWS 101",
            page: "101",
            onClick: () => setPage("101"),
          }}
          green={{
            label: isZh ? "财经 200" : "CITY 200",
            page: "200",
            onClick: () => setPage("200"),
          }}
          yellow={{
            label: isZh ? "气象 400" : "WTHR 400",
            page: "400",
            onClick: () => setPage("400"),
          }}
          blue={{
            label: isZh ? "字幕 888" : "SUBS 888",
            page: "888",
            onClick: () => setPage("888"),
          }}
        />
      </div>
    </div>
  );
}
