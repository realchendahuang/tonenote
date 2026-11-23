import * as React from "react";
import {
  AlertCircle,
  Check,
  Clock,
  Play,
  Radio,
  RotateCcw,
  Satellite,
  ShieldAlert,
  Terminal,
} from "lucide-react";

/**
 * Clean-room Orbital Telemetry Network (OTN) orbital-arc emblem.
 * Zero military or third-party space-force insignia.
 */
export function OtnMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="3"
        fill="var(--ast-bg-elevated)"
        stroke="var(--ast-border-strong)"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="5" stroke="var(--ast-accent)" strokeWidth="1.75" />
      <ellipse
        cx="16"
        cy="16"
        rx="12"
        ry="5.5"
        transform="rotate(-26 16 16)"
        stroke="var(--ast-ink-secondary)"
        strokeWidth="1.25"
        strokeDasharray="2.5 2"
      />
      <circle cx="25" cy="11.5" r="2.5" fill="var(--ast-status-normal)" />
    </svg>
  );
}

export type AstroStatus = "critical" | "serious" | "caution" | "normal" | "standby" | "off";

export interface AstroStatusMeta {
  id: AstroStatus;
  label: { zh: string; en: string };
  short: string;
  fillVar: string;
  softVar: string;
  inkVar: string;
  hex: string;
  meaning: { zh: string; en: string };
}

export const ASTRO_STATUS_ORDER: AstroStatus[] = [
  "critical",
  "serious",
  "caution",
  "normal",
  "standby",
  "off",
];

export const ASTRO_STATUS_META: Record<AstroStatus, AstroStatusMeta> = {
  critical: {
    id: "critical",
    label: { zh: "危急", en: "Critical" },
    short: "CRI",
    fillVar: "var(--ast-status-critical)",
    softVar: "var(--ast-status-critical-soft)",
    inkVar: "var(--ast-status-critical-ink)",
    hex: "#ff3838",
    meaning: { zh: "失锁或子系统故障，需立即处置", en: "Loss of lock or fault; immediate action" },
  },
  serious: {
    id: "serious",
    label: { zh: "严重", en: "Serious" },
    short: "SER",
    fillVar: "var(--ast-status-serious)",
    softVar: "var(--ast-status-serious-soft)",
    inkVar: "var(--ast-status-serious-ink)",
    hex: "#ffb302",
    meaning: { zh: "链路衰减超阈值，需介入切换", en: "Threshold breach; operator intervention" },
  },
  caution: {
    id: "caution",
    label: { zh: "注意", en: "Caution" },
    short: "CAU",
    fillVar: "var(--ast-status-caution)",
    softVar: "var(--ast-status-caution-soft)",
    inkVar: "var(--ast-status-caution-ink)",
    hex: "#fce83a",
    meaning: { zh: "参数偏离标称区间，持续观测", en: "Parameter drifting; monitor closely" },
  },
  normal: {
    id: "normal",
    label: { zh: "正常", en: "Normal" },
    short: "NOR",
    fillVar: "var(--ast-status-normal)",
    softVar: "var(--ast-status-normal-soft)",
    inkVar: "var(--ast-status-normal-ink)",
    hex: "#56f000",
    meaning: { zh: "遥测锁定且全链路标称运行", en: "Nominal lock across telemetry links" },
  },
  standby: {
    id: "standby",
    label: { zh: "待命", en: "Standby" },
    short: "STB",
    fillVar: "var(--ast-status-standby)",
    softVar: "var(--ast-status-standby-soft)",
    inkVar: "var(--ast-status-standby-ink)",
    hex: "#2dccff",
    meaning: { zh: "等待过境窗口或热备就绪", en: "Awaiting AOS window or hot spare" },
  },
  off: {
    id: "off",
    label: { zh: "离线", en: "Off" },
    short: "OFF",
    fillVar: "var(--ast-status-off)",
    softVar: "var(--ast-status-off-soft)",
    inkVar: "var(--ast-status-off-ink)",
    hex: "#9ea7b0",
    meaning: { zh: "非激活态或维护关机", en: "Inactive or maintenance power-down" },
  },
};

/**
 * Canonical 6-tier geometric mission status symbol.
 * Each tier owns an unmistakable silhouette for color-vision accessibility.
 */
