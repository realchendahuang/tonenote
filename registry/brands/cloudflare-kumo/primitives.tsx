import {
  AlertCircle,
  AlertTriangle,
  CheckCircle2,
  Cpu,
  Info,
  Layers,
  Play,
  RotateCcw,
  Sliders,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room EdgeLoom Network geometric signal-relay prism SVG mark
 * (zero Cloudflare cloud or brand trademarks).
 */
export function EdgeLoomMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--kmo-primary)" />
      <path
        d="M7 16L13 10H24L18 16L24 22H13L7 16Z"
        stroke="var(--kmo-on-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="15.5" cy="16" r="2.2" fill="var(--kmo-on-primary)" />
    </svg>
  );
}

export function KmoSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`kmo-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function KmoSkeleton({ className = "" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--kmo-radius-xs)" }}
      className={`kmo-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type KmoButtonVariant = "primary" | "secondary" | "outline" | "ghost" | "danger";
export type KmoButtonSize = "sm" | "md" | "lg";

export function KmoButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled = false,
  className = "",
  type = "button",
  children,
  ...rest
}: React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: KmoButtonVariant;
  size?: KmoButtonSize;
  loading?: boolean;
}) {
  const isDisabled = disabled || loading;

  const sizeClass: Record<KmoButtonSize, string> = {
    sm: "h-7 px-2.5 text-xs gap-1.5",
    md: "h-8 px-3.5 text-xs gap-1.5 sm:text-sm",
    lg: "h-10 px-5 text-sm gap-2",
  };

  const styleMap: Record<KmoButtonVariant, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--kmo-primary)",
      color: "var(--kmo-on-primary)",
      borderColor: "var(--kmo-primary)",
    },
    secondary: {
      backgroundColor: "var(--kmo-recessed)",
      color: "var(--kmo-ink)",
      borderColor: "var(--kmo-hairline)",
    },
    outline: {
      backgroundColor: "var(--kmo-surface)",
      color: "var(--kmo-ink)",
      borderColor: "var(--kmo-line)",
    },
    ghost: {
      backgroundColor: "transparent",
      color: "var(--kmo-ink-secondary)",
      borderColor: "transparent",
    },
    danger: {
      backgroundColor: "var(--kmo-danger)",
      color: "var(--kmo-on-danger)",
      borderColor: "var(--kmo-danger)",
    },
  };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--kmo-radius-sm)",
        ...styleMap[variant],
      }}
      className={`kmo-ctrl kmo-focus inline-flex shrink-0 items-center justify-center border font-medium whitespace-nowrap ${
        sizeClass[size]
      } ${isDisabled ? "cursor-not-allowed opacity-55" : "cursor-pointer hover:brightness-95 active:brightness-90"} ${className}`}
      {...rest}
    >
      {loading ? <KmoSpinner size={size === "lg" ? 15 : 13} /> : null}
      {children}
    </button>
  );
}

export type KmoTone = "brand" | "info" | "success" | "warning" | "danger" | "neutral";

export function KmoBadge({
  tone = "brand",
  dot = false,
  pulse = false,
  mono = false,
  className = "",
  children,
}: {
  tone?: KmoTone;
  dot?: boolean;
  pulse?: boolean;
  mono?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const toneMap: Record<KmoTone, { bg: string; ink: string; border: string; dotColor: string }> = {
    brand: {
      bg: "var(--kmo-primary-soft)",
      ink: "var(--kmo-primary-ink)",
      border: "var(--kmo-primary-border)",
      dotColor: "var(--kmo-signal)",
    },
    info: {
      bg: "var(--kmo-info-soft)",
      ink: "var(--kmo-info-ink)",
      border: "var(--kmo-info-border)",
      dotColor: "var(--kmo-info-ink)",
    },
    success: {
      bg: "var(--kmo-success-soft)",
      ink: "var(--kmo-success-ink)",
      border: "var(--kmo-success-border)",
      dotColor: "var(--kmo-success)",
    },
    warning: {
      bg: "var(--kmo-warning-soft)",
      ink: "var(--kmo-warning-ink)",
      border: "var(--kmo-warning-border)",
      dotColor: "var(--kmo-warning)",
    },
    danger: {
      bg: "var(--kmo-danger-soft)",
      ink: "var(--kmo-danger-ink)",
      border: "var(--kmo-danger-border)",
      dotColor: "var(--kmo-danger)",
    },
    neutral: {
      bg: "var(--kmo-recessed)",
      ink: "var(--kmo-ink-secondary)",
      border: "var(--kmo-hairline)",
      dotColor: "var(--kmo-ink-muted)",
    },
  };

  const t = toneMap[tone];

  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.ink,
        borderColor: t.border,
        borderRadius: "var(--kmo-radius-xs)",
        fontFamily: mono ? "var(--kmo-font-mono)" : undefined,
      }}
      className={`inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-xs font-medium whitespace-nowrap ${
        mono ? "kmo-tabular" : ""
      } ${className}`}
    >
      {dot ? (
        <span
          style={{
            backgroundColor: t.dotColor,
            borderRadius: "var(--kmo-radius-pill)",
          }}
          className={`h-1.5 w-1.5 shrink-0 ${pulse ? "kmo-pulse" : ""}`}
        />
      ) : null}
      {children}
    </span>
  );
}

