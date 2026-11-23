import {
  AlertCircle,
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Building2,
  CheckCircle2,
  Info,
  Package,
  RefreshCw,
  ShieldCheck,
  X,
} from "lucide-react";
import * as React from "react";

export type FriLocale = "zh" | "en";

/**
 * Clean-room abstract geometric prism mark for NordWerk Supply ERP.
 * Zero SAP trademarks or official Fiori logos.
 */
export function HorizonPrismMark({
  compact = false,
  className = "",
}: {
  compact?: boolean;
  className?: string;
}) {
  return (
    <span className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}>
      <svg
        width={compact ? 24 : 28}
        height={compact ? 24 : 28}
        viewBox="0 0 28 28"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <rect x="1" y="1" width="26" height="26" rx="8" fill="var(--fri-blue)" />
        <path d="M7 18.5L13.5 9.5L17.5 14.5L21 10.5V18.5H7Z" fill="var(--fri-ink-on-blue)" />
        <circle cx="19.5" cy="9" r="1.75" fill="var(--fri-ink-on-blue)" />
      </svg>
      {!compact ? (
        <span className="flex flex-col leading-none">
          <span
            style={{ fontFamily: "var(--fri-font-display)", color: "var(--fri-ink)" }}
            className="text-sm font-extrabold tracking-[-0.015em]"
          >
            NordWerk ERP
          </span>
          <span
            style={{ fontFamily: "var(--fri-font-mono)", color: "var(--fri-ink-muted)" }}
            className="mt-0.5 text-[10px] font-medium tracking-[0.05em] uppercase"
          >
            SUPPLY HORIZON
          </span>
        </span>
      ) : null}
    </span>
  );
}

export type FriIconSize = "xs" | "sm" | "md" | "lg";

const FRI_ICON_SPECS: Record<FriIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.8 },
  sm: { px: 16, stroke: 1.65 },
  md: { px: 18, stroke: 1.65 },
  lg: { px: 22, stroke: 1.6 },
};

export function FriIcon({
  icon: Icon,
  size = "sm",
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: FriIconSize;
  className?: string;
}) {
  const spec = FRI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={spec.stroke}
      aria-hidden="true"
      className={`shrink-0 ${className}`}
    />
  );
}

export function FriBusyDots({ label = "Loading" }: { label?: string }) {
  return (
    <span role="status" aria-label={label} className="inline-flex items-center gap-1">
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "0ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "180ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
      <span
        style={{ backgroundColor: "currentColor", animationDelay: "360ms" }}
        className="fri-busy-dot h-1.5 w-1.5 rounded-full"
      />
    </span>
  );
}

export function FriSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return <div aria-hidden="true" className={`fri-skeleton ${className}`} />;
}

export type FriButtonVariant = "emphasized" | "default" | "transparent" | "negative";

export interface FriButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: FriButtonVariant;
  size?: "sm" | "md";
  loading?: boolean;
}

export function FriButton({
  variant = "emphasized",
  size = "md",
  loading = false,
  disabled = false,
  type = "button",
  className = "",
  children,
  ...rest
}: FriButtonProps) {
  const variantClass: Record<FriButtonVariant, string> = {
    emphasized: "fri-btn-emphasized",
    default: "fri-btn-default",
    transparent: "fri-btn-transparent",
    negative: "fri-btn-negative",
  };
  const sizeClass = size === "sm" ? "px-3 py-1.5 text-xs" : "px-4 py-2 text-sm";

  return (
    <button
      type={type}
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      className={`fri-btn inline-flex items-center justify-center gap-2 font-semibold disabled:cursor-not-allowed disabled:opacity-50 ${variantClass[variant]} ${sizeClass} ${className}`}
      {...rest}
    >
      {loading ? <FriBusyDots label="Loading" /> : null}
      {children}
    </button>
  );
}

export type FriStatusTone = "positive" | "critical" | "negative" | "info" | "neutral";

const FRI_STATUS_STYLES: Record<
  FriStatusTone,
  {
    bg: string;
    fg: string;
    border: string;
    icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  }
