import * as React from "react";
import { AlertCircle, Check, Gauge, Play, RotateCcw, ShieldAlert, Sliders } from "lucide-react";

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

export type WheelDesign = "centerlock" | "twinspoke" | "magnesium";

/**
 * Clean-room geometric coupe silhouette for interactive paint, wheel & brake caliper preview.
 */
export function CoupeSilhouetteSvg({
  bodyColor = "#eeeff2",
  caliperColor = "#d5001c",
  wheelDesign = "centerlock",
  lowered = false,
  className = "w-full h-auto",
}: {
  bodyColor?: string;
  caliperColor?: string;
  wheelDesign?: WheelDesign;
  lowered?: boolean;
  className?: string;
}) {
  const rideOffset = lowered ? 3 : 0;
  const renderWheel = (cx: number, cy: number) => (
    <g key={cx}>
      <circle
        cx={cx}
        cy={cy}
        r="24"
        fill="#141519"
        stroke="var(--prs-border-strong)"
        strokeWidth="1.5"
      />
      <circle cx={cx} cy={cy} r="17" fill="#26282e" stroke="#989ba6" strokeWidth="1.5" />
      {/* Brake rotor + restrained caliper accent */}
      <circle cx={cx} cy={cy} r="11" fill="#3b3d44" />
      <path
        d={`M${cx + 5} ${cy - 8} A 10 10 0 0 1 ${cx + 9} ${cy + 5}`}
        fill="none"
        stroke={caliperColor}
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      {/* Spokes */}
      {wheelDesign === "centerlock" ? (
        <>
          {[0, 45, 90, 135].map((deg) => (
            <line
              key={deg}
              x1={cx - 15}
              y1={cy}
              x2={cx + 15}
              y2={cy}
              stroke="#d8d9de"
              strokeWidth="1.4"
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
          <circle cx={cx} cy={cy} r="3.5" fill={caliperColor} />
        </>
      ) : wheelDesign === "twinspoke" ? (
        <>
          {[0, 72, 144, 216, 288].map((deg) => (
            <g key={deg} transform={`rotate(${deg} ${cx} ${cy})`}>
              <line
                x1={cx - 2}
                y1={cy - 4}
                x2={cx - 3.5}
                y2={cy - 16}
                stroke="#e5e7eb"
                strokeWidth="1.6"
              />
              <line
                x1={cx + 2}
                y1={cy - 4}
                x2={cx + 3.5}
                y2={cy - 16}
                stroke="#e5e7eb"
                strokeWidth="1.6"
              />
            </g>
          ))}
          <circle cx={cx} cy={cy} r="3" fill="#fbfcff" />
        </>
      ) : (
        <>
          {[0, 60, 120].map((deg) => (
            <line
              key={deg}
              x1={cx - 15.5}
              y1={cy}
              x2={cx + 15.5}
              y2={cy}
              stroke="#b69f74"
              strokeWidth="2.1"
              transform={`rotate(${deg} ${cx} ${cy})`}
            />
          ))}
          <circle cx={cx} cy={cy} r="3.2" fill="#b69f74" />
        </>
      )}
    </g>
  );

  return (
    <svg
      viewBox="0 0 460 165"
      className={className}
      role="img"
      aria-label="Stuttgart Dynamics 91 technical side silhouette"
    >
      {/* Engineering ground baseline */}
      <line x1="20" y1="140" x2="440" y2="140" stroke="var(--prs-border)" strokeWidth="1.2" />
      <g
        style={{
          transform: `translateY(${rideOffset}px)`,
          transition: "transform var(--prs-dur-moderate) var(--prs-ease-out)",
        }}
      >
        {/* Sculpted fastback body shell */}
        <path
          d="M44 108 C54 88, 92 80, 138 66 C184 44, 246 41, 304 62 C346 74, 384 79, 412 96 C418 102, 418 114, 408 118 L368 118 C365 95, 326 95, 322 118 L142 118 C138 95, 99 95, 96 118 L52 118 C42 118, 40 114, 44 108 Z"
          fill={bodyColor}
          stroke="var(--prs-ink)"
          strokeWidth="1.6"
          style={{
            transition: "fill var(--prs-dur-moderate) var(--prs-ease-base)",
          }}
        />
        {/* Greenhouse glass aperture */}
        <path
          d="M150 67 C189 49, 244 47, 294 67 L286 78 L144 78 Z"
          fill="#181a20"
          fillOpacity="0.86"
        />
        {/* Active rear wing accent */}
        <path d="M366 72 L404 66 L402 72 L370 77 Z" fill="var(--prs-ink)" />
        {/* Taillight thin horizontal signature */}
        <line
          x1="395"
          y1="92"
          x2="412"
          y2="95"
          stroke="#d5001c"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
      </g>
      {renderWheel(119, 116)}
      {renderWheel(345, 116)}
    </svg>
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

export type PorscheButtonVariant = "primary" | "secondary" | "ghost" | "danger";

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
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const codeInvalid = !/^SD91-\d{4}$/.test(commissionCode.trim());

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
                  ? "德系高反差单色控件与 4px 精密几何"
                  : "Monochrome Precision & 4px Switchgear"}
              </h1>
            </div>
          </div>
          <PorscheTag tone="error">
            {isZh ? "竞速红 #D5001C 严苛限用于警示" : "RACING RED #D5001C · ALERTS ONLY"}
          </PorscheTag>
        </div>

        {/* 1. Buttons & States */}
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
                <span>{isZh ? "制动告警复位" : "Brake Alert Reset"}</span>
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
                  ? "3. 官方 250ms / 400ms / 600ms 阻尼曲线"
                  : "3. Damped 250ms / 400ms / 600ms Motion Scale"}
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
