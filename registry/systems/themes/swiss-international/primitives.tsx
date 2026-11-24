import {
  ArrowRight,
  ArrowUpRight,
  Compass,
  Grid,
  Layers,
  LayoutGrid,
  Minus,
  MoveHorizontal,
  Play,
  Plus,
  RotateCcw,
  Ruler,
  SlidersHorizontal,
  Square,
  Type,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room Swiss International geometric mark (0px corners, asymmetrical grid balance).
 */
export function SwissMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <rect x="1" y="1" width="22" height="22" stroke="currentColor" strokeWidth="1.75" />
      <rect x="1" y="1" width="9" height="9" fill="var(--sws-red)" />
      <line x1="10" y1="1" x2="10" y2="23" stroke="currentColor" strokeWidth="1.5" />
      <line x1="1" y1="10" x2="23" y2="10" stroke="currentColor" strokeWidth="1.5" />
      <rect x="14" y="14" width="5" height="5" fill="currentColor" />
    </svg>
  );
}

/**
 * Calibrated Swiss Architectural Icon wrapper over lucide-react:
 * 1.5px technical lineweight + strict square/butt stroke caps (.sws-icon-square).
 */
export type SwissIconSize = "xs" | "sm" | "md" | "lg";

const SWISS_ICON_SPEC: Record<SwissIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.6 },
  sm: { px: 16, stroke: 1.5 },
  md: { px: 18, stroke: 1.5 },
  lg: { px: 22, stroke: 1.4 },
};

