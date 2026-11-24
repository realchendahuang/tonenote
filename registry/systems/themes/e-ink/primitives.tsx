import {
  BatteryCharging,
  BookOpen,
  Bookmark,
  Contrast,
  Eye,
  FileText,
  Grid,
  Layers,
  Moon,
  PenTool,
  RefreshCw,
  SlidersHorizontal,
  Sun,
  Type,
  WifiOff,
  Zap,
} from "lucide-react";
import * as React from "react";

type InkLocale = "zh" | "en";

/**
 * Clean-room monochrome E-Ink hardware mark (electrophoretic page sheet + ink capsule dot).
 */
export function EInkMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="20" height="20" stroke="currentColor" strokeWidth="1.75" />
      <line x1="6" y1="7" x2="14" y2="7" stroke="currentColor" strokeWidth="1.5" />
      <line x1="6" y1="11" x2="18" y2="11" stroke="currentColor" strokeWidth="1.5" />
      <line x1="6" y1="15" x2="12" y2="15" stroke="currentColor" strokeWidth="1.5" />
      <rect x="15" y="14" width="4" height="4" fill="currentColor" />
    </svg>
  );
}

/**
 * Calibrated 1.5px monochrome iconography for 300 PPI e-paper legibility.
 */
export type EInkIconSize = "xs" | "sm" | "md" | "lg";

const EINK_ICON_SPEC: Record<EInkIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function EInkIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: EInkIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = EINK_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Authentic 180ms E-Ink Full-Refresh Inversion Flash Container.
 * Increments of `refreshSignal` trigger a brief monochrome inversion blink (Regal GC16)
 * or crisp 45ms step redraw (Fast A2) when `flashEnabled` is true.
 */
export function EInkRefreshSurface({
  refreshSignal,
  flashEnabled = true,
  mode = "regal",
  className = "",
  style,
  children,
}: {
  refreshSignal: number;
  flashEnabled?: boolean;
  mode?: "regal" | "a2";
  className?: string;
  style?: React.CSSProperties;
  children: React.ReactNode;
}) {
  const [flashing, setFlashing] = React.useState(false);
  const prevSignal = React.useRef(refreshSignal);

  React.useEffect(() => {
    if (refreshSignal === prevSignal.current) return;
    prevSignal.current = refreshSignal;
    if (!flashEnabled) return;

    setFlashing(false);
    const raf = window.requestAnimationFrame(() => {
      setFlashing(true);
    });
    const duration = mode === "regal" ? 190 : 60;
    const timer = window.setTimeout(() => setFlashing(false), duration);
    return () => {
      window.cancelAnimationFrame(raf);
      window.clearTimeout(timer);
    };
  }, [refreshSignal, flashEnabled, mode]);

  const animClass = flashing ? (mode === "regal" ? "ink-refresh-flash" : "ink-refresh-a2") : "";

  return (
    <div style={style} className={`${animClass} ${className}`}>
      {children}
    </div>
  );
}

/**
 * Flat E-Paper Button: zero shadow, zero gradient, instant carbon-ink polarity inversion & stepped loading state.
 */
export interface EInkButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "ink" | "paper" | "subtle" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function EInkButton({
  variant = "paper",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  children,
  ...props
}: EInkButtonProps) {
  const sizeClass =
    size === "sm" ? "h-8 px-3 text-xs gap-1.5" : "h-10 px-4 text-xs sm:text-[13px] gap-1.5";

  const variantClass: Record<NonNullable<EInkButtonProps["variant"]>, string> = {
    ink: "border-[1.5px] border-[var(--ink-border)] bg-[var(--ink-primary)] text-[var(--ink-on-solid)] hover:bg-[var(--ink-page)] hover:text-[var(--ink-primary)]",
    paper:
      "border-[1.5px] border-[var(--ink-border)] bg-[var(--ink-page)] text-[var(--ink-primary)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-on-solid)]",
    subtle:
      "border border-[var(--ink-border-mid)] bg-[var(--ink-surface)] text-[var(--ink-primary)] hover:border-[var(--ink-border)] hover:bg-[var(--ink-primary)] hover:text-[var(--ink-on-solid)]",
    ghost:
      "border-b border-dashed border-[var(--ink-border-mid)] bg-transparent text-[var(--ink-primary)] hover:border-solid hover:border-[var(--ink-border)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "2px", boxShadow: "none" }}
      className={[
        "ink-snap inline-flex cursor-pointer select-none items-center justify-center font-medium whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-border)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantClass[variant],
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="ink-mono inline-flex items-center gap-0.5 text-[10px]">
          <span className="inline-block h-2 w-1.5 bg-current" />
          <span className="inline-block h-2 w-1.5 border border-current opacity-70" />
          <span className="inline-block h-2 w-1.5 border border-current opacity-40" />
        </span>
      ) : null}
      {children}
    </button>
  );
}

/**
 * Stepped 16-level monochrome E-Paper Loader (zero smooth spin or gradient).
 */
export function EInkLoader({
  label,
  step = 2,
  className = "",
}: {
  label?: string;
  step?: number;
  className?: string;
}) {
  return (
    <div
      role="status"
      aria-live="polite"
      className={`ink-frame-hair inline-flex items-center gap-2.5 px-3 py-2 text-xs text-[var(--ink-primary)] ${className}`}
    >
      <span aria-hidden="true" className="inline-flex items-center gap-1">
        {[0, 1, 2, 3].map((i) => (
          <span
            key={i}
            style={{
              borderColor: "var(--ink-border)",
              backgroundColor: i <= step ? "var(--ink-primary)" : "var(--ink-surface)",
            }}
            className="inline-block h-2.5 w-2.5 border"
          />
        ))}
      </span>
      {label ? <span className="ink-mono text-[11px] font-medium">{label}</span> : null}
    </div>
  );
}

