import {
  AlertTriangle,
  Box,
  CheckCircle2,
  KeyRound,
  Layers,
  Network,
  Play,
  Server,
  ShieldAlert,
  ShieldCheck,
  Terminal,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room StrataGrid Cloud layered prism emblem (zero HashiCorp trademarks).
 */
export function StrataPrismMark({ className = "h-6 w-6" }: { className?: string }) {
  return (
    <svg viewBox="0 0 28 28" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect
        width="28"
        height="28"
        rx="6"
        fill="var(--hls-surface-subtle)"
        stroke="var(--hls-border-strong)"
        strokeWidth="1.2"
      />
      <polygon points="14,5 22,9.5 14,14 6,9.5" fill="var(--hls-action)" />
      <polyline
        points="6,14 14,18.5 22,14"
        stroke="var(--hls-prod-iac)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <polyline
        points="6,18.5 14,23 22,18.5"
        stroke="var(--hls-prod-fleet)"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export type HlsIconSize = "xs" | "sm" | "md" | "lg";

const HLS_ICON_SPECS: Record<HlsIconSize, { px: number; stroke: number }> = {
  xs: { px: 12, stroke: 1.8 },
  sm: { px: 14, stroke: 1.65 },
  md: { px: 16, stroke: 1.65 },
  lg: { px: 20, stroke: 1.6 },
};

export function HlsIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: HlsIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = HLS_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function HlsSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`hls-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function HlsSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--hls-radius-sm)" }}
      className={`hls-skeleton ${className}`}
    />
  );
}

export interface HlsButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "critical" | "tertiary";
  size?: "sm" | "md";
  loading?: boolean;
}

export function HlsButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  style,
  children,
  ...props
}: HlsButtonProps) {
  const sizeClass = size === "sm" ? "h-7 px-2.5 text-xs gap-1.5" : "h-9 px-3.5 text-xs gap-1.5";
  const variantMap: Record<NonNullable<HlsButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--hls-action)",
      color: "var(--hls-ink-on-action)",
      border: "1px solid transparent",
      boxShadow: "var(--hls-shadow-low)",
    },
    secondary: {
      backgroundColor: "var(--hls-surface)",
      color: "var(--hls-ink)",
      border: "1px solid var(--hls-border-strong)",
      boxShadow: "var(--hls-shadow-low)",
    },
    critical: {
      backgroundColor: "var(--hls-critical)",
      color: "var(--hls-ink-on-critical)",
      border: "1px solid transparent",
      boxShadow: "var(--hls-shadow-low)",
    },
    tertiary: {
      backgroundColor: "transparent",
      color: "var(--hls-action-ink)",
      border: "1px solid transparent",
    },
  };

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        borderRadius: "var(--hls-radius-md)",
        ...variantMap[variant],
        ...style,
      }}
      className={`hls-btn-motion hls-focus-ring inline-flex shrink-0 cursor-pointer items-center justify-center font-medium whitespace-nowrap disabled:cursor-not-allowed disabled:opacity-45 ${sizeClass} ${className}`}
      {...props}
    >
      {loading && <HlsSpinner size={12} />}
      {children}
    </button>
  );
}

export type HlsBadgeTone =
  | "neutral"
  | "action"
  | "iac"
  | "secrets"
  | "mesh"
  | "fleet"
  | "success"
  | "warning"
  | "critical";

export function HlsBadge({
  tone = "neutral",
  dot = false,
  interactive = false,
  selected = false,
  onClick,
  children,
  className = "",
}: {
  tone?: HlsBadgeTone;
  dot?: boolean;
  interactive?: boolean;
  selected?: boolean;
  onClick?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const styles: Record<HlsBadgeTone, { bg: string; fg: string; dotColor: string; border: string }> =
    {
      neutral: {
        bg: "var(--hls-surface-subtle)",
        fg: "var(--hls-ink-secondary)",
        dotColor: "var(--hls-ink-muted)",
        border: "var(--hls-border)",
      },
      action: {
        bg: "var(--hls-action-soft)",
        fg: "var(--hls-action-ink)",
        dotColor: "var(--hls-action)",
        border: "var(--hls-action-soft)",
      },
      iac: {
        bg: "var(--hls-prod-iac-soft)",
        fg: "var(--hls-prod-iac-ink)",
        dotColor: "var(--hls-prod-iac)",
        border: "var(--hls-prod-iac-soft)",
      },
      secrets: {
        bg: "var(--hls-prod-secrets-soft)",
        fg: "var(--hls-prod-secrets-ink)",
        dotColor: "var(--hls-prod-secrets)",
        border: "var(--hls-prod-secrets-soft)",
      },
      mesh: {
        bg: "var(--hls-prod-mesh-soft)",
        fg: "var(--hls-prod-mesh-ink)",
        dotColor: "var(--hls-prod-mesh)",
        border: "var(--hls-prod-mesh-soft)",
      },
      fleet: {
        bg: "var(--hls-prod-fleet-soft)",
        fg: "var(--hls-prod-fleet-ink)",
        dotColor: "var(--hls-prod-fleet)",
        border: "var(--hls-prod-fleet-soft)",
      },
      success: {
        bg: "var(--hls-success-soft)",
        fg: "var(--hls-success-ink)",
        dotColor: "var(--hls-success)",
        border: "var(--hls-success-soft)",
      },
      warning: {
        bg: "var(--hls-warning-soft)",
        fg: "var(--hls-warning-ink)",
        dotColor: "var(--hls-warning)",
        border: "var(--hls-warning-soft)",
      },
      critical: {
        bg: "var(--hls-critical-soft)",
        fg: "var(--hls-critical-ink)",
        dotColor: "var(--hls-critical)",
        border: "var(--hls-critical-soft)",
      },
    };

  const t = styles[tone];
  const commonStyle: React.CSSProperties = {
    backgroundColor: t.bg,
    color: t.fg,
    borderColor: selected ? t.fg : t.border,
    borderRadius: "var(--hls-radius-sm)",
  };

  if (interactive) {
    return (
      <button
        type="button"
        onClick={onClick}
        aria-pressed={selected}
        style={commonStyle}
        className={`hls-btn-motion hls-focus-ring hls-tabular inline-flex shrink-0 cursor-pointer items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
      >
        {dot && (
          <span
            style={{ backgroundColor: t.dotColor, borderRadius: "var(--hls-radius-pill)" }}
            className="h-1.5 w-1.5 shrink-0"
          />
        )}
        {children}
      </button>
    );
  }

  return (
    <span
      style={commonStyle}
      className={`hls-tabular inline-flex shrink-0 items-center gap-1.5 border px-2 py-0.5 text-[11px] font-semibold ${className}`}
    >
      {dot && (
        <span
          style={{ backgroundColor: t.dotColor, borderRadius: "var(--hls-radius-pill)" }}
          className="h-1.5 w-1.5 shrink-0"
        />
      )}
      {children}
    </span>
  );
}