export function SwissIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  squareCap = true,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SwissIconSize;
  strokeWidth?: number;
  squareCap?: boolean;
  className?: string;
}) {
  const spec = SWISS_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${squareCap ? "sws-icon-square" : ""} ${className}`}
    />
  );
}

/**
 * Clean-room Bauhaus & Swiss International geometric structural anchors.
 * Pure primary geometry (circles, squares, 45-deg diagonals) in Signal Red, Cobalt, Ochre, and Ink.
 */
export type SwissAnchorKind =
  | "quarter-arc"
  | "split-circle"
  | "diagonal-truss"
  | "grid-matrix"
  | "signal-target"
  | "offset-bars";

export function SwissGeometricAnchor({
  kind,
  className = "h-24 w-24",
}: {
  kind: SwissAnchorKind;
  className?: string;
}) {
  switch (kind) {
    case "quarter-arc":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <path d="M1 95V1H95A94 94 0 0 1 1 95Z" fill="var(--sws-red)" />
          <rect x="52" y="52" width="43" height="43" fill="var(--sws-ink)" />
          <line x1="1" y1="52" x2="95" y2="52" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <line x1="52" y1="1" x2="52" y2="95" stroke="var(--sws-rule)" strokeWidth="1.5" />
        </svg>
      );
    case "split-circle":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <path d="M48 12A36 36 0 0 0 48 84Z" fill="var(--sws-ink)" />
          <path d="M48 12A36 36 0 0 1 48 84Z" fill="var(--sws-cobalt)" />
          <line x1="48" y1="1" x2="48" y2="95" stroke="var(--sws-bg)" strokeWidth="2" />
          <rect x="44" y="44" width="8" height="8" fill="var(--sws-ochre)" />
        </svg>
      );
    case "diagonal-truss":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <polygon points="1,95 95,1 95,38 38,95" fill="var(--sws-ink)" />
          <polygon points="1,58 58,1 80,1 1,80" fill="var(--sws-red)" />
          <rect x="64" y="64" width="22" height="22" fill="var(--sws-ochre)" />
        </svg>
      );
    case "grid-matrix":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <line x1="32" y1="1" x2="32" y2="95" stroke="var(--sws-rule)" strokeWidth="1.25" />
          <line x1="64" y1="1" x2="64" y2="95" stroke="var(--sws-rule)" strokeWidth="1.25" />
          <line x1="1" y1="32" x2="95" y2="32" stroke="var(--sws-rule)" strokeWidth="1.25" />
          <line x1="1" y1="64" x2="95" y2="64" stroke="var(--sws-rule)" strokeWidth="1.25" />
          <rect x="1" y="1" width="31" height="31" fill="var(--sws-cobalt)" />
          <rect x="32" y="32" width="32" height="32" fill="var(--sws-ink)" />
          <rect x="64" y="64" width="31" height="31" fill="var(--sws-red)" />
          <rect x="64" y="1" width="31" height="31" fill="var(--sws-ochre)" />
        </svg>
      );
    case "signal-target":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <circle cx="48" cy="48" r="34" stroke="var(--sws-ink)" strokeWidth="2.5" />
          <circle cx="48" cy="48" r="18" fill="var(--sws-red)" />
          <line x1="48" y1="1" x2="48" y2="95" stroke="var(--sws-rule)" strokeWidth="1.25" />
          <line x1="1" y1="48" x2="95" y2="48" stroke="var(--sws-rule)" strokeWidth="1.25" />
        </svg>
      );
    case "offset-bars":
      return (
        <svg viewBox="0 0 96 96" fill="none" className={className} aria-hidden="true">
          <rect x="1" y="1" width="94" height="94" stroke="var(--sws-rule)" strokeWidth="1.5" />
          <rect x="10" y="12" width="76" height="14" fill="var(--sws-ink)" />
          <rect x="10" y="34" width="54" height="14" fill="var(--sws-red)" />
          <rect x="32" y="56" width="54" height="14" fill="var(--sws-cobalt)" />
          <rect x="10" y="76" width="34" height="10" fill="var(--sws-ochre)" />
        </svg>
      );
  }
}

/**
 * Live 12-Column (or 4/8-Column) Swiss Poster Grid Overlay Inspector.
 * Projects numbered translucent drafting guides over any container without blocking clicks.
 */
export function SwissGridOverlay({
  visible,
  columns = 12,
}: {
  visible: boolean;
  columns?: 4 | 8 | 12;
}) {
  if (!visible) return null;
  const cols = Array.from({ length: columns }, (_, i) => i + 1);
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-30 mx-auto max-w-[1280px] px-4 sm:px-6"
    >
      <div
        style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}
        className="grid h-full gap-2 sm:gap-3"
      >
        {cols.map((col) => (
          <div
            key={col}
            style={{
              backgroundColor: "var(--sws-grid-guide)",
              borderLeft: "1px solid var(--sws-grid-guide-line)",
              borderRight: "1px solid var(--sws-grid-guide-line)",
            }}
            className="flex h-full flex-col justify-between py-1"
          >
            <span
              style={{ color: "var(--sws-red)" }}
              className="sws-mono block text-center text-[9px] font-semibold tracking-tighter"
            >
              {String(col).padStart(2, "0")}
            </span>
            <span
              style={{ color: "var(--sws-red)" }}
              className="sws-mono hidden text-center text-[9px] font-semibold tracking-tighter sm:block"
            >
              {String(col).padStart(2, "0")}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

/**
 * Swiss Architectural Button: strictly 0px corners, zero shadows, instant polarity.
 */
export interface SwissButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "signal" | "ink" | "outline" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function SwissButton({
  variant = "ink",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SwissButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-8 px-3 text-[11px] tracking-[0.08em] gap-1.5"
      : "h-10 px-4 text-xs tracking-[0.08em] gap-2";

  const variantClass: Record<NonNullable<SwissButtonProps["variant"]>, string> = {
    signal:
      "border-[1.5px] border-[var(--sws-red)] bg-[var(--sws-red)] text-[var(--sws-red-ink)] hover:opacity-90",
    ink: "border-[1.5px] border-[var(--sws-ink)] bg-[var(--sws-ink)] text-[var(--sws-bg)] hover:border-[var(--sws-red)] hover:bg-[var(--sws-red)] hover:text-[var(--sws-red-ink)]",
    outline:
      "border-[1.5px] border-[var(--sws-rule)] bg-transparent text-[var(--sws-ink)] hover:bg-[var(--sws-ink)] hover:text-[var(--sws-bg)]",
    ghost:
      "border-b-[1.5px] border-[var(--sws-rule)] bg-transparent text-[var(--sws-ink)] hover:border-[var(--sws-red)] hover:text-[var(--sws-red)]",
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "0px",
        boxShadow: "none",
        fontFamily: "var(--sws-font-mono)",
      }}
      className={[
        "sws-snap inline-flex cursor-pointer select-none items-center justify-center rounded-none font-semibold uppercase whitespace-nowrap",
        variantClass[variant],
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sws-red)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span
          aria-hidden="true"
          className="inline-block h-2.5 w-2.5 border-[1.5px] border-current bg-transparent"
        />
      ) : null}
      {children}
    </button>
  );
}

/**
 * Zero-Bounce Architectural Linear Loading Bar (Drafting Scale Sweep).
 */
export function SwissLoadingBar({ label, className = "" }: { label?: string; className?: string }) {
  return (
    <div role="status" aria-live="polite" className={`space-y-1.5 ${className}`}>
      {label ? (
        <div className="sws-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]">
          {label}
        </div>
      ) : null}
      <div
        style={{ borderColor: "var(--sws-rule)", borderRadius: "0px" }}
        className="relative h-2 w-full overflow-hidden border bg-[var(--sws-bg)]"
      >
        <div
          style={{ backgroundColor: "var(--sws-red)" }}
          className="sws-track-sweep h-full w-1/3"
        />
      </div>
    </div>
  );
}

/**
 * Strict Zero-Radius Swiss Text Field with Accessible Error & Focus-Visible States.
 */
export interface SwissFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  error?: string | null;
}

export function SwissField({ id, label, error, className = "", ...props }: SwissFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={fieldId}
        className="sws-mono block text-[10px] font-bold uppercase tracking-[0.08em] text-[var(--sws-ink-muted)]"
      >
        {label}
      </label>
      <input
        id={fieldId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : undefined}
        style={{
          borderColor: error ? "var(--sws-red)" : "var(--sws-rule)",
          backgroundColor: "var(--sws-bg)",
          borderRadius: "0px",
        }}
        className={[
          "sws-mono w-full min-w-0 border-[1.5px] px-3 py-2.5 text-xs font-semibold text-[var(--sws-ink)]",
          "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sws-red)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          className="sws-mono text-[11px] font-semibold text-[var(--sws-red)]"
        >
          [ERR] {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Tabular Swiss Index Stamp (01 / 02 / 03 — strictly 0px rectangle, never rounded pill).
 */
export function SwissIndexBadge({
  index,
  tone = "ink",
}: {
  index: string;
  tone?: "ink" | "red" | "cobalt" | "ochre" | "outline";
}) {
  const styles: Record<typeof tone, React.CSSProperties> = {
    ink: {
      backgroundColor: "var(--sws-ink)",
      color: "var(--sws-bg)",
      border: "1px solid var(--sws-ink)",
    },
    red: {
      backgroundColor: "var(--sws-red)",
      color: "var(--sws-red-ink)",
      border: "1px solid var(--sws-red)",
    },
    cobalt: {
      backgroundColor: "var(--sws-cobalt)",
      color: "var(--sws-cobalt-ink)",
      border: "1px solid var(--sws-cobalt)",
    },
    ochre: {
      backgroundColor: "var(--sws-ochre)",
      color: "var(--sws-ochre-ink)",
      border: "1px solid var(--sws-ochre)",
    },
    outline: {
      backgroundColor: "transparent",
      color: "var(--sws-ink)",
      border: "1px solid var(--sws-rule)",
    },
  };

  return (
    <span
      style={{ borderRadius: "0px", ...styles[tone] }}
      className="sws-mono inline-flex items-center px-1.5 py-0.5 text-[11px] font-semibold uppercase tracking-[0.08em] whitespace-nowrap"
    >
      {index}
    </span>
  );
}

/**
 * Architectural Segmented Tabs with exposed 1px divider grid and instant/linear polarity flip.
 */
export function SwissSegmentedTabs<T extends string>({
  options,
  value,
  onChange,
}: {
  options: { value: T; label: string; index?: string }[];
  value: T;
  onChange: (next: T) => void;
}) {
  return (
    <div
      role="tablist"
      style={{
        borderColor: "var(--sws-rule)",
        borderRadius: "0px",
      }}
      className="inline-flex max-w-full flex-wrap border"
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
              borderLeft: idx > 0 ? "1px solid var(--sws-rule)" : undefined,
              borderRadius: "0px",
            }}
            className={[
              "sws-snap sws-mono inline-flex cursor-pointer items-center gap-1.5 px-3 py-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] whitespace-nowrap",
              active
                ? "bg-[var(--sws-ink)] text-[var(--sws-bg)]"
                : "bg-transparent text-[var(--sws-ink)] hover:bg-[var(--sws-bg-surface)]",
            ].join(" ")}
          >
            {opt.index ? (
              <span
                style={{
                  color: active ? "var(--sws-red)" : "var(--sws-ink-muted)",
                }}
              >
                {opt.index}
              </span>
            ) : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Binary Mechanical Switch ([ 0 / 1 ] architectural toggle, 0px corners, zero bounce).
 */
export function SwissRuleSwitch({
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
        borderColor: "var(--sws-rule)",
        backgroundColor: checked ? "var(--sws-red)" : "var(--sws-bg-surface)",
        borderRadius: "0px",
      }}
      className="sws-snap relative inline-flex h-6 w-12 shrink-0 cursor-pointer items-center border-[1.5px] p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--sws-red)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--sws-red-ink)" : "var(--sws-ink)",
          transform: checked ? "translateX(22px)" : "translateX(0px)",
          borderRadius: "0px",
        }}
        className="sws-slide-rule block h-4 w-4"
      />
    </button>
  );
}

/**
 * Architectural Callout Box with heavy 4px structural accent rule and exposed 1px frame.
 */
export function SwissCallout({
  code,
  title,
  accent = "red",
  children,
}: {
  code: string;
  title: string;
  accent?: "red" | "cobalt" | "ochre" | "ink";
  children: React.ReactNode;
}) {
  const accentColor = {
    red: "var(--sws-red)",
    cobalt: "var(--sws-cobalt)",
    ochre: "var(--sws-ochre)",
    ink: "var(--sws-ink)",
  }[accent];

  return (
    <div
      style={{
        backgroundColor: "var(--sws-bg-elevated)",
        borderColor: "var(--sws-rule)",
        borderLeftColor: accentColor,
        borderRadius: "0px",
      }}
      className="border border-l-4 p-4"
    >
      <div className="mb-1.5 flex flex-wrap items-center gap-2">
        <SwissIndexBadge index={code} tone={accent} />
        <span className="text-sm font-bold tracking-[-0.02em] text-[var(--sws-ink)]">{title}</span>
      </div>
      <div className="text-sm leading-relaxed text-[var(--sws-ink-secondary)]">{children}</div>
    </div>
  );
}

type DemoLocale = "zh" | "en";

export function SwissPrimitivesDemo({ locale = "zh" }: { locale?: DemoLocale } = {}) {
  const isZh = locale === "zh";

  // 1. Live 12-Column Grid Overlay Inspector
  const [gridOn, setGridOn] = React.useState(true);
  const [gridCols, setGridCols] = React.useState<4 | 8 | 12>(12);
  const [splitRatio, setSplitRatio] = React.useState<"5:7" | "3:9" | "4:8">("5:7");

  // 2. Typographic Tracking Inspector
  const [trackingMode, setTrackingMode] = React.useState<"poster" | "editorial">("poster");

  // 3. Bauhaus Geometry Anchor selection
  const [activeAnchor, setActiveAnchor] = React.useState<SwissAnchorKind>("quarter-arc");

  // 4. Controls & Iconography state
  const [hairlinesOn, setHairlinesOn] = React.useState(true);
  const [tabularOn, setTabularOn] = React.useState(true);
  const [capMode, setCapMode] = React.useState<"square" | "round">("square");

  // 5. Zero-Bounce Motion Lab
  const [slowMo, setSlowMo] = React.useState(false);
  const [raceOn, setRaceOn] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);

  const scaleFactor = slowMo ? 3 : 1;

  const ANCHORS: { kind: SwissAnchorKind; code: string; zh: string; en: string }[] = [
    { kind: "quarter-arc", code: "G-01", zh: "四分之一弧", en: "Quarter Arc" },
    { kind: "split-circle", code: "G-02", zh: "分割圆盘", en: "Split Circle" },
    { kind: "diagonal-truss", code: "G-03", zh: "对角桁架", en: "Diagonal Truss" },
    { kind: "grid-matrix", code: "G-04", zh: "三阶网格", en: "3x3 Matrix" },
    { kind: "signal-target", code: "G-05", zh: "信号靶标", en: "Signal Target" },
    { kind: "offset-bars", code: "G-06", zh: "错位柱列", en: "Offset Bars" },
  ];

  const SWATCHES = [
    {
      token: "--sws-bg",
      label: isZh ? "档案纸 / 展厅炭" : "Paper / Charcoal",
      hex: "#F5F4EF / #0E0E0E",
      share: "78%",
    },
    {
      token: "--sws-ink",
      label: isZh ? "纯黑墨 / 骨白" : "Pure Ink / Bone",
      hex: "#0D0D0D / #F2F0EA",
      share: "14%",
    },
    {
      token: "--sws-red",
      label: isZh ? "国际信号红" : "Signal Red",
      hex: "#E10600 / #FF2A22",
      share: "4%",
    },
    {
      token: "--sws-cobalt",
      label: isZh ? "包豪斯钴蓝" : "Bauhaus Cobalt",
      hex: "#0047AB / #4F8FF7",
      share: "2%",
    },
    {
      token: "--sws-ochre",
      label: isZh ? "包豪斯赭黄" : "Bauhaus Ochre",
      hex: "#EAB308 / #FACC15",
      share: "2%",
    },
  ];

  const MOTION_TRACKS = [
    {
      id: "instant",
      code: "01",
      label: isZh ? "瞬时反相 (0ms)" : "Instant Polarity (0ms)",
      spec: "0ms step-end · 0% overshoot",
      durationMs: 0,
      easing: "linear",
      accent: "var(--sws-ink)",
    },
    {
      id: "snap",
      code: "02",
      label: isZh ? "标尺线性切入 (90ms)" : "Linear Rule Snap (90ms)",
      spec: "90ms linear · --sws-dur-snap",
      durationMs: 90 * scaleFactor,
      easing: "linear",
      accent: "var(--sws-red)",
    },
    {
      id: "slide",
      code: "03",
      label: isZh ? "丁字尺滑移 (140ms)" : "T-Square Slide (140ms)",
      spec: "140ms cubic-bezier(0.2, 0, 0, 1)",
      durationMs: 140 * scaleFactor,
      easing: "cubic-bezier(0.2, 0, 0, 1)",
      accent: "var(--sws-cobalt)",
    },
    {
      id: "reveal",
      code: "04",
      label: isZh ? "栏线展开 (200ms)" : "Hairline Reveal (200ms)",
      spec: "200ms cubic-bezier(0.2, 0, 0, 1)",
      durationMs: 200 * scaleFactor,
      easing: "cubic-bezier(0.2, 0, 0, 1)",
      accent: "var(--sws-ochre)",
    },
  ];

  const leftSpan =
    splitRatio === "5:7"
      ? "md:col-span-5"
      : splitRatio === "3:9"
        ? "md:col-span-3"
        : "md:col-span-4";
  const rightSpan =
    splitRatio === "5:7"
      ? "md:col-span-7"
      : splitRatio === "3:9"
        ? "md:col-span-9"
        : "md:col-span-8";

  return (
    <div className="sws-root relative min-h-full w-full overflow-x-hidden">
      <SwissGridOverlay visible={gridOn} columns={gridCols} />

      <div className="relative z-10 mx-auto max-w-[1280px] px-4 py-8 sm:px-6 sm:py-10">
        {/* Header Bar */}
        <header
          style={{ borderColor: "var(--sws-rule)" }}
          className="mb-8 border-t-2 border-b-2 py-5"
        >
          <div className="grid grid-cols-1 gap-4 md:grid-cols-12 md:items-end">
            <div className="min-w-0 md:col-span-8">
              <div className="mb-2 flex flex-wrap items-center gap-2">
                <SwissIndexBadge index="TN-THEME-003" tone="red" />
                <SwissIndexBadge index="RADIUS: 0PX" tone="outline" />
                <SwissIndexBadge index="SHADOW: NONE" tone="outline" />
              </div>
              <h1 className="sws-display text-[clamp(2rem,6vw,4.25rem)] font-black tracking-[-0.04em] text-[var(--sws-ink)]">
                {isZh ? "瑞士国际主义 · 原语实验室" : "SWISS INTERNATIONAL — PRIMITIVES"}
              </h1>
            </div>
            <div className="min-w-0 md:col-span-4 md:text-right">
              <p className="sws-mono text-[11px] uppercase tracking-[0.06em] text-[var(--sws-ink-muted)]">
                {isZh
                  ? "数学 12 栏网格 · 齐左无衬线 · 零圆角零阴影"
                  : "12-COL OBJECTIVE GRID · FLUSH-LEFT · 0PX RADIUS"}
              </p>
              <div className="mt-3 flex flex-wrap items-center gap-2 md:justify-end">
                <SwissButton
                  size="sm"
                  variant={gridOn ? "signal" : "outline"}
                  onClick={() => setGridOn((v) => !v)}
                >
                  <SwissIcon icon={Grid} size="xs" />
                  <span>
                    {gridOn
                      ? isZh
                        ? `隐藏 ${gridCols} 栏网格`
                        : `HIDE ${gridCols}-COL GRID`
                      : isZh
                        ? `显示 ${gridCols} 栏网格`
                        : `SHOW ${gridCols}-COL GRID`}
                  </span>
                </SwissButton>
              </div>
            </div>
          </div>
        </header>

        {/* SECTION 01: Live 12-Column Grid Overlay Inspector */}
        <section style={{ borderColor: "var(--sws-rule)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="01" tone="ink" />
              <h2 className="text-lg font-extrabold uppercase tracking-[-0.02em]">
                {isZh ? "实时 12 栏网格叠加检查器" : "Live 12-Column Grid Overlay Inspector"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SwissSegmentedTabs
                value={String(gridCols)}
                onChange={(v) => setGridCols(Number(v) as 4 | 8 | 12)}
                options={[
                  { value: "4", label: isZh ? "4 栏" : "4 COL" },
                  { value: "8", label: isZh ? "8 栏" : "8 COL" },
                  { value: "12", label: isZh ? "12 栏" : "12 COL" },
                ]}
              />
              <SwissSegmentedTabs
                value={splitRatio}
                onChange={(v) => setSplitRatio(v as "5:7" | "3:9" | "4:8")}
                options={[
                  { value: "5:7", label: "5 : 7" },
                  { value: "3:9", label: "3 : 9" },
                  { value: "4:8", label: "4 : 8" },
                ]}
              />
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--sws-rule)",
              backgroundColor: "var(--sws-bg-elevated)",
            }}
            className="grid grid-cols-1 border-2 md:grid-cols-12"
          >
            <div
              style={{ borderColor: "var(--sws-rule)" }}
              className={`min-w-0 border-b p-5 md:border-r md:border-b-0 ${leftSpan}`}
            >
              <div className="sws-mono mb-3 flex items-center justify-between text-[11px] font-semibold uppercase text-[var(--sws-ink-muted)]">
                <span>{isZh ? "非对称左栏" : "ASYMMETRIC LEFT"}</span>
                <span style={{ color: "var(--sws-red)" }}>RATIO {splitRatio}</span>
              </div>
              <div className="sws-display text-3xl font-black text-[var(--sws-ink)]">
                {splitRatio.split(":")[0]} / 12
              </div>
              <p className="mt-3 text-sm leading-relaxed text-[var(--sws-ink-secondary)]">
                {isZh
                  ? "瑞士国际主义拒绝平庸的 6:6 居中对称。通过 5:7、3:9 与 4:8 非对称柱列制造张力，让留白成为可计算的建筑材料。"
                  : "Swiss International rejects timid 6:6 symmetry. Asymmetrical 5:7, 3:9, and 4:8 column tensions make whitespace a measurable structural material."}
              </p>
            </div>
            <div className={`min-w-0 p-5 ${rightSpan}`}>
              <div className="sws-mono mb-3 flex items-center justify-between text-[11px] font-semibold uppercase text-[var(--sws-ink-muted)]">
                <span>{isZh ? "主内容柱列" : "PRIMARY FIELD"}</span>
                <span>{splitRatio.split(":")[1]} / 12 COLS</span>
              </div>
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <SwissCallout
                  code="SPEC 01"
                  title={isZh ? "裸露分割线" : "Exposed Hairlines"}
                  accent="red"
                >
                  {isZh
                    ? "用 1px 辅线与 2px 主框线直接切分版面，禁止使用模糊阴影制造伪层次。"
                    : "Divide layouts with 1px subtle and 2px structural hairlines — never drop shadows."}
                </SwissCallout>
                <SwissCallout
                  code="SPEC 02"
                  title={isZh ? "绝对齐左" : "Flush-Left Axis"}
                  accent="cobalt"
                >
                  {isZh
                    ? "所有标题、正文与元数据沿同一垂直栅格线对齐，保持客观阅读节律。"
                    : "Anchor headlines, copy, and tabular metadata hard onto vertical column axes."}
                </SwissCallout>
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 02: Typographic Modular Scale */}
        <section style={{ borderColor: "var(--sws-rule)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="02" tone="ink" />
              <h2 className="text-lg font-extrabold uppercase tracking-[-0.02em]">
                {isZh ? "无衬线排版音阶与追踪控制" : "Typographic Modular Scale & Tracking"}
              </h2>
            </div>
            <SwissSegmentedTabs
              value={trackingMode}
              onChange={(v) => setTrackingMode(v as "poster" | "editorial")}
              options={[
                {
                  value: "poster",
                  index: "A",
                  label: isZh ? "海报紧字距 (-0.04em)" : "POSTER (-0.04em)",
                },
                {
                  value: "editorial",
                  index: "B",
                  label: isZh ? "阅读正字距 (0em)" : "EDITORIAL (0em)",
                },
              ]}
            />
          </div>

          <div style={{ borderColor: "var(--sws-rule)" }} className="divide-y border">
            {[
              {
                level: "T-01 DISPLAY",
                spec: trackingMode === "poster" ? "64px / 900 / -0.04em" : "64px / 900 / 0em",
                sample: isZh ? "客观秩序 1958" : "OBJECTIVE ORDER",
                className: "text-[clamp(2rem,6vw,4rem)] font-black leading-[0.95]",
                tracking: trackingMode === "poster" ? "-0.04em" : "0em",
              },
              {
                level: "T-02 HEADING",
                spec: "28px / 800 / -0.025em",
                sample: isZh ? "栅格系统是排版的建筑骨架" : "Grid Systems in Graphic Design",
                className: "text-2xl sm:text-3xl font-extrabold leading-[1.12]",
                tracking: trackingMode === "poster" ? "-0.025em" : "0em",
              },
              {
                level: "T-03 BODY",
                spec: "15px / 400 / 1.65 · FLUSH-LEFT",
                sample: isZh
                  ? "清晰、克制、客观：剔除一切装饰性渐变与圆角，使信息比例与字重对比成为界面的全部视觉语言。"
                  : "Clarity, restraint, objectivity: strip away decorative gradients and soft radii so proportion and typographic contrast carry the entire interface.",
                className:
                  "max-w-[62ch] text-[15px] leading-[1.68] text-[var(--sws-ink-secondary)]",
                tracking: "0em",
              },
              {
                level: "T-04 INDEX MONO",
                spec: "12px / 600 / TABULAR-NUMS",
                sample: "DIN A1 · 594 × 841 MM · 47°22'N 8°32'E · 01 / 02 / 03 / 04",
                className:
                  "sws-mono text-xs font-semibold uppercase tracking-[0.06em] text-[var(--sws-ink-muted)]",
                tracking: "0.06em",
              },
            ].map((row) => (
              <div
                key={row.level}
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="grid grid-cols-1 gap-2 p-4 md:grid-cols-12 md:items-baseline"
              >
                <div className="min-w-0 md:col-span-3">
                  <div className="sws-mono text-[11px] font-bold uppercase text-[var(--sws-red)]">
                    {row.level}
                  </div>
                  <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">{row.spec}</div>
                </div>
                <div
                  style={{ letterSpacing: row.tracking }}
                  className={`min-w-0 break-words md:col-span-9 ${row.className}`}
                >
                  {row.sample}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* SECTION 03: Bauhaus Geometry & Color Restraint Matrix */}
        <section style={{ borderColor: "var(--sws-rule)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex items-center gap-2.5">
            <SwissIndexBadge index="03" tone="ink" />
            <h2 className="text-lg font-extrabold uppercase tracking-[-0.02em]">
              {isZh
                ? "包豪斯几何锚点与 90/8/2 色板纪律"
                : "Bauhaus Geometric Anchors & Color Restraint"}
            </h2>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            {/* Color Swatch Strip */}
            <div className="min-w-0 lg:col-span-5">
              <div style={{ borderColor: "var(--sws-rule)" }} className="divide-y border">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{ borderColor: "var(--sws-rule-subtle)" }}
                    className="flex items-center justify-between gap-3 p-3"
                  >
                    <div className="flex min-w-0 items-center gap-3">
                      <span
                        style={{
                          backgroundColor: `var(${sw.token})`,
                          borderColor: "var(--sws-rule)",
                        }}
                        className="h-8 w-8 shrink-0 border"
                      />
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-[var(--sws-ink)]">{sw.label}</div>
                        <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                          {sw.hex}
                        </div>
                      </div>
                    </div>
                    <span className="sws-mono text-xs font-bold text-[var(--sws-ink)]">
                      {sw.share}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Interactive Bauhaus Plates */}
            <div className="min-w-0 lg:col-span-7">
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {ANCHORS.map((item) => {
                  const selected = activeAnchor === item.kind;
                  return (
                    <button
                      key={item.kind}
                      type="button"
                      onClick={() => setActiveAnchor(item.kind)}
                      style={{
                        borderColor: selected ? "var(--sws-red)" : "var(--sws-rule)",
                        backgroundColor: selected
                          ? "var(--sws-bg-surface)"
                          : "var(--sws-bg-elevated)",
                        borderWidth: selected ? "2px" : "1px",
                      }}
                      className="sws-snap flex cursor-pointer flex-col items-start gap-3 p-3 text-left"
                    >
                      <SwissGeometricAnchor kind={item.kind} className="h-20 w-20" />
                      <div className="w-full">
                        <div className="sws-mono text-[10px] font-bold text-[var(--sws-red)]">
                          {item.code}
                        </div>
                        <div className="text-xs font-bold text-[var(--sws-ink)]">
                          {isZh ? item.zh : item.en}
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 04: Controls & 1.5px Square-Cap Iconography */}
        <section style={{ borderColor: "var(--sws-rule)" }} className="mb-10 border-b pb-10">
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="04" tone="ink" />
              <h2 className="text-lg font-extrabold uppercase tracking-[-0.02em]">
                {isZh
                  ? "零圆角控件与 1.5px 方头制图图标"
                  : "0px Controls & 1.5px Square-Cap Iconography"}
              </h2>
            </div>
            <SwissSegmentedTabs
              value={capMode}
              onChange={(v) => setCapMode(v as "square" | "round")}
              options={[
                { value: "square", label: isZh ? "方头斜接 (Swiss)" : "SQUARE CAP (SWISS)" },
                { value: "round", label: isZh ? "默认圆头 (对比)" : "ROUND CAP (DEFAULT)" },
              ]}
            />
          </div>

          <div className="grid grid-cols-1 gap-6 md:grid-cols-12">
            {/* Button & Switch Matrix */}
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-elevated)",
              }}
              className="min-w-0 space-y-5 border p-5 md:col-span-6"
            >
              <div className="sws-mono text-[11px] font-bold uppercase text-[var(--sws-ink-muted)]">
                {isZh ? "命令按钮与机械开关" : "COMMAND ACTIONS & [0/1] SWITCHES"}
              </div>
              <div className="flex flex-wrap gap-2.5">
                <SwissButton variant="signal">
                  <span>{isZh ? "信号主操作" : "SIGNAL ACTION"}</span>
                  <SwissIcon icon={ArrowRight} size="xs" />
                </SwissButton>
                <SwissButton variant="ink">
                  <span>{isZh ? "纯黑反相" : "INK PRIMARY"}</span>
                </SwissButton>
                <SwissButton variant="outline">
                  <span>{isZh ? "1.5px 线框" : "1.5PX OUTLINE"}</span>
                </SwissButton>
                <SwissButton variant="ghost">
                  <span>{isZh ? "底线索引" : "RULE LINK"}</span>
                  <SwissIcon icon={ArrowUpRight} size="xs" />
                </SwissButton>
              </div>

              <div
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="space-y-3 border-t pt-4"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold">
                      {isZh ? "暴露 1px 建筑辅助线" : "Exposed 1px Grid Hairlines"}
                    </div>
                    <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                      STATE: [{hairlinesOn ? "1 / ACTIVE" : "0 / OFF"}]
                    </div>
                  </div>
                  <SwissRuleSwitch
                    checked={hairlinesOn}
                    onChange={setHairlinesOn}
                    ariaLabel={isZh ? "切换辅助线" : "Toggle hairlines"}
                  />
                </div>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-bold">
                      {isZh ? "等宽对齐数字 (tabular-nums)" : "Tabular Monospace Numerals"}
                    </div>
                    <div className="sws-mono text-[11px] text-[var(--sws-ink-muted)]">
                      STATE: [{tabularOn ? "1 / ACTIVE" : "0 / OFF"}]
                    </div>
                  </div>
                  <SwissRuleSwitch
                    checked={tabularOn}
                    onChange={setTabularOn}
                    ariaLabel={isZh ? "切换等宽数字" : "Toggle tabular numerals"}
                  />
                </div>
              </div>
            </div>

            {/* 1.5px Square-Cap Icon Matrix */}
            <div
              style={{
                borderColor: "var(--sws-rule)",
                backgroundColor: "var(--sws-bg-elevated)",
              }}
              className="min-w-0 border p-5 md:col-span-6"
            >
              <div className="sws-mono mb-4 flex items-center justify-between text-[11px] font-bold uppercase text-[var(--sws-ink-muted)]">
                <span>{isZh ? "1.5px 制图线宽矩阵" : "1.5PX DRAFTING ICON MATRIX"}</span>
                <span style={{ color: "var(--sws-red)" }}>CAP: {capMode.toUpperCase()}</span>
              </div>
              <div className="grid grid-cols-4 gap-2 sm:grid-cols-6">
                {[
                  { icon: Grid, name: "GRID" },
                  { icon: Ruler, name: "RULE" },
                  { icon: Compass, name: "AXIS" },
                  { icon: Type, name: "TYPE" },
                  { icon: Layers, name: "PLATE" },
                  { icon: LayoutGrid, name: "MOD" },
                  { icon: Square, name: "RECT" },
                  { icon: MoveHorizontal, name: "SPAN" },
                  { icon: SlidersHorizontal, name: "SPEC" },
                  { icon: Plus, name: "ADD" },
                  { icon: Minus, name: "SUB" },
                  { icon: ArrowUpRight, name: "REF" },
                ].map((item) => (
                  <div
                    key={item.name}
                    style={{ borderColor: "var(--sws-rule-subtle)" }}
                    className="flex flex-col items-center justify-center gap-1.5 border py-3"
                  >
                    <SwissIcon icon={item.icon} size="lg" squareCap={capMode === "square"} />
                    <span className="sws-mono text-[10px] text-[var(--sws-ink-muted)]">
                      {item.name}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SECTION 05: Strict Linear Architectural Motion Lab */}
        <section>
          <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <SwissIndexBadge index="05" tone="red" />
              <h2 className="text-lg font-extrabold uppercase tracking-[-0.02em]">
                {isZh ? "零回弹建筑动效赛道" : "Zero-Bounce Architectural Motion Lab"}
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-2">
              <SwissButton
                size="sm"
                variant={slowMo ? "signal" : "outline"}
                onClick={() => setSlowMo((v) => !v)}
              >
                <span>{slowMo ? "3× SLOW-MO" : "1× REALTIME"}</span>
              </SwissButton>
              <SwissButton
                size="sm"
                variant="ink"
                onClick={() => {
                  setRaceOn((v) => !v);
                  setRaceRun((r) => r + 1);
                }}
              >
                <SwissIcon icon={raceOn ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "触发线性位移" : "FIRE LINEAR TRACK"}</span>
              </SwissButton>
            </div>
          </div>

          <div
            style={{
              borderColor: "var(--sws-rule)",
              backgroundColor: "var(--sws-bg-elevated)",
            }}
            className="mb-5 divide-y border-2"
          >
            {MOTION_TRACKS.map((track) => (
              <div
                key={`${track.id}-${raceRun}`}
                style={{ borderColor: "var(--sws-rule-subtle)" }}
                className="grid grid-cols-1 gap-3 p-4 md:grid-cols-12 md:items-center"
              >
                <div className="min-w-0 md:col-span-4">
                  <div className="flex items-center gap-2">
                    <span className="sws-mono text-[11px] font-bold text-[var(--sws-red)]">
                      {track.code}
                    </span>
                    <span className="text-xs font-bold text-[var(--sws-ink)]">{track.label}</span>
                  </div>
                  <div className="sws-mono mt-0.5 text-[11px] text-[var(--sws-ink-muted)]">
                    {track.spec}
                  </div>
                </div>
                <div className="min-w-0 md:col-span-8">
                  <div
                    style={{
                      borderColor: "var(--sws-rule)",
                      backgroundColor: "var(--sws-bg-surface)",
                    }}
                    className="relative h-8 w-full overflow-hidden border"
                  >
                    <div
                      style={{
                        backgroundColor: track.accent,
                        width: "36px",
                        transform: raceOn ? "translateX(calc(100% + 140px))" : "translateX(0px)",
                        transitionProperty: "transform",
                        transitionDuration: `${track.durationMs}ms`,
                        transitionTimingFunction: track.easing,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Do / Don't Guardrails */}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <SwissCallout
              code="DO"
              title={isZh ? "建筑标尺纪律" : "Architectural Motion Discipline"}
              accent="cobalt"
            >
              {isZh
                ? "使用 0ms 正负反相、90ms 线性变色与 140ms 零过冲位移；所有元素沿水平/垂直栅格轴移动，遵循 prefers-reduced-motion。"
                : "Use 0ms polarity flips, 90ms linear washes, and 140ms dead-flat axial slides honoring prefers-reduced-motion."}
            </SwissCallout>
            <SwissCallout
              code="DON'T"
              title={isZh ? "严禁弹性与装饰动效" : "Banned Motion Slop"}
              accent="red"
            >
              {isZh
                ? "禁止弹簧过冲（overshoot）、悬停上浮阴影、模糊淡入与圆角形变。瑞士网格中任何非理性的弹性都破坏客观精度。"
                : "Never add spring overshoot, hover shadow-lift, blur-fades, or pill morphs. Elastic bounce breaks Swiss mathematical objectivity."}
            </SwissCallout>
          </div>
        </section>
      </div>
    </div>
  );
}

export default SwissPrimitivesDemo;
