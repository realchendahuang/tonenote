import {
  Activity,
  AlertCircle,
  Clock,
  Cpu,
  Play,
  Radio,
  RotateCcw,
  Shield,
  Sliders,
} from "lucide-react";
import * as React from "react";

export type ArwLocale = "zh" | "en";
export type ArwFrameVariant = "octa" | "kranox" | "nefrex" | "lines";
export type ArwTone = "cyan" | "amber" | "nominal" | "alert";

/**
 * Clean-room octagonal orbital reticle emblem (Helios Arwes Deck).
 */
export function ArwDeckEmblem({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" className={className} aria-hidden="true">
      <polygon
        points="7,2 17,2 22,7 22,17 17,22 7,22 2,17 2,7"
        stroke="var(--arw-border)"
        strokeWidth="1.6"
      />
      <polygon
        points="9,6.5 15,6.5 17.5,9 17.5,15 15,17.5 9,17.5 6.5,15 6.5,9"
        stroke="var(--arw-amber)"
        strokeWidth="1.4"
      />
      <rect x="10.5" y="10.5" width="3" height="3" fill="var(--arw-cyan)" />
    </svg>
  );
}

export type ArwIconSize = "xs" | "sm" | "md" | "lg";

const ARW_ICON_SPEC: Record<ArwIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 22, stroke: 1.6 },
};

export function ArwIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: ArwIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = ARW_ICON_SPEC[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

/**
 * Parametric SVG Chamfered Sci-Fi Frame (Octa, Kranox, Nefrex, Lines).
 */
export function ArwFrame({
  variant = "octa",
  tone = "cyan",
  title,
  tag,
  elevated = false,
  pulse = false,
  children,
  className = "",
}: {
  variant?: ArwFrameVariant;
  tone?: "cyan" | "amber";
  title?: string;
  tag?: string;
  elevated?: boolean;
  pulse?: boolean;
  children: React.ReactNode;
  className?: string;
}) {
  const strokeMain = tone === "amber" ? "var(--arw-amber)" : "var(--arw-border)";
  const strokeAccent = tone === "amber" ? "var(--arw-border)" : "var(--arw-amber)";
  const clipCls =
    variant === "octa" ? "arw-clip-octa" : variant === "kranox" ? "arw-clip-kranox" : "";

  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--arw-bg-elevated)" : "var(--arw-bg-surface)",
      }}
      className={`arw-frame-energize relative min-w-0 ${clipCls} ${className}`}
    >
      {/* Parametric Vector Border Overlay */}
      <svg
        viewBox="0 0 200 120"
        fill="none"
        preserveAspectRatio="none"
        aria-hidden="true"
        className={`pointer-events-none absolute inset-0 h-full w-full ${pulse ? "arw-border-pulse" : ""}`}
      >
        {variant === "octa" ? (
          <>
            <polygon
              points="10,1 190,1 199,10 199,110 190,119 10,119 1,110 1,10"
              stroke={strokeMain}
              strokeWidth="1.4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,24 1,10 10,1 26,1"
              stroke={strokeMain}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="174,119 190,119 199,110 199,96"
              stroke={strokeAccent}
              strokeWidth="3"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}

        {variant === "kranox" ? (
          <>
            <polygon
              points="14,1 199,1 199,106 186,119 1,119 1,14"
              stroke={strokeMain}
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,34 1,14 14,1 46,1"
              stroke={strokeMain}
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="154,119 186,119 199,106 199,86"
              stroke={strokeAccent}
              strokeWidth="3.2"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}

        {variant === "nefrex" ? (
          <>
            <polyline
              points="1,24 1,1 42,1"
              stroke={strokeMain}
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="158,1 199,1 199,24"
              stroke={strokeAccent}
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="1,96 1,119 42,119"
              stroke={strokeAccent}
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            <polyline
              points="158,119 199,119 199,96"
              stroke={strokeMain}
              strokeWidth="2.4"
              vectorEffect="non-scaling-stroke"
            />
            <rect
              x="1"
              y="1"
              width="198"
              height="118"
              stroke="var(--arw-border-subtle)"
              strokeWidth="1"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}

        {variant === "lines" ? (
          <>
            <line
              x1="0"
              y1="1"
              x2="200"
              y2="1"
              stroke={strokeMain}
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="0"
              y1="119"
              x2="200"
              y2="119"
              stroke={strokeMain}
              strokeWidth="1.6"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="1"
              y1="1"
              x2="1"
              y2="18"
              stroke={strokeAccent}
              strokeWidth="2.8"
              vectorEffect="non-scaling-stroke"
            />
            <line
              x1="199"
              y1="102"
              x2="199"
              y2="119"
              stroke={strokeAccent}
              strokeWidth="2.8"
              vectorEffect="non-scaling-stroke"
            />
          </>
        ) : null}
      </svg>

      {/* Frame Content */}
      <div className="relative z-10 min-w-0 p-4 sm:p-5">
        {title || tag ? (
          <div
            style={{ borderColor: "var(--arw-border-subtle)" }}
            className="mb-3.5 flex flex-wrap items-center justify-between gap-2 border-b pb-2"
          >
            <div className="flex min-w-0 items-center gap-2">
              <span
                style={{ backgroundColor: strokeMain }}
                className="h-2 w-2 shrink-0"
                aria-hidden="true"
              />
              <span className="arw-mono truncate text-xs font-bold tracking-[0.08em] uppercase text-[var(--arw-ink)]">
                {title}
              </span>
            </div>
            {tag ? (
              <span
                style={{
                  color: tone === "amber" ? "var(--arw-amber-text)" : "var(--arw-cyan-text)",
                }}
                className="arw-mono shrink-0 text-[10.5px] font-semibold tracking-[0.1em] uppercase"
              >
                {tag}
              </span>
            ) : null}
          </div>
        ) : null}
        {children}
      </div>
    </div>
  );
}

/**
 * Chamfered Sci-Fi Command Button (7-State Boundary Ready).
 */
export interface ArwButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "cyan" | "amber" | "ghost";
  size?: "sm" | "md";
  loading?: boolean;
}

