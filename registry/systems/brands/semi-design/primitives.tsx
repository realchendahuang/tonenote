import {
  AlertCircle,
  Check,
  Layers,
  Lock,
  Palette,
  Play,
  RefreshCw,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Table2,
} from "lucide-react";
import * as React from "react";

/**
 * Clean-room OrbitAdmin Console hexagonal node mark (zero ByteDance/Semi trademarks).
 */
export function OrbitMark({ className = "h-7 w-7" }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={`shrink-0 ${className}`} aria-hidden="true">
      <rect width="32" height="32" rx="6" fill="var(--smi-primary)" />
      <path
        d="M16 6.5L24.2 11.25V20.75L16 25.5L7.8 20.75V11.25L16 6.5Z"
        stroke="var(--smi-ink-on-primary)"
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <circle cx="16" cy="16" r="3.4" fill="var(--smi-ink-on-primary)" />
      <path
        d="M16 6.5V12.6M24.2 20.75L18.9 17.7M7.8 20.75L13.1 17.7"
        stroke="var(--smi-ink-on-primary)"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  );
}

export type SemiSkinId = "default" | "teal" | "indigo";

export interface SemiSkinMeta {
  id: SemiSkinId;
  className: string;
  label: { zh: string; en: string };
  lightHex: string;
  darkHex: string;
  desc: { zh: string; en: string };
}

export const SEMI_SKINS: SemiSkinMeta[] = [
  {
    id: "default",
    className: "",
    label: { zh: "Default 皇家蓝", en: "Default" },
    lightHex: "#0064fa",
    darkHex: "#6eb8ff",
    desc: { zh: "财务与核心中台默认主题", en: "Core finance & operations workspace" },
  },
  {
    id: "teal",
    className: "smi-skin-teal",
    label: { zh: "Feishu Teal", en: "Feishu Teal" },
    lightHex: "#007a6d",
    darkHex: "#2dd4bf",
    desc: { zh: "协同办公与知识库青绿主题", en: "Collaborative workspace teal preset" },
  },
  {
    id: "indigo",
    className: "smi-skin-indigo",
    label: { zh: "Studio Indigo", en: "Studio Indigo" },
    lightHex: "#4f46e5",
    darkHex: "#a5b4fc",
    desc: { zh: "AI 研发与模型工作室靛蓝主题", en: "AI engineering studio indigo preset" },
  },
];

export function getSemiSkinClass(skin: SemiSkinId): string {
  return SEMI_SKINS.find((s) => s.id === skin)?.className ?? "";
}

export type SemiIconSize = "xs" | "sm" | "md" | "lg";

const SEMI_ICON_SPECS: Record<SemiIconSize, { px: number; stroke: number }> = {
  xs: { px: 14, stroke: 1.85 },
  sm: { px: 16, stroke: 1.75 },
  md: { px: 18, stroke: 1.75 },
  lg: { px: 20, stroke: 1.65 },
};

export function SemiIcon({
  icon: Icon,
  size = "sm",
  strokeWidth,
  className = "",
}: {
  icon: React.ComponentType<{ size?: number; strokeWidth?: number; className?: string }>;
  size?: SemiIconSize;
  strokeWidth?: number;
  className?: string;
}) {
  const spec = SEMI_ICON_SPECS[size];
  return (
    <Icon
      size={spec.px}
      strokeWidth={strokeWidth ?? spec.stroke}
      className={`shrink-0 ${className}`}
    />
  );
}

export function SemiSpinner({ size = 14, className = "" }: { size?: number; className?: string }) {
  return (
    <span
      role="status"
      aria-label="Loading"
      style={{ width: size, height: size }}
      className={`smi-spinner inline-block shrink-0 rounded-full border-2 border-current border-t-transparent ${className}`}
    />
  );
}

export function SemiSkeleton({ className = "h-4 w-full" }: { className?: string }) {
  return (
    <div
      aria-hidden="true"
      style={{ borderRadius: "var(--smi-radius-xs)" }}
      className={`smi-skeleton ${className}`}
    />
  );
}

export interface SemiButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "tertiary" | "outline" | "danger";
  size?: "sm" | "md" | "lg";
  loading?: boolean;
}