/**
 * Flat monochrome E-Paper Input with focus-visible frame and strictly achromatic dashed alert.
 */
export interface EInkInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
}

export function EInkInput({ label, error, id, className = "", ...props }: EInkInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-error`;

  return (
    <div className="space-y-1.5">
      {label ? (
        <label
          htmlFor={inputId}
          className="ink-mono block text-[11px] font-semibold uppercase text-[var(--ink-primary)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          backgroundColor: error ? "var(--ink-highlight-bg)" : "var(--ink-page)",
          color: "var(--ink-primary)",
          borderStyle: error ? "dashed" : "solid",
        }}
        className={[
          "ink-frame ink-mono w-full px-3 py-2.5 text-xs outline-none",
          "focus:bg-[var(--ink-surface)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-border)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{
            borderColor: "var(--ink-border)",
            backgroundColor: "var(--ink-surface)",
          }}
          className="border-[1.5px] border-dashed px-2.5 py-1.5 text-[11px] font-medium text-[var(--ink-primary)]"
        >
          [!] {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Strict monochrome Badge (solid inverted, hairline outline, or 4x4 halftone dither).
 */
export function EInkBadge({
  tone = "outline",
  className = "",
  children,
}: {
  tone?: "ink" | "outline" | "dither";
  className?: string;
  children: React.ReactNode;
}) {
  const toneClass =
    tone === "ink"
      ? "border border-[var(--ink-border)] bg-[var(--ink-primary)] text-[var(--ink-on-solid)]"
      : tone === "dither"
        ? "ink-dither-light border border-[var(--ink-border)] text-[var(--ink-primary)]"
        : "border border-[var(--ink-border-mid)] bg-[var(--ink-page)] text-[var(--ink-primary)]";

  return (
    <span
      style={{ borderRadius: "2px", boxShadow: "none" }}
      className={`ink-mono inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-medium tracking-[0.03em] whitespace-nowrap ${toneClass} ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Monochrome Segmented Control with exposed 1.5px borders and instant inverted active tab.
 */
export function EInkSegmented<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: { value: T; label: string }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--ink-border)", borderRadius: "2px" }}
      className={`inline-flex max-w-full flex-wrap border-[1.5px] bg-[var(--ink-page)] ${className}`}
    >
      {options.map((opt, idx) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              borderLeft: idx > 0 ? "1px solid var(--ink-border-hair)" : undefined,
              boxShadow: "none",
            }}
            className={[
              "ink-snap inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-xs font-medium whitespace-nowrap",
              active
                ? "bg-[var(--ink-primary)] text-[var(--ink-on-solid)]"
                : "bg-transparent text-[var(--ink-primary)] hover:bg-[var(--ink-surface)]",
            ].join(" ")}
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Flat Hardware Switch: 1.5px carbon frame, sharp rectangular thumb, zero shadow or bounce.
 */
export function EInkSwitch({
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
        borderColor: "var(--ink-border)",
        backgroundColor: checked ? "var(--ink-primary)" : "var(--ink-page)",
        borderRadius: "2px",
        boxShadow: "none",
      }}
      className="ink-snap relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border-[1.5px] p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ink-border)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ink-on-solid)" : "var(--ink-primary)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
          borderRadius: "1px",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Authentic E-Reader Hardware Top Status Bar (battery endurance, airplane mode, refresh trigger).
 */
export function EInkStatusBar({
  locale = "zh",
  deviceLabel,
  battery = "94% · 41d",
  flashEnabled,
  onToggleFlash,
  onFullRefresh,
  refreshMode = "regal",
}: {
  locale?: InkLocale;
  deviceLabel?: string;
  battery?: string;
  flashEnabled: boolean;
  onToggleFlash?: () => void;
  onFullRefresh?: () => void;
  refreshMode?: "regal" | "a2";
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        backgroundColor: "var(--ink-surface)",
        borderColor: "var(--ink-border)",
      }}
      className="flex flex-wrap items-center justify-between gap-2 border-b-[1.5px] px-4 py-2 text-[11px]"
    >
      <div className="flex min-w-0 flex-wrap items-center gap-2.5">
        <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--ink-primary)]">
          <EInkMark className="h-4 w-4" />
          <span className="ink-mono uppercase tracking-[0.04em]">
            {deviceLabel ?? (isZh ? "CARTA 1300 · 300 PPI" : "CARTA 1300 · 300 PPI")}
          </span>
        </span>
        <span className="ink-mono hidden text-[var(--ink-muted)] sm:inline">
          {refreshMode === "regal"
            ? isZh
              ? "全刷模式 GC16"
              : "REGAL GC16"
            : isZh
              ? "极速模式 A2"
              : "FAST A2"}
        </span>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="ink-mono hidden items-center gap-1 text-[var(--ink-muted)] md:inline-flex">
          <EInkIcon icon={WifiOff} size="xs" />
          <span>{isZh ? "飞行模式" : "AIRPLANE"}</span>
        </span>
        <span className="ink-mono inline-flex items-center gap-1 text-[var(--ink-primary)]">
          <EInkIcon icon={BatteryCharging} size="xs" />
          <span>{battery}</span>
        </span>
        {onToggleFlash ? (
          <button
            type="button"
            onClick={onToggleFlash}
            style={{
              borderColor: "var(--ink-border)",
              backgroundColor: flashEnabled ? "var(--ink-primary)" : "var(--ink-page)",
              color: flashEnabled ? "var(--ink-on-solid)" : "var(--ink-primary)",
              borderRadius: "2px",
            }}
            className="ink-mono inline-flex cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap"
          >
            <EInkIcon icon={Contrast} size="xs" />
            <span>
              {isZh
                ? `翻页全刷: ${flashEnabled ? "开" : "关"}`
                : `FLASH: ${flashEnabled ? "ON" : "OFF"}`}
            </span>
          </button>
        ) : null}
        {onFullRefresh ? (
          <button
            type="button"
            onClick={onFullRefresh}
            style={{
              borderColor: "var(--ink-border)",
              backgroundColor: "var(--ink-page)",
              color: "var(--ink-primary)",
              borderRadius: "2px",
            }}
            className="ink-mono inline-flex cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[10px] font-medium whitespace-nowrap hover:bg-[var(--ink-primary)] hover:text-[var(--ink-on-solid)]"
          >
            <EInkIcon icon={RefreshCw} size="xs" />
            <span>{isZh ? "手动全刷" : "FULL REFRESH"}</span>
          </button>
        ) : null}
      </div>
    </div>
  );
}