export function ArwButton({
  variant = "cyan",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: ArwButtonProps) {
  const sizeCls = size === "sm" ? "h-8 px-3 text-[11px]" : "h-9 px-4 text-xs";
  const variantCls =
    variant === "amber"
      ? "arw-btn-amber arw-clip-btn font-bold tracking-[0.06em] uppercase"
      : variant === "ghost"
        ? "border border-[var(--arw-border-subtle)] bg-transparent text-[var(--arw-ink-secondary)] hover:border-[var(--arw-border)] hover:text-[var(--arw-ink)]"
        : "arw-btn arw-clip-btn font-bold tracking-[0.06em] uppercase";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={[
        "arw-mono inline-flex cursor-pointer select-none items-center justify-center gap-1.5 whitespace-nowrap",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]",
        "disabled:cursor-not-allowed disabled:opacity-45",
        variantCls,
        sizeCls,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? (
        <span aria-hidden="true" className="arw-border-pulse inline-block h-2 w-2 bg-current" />
      ) : null}
      {children}
    </button>
  );
}

/**
 * Telemetry Text Input with Accessible Error State.
 */
export interface ArwInputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  mono?: boolean;
}

export function ArwInput({
  id,
  label,
  error,
  hint,
  mono = false,
  className = "",
  ...props
}: ArwInputProps) {
  const autoId = React.useId();
  const inputId = id ?? autoId;
  const errorId = `${inputId}-error`;
  const hintId = `${inputId}-hint`;

  return (
    <div className="min-w-0">
      {label ? (
        <label
          htmlFor={inputId}
          className="arw-mono mb-1 block text-[11px] font-semibold tracking-[0.06em] uppercase text-[var(--arw-cyan-text)]"
        >
          {label}
        </label>
      ) : null}
      <input
        id={inputId}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errorId : hint ? hintId : undefined}
        style={{
          borderColor: error ? "var(--arw-alert)" : "var(--arw-border-subtle)",
          backgroundColor: "var(--arw-bg-sunken)",
          color: "var(--arw-ink)",
        }}
        className={[
          "h-9 w-full border px-3 text-sm placeholder:text-[var(--arw-ink-muted)]",
          "focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--arw-focus)]",
          "disabled:cursor-not-allowed disabled:opacity-45",
          mono ? "arw-mono text-xs" : "",
          className,
        ].join(" ")}
        {...props}
      />
      {error ? (
        <p
          id={errorId}
          role="alert"
          className="mt-1 inline-flex items-start gap-1.5 text-xs font-semibold text-[var(--arw-alert-text)]"
        >
          <ArwIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="mt-1 text-[11px] text-[var(--arw-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Chamfered Telemetry Badge (WCAG AA Verified across Light & Dark).
 */
export function ArwBadge({
  children,
  tone = "cyan",
  className = "",
}: {
  children: React.ReactNode;
  tone?: ArwTone;
  className?: string;
}) {
  const styles: Record<ArwTone, React.CSSProperties> = {
    cyan: {
      borderColor: "var(--arw-border)",
      backgroundColor: "var(--arw-cyan-soft)",
      color: "var(--arw-cyan-text)",
    },
    amber: {
      borderColor: "var(--arw-amber)",
      backgroundColor: "var(--arw-amber-soft)",
      color: "var(--arw-amber-text)",
    },
    nominal: {
      borderColor: "var(--arw-nominal)",
      backgroundColor: "var(--arw-nominal-soft)",
      color: "var(--arw-nominal-text)",
    },
    alert: {
      borderColor: "var(--arw-alert)",
      backgroundColor: "var(--arw-alert-soft)",
      color: "var(--arw-alert-text)",
    },
  };

  return (
    <span
      style={styles[tone]}
      className={`arw-mono arw-clip-btn inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-[10.5px] font-bold tracking-[0.06em] uppercase whitespace-nowrap ${className}`}
    >
      {children}
    </span>
  );
}

/**
 * Telemetry Vector Progress Gauge with Optional Scan Sweep.
 */
export function ArwGauge({
  value = 74,
  tone = "cyan",
  label,
  scanning = true,
  className = "",
}: {
  value?: number;
  tone?: "cyan" | "amber" | "nominal";
  label?: string;
  scanning?: boolean;
  className?: string;
}) {
  const clamped = Math.max(0, Math.min(100, value));
  const fillVar =
    tone === "amber"
      ? "var(--arw-amber)"
      : tone === "nominal"
        ? "var(--arw-nominal)"
        : "var(--arw-cyan)";
  const textVar =
    tone === "amber"
      ? "var(--arw-amber-text)"
      : tone === "nominal"
        ? "var(--arw-nominal-text)"
        : "var(--arw-cyan-text)";

  return (
    <div className={`min-w-0 ${className}`}>
      {label ? (
        <div className="mb-1 flex items-center justify-between gap-2 text-xs">
          <span className="arw-mono text-[11px] uppercase tracking-[0.05em] text-[var(--arw-ink-secondary)]">
            {label}
          </span>
          <span style={{ color: textVar }} className="arw-mono text-[11px] font-bold">
            {clamped}%
          </span>
        </div>
      ) : null}
      <div
        role="progressbar"
        aria-valuenow={clamped}
        aria-valuemin={0}
        aria-valuemax={100}
        style={{
          borderColor: "var(--arw-border-subtle)",
          backgroundColor: "var(--arw-bg-sunken)",
        }}
        className="relative h-3.5 w-full overflow-hidden border p-[2px]"
      >
        <div
          style={{
            width: `${clamped}%`,
            backgroundColor: fillVar,
            transition: "width var(--arw-dur-energize) var(--arw-ease-beam)",
          }}
          className="relative h-full overflow-hidden"
        >
          {scanning && clamped > 0 ? (
            <span
              aria-hidden="true"
              style={{
                background:
                  "linear-gradient(90deg, transparent, rgba(255,255,255,0.65), transparent)",
              }}
              className="arw-scan-sweep absolute inset-y-0 left-0 w-14"
            />
          ) : null}
        </div>
      </div>
    </div>
  );
}

/**
 * Chamfered Command Tab Switcher.
 */
export function ArwTabs<T extends string>({
  options,
  value,
  onChange,
  className = "",
}: {
  options: {
    value: T;
    label: string;
    icon?: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }[];
  value: T;
  onChange: (next: T) => void;
  className?: string;
}) {
  return (
    <div
      role="tablist"
      style={{ borderColor: "var(--arw-border-subtle)" }}
      className={`flex max-w-full flex-wrap items-center gap-1.5 border-b pb-2 ${className}`}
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
              borderColor: active ? "var(--arw-border)" : "var(--arw-border-subtle)",
              backgroundColor: active ? "var(--arw-cyan)" : "var(--arw-bg-surface)",
              color: active ? "var(--arw-on-cyan)" : "var(--arw-ink-secondary)",
            }}
            className="arw-mono arw-clip-btn inline-flex cursor-pointer items-center gap-1.5 border px-3 py-1.5 text-[11px] font-bold tracking-[0.06em] uppercase whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]"
          >
            {opt.icon ? <ArwIcon icon={opt.icon} size="xs" /> : null}
            <span>{opt.label}</span>
          </button>
        );
      })}
    </div>
  );
}

