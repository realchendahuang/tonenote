import {
  AlertCircle,
  Check,
  ChevronDown,
  Gauge,
  Play,
  RotateCcw,
  ShieldAlert,
  Sliders,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Stuttgart Dynamics 91 geometric architectural mark.
 * Zero Porsche crest or third-party automotive trademarks.
 */
export function StuttgartMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="4" fill="var(--prs-cta-bg)" />
      <path
        d="M8 21.5L12.5 10.5H23.5L19 21.5H8Z"
        stroke="var(--prs-cta-fg)"
        strokeWidth="1.75"
        strokeLinejoin="miter"
      />
      <line x1="12" y1="16" x2="21.5" y2="16" stroke="var(--prs-racing-red)" strokeWidth="2" />
    </svg>
  );
}

/**
 * Architectural top navigation bar aligned with Porsche Design System header grammar.
 */
export function PorscheHeader({
  locale = "zh",
  activeNav = "models",
  onNavChange,
}: {
  locale?: "zh" | "en";
  activeNav?: string;
  onNavChange?: (id: string) => void;
}) {
  const isZh = locale === "zh";
  const items = [
    { id: "models", zh: "车型系列", en: "Models" },
    { id: "configurator", zh: "选装配置", en: "Configurator" },
    { id: "allocations", zh: "工厂排产", en: "Allocations" },
    { id: "telemetry", zh: "赛道遥测", en: "Track Telemetry" },
  ];

  return (
    <header
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        borderColor: "var(--prs-border)",
      }}
      className="border-b px-4 py-3.5 sm:px-8"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <StuttgartMark className="h-7 w-7" />
          <span
            style={{ fontFamily: "var(--prs-font-display)" }}
            className="text-xs font-bold tracking-[0.22em] text-[var(--prs-ink)] uppercase sm:text-sm"
          >
            STUTTGART DYNAMICS
          </span>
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
                  color: active ? "var(--prs-ink)" : "var(--prs-ink-muted)",
                  borderBottomColor: active ? "var(--prs-ink)" : "transparent",
                }}
                className="prs-motion cursor-pointer border-b-2 px-3 py-1.5 text-xs font-semibold hover:text-[var(--prs-ink)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
              >
                {isZh ? item.zh : item.en}
              </button>
            );
          })}
        </nav>

        <div className="hidden items-center gap-2 font-mono text-[11px] font-semibold text-[var(--prs-ink-muted)] sm:flex">
          <span className="h-2 w-2 rounded-full bg-[var(--prs-racing-red)]" />
          <span>SD-91 · MY2026</span>
        </div>
      </div>
    </header>
  );
}

export type WheelDesign = "centerlock" | "twinspoke" | "magnesium";

/**
 * Multi-layered precision studio GT coupe profile SVG with overhead softbox lighting,
 * metallic paint reflections, drilled ceramic brake rotors, and active swan-neck wing.
 */
