import * as React from "react";
import {
  AlertCircle,
  AlertTriangle,
  Check,
  Cpu,
  Info,
  Play,
  RotateCcw,
  ShieldAlert,
  Wrench,
} from "lucide-react";

/**
 * Clean-room TurbineOS SCADA rotary-blade emblem.
 * Zero Siemens trademarks or corporate wordmarks.
 */
export function TurbineMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="32"
        height="32"
        rx="4"
        fill="var(--smx-bg-elevated)"
        stroke="var(--smx-teal)"
        strokeWidth="1.5"
      />
      <circle cx="16" cy="16" r="3" fill="var(--smx-mint)" />
      <path
        d="M16 5.5L19 12.5H13L16 5.5ZM16 26.5L13 19.5H19L16 26.5ZM5.5 16L12.5 13V19L5.5 16ZM26.5 16L19.5 19V13L26.5 16Z"
        fill="var(--smx-teal)"
      />
    </svg>
  );
}

export function SmxSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="smx-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.28" strokeWidth="2" />
      <path d="M14 8A6 6 0 0 0 8 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function SmxSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--smx-radius-sm)" }}
      className={`smx-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type SmxButtonVariant = "primary" | "secondary" | "outline" | "alarm";

export interface SmxButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: SmxButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function SmxButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  style,
  type = "button",
  ...props
}: SmxButtonProps) {
  const isDisabled = disabled || loading;

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--smx-teal)",
          color: "var(--smx-ink-on-teal)",
          borderColor: "var(--smx-teal)",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--smx-bg-elevated)",
            color: "var(--smx-ink)",
            borderColor: "var(--smx-border-strong)",
          }
        : variant === "alarm"
          ? {
              backgroundColor: "var(--smx-alarm)",
              color: "#ffffff",
              borderColor: "var(--smx-alarm)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--smx-teal-ink)",
              borderColor: "var(--smx-teal)",
            };

  const sizeClass = size === "sm" ? "px-2.5 py-1.5 text-xs gap-1.5" : "px-3.5 py-2 text-xs gap-2";

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        ...variantStyle,
        borderRadius: "var(--smx-radius-md)",
        fontFamily: "var(--smx-font-sans)",
        ...style,
      }}
      className={[
        "smx-relay inline-flex min-w-0 cursor-pointer items-center justify-center border font-bold tracking-[0.01em] whitespace-nowrap select-none",
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smx-border-focus)] focus-visible:ring-offset-1 focus-visible:ring-offset-[var(--smx-bg-canvas)]",
        "disabled:cursor-not-allowed disabled:opacity-50",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SmxSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface SmxTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function SmxTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: SmxTextFieldProps) {
  const errId = `${id}-err`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label
        htmlFor={id}
        className="block text-[11px] font-bold tracking-[0.05em] text-[var(--smx-ink-secondary)] uppercase"
      >
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: "var(--smx-bg-canvas)",
          borderColor: error ? "var(--smx-border-alarm)" : "var(--smx-border-strong)",
          borderRadius: "var(--smx-radius-md)",
          color: "var(--smx-ink)",
          fontFamily: "var(--smx-font-mono)",
        }}
        className={`smx-input-ring smx-relay w-full border px-3 py-2 text-xs outline-none ${
          error ? "smx-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--smx-alarm-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <AlertCircle size={13} strokeWidth={1.85} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--smx-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type SmxBadgeTone = "mint" | "alarm" | "warning" | "info" | "neutral";

export function SmxBadge({
  tone = "neutral",
  liveDot = false,
  children,
}: {
  tone?: SmxBadgeTone;
  liveDot?: boolean;
  children: React.ReactNode;
}) {
  const styles: Record<SmxBadgeTone, { bg: string; color: string; border: string; dot: string }> = {
    mint: {
      bg: "var(--smx-mint-soft)",
      color: "var(--smx-mint-ink)",
      border: "var(--smx-mint)",
      dot: "var(--smx-mint)",
    },
    alarm: {
      bg: "var(--smx-alarm-soft)",
      color: "var(--smx-alarm-ink)",
      border: "var(--smx-alarm)",
      dot: "var(--smx-alarm)",
    },
    warning: {
      bg: "var(--smx-warning-soft)",
      color: "var(--smx-warning-ink)",
      border: "var(--smx-warning)",
      dot: "var(--smx-warning)",
    },
    info: {
      bg: "var(--smx-info-soft)",
      color: "var(--smx-info-ink)",
      border: "var(--smx-info)",
      dot: "var(--smx-info)",
    },
    neutral: {
      bg: "var(--smx-bg-subtle)",
      color: "var(--smx-ink-secondary)",
      border: "var(--smx-border)",
      dot: "var(--smx-ink-muted)",
    },
  };
  const s = styles[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.color,
        borderColor: s.border,
        borderRadius: "var(--smx-radius-sm)",
      }}
      className="inline-flex items-center gap-1.5 border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      {liveDot ? (
        <span
          style={{ backgroundColor: s.dot }}
          className="smx-live-dot h-1.5 w-1.5 shrink-0 rounded-full"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function SmxPanel({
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
        backgroundColor: elevated ? "var(--smx-bg-elevated)" : "var(--smx-bg-surface)",
        borderColor: "var(--smx-border)",
        borderRadius: "var(--smx-radius-md)",
        boxShadow: elevated ? "var(--smx-shadow-elevated)" : "var(--smx-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {title ? (
        <header
          style={{
            borderColor: "var(--smx-border)",
            backgroundColor: "var(--smx-bg-header)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-2.5"
        >
          <div className="min-w-0">
            <h2 className="text-xs font-bold tracking-[0.06em] text-[var(--smx-ink)] uppercase">
              {title}
            </h2>
            {subtitle ? (
              <p className="mt-0.5 text-[11px] text-[var(--smx-ink-muted)]">{subtitle}</p>
            ) : null}
          </div>
          {action ? <div className="shrink-0">{action}</div> : null}
        </header>
      ) : null}
      <div className="min-w-0 p-4">{children}</div>
    </section>
  );
}

export function SmxSwitch({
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
        backgroundColor: checked ? "var(--smx-teal)" : "var(--smx-bg-subtle)",
        borderColor: checked ? "var(--smx-teal)" : "var(--smx-border-strong)",
        borderRadius: "var(--smx-radius-pill)",
      }}
      className="smx-relay relative inline-flex h-5 w-10 shrink-0 cursor-pointer items-center border p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smx-border-focus)]"
    >
      <span
        style={{
          backgroundColor: checked ? "var(--smx-ink-on-teal)" : "var(--smx-ink-muted)",
          transform: checked ? "translateX(19px)" : "translateX(0px)",
          borderRadius: "var(--smx-radius-pill)",
        }}
        className="smx-relay block h-3.5 w-3.5"
      />
    </button>
  );
}