export function HlsCard({
  title,
  subtitle,
  right,
  elevated = false,
  className = "",
  bodyClassName = "p-4",
  children,
}: {
  title?: string;
  subtitle?: string;
  right?: React.ReactNode;
  elevated?: boolean;
  className?: string;
  bodyClassName?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      style={{
        backgroundColor: "var(--hls-surface)",
        borderColor: "var(--hls-border)",
        borderRadius: "var(--hls-radius-lg)",
        boxShadow: elevated ? "var(--hls-shadow-mid)" : "var(--hls-shadow-low)",
      }}
      className={`hls-panel-in min-w-0 border ${className}`}
    >
      {(title || right) && (
        <div
          style={{ borderColor: "var(--hls-divider)" }}
          className="flex flex-wrap items-center justify-between gap-2 border-b px-4 py-3"
        >
          <div className="min-w-0">
            {title && (
              <h3 className="truncate text-sm font-semibold tracking-[-0.01em]">{title}</h3>
            )}
            {subtitle && (
              <p style={{ color: "var(--hls-ink-muted)" }} className="truncate text-xs">
                {subtitle}
              </p>
            )}
          </div>
          {right && <div className="flex shrink-0 items-center gap-1.5">{right}</div>}
        </div>
      )}
      <div className={bodyClassName}>{children}</div>
    </section>
  );
}