export function KmoPanel({
  tier = "surface",
  header,
  extra,
  className = "",
  bodyClassName = "p-4 sm:p-5",
  children,
}: {
  tier?: "surface" | "elevated" | "recessed";
  header?: React.ReactNode;
  extra?: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  const bgVar =
    tier === "elevated"
      ? "var(--kmo-elevated)"
      : tier === "recessed"
        ? "var(--kmo-recessed)"
        : "var(--kmo-surface)";

  return (
    <section
      style={{
        backgroundColor: bgVar,
        borderColor: "var(--kmo-hairline)",
        borderRadius: "var(--kmo-radius-md)",
        boxShadow: tier === "elevated" ? "var(--kmo-shadow-elevated)" : "var(--kmo-shadow-low)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {header ? (
        <div
          style={{ borderColor: "var(--kmo-hairline)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3 sm:px-5"
        >
          <div className="min-w-0 text-sm font-semibold text-[var(--kmo-ink)]">{header}</div>
          {extra ? <div className="shrink-0">{extra}</div> : null}
        </div>
      ) : null}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function KmoInput({
  id,
  label,
  hint,
  error,
  value,
  onChange,
  placeholder,
  mono = false,
  disabled = false,
  prefix,
}: {
  id: string;
  label?: string;
  hint?: string;
  error?: string;
  value: string;
  onChange: (val: string) => void;
  placeholder?: string;
  mono?: boolean;
  disabled?: boolean;
  prefix?: React.ReactNode;
}) {
  return (
    <div className="min-w-0 space-y-1.5">
      {label ? (
        <label htmlFor={id} className="block text-xs font-medium text-[var(--kmo-ink)] sm:text-sm">
          {label}
        </label>
      ) : null}
      <div
        style={{
          backgroundColor: disabled ? "var(--kmo-recessed)" : "var(--kmo-surface)",
          borderColor: error ? "var(--kmo-danger)" : "var(--kmo-line)",
          borderRadius: "var(--kmo-radius-sm)",
        }}
        className={`kmo-ctrl kmo-focus flex h-9 items-center gap-2 border px-3 ${
          error ? "kmo-input-error" : ""
        } ${disabled ? "opacity-65" : ""}`}
      >
        {prefix ? <span className="shrink-0 text-[var(--kmo-ink-muted)]">{prefix}</span> : null}
        <input
          id={id}
          type="text"
          value={value}
          disabled={disabled}
          placeholder={placeholder}
          aria-invalid={Boolean(error) || undefined}
          onChange={(e) => onChange(e.target.value)}
          style={{ fontFamily: mono ? "var(--kmo-font-mono)" : undefined }}
          className="h-full w-full min-w-0 bg-transparent text-xs text-[var(--kmo-ink)] outline-none placeholder:text-[var(--kmo-ink-muted)] sm:text-sm"
        />
      </div>
      {error ? (
        <p
          role="alert"
          style={{ color: "var(--kmo-danger-ink)" }}
          className="flex items-center gap-1.5 text-xs"
        >
          <AlertCircle size={13} className="shrink-0" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p className="text-xs text-[var(--kmo-ink-muted)]">{hint}</p>
      ) : null}
    </div>
  );
}

export function KmoSwitch({
  checked,
  onChange,
  label,
  description,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  description?: string;
  disabled?: boolean;
}) {
  return (
    <div className="flex items-start justify-between gap-4">
      <div className="min-w-0">
        <div className="text-sm font-medium text-[var(--kmo-ink)]">{label}</div>
        {description ? (
          <div className="mt-0.5 text-xs text-[var(--kmo-ink-muted)]">{description}</div>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        disabled={disabled}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--kmo-primary)" : "var(--kmo-line-strong)",
          borderRadius: "var(--kmo-radius-pill)",
        }}
        className={`kmo-ctrl kmo-focus relative inline-flex h-5 w-10 shrink-0 items-center p-0.5 ${
          disabled ? "cursor-not-allowed opacity-50" : "cursor-pointer"
        }`}
      >
        <span
          style={{
            backgroundColor: checked ? "var(--kmo-on-primary)" : "var(--kmo-surface)",
            borderRadius: "var(--kmo-radius-pill)",
            transform: checked ? "translateX(20px)" : "translateX(0px)",
            transition: "transform var(--kmo-dur-fast) var(--kmo-ease-edge)",
          }}
          className="block h-4 w-4"
        />
      </button>
    </div>
  );
}

export function KmoBanner({
  tone = "info",
  title,
  description,
}: {
  tone?: "brand" | "info" | "success" | "warning" | "danger";
  title: string;
  description?: string;
}) {
  const map: Record<
    "brand" | "info" | "success" | "warning" | "danger",
    { bg: string; border: string; ink: string; Icon: typeof Info }
  > = {
    brand: {
      bg: "var(--kmo-primary-soft)",
      border: "var(--kmo-primary-border)",
      ink: "var(--kmo-primary-ink)",
      Icon: Cpu,
    },
    info: {
      bg: "var(--kmo-info-soft)",
      border: "var(--kmo-info-border)",
      ink: "var(--kmo-info-ink)",
      Icon: Info,
    },
    success: {
      bg: "var(--kmo-success-soft)",
      border: "var(--kmo-success-border)",
      ink: "var(--kmo-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--kmo-warning-soft)",
      border: "var(--kmo-warning-border)",
      ink: "var(--kmo-warning-ink)",
      Icon: AlertTriangle,
    },
    danger: {
      bg: "var(--kmo-danger-soft)",
      border: "var(--kmo-danger-border)",
      ink: "var(--kmo-danger-ink)",
      Icon: AlertCircle,
    },
  };

  const { bg, border, ink, Icon } = map[tone];

  return (
    <div
      role={tone === "danger" ? "alert" : "status"}
      style={{
        backgroundColor: bg,
        borderColor: border,
        borderRadius: "var(--kmo-radius-sm)",
      }}
      className="flex items-start gap-2.5 border px-3.5 py-2.5"
    >
      <Icon size={16} style={{ color: ink }} className="mt-0.5 shrink-0" />
      <div className="min-w-0 text-xs sm:text-sm">
        <div style={{ color: ink }} className="font-semibold">
          {title}
        </div>
        {description ? (
          <div className="mt-0.5 text-xs leading-relaxed text-[var(--kmo-ink-secondary)]">
            {description}
          </div>
        ) : null}
      </div>
    </div>
  );
}

export default function KumoPrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [activeTier, setActiveTier] = React.useState<"surface" | "elevated" | "recessed">(
    "surface"
  );
  const [routePattern, setRoutePattern] = React.useState("api.edgeloom.dev/v2/*");
  const [showError, setShowError] = React.useState(false);
  const [proxyOrange, setProxyOrange] = React.useState(true);
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--kmo-bg)",
        color: "var(--kmo-ink)",
        fontFamily: "var(--kmo-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <header
        style={{
          backgroundColor: "var(--kmo-surface)",
          borderColor: "var(--kmo-hairline)",
        }}
        className="border-b px-4 py-4 sm:px-6"
      >
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3">
          <div className="flex min-w-0 items-center gap-3">
            <EdgeLoomMark className="h-8 w-8" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-base font-bold sm:text-lg">
                  {isZh ? "Cloudflare Kumo 原语实验室" : "Cloudflare Kumo Primitives Lab"}
                </h1>
                <KmoBadge tone="brand" dot mono>
                  --kmo-* · 1px Grid
                </KmoBadge>
              </div>
              <p className="mt-0.5 text-xs text-[var(--kmo-ink-muted)]">
                {isZh
                  ? "三阶语义表面（Base / Elevated / Recessed）、信号橙 AA 双极校准与等宽遥测控件。"
                  : "Three-tier semantic surfaces, AA-calibrated signal orange, and monospace edge controls."}
              </p>
            </div>
          </div>

          <div
            style={{
              backgroundColor: "var(--kmo-recessed)",
              borderColor: "var(--kmo-hairline)",
              borderRadius: "var(--kmo-radius-sm)",
            }}
            className="inline-flex items-center gap-1 border p-1"
          >
            {(["surface", "elevated", "recessed"] as const).map((tier) => (
              <button
                key={tier}
                type="button"
                onClick={() => setActiveTier(tier)}
                style={{
                  backgroundColor: activeTier === tier ? "var(--kmo-surface)" : "transparent",
                  color: activeTier === tier ? "var(--kmo-primary-ink)" : "var(--kmo-ink-muted)",
                  borderRadius: "var(--kmo-radius-xs)",
                  fontFamily: "var(--kmo-font-mono)",
                }}
                className="kmo-ctrl kmo-focus cursor-pointer px-2.5 py-1 text-xs font-medium"
              >
                {tier}
              </button>
            ))}
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl space-y-5 px-4 py-5 sm:px-6">
        {/* 1. Semantic Button Variants & Surface Preview */}
        <KmoPanel
          tier={activeTier}
          header={
            <span className="inline-flex items-center gap-2">
              <Layers size={15} style={{ color: "var(--kmo-primary-ink)" }} />
              <span>
                {isZh
                  ? "1. 边缘控制按钮矩阵（5 变体 × 加载 / 禁用）"
                  : "1. Edge Control Buttons (5 Variants × Loading / Disabled)"}
              </span>
            </span>
          }
          extra={
            <KmoBadge tone="neutral" mono>
              tier: {activeTier}
            </KmoBadge>
          }
        >
          <div className="flex flex-wrap items-center gap-2.5">
            <KmoButton variant="primary">{isZh ? "部署 Worker" : "Deploy Worker"}</KmoButton>
            <KmoButton variant="secondary">{isZh ? "刷新缓存" : "Purge Cache"}</KmoButton>
            <KmoButton variant="outline">{isZh ? "查看 DNS 记录" : "Inspect DNS"}</KmoButton>
            <KmoButton variant="ghost">{isZh ? "复制 Ray ID" : "Copy Ray ID"}</KmoButton>
            <KmoButton variant="danger">{isZh ? "吊销 Token" : "Revoke Token"}</KmoButton>
            <KmoButton variant="primary" loading>
              {isZh ? "全球分发中" : "Propagating"}
            </KmoButton>
            <KmoButton variant="outline" disabled>
              {isZh ? "已锁定" : "Locked"}
            </KmoButton>
          </div>
        </KmoPanel>

        {/* 2. Telemetry Badges & Validated Monospace Inputs */}
        <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
          <KmoPanel
            className="lg:col-span-6"
            header={isZh ? "2. 边缘遥测徽章与状态横幅" : "2. Edge Telemetry Badges & Banners"}
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <KmoBadge tone="brand" dot pulse mono>
                  PROXIED · NRT
                </KmoBadge>
                <KmoBadge tone="success" dot mono>
                  200 OK · 1.4ms
                </KmoBadge>
                <KmoBadge tone="info" mono>
                  DNS ONLY · TLS 1.3
                </KmoBadge>
                <KmoBadge tone="warning" mono>
                  CHALLENGE · 429
                </KmoBadge>
                <KmoBadge tone="danger" mono>
                  WAF BLOCK · 403
                </KmoBadge>
                <KmoBadge tone="neutral" mono>
                  CACHE MISS
                </KmoBadge>
              </div>

              <div className="space-y-2.5 pt-1">
                <KmoBanner
                  tone="brand"
                  title={
                    isZh
                      ? "Anycast 边缘路由已生效（312 个全球节点）"
                      : "Anycast edge routing live across 312 PoPs"
                  }
                  description={
                    isZh
                      ? "信号橙在亮色采用 #C2410C，在暗色切换至 #F38020 + #140902 墨字，双极均通过 WCAG AA。"
                      : "Signal orange calibrates to #C2410C in Light and #F38020 + #140902 in Dark for WCAG AA clarity."
                  }
                />
                <KmoBanner
                  tone="success"
                  title={
                    isZh
                      ? "零信任 mTLS 双向源站证书校验通过"
                      : "Zero-Trust mTLS origin pull verified"
                  }
                />
              </div>
            </div>
          </KmoPanel>

          <KmoPanel
            className="lg:col-span-6"
            header={
              <span className="inline-flex items-center gap-2">
                <Sliders size={15} style={{ color: "var(--kmo-primary-ink)" }} />
                <span>
                  {isZh
                    ? "3. 路由模式校验、代理开关与骨架屏"
                    : "3. Route Validation, Proxy Switch & Skeleton"}
                </span>
              </span>
            }
            extra={
              <KmoButton variant="outline" size="sm" onClick={() => setShowError((v) => !v)}>
                {showError
                  ? isZh
                    ? "恢复有效态"
                    : "Clear Error"
                  : isZh
                    ? "模拟语法错误"
                    : "Simulate Error"}
              </KmoButton>
            }
          >
            <div className="space-y-4">
              <KmoInput
                id="kmo-lab-route"
                mono
                label={isZh ? "Worker 边缘路由模式 (Route Glob)" : "Worker Route Pattern"}
                hint={
                  isZh
                    ? "必须包含有效主机名与路径通配符（例如 api.edgeloom.dev/v2/*）"
                    : "Must include hostname and path glob (e.g. api.edgeloom.dev/v2/*)"
                }
                value={routePattern}
                onChange={setRoutePattern}
                error={
                  showError
                    ? isZh
                      ? "路由模式包含未转义查询参数，请移除 ? 后的字符。"
                      : "Route glob cannot contain query string segments (?...)."
                    : undefined
                }
              />

              <KmoSwitch
                checked={proxyOrange}
                onChange={setProxyOrange}
                label={isZh ? "启用边缘信号橙代理（Proxied）" : "Enable Signal-Orange Edge Proxy"}
                description={
                  isZh
                    ? "开启后自动接入全球 WAF 清洗、DDoS 缓解与 Workers 边缘拦截。"
                    : "Routes traffic through global WAF scrubbing, DDoS mitigation, and Workers."
                }
              />

              <div
                style={{ borderColor: "var(--kmo-hairline)" }}
                className="space-y-2 border-t pt-3.5"
              >
                <div className="flex items-center justify-between text-xs text-[var(--kmo-ink-muted)]">
                  <span>{isZh ? "边缘日志流骨架" : "Edge Trace Skeleton"}</span>
                  <span className="inline-flex items-center gap-1.5 text-[var(--kmo-primary-ink)]">
                    <KmoSpinner size={11} />
                    <span style={{ fontFamily: "var(--kmo-font-mono)" }}>tailing...</span>
                  </span>
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <KmoSkeleton className="col-span-3 h-3.5" />
                  <KmoSkeleton className="col-span-6 h-3.5" />
                  <KmoSkeleton className="col-span-3 h-3.5" />
                </div>
                <div className="grid grid-cols-12 gap-2">
                  <KmoSkeleton className="col-span-4 h-3.5" />
                  <KmoSkeleton className="col-span-5 h-3.5" />
                  <KmoSkeleton className="col-span-3 h-3.5" />
                </div>
              </div>
            </div>
          </KmoPanel>
        </div>

        {/* 4. 100ms Edge Motion Tracks */}
        <KmoPanel
          header={
            isZh ? "4. Kumo 100ms 边缘即时缓动轨道" : "4. Kumo 100ms Edge-Grade Motion Tracks"
          }
          extra={
            <KmoButton variant="outline" size="sm" onClick={replayMotion}>
              {motionActive ? <RotateCcw size={12} /> : <Play size={12} />}
              <span>{isZh ? "重放" : "Replay"}</span>
            </KmoButton>
          }
        >
          <div className="space-y-3">
            {[
              {
                label: isZh ? "1px 细线与代理开关反馈 · 100ms" : "Hairline & proxy switch · 100ms",
                ms: 100,
              },
              {
                label: isZh ? "请求追踪抽屉展开 · 160ms" : "Trace inspector reveal · 160ms",
                ms: 160,
              },
            ].map((track) => (
              <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                <div className="flex items-center justify-between text-xs text-[var(--kmo-ink-secondary)]">
                  <span>{track.label}</span>
                  <span
                    style={{ fontFamily: "var(--kmo-font-mono)" }}
                    className="kmo-tabular text-[var(--kmo-ink-muted)]"
                  >
                    {track.ms}ms
                  </span>
                </div>
                <div
                  style={{
                    backgroundColor: "var(--kmo-recessed)",
                    borderRadius: "var(--kmo-radius-pill)",
                  }}
                  className="h-2 w-full overflow-hidden p-0.5"
                >
                  <div
                    style={{
                      backgroundColor: "var(--kmo-signal)",
                      borderRadius: "var(--kmo-radius-pill)",
                      width: motionActive ? "100%" : "8%",
                      transition: `width ${track.ms * 2}ms var(--kmo-ease-edge)`,
                    }}
                    className="h-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </KmoPanel>
      </main>
    </div>
  );
}
