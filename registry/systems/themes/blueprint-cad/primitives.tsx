import {
  AlertCircle,
  Building2,
  Compass,
  Crosshair,
  DraftingCompass,
  Eye,
  EyeOff,
  FileCheck2,
  Grid3x3,
  Layers,
  Maximize2,
  PenTool,
  Play,
  RotateCcw,
  Ruler,
  ScanLine,
  ShieldCheck,
  SlidersHorizontal,
  Stamp,
  Wrench,
  Zap,
} from "lucide-react";
import * as React from "react";

export type BlueprintLocale = "zh" | "en";
export type BlueprintIconSize = "xs" | "sm" | "md" | "lg";
export type BlueprintLayerKey = "walls" | "axes" | "dimensions" | "mep" | "furniture";
export type BlueprintLayersState = Record<BlueprintLayerKey, boolean>;
export type BlueprintProjectionView = "plan" | "elevation";
export type BlueprintUnit = "mm" | "in";
export type BlueprintCalloutId = "D-01" | "D-02" | "D-03" | "D-04" | "D-05";

export const DEFAULT_BLUEPRINT_LAYERS: BlueprintLayersState = {
  walls: true,
  axes: true,
  dimensions: true,
  mep: true,
  furniture: true,
};

export interface BlueprintCalloutSpec {
  id: BlueprintCalloutId;
  sheetRef: string;
  layer: BlueprintLayerKey;
  nominalMm: number;
  tolerance: string;
  rating: string;
  planPos: { x: number; y: number };
  elevPos: { x: number; y: number };
  title: { zh: string; en: string };
  material: { zh: string; en: string };
  spec: { zh: string; en: string };
  note: { zh: string; en: string };
}

export const BLUEPRINT_CALLOUTS: BlueprintCalloutSpec[] = [
  {
    id: "D-01",
    sheetRef: "S-201 / A-101",
    layer: "walls",
    nominalMm: 300,
    tolerance: "±2.0 mm",
    rating: "REI 120 · C40",
    planPos: { x: 120, y: 95 },
    elevPos: { x: 120, y: 292 },
    title: {
      zh: "外墙现浇剪力墙与断桥保温构造",
      en: "Exterior RC Shear Wall & Thermal Break",
    },
    material: {
      zh: "C40 清水混凝土 300 mm + 80 mm 岩棉夹芯",
      en: "300 mm Cast-in-Place C40 Concrete + 80 mm Mineral Wool Core",
    },
    spec: {
      zh: "双排双向 HRB400 Ø14@150 钢筋网片，角部加设抗震暗柱与防潮卷材。",
      en: "Double-layer Ø14@150 rebar mesh with corner seismic boundary column and vapor barrier.",
    },
    note: {
      zh: "浇筑前须复核轴线 A-1 十字套准基准，外立面模板拼缝严格对齐 1000 mm 模数。",
      en: "Verify Grid A-1 crosshair datum before pour; align formwork tie-cones to 1000 mm module.",
    },
  },
  {
    id: "D-02",
    sheetRef: "A-101 / D-502",
    layer: "dimensions",
    nominalMm: 1240,
    tolerance: "±1.5 mm",
    rating: "STC 46 · FD60",
    planPos: { x: 300, y: 204 },
    elevPos: { x: 300, y: 244 },
    title: {
      zh: "1240 mm 主通道钢过梁与声学门洞",
      en: "1240 mm Acoustic Corridor Portal & Steel Lintel",
    },
    material: {
      zh: "热镀锌 H200×100 型钢过梁 + 阳极氧化铝框声学平开门",
      en: "Galvanized H200×100 Steel Lintel + Anodized Aluminum Acoustic Leaf",
    },
    spec: {
      zh: "净通行宽度严格控制 1240 mm，满足无障碍推图车与大尺幅蓝图卷筒搬运净距。",
      en: "Strict 1240 mm clear corridor passage calibrated for flat-file carts and A0 roll transport.",
    },
    note: {
      zh: "门扇开启弧线（90°）严禁与轴线 B 结构柱净空发生干涉。",
      en: "90-degree door swing arc maintains 120 mm clearance from Axis B structural column face.",
    },
  },
  {
    id: "D-03",
    sheetRef: "S-204 / E-401",
    layer: "axes",
    nominalMm: 6400,
    tolerance: "±3.0 mm",
    rating: "U-0.85 · Q355B",
    planPos: { x: 410, y: 140 },
    elevPos: { x: 410, y: 108 },
    title: {
      zh: "北向锯齿形采光天窗钢桁架节点",
      en: "North-Light Sawtooth Skylight Steel Truss",
    },
    material: {
      zh: "Q355B 焊接方管沃伦桁架 + 12+16A+12 三玻低铁夹胶玻璃",
      en: "Q355B Welded Box-Section Warren Truss + Triple Low-Iron Glazing",
    },
    spec: {
      zh: "跨度 6400 mm，北向 62° 倾角均匀引入漫射自然天光，避免制图台眩光直射。",
      en: "6400 mm clear span pitched at 62° North for shadow-free daylight across drafting tables.",
    },
    note: {
      zh: "天窗脊梁标高 +5.800 m，冷凝水槽隐蔽接至轴线 C 雨水立管。",
      en: "Ridge datum +5.800 m with concealed condensation gutter routed to Axis C downpipe.",
    },
  },
  {
    id: "D-04",
    sheetRef: "M-302 / M-305",
    layer: "mep",
    nominalMm: 450,
    tolerance: "±5.0 mm",
    rating: "1800 m³/h · 28 dBA",
    planPos: { x: 410, y: 248 },
    elevPos: { x: 472, y: 186 },
    title: {
      zh: "吊顶综合机电风管与线性照明母线槽",
      en: "Suspended HVAC Plenum Trunk & Luminaire Busway",
    },
    material: {
      zh: "450×240 mm 镀锌螺旋风管 + 4000K CRI97 制图台防眩灯轨",
      en: "450×240 mm Galvanized Supply Duct + 4000K CRI97 Linear Drafting Rail",
    },
    spec: {
      zh: "风管底部距地 +3.150 m，采用弹簧减震吊杆悬吊于结构梁底，低噪送风。",
      en: "Duct soffit held at +3.150 m via acoustic spring hangers for quiet studio air change.",
    },
    note: {
      zh: "散流器中心严格居中于 B–C 轴线之间，与电气桥架保持 ≥ 300 mm 检修净距。",
      en: "Diffusers centered on Axis B–C bay with >= 300 mm service clearance from cable trays.",
    },
  },
  {
    id: "D-05",
    sheetRef: "D-508 / A-104",
    layer: "furniture",
    nominalMm: 1200,
    tolerance: "±1.5 mm",
    rating: "3.5 kN/m² · S355",
    planPos: { x: 586, y: 166 },
    elevPos: { x: 590, y: 256 },
    title: {
      zh: "东翼悬挑折板钢梯与底图归档柜区",
      en: "East-Bay Cantilevered Steel Stair & Flat-File Core",
    },
    material: {
      zh: "16 mm 折板碳钢梯梁 + 拉丝不锈钢扶手 + A0 十抽底图钢柜",
      en: "16 mm Folded Carbon-Steel Stringer + Brushed Handrail + A0 Flat-File Drawers",
    },
    spec: {
      zh: "踏步宽 280 mm × 踢面高 165 mm，梯段净宽 1200 mm，下层嵌入防潮图纸档案柜。",
      en: "280 mm treads × 165 mm risers across 1200 mm flight width; archival flat-files below.",
    },
    note: {
      zh: "梯梁预埋件须在主体结构二层楼板浇筑阶段一次性精确定位。",
      en: "Anchor embed plates must be surveyed during Level +03.600 slab placement.",
    },
  },
];

export function formatCadDimension(mm: number, unit: BlueprintUnit): string {
  if (unit === "in") {
    return `${(mm / 25.4).toFixed(1)} in`;
  }
  return `${mm} mm`;
}

/**
 * Clean-room Architectural Drafting Compass & Coordinate Reticle Emblem.
 */
export function BlueprintCompassMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
      <rect x="2" y="2" width="28" height="28" stroke="currentColor" strokeWidth="1.2" />
      <line x1="16" y1="2" x2="16" y2="7" stroke="var(--bpt-cyan)" strokeWidth="1.2" />
      <line x1="16" y1="25" x2="16" y2="30" stroke="var(--bpt-cyan)" strokeWidth="1.2" />
      <line x1="2" y1="16" x2="7" y2="16" stroke="var(--bpt-cyan)" strokeWidth="1.2" />
      <line x1="25" y1="16" x2="30" y2="16" stroke="var(--bpt-cyan)" strokeWidth="1.2" />
      <path d="M16 7.5L9.5 24.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M16 7.5L22.5 24.5" stroke="currentColor" strokeWidth="1.4" />
      <path d="M11.5 19.5A8.5 8.5 0 0 0 20.5 19.5" stroke="var(--bpt-cyan)" strokeWidth="1.2" />
      <circle cx="16" cy="9.5" r="2" fill="var(--bpt-cyan)" />
    </svg>
  );
}

/**
 * Calibrated 1.4px Rapidograph Technical Pen Icon Wrapper over lucide-react.
 */
const BPT_ICON_SPEC: Record<BlueprintIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.5 },
  sm: { px: 16, stroke: 1.4 },
  md: { px: 18, stroke: 1.4 },
  lg: { px: 22, stroke: 1.3 },
};

export function BlueprintIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: BlueprintIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = BPT_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Rotating CAD Reticle Loader (honors prefers-reduced-motion).
 */
export function BlueprintLoader({
  size = "sm",
  label,
  className = "",
}: {
  size?: "xs" | "sm" | "md";
  label?: string;
  className?: string;
}) {
  const dim = size === "xs" ? "h-3.5 w-3.5" : size === "md" ? "h-5 w-5" : "h-4 w-4";
  return (
    <span
      role="status"
      aria-live="polite"
      className={`bpt-mono inline-flex items-center gap-2 text-xs text-[var(--bpt-cyan-text)] ${className}`}
    >
      <svg
        viewBox="0 0 24 24"
        fill="none"
        className={`bpt-reticle-spin shrink-0 ${dim}`}
        aria-hidden="true"
      >
        <circle
          cx="12"
          cy="12"
          r="9"
          stroke="currentColor"
          strokeOpacity="0.28"
          strokeWidth="1.6"
          strokeDasharray="3 2"
        />
        <path d="M12 2.5A9.5 9.5 0 0 1 21.5 12" stroke="currentColor" strokeWidth="2" />
        <line x1="12" y1="8" x2="12" y2="16" stroke="currentColor" strokeWidth="1.2" />
        <line x1="8" y1="12" x2="16" y2="12" stroke="currentColor" strokeWidth="1.2" />
      </svg>
      {label ? <span>{label}</span> : null}
    </span>
  );
}

