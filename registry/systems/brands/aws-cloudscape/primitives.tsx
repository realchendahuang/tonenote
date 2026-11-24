import {
  AlertCircle,
  AlertTriangle,
  Check,
  CheckCircle2,
  ChevronRight,
  Info,
  Play,
  RotateCcw,
  Server,
  Shield,
  X,
} from "lucide-react";
import * as React from "react";

/**
 * StrataGrid Cloud isometric mesh mark.
 */
export function StrataGridMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="8" fill="var(--cld-blue)" />
      <path
        d="M16 6.5L25 11.5V20.5L16 25.5L7 20.5V11.5L16 6.5Z"
        stroke="var(--cld-ink-on-blue)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M7 11.5L16 16.5L25 11.5M16 16.5V25.5"
        stroke="var(--cld-ink-on-blue)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <circle cx="24.5" cy="7.5" r="2.6" fill="var(--cld-orange)" />
    </svg>
  );
}

export type CldIconSize = "xs" | "sm" | "md" | "lg";

const CLD_ICON_SPECS: Record<CldIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.9 },
  sm: { px: 14, stroke: 1.75 },
  md: { px: 16, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function CldIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: CldIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = CLD_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function CldSpinner({ size = 14 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 16 16"
      fill="none"
      className="cld-spinner shrink-0"
      aria-hidden="true"
    >
      <circle cx="8" cy="8" r="6" stroke="currentColor" strokeOpacity="0.25" strokeWidth="2" />
      <path d="M14 8a6 6 0 0 0-6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function CldSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      style={{ borderRadius: "var(--cld-radius-xs)" }}
      className={`cld-skeleton ${className}`}
      aria-hidden="true"
    />
  );
}

export type CldButtonVariant = "primary" | "normal" | "link" | "danger";
export type CldButtonSize = "sm" | "md" | "lg";

export interface CldButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: CldButtonVariant;
  size?: CldButtonSize;
  loading?: boolean;
}

/**
 * Cloudscape Visual Refresh pill CTA button.
 */
export function CldButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  type = "button",
  ...rest
}: CldButtonProps) {
  const isDisabled = Boolean(disabled || loading);
  const sizeClass =
    size === "sm"
      ? "h-7 px-3 text-[11px] gap-1.5"
      : size === "lg"
        ? "h-10 px-5 text-sm gap-2"
        : "h-8 px-4 text-xs gap-1.5";

  const variantStyle: React.CSSProperties =
    variant === "primary"
      ? {
          backgroundColor: "var(--cld-blue)",
          color: "var(--cld-ink-on-blue)",
          border: "1.5px solid transparent",
        }
      : variant === "normal"
        ? {
            backgroundColor: "var(--cld-surface)",
            color: "var(--cld-blue-ink)",
            border: "1.5px solid var(--cld-blue-ink)",
          }
        : variant === "danger"
          ? {
              backgroundColor: "var(--cld-red-soft)",
              color: "var(--cld-red-ink)",
              border: "1.5px solid var(--cld-border-danger)",
            }
          : {
              backgroundColor: "transparent",
              color: "var(--cld-blue-ink)",
              border: "1.5px solid transparent",
            };

  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--cld-radius-pill)",
        fontFamily: "var(--cld-font-sans)",
        ...variantStyle,
        ...style,
      }}
      className={`cld-btn-motion cld-focus-ring inline-flex items-center justify-center font-bold whitespace-nowrap select-none ${sizeClass} ${
        isDisabled ? "cursor-not-allowed opacity-45" : "cursor-pointer hover:brightness-95"
      } ${className}`}
      {...rest}
    >
      {loading ? <CldSpinner size={13} /> : null}
      {children}
    </button>
  );
}

/**
 * Cloudscape Visual Refresh 16px Container card with optional header band.
 */