/**
 * Angular Hardware Switch Control.
 */
export function ArwToggle({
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
        borderColor: checked ? "var(--arw-border)" : "var(--arw-border-subtle)",
        backgroundColor: checked ? "var(--arw-cyan-soft)" : "var(--arw-bg-sunken)",
      }}
      className="relative inline-flex h-6 w-11 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--arw-focus)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--arw-cyan)" : "var(--arw-ink-muted)",
          transform: checked ? "translateX(20px)" : "translateX(0px)",
          transition: "transform var(--arw-dur-snap) var(--arw-ease-beam)",
        }}
        className="block h-4 w-4"
      />
    </button>
  );
}

/**
 * Full Interactive Primitives Lab for Arwes Sci-Fi Frame (TN-BRAND-126).
 */
export function ArwesSciFiFramePrimitivesDemo({ locale = "zh" }: { locale?: ArwLocale } = {}) {
  const isZh = locale === "zh";
  const [frameVariant, setFrameVariant] = React.useState<ArwFrameVariant>("octa");
  const [activeTab, setActiveTab] = React.useState<"frames" | "controls" | "motion">("frames");
  const [pulseOn, setPulseOn] = React.useState(false);
  const [vectorPct, setVectorPct] = React.useState(76);
  const [loadingDemo, setLoadingDemo] = React.useState(false);
  const [callsign, setCallsign] = React.useState("HELIOS-04");
  const [motionOpen, setMotionOpen] = React.useState(true);
  const [motionRun, setMotionRun] = React.useState(0);

  const SWATCHES = [
    {
      token: "--arw-cyan",
      label: isZh ? "电光青线框" : "Electric Cyan",
      hex: "#00667A / #26DAFD",
      note: isZh ? "主多边形边框与向量交互" : "Primary wireframe stroke",
    },
    {
      token: "--arw-amber",
      label: isZh ? "太阳琥珀警戒" : "Solar Amber",
      hex: "#A35400 / #FFB833",
      note: isZh ? "优先级覆盖与安全提示" : "Priority override channel",
    },
    {
      token: "--arw-bg",
      label: isZh ? "深渊青黑 / 轨道蓝图" : "Abyssal Void / Blueprint",
      hex: "#E9F3F6 / #021114",
      note: isZh ? "点阵遥测画布基底" : "Telemetry coordinate deck",
    },
    {
      token: "--arw-nominal",
      label: isZh ? "生物青稳态" : "Bio-Teal Nominal",
      hex: "#076E4B / #2EE6A6",
      note: isZh ? "链路就绪与稳态仪表" : "Verified link telemetry",
    },
    {
      token: "--arw-alert",
      label: isZh ? "舰体红警" : "Breach Crimson",
      hex: "#B51F3B / #FF5C77",
      note: isZh ? "密匙报错与异常告警" : "Cipher error & alerts",
    },
  ];

  return (
    <div className="arw-root min-h-full w-full overflow-x-hidden">
      <div className="mx-auto max-w-[1160px] space-y-6 px-4 py-6 sm:px-8 sm:py-8">
        <ArwFrame
          variant={frameVariant}
          pulse={pulseOn}
          title={
            isZh
              ? "赫利俄斯星舰界面 — 科幻切角原语实验室 (TN-BRAND-126)"
              : "Helios Arwes Deck — Parametric Frame Primitives Lab (TN-BRAND-126)"
          }
          tag={`FRAME // ${frameVariant.toUpperCase()}`}
        >
          <div className="space-y-6">
            {/* 01 Swatches */}
            <section className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="arw-mono text-[11px] font-bold uppercase tracking-[0.08em] text-[var(--arw-cyan-text)]">
                  {isZh ? "01 · 双极科幻色阶令牌" : "01 · DUAL-POLARITY TELEMETRY PALETTE"}
                </span>
                <div className="flex items-center gap-2 text-xs">
                  <span className="arw-mono text-[11px] text-[var(--arw-ink-muted)]">
                    {isZh ? "脉冲边线" : "BORDER PULSE"}
                  </span>
                  <ArwToggle
                    checked={pulseOn}
                    onChange={setPulseOn}
                    ariaLabel={isZh ? "切换脉冲边线" : "Toggle border pulse"}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5">
                {SWATCHES.map((sw) => (
                  <div
                    key={sw.token}
                    style={{
                      borderColor: "var(--arw-border-subtle)",
                      backgroundColor: "var(--arw-bg-elevated)",
                    }}
                    className="min-w-0 border p-3"
                  >
                    <div
                      style={{ backgroundColor: `var(${sw.token})` }}
                      className="mb-2.5 h-9 w-full border border-[var(--arw-border-subtle)]"
                    />
                    <div className="truncate text-xs font-bold text-[var(--arw-ink)]">
                      {sw.label}
                    </div>
                    <div className="arw-mono mt-0.5 text-[10px] text-[var(--arw-cyan-text)]">
                      {sw.hex}
                    </div>
                    <div className="mt-1 text-[11px] text-[var(--arw-ink-muted)]">{sw.note}</div>
                  </div>
                ))}
              </div>
            </section>

            {/* 02 Interactive Lab Tabs */}
            <section className="space-y-4">
              <ArwTabs
                value={activeTab}
                onChange={setActiveTab}
                options={[
                  {
                    value: "frames",
                    label: isZh ? "四类 SVG 切角框体" : "SVG Frame Topologies",
                    icon: Sliders,
                  },
                  {
                    value: "controls",
                    label: isZh ? "七态指令控件" : "7-State Controls",
                    icon: Shield,
                  },
                  {
                    value: "motion",
                    label: isZh ? "遥测光束动效" : "Beam Motion Scale",
                    icon: Activity,
                  },
                ]}
              />

              {activeTab === "frames" ? (
                <div className="space-y-4">
                  <div className="flex flex-wrap items-center gap-2">
                    {(["octa", "kranox", "nefrex", "lines"] as ArwFrameVariant[]).map((v) => (
                      <ArwButton
                        key={v}
                        size="sm"
                        variant={frameVariant === v ? "amber" : "cyan"}
                        onClick={() => setFrameVariant(v)}
                      >
                        <span>{v.toUpperCase()}</span>
                      </ArwButton>
                    ))}
                  </div>
                  <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <ArwFrame variant="nefrex" tone="cyan" title="NEFREX // TELEMETRY" elevated>
                      <ArwGauge
                        value={vectorPct}
                        tone="cyan"
                        label={isZh ? "子空间载体同步率" : "Subspace Carrier Lock"}
                      />
                      <div className="mt-3 flex flex-wrap gap-2">
                        <ArwButton
                          size="sm"
                          onClick={() =>
                            setVectorPct((v) => (v >= 100 ? 32 : Math.min(100, v + 16)))
                          }
                        >
                          <span>{isZh ? "增益 +16%" : "BOOST +16%"}</span>
                        </ArwButton>
                        <ArwButton
                          size="sm"
                          variant="amber"
                          loading={loadingDemo}
                          onClick={() => {
                            setLoadingDemo(true);
                            window.setTimeout(() => setLoadingDemo(false), 900);
                          }}
                        >
                          <span>{isZh ? "测试脉冲加载" : "TEST PULSE LOAD"}</span>
                        </ArwButton>
                      </div>
                    </ArwFrame>

                    <ArwFrame variant="lines" tone="amber" title="LINES // PRIORITY RAIL" elevated>
                      <div className="flex flex-wrap items-center gap-2">
                        <ArwBadge tone="cyan">VECTOR OK</ArwBadge>
                        <ArwBadge tone="amber">OVERRIDE</ArwBadge>
                        <ArwBadge tone="nominal">LINK 99.8%</ArwBadge>
                        <ArwBadge tone="alert">HULL CHECK</ArwBadge>
                      </div>
                      <p className="mt-3 text-xs leading-relaxed text-[var(--arw-ink-secondary)]">
                        {isZh
                          ? "点击上方按钮可实时切换外层主框体的 4 种参数化 SVG 切角几何（Octa / Kranox / Nefrex / Lines）。"
                          : "Toggle the buttons above to inspect all four parametric SVG chamfer topologies live on the outer deck container."}
                      </p>
                    </ArwFrame>
                  </div>
                </div>
              ) : null}

              {activeTab === "controls" ? (
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                  <ArwInput
                    label={isZh ? "舰桥呼叫代号" : "Bridge Callsign"}
                    value={callsign}
                    onChange={(e) => setCallsign(e.target.value)}
                    mono
                    hint={isZh ? "标准格式：HELIOS-XX" : "Format: HELIOS-XX"}
                  />
                  <ArwInput
                    label={isZh ? "异常密匙校验态" : "Error Boundary State"}
                    defaultValue="ERR-000"
                    mono
                    error={
                      isZh
                        ? "密匙前缀不匹配：需要 ARW- 开头的高级轨道令牌。"
                        : "Cipher mismatch: expected an ARW- prefixed orbital token."
                    }
                  />
                  <div className="flex flex-wrap items-center gap-2 md:col-span-2">
                    <ArwButton variant="cyan">
                      <ArwIcon icon={Radio} size="xs" />
                      <span>{isZh ? "激活通道" : "ENGAGE"}</span>
                    </ArwButton>
                    <ArwButton variant="amber">
                      <ArwIcon icon={Cpu} size="xs" />
                      <span>{isZh ? "琥珀覆盖" : "OVERRIDE"}</span>
                    </ArwButton>
                    <ArwButton variant="ghost">{isZh ? "辅助线框" : "SECONDARY"}</ArwButton>
                    <ArwButton disabled>{isZh ? "锁定禁用" : "LOCKED"}</ArwButton>
                  </div>
                </div>
              ) : null}

              {activeTab === "motion" ? (
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="arw-mono flex items-center gap-2 text-xs text-[var(--arw-ink-secondary)]">
                      <ArwIcon icon={Clock} size="xs" />
                      <span>cubic-bezier(0.16, 0.92, 0.28, 1)</span>
                    </div>
                    <ArwButton
                      size="sm"
                      variant="amber"
                      onClick={() => {
                        setMotionOpen((v) => !v);
                        setMotionRun((r) => r + 1);
                      }}
                    >
                      <ArwIcon icon={motionOpen ? RotateCcw : Play} size="xs" />
                      <span>{isZh ? "触发序列" : "TRIGGER SEQUENCE"}</span>
                    </ArwButton>
                  </div>
                  {[
                    { id: "snap", label: "SNAP · 120ms", ms: 120, color: "var(--arw-cyan)" },
                    {
                      id: "energize",
                      label: "ENERGIZE · 240ms",
                      ms: 240,
                      color: "var(--arw-amber)",
                    },
                    { id: "lock", label: "LOCK-IN · 360ms", ms: 360, color: "var(--arw-nominal)" },
                  ].map((t) => (
                    <div key={`${t.id}-${motionRun}`} className="min-w-0">
                      <div className="arw-mono mb-1 flex justify-between text-[11px] text-[var(--arw-ink-secondary)]">
                        <span>{t.label}</span>
                        <span>{motionOpen ? "86%" : "14%"}</span>
                      </div>
                      <div
                        style={{
                          borderColor: "var(--arw-border-subtle)",
                          backgroundColor: "var(--arw-bg-sunken)",
                        }}
                        className="h-4 border p-[2px]"
                      >
                        <div
                          style={{
                            width: motionOpen ? "86%" : "14%",
                            backgroundColor: t.color,
                            transitionProperty: "width",
                            transitionDuration: `${t.ms}ms`,
                            transitionTimingFunction: "cubic-bezier(0.16, 0.92, 0.28, 1)",
                          }}
                          className="h-full"
                        />
                      </div>
                    </div>
                  ))}
                </div>
              ) : null}
            </section>
          </div>
        </ArwFrame>
      </div>
    </div>
  );
}

export default ArwesSciFiFramePrimitivesDemo;