/**
 * Crisp 4px Enterprise Button with translucent fill progression & 7-state boundaries.
 */
export function SemiButton({
  variant = "primary",
  size = "md",
  loading = false,
  disabled,
  className = "",
  children,
  ...props
}: SemiButtonProps) {
  const sizeClass =
    size === "sm"
      ? "h-7.5 px-2.5 text-xs gap-1.5"
      : size === "lg"
        ? "h-10 px-4 text-sm gap-2"
        : "h-8.5 px-3.5 text-[13px] gap-1.5";

  const styleMap: Record<NonNullable<SemiButtonProps["variant"]>, React.CSSProperties> = {
    primary: {
      backgroundColor: "var(--smi-primary)",
      color: "var(--smi-ink-on-primary)",
    },
    secondary: {
      backgroundColor: "var(--smi-primary-soft)",
      color: "var(--smi-primary)",
    },
    tertiary: {
      backgroundColor: "var(--smi-fill-1)",
      color: "var(--smi-ink)",
    },
    outline: {
      backgroundColor: "var(--smi-bg-surface)",
      color: "var(--smi-ink)",
      border: "1px solid var(--smi-border-strong)",
    },
    danger: {
      backgroundColor: "var(--smi-danger-soft)",
      color: "var(--smi-danger-ink)",
      border: "1px solid var(--smi-border-danger)",
    },
  };

  const hoverClass =
    variant === "primary"
      ? "hover:opacity-92 active:opacity-85"
      : variant === "secondary"
        ? "hover:bg-[var(--smi-primary-soft-hover)]"
        : variant === "tertiary"
          ? "hover:bg-[var(--smi-fill-2)] active:bg-[var(--smi-fill-3)]"
          : variant === "outline"
            ? "hover:bg-[var(--smi-fill-0)] active:bg-[var(--smi-fill-1)]"
            : "hover:opacity-90";

  return (
    <button
      type="button"
      disabled={disabled || loading}
      aria-busy={loading || undefined}
      style={{
        fontFamily: "var(--smi-font-sans)",
        borderRadius: "var(--smi-radius-sm)",
        ...styleMap[variant],
      }}
      className={[
        "smi-ctrl inline-flex min-w-0 select-none items-center justify-center font-semibold whitespace-nowrap cursor-pointer",
        hoverClass,
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smi-border-focus)] focus-visible:ring-offset-1",
        "disabled:cursor-not-allowed disabled:opacity-45",
        sizeClass,
        className,
      ].join(" ")}
      {...props}
    >
      {loading ? <SemiSpinner size={size === "sm" ? 12 : 14} /> : null}
      {children}
    </button>
  );
}

export interface SemiTextFieldProps extends React.InputHTMLAttributes<HTMLInputElement> {
  id: string;
  label: string;
  hint?: string;
  error?: string | null;
}

export function SemiTextField({
  id,
  label,
  hint,
  error,
  className = "",
  ...props
}: SemiTextFieldProps) {
  const errId = `${id}-error`;
  const hintId = `${id}-hint`;
  return (
    <div className="min-w-0 space-y-1.5">
      <label htmlFor={id} className="block text-xs font-semibold text-[var(--smi-ink-secondary)]">
        {label}
      </label>
      <input
        id={id}
        aria-invalid={error ? true : undefined}
        aria-describedby={error ? errId : hint ? hintId : undefined}
        style={{
          backgroundColor: error ? "var(--smi-danger-soft)" : "var(--smi-fill-0)",
          borderColor: error ? "var(--smi-danger)" : "var(--smi-border-strong)",
          borderRadius: "var(--smi-radius-sm)",
          color: "var(--smi-ink)",
        }}
        className={`smi-ctrl smi-input-focus w-full border px-3 py-2 text-[13px] font-medium outline-none disabled:cursor-not-allowed disabled:opacity-50 ${
          error ? "smi-input-error" : ""
        } ${className}`}
        {...props}
      />
      {error ? (
        <p
          id={errId}
          role="alert"
          style={{ color: "var(--smi-danger-ink)" }}
          className="inline-flex items-center gap-1.5 text-xs font-semibold"
        >
          <SemiIcon icon={AlertCircle} size="xs" />
          <span>{error}</span>
        </p>
      ) : hint ? (
        <p id={hintId} className="text-[11px] text-[var(--smi-ink-muted)]">
          {hint}
        </p>
      ) : null}
    </div>
  );
}