/**
 * Clean-room Monochrome Dithered Book Cover / Botanical Geometric Plate (strictly grayscale SVG).
 */
export type EInkPlateKind = "horizon" | "compass" | "arch" | "leaves";

export function EInkBookPlate({
  kind,
  className = "h-24 w-20",
}: {
  kind: EInkPlateKind;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 80 104" fill="none" className={className} aria-hidden="true">
      <rect
        x="1"
        y="1"
        width="78"
        height="102"
        fill="var(--ink-page)"
        stroke="var(--ink-border)"
        strokeWidth="1.5"
      />
      <rect x="6" y="6" width="68" height="92" stroke="var(--ink-border-hair)" strokeWidth="1" />
      {kind === "horizon" && (
        <>
          <circle cx="40" cy="36" r="14" stroke="var(--ink-border)" strokeWidth="1.5" />
          <line x1="12" y1="54" x2="68" y2="54" stroke="var(--ink-border)" strokeWidth="1.5" />
          <line x1="16" y1="62" x2="64" y2="62" stroke="var(--ink-border-mid)" strokeWidth="1.25" />
          <line
            x1="22"
            y1="70"
            x2="58"
            y2="70"
            stroke="var(--ink-border-hair)"
            strokeWidth="1.25"
          />
          <rect x="28" y="80" width="24" height="5" fill="var(--ink-primary)" />
        </>
      )}
      {kind === "compass" && (
        <>
          <circle cx="40" cy="46" r="20" stroke="var(--ink-border)" strokeWidth="1.5" />
          <circle cx="40" cy="46" r="10" stroke="var(--ink-border-mid)" strokeWidth="1" />
          <polygon points="40,20 45,46 40,72 35,46" fill="var(--ink-primary)" />
          <line x1="16" y1="46" x2="64" y2="46" stroke="var(--ink-border)" strokeWidth="1" />
          <line x1="20" y1="84" x2="60" y2="84" stroke="var(--ink-border)" strokeWidth="1.5" />
        </>
      )}
      {kind === "arch" && (
        <>
          <path
            d="M20 74V42C20 31 29 22 40 22C51 22 60 31 60 42V74"
            stroke="var(--ink-border)"
            strokeWidth="1.75"
          />
          <path
            d="M28 74V44C28 37.4 33.4 32 40 32C46.6 32 52 37.4 52 44V74"
            fill="var(--ink-surface)"
            stroke="var(--ink-border-mid)"
            strokeWidth="1.25"
          />
          <line x1="14" y1="74" x2="66" y2="74" stroke="var(--ink-border)" strokeWidth="1.75" />
          <rect x="35" y="48" width="10" height="26" fill="var(--ink-primary)" />
        </>
      )}
      {kind === "leaves" && (
        <>
          <line x1="40" y1="20" x2="40" y2="82" stroke="var(--ink-border)" strokeWidth="1.5" />
          <ellipse cx="30" cy="36" rx="9" ry="5" stroke="var(--ink-border)" strokeWidth="1.4" />
          <ellipse cx="50" cy="46" rx="9" ry="5" fill="var(--ink-primary)" />
          <ellipse
            cx="30"
            cy="58"
            rx="9"
            ry="5"
            fill="var(--ink-surface-deep)"
            stroke="var(--ink-border)"
            strokeWidth="1.25"
          />
          <ellipse cx="50" cy="68" rx="9" ry="5" stroke="var(--ink-border)" strokeWidth="1.4" />
        </>
      )}
    </svg>
  );
}

/**
 * Interactive Electrophoretic Microcapsule Physics Diagram (pure monochrome SVG).
 */