export function CoupeSilhouetteSvg({
  bodyColor = "#d2d5dc",
  caliperColor = "#d5001c",
  wheelDesign = "centerlock",
  lowered = false,
  swanNeckWing = true,
  studioDark = false,
  className = "w-full h-auto",
}: {
  bodyColor?: string;
  caliperColor?: string;
  wheelDesign?: WheelDesign;
  lowered?: boolean;
  swanNeckWing?: boolean;
  studioDark?: boolean;
  className?: string;
}) {
  const uid = React.useId().replace(/:/g, "");
  const rideOffset = lowered ? 4 : 0;
  const lineColor = studioDark ? "rgba(251,252,255,0.22)" : "var(--prs-border)";
  const outlineStroke = studioDark ? "rgba(251,252,255,0.42)" : "rgba(1,2,5,0.55)";

  const renderWheel = (cx: number, cy: number) => (
    <g key={cx}>
      {/* Tire carcass */}
      <circle cx={cx} cy={cy} r="31" fill="#0d0e12" stroke="#34363d" strokeWidth="1.5" />
      <circle cx={cx} cy={cy} r="25" fill="#17181d" stroke="#5e616a" strokeWidth="1" />
      {/* Ventilated cross-drilled brake rotor */}
      <circle cx={cx} cy={cy} r="17" fill="#32353d" stroke="#6b6d76" strokeWidth="1" />
      <circle
        cx={cx}
        cy={cy}
        r="12.5"
        fill="none"
        stroke="#989ba6"
        strokeWidth="1"
        strokeDasharray="1.5 3.5"
      />
      {/* 6-Piston Monobloc Caliper */}
      <path
        d={`M${cx + 8} ${cy - 12} A 14.5 14.5 0 0 1 ${cx + 13} ${cy + 7}`}
        fill="none"
        stroke={caliperColor}
        strokeWidth="5.5"
        strokeLinecap="round"
      />
      {/* Forged Rim Spokes */}
      {wheelDesign === "centerlock" ? (
        <>
          {[0, 36, 72, 108, 144].map((deg) => (
            <line
              key={deg}
              x1={cx - 21}
              y1={cy}
              x2={cx + 21}
              y2={cy}
              stroke="#e5e7eb"
              strokeWidth="1.5"
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
          <circle cx={cx} cy={cy} r="5.5" fill="#141519" stroke="#d8d9de" strokeWidth="1.2" />
          <circle cx={cx} cy={cy} r="2.8" fill={caliperColor} />
        </>
      ) : wheelDesign === "twinspoke" ? (
        <>
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
              <line
                x1={cx - 2.6}
                y1={cy - 5}
                x2={cx - 4.6}
                y2={cy - 22}
                stroke="#f0f2f5"
                strokeWidth="1.8"
              />
              <line
                x1={cx + 2.6}
                y1={cy - 5}
                x2={cx + 4.6}
                y2={cy - 22}
                stroke="#f0f2f5"
                strokeWidth="1.8"
              />
            </g>
          ))}
          <circle cx={cx} cy={cy} r="4.2" fill="#fbfcff" stroke="#26282e" strokeWidth="1.2" />
        </>
      ) : (
        <>
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1={cx - 22}
              y1={cy}
              x2={cx + 22}
              y2={cy}
              stroke="#c5ad80"
              strokeWidth="2.4"
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
          <circle cx={cx} cy={cy} r="4.5" fill="#c5ad80" stroke="#1c1d22" strokeWidth="1.2" />
        </>
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 560 190"
      className={className}
      role="img"
      aria-label="Stuttgart Dynamics 91 precision studio profile"
    >
      <defs>
        <linearGradient id={`prsHighlight-${uid}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.46" />
          <stop offset="48%" stopColor="#ffffff" stopOpacity="0.06" />
          <stop offset="100%" stopColor="#000000" stopOpacity="0.28" />
        </linearGradient>
        <linearGradient id={`prsGlass-${uid}`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2c313d" />
          <stop offset="50%" stopColor="#12141a" />
          <stop offset="100%" stopColor="#090a0e" />
        </linearGradient>
        <radialGradient id={`prsFloor-${uid}`} cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#000000" stopOpacity={studioDark ? "0.8" : "0.28"} />
          <stop offset="100%" stopColor="#000000" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Subtle architectural wind-tunnel calibration grid */}
      <g stroke={lineColor} strokeWidth="0.8" strokeDasharray="3 5">
        <line x1="28" y1="34" x2="532" y2="34" />
        <line x1="28" y1="158" x2="532" y2="158" />
        <line x1="145" y1="22" x2="145" y2="168" />
        <line x1="422" y1="22" x2="422" y2="168" />
      </g>

      {/* Studio contact shadow */}
      <ellipse cx="284" cy="158" rx="236" ry="9" fill={`url(#prsFloor-${uid})`} />

      <g
        style={{
          transform: `translateY(${rideOffset}px)`,
          transition: "transform var(--prs-dur-moderate) var(--prs-ease-out)",
        }}
      >
        {/* Swan-neck active motorsport rear wing */}
        {swanNeckWing ? (
          <g>
            <path
              d="M446 65 L516 54 L518 62 L452 72 Z"
              fill="#17181d"
              stroke={outlineStroke}
              strokeWidth="1"
            />
            <path d="M466 68 L458 84 L465 84 L473 67 Z" fill="#2b2c31" />
            <path d="M494 64 L489 82 L495 82 L500 63 Z" fill="#2b2c31" />
            <rect x="511" y="52" width="6" height="16" rx="1" fill="#d5001c" />
          </g>
        ) : (
          <path d="M462 76 L502 72 L498 78 L465 81 Z" fill="#26282e" />
        )}

        {/* Primary sculpted GT fastback silhouette */}
        <path
          d="M44 126 C52 103, 92 92, 146 78 C196 52, 266 44, 344 59 C396 70, 444 77, 496 93 C512 98, 518 112, 512 128 L496 135 L460 135 C456 96, 388 96, 384 135 L184 135 C180 96, 112 96, 108 135 L54 135 C42 135, 39 131, 44 126 Z"
          fill={bodyColor}
          stroke={outlineStroke}
          strokeWidth="1.4"
          style={{
            transition: "fill var(--prs-dur-moderate) var(--prs-ease-base)",
          }}
        />
        {/* Metallic studio clear-coat sheen overlay */}
        <path
          d="M44 126 C52 103, 92 92, 146 78 C196 52, 266 44, 344 59 C396 70, 444 77, 496 93 C512 98, 518 112, 512 128 L496 135 L460 135 C456 96, 388 96, 384 135 L184 135 C180 96, 112 96, 108 135 L54 135 C42 135, 39 131, 44 126 Z"
          fill={`url(#prsHighlight-${uid})`}
        />

        {/* Carbon front splitter & side skirt rocker */}
        <path d="M40 132 L106 132 L104 139 L48 138 Z" fill="#141519" />
        <rect x="184" y="131" width="200" height="7" rx="2" fill="#141519" />
        <path d="M460 131 L512 128 L506 138 L460 138 Z" fill="#141519" />

        {/* Greenhouse glass + B-pillar + carbon bucket headrest */}
        <path
          d="M172 79 C216 56, 278 50, 356 67 C376 72, 392 78, 404 86 L168 88 Z"
          fill={`url(#prsGlass-${uid})`}
          stroke={outlineStroke}
          strokeWidth="1"
        />
        <line x1="274" y1="56" x2="262" y2="87" stroke="#2c2e36" strokeWidth="4" />
        <path d="M242 86 L248 68 C250 64, 257 65, 257 70 L254 86 Z" fill="#23252c" />

        {/* Side aero mirror & fender vent */}
        <ellipse
          cx="188"
          cy="84"
          rx="10"
          ry="5"
          fill={bodyColor}
          stroke={outlineStroke}
          strokeWidth="1"
        />
        <path d="M188 102 L202 102 L198 124 L184 124 Z" fill="#141519" fillOpacity="0.82" />
        <path d="M358 102 L382 99 L378 122 L352 122 Z" fill="#141519" fillOpacity="0.72" />

        {/* Sculpted door shoulder crease & flush handle */}
        <path
          d="M198 96 C255 93, 315 94, 376 90"
          fill="none"
          stroke="#ffffff"
          strokeOpacity="0.45"
          strokeWidth="1.2"
        />
        <rect x="298" y="96" width="16" height="3.2" rx="1.5" fill="#141519" fillOpacity="0.65" />

        {/* Signature Matrix LED headlamp & full-width Racing Red rear lightbar */}
        <path
          d="M62 103 C74 96, 88 94, 98 96 L92 104 L62 106 Z"
          fill="#fbfcff"
          fillOpacity="0.92"
        />
        <line
          x1="484"
          y1="97"
          x2="513"
          y2="103"
          stroke="#d5001c"
          strokeWidth="3.8"
          strokeLinecap="round"
        />
      </g>

      {renderWheel(146, 130)}
      {renderWheel(422, 130)}
    </svg>
  );
}

/**
 * Signature Stuttgart Central 9,000 RPM Tachometer & Sport Chrono Telemetry Dial.
 */
export function PorscheChronoDial({
  rpm = 7200,
  modeLabel = "SPORT PLUS",
  shiftMs = 62,
  exhaustDb = 96,
  redline = false,
}: {
  rpm?: number;
  modeLabel?: string;
  shiftMs?: number;
  exhaustDb?: number;
  redline?: boolean;
}) {
  const clamped = Math.max(800, Math.min(9000, rpm));
  const ratio = clamped / 9000;
  // Sweep from -135 deg to +135 deg
  const angleDeg = -135 + ratio * 270;

  return (
    <div
      style={{
        backgroundColor: "var(--prs-stage-bg)",
        borderColor: "var(--prs-stage-border)",
        color: "var(--prs-stage-ink)",
        borderRadius: "var(--prs-radius-md)",
      }}
      className="flex flex-col items-center justify-between gap-3 border p-4"
    >
      <div className="flex w-full items-center justify-between font-mono text-[10px] tracking-[0.12em] uppercase">
        <span style={{ color: "var(--prs-stage-muted)" }}>CHRONO TELEMETRY</span>
        <span style={{ color: redline ? "#ff5c70" : "#fbfcff" }} className="font-bold">
          {modeLabel}
        </span>
      </div>

      <svg viewBox="0 0 180 146" className="h-32 w-40" aria-hidden="true">
        {/* Outer machined bezel */}
        <circle cx="90" cy="82" r="64" fill="#14151a" stroke="#34363d" strokeWidth="2.5" />
        {/* Tick marks 0..9 */}
        {Array.from({ length: 10 }, (_, i) => {
          const deg = -135 + (i / 9) * 270;
          const rad = ((deg - 90) * Math.PI) / 180;
          const x1 = 90 + Math.cos(rad) * 51;
          const y1 = 82 + Math.sin(rad) * 51;
          const x2 = 90 + Math.cos(rad) * 59;
          const y2 = 82 + Math.sin(rad) * 59;
          const lx = 90 + Math.cos(rad) * 41;
          const ly = 82 + Math.sin(rad) * 41;
          const isRed = i >= 8;
          return (
            <g key={i}>
              <line
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke={isRed ? "#d5001c" : "#fbfcff"}
                strokeWidth={isRed ? "2.4" : "1.6"}
              />
              <text
                x={lx}
                y={ly + 3}
                textAnchor="middle"
                fill={isRed ? "#ff5c70" : "#a3a6b2"}
                fontSize="8.5"
                fontFamily="monospace"
                fontWeight="700"
              >
                {i}
              </text>
            </g>
          );
        })}

        {/* Redline arc 8-9k RPM */}
        <path
          d="M 140 53 A 58 58 0 0 1 131 123"
          fill="none"
          stroke="#d5001c"
          strokeWidth="3"
          strokeOpacity="0.85"
        />

        {/* Animated Needle */}
        <g
          style={{
            transform: `rotate(${angleDeg}deg)`,
            transformOrigin: "90px 82px",
            transition: "transform var(--prs-dur-long) var(--prs-ease-out)",
          }}
        >
          <line
            x1="90"
            y1="86"
            x2="90"
            y2="29"
            stroke="#d5001c"
            strokeWidth="2.6"
            strokeLinecap="round"
          />
          <circle cx="90" cy="82" r="6" fill="#212225" stroke="#fbfcff" strokeWidth="1.6" />
        </g>

        {/* Digital RPM & Gear Readout */}
        <rect x="61" y="102" width="58" height="20" rx="2" fill="#07070a" stroke="#2c2e36" />
        <text
          x="90"
          y="115"
          textAnchor="middle"
          fill="#fbfcff"
          fontSize="10"
          fontFamily="monospace"
          fontWeight="700"
        >
          {clamped.toLocaleString("en-US")}
        </text>
      </svg>

      <div className="prs-tabular grid w-full grid-cols-2 gap-2 border-t border-[#2c2e36] pt-2.5 font-mono text-[10.5px]">
        <div>
          <div style={{ color: "var(--prs-stage-muted)" }}>PDK SHIFT</div>
          <div className="font-bold text-[#fbfcff]">{shiftMs} ms</div>
        </div>
        <div className="text-right">
          <div style={{ color: "var(--prs-stage-muted)" }}>EXHAUST</div>
          <div className="font-bold text-[#fbfcff]">{exhaustDb} dB</div>
        </div>
      </div>
    </div>
  );
}

/**
 * Official Porsche Design System Segmented Control (4px precision group).
 */
export function PorscheSegmentedControl<T extends string>({
  options,
  value,
  onChange,
  ariaLabel,
}: {
  options: Array<{ value: T; label: string }>;
  value: T;
  onChange: (val: T) => void;
  ariaLabel: string;
}) {
  return (
    <div
      role="group"
      aria-label={ariaLabel}
      style={{
        backgroundColor: "var(--prs-bg-surface)",
        borderColor: "var(--prs-border)",
        borderRadius: "var(--prs-radius-sm)",
      }}
      className="inline-flex flex-wrap gap-1 border p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            aria-pressed={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--prs-cta-bg)" : "transparent",
              color: active ? "var(--prs-cta-fg)" : "var(--prs-ink-secondary)",
              borderRadius: "3px",
            }}
            className="prs-motion cursor-pointer px-3 py-1.5 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
          >
            {opt.label}
          </button>
        );
      })}
    </div>
  );
}