export function AstroStatusSymbol({
  status,
  size = 16,
  className = "",
}: {
  status: AstroStatus;
  size?: number;
  className?: string;
}) {
  const fill = ASTRO_STATUS_META[status].fillVar;
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {status === "critical" ? (
        <>
          <polygon points="8,1 15,8 8,15 1,8" fill={fill} />
          <rect x="7.2" y="4.2" width="1.6" height="4.8" rx="0.4" fill="#101923" />
          <circle cx="8" cy="11.1" r="1" fill="#101923" />
        </>
      ) : null}
      {status === "serious" ? (
        <>
          <rect x="1.5" y="1.5" width="13" height="13" rx="2" fill={fill} />
          <rect x="4" y="6.9" width="8" height="2.2" rx="0.4" fill="#101923" />
        </>
      ) : null}
      {status === "caution" ? (
        <>
          <polygon points="8,1.5 15,14 1,14" fill={fill} />
          <rect x="7.25" y="5.5" width="1.5" height="4.2" rx="0.3" fill="#101923" />
          <circle cx="8" cy="11.6" r="0.9" fill="#101923" />
        </>
      ) : null}
      {status === "normal" ? (
        <>
          <circle cx="8" cy="8" r="6.5" fill={fill} />
          <path
            d="M5 8.1L7.1 10.2L11.2 5.8"
            stroke="#101923"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </>
      ) : null}
      {status === "standby" ? (
        <>
          <rect
            x="2"
            y="2"
            width="12"
            height="12"
            rx="1.5"
            stroke={fill}
            strokeWidth="2"
            fill="none"
          />
          <circle cx="8" cy="8" r="2.4" fill={fill} />
        </>
      ) : null}
      {status === "off" ? (
        <>
          <circle cx="8" cy="8" r="5.8" stroke={fill} strokeWidth="1.8" fill="none" />
          <line x1="4.8" y1="8" x2="11.2" y2="8" stroke={fill} strokeWidth="1.8" />
        </>
      ) : null}
    </svg>
  );
}

export function AstroSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="ast-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function AstroSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--ast-radius-sm)" }}
      className={`ast-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type AstroButtonVariant = "primary" | "secondary" | "outline" | "critical";
export type AstroButtonSize = "sm" | "md";

export interface AstroButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: AstroButtonVariant;
  size?: AstroButtonSize;
  loading?: boolean;
}

export function AstroButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: AstroButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--ast-accent)",
          color: "var(--ast-ink-on-accent)",
          borderColor: "var(--ast-accent)",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--ast-bg-elevated)",
            color: "var(--ast-ink)",
            borderColor: "var(--ast-border-strong)",
          }
        : variant === "critical"
          ? {
              backgroundColor: "var(--ast-status-critical)",
              color: "#ffffff",
              borderColor: "var(--ast-status-critical)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--ast-accent)",
              borderColor: "var(--ast-accent)",
            };

  const sizeClass = size === "sm" ? "px-2.5 py-1.5 text-xs gap-1.5" : "px-3.5 py-2 text-xs gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--ast-radius-md)",
        fontFamily: "var(--ast-font-sans)",
        ...style,
      }}
      className={[
        "ast-tactical-transition inline-flex min-w-0 cursor-pointer items-center justify-center border font-semibold tracking-[0.01em] whitespace-nowrap select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ast-border-focus)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--ast-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <AstroSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface AstroTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function AstroTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: AstroTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[11px] font-semibold tracking-[0.04em] text-[var(--ast-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--ast-bg-canvas)",
          borderColor: error ? "var(--ast-border-critical)" : "var(--ast-border-strong)",
          borderRadius: "var(--ast-radius-md)",
          color: "var(--ast-ink)",
          fontFamily: "var(--ast-font-mono)",
        }}
        className={`ast-input-ring ast-tactical-transition w-full border px-3 py-2 text-xs outline-none ${
          error ? "ast-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--ast-status-critical-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-medium"
        >
          <AlertCircle size={13} strokeWidth={1.85} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--ast-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function AstroBadge({
  status,
  children,
}: {
  status: AstroStatus;
  children: React.ReactNode;
}) {
  const meta = ASTRO_STATUS_META[status];
  return (
    <span
      style={{
        backgroundColor: meta.softVar,
        color: meta.inkVar,
        borderColor: meta.fillVar,
        borderRadius: "var(--ast-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      <AstroStatusSymbol status={status} size={12} />
      <span>{children}</span>
    </span>
  );
}

export function AstroPanel({
  title,
  subtitle,
  action,
  elevated = false,
  className = "",
  children,
}: {
  title?: string;
  subtitle?: string;
  action?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: elevated ? "var(--ast-bg-elevated)" : "var(--ast-bg-surface)",
        borderColor: "var(--ast-border)",
        borderRadius: "var(--ast-radius-md)",
        boxShadow: elevated ? "var(--ast-shadow-elevated)" : "var(--ast-shadow-panel)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {title ? (
        <header
          style={{
            borderColor: "var(--ast-border)",
            backgroundColor: "var(--ast-bg-header)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0">
            <h2 className="text-xs font-bold tracking-[0.06em] text-[var(--ast-ink)] uppercase">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-[11px] text-[var(--ast-ink-muted)]">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
      ) : null}
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

export function AstroSwitch({
  checked,
  onChange,
  label,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--ast-accent)" : "var(--ast-bg-subtle)",
        borderColor: checked ? "var(--ast-accent)" : "var(--ast-border-strong)",
        borderRadius: "var(--ast-radius-pill)",
      }}
      className="ast-tactical-transition relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ast-border-focus)] disabled:cursor-not-allowed disabled:opacity-50"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--ast-ink-on-accent)" : "var(--ast-ink-muted)",
          transform: checked ? "translateX(19px)" : "translateX(0px)",
          borderRadius: "var(--ast-radius-pill)",
        }}
        className="ast-tactical-transition block h-3.5 w-3.5"
      />
    </button>
  );
}