function EInkMicrocapsuleDiagram({ inverted, locale }: { inverted: boolean; locale: InkLocale }) {
  const isZh = locale === "zh";
  const topDark = inverted;
  return (
    <div
      style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
      className="border-[1.5px] p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <span className="ink-mono text-[11px] font-semibold uppercase text-[var(--ink-primary)]">
          {isZh ? "电泳微胶囊截面原理图" : "ELECTROPHORETIC MICROCAPSULE CROSS-SECTION"}
        </span>
        <span className="ink-mono text-[11px] text-[var(--ink-muted)]">
          {topDark
            ? isZh
              ? "顶电极: 负电 (-15V · 碳黑颗粒上浮)"
              : "TOP ELECTRODE: -15V (CARBON UP)"
            : isZh
              ? "顶电极: 正电 (+15V · 钛白颗粒上浮)"
              : "TOP ELECTRODE: +15V (TITANIUM WHITE UP)"}
        </span>
      </div>
      <svg viewBox="0 0 420 112" className="h-auto w-full" aria-hidden="true">
        <rect
          x="4"
          y="8"
          width="412"
          height="14"
          fill="var(--ink-surface)"
          stroke="var(--ink-border)"
          strokeWidth="1.25"
        />
        <text
          x="210"
          y="18"
          textAnchor="middle"
          fontSize="9"
          fill="var(--ink-primary)"
          fontFamily="var(--ink-font-mono)"
        >
          {isZh
            ? "防眩光哑光膜层 · 透明电极 (0% 蓝光自发光)"
            : "ANTI-GLARE MATTE FILM · TRANSPARENT ITO ELECTRODE"}
        </text>
        {[72, 164, 256, 348].map((cx, i) => (
          <g key={cx}>
            <circle
              cx={cx}
              cy="56"
              r="28"
              fill="var(--ink-bg)"
              stroke="var(--ink-border)"
              strokeWidth="1.5"
            />
            {/* Top half particles */}
            {[-12, 0, 12].map((dx, j) => (
              <circle
                key={`top-${j}`}
                cx={cx + dx}
                cy={43 + ((i + j) % 2) * 4}
                r="4.5"
                fill={topDark ? "var(--ink-primary)" : "var(--ink-page)"}
                stroke="var(--ink-border)"
                strokeWidth="1.25"
              />
            ))}
            {/* Bottom half particles */}
            {[-12, 0, 12].map((dx, j) => (
              <circle
                key={`bot-${j}`}
                cx={cx + dx}
                cy={68 - ((i + j) % 2) * 4}
                r="4.5"
                fill={topDark ? "var(--ink-page)" : "var(--ink-primary)"}
                stroke="var(--ink-border)"
                strokeWidth="1.25"
              />
            ))}
          </g>
        ))}
        <rect x="4" y="92" width="412" height="14" fill="var(--ink-primary)" />
        <text
          x="210"
          y="102"
          textAnchor="middle"
          fontSize="9"
          fill="var(--ink-on-solid)"
          fontFamily="var(--ink-font-mono)"
        >
          {isZh
            ? "TFT 像素驱动背板 · 断电后微粒双稳态锁存"
            : "TFT PIXEL BACKPLANE · BISTABLE ZERO-POWER HOLD"}
        </text>
      </svg>
    </div>
  );
}

const GRAYSCALE_16 = [
  {
    level: "G0",
    token: "--ink-g0",
    lightHex: "#141413",
    darkHex: "#E8E6E0",
    roleZh: "纯碳黑墨",
    roleEn: "Carbon Ink",
  },
  {
    level: "G1",
    token: "--ink-g1",
    lightHex: "#232321",
    darkHex: "#DAD8D2",
    roleZh: "深墨标题",
    roleEn: "Deep Ink",
  },
  {
    level: "G2",
    token: "--ink-g2",
    lightHex: "#32322F",
    darkHex: "#CCCAC3",
    roleZh: "重正文墨",
    roleEn: "Heavy Text",
  },
  {
    level: "G3",
    token: "--ink-g3",
    lightHex: "#41413D",
    darkHex: "#BEBCB5",
    roleZh: "次级正文",
    roleEn: "Body Ink",
  },
  {
    level: "G4",
    token: "--ink-g4",
    lightHex: "#504F4B",
    darkHex: "#B0AEA7",
    roleZh: "铅笔 4B",
    roleEn: "Graphite 4B",
  },
  {
    level: "G5",
    token: "--ink-g5",
    lightHex: "#5F5E59",
    darkHex: "#A2A099",
    roleZh: "注释灰墨",
    roleEn: "Muted Ink",
  },
  {
    level: "G6",
    token: "--ink-g6",
    lightHex: "#6F6E68",
    darkHex: "#93918B",
    roleZh: "铅笔 2B",
    roleEn: "Graphite 2B",
  },
  {
    level: "G7",
    token: "--ink-g7",
    lightHex: "#7F7D76",
    darkHex: "#84827C",
    roleZh: "中灰框线",
    roleEn: "Mid Rule",
  },
  {
    level: "G8",
    token: "--ink-g8",
    lightHex: "#8F8D86",
    darkHex: "#75746E",
    roleZh: "中灰网格",
    roleEn: "Mid Grid",
  },
  {
    level: "G9",
    token: "--ink-g9",
    lightHex: "#9F9D95",
    darkHex: "#666560",
    roleZh: "标尺刻痕",
    roleEn: "Ruler Tick",
  },
  {
    level: "G10",
    token: "--ink-g10",
    lightHex: "#AFADA5",
    darkHex: "#575652",
    roleZh: "荧光灰标",
    roleEn: "Highlighter",
  },
  {
    level: "G11",
    token: "--ink-g11",
    lightHex: "#BFBDB5",
    darkHex: "#484743",
    roleZh: "细分割线",
    roleEn: "Hairline",
  },
  {
    level: "G12",
    token: "--ink-g12",
    lightHex: "#CFCDC5",
    darkHex: "#393835",
    roleZh: "纸页横线",
    roleEn: "Paper Rule",
  },
  {
    level: "G13",
    token: "--ink-g13",
    lightHex: "#DFDDD5",
    darkHex: "#2A2A27",
    roleZh: "凹槽工具条",
    roleEn: "Toolbar Well",
  },
  {
    level: "G14",
    token: "--ink-g14",
    lightHex: "#EEECE6",
    darkHex: "#1E1E1C",
    roleZh: "电子纸画布",
    roleEn: "Paper Canvas",
  },
  {
    level: "G15",
    token: "--ink-g15",
    lightHex: "#F7F5F0",
    darkHex: "#161615",
    roleZh: "书页基底",
    roleEn: "Matte Page",
  },
];

