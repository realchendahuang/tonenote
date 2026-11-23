import { Activity, AlertCircle, Check, Filter, Play, RotateCcw, Terminal, X } from "lucide-react";
import * as React from "react";

/**
 * Clean-room MetricPulse APM waveform mark (zero Elastic logos or trademarks).
 */
export function MetricPulseMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--eui-blue)" />
      <path
        d="M6 17H11L13.8 10L18.2 22L21 15H26"
        stroke="var(--eui-ink-on-blue)"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="25.5" cy="9" r="2.2" fill="var(--eui-mint)" />
    </svg>
  );
}

export type EuiIconSize = "xs" | "sm" | "md" | "lg";

const EUI_ICON_SPECS: Record<EuiIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function EuiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: EuiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = EUI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function EuiSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="eui-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.24" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function EuiSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--eui-radius-xs)" }}
      className={`eui-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type EuiButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type EuiButtonSize = "sm" | "md" | "lg";

export interface EuiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: EuiButtonVariant;
  size?: EuiButtonSize;
  loading?: boolean;
}

export function EuiButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: EuiButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-2.5 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8 px-3.5 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--eui-blue)",
          color: "var(--eui-ink-on-blue)",
          border: "1px solid transparent",
        }
      : variant === "secondary"
        ? {
            backgroundColor: "var(--eui-bg-panel)",
            color: "var(--eui-ink)",
            border: "1px solid var(--eui-border-strong)",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--eui-danger-soft)",
              color: "var(--eui-danger-ink)",
              border: "1px solid var(--eui-border-danger)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--eui-blue-ink)",
              border: "1px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--eui-radius-sm)",
        fontFamily: "var(--eui-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`eui-btn-motion eui-focus-ring inline-flex items-center justify-center font-semibold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <EuiSpinner size={13} /> : null}
      {children}
    </button>
  );
}

export function EuiPanel({
  elevated = false,
  className = "",
  style,
  children,
  ...rest
}: React.HTMLAttributes<HTMLDivElement> & { elevated?: boolean }) {
  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-panel)",
        border: "1px solid var(--eui-border)",
        borderRadius: "var(--eui-radius-md)",
        boxShadow: elevated ? "var(--eui-shadow-drawer)" : "var(--eui-shadow-panel)",
        ...style,
      }}
      className={className}
      {...rest}
    >
      {children}
    </div>
  );
}

export type EuiBadgeTone = "blue" | "mint" | "pink" | "amber" | "danger" | "neutral";