export function CldContainer({
  title,
  subtitle,
  actions,
  className = "",
  children,
}: {
  title?: React.ReactNode;
  subtitle?: React.ReactNode;
  actions?: React.ReactNode;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--cld-surface)",
        border: "1px solid var(--cld-border)",
        borderRadius: "var(--cld-radius-lg)",
        boxShadow: "var(--cld-shadow-card)",
      }}
      className={`overflow-hidden ${className}`}
    >
      {title || actions ? (
        <div
          style={{
            backgroundColor: "var(--cld-surface-alt)",
            borderBottom: "1px solid var(--cld-border)",
          }}
          className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-5"
        >
          <div className="min-w-0">
            {title ? <div className="text-sm font-bold tracking-[-0.01em]">{title}</div> : null}
            {subtitle ? (
              <div style={{ color: "var(--cld-ink-muted)" }} className="text-[11px]">
                {subtitle}
              </div>
            ) : null}
          </div>
          {actions ? <div className="flex flex-wrap items-center gap-2">{actions}</div> : null}
        </div>
      ) : null}
      <div className="p-4 sm:p-5">{children}</div>
    </section>
  );
}

/**
 * Cloudscape BreadcrumbGroup for multi-level console hierarchy.
 */
export function CldBreadcrumbs({
  items,
  onSelect,
}: {
  items: Array<{ id: string; label: string }>;
  onSelect?: (id: string) => void;
}) {
  return (
    <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1 text-xs">
      {items.map((item, idx) => {
        const isLast = idx === items.length - 1;
        return (
          <React.Fragment key={item.id}>
            {idx > 0 ? <CldIcon icon={ChevronRight} size="xs" className="opacity-60" /> : null}
            {isLast || !onSelect ? (
              <span
                style={{ color: isLast ? "var(--cld-ink-secondary)" : "var(--cld-blue-ink)" }}
                className={isLast ? "font-semibold" : "font-bold"}
              >
                {item.label}
              </span>
            ) : (
              <button
                type="button"
                onClick={() => onSelect(item.id)}
                style={{ color: "var(--cld-blue-ink)" }}
                className="cld-focus-ring cursor-pointer rounded-[4px] px-0.5 font-bold hover:underline"
              >
                {item.label}
              </button>
            )}
          </React.Fragment>
        );
      })}
    </nav>
  );
}

/**
 * Cloudscape KeyValuePairs grid for resource metadata and account summaries.
 */
