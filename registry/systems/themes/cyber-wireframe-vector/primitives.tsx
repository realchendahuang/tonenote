import {
  Activity,
  AlertCircle,
  Box,
  Check,
  Compass,
  Cpu,
  Crosshair,
  Grid3X3,
  Layers,
  Radio,
  RotateCcw,
  Sliders,
  Terminal,
  Zap,
} from "lucide-react";
import * as React from "react";

export type VctLocale = "zh" | "en";
export type VctBeamId = "cyan" | "emerald";
export type VctIconSize = "xs" | "sm" | "md" | "lg";
export type VctBadgeTone = "beam" | "cyan" | "emerald" | "amber" | "crimson" | "muted";
export type VctPolyShape = "octahedron" | "cycle-grid" | "torus" | "canyon";
export type VctGridDensity = "low" | "med" | "high";
export type VctScanSpeed = "slow" | "normal" | "fast";

export function vctBeamClass(beam: VctBeamId): string {
  return `vct-beam-${beam}`;
}

const ICON_SCALE: Record<VctIconSize, { size: number; strokeWidth: number }> = {
  xs: { size: 14, strokeWidth: 1.55 },
  sm: { size: 16, strokeWidth: 1.45 },
  md: { size: 18, strokeWidth: 1.45 },
  lg: { size: 22, strokeWidth: 1.35 },
};

/**
 * Clean-room pure-outline wireframe octahedral emblem (zero solid fills).
 */
export function VctPolyMark({ className = "h-8 w-8" }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="32" height="32" rx="2" stroke="var(--vct-beam)" strokeWidth="1.15" />
      <polygon points="18,6 29,18 18,30 7,18" stroke="var(--vct-beam)" strokeWidth="1.2" />
      <polyline points="18,6 18,30" stroke="var(--vct-emerald)" strokeWidth="0.95" />
      <polyline points="7,18 18,14 29,18" stroke="var(--vct-beam)" strokeWidth="0.95" />
      <polyline
        points="7,18 18,22 29,18"
        stroke="var(--vct-emerald)"
        strokeWidth="0.9"
        strokeDasharray="2 2"
      />
    </svg>
  );
}

export function VctIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: VctIconSize;
  className?: string;
}) {
  const cfg = ICON_SCALE[size];
  return (
    <Icon
      size={cfg.size}
      strokeWidth={cfg.strokeWidth}
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    />
  );
}

export function VctLoader({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 20 20"
      fill="none"
      className={`vct-vector-spin ${className}`}
      aria-hidden="true"
    >
      <polygon
        points="10,2 18,10 10,18 2,10"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.4"
      />
      <polyline points="10,2 18,10 10,18" stroke="currentColor" strokeWidth="1.6" />
    </svg>
  );
}

/**
 * Pure-outline 1px hollow vector wireframe frame with optional corner [+] vertex crosshairs.
 */
export function VctWireframeBox({
  children,
  active = false,
  showCrosshairs = true,
  className = "",
}: {
  children: React.ReactNode;
  active?: boolean;
  showCrosshairs?: boolean;
  className?: string;
}) {
  return (
    <div
      className={`${active ? "vct-wireframe-active" : "vct-wireframe"} vct-frame-draw min-w-0 ${className}`}
    >
      {showCrosshairs ? (
        <>
          <span
            aria-hidden="true"
            className="vct-mono pointer-events-none absolute top-1 left-1.5 text-[10px] leading-none text-[var(--vct-beam-text)] opacity-75"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="vct-mono pointer-events-none absolute top-1 right-1.5 text-[10px] leading-none text-[var(--vct-beam-text)] opacity-75"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="vct-mono pointer-events-none absolute bottom-1 left-1.5 text-[10px] leading-none text-[var(--vct-beam-text)] opacity-75"
          >
            +
          </span>
          <span
            aria-hidden="true"
            className="vct-mono pointer-events-none absolute right-1.5 bottom-1 text-[10px] leading-none text-[var(--vct-beam-text)] opacity-75"
          >
            +
          </span>
        </>
      ) : null}
      {children}
    </div>
  );
}

/**
 * Iconic 1982 perspective 3D horizon wire mesh + hollow inline SVG polyhedron stage (zero solid fills).
 */