> = {
  positive: {
    bg: "var(--fri-positive-soft)",
    fg: "var(--fri-positive-ink)",
    border: "var(--fri-positive)",
    icon: CheckCircle2,
  },
  critical: {
    bg: "var(--fri-critical-soft)",
    fg: "var(--fri-critical-ink)",
    border: "var(--fri-critical)",
    icon: AlertTriangle,
  },
  negative: {
    bg: "var(--fri-negative-soft)",
    fg: "var(--fri-negative-ink)",
    border: "var(--fri-negative)",
    icon: AlertCircle,
  },
  info: {
    bg: "var(--fri-info-soft)",
    fg: "var(--fri-info-ink)",
    border: "var(--fri-info)",
    icon: Info,
  },
  neutral: {
    bg: "var(--fri-neutral-soft)",
    fg: "var(--fri-neutral-ink)",
    border: "var(--fri-border)",
    icon: Package,
  },
};

export function FriObjectStatus({
  tone = "neutral",
  showIcon = true,
  children,
}: {
  tone?: FriStatusTone;
  showIcon?: boolean;
  children: React.ReactNode;
}) {
  const s = FRI_STATUS_STYLES[tone];
  return (
    <span
      style={{
        backgroundColor: s.bg,
        color: s.fg,
        borderColor: s.border,
        borderRadius: "var(--fri-radius-pill)",
      }}
      className="inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs font-semibold"
    >
      {showIcon ? <FriIcon icon={s.icon} size="xs" /> : null}
      <span>{children}</span>
    </span>
  );
}

export function FriKpiTile({
  title,
  subtitle,
  value,
  unit,
  delta,
  tone = "info",
  trend = "up",
  active = false,
  onClick,
}: {
  title: string;
  subtitle?: string;
  value: string;
  unit?: string;
  delta?: string;
  tone?: FriStatusTone;
  trend?: "up" | "down";
  active?: boolean;
  onClick?: () => void;
}) {
  const s = FRI_STATUS_STYLES[tone];
  const Comp = onClick ? "button" : "div";
  return (
    <Comp
      type={onClick ? "button" : undefined}
      onClick={onClick}
      style={{
        backgroundColor: active ? "var(--fri-surface-selected)" : "var(--fri-surface)",
        borderColor: active ? "var(--fri-blue)" : "var(--fri-border-subtle)",
        borderWidth: active ? "2px" : "1px",
      }}
      className={`fri-card fri-focus min-w-0 p-4 text-left ${onClick ? "fri-card-interactive cursor-pointer" : ""}`}
    >
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <div style={{ color: "var(--fri-ink)" }} className="truncate text-sm font-bold">
            {title}
          </div>
          {subtitle ? (
            <div style={{ color: "var(--fri-ink-muted)" }} className="truncate text-xs">
              {subtitle}
            </div>
          ) : null}
        </div>
        {delta ? (
          <span
            style={{
              backgroundColor: s.bg,
              color: s.fg,
              borderRadius: "var(--fri-radius-pill)",
            }}
            className="fri-tabular inline-flex shrink-0 items-center gap-0.5 px-2 py-0.5 font-mono text-[11px] font-bold"
          >
            <FriIcon icon={trend === "up" ? ArrowUpRight : ArrowDownRight} size="xs" />
            <span>{delta}</span>
          </span>
        ) : null}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span
          style={{ fontFamily: "var(--fri-font-display)", color: s.fg }}
          className="fri-tabular text-2xl font-extrabold tracking-[-0.02em] sm:text-[28px]"
        >
          {value}
        </span>
        {unit ? (
          <span
            style={{ color: "var(--fri-ink-muted)", fontFamily: "var(--fri-font-mono)" }}
            className="text-xs font-semibold"
          >
            {unit}
          </span>
        ) : null}
      </div>
    </Comp>
  );
}