export function CldKeyValuePairs({
  items,
  columns = 3,
}: {
  items: Array<{ label: string; value: React.ReactNode; mono?: boolean }>;
  columns?: 2 | 3 | 4;
}) {
  const colClass =
    columns === 4
      ? "sm:grid-cols-2 lg:grid-cols-4"
      : columns === 2
        ? "sm:grid-cols-2"
        : "sm:grid-cols-3";
  return (
    <dl className={`cld-tabular grid gap-3 ${colClass}`}>
      {items.map((item) => (
        <div
          key={item.label}
          style={{
            backgroundColor: "var(--cld-surface-alt)",
            border: "1px solid var(--cld-border)",
            borderRadius: "var(--cld-radius-md)",
          }}
          className="min-w-0 p-3"
        >
          <dt style={{ color: "var(--cld-ink-muted)" }} className="text-[11px] font-semibold">
            {item.label}
          </dt>
          <dd
            style={{
              fontFamily: item.mono ? "var(--cld-font-mono)" : "var(--cld-font-sans)",
              color: "var(--cld-ink)",
            }}
            className="mt-1 truncate text-xs font-bold"
          >
            {item.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}

export type CldFlashTone = "info" | "success" | "warning" | "error";

export function CldFlashbar({
  tone = "info",
  title,
  message,
  onDismiss,
}: {
  tone?: CldFlashTone;
  title: string;
  message: string;
  onDismiss?: () => void;
}) {
  const cfg: Record<
    CldFlashTone,
    {
      bg: string;
      border: string;
      ink: string;
      icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
    }
  > = {
    info: {
      bg: "var(--cld-blue-soft)",
      border: "var(--cld-blue)",
      ink: "var(--cld-blue-ink)",
      icon: Info,
    },
    success: {
      bg: "var(--cld-green-soft)",
      border: "var(--cld-green)",
      ink: "var(--cld-green-ink)",
      icon: CheckCircle2,
    },
    warning: {
      bg: "var(--cld-amber-soft)",
      border: "var(--cld-amber)",
      ink: "var(--cld-amber-ink)",
      icon: AlertTriangle,
    },
    error: {
      bg: "var(--cld-red-soft)",
      border: "var(--cld-red)",
      ink: "var(--cld-red-ink)",
      icon: AlertCircle,
    },
  };
  const s = cfg[tone];

  return (
    <div
      role={tone === "error" ? "alert" : "status"}
      style={{
        backgroundColor: s.bg,
        border: `1.5px solid ${s.border}`,
        color: s.ink,
        borderRadius: "var(--cld-radius-md)",
      }}
      className="cld-flash-in flex items-start justify-between gap-3 px-3.5 py-2.5 text-xs"
    >
      <div className="flex min-w-0 items-start gap-2">
        <CldIcon icon={s.icon} size="sm" className="mt-0.5" />
        <div className="min-w-0">
          <span className="font-bold">{title}: </span>
          <span>{message}</span>
        </div>
      </div>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Dismiss notification"
          style={{ color: s.ink }}
          className="cld-focus-ring shrink-0 cursor-pointer rounded-[4px] p-0.5 hover:opacity-75"
        >
          <CldIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

export type CldStatusType = "running" | "warning" | "error" | "info" | "stopped";

export function CldStatusIndicator({
  status,
  label,
  pulse = false,
}: {
  status: CldStatusType;
  label: string;
  pulse?: boolean;
}) {
  const cfg: Record<CldStatusType, { dot: string; ink: string; bg: string }> = {
    running: { dot: "var(--cld-green)", ink: "var(--cld-green-ink)", bg: "var(--cld-green-soft)" },
    warning: { dot: "var(--cld-amber)", ink: "var(--cld-amber-ink)", bg: "var(--cld-amber-soft)" },
    error: { dot: "var(--cld-red)", ink: "var(--cld-red-ink)", bg: "var(--cld-red-soft)" },
    info: { dot: "var(--cld-blue)", ink: "var(--cld-blue-ink)", bg: "var(--cld-blue-soft)" },
    stopped: {
      dot: "var(--cld-ink-muted)",
      ink: "var(--cld-ink-secondary)",
      bg: "var(--cld-surface-alt)",
    },
  };
  const s = cfg[status];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.ink,
        borderRadius: "var(--cld-radius-xs)",
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-bold whitespace-nowrap"
    >
      <span
        style={{ backgroundColor: s.dot }}
        className={`h-1.5 w-1.5 shrink-0 rounded-full ${pulse ? "cld-pulse" : ""}`}
      />
      <span>{label}</span>
    </span>
  );
}

export function CldTextField({
  id,
  label,
  value,
  onChange,
  placeholder,
  hint,
  error,
  disabled = false,
  mono = false,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  hint?: string;
  error?: string | null;
  disabled?: boolean;
  mono?: boolean;
}) {
  const errId = `${id}-error`;
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} style={{ color: "var(--cld-ink)" }} className="block text-xs font-bold">
        {label}
      </label>
      <div
        style={{
          backgroundColor: disabled ? "var(--cld-surface-alt)" : "var(--cld-surface)",
          border: "1px solid var(--cld-border-strong)",
          borderRadius: "var(--cld-radius-md)",
        }}
        className={`cld-input-shell flex items-center px-3 py-1.5 ${error ? "cld-input-error" : ""} ${
          disabled ? "opacity-55" : ""
        }`}
      >
        <input
          id={id}
          type="text"
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          disabled={disabled}
          aria-invalid={Boolean(error) || undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--cld-ink)",
            fontFamily: mono ? "var(--cld-font-mono)" : "var(--cld-font-sans)",
          }}
          className="w-full bg-transparent text-xs outline-none placeholder:opacity-55 disabled:cursor-not-allowed"
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--cld-red-ink)" }}
          className="flex items-center gap-1.5 text-[11px] font-bold"
        >
          <CldIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p style={{ color: "var(--cld-ink-muted)" }} className="text-[11px]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function CldSwitch({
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
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className="cld-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[8px] py-1 text-left"
    >
      <div className="min-w-0">
        <div style={{ color: "var(--cld-ink)" }} className="text-xs font-bold">
          {label}
        </div>
        {description ? (
          <div style={{ color: "var(--cld-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        ) : null}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--cld-blue)" : "var(--cld-border-strong)",
          borderRadius: "var(--cld-radius-pill)",
        }}
        className="cld-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center p-0.5"
      >
        <span
          style={{
            backgroundColor: "var(--cld-surface)",
            transform: checked ? "translateX(16px)" : "translateX(0px)",
          }}
          className="cld-btn-motion inline-flex h-4 w-4 items-center justify-center rounded-full shadow-xs"
        >
          {checked ? <Check size={10} style={{ color: "var(--cld-blue-ink)" }} /> : null}
        </span>
      </span>
    </button>
  );
}

export default function CloudscapePrimitivesLab({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const initialFlashes = React.useMemo(
    () => [
      {
        id: "f1",
        tone: "info" as CldFlashTone,
        title: isZh ? "内核滚动升级" : "Kernel Rollout",
        msg: isZh
          ? "ap-northeast-1 共 12 个计算节点已进入维护队列。"
          : "12 compute nodes in ap-northeast-1 queued for zero-downtime rollover.",
      },
      {
        id: "f2",
        tone: "success" as CldFlashTone,
        title: isZh ? "安全组已生效" : "Security Group Applied",
        msg: isZh
          ? "sg-prod-ingress 已同步至所有私有子网。"
          : "sg-prod-ingress synced across all private subnets.",
      },
    ],
    [isZh]
  );

  const [flashList, setFlashList] = React.useState(initialFlashes);
  const [cidrVal, setCidrVal] = React.useState("10.24.0.0/16");
  const [cidrErr, setCidrErr] = React.useState<string | null>(null);
  const [launching, setLaunching] = React.useState(false);
  const [autoHeal, setAutoHeal] = React.useState(true);
  const [raceRun, setRaceRun] = React.useState(0);
  const [raceOn, setRaceOn] = React.useState(true);

  const pushFlash = (tone: CldFlashTone, title: string, msg: string) => {
    const id = `evt-${Date.now()}`;
    setFlashList((prev) => [{ id, tone, title, msg }, ...prev.slice(0, 2)]);
  };

  const replayMotion = () => {
    setRaceOn(false);
    setRaceRun((c) => c + 1);
    window.setTimeout(() => setRaceOn(true), 40);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--cld-bg)",
        color: "var(--cld-ink)",
        fontFamily: "var(--cld-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden pb-6"
    >
      <header
        style={{
          backgroundColor: "var(--cld-nav-bg)",
          borderBottom: "1px solid var(--cld-nav-border)",
          color: "var(--cld-nav-ink)",
        }}
        className="flex flex-wrap items-center justify-between gap-2 px-4 py-2.5 sm:px-6"
      >
        <div className="flex items-center gap-2.5">
          <StrataGridMark className="h-6 w-6" />
          <span className="text-xs font-bold tracking-[-0.01em]">
            {isZh ? "层格云控制台 · 原语实验室" : "StrataGrid Cloud · Primitives Lab"}
          </span>
        </div>
        <span
          style={{ fontFamily: "var(--cld-font-mono)", color: "var(--cld-nav-ink-muted)" }}
          className="text-[11px]"
        >
          ap-northeast-1 · Visual Refresh
        </span>
      </header>

      <div className="mx-auto max-w-6xl space-y-5 px-4 pt-5 sm:px-6 lg:px-8">
        <div className="space-y-2">
          {flashList.map((f) => (
            <CldFlashbar
              key={f.id}
              tone={f.tone}
              title={f.title}
              message={f.msg}
              onDismiss={() => setFlashList((prev) => prev.filter((item) => item.id !== f.id))}
            />
          ))}
          {flashList.length < 2 ? (
            <CldButton variant="link" size="sm" onClick={() => setFlashList(initialFlashes)}>
              <CldIcon icon={RotateCcw} size="xs" />
              <span>{isZh ? "恢复 Flashbar 告警条" : "Restore Flashbars"}</span>
            </CldButton>
          ) : null}
        </div>

        <div className="grid gap-5 lg:grid-cols-12">
          <CldContainer
            className="min-w-0 lg:col-span-7"
            title={isZh ? "药丸主按钮与状态指示器" : "Pill CTAs & Operational Status Indicators"}
            subtitle={
              isZh
                ? "点击任意操作按钮查看实时告警反馈"
                : "Click any action to trigger live Flashbar feedback"
            }
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center gap-2">
                <CldButton
                  variant="primary"
                  loading={launching}
                  onClick={() => {
                    setLaunching(true);
                    window.setTimeout(() => {
                      setLaunching(false);
                      pushFlash(
                        "success",
                        isZh ? "实例启动成功" : "Instance Launched",
                        isZh
                          ? "新节点 sg-0c81f4a2 (c7g.2xlarge) 已在 ap-northeast-1a 就绪。"
                          : "Node sg-0c81f4a2 (c7g.2xlarge) is now healthy in ap-northeast-1a."
                      );
                    }, 600);
                  }}
                >
                  <CldIcon icon={Server} size="xs" />
                  <span>
                    {launching
                      ? isZh
                        ? "创建实例中…"
                        : "Launching…"
                      : isZh
                        ? "启动计算实例"
                        : "Launch Instance"}
                  </span>
                </CldButton>
                <CldButton
                  variant="normal"
                  onClick={() =>
                    pushFlash(
                      "info",
                      isZh ? "清单已导出" : "CSV Exported",
                      isZh
                        ? "已生成 14 台计算实例指标快照 compute-fleet.csv。"
                        : "Exported 14 instance inventory rows to compute-fleet.csv."
                    )
                  }
                >
                  {isZh ? "导出 CSV" : "Export CSV"}
                </CldButton>
                <CldButton
                  variant="link"
                  onClick={() =>
                    pushFlash(
                      "info",
                      isZh ? "运维文档已展开" : "Runbook Reference",
                      isZh
                        ? "已定位至计算集群滚动升级与安全组基线章节。"
                        : "Opened rolling compute upgrade and security group reference."
                    )
                  }
                >
                  {isZh ? "查看文档" : "View Docs"}
                </CldButton>
                <CldButton
                  variant="danger"
                  onClick={() =>
                    pushFlash(
                      "warning",
                      isZh ? "终止保护已拦截" : "Termination Protection",
                      isZh
                        ? "生产节点启用了防误删锁，请先在实例设置中解除保护。"
                        : "Disable termination protection in instance settings before terminating."
                    )
                  }
                >
                  {isZh ? "终止节点" : "Terminate"}
                </CldButton>
                <CldButton variant="primary" disabled>
                  {isZh ? "禁用态" : "Disabled"}
                </CldButton>
              </div>

              <div className="space-y-2 border-t border-[var(--cld-border)] pt-3">
                <div style={{ color: "var(--cld-ink-muted)" }} className="text-[11px] font-bold">
                  {isZh ? "五态基础设施状态标签" : "Five-State Operational Status Indicators"}
                </div>
                <div className="flex flex-wrap items-center gap-2">
                  <CldStatusIndicator status="running" label={isZh ? "运行中" : "Running"} pulse />
                  <CldStatusIndicator status="info" label={isZh ? "扩容同步" : "Scaling"} />
                  <CldStatusIndicator status="warning" label={isZh ? "接近配额" : "Near Quota"} />
                  <CldStatusIndicator status="error" label={isZh ? "健康异常" : "Impaired"} />
                  <CldStatusIndicator status="stopped" label={isZh ? "已停止" : "Stopped"} />
                  <span
                    style={{
                      backgroundColor: "var(--cld-orange-soft)",
                      color: "var(--cld-orange-ink)",
                      borderRadius: "var(--cld-radius-xs)",
                    }}
                    className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-bold"
                  >
                    <span
                      style={{ backgroundColor: "var(--cld-orange)" }}
                      className="h-1.5 w-1.5 rounded-full"
                    />
                    <span>{isZh ? "服务高亮" : "Service Accent"}</span>
                  </span>
                </div>
              </div>

              <div className="space-y-2 border-t border-[var(--cld-border)] pt-3">
                <div style={{ color: "var(--cld-ink-muted)" }} className="text-[11px] font-bold">
                  {isZh ? "控制台骨架屏占位" : "Console Polling Skeletons"}
                </div>
                <div className="grid grid-cols-3 gap-2">
                  <CldSkeleton className="h-7 w-full" />
                  <CldSkeleton className="h-7 w-full" />
                  <CldSkeleton className="h-7 w-full" />
                </div>
              </div>
            </div>
          </CldContainer>

          <CldContainer
            className="min-w-0 lg:col-span-5"
            title={isZh ? "七态输入校验与开关" : "7-State Input Validation & Switch"}
            actions={
              <span
                style={{ color: "var(--cld-blue-ink)" }}
                className="flex items-center gap-1 text-[11px] font-bold"
              >
                <CldIcon icon={Shield} size="xs" />
                <span>VPC</span>
              </span>
            }
          >
            <div className="space-y-4">
              <CldTextField
                id="cld-prim-cidr"
                label={isZh ? "IPv4 CIDR 网段" : "IPv4 CIDR Block"}
                value={cidrVal}
                onChange={(e) => {
                  const next = e.target.value;
                  setCidrVal(next);
                  if (!/^\d{1,3}(\.\d{1,3}){3}\/(1[6-9]|2[0-8])$/.test(next.trim())) {
                    setCidrErr(
                      isZh
                        ? "请输入有效的 IPv4 CIDR（掩码范围 /16 至 /28）。"
                        : "Enter a valid IPv4 CIDR block with mask /16 to /28."
                    );
                  } else {
                    setCidrErr(null);
                  }
                }}
                mono
                error={cidrErr}
                hint={
                  isZh
                    ? "修改为非法网段以测试行内校验报错态"
                    : "Edit to an invalid CIDR to inspect inline alert"
                }
              />

              <CldSwitch
                checked={autoHeal}
                onChange={setAutoHeal}
                label={isZh ? "异常实例自动替换" : "Auto-Replace Impaired Nodes"}
                description={
                  isZh
                    ? "健康检查连续失败 3 次时自动重建"
                    : "Recreate after 3 consecutive failed checks"
                }
              />
            </div>
          </CldContainer>
        </div>

        <CldContainer
          title={isZh ? "云控制台动效曲线台" : "Console Motion Timing Lab"}
          subtitle="cubic-bezier(0.2, 0, 0, 1) · 115ms / 160ms / 180ms"
          actions={
            <CldButton variant="normal" size="sm" onClick={replayMotion}>
              <CldIcon icon={raceOn ? RotateCcw : Play} size="xs" />
              <span>{isZh ? "重放" : "Replay"}</span>
            </CldButton>
          }
        >
          <div className="grid gap-3 sm:grid-cols-3">
            {[
              {
                label: isZh ? "按钮与行选中 (115ms)" : "Row Select (115ms)",
                ms: 115,
                color: "var(--cld-blue)",
              },
              {
                label: isZh ? "Flashbar 告警进场 (160ms)" : "Flashbar Reveal (160ms)",
                ms: 160,
                color: "var(--cld-green)",
              },
              {
                label: isZh ? "导航抽屉与分栏 (180ms)" : "Drawer & Split Panel (180ms)",
                ms: 180,
                color: "var(--cld-orange)",
              },
            ].map((item) => (
              <div
                key={`${item.label}-${raceRun}`}
                style={{
                  backgroundColor: "var(--cld-surface-alt)",
                  border: "1px solid var(--cld-border)",
                  borderRadius: "var(--cld-radius-md)",
                }}
                className="space-y-2 p-3"
              >
                <div className="text-xs font-bold">{item.label}</div>
                <div
                  style={{ backgroundColor: "var(--cld-surface)" }}
                  className="h-2 w-full overflow-hidden rounded-full border border-[var(--cld-border)]"
                >
                  <div
                    style={{
                      width: raceOn ? "100%" : "10%",
                      backgroundColor: item.color,
                      transition: `width ${item.ms * 2.5}ms cubic-bezier(0.2, 0, 0, 1)`,
                    }}
                    className="h-full rounded-full"
                  />
                </div>
              </div>
            ))}
          </div>
        </CldContainer>
      </div>
    </div>
  );
}