export function HlsAlert({
  tone = "action",
  title,
  children,
  className = "",
}: {
  tone?: "action" | "success" | "warning" | "critical";
  title: string;
  children: React.ReactNode;
  className?: string;
}) {
  const map = {
    action: {
      bg: "var(--hls-action-soft)",
      border: "var(--hls-action)",
      fg: "var(--hls-action-ink)",
      Icon: ShieldCheck,
    },
    success: {
      bg: "var(--hls-success-soft)",
      border: "var(--hls-success)",
      fg: "var(--hls-success-ink)",
      Icon: CheckCircle2,
    },
    warning: {
      bg: "var(--hls-warning-soft)",
      border: "var(--hls-warning)",
      fg: "var(--hls-warning-ink)",
      Icon: AlertTriangle,
    },
    critical: {
      bg: "var(--hls-critical-soft)",
      border: "var(--hls-critical)",
      fg: "var(--hls-critical-ink)",
      Icon: ShieldAlert,
    },
  };
  const cfg = map[tone];
  return (
    <div
      style={{
        backgroundColor: cfg.bg,
        borderColor: cfg.border,
        borderRadius: "var(--hls-radius-md)",
      }}
      className={`flex items-start gap-2.5 border-l-[3px] px-3.5 py-2.5 ${className}`}
    >
      <span style={{ color: cfg.fg }} className="mt-0.5 shrink-0">
        <HlsIcon icon={cfg.Icon} size="md" />
      </span>
      <div className="min-w-0 space-y-0.5">
        <div style={{ color: cfg.fg }} className="text-xs font-semibold">
          {title}
        </div>
        <div style={{ color: "var(--hls-ink-secondary)" }} className="text-xs leading-relaxed">
          {children}
        </div>
      </div>
    </div>
  );
}

export interface HlsFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  label: string;
  helperText?: string;
  error?: string | null;
  mono?: boolean;
}

export function HlsField({
  label,
  helperText,
  error,
  mono = false,
  id,
  className = "",
  ...props
}: HlsFieldProps) {
  const autoId = React.useId();
  const fieldId = id ?? autoId;
  const errId = `${fieldId}-err`;

  return (
    <div className="min-w-0 space-y-1">
      <label htmlFor={fieldId} className="block text-xs font-semibold">
        {label}
      </label>
      <div
        style={{
          backgroundColor: "var(--hls-surface)",
          borderColor: error ? "var(--hls-border-critical)" : "var(--hls-border-strong)",
          borderRadius: "var(--hls-radius-md)",
        }}
        className={`hls-input-shell flex h-9 items-center border px-3 ${
          error ? "hls-input-error" : ""
        }`}
      >
        <input
          id={fieldId}
          aria-invalid={error ? true : undefined}
          aria-describedby={error ? errId : undefined}
          style={{
            color: "var(--hls-ink)",
            fontFamily: mono ? "var(--hls-font-mono)" : "var(--hls-font-sans)",
          }}
          className={`w-full min-w-0 bg-transparent text-xs outline-none placeholder:opacity-60 ${className}`}
          {...props}
        />
      </div>
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--hls-critical-ink)" }}
          className="text-[11px] font-medium"
        >
          {error}
        </p>
      ) : helperText ? (
        <p style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
          {helperText}
        </p>
      ) : null}
    </div>
  );
}