export function FriMessageStrip({
  tone = "info",
  title,
  onDismiss,
}: {
  tone?: Exclude<FriStatusTone, "neutral">;
  title: string;
  onDismiss?: () => void;
}) {
  const s = FRI_STATUS_STYLES[tone];
  return (
    <div
      role={tone === "negative" ? "alert" : "status"}
      style={{
        backgroundColor: s.bg,
        borderColor: s.border,
        color: s.fg,
        borderRadius: "var(--fri-radius-control)",
      }}
      className="flex items-start justify-between gap-3 border px-4 py-3 text-xs font-semibold sm:text-sm"
    >
      <span className="flex min-w-0 items-start gap-2.5">
        <FriIcon icon={s.icon} size="sm" className="mt-0.5" />
        <span className="leading-snug">{title}</span>
      </span>
      {onDismiss ? (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Close message"
          className="fri-focus shrink-0 rounded p-0.5 hover:opacity-75"
        >
          <FriIcon icon={X} size="xs" />
        </button>
      ) : null}
    </div>
  );
}

export function FriTextField({
  id,
  label,
  hint,
  error,
  required = false,
  className = "",
  ...inputProps
}: Omit<React.InputHTMLAttributes<HTMLInputElement>, "id"> & {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}) {
  const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;
  return (
    <div className={`min-w-0 space-y-1.5 ${className}`}>
      <label
        htmlFor={id}
        style={{ color: "var(--fri-ink)" }}
        className="block text-xs font-semibold"
      >
        {label}
        {required ? (
          <span style={{ color: "var(--fri-negative-ink)" }} className="ml-1" aria-hidden="true">
            *
          </span>
        ) : null}
      </label>
      <input
        id={id}
        aria-invalid={error ? "true" : undefined}
        aria-describedby={describedBy}
        className={`fri-input w-full px-3 py-2 text-sm ${error ? "fri-input-error" : ""}`}
        {...inputProps}
      />
      {error ? (
        <p
          id={`${id}-error`}
          role="alert"
          style={{ color: "var(--fri-negative-ink)" }}
          className="flex items-center gap-1.5 text-xs font-semibold"
        >
          <FriIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={`${id}-hint`} style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export function FriSwitch({
  checked,
  onChange,
  label,
  hint,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  label: string;
  hint?: string;
}) {
  return (
    <div className="flex items-start justify-between gap-4 py-2.5">
      <div className="min-w-0 flex-1">
        <div style={{ color: "var(--fri-ink)" }} className="text-sm font-semibold">
          {label}
        </div>
        {hint ? (
          <p style={{ color: "var(--fri-ink-muted)" }} className="mt-0.5 text-xs leading-relaxed">
            {hint}
          </p>
        ) : null}
      </div>
      <button
        type="button"
        role="switch"
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        style={{
          backgroundColor: checked ? "var(--fri-blue)" : "var(--fri-border-strong)",
          borderRadius: "var(--fri-radius-pill)",
        }}
        className="fri-focus relative mt-0.5 inline-flex h-6 w-11 shrink-0 items-center transition-colors"
      >
        <span
          style={{
            backgroundColor: checked ? "var(--fri-ink-on-blue)" : "var(--fri-surface)",
            transform: checked ? "translateX(22px)" : "translateX(3px)",
          }}
          className="inline-block h-4 w-4 rounded-full transition-transform"
        />
      </button>
    </div>
  );
}

export function FriShellBar({
  title,
  plant = "DE-MUC-04",
  locale = "zh",
}: {
  title: string;
  plant?: string;
  locale?: FriLocale;
}) {
  const isZh = locale === "zh";
  return (
    <header
      style={{
        backgroundColor: "var(--fri-shell-bg)",
        borderBottom: "1px solid var(--fri-border-subtle)",
        boxShadow: "var(--fri-shadow-shell)",
      }}
      className="w-full"
    >
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-6">
        <div className="flex min-w-0 items-center gap-3">
          <HorizonPrismMark />
          <span
            style={{ borderColor: "var(--fri-border)", color: "var(--fri-ink-secondary)" }}
            className="hidden truncate border-l pl-3 text-sm font-semibold sm:inline-block"
          >
            {title}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <span
            style={{
              backgroundColor: "var(--fri-neutral-soft)",
              color: "var(--fri-neutral-ink)",
              borderRadius: "var(--fri-radius-control)",
            }}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 font-mono text-[11px] font-semibold"
          >
            <FriIcon icon={Building2} size="xs" />
            <span>{plant}</span>
          </span>
          <span
            style={{
              backgroundColor: "var(--fri-blue-soft)",
              color: "var(--fri-blue-soft-ink)",
            }}
            className="flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold"
            aria-label={isZh ? "当前用户" : "Current User"}
          >
            KW
          </span>
        </div>
      </div>
    </header>
  );
}

export default function SapFioriPrimitivesLab({ locale = "zh" }: { locale?: FriLocale }) {
  const isZh = locale === "zh";
  const [releasing, setReleasing] = React.useState(false);
  const [selectedKpi, setSelectedKpi] = React.useState<"otif" | "backlog">("otif");
  const [costCenter, setCostCenter] = React.useState("CC-EU-4200");
  const [touched, setTouched] = React.useState(false);
  const [autoMrp, setAutoMrp] = React.useState(true);
  const [stripVisible, setStripVisible] = React.useState(true);

  const costCenterError =
    touched && !/^CC-[A-Z]{2}-\d{4}$/.test(costCenter.trim())
      ? isZh
        ? "成本中心需符合格式 CC-XX-0000（例如 CC-EU-4200）。"
        : "Cost center must match format CC-XX-0000 (e.g. CC-EU-4200)."
      : undefined;

  const triggerRelease = () => {
    setReleasing(true);
    window.setTimeout(() => setReleasing(false), 650);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--fri-bg)",
        color: "var(--fri-ink)",
        fontFamily: "var(--fri-font-sans)",
      }}
      className="min-h-full w-full overflow-x-hidden"
    >
      <FriShellBar locale={locale} title={isZh ? "Horizon 原语实验室" : "Horizon Primitives Lab"} />

      <main className="mx-auto max-w-6xl space-y-6 px-4 py-6 sm:px-6">
        <section className="fri-card p-5">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="min-w-0 space-y-1">
              <p
                style={{ color: "var(--fri-blue-ink)", fontFamily: "var(--fri-font-mono)" }}
                className="text-xs font-semibold tracking-[0.08em] uppercase"
              >
                MORNING / EVENING HORIZON · --fri-*
              </p>
              <h1
                style={{ fontFamily: "var(--fri-font-display)" }}
                className="text-xl font-extrabold tracking-[-0.015em] sm:text-2xl"
              >
                {isZh
                  ? "SAP Fiori Horizon 原语与双极性校验"
                  : "SAP Fiori Horizon Primitives & Polarity"}
              </h1>
              <p style={{ color: "var(--fri-ink-secondary)" }} className="max-w-2xl text-sm">
                {isZh
                  ? "验证 12px 卡片几何、晨雾/暮色双极性按钮、语义 KPI 磁贴、Object Status 徽章与底边强调表单。"
                  : "Verify 12px card geometry, Morning/Evening button polarity, semantic KPI tiles, Object Status pills, and validated Horizon inputs."}
              </p>
            </div>
            <div className="flex flex-wrap gap-2">
              <FriObjectStatus tone="positive">{isZh ? "合规放行" : "Approved"}</FriObjectStatus>
              <FriObjectStatus tone="critical">{isZh ? "待审异常" : "Attention"}</FriObjectStatus>
              <FriObjectStatus tone="negative">{isZh ? "库存阻断" : "Blocked"}</FriObjectStatus>
            </div>
          </div>
        </section>

        {stripVisible ? (
          <FriMessageStrip
            tone="info"
            title={
              isZh
                ? "午夜 MRP 物料需求计划已完成同步，共生成 14 笔自动补货建议。"
                : "Overnight MRP run completed with 14 automated replenishment proposals."
            }
            onDismiss={() => setStripVisible(false)}
          />
        ) : (
          <div className="fri-card flex items-center justify-between p-4">
            <span style={{ color: "var(--fri-ink-muted)" }} className="text-xs">
              {isZh ? "消息条已折叠。" : "Message strip dismissed."}
            </span>
            <FriButton size="sm" variant="default" onClick={() => setStripVisible(true)}>
              {isZh ? "恢复消息条" : "Restore Message Strip"}
            </FriButton>
          </div>
        )}

        <section className="grid gap-4 sm:grid-cols-2">
          <FriKpiTile
            title={isZh ? "准时足额交付率 (OTIF)" : "On-Time In-Full (OTIF)"}
            subtitle={isZh ? "慕尼黑与鹿特丹工厂 · 30 日" : "Munich & Rotterdam · 30 Days"}
            value="96.4%"
            delta="+2.1%"
            tone="positive"
            trend="up"
            active={selectedKpi === "otif"}
            onClick={() => setSelectedKpi("otif")}
          />
          <FriKpiTile
            title={isZh ? "待审批采购积压" : "Pending PO Approval Backlog"}
            subtitle={isZh ? "需 24 小时内财务核准" : "Finance approval required within 24h"}
            value="€1.84M"
            unit="EUR"
            delta="+6.4%"
            tone="critical"
            trend="down"
            active={selectedKpi === "backlog"}
            onClick={() => setSelectedKpi("backlog")}
          />
        </section>

        <section className="grid gap-6 lg:grid-cols-2">
          <div className="fri-card min-w-0 space-y-4 p-5">
            <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
              {isZh ? "1. Horizon 按钮与审批开关" : "1. Horizon Buttons & Switches"}
            </h2>
            <div className="flex flex-wrap items-center gap-2.5">
              <FriButton variant="emphasized" loading={releasing} onClick={triggerRelease}>
                <FriIcon icon={RefreshCw} size="xs" />
                <span>{isZh ? "放行订单" : "Release Order"}</span>
              </FriButton>
              <FriButton variant="default">{isZh ? "保存草稿" : "Save Draft"}</FriButton>
              <FriButton variant="transparent">{isZh ? "查看凭证" : "View Ledger"}</FriButton>
              <FriButton variant="negative">{isZh ? "冻结发票" : "Block Invoice"}</FriButton>
            </div>
            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="border px-4 py-1"
            >
              <FriSwitch
                checked={autoMrp}
                onChange={setAutoMrp}
                label={isZh ? "自动过账三单匹配发票" : "Auto-Post 3-Way Matched Invoices"}
                hint={
                  isZh
                    ? "采购单、收货单与供应商发票差异小于 0.5% 时自动核销。"
                    : "Clears supplier invoices automatically when PO and goods receipt variance is under 0.5%."
                }
              />
            </div>
          </div>

          <div className="fri-card min-w-0 space-y-4 p-5">
            <h2 style={{ fontFamily: "var(--fri-font-display)" }} className="text-base font-bold">
              {isZh ? "2. 成本中心输入与骨架边界" : "2. Cost Center Validation & Skeleton"}
            </h2>
            <FriTextField
              id="fri-cc-input"
              label={isZh ? "归属成本中心 (Cost Center)" : "Assigned Cost Center"}
              required
              value={costCenter}
              onChange={(e) => {
                setTouched(true);
                setCostCenter(e.target.value);
              }}
              error={costCenterError}
              hint={isZh ? "标准格式：CC-EU-4200" : "Canonical format: CC-EU-4200"}
            />
            <div className="flex flex-wrap gap-2">
              <FriButton
                size="sm"
                variant="default"
                onClick={() => {
                  setTouched(true);
                  setCostCenter("INVALID-99");
                }}
              >
                {isZh ? "模拟错误态" : "Trigger Error"}
              </FriButton>
              <FriButton
                size="sm"
                variant="transparent"
                onClick={() => {
                  setTouched(true);
                  setCostCenter("CC-EU-4200");
                }}
              >
                {isZh ? "恢复合法值" : "Reset Valid"}
              </FriButton>
            </div>
            <div
              style={{
                backgroundColor: "var(--fri-bg)",
                borderColor: "var(--fri-border-subtle)",
                borderRadius: "var(--fri-radius-control)",
              }}
              className="space-y-2.5 border p-3.5"
            >
              <div className="flex items-center justify-between gap-2">
                <FriSkeleton className="h-3.5 w-32" />
                <FriBusyDots label={isZh ? "加载中" : "Loading"} />
              </div>
              <FriSkeleton className="h-3 w-full" />
              <p
                style={{ color: "var(--fri-ink-muted)" }}
                className="inline-flex items-center gap-1.5 text-[11px]"
              >
                <FriIcon icon={ShieldCheck} size="xs" />
                <span>
                  {isZh
                    ? "支持 prefers-reduced-motion 静态降级。"
                    : "Honors prefers-reduced-motion static fallback."}
                </span>
              </p>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