export type SemiTagTone = "primary" | "success" | "warning" | "danger" | "purple" | "neutral";

const TAG_MAP: Record<SemiTagTone, { bg: string; color: string; dot: string }> = {
  primary: {
    bg: "var(--smi-primary-soft)",
    color: "var(--smi-primary)",
    dot: "var(--smi-primary)",
  },
  success: {
    bg: "var(--smi-success-soft)",
    color: "var(--smi-success-ink)",
    dot: "var(--smi-success)",
  },
  warning: {
    bg: "var(--smi-warning-soft)",
    color: "var(--smi-warning-ink)",
    dot: "var(--smi-warning)",
  },
  danger: {
    bg: "var(--smi-danger-soft)",
    color: "var(--smi-danger-ink)",
    dot: "var(--smi-danger)",
  },
  purple: {
    bg: "var(--smi-purple-soft)",
    color: "var(--smi-purple-ink)",
    dot: "var(--smi-purple)",
  },
  neutral: {
    bg: "var(--smi-fill-1)",
    color: "var(--smi-ink-secondary)",
    dot: "var(--smi-ink-muted)",
  },
};

export function SemiTag({
  tone = "neutral",
  dot = false,
  children,
}: {
  tone?: SemiTagTone;
  dot?: boolean;
  children: React.ReactNode;
}) {
  const t = TAG_MAP[tone];
  return (
    <span
      style={{
        backgroundColor: t.bg,
        color: t.color,
        borderRadius: "var(--smi-radius-xs)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className="inline-flex items-center gap-1.5 px-2 py-0.5 text-[11px] font-semibold whitespace-nowrap"
    >
      {dot ? (
        <span style={{ backgroundColor: t.dot }} className="h-1.5 w-1.5 shrink-0 rounded-full" />
      ) : null}
      {children}
    </span>
  );
}

export function SemiCheckbox({
  checked,
  indeterminate = false,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  indeterminate?: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  const active = checked || indeterminate;
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={indeterminate ? "mixed" : checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: active ? "var(--smi-primary)" : "var(--smi-bg-surface)",
        borderColor: active ? "var(--smi-primary)" : "var(--smi-border-strong)",
        color: "var(--smi-ink-on-primary)",
        borderRadius: "var(--smi-radius-xs)",
      }}
      className="smi-ctrl inline-flex h-4 w-4 shrink-0 cursor-pointer items-center justify-center border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smi-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      {indeterminate ? (
        <span className="h-0.5 w-2 rounded-full bg-current" />
      ) : checked ? (
        <Check size={11} strokeWidth={3} />
      ) : null}
    </button>
  );
}

export function SemiSwitch({
  checked,
  onChange,
  ariaLabel,
  disabled = false,
}: {
  checked: boolean;
  onChange: (next: boolean) => void;
  ariaLabel: string;
  disabled?: boolean;
}) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={ariaLabel}
      disabled={disabled}
      onClick={() => onChange(!checked)}
      style={{
        backgroundColor: checked ? "var(--smi-primary)" : "var(--smi-fill-3)",
      }}
      className="smi-ctrl inline-flex h-5.5 w-10 shrink-0 cursor-pointer items-center rounded-full p-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smi-border-focus)] focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-45"
    >
      <span
        style={{ backgroundColor: "#ffffff" }}
        className={`block h-4.5 w-4.5 rounded-full shadow-xs transition-transform duration-150 ${
          checked ? "translate-x-4.5" : "translate-x-0"
        }`}
      />
    </button>
  );
}

export function SemiCard({
  elevated = false,
  className = "",
  children,
}: {
  elevated?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        backgroundColor: elevated ? "var(--smi-bg-elevated)" : "var(--smi-bg-surface)",
        borderColor: "var(--smi-border)",
        borderRadius: "var(--smi-radius-md)",
        boxShadow: elevated ? "var(--smi-shadow-elevated)" : "var(--smi-shadow-card)",
      }}
      className={`min-w-0 border ${className}`}
    >
      {children}
    </div>
  );
}