/**
 * Orthogonal CAD Specification Badge.
 */
export function BlueprintBadge({
  children,
  tone = "muted",
  className = "",
}: {
  children: React.ReactNode;
  tone?: "cyan" | "amber" | "redline" | "muted" | "plate";
  className?: string;
}) {
  const toneStyles: Record<typeof tone, React.CSSProperties> = {
    cyan: {
      borderColor: "var(--bpt-cyan)",
      backgroundColor: "var(--bpt-cyan-soft)",
      color: "var(--bpt-cyan-text)",
    },
    amber: {
      borderColor: "var(--bpt-amber)",
      backgroundColor: "var(--bpt-amber-soft)",
      color: "var(--bpt-amber-text)",
    },
    redline: {
      borderColor: "var(--bpt-redline)",
      backgroundColor: "var(--bpt-redline-soft)",
      color: "var(--bpt-redline-text)",
    },
    muted: {
      borderColor: "var(--bpt-rule-strong)",
      backgroundColor: "var(--bpt-bg-surface)",
      color: "var(--bpt-ink-secondary)",
    },
    plate: {
      borderColor: "var(--bpt-rule-strong)",
      backgroundColor: "var(--bpt-bg-plate)",
      color: "var(--bpt-ink)",
    },
  };

  return (
    <span
      style={{ borderRadius: "var(--bpt-radius-none)", ...toneStyles[tone] }}
      className={`bpt-mono inline-flex items-center gap-1.5 border px-2 py-0.5 text-[10px] font-medium tracking-[0.1em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Precision Drafting Action Button (7-state compliant: hover, active, focus-visible, loading, disabled).
 */
export interface BlueprintButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cyan" | "solid" | "outline" | "redline";
  size?: "sm" | "md";
  loading?: boolean;
}

export function BlueprintButton({
  variant = "cyan",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: BlueprintButtonProps) {
  const sizeClass =
    size === "sm" ? "h-9 px-3 text-xs tracking-[0.05em]" : "h-10 px-4 text-xs tracking-[0.06em]";

  const variantClass: Record<NonNullable<BlueprintButtonProps["variant"]>, string> = {
    cyan: "border border-[var(--bpt-cyan-fill)] bg-[var(--bpt-cyan-fill)] text-[var(--bpt-on-cyan)] hover:opacity-90 active:translate-y-px",
    solid:
      "border border-[var(--bpt-ink)] bg-[var(--bpt-ink)] text-[var(--bpt-bg)] hover:opacity-88 active:translate-y-px",
    outline:
      "border border-[var(--bpt-rule-strong)] bg-[var(--bpt-bg-elevated)] text-[var(--bpt-ink)] hover:border-[var(--bpt-cyan)] hover:text-[var(--bpt-cyan-text)] active:translate-y-px",
    redline:
      "border border-[var(--bpt-redline-fill)] bg-[var(--bpt-redline-fill)] text-[var(--bpt-on-redline)] hover:opacity-90 active:translate-y-px",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{ borderRadius: "var(--bpt-radius-sharp)" }}
      className={[
        "bpt-transition bpt-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 font-semibold uppercase whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <BlueprintLoader size="xs" className="text-current" /> : null}
      {children}
    </button>
  );
}

/**
 * Technical Drafting Input with accessible error state (aria-invalid & role="alert").
 */
export interface BlueprintInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function BlueprintInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: BlueprintInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="bpt-mono mb-1.5 block text-[10px] font-medium tracking-[0.12em] uppercase text-[var(--bpt-ink-muted)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--bpt-redline)" : "var(--bpt-rule-strong)",
          backgroundColor: "var(--bpt-bg-plate)",
          color: "var(--bpt-ink)",
          borderRadius: "var(--bpt-radius-sharp)",
        }}
        className={[
          "bpt-transition h-10 w-full border px-3 text-sm placeholder:text-[var(--bpt-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "bpt-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 inline-flex items-start gap-1.5 text-xs font-medium text-[var(--bpt-redline-text)]"
        >
          <BlueprintIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--bpt-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Orthogonal CAD Mechanical Switch (role="switch").
 */
export function BlueprintToggle({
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
        borderColor: checked ? "var(--bpt-cyan)" : "var(--bpt-rule-strong)",
        backgroundColor: checked ? "var(--bpt-cyan-soft)" : "var(--bpt-bg-plate)",
        borderRadius: "var(--bpt-radius-sharp)",
      }}
      className="bpt-transition relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--bpt-cyan-fill)" : "var(--bpt-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          borderRadius: "1px",
          transition: "transform var(--bpt-dur-snap) var(--bpt-ease-plotter)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Orthogonal Discipline / Scale Tab Selector.
 */
export function BlueprintTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; code?: string; label: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--bpt-rule-strong)",
        backgroundColor: "var(--bpt-bg-plate)",
        borderRadius: "var(--bpt-radius-sharp)",
      }}
      className="inline-flex max-w-full flex-wrap items-center gap-1 border p-1"
    >
      {options.map((opt) => {
        const active = opt.value === value;
        return (
          <button
            key={opt.value}
            type="button"
            role="tab"
            aria-selected={active}
            onClick={() => onChange(opt.value)}
            style={{
              backgroundColor: active ? "var(--bpt-cyan-fill)" : "transparent",
              color: active ? "var(--bpt-on-cyan)" : "var(--bpt-ink-secondary)",
              borderRadius: "1px",
            }}
            className="bpt-transition bpt-mono inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-semibold uppercase whitespace-nowrap hover:text-[var(--bpt-ink)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
          >
            {opt.code ? <span className="opacity-80">{opt.code}</span> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Dashed CAD Dimension Line with 30-degree CAD arrowheads and witness ticks (e.g. "1240 mm").
 */
export function BlueprintDimensionLine({
  measurement = "1240 mm",
  label,
  tone = "cyan",
  className = "",
}: {
  measurement?: string;
  label?: string;
  tone?: "cyan" | "ink" | "amber";
  className?: string;
}) {
  const colorVar =
    tone === "amber"
      ? "var(--bpt-amber-text)"
      : tone === "ink"
        ? "var(--bpt-ink)"
        : "var(--bpt-cyan-text)";
  const lineVar =
    tone === "amber"
      ? "var(--bpt-amber)"
      : tone === "ink"
        ? "var(--bpt-rule-strong)"
        : "var(--bpt-dim-line)";

  return (
    <div
      style={{ color: colorVar }}
      className={`bpt-mono flex w-full min-w-0 items-center gap-2 text-[11px] font-semibold tracking-[0.08em] ${className}`}
    >
      {/* Left Witness Tick + CAD Arrowhead */}
      <svg
        viewBox="0 0 18 14"
        width="18"
        height="14"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <line x1="1" y1="1" x2="1" y2="13" stroke={lineVar} strokeWidth="1.2" />
        <polygon points="2,7 11,4 11,10" fill={colorVar} />
        <line
          x1="11"
          y1="7"
          x2="18"
          y2="7"
          stroke={lineVar}
          strokeWidth="1"
          strokeDasharray="3 2"
        />
      </svg>

      <span
        style={{ borderColor: lineVar }}
        className="h-0 min-w-[12px] flex-1 border-t border-dashed"
        aria-hidden="true"
      />

      <span className="shrink-0 px-1 whitespace-nowrap">
        {label ? `${label} · ${measurement}` : measurement}
      </span>

      <span
        style={{ borderColor: lineVar }}
        className="h-0 min-w-[12px] flex-1 border-t border-dashed"
        aria-hidden="true"
      />

      {/* Right CAD Arrowhead + Witness Tick */}
      <svg
        viewBox="0 0 18 14"
        width="18"
        height="14"
        fill="none"
        className="shrink-0"
        aria-hidden="true"
      >
        <line x1="0" y1="7" x2="7" y2="7" stroke={lineVar} strokeWidth="1" strokeDasharray="3 2" />
        <polygon points="16,7 7,4 7,10" fill={colorVar} />
        <line x1="17" y1="1" x2="17" y2="13" stroke={lineVar} strokeWidth="1.2" />
      </svg>
    </div>
  );
}

/**
 * Corner Registration Crosshair Target + Double-Border Architectural Blueprint Sheet Frame.
 */
export function BlueprintSheetFrame({
  sheetCode = "A-101",
  showCoordinates = true,
  showCrosshairs = true,
  denseGrid = false,
  children,
  className = "",
}: {
  sheetCode?: string;
  showCoordinates?: boolean;
  showCrosshairs?: boolean;
  denseGrid?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      style={{
        borderColor: "var(--bpt-rule-strong)",
        backgroundColor: "var(--bpt-bg-surface)",
        borderRadius: "var(--bpt-radius-none)",
      }}
      className={`relative w-full min-w-0 border-2 p-2 sm:p-3 ${denseGrid ? "bpt-grid-dense" : "bpt-grid"} ${className}`}
    >
      {/* 4 Corner Registration Crosshairs */}
      {showCrosshairs ? (
        <>
          <span
            aria-hidden="true"
            className="bpt-crosshair pointer-events-none absolute -top-2 -left-2"
          />
          <span
            aria-hidden="true"
            className="bpt-crosshair pointer-events-none absolute -top-2 -right-2"
          />
          <span
            aria-hidden="true"
            className="bpt-crosshair pointer-events-none absolute -bottom-2 -left-2"
          />
          <span
            aria-hidden="true"
            className="bpt-crosshair pointer-events-none absolute -right-2 -bottom-2"
          />
        </>
      ) : null}

      {/* Top Coordinate Index Strip (A · B · C · D) */}
      {showCoordinates ? (
        <div
          style={{ borderColor: "var(--bpt-rule)" }}
          className="bpt-mono mb-2 flex items-center justify-between border-b pb-1 text-[9px] font-semibold tracking-[0.18em] text-[var(--bpt-ink-muted)]"
        >
          <span>SHEET {sheetCode}</span>
          <div className="flex items-center gap-6 sm:gap-12" aria-hidden="true">
            <span>A</span>
            <span>B</span>
            <span>C</span>
            <span>D</span>
          </div>
          <span>ISO A1</span>
        </div>
      ) : null}

      {/* Inner Hairline Drafting Border */}
      <div
        style={{
          borderColor: "var(--bpt-rule)",
          backgroundColor: "var(--bpt-bg)",
        }}
        className="relative min-w-0 border p-3 sm:p-5"
      >
        {children}
      </div>

      {/* Bottom Coordinate Index Strip */}
      {showCoordinates ? (
        <div
          style={{ borderColor: "var(--bpt-rule)" }}
          className="bpt-mono mt-2 flex items-center justify-between border-t pt-1 text-[9px] tracking-[0.16em] text-[var(--bpt-ink-muted)]"
        >
          <span>DATUM +03.600 M</span>
          <span className="hidden sm:inline">01 · 02 · 03 · 04 · GRID 20/100PX</span>
          <span>VEKTOR CAD</span>
        </div>
      ) : null}
    </div>
  );
}

/**
 * Structured Bottom-Right Engineering Title Block Table (SCALE 1:50 · REV C).
 */
export function BlueprintTitleBlock({
  firm = "VEKTOR DRAFTING ATELIER",
  firmZh = "维工制图所",
  project = "PAVILION K-04 STUDIO",
  sheetCode = "A-101",
  scale = "1:50",
  revision = "REV C",
  unit = "mm",
  drawnBy = "L. CHEN · VKT-PE-056",
  date = "2026-11-23",
  statusLabel,
  locale = "zh",
  className = "",
}: {
  firm?: string;
  firmZh?: string;
  project?: string;
  sheetCode?: string;
  scale?: string;
  revision?: string;
  unit?: BlueprintUnit;
  drawnBy?: string;
  date?: string;
  statusLabel?: string;
  locale?: BlueprintLocale;
  className?: string;
}) {
  const isZh = locale === "zh";

  return (
    <div
      style={{
        borderColor: "var(--bpt-rule-strong)",
        backgroundColor: "var(--bpt-bg-elevated)",
        borderRadius: "var(--bpt-radius-none)",
      }}
      className={`bpt-mono w-full min-w-0 border-2 text-[10px] text-[var(--bpt-ink)] ${className}`}
    >
      {/* Row 1: Studio Header & Revision Stamp */}
      <div style={{ borderColor: "var(--bpt-rule-strong)" }} className="grid grid-cols-12 border-b">
        <div
          style={{ borderColor: "var(--bpt-rule)" }}
          className="col-span-8 min-w-0 border-r px-3 py-2"
        >
          <div className="text-[9px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
            {isZh ? firmZh : "ARCHITECTURAL & STRUCTURAL CAD"}
          </div>
          <div className="bpt-display truncate text-xs font-bold tracking-[0.04em] text-[var(--bpt-ink)] sm:text-sm">
            {firm}
          </div>
        </div>
        <div className="col-span-4 flex min-w-0 flex-col justify-center px-2.5 py-2 text-right">
          <span className="text-[9px] text-[var(--bpt-ink-muted)]">
            {isZh ? "版次 REV" : "REVISION"}
          </span>
          <span className="text-xs font-bold text-[var(--bpt-amber-text)]">{revision}</span>
        </div>
      </div>

      {/* Row 2: Project Title & Sheet Code */}
      <div style={{ borderColor: "var(--bpt-rule)" }} className="grid grid-cols-12 border-b">
        <div
          style={{ borderColor: "var(--bpt-rule)" }}
          className="col-span-8 min-w-0 border-r px-3 py-2"
        >
          <div className="text-[9px] uppercase text-[var(--bpt-ink-muted)]">
            {isZh ? "工程项目 PROJECT" : "PROJECT TITLE"}
          </div>
          <div className="mt-0.5 truncate text-xs font-semibold text-[var(--bpt-ink)]">
            {project}
          </div>
        </div>
        <div className="col-span-4 flex min-w-0 flex-col justify-center px-2.5 py-2 text-right">
          <span className="text-[9px] uppercase text-[var(--bpt-ink-muted)]">
            {isZh ? "图号 DWG" : "SHEET NO."}
          </span>
          <span className="text-sm font-bold tracking-[0.06em] text-[var(--bpt-cyan-text)]">
            {sheetCode}
          </span>
        </div>
      </div>

      {/* Row 3: Scale · Units · Date */}
      <div style={{ borderColor: "var(--bpt-rule)" }} className="grid grid-cols-3 border-b">
        <div style={{ borderColor: "var(--bpt-rule)" }} className="min-w-0 border-r px-2.5 py-1.5">
          <div className="text-[8.5px] text-[var(--bpt-ink-muted)]">
            {isZh ? "比例 SCALE" : "SCALE"}
          </div>
          <div className="font-semibold text-[var(--bpt-ink)]">SCALE {scale}</div>
        </div>
        <div style={{ borderColor: "var(--bpt-rule)" }} className="min-w-0 border-r px-2.5 py-1.5">
          <div className="text-[8.5px] text-[var(--bpt-ink-muted)]">
            {isZh ? "单位 UNIT" : "UNITS"}
          </div>
          <div className="font-semibold uppercase text-[var(--bpt-ink)]">
            {unit === "mm" ? "MM (ISO)" : "INCHES"}
          </div>
        </div>
        <div className="min-w-0 px-2.5 py-1.5">
          <div className="text-[8.5px] text-[var(--bpt-ink-muted)]">
            {isZh ? "日期 DATE" : "DATE"}
          </div>
          <div className="truncate font-semibold text-[var(--bpt-ink)]">{date}</div>
        </div>
      </div>

      {/* Row 4: Drafter Stamp & Issue Status */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-1.5 text-[9.5px]">
        <span className="truncate text-[var(--bpt-ink-secondary)]">
          {isZh ? "制图：" : "DRAWN: "}
          {drawnBy}
        </span>
        <span className="font-semibold uppercase text-[var(--bpt-cyan-text)]">
          {statusLabel ?? (isZh ? "施工出图 · ISSUED" : "ISSUED FOR CONSTRUCTION")}
        </span>
      </div>
    </div>
  );
}

/**
 * Interactive CAD Layer Visibility Toggle Chip/Row.
 */
export function BlueprintLayerToggle({
  code,
  label,
  penWeight,
  swatchVar,
  active,
  onToggle,
}: {
  code: string;
  label: string;
  penWeight: string;
  swatchVar: string;
  active: boolean;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onToggle}
      style={{
        borderColor: active ? "var(--bpt-cyan)" : "var(--bpt-rule)",
        backgroundColor: active ? "var(--bpt-bg-elevated)" : "var(--bpt-bg-plate)",
        borderRadius: "var(--bpt-radius-sharp)",
      }}
      className="bpt-transition flex w-full min-w-0 cursor-pointer items-center justify-between gap-2 border px-3 py-2 text-left hover:border-[var(--bpt-cyan)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--bpt-cyan)]"
    >
      <div className="flex min-w-0 items-center gap-2.5">
        <span
          aria-hidden="true"
          style={{
            backgroundColor: active ? `var(${swatchVar})` : "transparent",
            borderColor: `var(${swatchVar})`,
          }}
          className="h-3 w-3 shrink-0 border"
        />
        <div className="min-w-0">
          <div className="bpt-mono flex items-center gap-1.5 text-[11px] font-semibold text-[var(--bpt-ink)]">
            <span>{code}</span>
            <span className="text-[9.5px] font-normal text-[var(--bpt-ink-muted)]">
              {penWeight}
            </span>
          </div>
          <div className="truncate text-xs text-[var(--bpt-ink-secondary)]">{label}</div>
        </div>
      </div>

      <span
        className={`bpt-mono inline-flex shrink-0 items-center gap-1 text-[10px] font-semibold uppercase ${
          active ? "text-[var(--bpt-cyan-text)]" : "text-[var(--bpt-ink-muted)]"
        }`}
      >
        <BlueprintIcon icon={active ? Eye : EyeOff} size="xs" />
        <span>{active ? "ON" : "OFF"}</span>
      </span>
    </button>
  );
}

/**
 * Interactive Multi-Layer Architectural Floorplan & Section Elevation SVG Plate.
 * Supports 5 toggleable CAD layers, Plan vs Section Elevation projection, mm/in units,
 * and clickable structural callout bubbles D-01..D-05.
 */
export function BlueprintFloorplanSvg({
  view = "plan",
  layers = DEFAULT_BLUEPRINT_LAYERS,
  unit = "mm",
  activeCallout,
  onSelectCallout,
  redlinedCallouts = [],
  className = "",
}: {
  view?: BlueprintProjectionView;
  layers?: BlueprintLayersState;
  unit?: BlueprintUnit;
  activeCallout?: BlueprintCalloutId;
  onSelectCallout?: (id: BlueprintCalloutId) => void;
  redlinedCallouts?: BlueprintCalloutId[];
  className?: string;
}) {
  const fmt = (mm: number) => formatCadDimension(mm, unit);

  const handleCalloutKey = (e: React.KeyboardEvent, id: BlueprintCalloutId) => {
    if ((e.key === "Enter" || e.key === " ") && onSelectCallout) {
      e.preventDefault();
      onSelectCallout(id);
    }
  };

  return (
    <div
      style={{
        borderColor: "var(--bpt-rule-strong)",
        backgroundColor: "var(--bpt-bg-plate)",
      }}
      className={`bpt-grid-dense relative w-full overflow-hidden border ${className}`}
    >
      {/* Top Plate Viewport Status Bar */}
      <div
        style={{
          borderColor: "var(--bpt-rule)",
          backgroundColor: "var(--bpt-bg-surface)",
        }}
        className="bpt-mono flex flex-wrap items-center justify-between gap-2 border-b px-3 py-1.5 text-[10px] tracking-[0.12em] uppercase text-[var(--bpt-ink-secondary)]"
      >
        <span className="font-semibold text-[var(--bpt-cyan-text)]">
          {view === "plan"
            ? "LEVEL +03.600 · FLOORPLAN PLATE A-101"
            : "SECTION A–A · NORTH SAWTOOTH ELEVATION"}
        </span>
        <span className="text-[var(--bpt-ink-muted)]">
          {unit === "mm" ? "ISO METRIC (MM)" : "IMPERIAL (IN)"} · SCALE 1:50
        </span>
      </div>

      {/* Architectural SVG Projection */}
      <svg
        viewBox="0 0 760 440"
        fill="none"
        role="img"
        aria-label={
          view === "plan"
            ? "Architectural blueprint floorplan of Pavilion K-04 Studio with toggleable CAD layers"
            : "Architectural section elevation A-A of Pavilion K-04 Studio with sawtooth skylight truss"
        }
        className="block h-auto w-full select-none"
      >
        {/* Subtle North Arrow (top-right corner) */}
        <g transform="translate(716, 46)" opacity="0.85">
          <circle cx="0" cy="0" r="14" stroke="var(--bpt-svg-axis)" strokeWidth="1" />
          <polygon points="0,-12 4,4 0,0 -4,4" fill="var(--bpt-svg-axis)" />
          <text
            x="0"
            y="24"
            textAnchor="middle"
            fill="var(--bpt-svg-axis)"
            fontSize="9"
            fontFamily="var(--bpt-font-mono)"
            fontWeight="600"
          >
            N
          </text>
        </g>

        {view === "plan" ? (
          <>
            {/* LAYER 1: GRID AXES (A–D, 1–3) */}
            {layers.axes ? (
              <g opacity="0.85">
                {[
                  { label: "A", x: 120 },
                  { label: "B", x: 300 },
                  { label: "C", x: 500 },
                  { label: "D", x: 640 },
                ].map((axis) => (
                  <g key={axis.label}>
                    <line
                      x1={axis.x}
                      y1="48"
                      x2={axis.x}
                      y2="372"
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="0.9"
                      strokeDasharray="10 4 2 4"
                      opacity="0.65"
                    />
                    <circle
                      cx={axis.x}
                      cy="34"
                      r="12"
                      fill="var(--bpt-bg-plate)"
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="1.2"
                    />
                    <text
                      x={axis.x}
                      y="38"
                      textAnchor="middle"
                      fill="var(--bpt-svg-axis)"
                      fontSize="11"
                      fontFamily="var(--bpt-font-mono)"
                      fontWeight="600"
                    >
                      {axis.label}
                    </text>
                  </g>
                ))}

                {[
                  { label: "1", y: 95 },
                  { label: "2", y: 225 },
                  { label: "3", y: 345 },
                ].map((row) => (
                  <g key={row.label}>
                    <line
                      x1="60"
                      y1={row.y}
                      x2="672"
                      y2={row.y}
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="0.9"
                      strokeDasharray="10 4 2 4"
                      opacity="0.65"
                    />
                    <circle
                      cx="44"
                      cy={row.y}
                      r="12"
                      fill="var(--bpt-bg-plate)"
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="1.2"
                    />
                    <text
                      x="44"
                      y={row.y + 4}
                      textAnchor="middle"
                      fill="var(--bpt-svg-axis)"
                      fontSize="11"
                      fontFamily="var(--bpt-font-mono)"
                      fontWeight="600"
                    >
                      {row.label}
                    </text>
                  </g>
                ))}
              </g>
            ) : null}

            {/* LAYER 2: STRUCTURAL WALLS, COLUMNS, DOORS & STAIR CORE */}
            {layers.walls ? (
              <g>
                {/* Cavity Outer Perimeter Wall (300 mm) */}
                <rect
                  x="114"
                  y="89"
                  width="532"
                  height="262"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="2.2"
                />
                <rect
                  x="126"
                  y="101"
                  width="508"
                  height="238"
                  fill="var(--bpt-bg-plate)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.4"
                />

                {/* North Glazed Clerestory Window Bay */}
                <rect
                  x="156"
                  y="89"
                  width="120"
                  height="12"
                  fill="var(--bpt-bg-plate)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.2"
                />
                <line
                  x1="156"
                  y1="95"
                  x2="276"
                  y2="95"
                  stroke="var(--bpt-svg-axis)"
                  strokeWidth="1.4"
                />

                {/* South Double Curtain Wall Mullions */}
                <rect
                  x="336"
                  y="339"
                  width="256"
                  height="12"
                  fill="var(--bpt-bg-plate)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.2"
                />
                <line
                  x1="336"
                  y1="345"
                  x2="592"
                  y2="345"
                  stroke="var(--bpt-svg-axis)"
                  strokeWidth="1.4"
                />
                {[386, 436, 486, 536].map((mx) => (
                  <line
                    key={mx}
                    x1={mx}
                    y1="339"
                    x2={mx}
                    y2="351"
                    stroke="var(--bpt-svg-wall)"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Interior Shear Partition along Axis B with 1240 mm Portal Swing Door */}
                <rect
                  x="296"
                  y="101"
                  width="8"
                  height="76"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.6"
                />
                <rect
                  x="296"
                  y="231"
                  width="8"
                  height="108"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.6"
                />
                {/* 90-degree Door Swing Arc */}
                <line
                  x1="304"
                  y1="177"
                  x2="358"
                  y2="177"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.6"
                />
                <path
                  d="M358 177 A54 54 0 0 1 304 231"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.1"
                  strokeDasharray="4 3"
                />

                {/* East Stair Core Partition & 9 Treads */}
                <rect
                  x="534"
                  y="101"
                  width="100"
                  height="124"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.5"
                />
                {Array.from({ length: 8 }).map((_, idx) => {
                  const ty = 114 + idx * 13.5;
                  return (
                    <line
                      key={idx}
                      x1="534"
                      y1={ty}
                      x2="634"
                      y2={ty}
                      stroke="var(--bpt-svg-wall)"
                      strokeWidth="0.9"
                      opacity="0.85"
                    />
                  );
                })}
                <line
                  x1="584"
                  y1="214"
                  x2="584"
                  y2="118"
                  stroke="var(--bpt-svg-axis)"
                  strokeWidth="1.2"
                />
                <polygon points="584,114 580,122 588,122" fill="var(--bpt-svg-axis)" />
                <text
                  x="554"
                  y="218"
                  fill="var(--bpt-svg-wall)"
                  fontSize="8.5"
                  fontFamily="var(--bpt-font-mono)"
                >
                  UP 18R
                </text>

                {/* Central Skylight Overhead Projection Dashed Box */}
                <rect
                  x="336"
                  y="128"
                  width="148"
                  height="112"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.1"
                  strokeDasharray="6 4"
                  opacity="0.7"
                />
                <line
                  x1="336"
                  y1="128"
                  x2="484"
                  y2="240"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="0.7"
                  strokeDasharray="3 4"
                  opacity="0.4"
                />
                <line
                  x1="484"
                  y1="128"
                  x2="336"
                  y2="240"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="0.7"
                  strokeDasharray="3 4"
                  opacity="0.4"
                />

                {/* Structural RC Columns at Grid Intersections */}
                {[
                  [120, 95],
                  [300, 95],
                  [500, 95],
                  [640, 95],
                  [120, 345],
                  [300, 345],
                  [500, 345],
                  [640, 345],
                  [300, 225],
                  [500, 225],
                ].map(([cx, cy], idx) => (
                  <rect
                    key={idx}
                    x={cx - 7}
                    y={cy - 7}
                    width="14"
                    height="14"
                    fill="var(--bpt-svg-wall)"
                  />
                ))}

                {/* Room Zone Stencil Labels */}
                <text
                  x="208"
                  y="118"
                  textAnchor="middle"
                  fill="var(--bpt-svg-wall)"
                  fontSize="9"
                  fontFamily="var(--bpt-font-mono)"
                  opacity="0.85"
                >
                  STUDIO WEST · 42.4 m²
                </text>
                <text
                  x="410"
                  y="122"
                  textAnchor="middle"
                  fill="var(--bpt-svg-wall)"
                  fontSize="9"
                  fontFamily="var(--bpt-font-mono)"
                  opacity="0.85"
                >
                  ATRIUM GALLERY · 68.0 m²
                </text>
              </g>
            ) : null}

            {/* LAYER 3: ELECTRICAL & HVAC CONDUIT (MEP) */}
            {layers.mep ? (
              <g>
                {/* Main HVAC Plenum Supply Duct */}
                <path
                  d="M158 164 H514 V268 H382"
                  stroke="var(--bpt-svg-mep)"
                  strokeWidth="2"
                  strokeDasharray="8 4"
                />
                <path
                  d="M212 164 V290"
                  stroke="var(--bpt-svg-mep)"
                  strokeWidth="1.3"
                  strokeDasharray="5 3"
                />
                {/* Ceiling Air Diffusers */}
                {[
                  [212, 164],
                  [410, 164],
                  [410, 268],
                ].map(([dx, dy], idx) => (
                  <g key={idx}>
                    <rect
                      x={dx - 11}
                      y={dy - 11}
                      width="22"
                      height="22"
                      fill="var(--bpt-bg-plate)"
                      stroke="var(--bpt-svg-mep)"
                      strokeWidth="1.4"
                    />
                    <line
                      x1={dx - 11}
                      y1={dy - 11}
                      x2={dx + 11}
                      y2={dy + 11}
                      stroke="var(--bpt-svg-mep)"
                      strokeWidth="1"
                    />
                    <line
                      x1={dx + 11}
                      y1={dy - 11}
                      x2={dx - 11}
                      y2={dy + 11}
                      stroke="var(--bpt-svg-mep)"
                      strokeWidth="1"
                    />
                  </g>
                ))}
                {/* Electrical Distribution Board DB-02 */}
                <rect
                  x="506"
                  y="246"
                  width="22"
                  height="38"
                  fill="var(--bpt-bg-plate)"
                  stroke="var(--bpt-svg-mep)"
                  strokeWidth="1.5"
                />
                <text
                  x="517"
                  y="296"
                  textAnchor="middle"
                  fill="var(--bpt-svg-mep)"
                  fontSize="8.5"
                  fontFamily="var(--bpt-font-mono)"
                  fontWeight="600"
                >
                  DB-02
                </text>
              </g>
            ) : null}

            {/* LAYER 4: FURNITURE & DRAFTING BENCH PLAN */}
            {layers.furniture ? (
              <g opacity="0.9">
                {/* 2 Architect Drafting Desks in West Studio */}
                {[142, 188].map((dy, idx) => (
                  <g key={idx}>
                    <rect
                      x="148"
                      y={dy}
                      width="116"
                      height="26"
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="1.1"
                    />
                    <line
                      x1="154"
                      y1={dy + 6}
                      x2="258"
                      y2={dy + 6}
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="0.7"
                      strokeDasharray="3 2"
                    />
                    <circle
                      cx="176"
                      cy={dy + 34}
                      r="5.5"
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="1"
                    />
                    <circle
                      cx="236"
                      cy={dy + 34}
                      r="5.5"
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="1"
                    />
                  </g>
                ))}
                {/* Critique / Plan Review Table */}
                <rect
                  x="154"
                  y="258"
                  width="106"
                  height="54"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                {[172, 207, 242].map((cx) => (
                  <React.Fragment key={cx}>
                    <rect
                      x={cx - 8}
                      y="248"
                      width="16"
                      height="7"
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="1"
                    />
                    <rect
                      x={cx - 8}
                      y="315"
                      width="16"
                      height="7"
                      stroke="var(--bpt-svg-furn)"
                      strokeWidth="1"
                    />
                  </React.Fragment>
                ))}
                {/* Central Scale-Model Plinth */}
                <rect
                  x="356"
                  y="272"
                  width="112"
                  height="42"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                <rect
                  x="366"
                  y="280"
                  width="92"
                  height="26"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="0.8"
                  strokeDasharray="2 2"
                />
                {/* Archival A0 Flat-File Drawer Bank */}
                <rect
                  x="546"
                  y="246"
                  width="74"
                  height="78"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                <line
                  x1="546"
                  y1="272"
                  x2="620"
                  y2="272"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="0.9"
                />
                <line
                  x1="546"
                  y1="298"
                  x2="620"
                  y2="298"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="0.9"
                />
                <text
                  x="583"
                  y="262"
                  textAnchor="middle"
                  fill="var(--bpt-svg-furn)"
                  fontSize="8"
                  fontFamily="var(--bpt-font-mono)"
                >
                  A0 FILES
                </text>
              </g>
            ) : null}

            {/* LAYER 5: CAD DIMENSION LINES (1240 mm, 6400 mm, 12800 mm) */}
            {layers.dimensions ? (
              <g>
                {/* Top Horizontal Dimension Chain (y = 66) */}
                {[
                  { x1: 120, x2: 300, mm: 3600 },
                  { x1: 300, x2: 500, mm: 6400 },
                  { x1: 500, x2: 640, mm: 2800 },
                ].map((seg) => {
                  const mid = (seg.x1 + seg.x2) / 2;
                  return (
                    <g key={seg.x1}>
                      <line
                        x1={seg.x1}
                        y1="58"
                        x2={seg.x1}
                        y2="86"
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="0.9"
                        strokeDasharray="2 2"
                      />
                      <line
                        x1={seg.x2}
                        y1="58"
                        x2={seg.x2}
                        y2="86"
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="0.9"
                        strokeDasharray="2 2"
                      />
                      <line
                        x1={seg.x1 + 6}
                        y1="66"
                        x2={seg.x2 - 6}
                        y2="66"
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="1.1"
                        strokeDasharray="5 3"
                      />
                      <polygon
                        points={`${seg.x1},66 ${seg.x1 + 8},63 ${seg.x1 + 8},69`}
                        fill="var(--bpt-svg-dim)"
                      />
                      <polygon
                        points={`${seg.x2},66 ${seg.x2 - 8},63 ${seg.x2 - 8},69`}
                        fill="var(--bpt-svg-dim)"
                      />
                      <rect x={mid - 30} y="57" width="60" height="16" fill="var(--bpt-bg-plate)" />
                      <text
                        x={mid}
                        y="69"
                        textAnchor="middle"
                        fill="var(--bpt-svg-dim)"
                        fontSize="10"
                        fontFamily="var(--bpt-font-mono)"
                        fontWeight="600"
                      >
                        {fmt(seg.mm)}
                      </text>
                    </g>
                  );
                })}

                {/* Bottom Overall Span Dimension (y = 394) */}
                <line
                  x1="120"
                  y1="358"
                  x2="120"
                  y2="404"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <line
                  x1="640"
                  y1="358"
                  x2="640"
                  y2="404"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <line
                  x1="128"
                  y1="394"
                  x2="632"
                  y2="394"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="1.2"
                  strokeDasharray="6 3"
                />
                <polygon points="120,394 129,391 129,397" fill="var(--bpt-svg-dim)" />
                <polygon points="640,394 631,391 631,397" fill="var(--bpt-svg-dim)" />
                <rect x="334" y="385" width="92" height="17" fill="var(--bpt-bg-plate)" />
                <text
                  x="380"
                  y="397"
                  textAnchor="middle"
                  fill="var(--bpt-svg-dim)"
                  fontSize="10.5"
                  fontFamily="var(--bpt-font-mono)"
                  fontWeight="700"
                >
                  {fmt(12800)}
                </text>

                {/* Right Vertical Dimension Chain including Signature 1240 mm Corridor Bay */}
                <line
                  x1="654"
                  y1="95"
                  x2="696"
                  y2="95"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <line
                  x1="654"
                  y1="225"
                  x2="696"
                  y2="225"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <line
                  x1="654"
                  y1="345"
                  x2="696"
                  y2="345"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="0.9"
                  strokeDasharray="2 2"
                />
                <line
                  x1="686"
                  y1="103"
                  x2="686"
                  y2="217"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="1.1"
                  strokeDasharray="5 3"
                />
                <polygon points="686,95 683,103 689,103" fill="var(--bpt-svg-dim)" />
                <polygon points="686,225 683,217 689,217" fill="var(--bpt-svg-dim)" />
                <rect x="656" y="151" width="62" height="17" fill="var(--bpt-bg-plate)" />
                <text
                  x="687"
                  y="163"
                  textAnchor="middle"
                  fill="var(--bpt-svg-dim)"
                  fontSize="10"
                  fontFamily="var(--bpt-font-mono)"
                  fontWeight="700"
                >
                  {fmt(1240)}
                </text>

                <line
                  x1="686"
                  y1="233"
                  x2="686"
                  y2="337"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="1.1"
                  strokeDasharray="5 3"
                />
                <polygon points="686,225 683,233 689,233" fill="var(--bpt-svg-dim)" />
                <polygon points="686,345 683,337 689,337" fill="var(--bpt-svg-dim)" />
                <rect x="656" y="276" width="62" height="17" fill="var(--bpt-bg-plate)" />
                <text
                  x="687"
                  y="288"
                  textAnchor="middle"
                  fill="var(--bpt-svg-dim)"
                  fontSize="10"
                  fontFamily="var(--bpt-font-mono)"
                  fontWeight="600"
                >
                  {fmt(3400)}
                </text>
              </g>
            ) : null}
          </>
        ) : (
          /* SECTION ELEVATION A–A VIEW */
          <>
            {/* LAYER 1: VERTICAL GRID AXES (A–D) */}
            {layers.axes ? (
              <g opacity="0.85">
                {[
                  { label: "A", x: 120 },
                  { label: "B", x: 300 },
                  { label: "C", x: 500 },
                  { label: "D", x: 640 },
                ].map((axis) => (
                  <g key={axis.label}>
                    <line
                      x1={axis.x}
                      y1="48"
                      x2={axis.x}
                      y2="386"
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="0.9"
                      strokeDasharray="10 4 2 4"
                      opacity="0.65"
                    />
                    <circle
                      cx={axis.x}
                      cy="34"
                      r="12"
                      fill="var(--bpt-bg-plate)"
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="1.2"
                    />
                    <text
                      x={axis.x}
                      y="38"
                      textAnchor="middle"
                      fill="var(--bpt-svg-axis)"
                      fontSize="11"
                      fontFamily="var(--bpt-font-mono)"
                      fontWeight="600"
                    >
                      {axis.label}
                    </text>
                  </g>
                ))}

                {/* Elevation Datum Markers on Left Margin */}
                {[
                  { y: 92, label: "+5.800" },
                  { y: 174, label: "+3.600" },
                  { y: 312, label: "±0.000" },
                  { y: 362, label: "-1.200" },
                ].map((datum) => (
                  <g key={datum.label}>
                    <line
                      x1="68"
                      y1={datum.y}
                      x2="112"
                      y2={datum.y}
                      stroke="var(--bpt-svg-axis)"
                      strokeWidth="1"
                      strokeDasharray="4 2"
                    />
                    <polygon
                      points={`78,${datum.y} 72,${datum.y - 6} 84,${datum.y - 6}`}
                      fill="var(--bpt-svg-axis)"
                    />
                    <text
                      x="64"
                      y={datum.y + 3}
                      textAnchor="end"
                      fill="var(--bpt-svg-axis)"
                      fontSize="9.5"
                      fontFamily="var(--bpt-font-mono)"
                      fontWeight="600"
                    >
                      {datum.label}
                    </text>
                  </g>
                ))}
              </g>
            ) : null}

            {/* LAYER 2: STRUCTURAL SECTION SHELL, SAWTOOTH ROOF TRUSS & FOOTINGS */}
            {layers.walls ? (
              <g>
                {/* Ground Grade & Subgrade Foundation Slab */}
                <line
                  x1="78"
                  y1="312"
                  x2="678"
                  y2="312"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="2.2"
                />
                <rect
                  x="112"
                  y="312"
                  width="536"
                  height="18"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.6"
                />
                {/* Concrete Pad Footings */}
                {[120, 300, 500, 640].map((fx) => (
                  <rect
                    key={fx}
                    x={fx - 22}
                    y="330"
                    width="44"
                    height="32"
                    fill="var(--bpt-svg-wall-fill)"
                    stroke="var(--bpt-svg-wall)"
                    strokeWidth="1.4"
                  />
                ))}

                {/* Exterior & Interior Structural Walls / Columns */}
                <rect
                  x="114"
                  y="148"
                  width="12"
                  height="164"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="2"
                />
                <rect
                  x="634"
                  y="148"
                  width="12"
                  height="164"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="2"
                />
                <rect
                  x="295"
                  y="174"
                  width="10"
                  height="138"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.5"
                />
                <rect
                  x="495"
                  y="174"
                  width="10"
                  height="138"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.5"
                />

                {/* Horizontal Structural Tie Beam (+3.600) */}
                <rect
                  x="114"
                  y="162"
                  width="532"
                  height="14"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.6"
                />

                {/* 3-Bay North Sawtooth Skylight Clerestory Roof */}
                <path
                  d="M114 162 L180 92 L295 162 L370 92 L495 162 L560 92 L646 162"
                  fill="var(--bpt-svg-wall-fill)"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="2.2"
                />
                {/* Warren Roof Truss Web Members */}
                <path
                  d="M180 92 V162 M238 128 V162 M370 92 V162 M432 128 V162 M560 92 V162 M604 128 V162"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.1"
                />
                {/* Glazed Clerestory Mullion Hatching */}
                {[180, 370, 560].map((px) => (
                  <line
                    key={px}
                    x1={px - 22}
                    y1="115"
                    x2={px - 22}
                    y2="162"
                    stroke="var(--bpt-svg-axis)"
                    strokeWidth="1.2"
                  />
                ))}

                {/* Corridor Portal Frame Opening on Axis B */}
                <rect
                  x="262"
                  y="218"
                  width="76"
                  height="94"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.4"
                />
                {/* Cantilever Stair Profile in East Bay */}
                <path
                  d="M530 312 L550 296 H564 L584 280 H598 L618 264 H634"
                  stroke="var(--bpt-svg-wall)"
                  strokeWidth="1.8"
                />
              </g>
            ) : null}

            {/* LAYER 3: SUSPENDED MEP PLENUM & LINEAR LUMINAIRES */}
            {layers.mep ? (
              <g>
                <rect
                  x="156"
                  y="182"
                  width="326"
                  height="16"
                  stroke="var(--bpt-svg-mep)"
                  strokeWidth="1.6"
                  strokeDasharray="6 3"
                />
                {[210, 355, 455].map((lx) => (
                  <g key={lx}>
                    <line
                      x1={lx}
                      y1="176"
                      x2={lx}
                      y2="210"
                      stroke="var(--bpt-svg-mep)"
                      strokeWidth="1"
                    />
                    <rect
                      x={lx - 26}
                      y="210"
                      width="52"
                      height="6"
                      fill="var(--bpt-svg-mep)"
                      opacity="0.8"
                    />
                  </g>
                ))}
              </g>
            ) : null}

            {/* LAYER 4: STUDIO FURNITURE & HUMAN SCALE FIGURE */}
            {layers.furniture ? (
              <g opacity="0.9">
                {/* Architect Drafting Table Elevation */}
                <line
                  x1="158"
                  y1="274"
                  x2="232"
                  y2="264"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.6"
                />
                <line
                  x1="172"
                  y1="272"
                  x2="172"
                  y2="312"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                <line
                  x1="218"
                  y1="266"
                  x2="218"
                  y2="312"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                {/* Model Plinth */}
                <rect
                  x="364"
                  y="274"
                  width="96"
                  height="38"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.2"
                />
                {/* Human Scale Architectural Reference (1750 mm) */}
                <circle cx="476" cy="242" r="5" stroke="var(--bpt-svg-furn)" strokeWidth="1.1" />
                <path
                  d="M476 247 V282 M468 260 H484 M476 282 L470 312 M476 282 L482 312"
                  stroke="var(--bpt-svg-furn)"
                  strokeWidth="1.1"
                />
              </g>
            ) : null}

            {/* LAYER 5: VERTICAL SECTION DIMENSION CHAIN */}
            {layers.dimensions ? (
              <g>
                {[
                  { y1: 92, y2: 174, mm: 1240 },
                  { y1: 174, y2: 312, mm: 3600 },
                ].map((seg) => {
                  const mid = (seg.y1 + seg.y2) / 2;
                  return (
                    <g key={seg.y1}>
                      <line
                        x1="654"
                        y1={seg.y1}
                        x2="696"
                        y2={seg.y1}
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="0.9"
                        strokeDasharray="2 2"
                      />
                      <line
                        x1="654"
                        y1={seg.y2}
                        x2="696"
                        y2={seg.y2}
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="0.9"
                        strokeDasharray="2 2"
                      />
                      <line
                        x1="686"
                        y1={seg.y1 + 8}
                        x2="686"
                        y2={seg.y2 - 8}
                        stroke="var(--bpt-svg-dim)"
                        strokeWidth="1.1"
                        strokeDasharray="5 3"
                      />
                      <polygon
                        points={`686,${seg.y1} 683,${seg.y1 + 8} 689,${seg.y1 + 8}`}
                        fill="var(--bpt-svg-dim)"
                      />
                      <polygon
                        points={`686,${seg.y2} 683,${seg.y2 - 8} 689,${seg.y2 - 8}`}
                        fill="var(--bpt-svg-dim)"
                      />
                      <rect x="656" y={mid - 9} width="62" height="17" fill="var(--bpt-bg-plate)" />
                      <text
                        x="687"
                        y={mid + 3}
                        textAnchor="middle"
                        fill="var(--bpt-svg-dim)"
                        fontSize="10"
                        fontFamily="var(--bpt-font-mono)"
                        fontWeight="700"
                      >
                        {fmt(seg.mm)}
                      </text>
                    </g>
                  );
                })}
                {/* Bottom Structural Span Dimension */}
                <line
                  x1="128"
                  y1="396"
                  x2="632"
                  y2="396"
                  stroke="var(--bpt-svg-dim)"
                  strokeWidth="1.2"
                  strokeDasharray="6 3"
                />
                <polygon points="120,396 129,393 129,399" fill="var(--bpt-svg-dim)" />
                <polygon points="640,396 631,393 631,399" fill="var(--bpt-svg-dim)" />
                <rect x="334" y="387" width="92" height="17" fill="var(--bpt-bg-plate)" />
                <text
                  x="380"
                  y="399"
                  textAnchor="middle"
                  fill="var(--bpt-svg-dim)"
                  fontSize="10.5"
                  fontFamily="var(--bpt-font-mono)"
                  fontWeight="700"
                >
                  {fmt(12800)}
                </text>
              </g>
            ) : null}
          </>
        )}

        {/* INTERACTIVE CALLOUT BUBBLES (D-01 .. D-05) */}
        {BLUEPRINT_CALLOUTS.map((node) => {
          const pos = view === "plan" ? node.planPos : node.elevPos;
          const isSelected = activeCallout === node.id;
          const isRedlined = redlinedCallouts.includes(node.id);
          const interactive = Boolean(onSelectCallout);

          return (
            <g
              key={node.id}
              transform={`translate(${pos.x}, ${pos.y})`}
              role={interactive ? "button" : undefined}
              tabIndex={interactive ? 0 : undefined}
              aria-label={`Inspect structural callout ${node.id}: ${node.title.en}`}
              aria-pressed={interactive ? isSelected : undefined}
              onClick={interactive ? () => onSelectCallout?.(node.id) : undefined}
              onKeyDown={interactive ? (e) => handleCalloutKey(e, node.id) : undefined}
              className={
                interactive
                  ? "cursor-pointer outline-none focus-visible:outline-2 focus-visible:outline-[var(--bpt-cyan)]"
                  : ""
              }
            >
              {isSelected ? (
                <circle
                  cx="0"
                  cy="0"
                  r="20"
                  stroke={isRedlined ? "var(--bpt-svg-callout)" : "var(--bpt-svg-dim)"}
                  strokeWidth="1.2"
                  strokeDasharray="3 2"
                  className="bpt-beacon-pulse"
                />
              ) : null}
              <circle
                cx="0"
                cy="0"
                r="14"
                fill={
                  isSelected
                    ? isRedlined
                      ? "var(--bpt-redline-fill)"
                      : "var(--bpt-cyan-fill)"
                    : "var(--bpt-bg-plate)"
                }
                stroke={
                  isRedlined
                    ? "var(--bpt-svg-callout)"
                    : isSelected
                      ? "var(--bpt-svg-wall)"
                      : "var(--bpt-svg-dim)"
                }
                strokeWidth={isSelected ? "1.8" : "1.3"}
              />
              <text
                x="0"
                y="3.5"
                textAnchor="middle"
                fill={
                  isSelected
                    ? isRedlined
                      ? "var(--bpt-on-redline)"
                      : "var(--bpt-on-cyan)"
                    : isRedlined
                      ? "var(--bpt-svg-callout)"
                      : "var(--bpt-svg-wall)"
                }
                fontSize="9.5"
                fontFamily="var(--bpt-font-mono)"
                fontWeight="700"
              >
                {node.id}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}

/**
 * Full 5-Section Interactive Primitives Lab for Architectural Blueprint CAD (TN-THEME-032).
 */
export function BlueprintCadPrimitivesDemo({ locale = "zh" }: { locale?: BlueprintLocale } = {}) {
  const isZh = locale === "zh";

  const [projection, setProjection] = React.useState<BlueprintProjectionView>("plan");
  const [unit, setUnit] = React.useState<BlueprintUnit>("mm");
  const [layers, setLayers] = React.useState<BlueprintLayersState>(DEFAULT_BLUEPRINT_LAYERS);
  const [activeCallout, setActiveCallout] = React.useState<BlueprintCalloutId>("D-02");
  const [showCrosshairs, setShowCrosshairs] = React.useState(true);
  const [slowFactor, setSlowFactor] = React.useState<1 | 2>(1);
  const [plotterRun, setPlotterRun] = React.useState(0);
  const [plotterOpen, setPlotterOpen] = React.useState(true);

  const toggleLayer = (key: BlueprintLayerKey) => {
    setLayers((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const selectedSpec =
    BLUEPRINT_CALLOUTS.find((c) => c.id === activeCallout) ?? BLUEPRINT_CALLOUTS[0];

  const SWATCHES = [
    {
      token: "--bpt-bg",
      label: isZh ? "普鲁士青晒蓝 / 重氮白纸" : "Prussian Cyanotype / Diazo",
      hex: "#0A2540 / #EDF4FC",
      note: isZh ? "双刻度 20/100px 制图底板" : "Dual-Scale 20/100px Canvas",
    },
    {
      token: "--bpt-bg-surface",
      label: isZh ? "蓝图工作台 / 硫酸纸面板" : "Drafting Bay / Vellum",
      hex: "#0D3B66 / #E1ECF8",
      note: isZh ? "明细表与图层栏面板" : "Schedule & Layer Panels",
    },
    {
      token: "--bpt-cyan-fill",
      label: isZh ? "CAD 矢量青 / 重氮钴蓝" : "CAD Vector Cyan / Cobalt",
      hex: "#5CE1FF / #0D3B66",
      note: isZh ? "主操作按钮与尺寸箭头" : "Primary CTA & Dimensions",
    },
    {
      token: "--bpt-amber",
      label: isZh ? "公差与机电琥珀黄" : "MEP & Tolerance Ochre",
      hex: "#FFD166 / #B36B00",
      note: isZh ? "风管管线与版次提示" : "HVAC Conduit & Revision",
    },
    {
      token: "--bpt-redline",
      label: isZh ? "结构校审红线" : "Engineer Redline",
      hex: "#FF6B6B / #C62828",
      note: isZh ? "变更标记与表单校验告警" : "Markup & Validation Alerts",
    },
    {
      token: "--bpt-ink",
      label: isZh ? "粉笔白线 / 普鲁士墨蓝" : "Chalk White / Prussian Ink",
      hex: "#F4F9FF / #0A2540",
      note: isZh ? "主字与墙体结构线 (>= 8.9:1)" : "Primary Ink & Walls (>= 8.9:1)",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "snap",
      code: "100ms",
      label: isZh ? "绘图仪笔头落位 (--bpt-dur-snap)" : "Plotter Pen Detent (--bpt-dur-snap)",
      spec: "100ms · cubic-bezier(0.2, 0.9, 0.2, 1)",
      durationMs: 100 * slowFactor,
      accent: "var(--bpt-cyan-fill)",
    },
    {
      id: "layer",
      code: "180ms",
      label: isZh ? "CAD 图层显隐切换 (--bpt-dur-layer)" : "CAD Layer Visibility (--bpt-dur-layer)",
      spec: "180ms · zero overshoot · orthogonal toggle",
      durationMs: 180 * slowFactor,
      accent: "var(--bpt-amber)",
    },
    {
      id: "plot",
      code: "280ms",
      label: isZh
        ? "图纸板面正交展开 (--bpt-dur-plot)"
        : "Sheet Orthogonal Reveal (--bpt-dur-plot)",
      spec: "280ms · translateY(4px → 0)",
      durationMs: 280 * slowFactor,
      accent: "var(--bpt-ink)",
    },
    {
      id: "trace",
      code: "420ms",
      label: isZh
        ? "轴线矢量校准扫描 (--bpt-dur-trace)"
        : "Vector Axis Calibration (--bpt-dur-trace)",
      spec: "420ms · precision stroke settle",
      durationMs: 420 * slowFactor,
      accent: "var(--bpt-redline)",
    },
  ];

  return (
    <div className="bpt-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1220px] px-4 py-10 sm:px-8 sm:py-14">
        {/* Header */}
        <header className="mb-12">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2">
              <BlueprintBadge tone="cyan">
                <BlueprintIcon icon={DraftingCompass} size="xs" />
                <span>TN-THEME-032</span>
              </BlueprintBadge>
              <BlueprintBadge tone="plate">
                <BlueprintIcon icon={Grid3x3} size="xs" />
                <span>SCALE 1:50 · REV C · GRID 20/100PX</span>
              </BlueprintBadge>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="bpt-mono text-[10px] uppercase text-[var(--bpt-ink-muted)]">
                {isZh ? "四角套准标线" : "CROSSHAIRS"}
              </span>
              <BlueprintToggle
                checked={showCrosshairs}
                onChange={setShowCrosshairs}
                ariaLabel={isZh ? "切换四角十字套准标线" : "Toggle corner registration crosshairs"}
              />
            </div>
          </div>

          <div
            style={{ borderColor: "var(--bpt-rule-strong)" }}
            className="grid grid-cols-1 gap-6 border-t border-b py-6 md:grid-cols-12 md:items-end"
          >
            <div className="min-w-0 md:col-span-8">
              <p className="bpt-mono mb-2 text-[11px] tracking-[0.16em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh
                  ? "维工制图所 · 蓝图原语规范实验室"
                  : "VEKTOR DRAFTING ATELIER · PRIMITIVES LAB"}
              </p>
              <h1 className="bpt-display text-[clamp(1.9rem,4.6vw,3.4rem)] leading-[1.06] font-bold text-[var(--bpt-ink)]">
                {isZh ? "建筑工程蓝图 · CAD 原语体系" : "Architectural Blueprint CAD Primitives"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <BlueprintDimensionLine measurement="1240 mm" tone="cyan" className="mb-2" />
              <p className="text-xs leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh
                  ? "普鲁士青晒蓝深色底图 × 重氮白底蓝线浅色纸面、双刻度网格、虚线尺寸箭头与标准工程图签。"
                  : "Prussian cyanotype dark plates × Diazo white-print light vellum, dual-scale grids, CAD arrows, and Title Blocks."}
              </p>
            </div>
          </div>
        </header>

        {/* SECTION 01: Interactive Blueprint Sheet Frame + Multi-Layer SVG + Dimension Line */}
        <section className="mb-16">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh ? "01 · 双刻度网格图框与 SVG 图层" : "01 · SHEET FRAME & MULTI-LAYER SVG"}
              </span>
              <h2 className="bpt-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "切换平面/剖立面、开关 CAD 图层并点选节点"
                  : "Toggle Projections, CAD Layers & Inspect Nodes"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2.5">
              <BlueprintTabs
                value={projection}
                onChange={setProjection}
                options={[
                  { value: "plan", code: "A-101", label: isZh ? "平面图" : "Floorplan" },
                  { value: "elevation", code: "A–A", label: isZh ? "剖立面" : "Elevation" },
                ]}
              />
              <BlueprintTabs
                value={unit}
                onChange={setUnit}
                options={[
                  { value: "mm", label: "MM" },
                  { value: "in", label: "IN" },
                ]}
              />
            </div>
          </div>

          <BlueprintSheetFrame sheetCode="A-101" showCrosshairs={showCrosshairs}>
            <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="min-w-0 space-y-3 lg:col-span-8">
                <BlueprintFloorplanSvg
                  view={projection}
                  layers={layers}
                  unit={unit}
                  activeCallout={activeCallout}
                  onSelectCallout={setActiveCallout}
                />
                <BlueprintDimensionLine
                  measurement={formatCadDimension(selectedSpec.nominalMm, unit)}
                  label={`${selectedSpec.id} · ${selectedSpec.tolerance}`}
                  tone="cyan"
                />
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-4 lg:col-span-4">
                <div className="space-y-2">
                  <div className="bpt-mono text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-ink-muted)]">
                    {isZh ? "CAD 图层控制栈" : "CAD LAYER STACK"}
                  </div>
                  <BlueprintLayerToggle
                    code="L-STR"
                    label={isZh ? "结构墙体与柱网" : "Structural Walls"}
                    penWeight="0.50mm"
                    swatchVar="--bpt-svg-wall"
                    active={layers.walls}
                    onToggle={() => toggleLayer("walls")}
                  />
                  <BlueprintLayerToggle
                    code="L-AXS"
                    label={isZh ? "定位轴线网格" : "Grid Axes A–D"}
                    penWeight="0.18mm"
                    swatchVar="--bpt-svg-axis"
                    active={layers.axes}
                    onToggle={() => toggleLayer("axes")}
                  />
                  <BlueprintLayerToggle
                    code="L-DIM"
                    label={isZh ? "尺寸标注 (1240 mm)" : "Dimension Lines"}
                    penWeight="0.25mm"
                    swatchVar="--bpt-svg-dim"
                    active={layers.dimensions}
                    onToggle={() => toggleLayer("dimensions")}
                  />
                  <BlueprintLayerToggle
                    code="L-MEP"
                    label={isZh ? "暖通电气风管" : "Electrical / HVAC"}
                    penWeight="0.35mm"
                    swatchVar="--bpt-svg-mep"
                    active={layers.mep}
                    onToggle={() => toggleLayer("mep")}
                  />
                  <BlueprintLayerToggle
                    code="L-FRN"
                    label={isZh ? "制图家具布置" : "Furniture Plan"}
                    penWeight="0.20mm"
                    swatchVar="--bpt-svg-furn"
                    active={layers.furniture}
                    onToggle={() => toggleLayer("furniture")}
                  />
                </div>

                <div
                  style={{
                    borderColor: "var(--bpt-cyan)",
                    backgroundColor: "var(--bpt-bg-elevated)",
                  }}
                  className="border p-3"
                >
                  <div className="bpt-mono flex items-center justify-between gap-2 text-[10px] font-semibold uppercase text-[var(--bpt-cyan-text)]">
                    <span>
                      {selectedSpec.id} · {selectedSpec.sheetRef}
                    </span>
                    <span>{selectedSpec.rating}</span>
                  </div>
                  <div className="mt-1 text-xs font-bold text-[var(--bpt-ink)]">
                    {isZh ? selectedSpec.title.zh : selectedSpec.title.en}
                  </div>
                  <p className="mt-1 text-[11px] leading-relaxed text-[var(--bpt-ink-secondary)]">
                    {isZh ? selectedSpec.spec.zh : selectedSpec.spec.en}
                  </p>
                </div>
              </div>
            </div>
          </BlueprintSheetFrame>
        </section>

        {/* SECTION 02: Dual-Medium Color & Contrast Ledger */}
        <section style={{ borderColor: "var(--bpt-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh ? "02 · 普鲁士青晒蓝 × 重氮白底色板" : "02 · CYANOTYPE × DIAZO PALETTE"}
              </span>
              <h2 className="bpt-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh
                  ? "双介质工程色阶（WCAG AA 校准）"
                  : "Dual-Medium Drafting Swatches (WCAG AA)"}
              </h2>
            </div>
            <BlueprintBadge tone="cyan">
              <BlueprintIcon icon={ShieldCheck} size="xs" />
              <span>CONTRAST &gt;= 5.08:1</span>
            </BlueprintBadge>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {SWATCHES.map((sw) => (
              <div
                key={sw.token}
                style={{
                  borderColor: "var(--bpt-rule-strong)",
                  backgroundColor: "var(--bpt-bg-surface)",
                }}
                className="min-w-0 border p-4"
              >
                <div className="flex items-center gap-3.5">
                  <span
                    style={{
                      backgroundColor: `var(${sw.token})`,
                      borderColor: "var(--bpt-rule-strong)",
                    }}
                    className="h-11 w-11 shrink-0 border"
                  />
                  <div className="min-w-0">
                    <div className="text-sm font-semibold text-[var(--bpt-ink)]">{sw.label}</div>
                    <div className="bpt-mono mt-0.5 text-[11px] text-[var(--bpt-cyan-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-0.5 text-xs text-[var(--bpt-ink-muted)]">{sw.note}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: 7-State Drafting Controls & 1.4px Rapidograph Icon Matrix */}
        <section style={{ borderColor: "var(--bpt-rule)" }} className="mb-16 border-t pt-12">
          <div className="mb-6">
            <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
              {isZh
                ? "03 · 七态制图控件与 1.4PX 针管笔图标"
                : "03 · 7-STATE CONTROLS & 1.4PX ICONS"}
            </span>
            <h2 className="bpt-display mt-1 text-2xl font-bold sm:text-3xl">
              {isZh
                ? "正交操作按钮、红线错误校验与图标矩阵"
                : "Orthogonal Actions, Redline Validation & Icon Matrix"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div
              style={{
                borderColor: "var(--bpt-rule-strong)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="min-w-0 space-y-5 border p-5 lg:col-span-5"
            >
              <div className="bpt-mono text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-ink-muted)]">
                {isZh ? "出图与校审控件七态" : "PLOTTING & REVIEW STATES"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <BlueprintButton variant="cyan">
                  <BlueprintIcon icon={Ruler} size="xs" />
                  <span>{isZh ? "导出施工蓝图" : "Plot Sheet"}</span>
                </BlueprintButton>
                <BlueprintButton variant="solid">
                  <BlueprintIcon icon={Stamp} size="xs" />
                  <span>{isZh ? "加盖执业章" : "Apply Stamp"}</span>
                </BlueprintButton>
                <BlueprintButton variant="outline">
                  <BlueprintIcon icon={Layers} size="xs" />
                  <span>{isZh ? "隔离图层" : "Isolate Layer"}</span>
                </BlueprintButton>
                <BlueprintButton variant="redline">
                  <BlueprintIcon icon={AlertCircle} size="xs" />
                  <span>{isZh ? "红线退回" : "Flag Redline"}</span>
                </BlueprintButton>
                <BlueprintButton variant="cyan" loading>
                  <span>{isZh ? "正在光栅出图" : "Plotting..."}</span>
                </BlueprintButton>
                <BlueprintButton variant="outline" disabled>
                  <span>{isZh ? "图签已锁定" : "Locked"}</span>
                </BlueprintButton>
              </div>

              <div style={{ borderColor: "var(--bpt-rule)" }} className="space-y-3 border-t pt-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <BlueprintLoader
                    size="sm"
                    label={isZh ? "校验 CAD 轴线闭合公差 ±1.5 mm" : "Checking axis closure ±1.5 mm"}
                  />
                  <BlueprintBadge tone="amber">REV C</BlueprintBadge>
                </div>
                <BlueprintInput
                  label={
                    isZh ? "注册工程师签章编号（Error 态示例）" : "LICENSE STAMP CODE (ERROR STATE)"
                  }
                  value="ERR-99"
                  readOnly
                  mono
                  error={
                    isZh
                      ? "执业签章格式不合法：须以 VKT- 开头并附带 4 位以上编号。"
                      : "Invalid stamp format: must start with VKT- followed by 4+ alphanumeric characters."
                  }
                />
              </div>
            </div>

            <div
              style={{
                borderColor: "var(--bpt-rule-strong)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="min-w-0 border p-5 lg:col-span-7"
            >
              <div className="mb-3 flex items-center justify-between gap-2">
                <span className="bpt-mono text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-ink-muted)]">
                  {isZh ? "1.4PX 针管笔制图图标矩阵" : "1.4PX RAPIDOGRAPH ICON SPECIMEN"}
                </span>
                <span className="bpt-mono text-[11px] text-[var(--bpt-cyan-text)]">
                  STROKE 1.40PX
                </span>
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-6">
                {[
                  { icon: DraftingCompass, label: "DRAFT" },
                  { icon: Ruler, label: "DIM" },
                  { icon: Layers, label: "LAYER" },
                  { icon: Crosshair, label: "DATUM" },
                  { icon: Grid3x3, label: "GRID" },
                  { icon: Compass, label: "NORTH" },
                  { icon: Building2, label: "ELEV" },
                  { icon: PenTool, label: "PEN" },
                  { icon: ScanLine, label: "PLOT" },
                  { icon: Maximize2, label: "SCALE" },
                  { icon: Zap, label: "MEP" },
                  { icon: Wrench, label: "SPEC" },
                ].map((item) => (
                  <div
                    key={item.label}
                    style={{
                      borderColor: "var(--bpt-rule)",
                      backgroundColor: "var(--bpt-bg-plate)",
                    }}
                    className="flex min-w-0 flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <BlueprintIcon
                      icon={item.icon}
                      size="md"
                      className="text-[var(--bpt-cyan-text)]"
                    />
                    <span className="bpt-mono text-[9px] text-[var(--bpt-ink-muted)]">
                      {item.label}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-5">
                <div className="bpt-mono mb-2 text-[10px] tracking-[0.14em] uppercase text-[var(--bpt-ink-muted)]">
                  {isZh ? "右下角标准工程图签样本" : "STRUCTURED ENGINEERING TITLE BLOCK"}
                </div>
                <BlueprintTitleBlock locale={locale} />
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Plotter-Head Motion Spec Lab & Do/Don't Redlines */}
        <section style={{ borderColor: "var(--bpt-rule)" }} className="border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div className="min-w-0">
              <span className="bpt-mono text-[11px] tracking-[0.14em] uppercase text-[var(--bpt-cyan-text)]">
                {isZh ? "04 · 绘图仪正交动效标尺" : "04 · PEN-PLOTTER MOTION LAB"}
              </span>
              <h2 className="bpt-display mt-1 text-2xl font-bold sm:text-3xl">
                {isZh ? "零回弹机械落位与图纸显隐" : "Zero-Bounce Plotter Detents & Sheet Reveal"}
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <BlueprintButton
                size="sm"
                variant={slowFactor === 2 ? "solid" : "outline"}
                onClick={() => setSlowFactor((f) => (f === 1 ? 2 : 1))}
              >
                <BlueprintIcon icon={SlidersHorizontal} size="xs" />
                <span>{slowFactor === 2 ? "2× SLOW" : "1× REALTIME"}</span>
              </BlueprintButton>
              <BlueprintButton
                size="sm"
                variant="cyan"
                onClick={() => {
                  setPlotterOpen((v) => !v);
                  setPlotterRun((r) => r + 1);
                }}
              >
                <BlueprintIcon icon={plotterOpen ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发绘图仪校准" : "Run Plotter Pass"}</span>
              </BlueprintButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--bpt-rule-strong)",
              backgroundColor: "var(--bpt-bg-surface)",
            }}
            className="mb-6 divide-y border"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${plotterRun}`}
                style={{ borderColor: "var(--bpt-rule-faint)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-5">
                  <div className="flex items-center gap-2">
                    <span className="bpt-mono text-xs font-semibold text-[var(--bpt-cyan-text)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-medium text-[var(--bpt-ink)]">{track.label}</span>
                  </div>
                  <div className="bpt-mono mt-0.5 text-[11px] text-[var(--bpt-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-7">
                  <div
                    style={{
                      borderColor: "var(--bpt-rule)",
                      backgroundColor: "var(--bpt-bg-plate)",
                    }}
                    className="relative h-6 w-full overflow-hidden border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: plotterOpen ? "88%" : "12%",
                        transitionProperty: "width",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: "cubic-bezier(0.2, 0.9, 0.2, 1)",
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div
              style={{
                borderColor: "var(--bpt-rule-strong)",
                borderTopColor: "var(--bpt-cyan)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="bpt-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--bpt-cyan-text)]">
                <BlueprintIcon icon={FileCheck2} size="xs" />
                <span>{isZh ? "制图准绳 · DO" : "DRAFTING CRAFT · DO"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh
                  ? "以纯 CSS 双刻度 20px/100px 网格、四角十字套准标线、虚线 CAD 尺寸箭头与结构化右下角工程图签组织界面，同时保证深色晒蓝与浅色重氮白图双模式达到 AA 对比度。"
                  : "Anchor layouts on pure-CSS 20px/100px dual-scale grids, corner crosshairs, dashed CAD dimension lines, and structured Title Blocks calibrated for WCAG AA in both Cyanotype and Diazo modes."}
              </p>
            </div>
            <div
              style={{
                borderColor: "var(--bpt-rule-strong)",
                borderTopColor: "var(--bpt-redline)",
                backgroundColor: "var(--bpt-bg-surface)",
              }}
              className="min-w-0 border border-t-2 p-5"
            >
              <div className="bpt-mono mb-2 inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase text-[var(--bpt-redline-text)]">
                <BlueprintIcon icon={AlertCircle} size="xs" />
                <span>{isZh ? "严禁失格 · DON'T" : "BANNED SLOP · DON'T"}</span>
              </div>
              <p className="text-sm leading-relaxed text-[var(--bpt-ink-secondary)]">
                {isZh
                  ? "严禁使用大圆角消费级卡片、毛玻璃柔和阴影、霓虹发光涂抹或在重氮白纸上直接渲染浅青低对比文字，避免破坏工程蓝图的正交仪规。"
                  : "Never introduce rounded consumer cards, frosted glass blurs, neon glow smears, or uncalibrated light-cyan copy on Diazo white-print paper."}
              </p>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

export default BlueprintCadPrimitivesDemo;