export function VctHorizonMesh({
  shape = "octahedron",
  animated = true,
  density = "med",
  speed = "normal",
  showGrid = true,
  label = "VECTOR STAGE · 60.0 HZ",
  className = "",
}: {
  shape?: VctPolyShape;
  animated?: boolean;
  density?: VctGridDensity;
  speed?: VctScanSpeed;
  showGrid?: boolean;
  label?: string;
  className?: string;
}) {
  const gridCellSize =
    density === "high" ? "16px 11px" : density === "low" ? "38px 24px" : "26px 18px";
  const sweepDuration = speed === "fast" ? "2.8s" : speed === "slow" ? "9.2s" : "5.6s";

  return (
    <div
      className={`vct-chamber relative overflow-hidden border border-[var(--vct-beam)] ${className}`}
    >
      <div className="vct-mono relative z-20 flex items-center justify-between border-b border-[var(--vct-border)] px-3 py-1.5 text-[10px] tracking-[0.1em] text-[var(--vct-ink-muted)]">
        <span className="text-[var(--vct-beam-text)]">{label}</span>
        <span className="text-[var(--vct-emerald-text)]">FILL: NONE · {density.toUpperCase()}</span>
      </div>

      <div className="relative h-44 overflow-hidden sm:h-52" aria-hidden="true">
        <svg viewBox="0 0 420 176" fill="none" className="relative z-10 h-full w-full">
          {/* Pure-outline wireframe mountain ridge along the horizon */}
          <polyline
            points="0,104 42,74 78,94 128,56 176,88 228,48 282,84 334,62 384,92 420,76"
            stroke="var(--vct-emerald)"
            strokeWidth="1"
            strokeOpacity="0.65"
          />
          <polyline
            points="0,104 68,86 144,98 214,76 294,96 368,82 420,100"
            stroke="var(--vct-cyan)"
            strokeWidth="0.85"
            strokeOpacity="0.45"
          />

          {/* Selectable pure-outline 3D wireframe polyhedron */}
          {shape === "octahedron" ? (
            <g>
              <polygon
                points="210,18 258,64 210,100 162,64"
                stroke="var(--vct-beam)"
                strokeWidth="1.35"
              />
              <polyline points="210,18 210,100" stroke="var(--vct-beam)" strokeWidth="1" />
              <polyline
                points="162,64 210,50 258,64"
                stroke="var(--vct-emerald)"
                strokeWidth="1.05"
              />
              <polyline
                points="162,64 210,76 258,64"
                stroke="var(--vct-beam)"
                strokeWidth="0.9"
                strokeDasharray="3 3"
              />
              <circle cx="210" cy="18" r="2.2" stroke="var(--vct-emerald)" strokeWidth="1.1" />
              <circle cx="258" cy="64" r="2.2" stroke="var(--vct-beam)" strokeWidth="1.1" />
              <circle cx="162" cy="64" r="2.2" stroke="var(--vct-beam)" strokeWidth="1.1" />
            </g>
          ) : null}

          {shape === "cycle-grid" ? (
            <g>
              <polygon
                points="142,88 184,46 254,46 286,88"
                stroke="var(--vct-beam)"
                strokeWidth="1.3"
              />
              <polyline points="184,46 196,88" stroke="var(--vct-emerald)" strokeWidth="1" />
              <polyline points="254,46 238,88" stroke="var(--vct-emerald)" strokeWidth="1" />
              <ellipse
                cx="164"
                cy="84"
                rx="18"
                ry="12"
                stroke="var(--vct-beam)"
                strokeWidth="1.25"
              />
              <ellipse
                cx="262"
                cy="84"
                rx="18"
                ry="12"
                stroke="var(--vct-beam)"
                strokeWidth="1.25"
              />
              <line
                x1="110"
                y1="88"
                x2="146"
                y2="88"
                stroke="var(--vct-emerald)"
                strokeWidth="1.4"
              />
              <line x1="76" y1="92" x2="142" y2="92" stroke="var(--vct-beam)" strokeWidth="0.9" />
            </g>
          ) : null}

          {shape === "torus" ? (
            <g>
              <ellipse
                cx="210"
                cy="62"
                rx="64"
                ry="28"
                stroke="var(--vct-beam)"
                strokeWidth="1.3"
              />
              <ellipse
                cx="210"
                cy="62"
                rx="34"
                ry="13"
                stroke="var(--vct-emerald)"
                strokeWidth="1.15"
              />
              <ellipse
                cx="210"
                cy="62"
                rx="50"
                ry="21"
                stroke="var(--vct-beam)"
                strokeWidth="0.85"
                strokeDasharray="3 3"
              />
              <ellipse
                cx="210"
                cy="62"
                rx="18"
                ry="28"
                stroke="var(--vct-emerald)"
                strokeWidth="0.95"
              />
              <ellipse
                cx="210"
                cy="62"
                rx="42"
                ry="28"
                stroke="var(--vct-beam)"
                strokeWidth="0.9"
              />
            </g>
          ) : null}

          {shape === "canyon" ? (
            <g>
              {/* Receding 1982 Vector Trench / Canyon Wireframe */}
              <polyline
                points="0,18 118,54 176,84 210,104"
                stroke="var(--vct-beam)"
                strokeWidth="1.2"
              />
              <polyline
                points="420,18 302,54 244,84 210,104"
                stroke="var(--vct-beam)"
                strokeWidth="1.2"
              />
              <polyline
                points="0,46 92,72 162,92 210,104"
                stroke="var(--vct-emerald)"
                strokeWidth="1"
              />
              <polyline
                points="420,46 328,72 258,92 210,104"
                stroke="var(--vct-emerald)"
                strokeWidth="1"
              />
              {/* Canyon Wall Depth Ribs */}
              <polyline
                points="48,32 48,88 122,104"
                stroke="var(--vct-beam)"
                strokeWidth="0.9"
                strokeOpacity="0.85"
              />
              <polyline
                points="372,32 372,88 298,104"
                stroke="var(--vct-beam)"
                strokeWidth="0.9"
                strokeOpacity="0.85"
              />
              <polyline
                points="118,54 118,92 168,104"
                stroke="var(--vct-emerald)"
                strokeWidth="0.9"
                strokeOpacity="0.8"
              />
              <polyline
                points="302,54 302,92 252,104"
                stroke="var(--vct-emerald)"
                strokeWidth="0.9"
                strokeOpacity="0.8"
              />
              {/* Center Targeting Gate */}
              <polygon
                points="186,62 234,62 224,96 196,96"
                stroke="var(--vct-amber)"
                strokeWidth="1.15"
              />
              <line
                x1="210"
                y1="54"
                x2="210"
                y2="102"
                stroke="var(--vct-amber)"
                strokeWidth="0.8"
                strokeDasharray="2 2"
              />
            </g>
          ) : null}

          {/* Razor horizon divider */}
          <line
            x1="0"
            y1="106"
            x2="420"
            y2="106"
            stroke="var(--vct-grid-horizon)"
            strokeWidth="1.25"
          />
        </svg>

        {/* Perspective 3D wire mesh floor */}
        {showGrid ? (
          <div
            style={{
              backgroundSize: gridCellSize,
              animationDuration: sweepDuration,
            }}
            className={`vct-horizon-plane pointer-events-none absolute inset-x-[-40px] top-[107px] h-[116px] ${
              animated ? "vct-mesh-sweep" : ""
            }`}
          />
        ) : null}
      </div>
    </div>
  );
}

