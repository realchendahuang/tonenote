import {
  AlertCircle,
  Car,
  Check,
  Globe,
  Navigation,
  Play,
  RotateCcw,
  Shield,
  Zap,
} from "lucide-react";
import * as React from "react";

/**
 * Geometric MetroRide Dispatch monogram.
 */
export function MetroRideMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--ubr-primary)" />
      <circle cx="11" cy="11" r="2.75" fill="var(--ubr-ink-on-primary)" />
      <path
        d="M11 14V21H21"
        stroke="var(--ubr-route)"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <rect x="18.5" y="18.5" width="5" height="5" fill="var(--ubr-ink-on-primary)" />
    </svg>
  );
}

export type BaseIconSize = "xs" | "sm" | "md" | "lg";

const BASE_ICON_SPECS: Record<BaseIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 2 },
  sm: { px: 16, stroke: 2 },
  md: { px: 18, stroke: 2 },
  lg: { px: 22, stroke: 1.85 },
};

export function BaseIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BaseIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BASE_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export interface VehicleTierSpec {
  id: "metro-x" | "metro-comfort" | "metro-black" | "metro-green";
  name: string;
  seats: number;
  etaMin: number;
  multiplier: number;
  baseFare: number;
  ev?: boolean;
  tagline: { zh: string; en: string };
}

export const VEHICLE_TIERS: VehicleTierSpec[] = [
  {
    id: "metro-x",
    name: "MetroX",
    seats: 4,
    etaMin: 3,
    multiplier: 1.0,
    baseFare: 6.5,
    tagline: { zh: "日常快车 · 经济高效", en: "Affordable everyday rides" },
  },
  {
    id: "metro-green",
    name: "MetroGreen",
    seats: 4,
    etaMin: 4,
    multiplier: 1.08,
    baseFare: 7.0,
    ev: true,
    tagline: { zh: "纯电零排放 · 静音座舱", en: "All-electric zero-emission fleet" },
  },
  {
    id: "metro-comfort",
    name: "MetroComfort",
    seats: 4,
    etaMin: 5,
    multiplier: 1.32,
    baseFare: 9.0,
    tagline: { zh: "宽敞腿部空间 · 静音偏好", en: "Newer cars with extra legroom" },
  },
  {
    id: "metro-black",
    name: "MetroBlack",
    seats: 4,
    etaMin: 6,
    multiplier: 1.85,
    baseFare: 14.5,
    tagline: { zh: "行政专车 · 礼宾级服务", en: "Executive sedans · top-rated drivers" },
  },
];

/**
 * Custom minimalist geometric side-profile silhouettes for each ride class.
 */