export function SemiSkinSwitcher({
  skin,
  onChange,
  locale = "zh",
}: {
  skin: SemiSkinId;
  onChange: (next: SemiSkinId) => void;
  locale?: "zh" | "en";
}) {
  return (
    <div
      style={{
        backgroundColor: "var(--smi-fill-0)",
        borderColor: "var(--smi-border)",
        borderRadius: "var(--smi-radius-sm)",
      }}
      className="inline-flex flex-wrap items-center gap-1 border p-1"
    >
      {SEMI_SKINS.map((item) => {
        const active = item.id === skin;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onChange(item.id)}
            style={{
              backgroundColor: active ? "var(--smi-bg-surface)" : "transparent",
              color: active ? "var(--smi-primary)" : "var(--smi-ink-secondary)",
              borderRadius: "var(--smi-radius-xs)",
              boxShadow: active ? "var(--smi-shadow-card)" : "none",
            }}
            className="smi-ctrl inline-flex cursor-pointer items-center gap-1.5 px-2.5 py-1 text-xs font-semibold focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--smi-border-focus)]"
          >
            <span
              style={{ backgroundColor: item.lightHex }}
              className="h-2 w-2 shrink-0 rounded-full"
            />
            <span>{item.label[locale]}</span>
          </button>
        );
      })}
    </div>
  );
}