function buildLissajousPath(a: number, b: number, phaseOffsetDeg: number): string {
  const pts: string[] = [];
  const phase = (phaseOffsetDeg * Math.PI) / 180;
  const steps = 160;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * Math.PI * 2;
    const x = 140 + Math.sin(a * t + phase) * 102;
    const y = 84 + Math.sin(b * t) * 60;
    pts.push(`${i === 0 ? "M" : "L"}${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `${pts.join(" ")} Z`;
}

/**
 * Pure-outline mathematical XY Lissajous oscilloscope curve plot.
 */
export function VctScopePlot({
  ratioA = 3,
  ratioB = 4,
  phaseDeg = 45,
  dualBeam = true,
  className = "",
}: {
  ratioA?: number;
  ratioB?: number;
  phaseDeg?: number;
  dualBeam?: boolean;
  className?: string;
}) {
  const primaryPath = buildLissajousPath(ratioA, ratioB, phaseDeg);
  const secondaryPath = buildLissajousPath(ratioA, ratioB, phaseDeg + 90);

  return (
    <div className={`vct-chamber relative overflow-hidden p-2 ${className}`}>
      <svg
        viewBox="0 0 280 168"
        fill="none"
        className="h-44 w-full sm:h-48"
        role="img"
        aria-label={`XY Oscilloscope Lissajous ${ratioA}:${ratioB}`}
      >
        {/* Graticule divisions */}
        {[40, 90, 140, 190, 240].map((x) => (
          <line
            key={`gx-${x}`}
            x1={x}
            y1="8"
            x2={x}
            y2="160"
            stroke="var(--vct-border-faint)"
            strokeWidth="1"
          />
        ))}
        {[24, 54, 84, 114, 144].map((y) => (
          <line
            key={`gy-${y}`}
            x1="12"
            y1={y}
            x2="268"
            y2={y}
            stroke="var(--vct-border-faint)"
            strokeWidth="1"
          />
        ))}
        {/* Center XY crosshair axes */}
        <line
          x1="140"
          y1="8"
          x2="140"
          y2="160"
          stroke="var(--vct-border)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />
        <line
          x1="12"
          y1="84"
          x2="268"
          y2="84"
          stroke="var(--vct-border)"
          strokeWidth="1"
          strokeDasharray="3 3"
        />

        {dualBeam ? (
          <path
            d={secondaryPath}
            stroke="var(--vct-emerald)"
            strokeWidth="1.15"
            strokeOpacity="0.82"
          />
        ) : null}
        <path d={primaryPath} stroke="var(--vct-cyan)" strokeWidth="1.35" />
      </svg>
    </div>
  );
}

export function VctBeamPicker({
  value,
  onChange,
  locale = "zh",
}: {
  value: VctBeamId;
  onChange: (next: VctBeamId) => void;
  locale?: VctLocale;
}) {
  const isZh = locale === "zh";
  const options: Array<{ id: VctBeamId; label: string; dotVar: string }> = [
    {
      id: "cyan",
      label: isZh ? "磷光青 · CYAN" : "PHOSPHOR CYAN",
      dotVar: "var(--vct-cyan)",
    },
    {
      id: "emerald",
      label: isZh ? "矢量翡翠 · EMERALD" : "VECTOR EMERALD",
      dotVar: "var(--vct-emerald)",
    },
  ];

  return (
    <div
      role="radiogroup"
      aria-label={isZh ? "选择阴极射线磷光束通道" : "Select CRT phosphor beam channel"}
      className="flex flex-wrap items-center gap-2"
    >
      {options.map((opt) => {
        const active = value === opt.id;
        return (
          <button
            key={opt.id}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(opt.id)}
            className={`vct-mono vct-transition inline-flex items-center gap-2 rounded-[var(--vct-radius-ctrl)] border px-3 py-1.5 text-[11px] font-semibold tracking-[0.06em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)] ${
              active
                ? "border-[var(--vct-beam)] bg-[var(--vct-beam-soft)] text-[var(--vct-beam-text)]"
                : "border-[var(--vct-border-strong)] bg-transparent text-[var(--vct-ink-sub)] hover:border-[var(--vct-beam)] hover:text-[var(--vct-ink)]"
            }`}
          >
            <span
              style={{
                borderColor: opt.dotVar,
                backgroundColor: active ? opt.dotVar : "transparent",
              }}
              className="h-2 w-2 border"
              aria-hidden="true"
            />
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export interface VctButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "outline" | "solid" | "muted";
  size?: "sm" | "md";
  loading?: boolean;
}

export function VctButton({
  children,
  variant = "outline",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  ...rest
}: VctButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-xs gap-1.5" : "h-10 px-4 text-xs sm:text-sm gap-2";
  const variantCls =
    variant === "solid"
      ? "bg-[var(--vct-beam-fill)] text-[var(--vct-on-beam)] border border-[var(--vct-beam)] hover:opacity-90"
      : variant === "outline"
        ? "bg-transparent text-[var(--vct-beam-text)] border border-[var(--vct-beam)] hover:bg-[var(--vct-beam-soft)]"
        : "bg-transparent text-[var(--vct-ink-sub)] border border-[var(--vct-border-strong)] hover:border-[var(--vct-beam)] hover:text-[var(--vct-ink)]";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`vct-mono vct-transition inline-flex items-center justify-center rounded-[var(--vct-radius-ctrl)] font-semibold tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)] disabled:cursor-not-allowed disabled:opacity-45 ${sizeCls} ${variantCls} ${className}`}
      {...rest}
    >
      {loading ? <VctLoader className="h-3.5 w-3.5" /> : null}
      {children}
    </button>
  );
}

export function VctBadge({
  children,
  tone = "beam",
  className = "",
}: {
  children: React.ReactNode;
  tone?: VctBadgeTone;
  className?: string;
}) {
  const styles: Record<VctBadgeTone, string> = {
    beam: "border-[var(--vct-beam)] bg-[var(--vct-beam-soft)] text-[var(--vct-beam-text)]",
    cyan: "border-[var(--vct-cyan)] bg-[var(--vct-cyan-soft)] text-[var(--vct-cyan-text)]",
    emerald:
      "border-[var(--vct-emerald)] bg-[var(--vct-emerald-soft)] text-[var(--vct-emerald-text)]",
    amber: "border-[var(--vct-amber)] bg-[var(--vct-amber-soft)] text-[var(--vct-amber-text)]",
    crimson:
      "border-[var(--vct-crimson)] bg-[var(--vct-crimson-soft)] text-[var(--vct-crimson-text)]",
    muted: "border-[var(--vct-border-strong)] bg-transparent text-[var(--vct-ink-muted)]",
  };
  return (
    <span
      className={`vct-mono inline-flex items-center gap-1.5 rounded-[var(--vct-radius-ctrl)] border px-2 py-0.5 text-[10.5px] font-semibold tracking-[0.06em] ${styles[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

export interface VctInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helper?: string;
  error?: string;
}

export function VctInput({ label, helper, error, id, className = "", ...props }: VctInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errId = `${inputId}-err`;

  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={inputId}
        className="vct-mono block text-[11px] font-semibold tracking-[0.05em] text-[var(--vct-ink-sub)]"
      >
        {label}
      </label>
      <input
        id={inputId}
        aria-invalid={Boolean(error) || undefined}
        aria-describedby={error ? errId : undefined}
        className={`vct-chamber vct-mono vct-transition h-10 w-full px-3 text-sm text-[var(--vct-ink)] placeholder:text-[var(--vct-ink-muted)] hover:border-[var(--vct-beam)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)] ${
          error ? "border-[var(--vct-crimson)]" : "border-[var(--vct-border-strong)]"
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="flex items-center gap-1.5 text-xs font-medium text-[var(--vct-crimson-text)]"
        >
          <VctIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : helper ? (
        <p className="text-xs text-[var(--vct-ink-muted)]">{helper}</p>
      ) : null}
    </div>
  );
}

export function VctToggle({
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
    <div className="flex items-center justify-between gap-4 py-2">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--vct-ink)]">{label}</div>
        {description ? (
          <div className="text-xs text-[var(--vct-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        aria-label={label}
        onClick={() => onChange(!checked)}
        className={`vct-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-[var(--vct-radius-ctrl)] border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)] ${
          checked
            ? "border-[var(--vct-beam)] bg-[var(--vct-beam-soft)]"
            : "border-[var(--vct-border-strong)] bg-[var(--vct-bg-deep)]"
        }`}
      >
        <span
          className={`vct-transition h-4 w-4 rounded-[1px] ${
            checked
              ? "translate-x-5 bg-[var(--vct-beam-fill)]"
              : "translate-x-0 border border-[var(--vct-ink-muted)] bg-transparent"
          }`}
        />
      </button>
    </div>
  );
}

export function VctTabs<T extends string>({
  items,
  value,
  onChange,
  ariaLabel = "Vector console tabs",
}: {
  items: Array<{ id: T; label: string }>;
  value: T;
  onChange: (next: T) => void;
  ariaLabel?: string;
}) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      className="vct-chamber inline-flex max-w-full flex-wrap items-center gap-1 border border-[var(--vct-border-strong)] p-1"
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
            className={`vct-mono vct-transition rounded-[var(--vct-radius-ctrl)] px-3 py-1.5 text-[11px] font-semibold tracking-[0.04em] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--vct-beam)] ${
              active
                ? "bg-[var(--vct-beam-fill)] text-[var(--vct-on-beam)]"
                : "text-[var(--vct-ink-sub)] hover:text-[var(--vct-ink)]"
            }`}
          >
            {item.label}
          </button>
        );
      })}
    </div>
  );
}

interface VectorSwatch {
  token: string;
  label: { zh: string; en: string };
  darkVal: string;
  lightVal: string;
}

const VECTOR_SWATCHES: VectorSwatch[] = [
  {
    token: "--vct-bg",
    label: { zh: "阴极黑 / 绘图纸", en: "Cathode / Sheet" },
    darkVal: "#05080C",
    lightVal: "#F2F7FA",
  },
  {
    token: "--vct-bg-card",
    label: { zh: "线框视窗平面", en: "Viewport Plane" },
    darkVal: "#0A1118",
    lightVal: "#FFFFFF",
  },
  {
    token: "--vct-cyan-fill",
    label: { zh: "磷光矢量青", en: "Phosphor Cyan" },
    darkVal: "#3BF4FB",
    lightVal: "#005568",
  },
  {
    token: "--vct-emerald-fill",
    label: { zh: "示波器翡翠", en: "Vector Emerald" },
    darkVal: "#47F58B",
    lightVal: "#065E33",
  },
  {
    token: "--vct-amber-fill",
    label: { zh: "过载警示琥珀", en: "Overdrive Amber" },
    darkVal: "#FFD15C",
    lightVal: "#784100",
  },
  {
    token: "--vct-crimson-fill",
    label: { zh: "偏转故障红线", en: "Fault Crimson" },
    darkVal: "#FF7582",
    lightVal: "#9E1828",
  },
];

export default function CyberWireframeVectorPrimitives({ locale = "zh" }: { locale?: VctLocale }) {
  const isZh = locale === "zh";
  const [beam, setBeam] = React.useState<VctBeamId>("cyan");
  const [shape, setShape] = React.useState<VctPolyShape>("octahedron");
  const [meshAnimated, setMeshAnimated] = React.useState(true);
  const [labTab, setLabTab] = React.useState<"controls" | "inputs" | "motion">("controls");
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [opKey, setOpKey] = React.useState("VCT82-CRT-09");
  const [opErr, setOpErr] = React.useState<string | undefined>(undefined);

  const handleValidateKey = (val: string) => {
    setOpKey(val);
    if (!val.trim().startsWith("VCT82-")) {
      setOpErr(
        isZh
          ? "操作员校准码须以 VCT82- 开头（例如 VCT82-CRT-09）"
          : "Calibration key must start with VCT82- (e.g. VCT82-CRT-09)"
      );
    } else {
      setOpErr(undefined);
    }
  };

  const iconSuite = [
    Crosshair,
    Grid3X3,
    Box,
    Activity,
    Cpu,
    Terminal,
    Compass,
    Layers,
    Radio,
    Sliders,
    Zap,
    Check,
  ];

  return (
    <div
      className={`vct-root ${vctBeamClass(beam)} min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-8 sm:py-9`}
    >
      <div className="mx-auto max-w-[1180px] space-y-6">
        {/* Header Wireframe Console */}
        <VctWireframeBox active className="p-5 sm:p-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="flex min-w-0 items-center gap-3.5">
              <VctPolyMark className="h-11 w-11 shrink-0" />
              <div className="min-w-0">
                <div className="vct-mono text-[11px] font-semibold tracking-[0.12em] text-[var(--vct-beam-text)]">
                  TN-THEME-072 · VECTRA-82 CALLIGRAPHIC CRT
                </div>
                <h1 className="vct-display text-2xl font-bold text-[var(--vct-ink)] sm:text-3xl">
                  {isZh
                    ? "矢量线框示波器 '82 · 原语实验室"
                    : "Cyber Wireframe Vector · Primitives Lab"}
                </h1>
              </div>
            </div>
            <VctBeamPicker value={beam} onChange={setBeam} locale={locale} />
          </div>

          <p className="mt-4 max-w-3xl text-sm leading-relaxed text-[var(--vct-ink-sub)]">
            {isZh
              ? "恪守 1982 阴极射线纯矢量线稿纪律：深黑底面（#05080C / #0A1118）、1px 磷光青（#3BF4FB）与矢量翡翠（#47F58B）空心多边形、三维透视地平线网与零实心填充。"
              : "Pure 1982 calligraphic vector line-art discipline: cathode pitch-black (#05080C / #0A1118), razor-thin 1px Phosphor Cyan (#3BF4FB) & Vector Emerald (#47F58B) hollow polygons, perspective 3D wire mesh, and zero solid fills."}
          </p>

          {/* Dual Live Vector Instrument Showcase: Horizon Mesh + XY Oscilloscope */}
          <div className="mt-5 grid gap-4 lg:grid-cols-12">
            <div className="min-w-0 space-y-2.5 lg:col-span-7">
              <VctHorizonMesh
                shape={shape}
                animated={meshAnimated}
                label={isZh ? "3D 透视地平线线框网 · 60HZ" : "3D PERSPECTIVE WIRE MESH · 60HZ"}
              />
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex flex-wrap gap-1.5">
                  {(["octahedron", "cycle-grid", "torus", "canyon"] as const).map((s) => (
                    <VctButton
                      key={s}
                      size="sm"
                      variant={shape === s ? "solid" : "outline"}
                      onClick={() => setShape(s)}
                    >
                      {s.toUpperCase()}
                    </VctButton>
                  ))}
                </div>
                <VctButton size="sm" variant="muted" onClick={() => setMeshAnimated((a) => !a)}>
                  {meshAnimated
                    ? isZh
                      ? "暂停网格扫描"
                      : "PAUSE SWEEP"
                    : isZh
                      ? "恢复网格扫描"
                      : "RESUME SWEEP"}
                </VctButton>
              </div>
            </div>

            <div className="min-w-0 space-y-2.5 lg:col-span-5">
              <VctScopePlot ratioA={3} ratioB={4} phaseDeg={45} dualBeam />
              <div className="vct-mono flex items-center justify-between border border-[var(--vct-border)] px-3 py-1.5 text-[11px] text-[var(--vct-ink-muted)]">
                <span>XY LISSAJOUS · 3:4</span>
                <span className="text-[var(--vct-emerald-text)]">CH1 CYAN / CH2 EMERALD</span>
              </div>
            </div>
          </div>
        </VctWireframeBox>

        {/* Dual-Polarity Swatch Ledger */}
        <VctWireframeBox className="p-5 sm:p-6">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
            <h2 className="vct-display text-lg font-bold text-[var(--vct-ink)]">
              {isZh
                ? "阴极暗室与工程绘图纸双极色板（AA >= 5.72:1）"
                : "Cathode CRT & Drafting Light Swatches"}
            </h2>
            <span className="vct-mono text-[11px] text-[var(--vct-ink-muted)]">
              CATHODE DARK ↔ DRAFTING LIGHT
            </span>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
            {VECTOR_SWATCHES.map((sw) => (
              <div key={sw.token} className="vct-chamber min-w-0 p-3">
                <div
                  style={{ borderColor: `var(${sw.token})` }}
                  className="flex h-9 w-full items-center justify-center border-2"
                >
                  <span style={{ backgroundColor: `var(${sw.token})` }} className="h-2.5 w-2.5" />
                </div>
                <div className="mt-2 truncate text-xs font-semibold text-[var(--vct-ink)]">
                  {isZh ? sw.label.zh : sw.label.en}
                </div>
                <div className="vct-mono mt-0.5 truncate text-[10px] text-[var(--vct-ink-muted)]">
                  {sw.token}
                </div>
                <div className="vct-mono mt-1 text-[10px] text-[var(--vct-ink-sub)]">
                  D:{sw.darkVal} / L:{sw.lightVal}
                </div>
              </div>
            ))}
          </div>
        </VctWireframeBox>

        {/* Interactive 7-State Pure-Outline Control Lab */}
        <VctWireframeBox className="p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <VctTabs
              value={labTab}
              onChange={setLabTab}
              ariaLabel={isZh ? "矢量线框控件实验室标签" : "Vector primitives workbench tabs"}
              items={[
                { id: "controls", label: isZh ? "纯线框按钮与标签" : "OUTLINE CONTROLS" },
                { id: "inputs", label: isZh ? "指令输入与告警" : "INPUTS & ALERTS" },
                { id: "motion", label: isZh ? "图标与偏转动效" : "ICONS & TIMING" },
              ]}
            />
            <VctBadge tone="emerald">ZERO SOLID FILL</VctBadge>
          </div>

          {labTab === "controls" ? (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <VctButton variant="outline">
                  <VctIcon icon={Crosshair} size="sm" />
                  {isZh ? "1px 空心矢量主按钮" : "1PX OUTLINE PRIMARY"}
                </VctButton>
                <VctButton variant="solid">
                  <VctIcon icon={Zap} size="sm" />
                  {isZh ? "反相电子束触发" : "INVERTED BEAM CTA"}
                </VctButton>
                <VctButton variant="muted">
                  <VctIcon icon={Grid3X3} size="sm" />
                  {isZh ? "次级线框按钮" : "MUTED FRAME"}
                </VctButton>
                <VctButton
                  variant="outline"
                  loading={loadingDemo}
                  onClick={() => {
                    setLoadingDemo(true);
                    window.setTimeout(() => setLoadingDemo(false), 900);
                  }}
                >
                  {isZh ? "触发扫描加载" : "TEST LOADER"}
                </VctButton>
                <VctButton variant="muted" disabled>
                  {isZh ? "禁用态" : "DISABLED"}
                </VctButton>
              </div>
              <div className="flex flex-wrap items-center gap-2">
                <VctBadge tone="cyan">CYAN · PHOSPHOR</VctBadge>
                <VctBadge tone="emerald">EMERALD · SCOPE</VctBadge>
                <VctBadge tone="amber">OVERDRIVE · 84%</VctBadge>
                <VctBadge tone="crimson">FAULT · CLIP</VctBadge>
                <VctBadge tone="muted">GRATICULE · IDLE</VctBadge>
              </div>
            </div>
          ) : null}

          {labTab === "inputs" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <VctInput
                label={
                  isZh
                    ? "偏转校准码（非 VCT82- 触发错误告警）"
                    : "Deflection Key (non-VCT82- triggers alert)"
                }
                value={opKey}
                onChange={(e) => handleValidateKey(e.target.value)}
                error={opErr}
                helper={
                  isZh
                    ? "支持键盘聚焦轮廓与 aria-invalid 读屏告警"
                    : "Supports focus-visible outline and aria-invalid alerts"
                }
              />
              <div className="vct-chamber flex flex-col justify-between gap-3 p-4">
                <div className="flex items-center justify-between gap-2">
                  <span className="vct-mono text-xs font-semibold text-[var(--vct-ink)]">
                    {isZh ? "状态校验触发器" : "VALIDATION TRIGGERS"}
                  </span>
                  <VctBadge tone={opErr ? "crimson" : "emerald"}>
                    {opErr ? (isZh ? "格式报错" : "FAULT") : isZh ? "校准通过" : "NOMINAL"}
                  </VctBadge>
                </div>
                <div className="flex flex-wrap gap-2">
                  <VctButton size="sm" variant="muted" onClick={() => handleValidateKey("BAD-VEC")}>
                    {isZh ? "模拟偏转报错" : "TRIGGER FAULT"}
                  </VctButton>
                  <VctButton
                    size="sm"
                    variant="outline"
                    onClick={() => handleValidateKey("VCT82-CRT-09")}
                  >
                    <VctIcon icon={RotateCcw} size="xs" />
                    {isZh ? "恢复有效码" : "RESTORE KEY"}
                  </VctButton>
                </div>
              </div>
            </div>
          ) : null}

          {labTab === "motion" ? (
            <div className="grid gap-4 sm:grid-cols-2">
              <div className="vct-chamber space-y-3 p-4">
                <div className="vct-mono text-xs font-semibold text-[var(--vct-beam-text)]">
                  {isZh ? "1.45px 示波器极细图标族" : "1.45PX CALLIGRAPHIC ICON SUITE"}
                </div>
                <div className="flex flex-wrap items-center gap-2.5 text-[var(--vct-ink)]">
                  {iconSuite.map((Icon, idx) => (
                    <span
                      key={idx}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[var(--vct-radius-ctrl)] border border-[var(--vct-border-strong)]"
                    >
                      <VctIcon icon={Icon} size="md" />
                    </span>
                  ))}
                </div>
              </div>
              <div className="vct-chamber space-y-3 p-4">
                <div className="vct-mono text-xs font-semibold text-[var(--vct-emerald-text)]">
                  {isZh ? "电子束偏转动效节拍" : "CRT DEFLECTION TIMING"}
                </div>
                <div className="vct-mono space-y-1.5 text-xs text-[var(--vct-ink-sub)]">
                  <div className="flex justify-between">
                    <span>--vct-dur-snap</span>
                    <span className="text-[var(--vct-cyan-text)]">90ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vct-dur-beam</span>
                    <span className="text-[var(--vct-emerald-text)]">180ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vct-dur-draw</span>
                    <span className="text-[var(--vct-amber-text)]">260ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span>--vct-dur-sweep</span>
                    <span className="text-[var(--vct-ink)]">5.6s linear</span>
                  </div>
                </div>
              </div>
            </div>
          ) : null}
        </VctWireframeBox>
      </div>
    </div>
  );
}