export function AstroClock({
  showDoy = true,
  compact = false,
}: {
  showDoy?: boolean;
  compact?: boolean;
}) {
  const [tick, setTick] = React.useState(0);

  React.useEffect(() => {
    const id = window.setInterval(() => {
      setTick((t) => t + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, []);

  // Deterministic baseline 14:22:09 UTC + elapsed live seconds
  const totalSec = 14 * 3600 + 22 * 60 + 9 + tick;
  const hh = String(Math.floor(totalSec / 3600) % 24).padStart(2, "0");
  const mm = String(Math.floor((totalSec % 3600) / 60)).padStart(2, "0");
  const ss = String(totalSec % 60).padStart(2, "0");

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        borderColor: "var(--ast-border)",
        borderRadius: "var(--ast-radius-sm)",
        fontFamily: "var(--ast-font-mono)",
      }}
      className="ast-tabular inline-flex items-center gap-2 border px-2.5 py-1 text-xs"
    >
      <Clock size={13} strokeWidth={1.75} className="text-[var(--ast-accent)]" />
      {showDoy && !compact ? (
        <span className="text-[var(--ast-ink-muted)]">2026 · DOY 327</span>
      ) : null}
      <span className="font-semibold text-[var(--ast-ink)]">
        {hh}:{mm}:{ss} UTC
      </span>
    </div>
  );
}

export default function AstroPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTier, setActiveTier] = React.useState<AstroStatus>("normal");
  const [simLoading, setSimLoading] = React.useState(false);
  const [uplinkArmed, setUplinkArmed] = React.useState(true);
  const [noradId, setNoradId] = React.useState("OTN-402");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const idInvalid = !/^OTN-\d{3}$/.test(noradId.trim());

  const triggerMotion = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--ast-bg-canvas)",
        color: "var(--ast-ink)",
        fontFamily: "var(--ast-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        {/* Global Status Header */}
        <div
          style={{
            backgroundColor: "var(--ast-bg-header)",
            borderColor: "var(--ast-border)",
            borderRadius: "var(--ast-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex min-w-0 items-center gap-3">
            <OtnMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="text-[11px] font-bold tracking-[0.08em] text-[var(--ast-accent)] uppercase">
                {isZh
                  ? "轨道测控网 OTN · 原语实验室"
                  : "ORBITAL TELEMETRY NETWORK · PRIMITIVES LAB"}
              </div>
              <h1 className="text-base font-bold text-[var(--ast-ink)] sm:text-lg">
                {isZh
                  ? "Astro UXDS 六级状态体系与战术控件校验"
                  : "Astro UXDS 6-Tier Mission Status & Tactical Controls"}
              </h1>
            </div>
          </div>
          <AstroClock />
        </div>

        {/* 1. Canonical 6-Tier Mission Status Matrix */}
        <AstroPanel
          title={isZh ? "1. 六级航天任务状态符号矩阵" : "1. Canonical 6-Tier Mission Status Matrix"}
          subtitle={
            isZh
              ? "每个等级同时绑定唯一几何轮廓与 AA 级文字墨色，色弱操作员无需仅凭色相判断。"
              : "Every tier binds a distinct geometric silhouette with AA-calibrated ink tokens."
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {ASTRO_STATUS_ORDER.map((tier) => {
              const meta = ASTRO_STATUS_META[tier];
              const selected = activeTier === tier;
              return (
                <button
                  key={tier}
                  type="button"
                  onClick={() => setActiveTier(tier)}
                  style={{
                    backgroundColor: selected ? "var(--ast-bg-elevated)" : "var(--ast-bg-canvas)",
                    borderColor: selected ? "var(--ast-accent)" : "var(--ast-border)",
                    borderRadius: "var(--ast-radius-md)",
                  }}
                  className="ast-tactical-transition flex min-w-0 cursor-pointer flex-col gap-2 border p-3.5 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ast-border-focus)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <AstroBadge status={tier}>{isZh ? meta.label.zh : meta.label.en}</AstroBadge>
                    <span
                      style={{ fontFamily: "var(--ast-font-mono)" }}
                      className="text-[11px] text-[var(--ast-ink-muted)]"
                    >
                      {meta.hex}
                    </span>
                  </div>
                  <p className="text-xs leading-relaxed text-[var(--ast-ink-secondary)]">
                    {isZh ? meta.meaning.zh : meta.meaning.en}
                  </p>
                </button>
              );
            })}
          </div>
        </AstroPanel>

        {/* 2. Tactical 3px Buttons, Loading & Error States */}
        <div className="grid gap-5 lg:grid-cols-2">
          <AstroPanel
            title={
              isZh ? "2. 3px 战术按钮与加载边界态" : "2. 3px Tactical Buttons & Loading States"
            }
            action={
              <AstroButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <Radio size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止模拟"
                      : "Stop Sim"
                    : isZh
                      ? "模拟上行加载"
                      : "Simulate Uplink"}
                </span>
              </AstroButton>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <AstroButton variant="primary" loading={simLoading}>
                  <Satellite size={14} />
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在锁定波束…"
                        : "Acquiring Lock…"
                      : isZh
                        ? "捕获 S 波段"
                        : "Acquire S-Band"}
                  </span>
                </AstroButton>
                <AstroButton variant="secondary">
                  <Terminal size={14} />
                  <span>{isZh ? "查看遥测帧" : "Inspect Frame"}</span>
                </AstroButton>
                <AstroButton variant="outline">
                  <span>{isZh ? "切换备站" : "Failover"}</span>
                </AstroButton>
                <AstroButton variant="critical">
                  <ShieldAlert size={14} />
                  <span>{isZh ? "中止上行" : "Abort Uplink"}</span>
                </AstroButton>
                <AstroButton variant="secondary" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </AstroButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--ast-bg-canvas)",
                  borderColor: "var(--ast-border)",
                  borderRadius: "var(--ast-radius-md)",
                }}
                className="space-y-2 border p-3"
              >
                {simLoading ? (
                  <>
                    <AstroSkeleton className="h-3.5 w-3/4" />
                    <AstroSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div
                    style={{ fontFamily: "var(--ast-font-mono)" }}
                    className="ast-tabular flex flex-wrap items-center justify-between gap-2 text-xs"
                  >
                    <span className="text-[var(--ast-ink-secondary)]">
                      {isZh ? "遥测帧同步率 99.98%" : "FRAME SYNC 99.98%"}
                    </span>
                    <span className="inline-flex items-center gap-1.5 text-[var(--ast-status-normal-ink)]">
                      <span className="ast-uplink-pulse h-2 w-2 rounded-full bg-[var(--ast-status-normal)]" />
                      2247.50 MHz LOCKED
                    </span>
                  </div>
                )}
              </div>
            </div>
          </AstroPanel>

          <AstroPanel
            title={isZh ? "3. 表单校验与开关控制" : "3. Validated Telemetry Input & Switches"}
          >
            <div className="space-y-4">
              <AstroTextField
                id="ast-prim-norad"
                label={isZh ? "目标卫星编目编号" : "Target Vehicle Identifier"}
                value={noradId}
                onChange={(e) => setNoradId(e.target.value.toUpperCase())}
                placeholder="OTN-402"
                error={
                  idInvalid
                    ? isZh
                      ? "格式错误：请输入 OTN- 加三位数字（如 OTN-402）。"
                      : "Invalid ID: enter OTN- followed by 3 digits (e.g. OTN-402)."
                    : null
                }
                hint={
                  isZh
                    ? '清空或破坏格式可实时触发 aria-invalid 与 role="alert"'
                    : 'Edit format to preview aria-invalid and role="alert" feedback'
                }
              />

              <div
                style={{
                  backgroundColor: "var(--ast-bg-canvas)",
                  borderColor: "var(--ast-border)",
                  borderRadius: "var(--ast-radius-md)",
                }}
                className="flex items-center justify-between gap-3 border p-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-semibold text-[var(--ast-ink)]">
                    {isZh ? "上行指令发射保险" : "Command Uplink Interlock"}
                  </div>
                  <div className="text-[11px] text-[var(--ast-ink-muted)]">
                    {uplinkArmed
                      ? isZh
                        ? "已解保，允许向锁定卫星下发指令"
                        : "Armed — commands authorized for locked contacts"
                      : isZh
                        ? "安全锁定，仅允许只读遥测监听"
                        : "Safe-locked — read-only telemetry monitoring"}
                  </div>
                </div>
                <AstroSwitch
                  checked={uplinkArmed}
                  onChange={setUplinkArmed}
                  label={isZh ? "上行指令发射保险" : "Command Uplink Interlock"}
                />
              </div>
            </div>
          </AstroPanel>
        </div>

        {/* 4. Motion Restraint Calibration */}
        <AstroPanel
          title={isZh ? "4. 克制战术动效曲线校验" : "4. Restrained Tactical Motion Calibration"}
          action={
            <div className="flex items-center gap-2">
              <AstroButton variant="primary" size="sm" onClick={triggerMotion}>
                <Play size={12} />
                <span>{isZh ? "运行测试" : "Run Track"}</span>
              </AstroButton>
              <AstroButton variant="secondary" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </AstroButton>
            </div>
          }
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              {
                name: isZh
                  ? "战术瞬切 (--ast-dur-snap · 120ms)"
                  : "Tactical Snap (--ast-dur-snap · 120ms)",
                ms: 120,
                curve: "cubic-bezier(0.2, 0, 0, 1)",
                color: "var(--ast-accent)",
              },
              {
                name: isZh
                  ? "状态切换 (--ast-dur-state · 180ms)"
                  : "State Shift (--ast-dur-state · 180ms)",
                ms: 180,
                curve: "cubic-bezier(0.2, 0, 0, 1)",
                color: "var(--ast-status-normal)",
              },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--ast-bg-canvas)",
                  borderColor: "var(--ast-border)",
                  borderRadius: "var(--ast-radius-md)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-semibold text-[var(--ast-ink)]">{track.name}</span>
                  <span
                    style={{ fontFamily: "var(--ast-font-mono)" }}
                    className="text-[10px] text-[var(--ast-ink-muted)]"
                  >
                    {track.ms}ms
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--ast-bg-subtle)",
                    borderRadius: "var(--ast-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.color,
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 4}ms`,
                      transitionTimingFunction: track.curve,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--ast-ink-muted)]">
            <Check size={13} className="text-[var(--ast-status-normal-ink)]" />
            <span>
              {isZh
                ? "零弹性过冲：UTC 时钟与轨道仰角数字始终保持等宽静止。"
                : "Zero spring overshoot: UTC clocks and orbital angles stay strictly stationary."}
            </span>
          </div>
        </AstroPanel>
      </div>
    </div>
  );
}