export default function SemiPrimitivesDemo({ locale = "zh" }: { locale?: "zh" | "en" }) {
  const isZh = locale === "zh";
  const [skin, setSkin] = React.useState<SemiSkinId>("default");
  const [simLoading, setSimLoading] = React.useState(false);
  const [checkedRow, setCheckedRow] = React.useState(true);
  const [auditEnabled, setAuditEnabled] = React.useState(true);
  const [tenantSlug, setTenantSlug] = React.useState("orbit admin!");
  const [motionKey, setMotionKey] = React.useState(0);
  const [motionActive, setMotionActive] = React.useState(true);

  const slugError =
    tenantSlug.trim().length === 0
      ? isZh
        ? "租户标识不能为空。"
        : "Tenant slug is required."
      : !/^[a-z0-9-]+$/.test(tenantSlug.trim())
        ? isZh
          ? "仅允许小写字母、数字和连字符（例如 orbit-apac）。"
          : "Use lowercase letters, digits, and hyphens only (e.g. orbit-apac)."
        : null;

  const fillSteps = [
    { token: "--smi-fill-0", alpha: "0.05", role: isZh ? "表格悬停 / 轻底槽" : "Row hover / well" },
    {
      token: "--smi-fill-1",
      alpha: "0.08",
      role: isZh ? "默认三级按钮 / 标签" : "Resting fill / tag",
    },
    { token: "--smi-fill-2", alpha: "0.105", role: isZh ? "交互控件悬停态" : "Control hover step" },
    {
      token: "--smi-fill-3",
      alpha: "0.13",
      role: isZh ? "按压态 / 密集筛选" : "Active press / chip",
    },
  ];

  const radiusSpecs = [
    { token: "--smi-radius-xs", px: "3px", role: isZh ? "标签与复选框" : "Tags & checkboxes" },
    { token: "--smi-radius-sm", px: "4px", role: isZh ? "按钮与输入框" : "Buttons & inputs" },
    { token: "--smi-radius-md", px: "6px", role: isZh ? "卡片与侧滑抽屉" : "Cards & drawers" },
    { token: "--smi-radius-lg", px: "8px", role: isZh ? "弹窗与展示壳层" : "Modals & shells" },
  ];

  const replayMotion = () => {
    setMotionActive(false);
    setMotionKey((k) => k + 1);
    window.setTimeout(() => setMotionActive(true), 50);
  };

  return (
    <div
      style={{
        backgroundColor: "var(--smi-bg-canvas)",
        color: "var(--smi-ink)",
        fontFamily: "var(--smi-font-sans)",
      }}
      className={`${getSemiSkinClass(skin)} min-h-full w-full overflow-x-hidden px-4 py-7 sm:px-6 lg:px-10`}
    >
      <div className="mx-auto max-w-5xl space-y-6">
        {/* Top Header + Live Multi-Skin DSM Switcher */}
        <SemiCard className="p-5 sm:p-6">
          <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
            <div className="min-w-0 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <OrbitMark className="h-6 w-6" />
                <SemiTag tone="primary" dot>
                  {isZh ? "星环企业中台 · 原语实验室" : "OrbitAdmin · Primitives Lab"}
                </SemiTag>
                <SemiTag tone="neutral">3px–6px · 4-Step Fill</SemiTag>
              </div>
              <h1 className="text-xl font-bold tracking-[-0.02em] text-[var(--smi-ink)] sm:text-2xl">
                {isZh
                  ? "Semi Design 企业中台原语、四级半透明色阶与多皮肤 DSM"
                  : "Semi Enterprise Primitives, 4-Step Translucent Fills & Live DSM"}
              </h1>
              <p className="max-w-2xl text-[13px] leading-relaxed text-[var(--smi-ink-secondary)]">
                {isZh
                  ? "即时切换 Default 皇家蓝、Feishu Teal 与 Studio Indigo 令牌皮肤，并检视全部 7 态交互边界（默认、悬停、按压、键盘聚焦、禁用、加载与校验报错）。"
                  : "Switch live between Default Royal Blue, Feishu Teal, and Studio Indigo DSM skins while validating all 7 interactive boundary states."}
              </p>
            </div>
            <div className="shrink-0 space-y-1.5">
              <div className="flex items-center gap-1.5 text-[11px] font-semibold text-[var(--smi-ink-muted)]">
                <SemiIcon icon={Palette} size="xs" />
                <span>{isZh ? "实时多皮肤令牌" : "Live Multi-Skin DSM"}</span>
              </div>
              <SemiSkinSwitcher skin={skin} onChange={setSkin} locale={locale} />
            </div>
          </div>
        </SemiCard>

        {/* Row 1: Button Matrix & 4-Step Translucent Fill Ladder */}
        <section className="grid gap-5 lg:grid-cols-12">
          <SemiCard className="min-w-0 space-y-4 p-5 lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[var(--smi-ink)]">
                {isZh
                  ? "1. 企业控件按钮组与加载/禁用边界"
                  : "1. Control Matrix & Loading / Disabled"}
              </h2>
              <SemiButton variant="tertiary" size="sm" onClick={() => setSimLoading((v) => !v)}>
                <SemiIcon icon={RefreshCw} size="xs" />
                <span>
                  {simLoading
                    ? isZh
                      ? "停止加载态"
                      : "Stop loading"
                    : isZh
                      ? "模拟加载态"
                      : "Toggle loading"}
                </span>
              </SemiButton>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <SemiButton variant="primary" loading={simLoading}>
                <SemiIcon icon={ShieldCheck} size="xs" />
                <span>{isZh ? "批量批准" : "Approve batch"}</span>
              </SemiButton>
              <SemiButton variant="secondary" loading={simLoading}>
                <SemiIcon icon={Table2} size="xs" />
                <span>{isZh ? "导出表格" : "Export CSV"}</span>
              </SemiButton>
              <SemiButton variant="tertiary">
                <span>{isZh ? "三级透明填充" : "Tertiary fill"}</span>
              </SemiButton>
              <SemiButton variant="outline">
                <span>{isZh ? "取消筛选" : "Outline"}</span>
              </SemiButton>
              <SemiButton variant="danger" size="sm">
                <SemiIcon icon={Lock} size="xs" />
                <span>{isZh ? "吊销权限" : "Revoke"}</span>
              </SemiButton>
              <SemiButton variant="primary" disabled>
                <span>{isZh ? "禁用状态" : "Disabled"}</span>
              </SemiButton>
            </div>

            <div className="flex flex-wrap items-center gap-2 border-t border-[var(--smi-border)] pt-3.5">
              <SemiTag tone="primary" dot>
                {isZh ? "审批中" : "In Review"}
              </SemiTag>
              <SemiTag tone="success" dot>
                {isZh ? "已生效" : "Published"}
              </SemiTag>
              <SemiTag tone="warning" dot>
                {isZh ? "待复核" : "Pending SLA"}
              </SemiTag>
              <SemiTag tone="danger" dot>
                {isZh ? "策略拦截" : "Blocked"}
              </SemiTag>
              <SemiTag tone="purple" dot>
                {isZh ? "DSM 皮肤" : "DSM Skin"}
              </SemiTag>
              <SemiTag tone="neutral">{isZh ? "归档" : "Archived"}</SemiTag>
            </div>

            <div className="flex flex-wrap items-center gap-5 border-t border-[var(--smi-border)] pt-3.5 text-xs">
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--smi-ink)]">
                <SemiCheckbox
                  checked={checkedRow}
                  onChange={setCheckedRow}
                  ariaLabel={isZh ? "选中全部工作流" : "Select workflow row"}
                />
                <span>{isZh ? "3px 表格多选框" : "3px Table Checkbox"}</span>
              </label>
              <label className="inline-flex cursor-pointer items-center gap-2 font-medium text-[var(--smi-ink)]">
                <SemiSwitch
                  checked={auditEnabled}
                  onChange={setAuditEnabled}
                  ariaLabel={isZh ? "开启变更审计" : "Enable audit logging"}
                />
                <span>{isZh ? "实时变更审计开关" : "Audit Toggle"}</span>
              </label>
            </div>
          </SemiCard>

          {/* 4-Step Translucent Fill Ladder */}
          <SemiCard className="min-w-0 space-y-3.5 p-5 lg:col-span-5">
            <div className="flex items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--smi-ink)]">
                <SemiIcon icon={Layers} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "2. 四级半透明中性填充" : "2. 4-Step Translucent Fill"}</span>
              </h2>
              <span
                style={{ fontFamily: "var(--smi-font-mono)" }}
                className="text-[11px] font-medium text-[var(--smi-ink-muted)]"
              >
                0.05 → 0.13
              </span>
            </div>
            <div className="space-y-2">
              {fillSteps.map((step) => (
                <div
                  key={step.token}
                  style={{
                    backgroundColor: `var(${step.token})`,
                    borderRadius: "var(--smi-radius-sm)",
                  }}
                  className="flex items-center justify-between gap-2 px-3 py-2.5 text-xs"
                >
                  <div className="min-w-0">
                    <div
                      style={{ fontFamily: "var(--smi-font-mono)" }}
                      className="truncate font-semibold text-[var(--smi-ink)]"
                    >
                      {step.token}
                    </div>
                    <div className="truncate text-[11px] text-[var(--smi-ink-muted)]">
                      {step.role}
                    </div>
                  </div>
                  <span
                    style={{ fontFamily: "var(--smi-font-mono)" }}
                    className="smi-tabular shrink-0 font-semibold text-[var(--smi-ink-secondary)]"
                  >
                    α {step.alpha}
                  </span>
                </div>
              ))}
            </div>
          </SemiCard>
        </section>

        {/* Row 2: Validation Error Boundary, Skeleton & Motion/Radius Scale */}
        <section className="grid gap-5 lg:grid-cols-12">
          <SemiCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="text-sm font-bold text-[var(--smi-ink)]">
                {isZh ? "3. 表单校验错误边界与骨架屏" : "3. Validation Boundary & Skeletons"}
              </h2>
              <button
                type="button"
                onClick={() => setTenantSlug(slugError ? "orbit-apac-01" : "orbit admin!")}
                className="cursor-pointer text-xs font-semibold text-[var(--smi-primary)] hover:underline"
              >
                {slugError
                  ? isZh
                    ? "填入合法租户名"
                    : "Fill valid slug"
                  : isZh
                    ? "触发校验报错"
                    : "Trigger error"}
              </button>
            </div>

            <SemiTextField
              id="smi-lab-tenant"
              label={isZh ? "租户域标识 (Tenant Slug)" : "Tenant Domain Slug"}
              value={tenantSlug}
              onChange={(e) => setTenantSlug(e.target.value)}
              error={slugError}
              hint={
                isZh
                  ? "用于生成 SSO 回调地址：https://<slug>.orbitadmin.example"
                  : "Generates SSO callback URL: https://<slug>.orbitadmin.example"
              }
            />

            <div className="space-y-2 border-t border-[var(--smi-border)] pt-3.5">
              <div className="flex items-center justify-between text-[11px] font-semibold text-[var(--smi-ink-muted)]">
                <span>
                  {isZh ? "表格行加载骨架 (SemiSkeleton)" : "Table Row Hydration Skeleton"}
                </span>
                <span className="inline-flex items-center gap-1.5 text-[var(--smi-primary)]">
                  <SemiSpinner size={11} />
                  <span>{isZh ? "同步中" : "Syncing"}</span>
                </span>
              </div>
              <div className="grid grid-cols-12 gap-2">
                <SemiSkeleton className="col-span-4 h-3.5" />
                <SemiSkeleton className="col-span-5 h-3.5" />
                <SemiSkeleton className="col-span-3 h-3.5" />
              </div>
              <div className="grid grid-cols-12 gap-2">
                <SemiSkeleton className="col-span-3 h-3.5" />
                <SemiSkeleton className="col-span-6 h-3.5" />
                <SemiSkeleton className="col-span-3 h-3.5" />
              </div>
            </div>
          </SemiCard>

          <SemiCard className="min-w-0 space-y-4 p-5 lg:col-span-6">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2 className="inline-flex items-center gap-1.5 text-sm font-bold text-[var(--smi-ink)]">
                <SemiIcon icon={Sparkles} size="xs" className="text-[var(--smi-primary)]" />
                <span>{isZh ? "4. 3px–8px 几何与无弹跳动效" : "4. 3px–8px Radii & Motion"}</span>
              </h2>
              <SemiButton variant="tertiary" size="sm" onClick={replayMotion}>
                <SemiIcon icon={motionActive ? RotateCcw : Play} size="xs" />
                <span>{isZh ? "重放抽屉动效" : "Replay motion"}</span>
              </SemiButton>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              {radiusSpecs.map((r) => (
                <div
                  key={r.token}
                  style={{
                    backgroundColor: "var(--smi-fill-0)",
                    borderColor: "var(--smi-border)",
                    borderRadius: `var(${r.token})`,
                  }}
                  className="border p-2.5"
                >
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="smi-tabular text-sm font-bold text-[var(--smi-ink)]">
                      {r.px}
                    </span>
                    <span
                      style={{ fontFamily: "var(--smi-font-mono)" }}
                      className="truncate text-[10px] text-[var(--smi-ink-muted)]"
                    >
                      {r.token.replace("--smi-radius-", "r-")}
                    </span>
                  </div>
                  <div className="mt-0.5 text-[11px] text-[var(--smi-ink-secondary)]">{r.role}</div>
                </div>
              ))}
            </div>

            <div className="space-y-2 border-t border-[var(--smi-border)] pt-3">
              {[
                { label: isZh ? "填充微交互 · 120ms" : "Fill hover · 120ms", ms: 120 },
                { label: isZh ? "皮肤与标签切换 · 180ms" : "Tab & skin swap · 180ms", ms: 180 },
                { label: isZh ? "审批抽屉滑入 · 220ms" : "Drawer slide · 220ms", ms: 220 },
              ].map((track) => (
                <div key={`${track.ms}-${motionKey}`} className="space-y-1">
                  <div className="flex items-center justify-between text-[11px] font-medium text-[var(--smi-ink-secondary)]">
                    <span>{track.label}</span>
                    <span style={{ fontFamily: "var(--smi-font-mono)" }} className="smi-tabular">
                      {track.ms}ms
                    </span>
                  </div>
                  <div
                    style={{
                      backgroundColor: "var(--smi-fill-1)",
                      borderRadius: "var(--smi-radius-xs)",
                    }}
                    className="h-2 w-full overflow-hidden p-0.5"
                  >
                    <div
                      style={{
                        backgroundColor: "var(--smi-primary)",
                        borderRadius: "var(--smi-radius-xs)",
                        width: motionActive ? "100%" : "12%",
                        transition: `width ${track.ms * 2.2}ms cubic-bezier(0.2, 0, 0, 1)`,
                      }}
                      className="h-full"
                    />
                  </div>
                </div>
              ))}
            </div>
          </SemiCard>
        </section>
      </div>
    </div>
  );
}