export default function SiemensIxPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [plcInterlock, setPlcInterlock] = React.useState(true);
  const [opcNode, setOpcNode] = React.useState("DB104.DBD12");
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(false);

  const nodeInvalid = !/^DB\d+\.DB[A-Z]\d+$/.test(opcNode.trim());

  const runRelayTest = () => {
    setRaceOn(false);
    setRaceRun((n) => n + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smx-bg-canvas)",
        color: "var(--smx-ink)",
        fontFamily: "var(--smx-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-6">
        <div
          style={{
            backgroundColor: "var(--smx-bg-header)",
            borderColor: "var(--smx-border)",
            borderRadius: "var(--smx-radius-md)",
          }}
          className="flex flex-wrap items-center justify-between gap-3 border px-4 py-3"
        >
          <div className="flex items-center gap-3">
            <TurbineMark className="h-8 w-8" />
            <div>
              <div className="font-mono text-[11px] font-bold tracking-[0.08em] text-[var(--smx-teal-ink)] uppercase">
                {isZh ? "透平智控台 TURBINEOS · 原语实验室" : "TURBINEOS SCADA · PRIMITIVES LAB"}
              </div>
              <h1 className="text-base font-bold text-[var(--smx-ink)] sm:text-lg">
                {isZh
                  ? "工业深蓝 SCADA 原语与三级告警体系"
                  : "Industrial iX SCADA Primitives & Alarm System"}
              </h1>
            </div>
          </div>
          <SmxBadge tone="mint" liveDot>
            {isZh ? "PLC 总线同步" : "OPC-UA SYNC"}
          </SmxBadge>
        </div>

        {/* 1. Alarm Severity Strip */}
        <SmxPanel
          title={
            isZh ? "1. 工业三级告警与运行态徽章" : "1. Industrial Alarm Severity & Live Badges"
          }
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            <div
              style={{
                backgroundColor: "var(--smx-alarm-soft)",
                borderColor: "var(--smx-alarm)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-alarm-ink)]">
                <ShieldAlert size={15} />
                <span>{isZh ? "Critical 紧急停机" : "Critical Fault"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-alarm-ink)]">
                01
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-warning-soft)",
                borderColor: "var(--smx-warning)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-warning-ink)]">
                <AlertTriangle size={15} />
                <span>{isZh ? "Warning 越限预警" : "Warning Drift"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-warning-ink)]">
                03
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-info-soft)",
                borderColor: "var(--smx-info)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-info-ink)]">
                <Info size={15} />
                <span>{isZh ? "Info 维保提醒" : "Info Notice"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-info-ink)]">
                05
              </span>
            </div>
            <div
              style={{
                backgroundColor: "var(--smx-mint-soft)",
                borderColor: "var(--smx-mint)",
                borderRadius: "var(--smx-radius-sm)",
              }}
              className="flex items-center justify-between border-l-4 p-3"
            >
              <div className="flex items-center gap-2 text-xs font-bold text-[var(--smx-mint-ink)]">
                <span className="smx-live-dot h-2 w-2 rounded-full bg-[var(--smx-mint)]" />
                <span>{isZh ? "Nominal 标称运行" : "Nominal Run"}</span>
              </div>
              <span className="smx-tabular font-mono text-sm font-bold text-[var(--smx-mint-ink)]">
                18
              </span>
            </div>
          </div>
        </SmxPanel>

        {/* 2. Buttons, Loading & Validated OPC-UA Field */}
        <div className="grid gap-5 lg:grid-cols-2">
          <SmxPanel
            title={
              isZh ? "2. 2px–4px 工控按钮与加载状态" : "2. 2px–4px Controls & Loading Boundaries"
            }
            action={
              <SmxButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <Wrench size={13} />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止轮询"
                      : "Stop Poll"
                    : isZh
                      ? "模拟 PLC 写入"
                      : "Simulate Write"}
                </span>
              </SmxButton>
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <SmxButton variant="primary" loading={simLoading}>
                  <Cpu size={14} />
                  <span>
                    {simLoading
                      ? isZh
                        ? "正在写入寄存器…"
                        : "Writing Register…"
                      : isZh
                        ? "下发设定值"
                        : "Commit Setpoint"}
                  </span>
                </SmxButton>
                <SmxButton variant="secondary">
                  <span>{isZh ? "读取诊断" : "Read Diag"}</span>
                </SmxButton>
                <SmxButton variant="outline">
                  <span>{isZh ? "导出趋势" : "Export CSV"}</span>
                </SmxButton>
                <SmxButton variant="alarm">
                  <ShieldAlert size={14} />
                  <span>{isZh ? "紧急联锁停机" : "E-Stop Trip"}</span>
                </SmxButton>
                <SmxButton variant="secondary" disabled>
                  <span>{isZh ? "禁用态" : "Disabled"}</span>
                </SmxButton>
              </div>

              <div
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                {simLoading ? (
                  <>
                    <SmxSkeleton className="h-3.5 w-3/4" />
                    <SmxSkeleton className="h-3 w-1/2" />
                  </>
                ) : (
                  <div className="smx-tabular flex items-center justify-between font-mono text-xs">
                    <span className="text-[var(--smx-ink-secondary)]">TURB-01 · OPC-UA</span>
                    <span className="font-bold text-[var(--smx-mint-ink)]">
                      3,000 RPM · 184.2 MW
                    </span>
                  </div>
                )}
              </div>
            </div>
          </SmxPanel>

          <SmxPanel
            title={
              isZh ? "3. OPC-UA 寄存器校验与安全联锁" : "3. Register Validation & Interlock Switch"
            }
          >
            <div className="space-y-4">
              <SmxTextField
                id="smx-prim-opc"
                label={isZh ? "PLC 数据块寄存器地址" : "PLC Data Block Address"}
                value={opcNode}
                onChange={(e) => setOpcNode(e.target.value.toUpperCase())}
                placeholder="DB104.DBD12"
                error={
                  nodeInvalid
                    ? isZh
                      ? "地址格式无效：请输入如 DB104.DBD12 的标准寄存器编号。"
                      : "Invalid register syntax: enter format like DB104.DBD12."
                    : null
                }
                hint={
                  isZh
                    ? '修改格式以实时验证 aria-invalid 与 role="alert"'
                    : 'Edit syntax to trigger aria-invalid and role="alert" feedback'
                }
              />

              <div
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="flex items-center justify-between gap-3 border p-3"
              >
                <div className="min-w-0">
                  <div className="text-xs font-bold text-[var(--smx-ink)]">
                    {isZh ? "安全写保护联锁" : "PLC Write Interlock"}
                  </div>
                  <div className="text-[11px] text-[var(--smx-ink-muted)]">
                    {plcInterlock
                      ? isZh
                        ? "已启用 · 写入设定点需经过上下限门控"
                        : "Enabled · Bounds-checked register commits"
                      : isZh
                        ? "维护旁路 · 仅限调试工程师使用"
                        : "Maintenance bypass · Commissioning only"}
                  </div>
                </div>
                <SmxSwitch
                  checked={plcInterlock}
                  onChange={setPlcInterlock}
                  label={isZh ? "安全写保护联锁" : "PLC Write Interlock"}
                />
              </div>
            </div>
          </SmxPanel>
        </div>

        {/* 4. Relay Motion Track */}
        <SmxPanel
          title={
            isZh ? "4. 110ms / 180ms 继电器动效测试" : "4. 110ms / 180ms Relay Motion Calibration"
          }
          action={
            <div className="flex items-center gap-2">
              <SmxButton variant="primary" size="sm" onClick={runRelayTest}>
                <Play size={12} />
                <span>{isZh ? "触发继电器" : "Trigger Relay"}</span>
              </SmxButton>
              <SmxButton variant="secondary" size="sm" onClick={() => setRaceOn(false)}>
                <RotateCcw size={12} />
              </SmxButton>
            </div>
          }
        >
          <div className="grid gap-3 md:grid-cols-2">
            {[
              { name: "Fast Snap (--smx-dur-fast · 110ms)", ms: 110, fill: "var(--smx-teal)" },
              { name: "Panel Base (--smx-dur-base · 180ms)", ms: 180, fill: "var(--smx-mint)" },
            ].map((track) => (
              <div
                key={`${track.name}-${raceRun}`}
                style={{
                  backgroundColor: "var(--smx-bg-canvas)",
                  borderColor: "var(--smx-border)",
                  borderRadius: "var(--smx-radius-sm)",
                }}
                className="space-y-2 border p-3"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-semibold text-[var(--smx-ink)]">{track.name}</span>
                  <span className="text-[10px] text-[var(--smx-ink-muted)]">{track.ms}ms</span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--smx-bg-subtle)",
                    borderRadius: "var(--smx-radius-sm)",
                  }}
                  className="h-2.5 w-full overflow-hidden"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "12%",
                      backgroundColor: track.fill,
                      transitionProperty: "width",
                      transitionDuration: `${track.ms * 4}ms`,
                      transitionTimingFunction: "cubic-bezier(0.2, 0, 0, 1)",
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
          <div className="mt-3 flex items-center gap-2 text-[11px] text-[var(--smx-ink-muted)]">
            <Check size={13} className="text-[var(--smx-mint-ink)]" />
            <span>
              {isZh
                ? "所有主操作青绿按钮 (#00CCCC) 严格搭配深藏青墨色 (#000028)，达 10.1:1 AAA 对比度。"
                : "All primary #00cccc Teal controls pair strictly with #000028 Deep Navy ink (10.1:1 AAA)."}
            </span>
          </div>
        </SmxPanel>
      </div>
    </div>
  );
}