export function BaseVehicleSilhouette({
  tierId,
  className = "h-8 w-16",
}: {
  tierId: VehicleTierSpec["id"];
  className?: string;
}) {
  const isExecutive = tierId === "metro-black";
  const isEv = tierId === "metro-green";
  const isComfort = tierId === "metro-comfort";

  return (
    <svg viewBox="0 0 96 36" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      {/* Ground hairline shadow */}
      <ellipse cx="48" cy="31" rx="38" ry="2.2" fill="var(--ubr-ink)" fillOpacity="0.12" />
      {/* Body silhouette */}
      <path
        d={
          isExecutive
            ? "M8 25 L14 14 C17 10 23 8 33 8 H60 C68 8 74 11 79 15 L87 17 C89 18 90 20 90 23 V26 H8 V25 Z"
            : isComfort
              ? "M10 25 L16 14 C19 10 25 8 34 8 H58 C65 8 71 11 76 15 L84 17 C87 18 88 20 88 23 V26 H10 V25 Z"
              : "M12 25 L18 15 C21 11 26 9 35 9 H55 C62 9 67 12 72 16 L81 18 C84 19 85 21 85 23 V26 H12 V25 Z"
        }
        fill={isExecutive ? "var(--ubr-ink)" : "var(--ubr-bg-card)"}
        stroke="var(--ubr-ink)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Cabin glass */}
      <path
        d="M25 16 L31 11 H54 L63 16 H25 Z"
        fill={isExecutive ? "var(--ubr-bg-card)" : "var(--ubr-bg-subtle)"}
        fillOpacity={isExecutive ? 0.25 : 1}
        stroke="var(--ubr-ink)"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      {/* EV emerald accent stripe or executive trim */}
      {isEv ? (
        <path d="M36 21 H62" stroke="var(--ubr-positive)" strokeWidth="2.5" strokeLinecap="round" />
      ) : isExecutive ? (
        <path
          d="M22 20 H74"
          stroke="var(--ubr-bg-card)"
          strokeOpacity="0.45"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      ) : null}
      {/* Wheels */}
      <circle
        cx="26"
        cy="26"
        r="5.2"
        fill="var(--ubr-ink)"
        stroke="var(--ubr-bg-card)"
        strokeWidth="1.8"
      />
      <circle
        cx="70"
        cy="26"
        r="5.2"
        fill="var(--ubr-ink)"
        stroke="var(--ubr-bg-card)"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/**
 * Architectural monochrome metro city street map with strictly reserved #276ef1 live GPS route.
 */
export function BaseCityMapCanvas({
  pickup,
  dropoff,
  etaMin = 24,
  distanceKm = 16.4,
  routeVariant = 0,
  locale = "zh",
}: {
  pickup: string;
  dropoff: string;
  etaMin?: number;
  distanceKm?: number;
  routeVariant?: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const routes = [
    {
      path: "M74 188 L156 188 L156 112 L292 112 L292 56",
      car: { x: 156, y: 142 },
      start: { x: 74, y: 188 },
      end: { x: 292, y: 56 },
    },
    {
      path: "M64 170 L132 170 L132 92 L248 92 L248 48 L314 48",
      car: { x: 192, y: 92 },
      start: { x: 64, y: 170 },
      end: { x: 314, y: 48 },
    },
    {
      path: "M96 196 L218 196 L218 128 L318 128 L318 68",
      car: { x: 266, y: 128 },
      start: { x: 96, y: 196 },
      end: { x: 318, y: 68 },
    },
  ];
  const r = routes[routeVariant % routes.length] ?? routes[0];

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-map-land)",
        border: "1px solid var(--ubr-border)",
        borderRadius: "var(--ubr-radius-md)",
      }}
      className="relative overflow-hidden"
    >
      <svg viewBox="0 0 380 236" className="block h-auto w-full" aria-hidden="true">
        {/* Land backdrop */}
        <rect width="380" height="236" fill="var(--ubr-map-land)" />
        {/* River / Harbor waterway */}
        <path d="M0 32 Q120 12 220 34 T380 20 L380 0 L0 0 Z" fill="var(--ubr-map-water)" />
        {/* Civic park polygons */}
        <rect x="26" y="54" width="68" height="44" rx="6" fill="var(--ubr-map-park)" />
        <rect x="234" y="148" width="96" height="58" rx="8" fill="var(--ubr-map-park)" />

        {/* Secondary street grid */}
        {[56, 92, 128, 164, 196].map((y) => (
          <line
            key={`h-${y}`}
            x1="0"
            y1={y}
            x2="380"
            y2={y}
            stroke="var(--ubr-map-road)"
            strokeWidth="7"
          />
        ))}
        {[74, 132, 192, 248, 314].map((x) => (
          <line
            key={`v-${x}`}
            x1={x}
            y1="0"
            x2={x}
            y2="236"
            stroke="var(--ubr-map-road)"
            strokeWidth="7"
          />
        ))}
        {/* Arterial avenues */}
        <line x1="0" y1="112" x2="380" y2="112" stroke="var(--ubr-map-arterial)" strokeWidth="10" />
        <line x1="156" y1="0" x2="156" y2="236" stroke="var(--ubr-map-arterial)" strokeWidth="10" />
        <line x1="292" y1="0" x2="292" y2="236" stroke="var(--ubr-map-arterial)" strokeWidth="9" />

        {/* Nearby idle fleet cars */}
        {[
          { x: 112, y: 112 },
          { x: 248, y: 164 },
          { x: 192, y: 56 },
        ].map((dot, idx) => (
          <circle
            key={idx}
            cx={dot.x}
            cy={dot.y}
            r="3.2"
            fill="var(--ubr-ink)"
            fillOpacity="0.45"
          />
        ))}

        {/* Strictly reserved #276ef1 Live Route Path */}
        <path
          d={r.path}
          fill="none"
          stroke="var(--ubr-route)"
          strokeWidth="5.5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />

        {/* Origin Circle Marker */}
        <circle cx={r.start.x} cy={r.start.y} r="10" fill="var(--ubr-route)" fillOpacity="0.2" />
        <circle
          cx={r.start.x}
          cy={r.start.y}
          r="5.5"
          fill="var(--ubr-ink)"
          stroke="var(--ubr-bg-card)"
          strokeWidth="2.2"
        />

        {/* Active Dispatched EV Marker */}
        <circle
          cx={r.car.x}
          cy={r.car.y}
          r="11"
          fill="var(--ubr-route)"
          fillOpacity="0.22"
          className="ubr-beacon-ping"
        />
        <circle cx={r.car.x} cy={r.car.y} r="5.5" fill="var(--ubr-route)" />
        <circle cx={r.car.x} cy={r.car.y} r="2.2" fill="#ffffff" />

        {/* Destination Square Marker */}
        <rect
          x={r.end.x - 6}
          y={r.end.y - 6}
          width="12"
          height="12"
          rx="1.5"
          fill="var(--ubr-ink)"
          stroke="var(--ubr-bg-card)"
          strokeWidth="2.2"
        />
      </svg>

      {/* Floating ETA pill on map */}
      <div
        style={{
          backgroundColor: "var(--ubr-bg-card)",
          border: "1px solid var(--ubr-border)",
          borderRadius: "var(--ubr-radius-sm)",
          boxShadow: "var(--ubr-shadow-card)",
        }}
        className="ubr-tabular absolute top-3 left-3 flex items-center gap-2 px-2.5 py-1.5 text-[11px] font-bold"
      >
        <span
          style={{ backgroundColor: "var(--ubr-route)" }}
          className="ubr-beacon-ping h-2 w-2 rounded-full"
        />
        <span>
          {etaMin} {isZh ? "分钟" : "min"} · {distanceKm.toFixed(1)} km
        </span>
      </div>

      {/* Bottom route legend bar */}
      <div
        style={{
          backgroundColor: "var(--ubr-bg-card)",
          borderTop: "1px solid var(--ubr-border)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-3.5 py-2.5 text-[11px]"
      >
        <span style={{ color: "var(--ubr-ink-secondary)" }} className="truncate font-medium">
          ● {pickup} → ■ {dropoff}
        </span>
        <BaseBadge tone="positive" dot>
          {isZh ? "实时畅通" : "Clear traffic"}
        </BaseBadge>
      </div>
    </div>
  );
}

/**
 * Signature pure-black Uber.com global top navigation bar.
 */
export function BaseUberNavBar({
  activeNav = "ride",
  onSelectNav,
  locale = "zh",
}: {
  activeNav?: string;
  onSelectNav?: (id: string) => void;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  const navItems = [
    { id: "ride", label: isZh ? "出行" : "Ride" },
    { id: "drive", label: isZh ? "成为司机" : "Drive" },
    { id: "business", label: isZh ? "企业出行" : "Business" },
    { id: "about", label: isZh ? "安全与城市" : "About" },
  ];

  return (
    <header
      style={{
        backgroundColor: "var(--ubr-nav-bg)",
        color: "var(--ubr-nav-ink)",
        borderBottom: "1px solid rgba(255,255,255,0.1)",
      }}
      className="w-full px-4 py-3 sm:px-6 lg:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span
              style={{
                fontFamily: "var(--ubr-font-display)",
                color: "var(--ubr-nav-ink)",
              }}
              className="text-lg font-bold tracking-[-0.03em]"
            >
              MetroRide
            </span>
          </div>

          <nav
            className="hidden items-center gap-1 md:flex"
            aria-label={isZh ? "主导航" : "Primary"}
          >
            {navItems.map((item) => {
              const active = activeNav === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectNav?.(item.id)}
                  style={{
                    backgroundColor: active ? "var(--ubr-nav-surface)" : "transparent",
                    color: active ? "var(--ubr-nav-ink)" : "var(--ubr-nav-muted)",
                  }}
                  className="ubr-btn-motion cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold hover:text-white"
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-2">
          <span
            style={{ color: "var(--ubr-nav-muted)" }}
            className="hidden items-center gap-1 px-2 text-xs font-medium sm:inline-flex"
          >
            <BaseIcon icon={Globe} size="xs" />
            <span>{isZh ? "中文" : "EN"}</span>
          </span>
          <button
            type="button"
            className="ubr-btn-motion cursor-pointer rounded-full px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/12"
          >
            {isZh ? "登录" : "Log in"}
          </button>
          <button
            type="button"
            className="ubr-btn-motion cursor-pointer rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-black hover:bg-neutral-200"
          >
            {isZh ? "免费注册" : "Sign up"}
          </button>
        </div>
      </div>
    </header>
  );
}

export function BaseSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="ubr-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2.2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function BaseSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ubr-radius-xs)" }}
      className={`ubr-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type BaseButtonVariant = "primary" | "secondary" | "tertiary" | "danger";
export type BaseButtonSize = "sm" | "md" | "lg";

export interface BaseButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BaseButtonVariant;
  size?: BaseButtonSize;
  loading?: boolean;
}

export function BaseButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: BaseButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-xs gap-1.5"
      : size === "lg"
        ? "h-12 px-5 text-sm gap-2"
        : "h-10 px-4 text-xs sm:text-[13px] gap-2";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--ubr-primary)",
          color: "var(--ubr-ink-on-primary)",
          border: "1px solid transparent",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--ubr-bg-subtle)",
            color: "var(--ubr-ink)",
            border: "1px solid transparent",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--ubr-danger-soft)",
              color: "var(--ubr-danger-ink)",
              border: "1px solid var(--ubr-border-danger)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--ubr-ink)",
              border: "1px solid var(--ubr-border)",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--ubr-radius-sm)",
        fontFamily: "var(--ubr-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`ubr-btn-motion ubr-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:opacity-90"
      } ${className}`}
      {...rest}
    >
      {loading ? <BaseSpinner size={14} /> : null}
      {children}
    </button>
  );
}

export function BaseCard({
  selected = false,
  elevated = false,
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & {
  selected?: boolean;
  elevated?: boolean;
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-card)",
        border: selected ? "2px solid var(--ubr-border-strong)" : "1px solid var(--ubr-border)",
        borderRadius: "var(--ubr-radius-md)",
        boxShadow: elevated ? "var(--ubr-shadow-elevated)" : "var(--ubr-shadow-card)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type BaseBadgeTone = "neutral" | "route" | "positive" | "warning" | "danger";

export function BaseBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  className = "",
  children,
}: {
  tone?: BaseBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const palette: Record<BaseBadgeTone, { bg: string; fg: string; dot: string }> = {
    neutral: {
      bg: "var(--ubr-bg-subtle)",
      fg: "var(--ubr-ink-secondary)",
      dot: "var(--ubr-ink)",
    },
    route: {
      bg: "var(--ubr-route-soft)",
      fg: "var(--ubr-route-ink)",
      dot: "var(--ubr-route)",
    },
    positive: {
      bg: "var(--ubr-positive-soft)",
      fg: "var(--ubr-positive-ink)",
      dot: "var(--ubr-positive)",
    },
    warning: {
      bg: "var(--ubr-warning-soft)",
      fg: "var(--ubr-warning-ink)",
      dot: "var(--ubr-warning)",
    },
    danger: {
      bg: "var(--ubr-danger-soft)",
      fg: "var(--ubr-danger-ink)",
      dot: "var(--ubr-danger)",
    },
  };
  const c = palette[tone];

  return (
    <span
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        borderRadius: "var(--ubr-radius-xs)",
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: c.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "ubr-beacon-ping" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export interface BaseInputWellProps extends Omit<
  React.InputHTMLAttributes<HTMLInputElement>,
  "size"
> {
  label?: string;
  hint?: string;
  error?: string | null;
  mono?: boolean;
  leading?: React.ReactNode;
  trailing?: React.ReactNode;
}

export function BaseInputWell({
  id,
  label,
  hint,
  error,
  mono = false,
  leading,
  trailing,
  disabled,
  className = "",
  ...rest
}: BaseInputWellProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      {label ? (
        <label
          htmlFor={fieldId}
          style={{ color: "var(--ubr-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--ubr-bg-well)",
          border: "1.5px solid transparent",
          borderRadius: "var(--ubr-radius-sm)",
        }}
        className={`ubr-input-shell flex items-center gap-2.5 px-3 py-2.5 ${
          hasError ? "ubr-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        {leading ? <div className="shrink-0">{leading}</div> : null}
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--ubr-ink)",
            fontFamily: mono ? "var(--ubr-font-mono)" : "var(--ubr-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs font-medium outline-none placeholder:text-[var(--ubr-ink-muted)] disabled:cursor-not-allowed sm:text-[13px]"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--ubr-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] font-medium leading-snug"
        >
          <BaseIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--ubr-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function BaseSwitch({
  checked,
  onCheckedChange,
  disabled = false,
  label,
}: {
  checked: boolean;
  onCheckedChange: (next: boolean) => void;
  disabled?: boolean;
  label: string;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onCheckedChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--ubr-primary)" : "var(--ubr-bg-subtle)",
        border: "1px solid var(--ubr-border)",
      }}
      className={`ubr-btn-motion ubr-focus-ring relative inline-flex h-6 w-11 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ubr-ink-on-primary)" : "var(--ubr-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--ubr-dur-fast) var(--ubr-ease-snap)",
        }}
        className="block h-4.5 w-4.5 rounded-full"
      />
    </button>
  );
}

export function BaseRouteTimeline({
  pickup,
  dropoff,
  distanceKm,
  durationMin,
  locale = "zh",
}: {
  pickup: string;
  dropoff: string;
  distanceKm: number;
  durationMin: number;
  locale?: "zh" | "en";
}) {
  const isZh = locale === "zh";
  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-well)",
        borderRadius: "var(--ubr-radius-md)",
      }}
      className="flex items-stretch gap-3 p-3.5"
    >
      {/* Circle origin -> #276ef1 live route rail -> Square dropoff */}
      <div className="flex flex-col items-center py-1" aria-hidden="true">
        <span
          style={{ backgroundColor: "var(--ubr-ink)" }}
          className="h-2.5 w-2.5 shrink-0 rounded-full"
        />
        <span style={{ backgroundColor: "var(--ubr-route)" }} className="my-1 w-[2px] flex-1" />
        <span
          style={{ backgroundColor: "var(--ubr-ink)" }}
          className="h-2.5 w-2.5 shrink-0 rounded-[1px]"
        />
      </div>

      <div className="min-w-0 flex-1 space-y-3">
        <div className="min-w-0">
          <div
            style={{ color: "var(--ubr-ink-muted)" }}
            className="text-[10px] font-semibold uppercase"
          >
            {isZh ? "上车点 · PICKUP" : "PICKUP"}
          </div>
          <div className="truncate text-xs font-bold sm:text-[13px]">{pickup}</div>
        </div>
        <div className="min-w-0">
          <div
            style={{ color: "var(--ubr-ink-muted)" }}
            className="text-[10px] font-semibold uppercase"
          >
            {isZh ? "目的地 · DROPOFF" : "DROPOFF"}
          </div>
          <div className="truncate text-xs font-bold sm:text-[13px]">{dropoff}</div>
        </div>
      </div>

      <div className="ubr-tabular flex shrink-0 flex-col items-end justify-between text-right">
        <BaseBadge tone="route" dot pulse>
          {durationMin} {isZh ? "分钟" : "min"}
        </BaseBadge>
        <span
          style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink-secondary)" }}
          className="text-xs font-semibold"
        >
          {distanceKm.toFixed(1)} km
        </span>
      </div>
    </div>
  );
}

export default function BasePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [pinSample, setPinSample] = React.useState("48A");
  const [pinVerifyOn, setPinVerifyOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const pinInvalid = !/^\d{4}$/.test(pinSample);

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ubr-bg-canvas)",
        color: "var(--ubr-ink)",
        fontFamily: "var(--ubr-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <BaseUberNavBar activeNav="about" locale={locale} />
      <div className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6 lg:px-8">
        <header
          style={{ borderBottom: "1px solid var(--ubr-border)" }}
          className="flex flex-col justify-between gap-3 pb-5 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <MetroRideMark className="h-7 w-7" />
              <span
                style={{ fontFamily: "var(--ubr-font-mono)", color: "var(--ubr-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                METRORIDE DISPATCH · UBER BASE PRIMITIVES
              </span>
            </div>
            <h1
              style={{ fontFamily: "var(--ubr-font-display)" }}
              className="text-2xl font-bold tracking-[-0.03em] sm:text-3xl"
            >
              {isZh ? "黑白出行原语实验室" : "Monochrome Mobility Primitives Lab"}
            </h1>
            <p
              style={{ color: "var(--ubr-ink-secondary)" }}
              className="max-w-2xl text-xs sm:text-sm"
            >
              {isZh
                ? "纯黑顶栏、#000000 / #ffffff 无渐变高对比表面、#f6f6f6 柔灰输入井、8px 实心矩形主按钮、几何车型轮廓与 #276ef1 实时路线规范。"
                : "Pure black header, flat #000000 / #ffffff contrast, #f6f6f6 soft input wells, 8px solid CTAs, custom vehicle silhouettes, and #276ef1 live routes."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <BaseBadge tone="neutral">4px Grid</BaseBadge>
            <BaseBadge tone="route" dot pulse>
              #276EF1 Route Only
            </BaseBadge>
          </div>
        </header>

        {/* Row 1: Polarity + Vehicle Silhouettes + Controls */}
        <section className="grid gap-5 lg:grid-cols-12">
          <BaseCard className="min-w-0 space-y-4 p-5 lg:col-span-5">
            <h2 style={{ fontFamily: "var(--ubr-font-display)" }} className="text-sm font-bold">
              {isZh
                ? "1. 无渐变黑白表面与定制车型轮廓"
                : "1. Flat Monochrome & Vehicle Silhouettes"}
            </h2>
            <div className="grid grid-cols-2 gap-2.5">
              {VEHICLE_TIERS.map((tier) => (
                <div
                  key={tier.id}
                  style={{
                    backgroundColor: "var(--ubr-bg-well)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="flex flex-col items-center justify-center gap-1.5 p-3 text-center"
                >
                  <BaseVehicleSilhouette tierId={tier.id} className="h-8 w-16" />
                  <div className="text-xs font-bold">{tier.name}</div>
                </div>
              ))}
            </div>
            <BaseRouteTimeline
              pickup={isZh ? "虹桥枢纽 T2 到达层 B 区" : "Terminal 2 Arrivals Curb B"}
              dropoff={isZh ? "外滩金融中心北塔" : "Harbor Financial Center North"}
              distanceKm={14.6}
              durationMin={24}
              locale={locale}
            />
          </BaseCard>

          <BaseCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 style={{ fontFamily: "var(--ubr-font-display)" }} className="text-sm font-bold">
                {isZh
                  ? "2. 8px 矩形按钮与七态表单边界"
                  : "2. 8px Rectangular CTAs & 7-State Fields"}
              </h2>
              <BaseButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <BaseIcon icon={Car} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止派单模拟"
                      : "Stop Dispatch"
                    : isZh
                      ? "模拟派单加载"
                      : "Simulate Dispatch"}
                </span>
              </BaseButton>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <BaseButton variant="primary" loading={simLoading}>
                <span>{isZh ? "立即呼叫 MetroX" : "Request MetroX"}</span>
              </BaseButton>
              <BaseButton variant="secondary">
                <BaseIcon icon={Navigation} size="xs" />
                <span>{isZh ? "预约出发" : "Schedule"}</span>
              </BaseButton>
              <BaseButton variant="tertiary">
                <span>{isZh ? "费用明细" : "Fare Info"}</span>
              </BaseButton>
              <BaseButton variant="danger">
                <span>{isZh ? "取消行程" : "Cancel Trip"}</span>
              </BaseButton>
              <BaseButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </BaseButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BaseBadge tone="route" dot pulse>
                {isZh ? "距上车点 3 分钟" : "3 min away"}
              </BaseBadge>
              <BaseBadge tone="positive" dot>
                {isZh ? "纯电零排放" : "EV Fleet"}
              </BaseBadge>
              <BaseBadge tone="warning" dot>
                {isZh ? "高峰 1.2x" : "1.2x Demand"}
              </BaseBadge>
              <BaseBadge tone="danger" dot>
                {isZh ? "已取消" : "Cancelled"}
              </BaseBadge>
            </div>

            <div className="grid gap-4 pt-1 sm:grid-cols-2">
              <BaseInputWell
                label={isZh ? "4 位上车安全码 (实时 Error 态)" : "4-Digit Pickup PIN (Live Error)"}
                value={pinSample}
                onChange={(e) => setPinSample(e.target.value)}
                mono
                maxLength={6}
                leading={
                  <BaseIcon icon={Shield} size="xs" className="text-[var(--ubr-ink-muted)]" />
                }
                error={
                  pinInvalid
                    ? isZh
                      ? "上车安全码必须为 4 位纯数字（例如 4820）。"
                      : "Pickup PIN must be exactly 4 numeric digits (e.g. 4820)."
                    : null
                }
                hint={
                  isZh ? "输入 4 位数字即可清除错误态" : "Enter 4 digits to clear validation error"
                }
              />

              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs font-medium">
                  <span>{isZh ? "强制 4 位上车码核验" : "Require PIN before ride starts"}</span>
                  <BaseSwitch
                    checked={pinVerifyOn}
                    onCheckedChange={setPinVerifyOn}
                    label={isZh ? "强制 4 位上车码核验" : "Require PIN before ride starts"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--ubr-bg-well)",
                    borderRadius: "var(--ubr-radius-sm)",
                  }}
                  className="space-y-2 p-3"
                >
                  {simLoading ? (
                    <>
                      <BaseSkeleton className="h-4 w-3/4" />
                      <BaseSkeleton className="h-3 w-1/2" />
                    </>
                  ) : (
                    <div className="ubr-tabular flex items-center justify-between text-xs font-semibold">
                      <span style={{ color: "var(--ubr-ink-secondary)" }}>
                        {isZh ? "最近可用车辆" : "Nearest driver ready"}
                      </span>
                      <span
                        style={{ color: "var(--ubr-positive-ink)" }}
                        className="inline-flex items-center gap-1"
                      >
                        <BaseIcon icon={Check} size="xs" />
                        <span>3 min · EV</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </BaseCard>
        </section>

        {/* Row 2: Motion Curve */}
        <BaseCard className="space-y-4 p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 style={{ fontFamily: "var(--ubr-font-display)" }} className="text-sm font-bold">
                {isZh ? "3. 硬朗物理点按动效曲线" : "3. Crisp Physical Motion Signature"}
              </h2>
              <p style={{ color: "var(--ubr-ink-muted)" }} className="text-xs">
                cubic-bezier(0.2, 0, 0, 1) · 130ms press / 200ms tier border / 240ms sheet enter
              </p>
            </div>
            <BaseButton variant="secondary" size="sm" onClick={triggerRace}>
              <BaseIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </BaseButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "8px 按钮按压 (130ms)" : "CTA Press (130ms)",
                ms: 130,
                bg: "var(--ubr-primary)",
              },
              {
                label: isZh ? "车型框切换 (200ms)" : "Tier Outline (200ms)",
                ms: 200,
                bg: "var(--ubr-route)",
              },
              {
                label: isZh ? "派单确认入场 (240ms)" : "Booking Enter (240ms)",
                ms: 240,
                bg: "var(--ubr-positive)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--ubr-bg-well)",
                  borderRadius: "var(--ubr-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="flex items-center justify-between text-xs font-bold">
                  <span>{t.label}</span>
                  <BaseIcon icon={Zap} size="xs" className="text-[var(--ubr-ink-muted)]" />
                </div>
                <div
                  style={{ backgroundColor: "var(--ubr-bg-card)" }}
                  className="h-2 w-full overflow-hidden rounded-[4px] border border-[var(--ubr-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: t.bg,
                      transition: `width ${t.ms * 2.4}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </BaseCard>
      </div>
    </div>
  );
}