/**
 * Official Porsche Design System Hairline Accordion (p-accordion grammar).
 */
export function PorscheAccordion({
  title,
  meta,
  defaultOpen = false,
  children,
}: {
  title: string;
  meta?: string;
  defaultOpen?: boolean;
  children: React.ReactNode;
}) {
  const [open, setOpen] = React.useState(defaultOpen);
  return (
    <div style={{ borderColor: "var(--prs-border)" }} className="border-b">
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="prs-motion flex w-full cursor-pointer items-center justify-between gap-3 py-4 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)]"
      >
        <span
          style={{ fontFamily: "var(--prs-font-display)" }}
          className="text-sm font-bold text-[var(--prs-ink)] sm:text-base"
        >
          {title}
        </span>
        <span className="flex items-center gap-3">
          {meta ? (
            <span className="prs-tabular font-mono text-xs text-[var(--prs-ink-muted)]">
              {meta}
            </span>
          ) : null}
          <ChevronDown
            size={16}
            style={{ transform: open ? "rotate(180deg)" : "rotate(0deg)" }}
            className="prs-motion text-[var(--prs-ink-secondary)]"
          />
        </span>
      </button>
      {open ? (
        <div className="prs-reveal pb-4 text-xs text-[var(--prs-ink-secondary)]">{children}</div>
      ) : null}
    </div>
  );
}