export function EuiBadge({
  tone = "neutral",
  dot = false,
  pulse = false,
  className = "",
  children,
}: {
  tone?: EuiBadgeTone;
  dot?: boolean;
  pulse?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const map: Record<EuiBadgeTone, { bg: string; fg: string; dot: string }> = {
    blue: { bg: "var(--eui-blue-soft)", fg: "var(--eui-blue-ink)", dot: "var(--eui-blue)" },
    mint: { bg: "var(--eui-mint-soft)", fg: "var(--eui-mint-ink)", dot: "var(--eui-mint)" },
    pink: { bg: "var(--eui-pink-soft)", fg: "var(--eui-pink-ink)", dot: "var(--eui-pink)" },
    amber: { bg: "var(--eui-amber-soft)", fg: "var(--eui-amber-ink)", dot: "var(--eui-amber)" },
    danger: { bg: "var(--eui-danger-soft)", fg: "var(--eui-danger-ink)", dot: "var(--eui-danger)" },
    neutral: {
      bg: "var(--eui-bg-subtle)",
      fg: "var(--eui-ink-secondary)",
      dot: "var(--eui-ink-muted)",
    },
  };
  const c = map[tone];

  return (
    <span
      style={{
        backgroundColor: c.bg,
        color: c.fg,
        borderRadius: "var(--eui-radius-xs)",
      }}
      className={`inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap ${className}`}
    >
      {dot ? (
        <span
          style={{ backgroundColor: c.dot }}
          className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "eui-pulse-live" : ""}`}
          aria-hidden="true"
        />
      ) : null}
      <span>{children}</span>
    </span>
  );
}

export function EuiKqlPill({
  field,
  value,
  tone = "blue",
  active = true,
  onToggle,
  onRemove,
}: {
  field: string;
  value: string;
  tone?: "blue" | "mint" | "pink" | "amber";
  active?: boolean;
  onToggle?: () => void;
  onRemove?: () => void;
}) {
  const toneColors = {
    blue: { bg: "var(--eui-blue-soft)", fg: "var(--eui-blue-ink)", border: "var(--eui-blue)" },
    mint: { bg: "var(--eui-mint-soft)", fg: "var(--eui-mint-ink)", border: "var(--eui-mint)" },
    pink: { bg: "var(--eui-pink-soft)", fg: "var(--eui-pink-ink)", border: "var(--eui-pink)" },
    amber: { bg: "var(--eui-amber-soft)", fg: "var(--eui-amber-ink)", border: "var(--eui-amber)" },
  }[tone];

  return (
    <span
      style={{
        backgroundColor: active ? toneColors.bg : "var(--eui-bg-subtle)",
        color: active ? toneColors.fg : "var(--eui-ink-muted)",
        border: `1px solid ${active ? toneColors.border : "var(--eui-border)"}`,
        borderRadius: "var(--eui-radius-xs)",
        fontFamily: "var(--eui-font-mono)",
      }}
      className={`inline-flex items-center gap-1 px-2 py-0.5 text-[11px] ${
        active ? "" : "line-through opacity-75"
      }`}
    >
      <button
        type="button"
        onClick={onToggle}
        className="eui-focus-ring inline-flex cursor-pointer items-center gap-1 rounded"
      >
        <span className="opacity-80">{field}:</span>
        <span className="font-semibold">{value}</span>
      </button>
      {onRemove ? (
        <button
          type="button"
          onClick={onRemove}
          aria-label={`Remove ${field}:${value}`}
          className="eui-focus-ring ml-0.5 cursor-pointer rounded p-0.5 hover:opacity-75"
        >
          <EuiIcon icon={X} size="xs" />
        </button>
      ) : null}
    </span>
  );
}

export interface EuiTextFieldProps extends Omit<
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

export function EuiTextField({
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
}: EuiTextFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-error`;
  const hintId = `${fieldId}-hint`;
  const hasError = Boolean(error);

  return (
    <div className={`min-w-0 space-y-1 ${className}`}>
      {label ? (
        <label
          htmlFor={fieldId}
          style={{ color: "var(--eui-ink)" }}
          className="block text-xs font-semibold"
        >
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: "var(--eui-bg-panel)",
          border: "1px solid var(--eui-border-strong)",
          borderRadius: "var(--eui-radius-sm)",
        }}
        className={`eui-input-shell flex items-center gap-2 px-2.5 py-1.5 ${
          hasError ? "eui-input-error" : ""
        } ${disabled ? "opacity-50" : ""}`}
      >
        {leading ? <div className="shrink-0">{leading}</div> : null}
        <input
          id={fieldId}
          disabled={disabled}
          aria-invalid={hasError || undefined}
          aria-describedby={hasError ? errId : hint ? hintId : undefined}
          style={{
            color: "var(--eui-ink)",
            fontFamily: mono ? "var(--eui-font-mono)" : "var(--eui-font-sans)",
          }}
          className="w-full min-w-0 bg-transparent text-xs outline-none placeholder:text-[var(--eui-ink-muted)] disabled:cursor-not-allowed"
          {...rest}
        />
        {trailing ? <div className="shrink-0">{trailing}</div> : null}
      </div>
      {hasError ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--eui-danger-ink)" }}
          className="flex items-start gap-1.5 text-[11px] leading-snug"
        >
          <EuiIcon icon={AlertCircle} size="xs" className="mt-0.5" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function EuiSwitch({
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
        backgroundColor: checked ? "var(--eui-blue)" : "var(--eui-border-strong)",
      }}
      className={`eui-btn-motion eui-focus-ring relative inline-flex h-5 w-9 shrink-0 items-center rounded-full p-0.5 ${
        disabled ? "cursor-not-allowed opacity-45" : "cursor-pointer"
      }`}
    >
      <span
        style={{
          backgroundColor: "#ffffff",
          transform: checked ? "translateX(16px)" : "translateX(0px)",
          transition: "transform var(--eui-dur-fast) var(--eui-ease-snap)",
        }}
        className="block h-4 w-4 rounded-full shadow-xs"
      />
    </button>
  );
}

export default function EuiPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [simLoading, setSimLoading] = React.useState(false);
  const [kqlSample, setKqlSample] = React.useState("status:500 AND");
  const [pill500, setPill500] = React.useState(true);
  const [pillSvc, setPillSvc] = React.useState(true);
  const [liveTail, setLiveTail] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const kqlInvalid = /\b(AND|OR)\s*$/i.test(kqlSample.trim()) || kqlSample.trim().length < 3;

  const triggerRace = () => {
    setRaceOn(false);
    setRaceRun((r) => r + 1);
    window.setTimeout(() => setRaceOn(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--eui-bg-canvas)",
        color: "var(--eui-ink)",
        fontFamily: "var(--eui-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-6 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-5">
        <header
          style={{ borderBottom: "1px solid var(--eui-border)" }}
          className="flex flex-col justify-between gap-3 pb-4 sm:flex-row sm:items-end"
        >
          <div className="min-w-0 space-y-1.5">
            <div className="flex items-center gap-2">
              <MetricPulseMark className="h-6 w-6" />
              <span
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="text-[11px] font-semibold uppercase tracking-[0.1em]"
              >
                METRICPULSE APM · ELASTIC EUI PRIMITIVES
              </span>
            </div>
            <h1 className="text-xl font-bold tracking-[-0.02em] sm:text-2xl">
              {isZh ? "高密度可观测原语实验室" : "High-Density Observability Primitives Lab"}
            </h1>
            <p style={{ color: "var(--eui-ink-secondary)" }} className="text-xs sm:text-sm">
              {isZh
                ? "6px 紧凑面板、Elastic 蓝/薄荷/粉三原色数据体系、KQL 语法过滤胶囊与七态表单边界。"
                : "Compact 6px panels, Elastic Blue/Mint/Pink telemetry tokens, KQL filter pills, and 7-state input boundaries."}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-1.5">
            <EuiBadge tone="blue" dot>
              6px Panels
            </EuiBadge>
            <EuiBadge tone="mint" dot pulse>
              Live Stream
            </EuiBadge>
          </div>
        </header>

        {/* Row 1: Telemetry Triad & Buttons */}
        <section className="grid gap-4 lg:grid-cols-12">
          <EuiPanel className="min-w-0 space-y-3.5 p-4 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
                {isZh ? "1. Elastic 数据三原色" : "1. Elastic Telemetry Triad"}
              </h2>
              <span
                style={{ fontFamily: "var(--eui-font-mono)", color: "var(--eui-ink-muted)" }}
                className="text-[10px]"
              >
                AA 4.5:1+
              </span>
            </div>
            <div className="grid gap-2">
              {[
                {
                  name: "Elastic Blue",
                  token: "--eui-blue",
                  color: "var(--eui-blue)",
                  role: isZh ? "主操作 / 查询执行 / 选中高亮" : "Primary actions & selection",
                },
                {
                  name: "Elastic Mint",
                  token: "--eui-mint",
                  color: "var(--eui-mint)",
                  role: isZh ? "2xx 健康吞吐 / SLO 达标" : "Healthy 2xx throughput & SLO",
                },
                {
                  name: "Elastic Pink",
                  token: "--eui-pink",
                  color: "var(--eui-pink)",
                  role: isZh ? "5xx 异常尖刺 / 错误链路" : "5xx spikes & trace faults",
                },
              ].map((sw) => (
                <div
                  key={sw.token}
                  style={{
                    backgroundColor: "var(--eui-bg-subtle)",
                    border: "1px solid var(--eui-border)",
                    borderRadius: "var(--eui-radius-sm)",
                  }}
                  className="flex items-center gap-3 p-2.5"
                >
                  <span
                    style={{ backgroundColor: sw.color, borderRadius: "var(--eui-radius-xs)" }}
                    className="h-7 w-7 shrink-0"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold">
                      <span>{sw.name}</span>
                      <span
                        style={{
                          fontFamily: "var(--eui-font-mono)",
                          color: "var(--eui-ink-muted)",
                        }}
                        className="text-[10px]"
                      >
                        {sw.token}
                      </span>
                    </div>
                    <div style={{ color: "var(--eui-ink-secondary)" }} className="text-[11px]">
                      {sw.role}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </EuiPanel>

          <EuiPanel className="min-w-0 space-y-4 p-4 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
                {isZh ? "2. 七态控制与 KQL 过滤胶囊" : "2. 7-State Controls & KQL Pills"}
              </h2>
              <EuiButton variant="secondary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <EuiIcon icon={Activity} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止刷新模拟"
                      : "Stop Refresh"
                    : isZh
                      ? "模拟查询加载"
                      : "Simulate Query"}
                </span>
              </EuiButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <EuiButton variant="primary" loading={simLoading}>
                <span>{isZh ? "执行 KQL 查询" : "Run KQL Query"}</span>
              </EuiButton>
              <EuiButton variant="secondary">
                <EuiIcon icon={Filter} size="xs" />
                <span>{isZh ? "添加过滤" : "Add Filter"}</span>
              </EuiButton>
              <EuiButton variant="ghost">
                <span>{isZh ? "清空视图" : "Clear"}</span>
              </EuiButton>
              <EuiButton variant="danger">
                <span>{isZh ? "静默告警" : "Silence Alert"}</span>
              </EuiButton>
              <EuiButton variant="primary" disabled>
                <span>{isZh ? "禁用态" : "Disabled"}</span>
              </EuiButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <EuiKqlPill
                field="status"
                value="500"
                tone="pink"
                active={pill500}
                onToggle={() => setPill500((v) => !v)}
              />
              <EuiKqlPill
                field="service"
                value="checkout"
                tone="blue"
                active={pillSvc}
                onToggle={() => setPillSvc((v) => !v)}
              />
              <EuiKqlPill field="env" value="prod-eu" tone="mint" active />
              <EuiKqlPill field="latency_ms" value=">800" tone="amber" active />
            </div>

            <div className="grid gap-4 pt-1 sm:grid-cols-2">
              <EuiTextField
                label={isZh ? "KQL 语法实时校验 (Error 边界)" : "Live KQL Syntax Validation"}
                value={kqlSample}
                onChange={(e) => setKqlSample(e.target.value)}
                mono
                leading={
                  <EuiIcon icon={Terminal} size="xs" className="text-[var(--eui-ink-muted)]" />
                }
                error={
                  kqlInvalid
                    ? isZh
                      ? "表达式不完整：AND/OR 后需提供字段条件（如 service:checkout）。"
                      : "Incomplete expression: supply a predicate after AND/OR (e.g. service:checkout)."
                    : null
                }
                hint={
                  isZh
                    ? "补全 service:checkout 即可通过语法校验"
                    : "Append service:checkout to clear error state"
                }
              />

              <div className="min-w-0 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span style={{ color: "var(--eui-ink-secondary)" }} className="font-medium">
                    {isZh ? "实时流式日志追踪" : "Live stream tail"}
                  </span>
                  <EuiSwitch
                    checked={liveTail}
                    onCheckedChange={setLiveTail}
                    label={isZh ? "实时流式日志追踪" : "Live stream tail"}
                  />
                </div>
                <div
                  style={{
                    backgroundColor: "var(--eui-bg-subtle)",
                    border: "1px solid var(--eui-border)",
                    borderRadius: "var(--eui-radius-sm)",
                  }}
                  className="space-y-2 p-3"
                >
                  {simLoading ? (
                    <>
                      <EuiSkeleton className="h-3.5 w-4/5" />
                      <EuiSkeleton className="h-3 w-3/5" />
                    </>
                  ) : (
                    <div className="eui-tabular flex items-center justify-between text-xs">
                      <span style={{ color: "var(--eui-ink-secondary)" }}>
                        {isZh ? "索引分片响应" : "Shard response"}
                      </span>
                      <span
                        style={{
                          fontFamily: "var(--eui-font-mono)",
                          color: "var(--eui-mint-ink)",
                        }}
                        className="inline-flex items-center gap-1 font-semibold"
                      >
                        <EuiIcon icon={Check} size="xs" />
                        <span>18ms · 12/12</span>
                      </span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </EuiPanel>
        </section>

        {/* Row 2: Motion Signature */}
        <EuiPanel className="space-y-3.5 p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-[0.06em]">
                {isZh ? "3. 工具级克制动效曲线" : "3. Incident-Grade Motion Curve"}
              </h2>
              <p style={{ color: "var(--eui-ink-muted)" }} className="text-[11px]">
                cubic-bezier(0.2, 0, 0, 1) · 120ms toolbar / 180ms drawer / 260ms histogram
              </p>
            </div>
            <EuiButton variant="secondary" size="sm" onClick={triggerRace}>
              <EuiIcon icon={raceRun > 0 ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </EuiButton>
          </div>
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "胶囊与工具栏 (120ms)" : "Toolbar Snap (120ms)",
                ms: 120,
                color: "var(--eui-blue)",
              },
              {
                label: isZh ? "JSON 抽屉展开 (180ms)" : "Trace Drawer (180ms)",
                ms: 180,
                color: "var(--eui-mint)",
              },
              {
                label: isZh ? "直方图高度跃迁 (260ms)" : "Histogram Sync (260ms)",
                ms: 260,
                color: "var(--eui-pink)",
              },
            ].map((t) => (
              <div
                key={`${t.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--eui-bg-subtle)",
                  border: "1px solid var(--eui-border)",
                  borderRadius: "var(--eui-radius-sm)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-semibold">{t.label}</div>
                <div
                  style={{ backgroundColor: "var(--eui-bg-panel)" }}
                  className="h-2 w-full overflow-hidden rounded-[3px] border border-[var(--eui-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: t.color,
                      transition: `width ${t.ms * 2.4}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </EuiPanel>
      </div>
    </div>
  );
}