export function EInkPrimitivesDemo({ locale = "zh" }: { locale?: InkLocale } = {}) {
  const isZh = locale === "zh";

  // 1. Refresh Flash & Speed Lab state
  const [flashEnabled, setFlashEnabled] = React.useState(true);
  const [refreshMode, setRefreshMode] = React.useState<"regal" | "a2">("regal");
  const [refreshSignal, setRefreshSignal] = React.useState(0);
  const [refreshCount, setRefreshCount] = React.useState(0);
  const [capsulePolarity, setCapsulePolarity] = React.useState(false);

  // 2. 16-Level Grayscale & Dither Lab
  const [selectedGray, setSelectedGray] = React.useState(0);
  const [ditherStyle, setDitherStyle] = React.useState<"bayer" | "solid">("bayer");

  // 3. Reading Typography & Density tester
  const [sampleFontSize, setSampleFontSize] = React.useState<"16" | "19" | "22">("19");

  // 4. Monochrome Switch states
  const [airplaneOn, setAirplaneOn] = React.useState(true);
  const [bistableHold, setBistableHold] = React.useState(true);

  const triggerRefresh = (nextMode?: "regal" | "a2") => {
    if (nextMode) setRefreshMode(nextMode);
    setRefreshSignal((n) => n + 1);
    setRefreshCount((c) => c + 1);
  };

  const activeGray = GRAYSCALE_16[selectedGray];

  return (
    <div className="ink-root min-h-full w-full overflow-x-hidden">
      <EInkStatusBar
        locale={locale}
        deviceLabel={isZh ? "E-INK PAPER · 原语实验室" : "E-INK PAPER · PRIMITIVES LAB"}
        battery="96% · 44d"
        flashEnabled={flashEnabled}
        onToggleFlash={() => setFlashEnabled((v) => !v)}
        onFullRefresh={() => triggerRefresh("regal")}
        refreshMode={refreshMode}
      />

      <EInkRefreshSurface
        refreshSignal={refreshSignal}
        flashEnabled={flashEnabled}
        mode={refreshMode}
        className="mx-auto max-w-[1200px] px-4 py-8 sm:px-6 sm:py-10"
      >
        {/* Header */}
        <header style={{ borderColor: "var(--ink-border)" }} className="mb-8 border-b-2 pb-6">
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <EInkBadge tone="ink">TN-THEME-017</EInkBadge>
            <EInkBadge tone="outline">
              {isZh ? "16 级纯灰阶 · 0% 饱和度" : "16-LEVEL GRAYSCALE · 0% SATURATION"}
            </EInkBadge>
            <EInkBadge tone="dither">
              {isZh ? "零投影 · 零渐变 · 零模糊" : "ZERO SHADOW · ZERO GRADIENT · ZERO BLUR"}
            </EInkBadge>
          </div>
          <h1 className="ink-book text-[clamp(2rem,5.2vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.02em] text-[var(--ink-primary)]">
            {isZh ? "墨水屏电子纸 · 原语与刷新实验室" : "E-Ink Paper — Primitives & Refresh Lab"}
          </h1>
          <p className="mt-3 max-w-[66ch] text-sm leading-relaxed text-[var(--ink-secondary)]">
            {isZh
              ? "严格遵循电泳电子纸硬件物理规范：全界面仅使用 16 级无色相灰阶与 1px/2px 碳黑实线，通过 180ms 真实全刷反相闪烁与 Bayer 抖动网点替代一切色彩与模糊投影。"
              : "Engineered to real electrophoretic e-paper hardware discipline: strict 16-level achromatic grayscale, crisp 1px/2px carbon borders, Bayer halftone dithering, and authentic 180ms refresh flashes."}
          </p>
        </header>

        {/* SECTION 01: Authentic Refresh Flash & Speed Lab (Regal GC16 vs Fast A2) */}
        <section style={{ borderColor: "var(--ink-border-hair)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <EInkBadge tone="ink">01</EInkBadge>
              <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
                {isZh
                  ? "180ms 真实全刷闪烁与刷新速度实验室"
                  : "Authentic 180ms Refresh Flash & Speed Lab"}
              </h2>
            </div>
            <EInkSegmented
              value={refreshMode}
              onChange={(next) => triggerRefresh(next)}
              options={[
                { value: "regal", label: isZh ? "Regal 全刷 (180ms)" : "Regal Full (180ms)" },
                { value: "a2", label: isZh ? "Fast A2 极速 (45ms)" : "Fast A2 (45ms)" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 space-y-4 border-[1.5px] p-5 lg:col-span-5"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="ink-mono text-xs font-semibold uppercase text-[var(--ink-primary)]">
                  {isZh ? "刷新控制器" : "REFRESH CONTROLLER"}
                </span>
                <span className="ink-mono text-xs text-[var(--ink-muted)]">
                  {isZh ? `已触发 ${refreshCount} 次` : `CYCLES: ${refreshCount}`}
                </span>
              </div>

              <div className="space-y-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                <p>
                  {refreshMode === "regal"
                    ? isZh
                      ? "Regal GC16 全刷会在 180ms 内执行一次黑白全屏反相脉冲，彻底清除上一页残留的电泳微粒残影，适合长篇精读与精印插图。"
                      : "Regal GC16 executes a 180ms full monochrome polarity pulse to clear residual ghosting particles, yielding crisp book typography and 16-level halftone graphics."
                    : isZh
                      ? "Fast A2 模式跳过黑屏反转脉冲，以 45ms 二值刷新响应快速翻页与手写笔迹，仅保留极轻微残影，随时可点全刷清除。"
                      : "Fast A2 skips the full black inversion pulse for 45ms high-speed scrolling and stylus input, trading minor ghosting until the next manual Full Refresh."}
                </p>
              </div>

              <div className="flex flex-wrap gap-2">
                <EInkButton variant="ink" size="sm" onClick={() => triggerRefresh("regal")}>
                  <EInkIcon icon={RefreshCw} size="xs" />
                  <span>{isZh ? "触发 180ms 全刷闪烁" : "Trigger 180ms Flash"}</span>
                </EInkButton>
                <EInkButton
                  variant="paper"
                  size="sm"
                  onClick={() => {
                    setCapsulePolarity((p) => !p);
                    triggerRefresh(refreshMode);
                  }}
                >
                  <EInkIcon icon={Zap} size="xs" />
                  <span>{isZh ? "翻转微胶囊电极" : "Flip Microcapsules"}</span>
                </EInkButton>
              </div>

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="flex items-center justify-between gap-3 border-t pt-3"
              >
                <div>
                  <div className="text-xs font-semibold text-[var(--ink-primary)]">
                    {isZh ? "允许真实黑白闪烁效果" : "Enable Monochrome Flash Blink"}
                  </div>
                  <div className="ink-mono text-[11px] text-[var(--ink-muted)]">
                    {flashEnabled
                      ? isZh
                        ? "已开启 · 遵循 reduced-motion"
                        : "ENABLED · HONORS REDUCED-MOTION"
                      : isZh
                        ? "已静音 · 静默切换内容"
                        : "MUTED · SILENT CONTENT SWAP"}
                  </div>
                </div>
                <EInkSwitch
                  checked={flashEnabled}
                  onChange={setFlashEnabled}
                  ariaLabel={isZh ? "开关全刷闪烁" : "Toggle refresh flash"}
                />
              </div>
            </div>

            <div className="min-w-0 space-y-4 lg:col-span-7">
              <EInkMicrocapsuleDiagram inverted={capsulePolarity} locale={locale} />
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                {[
                  {
                    mode: "REGAL GC16",
                    latency: "180ms",
                    levels: isZh ? "16 级真灰阶" : "16 Gray Levels",
                    ghost: isZh ? "0% 残影" : "0% Ghosting",
                    active: refreshMode === "regal",
                  },
                  {
                    mode: "FAST A2",
                    latency: "45ms",
                    levels: isZh ? "2 级极速黑白" : "2-Level Binary",
                    ghost: isZh ? "轻度残影" : "Light Ghosting",
                    active: refreshMode === "a2",
                  },
                  {
                    mode: "BISTABLE HOLD",
                    latency: "0 mW",
                    levels: isZh ? "断电锁存画面" : "Zero-Power Static",
                    ghost: isZh ? "6 周待机" : "6-Week Standby",
                    active: false,
                  },
                ].map((spec) => (
                  <div
                    key={spec.mode}
                    style={{
                      borderColor: "var(--ink-border)",
                      backgroundColor: spec.active ? "var(--ink-primary)" : "var(--ink-page)",
                      color: spec.active ? "var(--ink-on-solid)" : "var(--ink-primary)",
                    }}
                    className="min-w-0 border-[1.5px] p-3"
                  >
                    <div className="ink-mono text-[11px] font-semibold">{spec.mode}</div>
                    <div className="ink-mono mt-1 text-xl font-semibold">{spec.latency}</div>
                    <div
                      style={{
                        color: spec.active ? "var(--ink-on-solid)" : "var(--ink-muted)",
                      }}
                      className="mt-1 text-[11px]"
                    >
                      {spec.levels} · {spec.ghost}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: 16-Level Grayscale Ramp & Bayer Halftone Dither Lab */}
        <section style={{ borderColor: "var(--ink-border-hair)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <EInkBadge tone="ink">02</EInkBadge>
              <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
                {isZh
                  ? "16 级灰阶色板与 Bayer 4×4 抖动网点"
                  : "16-Level Grayscale Ramp & Bayer Dithering"}
              </h2>
            </div>
            <EInkSegmented
              value={ditherStyle}
              onChange={(next) => {
                setDitherStyle(next);
                triggerRefresh("a2");
              }}
              options={[
                { value: "bayer", label: isZh ? "Bayer 网点抖动" : "Bayer Halftone" },
                { value: "solid", label: isZh ? "纯阶平涂对比" : "Flat Stepped Gray" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
            {/* 16-step clickable ramp */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-4 lg:col-span-7"
            >
              <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                <span className="ink-mono text-xs font-semibold">
                  {isZh ? "点击任意灰阶检查参数 (4-BIT)" : "CLICK ANY STEP TO INSPECT (4-BIT)"}
                </span>
                <span className="ink-mono text-xs text-[var(--ink-muted)]">
                  {activeGray.level} · {isZh ? activeGray.roleZh : activeGray.roleEn}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5 sm:grid-cols-8">
                {GRAYSCALE_16.map((step, idx) => {
                  const selected = idx === selectedGray;
                  return (
                    <button
                      key={step.level}
                      type="button"
                      onClick={() => setSelectedGray(idx)}
                      style={{
                        borderColor: "var(--ink-border)",
                        borderWidth: selected ? "2px" : "1px",
                      }}
                      className="min-w-0 cursor-pointer bg-[var(--ink-page)] p-1 text-left"
                    >
                      <span
                        style={{
                          backgroundColor: `var(${step.token})`,
                          borderColor: "var(--ink-border-hair)",
                        }}
                        className="block h-8 w-full border"
                      />
                      <span className="ink-mono mt-1 block text-center text-[10px] font-semibold text-[var(--ink-primary)]">
                        {step.level}
                      </span>
                    </button>
                  );
                })}
              </div>
              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="mt-4 flex flex-wrap items-center justify-between gap-2 border-t pt-3 text-xs"
              >
                <span className="ink-mono font-semibold text-[var(--ink-primary)]">
                  var({activeGray.token})
                </span>
                <span className="ink-mono text-[var(--ink-muted)]">
                  LIGHT {activeGray.lightHex} / DARK {activeGray.darkHex}
                </span>
              </div>
            </div>

            {/* Bayer Halftone vs Flat Gray Comparison */}
            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-4 lg:col-span-5"
            >
              <div className="mb-3 flex items-center justify-between">
                <span className="ink-mono text-xs font-semibold">
                  {isZh ? "无渐变网点质感样本" : "HALFTONE DITHER SPECIMEN"}
                </span>
                <EInkBadge tone="outline">
                  {ditherStyle === "bayer" ? "BAYER 4x4" : "FLAT STEP"}
                </EInkBadge>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div
                  style={{ borderColor: "var(--ink-border)" }}
                  className={`min-w-0 border p-4 ${
                    ditherStyle === "bayer" ? "ink-dither-light" : "bg-[var(--ink-surface)]"
                  }`}
                >
                  <div
                    style={{ backgroundColor: "var(--ink-page)", borderColor: "var(--ink-border)" }}
                    className="inline-block border px-2 py-1"
                  >
                    <div className="ink-mono text-[10px] font-semibold">25% SCREEN</div>
                    <div className="text-xs font-medium">
                      {isZh ? "浅网点底纹" : "Light Halftone"}
                    </div>
                  </div>
                </div>
                <div
                  style={{ borderColor: "var(--ink-border)" }}
                  className={`min-w-0 border p-4 ${
                    ditherStyle === "bayer" ? "ink-dither-dense" : "bg-[var(--ink-surface-deep)]"
                  }`}
                >
                  <div
                    style={{ backgroundColor: "var(--ink-page)", borderColor: "var(--ink-border)" }}
                    className="inline-block border px-2 py-1"
                  >
                    <div className="ink-mono text-[10px] font-semibold">50% SCREEN</div>
                    <div className="text-xs font-medium">
                      {isZh ? "密网点封面" : "Dense Halftone"}
                    </div>
                  </div>
                </div>
              </div>
              <p className="mt-3 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {isZh
                  ? "在零渐变、零投影限制下，Bayer 规则点阵为卡片徽章、书籍封面与图表填充提供天然印刷版画质感。"
                  : "Without gradients or drop shadows, ordered Bayer dot screens deliver tactile printmaker shading for book plates, badges, and progress bars."}
              </p>
            </div>
          </div>
        </section>

        {/* SECTION 03: Book Typography & Zero-Songti CJK Proof */}
        <section style={{ borderColor: "var(--ink-border-hair)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <EInkBadge tone="ink">03</EInkBadge>
              <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
                {isZh ? "书页排印比例与零宋体界面规范" : "Book Typography & Zero-Songti UI Stack"}
              </h2>
            </div>
            <EInkSegmented
              value={sampleFontSize}
              onChange={(v) => setSampleFontSize(v)}
              options={[
                { value: "16", label: "16px" },
                { value: "19", label: "19px" },
                { value: "22", label: "22px" },
              ]}
            />
          </div>

          <div
            style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
            className="divide-y border-[1.5px]"
          >
            <div
              style={{ borderColor: "var(--ink-border-hair)" }}
              className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12"
            >
              <div className="min-w-0 md:col-span-3">
                <div className="ink-mono text-[11px] font-semibold">BOOK FACE</div>
                <div className="ink-mono mt-1 text-[11px] text-[var(--ink-muted)]">
                  Newsreader + PingFang SC / Noto Sans SC
                </div>
              </div>
              <div className="min-w-0 md:col-span-9">
                <p
                  style={{ fontSize: `${sampleFontSize}px`, lineHeight: 1.75 }}
                  className="ink-book max-w-[60ch] text-[var(--ink-primary)]"
                >
                  {isZh
                    ? "真正的专注阅读始于屏幕退居幕后。当光线从哑光纸面自然漫反射而非直刺视网膜，文字重新获得印刷书籍般的沉静分量。"
                    : "True deep reading begins when the screen disappears. Reflecting ambient daylight rather than projecting backlit glare, typography regains the quiet permanence of ink pressed onto matte linen paper."}
                </p>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ink-border-hair)" }}
              className="grid grid-cols-1 gap-3 p-5 md:grid-cols-12"
            >
              <div className="min-w-0 md:col-span-3">
                <div className="ink-mono text-[11px] font-semibold">UI &amp; TELEMETRY</div>
                <div className="ink-mono mt-1 text-[11px] text-[var(--ink-muted)]">
                  Inter + JetBrains Mono
                </div>
              </div>
              <div className="min-w-0 space-y-2 md:col-span-9">
                <div className="ink-sans text-sm font-medium text-[var(--ink-primary)]">
                  {isZh
                    ? "工具栏与设备设置统一采用 Inter 与 PingFang SC / Noto Sans SC，彻底杜绝网页宋体锯齿。"
                    : "All toolbars, reader drawers, and hardware dialogs stay crisp in Inter + PingFang SC / Noto Sans SC."}
                </div>
                <div className="ink-mono text-xs text-[var(--ink-muted)]">
                  PAGE 042 / 288 · CHAPTER IV · 300 PPI · 180ms REGAL · 94% BATTERY (41 DAYS)
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Zero-Shadow Controls, Boundary States & 1.5px Monochrome Iconography */}
        <section>
          <div className="mb-5 flex items-center gap-2.5">
            <EInkBadge tone="ink">04</EInkBadge>
            <h2 className="text-base font-semibold tracking-[-0.01em] sm:text-lg">
              {isZh
                ? "零阴影控件矩阵、边界态与 1.5px 碳黑图标"
                : "Zero-Shadow Controls, States & 1.5px Carbon Icons"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-12">
            <div className="ink-frame min-w-0 space-y-4 p-5 md:col-span-6">
              <div className="ink-mono text-[11px] font-semibold uppercase text-[var(--ink-muted)]">
                {isZh ? "单色反相按钮、加载态与硬件开关" : "MONOCHROME ACTIONS, LOADING & SWITCHES"}
              </div>
              <div className="flex flex-wrap gap-2">
                <EInkButton variant="ink">
                  <EInkIcon icon={BookOpen} size="xs" />
                  <span>{isZh ? "继续阅读" : "Resume Reading"}</span>
                </EInkButton>
                <EInkButton variant="paper">
                  <EInkIcon icon={Bookmark} size="xs" />
                  <span>{isZh ? "加入书签" : "Bookmark"}</span>
                </EInkButton>
                <EInkButton variant="subtle" loading>
                  <span>{isZh ? "全刷同步中..." : "Syncing..."}</span>
                </EInkButton>
                <EInkButton variant="paper" disabled>
                  <span>{isZh ? "离线禁用" : "Disabled"}</span>
                </EInkButton>
              </div>

              <div className="flex flex-wrap items-center gap-2.5">
                <EInkLoader
                  step={2}
                  label={isZh ? "电泳微胶囊正在刷新 (GC16)" : "REFRESHING CAPSULES (GC16)"}
                />
              </div>

              <EInkInput
                label={
                  isZh
                    ? "单色表单校验态（零红框，虚线高对比警示）"
                    : "MONOCHROME VALIDATION SPECIMEN"
                }
                defaultValue="12"
                error={
                  isZh
                    ? "解锁码长度不足 4 位，请输入完整数字 PIN。"
                    : "Passcode requires at least 4 digits."
                }
              />

              <div
                style={{ borderColor: "var(--ink-border-hair)" }}
                className="space-y-3 border-t pt-4"
              >
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold">
                      {isZh ? "离线飞行省电模式" : "Offline Airplane Battery Saver"}
                    </div>
                    <div className="ink-mono text-[11px] text-[var(--ink-muted)]">
                      {airplaneOn ? "0.2 mW IDLE · RADIO OFF" : "WI-FI SYNC STANDBY"}
                    </div>
                  </div>
                  <EInkSwitch
                    checked={airplaneOn}
                    onChange={setAirplaneOn}
                    ariaLabel={isZh ? "切换飞行模式" : "Toggle airplane mode"}
                  />
                </div>
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <div className="text-xs font-semibold">
                      {isZh ? "锁屏常显封面（零耗电）" : "Zero-Power Sleep Book Cover"}
                    </div>
                    <div className="ink-mono text-[11px] text-[var(--ink-muted)]">
                      {bistableHold ? "BISTABLE HOLD: ACTIVE" : "BLANK SLEEP SCREEN"}
                    </div>
                  </div>
                  <EInkSwitch
                    checked={bistableHold}
                    onChange={setBistableHold}
                    ariaLabel={isZh ? "切换锁屏封面" : "Toggle sleep cover"}
                  />
                </div>
              </div>
            </div>

            <div
              style={{ borderColor: "var(--ink-border)", backgroundColor: "var(--ink-page)" }}
              className="min-w-0 border-[1.5px] p-5 md:col-span-6"
            >
              <div className="ink-mono mb-4 flex items-center justify-between text-[11px] font-semibold uppercase text-[var(--ink-muted)]">
                <span>{isZh ? "1.5px 碳黑印刷图标" : "1.5PX CARBON PRINT ICONS"}</span>
                <span>300 PPI · MONO</span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {[
                  { icon: BookOpen, label: "READ" },
                  { icon: Bookmark, label: "MARK" },
                  { icon: PenTool, label: "STYLUS" },
                  { icon: FileText, label: "PAGE" },
                  { icon: RefreshCw, label: "FLASH" },
                  { icon: Type, label: "TYPE" },
                  { icon: Sun, label: "LIGHT" },
                  { icon: Moon, label: "NIGHT" },
                  { icon: Grid, label: "DOTS" },
                  { icon: Layers, label: "LAYER" },
                  { icon: Eye, label: "CALM" },
                  { icon: SlidersHorizontal, label: "SPEC" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{ borderColor: "var(--ink-border-hair)" }}
                    className="flex flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <EInkIcon icon={item.icon} size="md" />
                    <span className="ink-mono text-[10px] text-[var(--ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
      </EInkRefreshSurface>
    </div>
  );
}

export default EInkPrimitivesDemo;