export function HlsToggle({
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
      className="hls-focus-ring flex w-full cursor-pointer items-center justify-between gap-3 rounded-[6px] px-1 py-1 text-left"
    >
      <div className="min-w-0">
        <div className="text-xs font-semibold">{label}</div>
        {description && (
          <div style={{ color: "var(--hls-ink-muted)" }} className="text-[11px]">
            {description}
          </div>
        )}
      </div>
      <span
        style={{
          backgroundColor: checked ? "var(--hls-action)" : "var(--hls-surface-subtle)",
          borderColor: checked ? "var(--hls-action)" : "var(--hls-border-strong)",
          borderRadius: "var(--hls-radius-pill)",
        }}
        className="hls-btn-motion relative inline-flex h-5 w-9 shrink-0 items-center border p-0.5"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--hls-ink-on-action)" : "var(--hls-ink-secondary)",
            borderRadius: "var(--hls-radius-pill)",
            transform: checked ? "translateX(16px)" : "translateX(0)",
          }}
          className="hls-btn-motion h-3.5 w-3.5"
        />
      </span>
    </button>
  );
}

export default function HashiCorpHeliosPrimitives({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [applying, setApplying] = React.useState(false);
  const [selectedProducts, setSelectedProducts] = React.useState<string[]>([
    "StrataPlan",
    "KeyKeep",
  ]);
  const [workspaceSlug, setWorkspaceSlug] = React.useState("prod-eu-network-vpc");
  const [slugError, setSlugError] = React.useState<string | null>(null);
  const [hardPolicy, setHardPolicy] = React.useState(true);

  const toggleProduct = (name: string) => {
    setSelectedProducts((prev) =>
      prev.includes(name) ? prev.filter((item) => item !== name) : [...prev, name]
    );
  };

  const handleSlugChange = (val: string) => {
    setWorkspaceSlug(val);
    if (!/^[a-z0-9-]{4,}$/.test(val.trim())) {
      setSlugError(
        isZh
          ? "工作区名称须为至少 4 位小写字母、数字或连字符。"
          : "Workspace slug must be >= 4 lowercase alphanumeric or hyphen chars."
      );
    } else {
      setSlugError(null);
    }
  };

  const triggerApply = () => {
    setApplying(true);
    window.setTimeout(() => setApplying(false), 520);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--hls-bg)",
        color: "var(--hls-ink)",
        fontFamily: "var(--hls-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden px-4 py-5 sm:px-6 lg:px-8"
    >
      <div className="mx-auto max-w-6xl space-y-4">
        <header
          style={{
            backgroundColor: "var(--hls-surface)",
            borderColor: "var(--hls-border)",
            borderRadius: "var(--hls-radius-lg)",
            boxShadow: "var(--hls-shadow-low)",
          }}
          className="flex flex-col justify-between gap-3 border px-4 py-3 sm:flex-row sm:items-center"
        >
          <div className="flex min-w-0 items-center gap-2.5">
            <StrataPrismMark className="h-7 w-7" />
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-sm font-semibold tracking-[-0.01em]">
                  {isZh
                    ? "HashiCorp Helios · IaC 控制台原语实验室"
                    : "HashiCorp Helios · IaC Console Primitives Lab"}
                </h1>
                <HlsBadge tone="action">--hls-*</HlsBadge>
              </div>
              <p style={{ color: "var(--hls-ink-muted)" }} className="text-xs">
                {isZh
                  ? "克制中性画布 · 四域多产品色标 · 策略门禁标签 · 双环高对比焦点"
                  : "Restrained neutral canvas · multi-product accent badges · policy state tags · dual focus rings"}
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-1.5">
            <HlsBadge tone="iac">StrataPlan</HlsBadge>
            <HlsBadge tone="secrets">KeyKeep</HlsBadge>
            <HlsBadge tone="mesh">MeshLink</HlsBadge>
            <HlsBadge tone="fleet">RunFleet</HlsBadge>
          </div>
        </header>

        <div className="grid gap-4 lg:grid-cols-12">
          <HlsCard
            title={isZh ? "1. 控制台操作按钮与多产品色标" : "1. Console Actions & Product Badges"}
            className="lg:col-span-7"
            bodyClassName="space-y-4 p-4"
          >
            <div className="flex flex-wrap items-center gap-2">
              <HlsButton variant="primary" loading={applying} onClick={triggerApply}>
                {!applying && <HlsIcon icon={Play} size="sm" />}
                {isZh ? "确认执行变更" : "Confirm & Apply"}
              </HlsButton>
              <HlsButton variant="secondary">
                <HlsIcon icon={Terminal} size="sm" />
                {isZh ? "下载计划 JSON" : "Download Plan"}
              </HlsButton>
              <HlsButton variant="critical">{isZh ? "销毁资源" : "Queue Destroy"}</HlsButton>
              <HlsButton variant="tertiary">{isZh ? "查看状态锁" : "Inspect Lock"}</HlsButton>
              <HlsButton variant="secondary" disabled>
                {isZh ? "已锁定" : "Locked"}
              </HlsButton>
            </div>

            <div
              style={{
                backgroundColor: "var(--hls-surface-code)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-md)",
              }}
              className="space-y-2.5 border p-3"
            >
              <div className="flex items-center justify-between gap-2 text-[11px]">
                <span style={{ color: "var(--hls-ink-muted)" }} className="font-medium">
                  {isZh ? "点击切换多产品域筛选徽章" : "Interactive Multi-Product Domain Filters"}
                </span>
                <span
                  style={{ color: "var(--hls-ink-muted)", fontFamily: "var(--hls-font-mono)" }}
                  className="hls-tabular"
                >
                  {selectedProducts.length} / 4
                </span>
              </div>
              <div className="flex flex-wrap gap-1.5">
                {(
                  [
                    { label: "StrataPlan", tone: "iac" },
                    { label: "KeyKeep", tone: "secrets" },
                    { label: "MeshLink", tone: "mesh" },
                    { label: "RunFleet", tone: "fleet" },
                  ] as const
                ).map((p) => (
                  <HlsBadge
                    key={p.label}
                    tone={p.tone}
                    dot
                    interactive
                    selected={selectedProducts.includes(p.label)}
                    onClick={() => toggleProduct(p.label)}
                  >
                    {p.label}
                  </HlsBadge>
                ))}
              </div>
              <div className="flex flex-wrap gap-1.5 pt-1">
                <HlsBadge tone="success" dot>
                  Applied
                </HlsBadge>
                <HlsBadge tone="warning" dot>
                  Drift Detected
                </HlsBadge>
                <HlsBadge tone="critical" dot>
                  Hard-Mandatory Fail
                </HlsBadge>
                <HlsBadge tone="neutral">Advisory</HlsBadge>
              </div>
            </div>
          </HlsCard>

          <HlsCard
            title={isZh ? "2. 双环焦点输入与策略开关" : "2. Dual-Ring Field & Policy Toggle"}
            className="lg:col-span-5"
            bodyClassName="space-y-3.5 p-4"
          >
            <HlsField
              label={isZh ? "工作区标识 (Workspace Slug)" : "Workspace Slug"}
              mono
              value={workspaceSlug}
              onChange={(e) => handleSlugChange(e.target.value)}
              error={slugError}
              helperText={
                isZh
                  ? "输入大写字母或缩短至 3 位以下以查看实时错误态。"
                  : "Enter uppercase or < 4 chars to trigger live AA validation."
              }
            />

            <div style={{ borderColor: "var(--hls-divider)" }} className="border-t pt-2.5">
              <HlsToggle
                checked={hardPolicy}
                onChange={setHardPolicy}
                label={isZh ? "强制阻断高危策略违规" : "Enforce Hard-Mandatory Policy Gate"}
                description={
                  isZh
                    ? "任何公开存储桶或 0.0.0.0/0 入口变更均自动拒绝。"
                    : "Block applies introducing public buckets or open 0.0.0.0/0 ingress."
                }
              />
            </div>

            <div className="grid grid-cols-3 gap-2 pt-1">
              <HlsSkeleton className="h-5" />
              <HlsSkeleton className="h-5" />
              <HlsSkeleton className="h-5" />
            </div>
          </HlsCard>

          <HlsCard
            title={isZh ? "3. 安全与策略状态告警条" : "3. Policy & Security Inline Alerts"}
            className="lg:col-span-7"
            bodyClassName="grid gap-2.5 p-4 sm:grid-cols-2"
          >
            <HlsAlert
              tone="success"
              title={isZh ? "12 项策略检查全部通过" : "12/12 Policy Checks Passed"}
            >
              {isZh
                ? "成本估算上限与加密卷策略均符合生产基线。"
                : "Cost ceilings and encrypted-volume policies match production baseline."}
            </HlsAlert>
            <HlsAlert
              tone="warning"
              title={isZh ? "检测到带外配置漂移" : "Out-of-Band Drift Detected"}
            >
              {isZh
                ? "安全组 sg-08f2 新增了一条未在 HCL 中声明的临时规则。"
                : "Security group sg-08f2 contains an undeclared manual ingress rule."}
            </HlsAlert>
            <HlsAlert
              tone="critical"
              title={isZh ? "强制安全门禁阻断" : "Hard-Mandatory Gate Failed"}
            >
              {isZh
                ? "禁止在无备份快照标记下销毁核心账本数据库实例。"
                : "Destroying ledger database cluster without snapshot protection is forbidden."}
            </HlsAlert>
            <HlsAlert
              tone="action"
              title={isZh ? "OIDC 短时令牌已签发" : "Short-Lived OIDC Issued"}
            >
              {isZh
                ? "本次运行自动换取 15 分钟只读云凭据，零静态密钥落盘。"
                : "Run exchanged a 15m workload identity token with zero static keys."}
            </HlsAlert>
          </HlsCard>

          <HlsCard
            title={isZh ? "4. 四域图标与中性阶梯" : "4. Domain Icon Scale & Neutral Ladder"}
            className="lg:col-span-5"
            bodyClassName="space-y-3 p-4"
          >
            <div className="grid grid-cols-2 gap-2">
              {[
                {
                  name: "StrataPlan",
                  icon: Layers,
                  fg: "--hls-prod-iac-ink",
                  bg: "--hls-prod-iac-soft",
                },
                {
                  name: "KeyKeep",
                  icon: KeyRound,
                  fg: "--hls-prod-secrets-ink",
                  bg: "--hls-prod-secrets-soft",
                },
                {
                  name: "MeshLink",
                  icon: Network,
                  fg: "--hls-prod-mesh-ink",
                  bg: "--hls-prod-mesh-soft",
                },
                {
                  name: "RunFleet",
                  icon: Server,
                  fg: "--hls-prod-fleet-ink",
                  bg: "--hls-prod-fleet-soft",
                },
              ].map((item) => (
                <div
                  key={item.name}
                  style={{
                    backgroundColor: "var(--hls-surface-code)",
                    borderColor: "var(--hls-border)",
                    borderRadius: "var(--hls-radius-md)",
                  }}
                  className="flex items-center gap-2 border p-2.5"
                >
                  <span
                    style={{
                      backgroundColor: `var(${item.bg})`,
                      color: `var(${item.fg})`,
                      borderRadius: "var(--hls-radius-sm)",
                    }}
                    className="inline-flex h-7 w-7 shrink-0 items-center justify-center"
                  >
                    <HlsIcon icon={item.icon} size="sm" />
                  </span>
                  <div className="min-w-0">
                    <div className="truncate text-xs font-semibold">{item.name}</div>
                    <div style={{ color: "var(--hls-ink-muted)" }} className="text-[10px]">
                      1.65px stroke
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <div
              style={{
                backgroundColor: "var(--hls-surface-subtle)",
                borderColor: "var(--hls-border)",
                borderRadius: "var(--hls-radius-sm)",
                color: "var(--hls-ink-muted)",
                fontFamily: "var(--hls-font-mono)",
              }}
              className="flex items-center justify-between border px-3 py-1.5 text-[10px]"
            >
              <span className="inline-flex items-center gap-1.5">
                <HlsIcon icon={Box} size="xs" />
                NEUTRAL CANVAS · 6PX RADIUS
              </span>
              <span>WCAG AA</span>
            </div>
          </HlsCard>
        </div>
      </div>
    </div>
  );
}