export function PorscheSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="prs-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function PorscheSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--prs-radius-sm)" }}
      className={`prs-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type PorscheButtonVariant = "primary" | "secondary" | "ghost" | "danger" | "stage-light";

export interface PorscheButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: PorscheButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function PorscheButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: PorscheButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--prs-cta-bg)",
          color: "var(--prs-cta-fg)",
          borderColor: "var(--prs-cta-bg)",
        }
      : variant === "stage-light"
        ? {
            backgroundColor: "#fbfcff",
            color: "#010205",
            borderColor: "#fbfcff",
          }
        : variant === "secondary"
          ? {
              backgroundColor: "transparent",
              color: "var(--prs-ink)",
              borderColor: "var(--prs-ink)",
            }
          : variant === "danger"
            ? {
                backgroundColor: "var(--prs-racing-red)",
                color: "#ffffff",
                borderColor: "var(--prs-racing-red)",
              }
            : {
                backgroundColor: "transparent",
                color: "var(--prs-ink)",
                borderColor: "transparent",
              };

  const sizeClass = size === "sm" ? "px-3.5 py-2 text-xs gap-1.5" : "px-5 py-2.5 text-sm gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--prs-radius-sm)",
        fontFamily: "var(--prs-font-sans)",
        ...style,
      }}
      className={[
        "prs-motion inline-flex min-w-0 cursor-pointer items-center justify-center border font-semibold tracking-[0.01em] whitespace-nowrap select-none",
        variant === "ghost" ? "hover:bg-[var(--prs-bg-hover)]" : "",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--prs-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <PorscheSpinner size={size === "sm" ? 13 : 15} /> : null}
      {children}
    </button>
  );
}

export interface PorscheTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function PorscheTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: PorscheTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-xs font-semibold tracking-[0.02em] text-[var(--prs-ink)]"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--prs-bg-canvas)",
          borderColor: error ? "var(--prs-border-error)" : "var(--prs-border-strong)",
          borderRadius: "var(--prs-radius-sm)",
          color: "var(--prs-ink)",
        }}
        className={`prs-input-ring prs-motion w-full border px-3.5 py-2.5 text-sm outline-none ${
          error ? "prs-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--prs-racing-red-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <AlertCircle size={14} strokeWidth={1.75} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-xs text-[var(--prs-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type PorscheTagTone = "neutral" | "success" | "warning" | "error" | "info";

export function PorscheTag({
  tone = "neutral",
  children,
}: {
  tone?: PorscheTagTone;
  children: React.ReactNode;
}) {
  const map: Record<PorscheTagTone, { bg: string; fg: string }> = {
    neutral: { bg: "var(--prs-bg-surface)", fg: "var(--prs-ink)" },
    success: { bg: "var(--prs-success-soft)", fg: "var(--prs-success-ink)" },
    warning: { bg: "var(--prs-warning-soft)", fg: "var(--prs-warning-ink)" },
    error: { bg: "var(--prs-racing-red-soft)", fg: "var(--prs-racing-red-ink)" },
    info: { bg: "var(--prs-info-soft)", fg: "var(--prs-info-ink)" },
  };
  return (
    <span
      style={{
        backgroundColor: map[tone].bg,
        color: map[tone].fg,
        borderRadius: "var(--prs-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 px-2.5 py-1 text-[11px] font-semibold tracking-[0.02em] whitespace-nowrap"
    >
      {children}
    </span>
  );
}

export function PorscheCard({
  surface = "surface",
  className = "",
  children,
}: {
  surface?: "canvas" | "surface" | "elevated";
  className?: string;
  children: React.ReactNode;
}) {
  const bg =
    surface === "canvas"
      ? "var(--prs-bg-canvas)"
      : surface === "elevated"
        ? "var(--prs-bg-elevated)"
        : "var(--prs-bg-surface)";
  return (
    <div
      style={{
        backgroundColor: bg,
        borderColor: "var(--prs-border)",
        borderRadius: "var(--prs-radius-md)",
        boxShadow: surface === "canvas" ? "var(--prs-shadow-card)" : "none",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function PorscheSwitch({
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
        backgroundColor: checked ? "var(--prs-cta-bg)" : "var(--prs-bg-subtle)",
        borderColor: checked ? "var(--prs-cta-bg)" : "var(--prs-border-strong)",
        borderRadius: "var(--prs-radius-pill)",
      }}
      className="prs-motion relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--prs-border-focus)] focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--prs-bg-canvas)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--prs-cta-fg)" : "var(--prs-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "var(--prs-radius-pill)",
        }}
        className="prs-motion block h-4 w-4"
      />
    </button>
  );
}

export default function PorschePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [sportExhaust, setSportExhaust] = React.useState(true);
  const [commissionCode, setCommissionCode] = React.useState("SD91-2026");
  const [driveSeg, setDriveSeg] = React.useState<"normal" | "sport" | "track">("sport");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const codeInvalid = !/^SD91-\d{4}$/.test(commissionCode.trim());
  const rpmByMode = driveSeg === "track" ? 8750 : driveSeg === "sport" ? 6400 : 3100;

  const runDampingTest = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--prs-bg-canvas)",
        color: "var(--prs-ink)",
        fontFamily: "var(--prs-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-8 sm:px-6 lg:px-10"
    >
      <div className="mx-auto max-w-6xl space-y-8">
        {/* Header */}
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--prs-border)] pb-6">
          <div className="flex items-center gap-3.5">
            <StuttgartMark className="h-9 w-9" />
            <div>
              <div className="font-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--prs-ink-muted)] uppercase">
                {isZh ? "斯图加特动力 · 原语实验室" : "STUTTGART DYNAMICS · PRIMITIVES LAB"}
              </div>
              <h1
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="mt-1 text-2xl font-bold tracking-[-0.03em] text-[var(--prs-ink)] sm:text-3xl"
              >
                {isZh
                  ? "德系高反差单色控件、Sport Chrono 与 4px 精密几何"
                  : "Monochrome Precision, Sport Chrono & 4px Switchgear"}
              </h1>
            </div>
          </div>
          <PorscheTag tone="error">
            {isZh ? "竞速红 #D5001C 严苛限用于警示" : "RACING RED #D5001C · ALERTS ONLY"}
          </PorscheTag>
        </div>

        {/* 1. Buttons & Validation */}
        <div className="grid gap-6 lg:grid-cols-2">
          <PorscheCard className="space-y-5 p-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-base font-bold tracking-[-0.02em]"
              >
                {isZh ? "1. 黑白反相按钮与加载边界态" : "1. High-Contrast 4px Buttons & Loading"}
              </h2>
              <PorscheButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <Sliders size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止模拟"
                      : "Stop Sim"
                    : isZh
                      ? "模拟 WLTP 核算"
                      : "Simulate WLTP"}
                </span>
              </PorscheButton>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <PorscheButton variant="primary" loading={simLoading}>
                <span>
                  {simLoading
                    ? isZh
                      ? "计算交付配置…"
                      : "Calculating Spec…"
                    : isZh
                      ? "配置 GT-91"
                      : "Configure GT-91"}
                </span>
              </PorscheButton>
              <PorscheButton variant="secondary">
                <span>{isZh ? "预约试驾" : "Book Drive"}</span>
              </PorscheButton>
              <PorscheButton variant="ghost">
                <span>{isZh ? "技术规格" : "Tech Specs"}</span>
              </PorscheButton>
              <PorscheButton variant="danger">
                <ShieldAlert size={14} />
                <span>{isZh ? "制动告警复位" : "Brake Reset"}</span>
              </PorscheButton>
              <PorscheButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </PorscheButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--prs-bg-canvas)",
                borderColor: "var(--prs-border)",
                borderRadius: "var(--prs-radius-sm)",
              }}
              className="space-y-2 border p-4"
            >
              {simLoading ? (
                <>
                  <PorscheSkeleton className="h-4 w-3/4" />
                  <PorscheSkeleton className="h-3 w-1/2" />
                </>
              ) : (
                <div className="prs-tabular flex items-center justify-between font-mono text-xs">
                  <span className="text-[var(--prs-ink-secondary)]">
                    {isZh ? "0–100 km/h 实测加速" : "0–100 km/h Sprint"}
                  </span>
                  <span className="font-bold text-[var(--prs-ink)]">2.8 s · 478 kW</span>
                </div>
              )}
            </div>
          </PorscheCard>

          <PorscheCard className="space-y-5 p-6">
            <h2
              style={{ fontFamily: "var(--prs-font-display)" }}
              className="text-base font-bold tracking-[-0.02em]"
            >
              {isZh ? "2. 竞速红校验报错与座舱开关" : "2. Racing-Red Validation & Switchgear"}
            </h2>

            <PorscheTextField
              id="prs-prim-code"
              label={isZh ? "工厂排产交付码" : "Factory Commission Code"}
              value={commissionCode}
              onChange={(e) => setCommissionCode(e.target.value.toUpperCase())}
              placeholder="SD91-2026"
              error={
                codeInvalid
                  ? isZh
                    ? "交付码无效：格式应为 SD91- 加四位数字（如 SD91-2026）。"
                    : "Invalid commission code: use SD91- followed by 4 digits (e.g. SD91-2026)."
                  : null
              }
              hint={
                isZh
                  ? '破坏格式将立即触发竞速红边框、aria-invalid 与 role="alert"'
                  : 'Modify format to trigger racing-red border, aria-invalid & role="alert"'
              }
            />

            <div
              style={{
                backgroundColor: "var(--prs-bg-canvas)",
                borderColor: "var(--prs-border)",
                borderRadius: "var(--prs-radius-sm)",
              }}
              className="flex items-center justify-between gap-3 border p-4"
            >
              <div className="min-w-0">
                <div className="text-xs font-semibold text-[var(--prs-ink)]">
                  {isZh ? "运动排气声浪阀门" : "Sport Exhaust Acoustic Valve"}
                </div>
                <div className="mt-0.5 text-xs text-[var(--prs-ink-muted)]">
                  {sportExhaust
                    ? isZh
                      ? "已开启 · 赛道级 98 dB 声浪响应"
                      : "Active · Track-tuned 98 dB acoustic profile"
                    : isZh
                      ? "已关闭 · 城市静音巡航模式"
                      : "Closed · Quiet urban touring profile"}
                </div>
              </div>
              <PorscheSwitch
                checked={sportExhaust}
                onChange={setSportExhaust}
                label={isZh ? "运动排气声浪阀门" : "Sport Exhaust Acoustic Valve"}
              />
            </div>

            <div className="flex flex-wrap gap-2">
              <PorscheTag tone="neutral">{isZh ? "标准配置" : "Standard"}</PorscheTag>
              <PorscheTag tone="success">{isZh ? "已排产" : "Scheduled"}</PorscheTag>
              <PorscheTag tone="warning">{isZh ? "选装审核" : "Spec Review"}</PorscheTag>
              <PorscheTag tone="error">{isZh ? "胎压警告" : "TPMS Alert"}</PorscheTag>
              <PorscheTag tone="info">{isZh ? "OTA 已连接" : "Telemetry Live"}</PorscheTag>
            </div>
          </PorscheCard>
        </div>

        {/* 2. Segmented Control + Sport Chrono Dial + Hairline Accordion */}
        <div className="grid gap-6 lg:grid-cols-12">
          <PorscheCard surface="canvas" className="space-y-4 p-6 lg:col-span-7">
            <h2
              style={{ fontFamily: "var(--prs-font-display)" }}
              className="text-base font-bold tracking-[-0.02em]"
            >
              {isZh
                ? "3. PDS 分段控制器与技术参数折叠器"
                : "3. PDS Segmented Control & Hairline Accordion"}
            </h2>
            <PorscheSegmentedControl
              ariaLabel="Drive profile"
              value={driveSeg}
              onChange={setDriveSeg}
              options={[
                { value: "normal", label: "Normal · 3,100 RPM" },
                { value: "sport", label: "Sport · 6,400 RPM" },
                { value: "track", label: "Track · 8,750 RPM" },
              ]}
            />
            <div className="border-t border-[var(--prs-border)]">
              <PorscheAccordion
                title={isZh ? "动力总成与自然吸气红区" : "Powertrain & Redline Calibration"}
                meta="478 kW / 9,000 RPM"
                defaultOpen
              >
                {isZh
                  ? "水平对置六缸精密平衡设计，搭配 7 速双离合传动系统，赛道模式下换挡时间低至 48 ms。"
                  : "Flat-six precision architecture paired with 7-speed dual-clutch gearbox shifting in 48 ms on track."}
              </PorscheAccordion>
              <PorscheAccordion
                title={isZh ? "碳陶瓷复合制动 (PCCB)" : "Ceramic Composite Brakes (PCCB)"}
                meta="420 mm · 6-Piston"
              >
                {isZh
                  ? "前 420 mm / 后 390 mm 交叉钻孔陶瓷制动盘，相比铸铁盘减重约 50%，连续重刹零热衰退。"
                  : "420 mm front / 390 mm rear cross-drilled ceramic rotors cutting unsprung mass by 50%."}
              </PorscheAccordion>
            </div>
          </PorscheCard>

          <div className="lg:col-span-5">
            <PorscheChronoDial
              rpm={rpmByMode}
              modeLabel={driveSeg.toUpperCase()}
              shiftMs={driveSeg === "track" ? 48 : driveSeg === "sport" ? 72 : 140}
              exhaustDb={driveSeg === "track" ? 103 : driveSeg === "sport" ? 91 : 74}
              redline={driveSeg === "track"}
            />
          </div>
        </div>

        {/* 3. Motion Damping Scale */}
        <PorscheCard className="space-y-4 p-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              <Gauge size={18} strokeWidth={1.65} />
              <h2
                style={{ fontFamily: "var(--prs-font-display)" }}
                className="text-base font-bold tracking-[-0.02em]"
              >
                {isZh
                  ? "4. 官方 250ms / 400ms / 600ms 阻尼曲线"
                  : "4. Damped 250ms / 400ms / 600ms Motion Scale"}
              </h2>
            </div>
            <div className="flex items-center gap-2">
              <PorscheButton variant="primary" size="sm" onClick={runDampingTest}>
                <Play size={12} />
                <span>{isZh ? "触发阻尼测试" : "Run Damping"}</span>
              </PorscheButton>
              <PorscheButton variant="secondary" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </PorscheButton>
            </div>
          </div>

          <div className="grid gap-3 md:grid-cols-3">
            {[
              { name: "Short · 250ms", ms: 250, curve: "cubic-bezier(0.25, 0.1, 0.25, 1)" },
              { name: "Moderate · 400ms", ms: 400, curve: "cubic-bezier(0, 0, 0.2, 1)" },
              { name: "Long · 600ms", ms: 600, curve: "cubic-bezier(0.42, 0, 1, 1)" },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--prs-bg-canvas)",
                  borderColor: "var(--prs-border)",
                  borderRadius: "var(--prs-radius-sm)",
                }}
                className="space-y-2 border p-3.5"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[var(--prs-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--prs-ink-muted)]">{track.ms}ms</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--prs-bg-subtle)",
                    borderRadius: "var(--prs-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "14%",
                      backgroundColor: "var(--prs-cta-bg)",
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 2}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="flex items-center gap-2 text-xs text-[var(--prs-ink-muted)]">
            <Check size={14} className="text-[var(--prs-success-ink)]" />
            <span>
              {isZh
                ? "零橡胶过冲：性能读数、价格与选装代码保持绝对静止与等宽对齐。"
                : "Zero rubbery overshoot: telemetry splits, pricing, and option codes stay tabular and steady."}
            </span>
          </div>
        </PorscheCard>
      </div>
    </div>
  );
}
